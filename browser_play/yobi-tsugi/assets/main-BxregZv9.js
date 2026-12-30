const bu=(function(){const e=typeof document<"u"&&document.createElement("link").relList;return e&&e.supports&&e.supports("modulepreload")?"modulepreload":"preload"})(),yu=function(i,e){return new URL(i,e).href},Qo={},Eu=function(e,t,n){let a=Promise.resolve();if(t&&t.length>0){let l=function(h){return Promise.all(h.map(p=>Promise.resolve(p).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const s=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");a=l(t.map(h=>{if(h=yu(h,n),h in Qo)return;Qo[h]=!0;const p=h.endsWith(".css"),u=p?'[rel="stylesheet"]':"";if(!!n)for(let v=s.length-1;v>=0;v--){const m=s[v];if(m.href===h&&(!p||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const _=document.createElement("link");if(_.rel=p?"stylesheet":bu,p||(_.as="script"),_.crossOrigin="",_.href=h,c&&_.setAttribute("nonce",c),document.head.appendChild(_),p)return new Promise((v,m)=>{_.addEventListener("load",v),_.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return a.then(s=>{for(const o of s||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},jo=new WeakMap;function Au(i,e,t,n){if(n==="success"&&(t===7||t===3)||t<0||t>6)return!1;let a=jo.get(i);if(!a){a=i.createBuffer(1,i.sampleRate,i.sampleRate);let o=7211;const c=a.getChannelData(0);for(let l=0;l<c.length;l++)o=Math.imul(o,1664525)+1013904223>>>0,c[l]=o/2147483648-1;jo.set(i,a)}const r=(o,c,l,h,p=.001)=>{const u=i.createBufferSource(),f=i.createBiquadFilter(),_=i.createGain();u.buffer=a,f.type="bandpass",f.frequency.value=h,f.Q.value=.77,_.gain.setValueAtTime(1e-4,o),_.gain.exponentialRampToValueAtTime(l,o+p),_.gain.exponentialRampToValueAtTime(1e-4,o+c),u.connect(f).connect(_).connect(i.destination),u.start(o,o*.173%.25,c)},s=(o,c,l,h,p)=>{const u=i.createOscillator(),f=i.createGain();u.frequency.setValueAtTime(c,o),u.frequency.exponentialRampToValueAtTime(l,o+h),f.gain.setValueAtTime(1e-5,o),f.gain.exponentialRampToValueAtTime(p,o+.002),f.gain.exponentialRampToValueAtTime(1e-5,o+h),u.connect(f).connect(i.destination),u.start(o),u.stop(o+h)};if(t===0&&n==="crackle")r(e,.058,.24,4200),r(e+.023,.078,.33,1100),s(e+.022,337,140,.094,.16),s(e+.028,620,507,.059,.068);else if(t===1&&n==="crackle"){r(e,.52,.1,5100,.027),r(e+.05,.24,.086,1850,.011);for(let o=0;o<6;o++)r(e+o*.049,.019,.075,3250+1500*Math.sin(o+e*100))}else t>=2&&t<=5&&(t!==4||n==="crackle")?(r(e,.36,.075,t===2?2020:660,.025),s(e,t===2?405:182,t===2?730:303,.091,.046),s(e+.104,259,547,.087,.037)):(s(e,278,149,.086,.098),r(e,.059,.14,1320));return!0}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const go="186",Tu=0,el=1,wu=2,xa=1,bc=2,pa=3,xi=0,Yt=1,Ht=2,Wn=0,Ma=1,tl=2,nl=3,il=4,Cu=5,Xi=100,Ru=101,Pu=102,Lu=103,Du=104,Iu=200,Uu=201,Nu=202,Fu=203,yc=204,Ec=205,ku=206,Ou=207,zu=208,Bu=209,Gu=210,Hu=211,Vu=212,Wu=213,Xu=214,Ss=0,bs=1,ys=2,Aa=3,Es=4,As=5,Ts=6,ws=7,_o=0,qu=1,Yu=2,In=0,Ac=1,Tc=2,wc=3,vo=4,Cc=5,Rc=6,Pc=7,Lc=300,Mi=301,Ji=302,Or=303,zr=304,wr=306,Cs=1e3,Hn=1001,pr=1002,Ft=1003,Ku=1004,Ua=1005,kt=1006,Br=1007,_i=1008,tn=1009,Dc=1010,Ic=1011,Ta=1012,xo=1013,Un=1014,Sn=1015,Nn=1016,Mo=1017,So=1018,wa=1020,Uc=35902,Nc=35899,Fc=1021,kc=1022,bn=1023,qn=1026,vi=1027,Cr=1028,bo=1029,Si=1030,yo=1031,Eo=1033,or=33776,lr=33777,cr=33778,ur=33779,Rs=35840,Ps=35841,Ls=35842,Ds=35843,Is=36196,Us=37492,Ns=37496,Fs=37488,ks=37489,mr=37490,Os=37491,zs=37808,Bs=37809,Gs=37810,Hs=37811,Vs=37812,Ws=37813,Xs=37814,qs=37815,Ys=37816,Ks=37817,Zs=37818,$s=37819,Js=37820,Qs=37821,js=36492,eo=36494,to=36495,no=36283,io=36284,gr=36285,ao=36286,Zu=3200,_r=0,$u=1,ai="",en="srgb",vr="srgb-linear",xr="linear",rt="srgb",Gr=7680,Ju=519,Qu=512,ju=513,ed=514,Ao=515,td=516,nd=517,To=518,id=519,ad=35044,al="300 es",Ln=2e3,Ca=2001;function rd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){const i=Ra("canvas");return i.style.display="block",i}const rl={};function sl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Oc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=Oc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Oc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zi(...i){const e=i.join(" ");e in rl||(rl[e]=!0,Ue(...i))}function od(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const ld={[Ss]:bs,[ys]:Ts,[Es]:ws,[Aa]:As,[bs]:Ss,[Ts]:ys,[ws]:Es,[As]:Aa};class Ei{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const a=n[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ol=1234567;const Sa=Math.PI/180,Pa=180/Math.PI;function ji(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function wo(i,e){return(i%e+e)%e}function cd(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function ud(i,e,t){return i!==e?(t-i)/(e-i):0}function ba(i,e,t){return(1-t)*i+t*e}function dd(i,e,t,n){return ba(i,e,1-Math.exp(-t*n))}function hd(i,e=1){return e-Math.abs(wo(i,e*2)-e)}function fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function md(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gd(i,e){return i+Math.random()*(e-i)}function _d(i){return i*(.5-Math.random())}function vd(i){i!==void 0&&(ol=i);let e=ol+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xd(i){return i*Sa}function Md(i){return i*Pa}function Sd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,e,t,n,a){const r=Math.cos,s=Math.sin,o=r(t/2),c=s(t/2),l=r((e+n)/2),h=s((e+n)/2),p=r((e-n)/2),u=s((e-n)/2),f=r((n-e)/2),_=s((n-e)/2);switch(a){case"XYX":i.set(o*h,c*p,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*p,o*l);break;case"ZXZ":i.set(c*p,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*f,o*h,o*l);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ri={DEG2RAD:Sa,RAD2DEG:Pa,generateUUID:ji,clamp:Ye,euclideanModulo:wo,mapLinear:cd,inverseLerp:ud,lerp:ba,damp:dd,pingpong:hd,smoothstep:fd,smootherstep:pd,randInt:md,randFloat:gd,randFloatSpread:_d,seededRandom:vd,degToRad:xd,radToDeg:Md,isPowerOfTwo:Sd,ceilPowerOfTwo:bd,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Ed,normalize:Xt,denormalize:qi},Bo=class Bo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*a+e.x,this.y=r*a+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bo.prototype.isVector2=!0;let Ne=Bo;class ea{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,s,o){let c=n[a+0],l=n[a+1],h=n[a+2],p=n[a+3],u=r[s+0],f=r[s+1],_=r[s+2],v=r[s+3];if(p!==v||c!==u||l!==f||h!==_){let m=c*u+l*f+h*_+p*v;m<0&&(u=-u,f=-f,_=-_,v=-v,m=-m);let d=1-o;if(m<.9995){const b=Math.acos(m),C=Math.sin(b);d=Math.sin(d*b)/C,o=Math.sin(o*b)/C,c=c*d+u*o,l=l*d+f*o,h=h*d+_*o,p=p*d+v*o}else{c=c*d+u*o,l=l*d+f*o,h=h*d+_*o,p=p*d+v*o;const b=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=b,l*=b,h*=b,p*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,a,r,s){const o=n[a],c=n[a+1],l=n[a+2],h=n[a+3],p=r[s],u=r[s+1],f=r[s+2],_=r[s+3];return e[t]=o*_+h*p+c*f-l*u,e[t+1]=c*_+h*u+l*p-o*f,e[t+2]=l*_+h*f+o*u-c*p,e[t+3]=h*_-o*p-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(a/2),p=o(r/2),u=c(n/2),f=c(a/2),_=c(r/2);switch(s){case"XYZ":this._x=u*h*p+l*f*_,this._y=l*f*p-u*h*_,this._z=l*h*_+u*f*p,this._w=l*h*p-u*f*_;break;case"YXZ":this._x=u*h*p+l*f*_,this._y=l*f*p-u*h*_,this._z=l*h*_-u*f*p,this._w=l*h*p+u*f*_;break;case"ZXY":this._x=u*h*p-l*f*_,this._y=l*f*p+u*h*_,this._z=l*h*_+u*f*p,this._w=l*h*p-u*f*_;break;case"ZYX":this._x=u*h*p-l*f*_,this._y=l*f*p+u*h*_,this._z=l*h*_-u*f*p,this._w=l*h*p+u*f*_;break;case"YZX":this._x=u*h*p+l*f*_,this._y=l*f*p+u*h*_,this._z=l*h*_-u*f*p,this._w=l*h*p-u*f*_;break;case"XZY":this._x=u*h*p-l*f*_,this._y=l*f*p-u*h*_,this._z=l*h*_+u*f*p,this._w=l*h*p+u*f*_;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],r=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(s-a)*f}else if(n>o&&n>p){const f=2*Math.sqrt(1+n-o-p);this._w=(h-c)/f,this._x=.25*f,this._y=(a+s)/f,this._z=(r+l)/f}else if(o>p){const f=2*Math.sqrt(1+o-n-p);this._w=(r-l)/f,this._x=(a+s)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+p-n-o);this._w=(s-a)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,r=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+s*o+a*l-r*c,this._y=a*h+s*c+r*o-n*l,this._z=r*h+s*l+n*c-a*o,this._w=s*h-n*o-a*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,r=-r,s=-s,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+r*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+r*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Go=class Go{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ll.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ll.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,r=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*a-o*n),h=2*(o*t-r*a),p=2*(r*n-s*t);return this.x=t+c*l+s*p-o*h,this.y=n+c*h+o*l-r*p,this.z=a+c*p+r*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,r=e.z,s=t.x,o=t.y,c=t.z;return this.x=a*c-r*o,this.y=r*s-n*c,this.z=n*o-a*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hr.copy(this).projectOnVector(e),this.sub(Hr)}reflect(e){return this.sub(Hr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Go.prototype.isVector3=!0;let G=Go;const Hr=new G,ll=new ea,Ho=class Ho{constructor(e,t,n,a,r,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,c,l)}set(e,t,n,a,r,s,o,c,l){const h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],f=n[5],_=n[8],v=a[0],m=a[3],d=a[6],b=a[1],C=a[4],y=a[7],T=a[2],E=a[5],R=a[8];return r[0]=s*v+o*b+c*T,r[3]=s*m+o*C+c*E,r[6]=s*d+o*y+c*R,r[1]=l*v+h*b+p*T,r[4]=l*m+h*C+p*E,r[7]=l*d+h*y+p*R,r[2]=u*v+f*b+_*T,r[5]=u*m+f*C+_*E,r[8]=u*d+f*y+_*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-n*r*h+n*o*c+a*r*l-a*s*c}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=h*s-o*l,u=o*c-h*r,f=l*r-s*c,_=t*p+n*u+a*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=p*v,e[1]=(a*l-h*n)*v,e[2]=(o*n-a*s)*v,e[3]=u*v,e[4]=(h*t-a*c)*v,e[5]=(a*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(s*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,s,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*s+l*o)+s+e,-a*l,a*c,-a*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vr.makeScale(e,t)),this}rotate(e){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vr.makeRotation(-e)),this}translate(e,t){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ho.prototype.isMatrix3=!0;let Oe=Ho;const Vr=new Oe,cl=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){const i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===rt&&(a.r=Xn(a.r),a.g=Xn(a.g),a.b=Xn(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===rt&&(a.r=$i(a.r),a.g=$i(a.g),a.b=$i(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ai?xr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return Zi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return Zi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:cl,fromXYZ:ul,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:cl,fromXYZ:ul,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}const Ze=Ad();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ri;class Td{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ri===void 0&&(Ri=Ra("canvas")),Ri.width=e.width,Ri.height=e.height;const a=Ri.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ra("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=Xn(r[s]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class Co{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(Wr(a[s].image)):r.push(Wr(a[s]))}else r=Wr(a);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Td.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let Cd=0;const Xr=new G;class Vt extends Ei{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=Hn,a=Hn,r=kt,s=_i,o=bn,c=tn,l=Vt.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=ji(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xr).x}get height(){return this.source.getSize(Xr).y}get depth(){return this.source.getSize(Xr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Lc;Vt.DEFAULT_ANISOTROPY=1;const Vo=class Vo{constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r;const c=e.elements,l=c[0],h=c[4],p=c[8],u=c[1],f=c[5],_=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+v)<.1&&Math.abs(_+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(l+1)/2,y=(f+1)/2,T=(d+1)/2,E=(h+u)/4,R=(p+v)/4,x=(_+m)/4;return C>y&&C>T?C<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(C),a=E/n,r=R/n):y>T?y<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(y),n=E/a,r=x/a):T<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(T),n=R/r,a=x/r),this.set(n,a,r,t),this}let b=Math.sqrt((m-_)*(m-_)+(p-v)*(p-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(p-v)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vo.prototype.isVector4=!0;let _t=Vo;class Rd extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];const a={width:e,height:t,depth:n.depth},r=new Vt(a),s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Co(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends Rd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class zc extends Vt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pd extends Vt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Tr=class Tr{constructor(e,t,n,a,r,s,o,c,l,h,p,u,f,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,c,l,h,p,u,f,_,v,m)}set(e,t,n,a,r,s,o,c,l,h,p,u,f,_,v,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=a,d[1]=r,d[5]=s,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=p,d[14]=u,d[3]=f,d[7]=_,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,a=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),s=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),c=Math.cos(a),l=Math.sin(a),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){const u=s*h,f=s*p,_=o*h,v=o*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=f+_*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=_+f*l,t[10]=s*c}else if(e.order==="YXZ"){const u=c*h,f=c*p,_=l*h,v=l*p;t[0]=u+v*o,t[4]=_*o-f,t[8]=s*l,t[1]=s*p,t[5]=s*h,t[9]=-o,t[2]=f*o-_,t[6]=v+u*o,t[10]=s*c}else if(e.order==="ZXY"){const u=c*h,f=c*p,_=l*h,v=l*p;t[0]=u-v*o,t[4]=-s*p,t[8]=_+f*o,t[1]=f+_*o,t[5]=s*h,t[9]=v-u*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){const u=s*h,f=s*p,_=o*h,v=o*p;t[0]=c*h,t[4]=_*l-f,t[8]=u*l+v,t[1]=c*p,t[5]=v*l+u,t[9]=f*l-_,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){const u=s*c,f=s*l,_=o*c,v=o*l;t[0]=c*h,t[4]=v-u*p,t[8]=_*p+f,t[1]=p,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*p+_,t[10]=u-v*p}else if(e.order==="XZY"){const u=s*c,f=s*l,_=o*c,v=o*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=u*p+v,t[5]=s*h,t[9]=f*p-_,t[2]=_*p-f,t[6]=o*h,t[10]=v*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ld,e,Dd)}lookAt(e,t,n){const a=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Qn.crossVectors(n,Qt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Qn.crossVectors(n,Qt)),Qn.normalize(),Na.crossVectors(Qt,Qn),a[0]=Qn.x,a[4]=Na.x,a[8]=Qt.x,a[1]=Qn.y,a[5]=Na.y,a[9]=Qt.y,a[2]=Qn.z,a[6]=Na.z,a[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],f=n[13],_=n[2],v=n[6],m=n[10],d=n[14],b=n[3],C=n[7],y=n[11],T=n[15],E=a[0],R=a[4],x=a[8],A=a[12],P=a[1],U=a[5],D=a[9],z=a[13],I=a[2],B=a[6],J=a[10],q=a[14],j=a[3],Y=a[7],ee=a[11],ie=a[15];return r[0]=s*E+o*P+c*I+l*j,r[4]=s*R+o*U+c*B+l*Y,r[8]=s*x+o*D+c*J+l*ee,r[12]=s*A+o*z+c*q+l*ie,r[1]=h*E+p*P+u*I+f*j,r[5]=h*R+p*U+u*B+f*Y,r[9]=h*x+p*D+u*J+f*ee,r[13]=h*A+p*z+u*q+f*ie,r[2]=_*E+v*P+m*I+d*j,r[6]=_*R+v*U+m*B+d*Y,r[10]=_*x+v*D+m*J+d*ee,r[14]=_*A+v*z+m*q+d*ie,r[3]=b*E+C*P+y*I+T*j,r[7]=b*R+C*U+y*B+T*Y,r[11]=b*x+C*D+y*J+T*ee,r[15]=b*A+C*z+y*q+T*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],p=e[6],u=e[10],f=e[14],_=e[3],v=e[7],m=e[11],d=e[15],b=c*f-l*u,C=o*f-l*p,y=o*u-c*p,T=s*f-l*h,E=s*u-c*h,R=s*p-o*h;return t*(v*b-m*C+d*y)-n*(_*b-m*T+d*E)+a*(_*C-v*T+d*R)-r*(_*y-v*E+m*R)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],a=e[8],r=e[1],s=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(s*h-o*l)-n*(r*h-o*c)+a*(r*l-s*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=e[9],u=e[10],f=e[11],_=e[12],v=e[13],m=e[14],d=e[15],b=t*o-n*s,C=t*c-a*s,y=t*l-r*s,T=n*c-a*o,E=n*l-r*o,R=a*l-r*c,x=h*v-p*_,A=h*m-u*_,P=h*d-f*_,U=p*m-u*v,D=p*d-f*v,z=u*d-f*m,I=b*z-C*D+y*U+T*P-E*A+R*x;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/I;return e[0]=(o*z-c*D+l*U)*B,e[1]=(a*D-n*z-r*U)*B,e[2]=(v*R-m*E+d*T)*B,e[3]=(u*E-p*R-f*T)*B,e[4]=(c*P-s*z-l*A)*B,e[5]=(t*z-a*P+r*A)*B,e[6]=(m*y-_*R-d*C)*B,e[7]=(h*R-u*y+f*C)*B,e[8]=(s*D-o*P+l*x)*B,e[9]=(n*P-t*D-r*x)*B,e[10]=(_*E-v*y+d*b)*B,e[11]=(p*y-h*E-f*b)*B,e[12]=(o*A-s*U-c*x)*B,e[13]=(t*U-n*A+a*x)*B,e[14]=(v*C-_*T-m*b)*B,e[15]=(h*T-p*C+u*b)*B,this}scale(e){const t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),r=1-n,s=e.x,o=e.y,c=e.z,l=r*s,h=r*o;return this.set(l*s+n,l*o-a*c,l*c+a*o,0,l*o+a*c,h*o+n,h*c-a*s,0,l*c-a*o,h*c+a*s,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,s){return this.set(1,n,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,r=t._x,s=t._y,o=t._z,c=t._w,l=r+r,h=s+s,p=o+o,u=r*l,f=r*h,_=r*p,v=s*h,m=s*p,d=o*p,b=c*l,C=c*h,y=c*p,T=n.x,E=n.y,R=n.z;return a[0]=(1-(v+d))*T,a[1]=(f+y)*T,a[2]=(_-C)*T,a[3]=0,a[4]=(f-y)*E,a[5]=(1-(u+d))*E,a[6]=(m+b)*E,a[7]=0,a[8]=(_+C)*R,a[9]=(m-b)*R,a[10]=(1-(u+v))*R,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let s=Pi.set(a[0],a[1],a[2]).length();const o=Pi.set(a[4],a[5],a[6]).length(),c=Pi.set(a[8],a[9],a[10]).length();r<0&&(s=-s),ln.copy(this);const l=1/s,h=1/o,p=1/c;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=p,ln.elements[9]*=p,ln.elements[10]*=p,t.setFromRotationMatrix(ln),n.x=s,n.y=o,n.z=c,this}makePerspective(e,t,n,a,r,s,o=Ln,c=!1){const l=this.elements,h=2*r/(t-e),p=2*r/(n-a),u=(t+e)/(t-e),f=(n+a)/(n-a);let _,v;if(c)_=r/(s-r),v=s*r/(s-r);else if(o===Ln)_=-(s+r)/(s-r),v=-2*s*r/(s-r);else if(o===Ca)_=-s/(s-r),v=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,r,s,o=Ln,c=!1){const l=this.elements,h=2/(t-e),p=2/(n-a),u=-(t+e)/(t-e),f=-(n+a)/(n-a);let _,v;if(c)_=1/(s-r),v=s/(s-r);else if(o===Ln)_=-2/(s-r),v=-(s+r)/(s-r);else if(o===Ca)_=-1/(s-r),v=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Tr.prototype.isMatrix4=!0;let ht=Tr;const Pi=new G,ln=new ht,Ld=new G(0,0,0),Dd=new G(1,1,1),Qn=new G,Na=new G,Qt=new G,dl=new ht,hl=new ea;class Yn{constructor(e=0,t=0,n=0,a=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,r=a[0],s=a[4],o=a[8],c=a[1],l=a[5],h=a[9],p=a[2],u=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hl.setFromEuler(this),this.setFromQuaternion(hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Ro{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Id=0;const fl=new G,Li=new ea,Fn=new ht,Fa=new G,ra=new G,Ud=new G,Nd=new ea,pl=new G(1,0,0),ml=new G(0,1,0),gl=new G(0,0,1),_l={type:"added"},Fd={type:"removed"},Di={type:"childadded",child:null},qr={type:"childremoved",child:null};class St extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new G,t=new Yn,n=new ea,a=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ht},normalMatrix:{value:new Oe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(pl,e)}rotateY(e){return this.rotateOnAxis(ml,e)}rotateZ(e){return this.rotateOnAxis(gl,e)}translateOnAxis(e,t){return fl.copy(e).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pl,e)}translateY(e){return this.translateOnAxis(ml,e)}translateZ(e){return this.translateOnAxis(gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ra,Fa,this.up):Fn.lookAt(Fa,ra,this.up),this.quaternion.setFromRotationMatrix(Fn),a&&(Fn.extractRotation(a.matrixWorld),Li.setFromRotationMatrix(Fn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_l),Di.child=e,this.dispatchEvent(Di),Di.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),qr.child=e,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_l),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,a=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*a,r[13]+=n-r[1]*t-r[5]*n-r[9]*a,r[14]+=a-r[2]*t-r[6]*n-r[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];a.animations.push(r(e.animations,c))}}if(t){const o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),p=s(e.shapes),u=s(e.skeletons),f=s(e.animations),_=s(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=a,n;function s(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}St.DEFAULT_UP=new G(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Nt extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kd={type:"move"};class Yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,s=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,_=.005;l.inputState.pinching&&u>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Kr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=Ze.workingColorSpace){if(e=wo(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Kr(s,r,e+1/3),this.g=Kr(s,r,e),this.b=Kr(s,r,e-1/3)}return Ze.colorSpaceToWorking(this,a),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const n=Bc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Ze.workingToColorSpace(Bt.copy(this),e),Math.round(Ye(Bt.r*255,0,255))*65536+Math.round(Ye(Bt.g*255,0,255))*256+Math.round(Ye(Bt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Bt.copy(this),t);const n=Bt.r,a=Bt.g,r=Bt.b,s=Math.max(n,a,r),o=Math.min(n,a,r);let c,l;const h=(o+s)/2;if(o===s)c=0,l=0;else{const p=s-o;switch(l=h<=.5?p/(s+o):p/(2-s-o),s){case n:c=(a-r)/p+(a<r?6:0);break;case a:c=(r-n)/p+2;break;case r:c=(n-a)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=en){Ze.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,a=Bt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ka);const n=ba(jn.h,ka.h,t),a=ba(jn.s,ka.s,t),r=ba(jn.l,ka.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ge;Ge.NAMES=Bc;class Gc extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const cn=new G,kn=new G,Zr=new G,On=new G,Ii=new G,Ui=new G,vl=new G,$r=new G,Jr=new G,Qr=new G,jr=new _t,es=new _t,ts=new _t;class Mn{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),cn.subVectors(e,t),a.cross(cn);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){cn.subVectors(a,t),kn.subVectors(n,t),Zr.subVectors(e,t);const s=cn.dot(cn),o=cn.dot(kn),c=cn.dot(Zr),l=kn.dot(kn),h=kn.dot(Zr),p=s*l-o*o;if(p===0)return r.set(0,0,0),null;const u=1/p,f=(l*c-o*h)*u,_=(s*h-o*c)*u;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,a,r,s,o,c){return this.getBarycoord(e,t,n,a,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(s,On.y),c.addScaledVector(o,On.z),c)}static getInterpolatedAttribute(e,t,n,a,r,s){return jr.setScalar(0),es.setScalar(0),ts.setScalar(0),jr.fromBufferAttribute(e,t),es.fromBufferAttribute(e,n),ts.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(jr,r.x),s.addScaledVector(es,r.y),s.addScaledVector(ts,r.z),s}static isFrontFacing(e,t,n,a){return cn.subVectors(n,t),kn.subVectors(e,t),cn.cross(kn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),cn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return Mn.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return Mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,r=this.c;let s,o;Ii.subVectors(a,n),Ui.subVectors(r,n),$r.subVectors(e,n);const c=Ii.dot($r),l=Ui.dot($r);if(c<=0&&l<=0)return t.copy(n);Jr.subVectors(e,a);const h=Ii.dot(Jr),p=Ui.dot(Jr);if(h>=0&&p<=h)return t.copy(a);const u=c*p-h*l;if(u<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(n).addScaledVector(Ii,s);Qr.subVectors(e,r);const f=Ii.dot(Qr),_=Ui.dot(Qr);if(_>=0&&f<=_)return t.copy(r);const v=f*l-c*_;if(v<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(Ui,o);const m=h*_-f*p;if(m<=0&&p-h>=0&&f-_>=0)return vl.subVectors(r,a),o=(p-h)/(p-h+(f-_)),t.copy(a).addScaledVector(vl,o);const d=1/(m+v+u);return s=v*d,o=u*d,t.copy(n).addScaledVector(Ii,s).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ai{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,un):un.fromBufferAttribute(r,s),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}const a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),za.subVectors(this.max,sa),Ni.subVectors(e.a,sa),Fi.subVectors(e.b,sa),ki.subVectors(e.c,sa),ei.subVectors(Fi,Ni),ti.subVectors(ki,Fi),li.subVectors(Ni,ki);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-li.z,li.y,ei.z,0,-ei.x,ti.z,0,-ti.x,li.z,0,-li.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-li.y,li.x,0];return!ns(t,Ni,Fi,ki,za)||(t=[1,0,0,0,1,0,0,0,1],!ns(t,Ni,Fi,ki,za))?!1:(Ba.crossVectors(ei,ti),t=[Ba.x,Ba.y,Ba.z],ns(t,Ni,Fi,ki,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zn=[new G,new G,new G,new G,new G,new G,new G,new G],un=new G,Oa=new Ai,Ni=new G,Fi=new G,ki=new G,ei=new G,ti=new G,li=new G,sa=new G,za=new G,Ba=new G,ci=new G;function ns(i,e,t,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){ci.fromArray(i,r);const o=a.x*Math.abs(ci.x)+a.y*Math.abs(ci.y)+a.z*Math.abs(ci.z),c=e.dot(ci),l=t.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Et=new G,Ga=new Ne;let Od=0;class sn extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),a=Xt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),a=Xt(a,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Hc extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vc extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const zd=new Ai,oa=new G,is=new G;class ta{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):zd.setFromPoints(e).getCenter(n);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);const t=oa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(oa,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(is.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(is)),this.expandByPoint(oa.copy(e.center).sub(is))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Bd=0;const an=new ht,as=new St,Oi=new G,jt=new Ai,la=new Ai,Lt=new G;class wt extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rd(e)?Vc:Hc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return as.lookAt(e),as.updateMatrix(),this.applyMatrix4(as.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,r=e.length;a<r;a++){const s=e[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new gt(n,3))}else{const n=Math.min(e.length,t.count);for(let a=0;a<n;a++){const r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ta);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const o=t[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(jt.min,la.min),jt.expandByPoint(Lt),Lt.addVectors(jt.max,la.max),jt.expandByPoint(Lt)):(jt.expandByPoint(la.min),jt.expandByPoint(la.max))}jt.getCenter(n);let a=0;for(let r=0,s=e.count;r<s;r++)Lt.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(Lt));if(t)for(let r=0,s=t.length;r<s;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Lt.fromBufferAttribute(o,l),c&&(Oi.fromBufferAttribute(e,l),Lt.add(Oi)),a=Math.max(a,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,r=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],c=[];for(let x=0;x<n.count;x++)o[x]=new G,c[x]=new G;const l=new G,h=new G,p=new G,u=new Ne,f=new Ne,_=new Ne,v=new G,m=new G;function d(x,A,P){l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,A),p.fromBufferAttribute(n,P),u.fromBufferAttribute(r,x),f.fromBufferAttribute(r,A),_.fromBufferAttribute(r,P),h.sub(l),p.sub(l),f.sub(u),_.sub(u);const U=1/(f.x*_.y-_.x*f.y);isFinite(U)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(U),m.copy(p).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(U),o[x].add(v),o[A].add(v),o[P].add(v),c[x].add(m),c[A].add(m),c[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let x=0,A=b.length;x<A;++x){const P=b[x],U=P.start,D=P.count;for(let z=U,I=U+D;z<I;z+=3)d(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const C=new G,y=new G,T=new G,E=new G;function R(x){T.fromBufferAttribute(a,x),E.copy(T);const A=o[x];C.copy(A),C.sub(T.multiplyScalar(T.dot(A))).normalize(),y.crossVectors(E,A);const U=y.dot(c[x])<0?-1:1;s.setXYZW(x,C.x,C.y,C.z,U)}for(let x=0,A=b.length;x<A;++x){const P=b[x],U=P.start,D=P.count;for(let z=U,I=U+D;z<I;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const a=new G,r=new G,s=new G,o=new G,c=new G,l=new G,h=new G,p=new G;if(e)for(let u=0,f=e.count;u<f;u+=3){const _=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),h.subVectors(s,r),p.subVectors(a,r),h.cross(p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)a.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,r),p.subVectors(a,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,p=o.normalized,u=new l.constructor(c.length*h);let f=0,_=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let d=0;d<h;d++)u[_++]=l[f++]}return new sn(u,h,p)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wt,n=this.index.array,a=this.attributes;for(const o in a){const c=a[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,p=l.length;h<p;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,c=s.length;o<c;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const a={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){const f=l[p];h.push(f.toJSON(e.data))}h.length>0&&(a[c]=h,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const a=e.attributes;for(const l in a){const h=a[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],p=r[l];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,h=s.length;l<h;l++){const p=s[l];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rs=new G,Gd=new G,Hd=new Oe;class Cn{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=rs.subVectors(n,t).cross(Gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const a=e.delta(rs),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hd.getNormalMatrix(e),a=this.coplanarPoint(rs).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Vd=0;class Ti extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Ma,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Ec,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){const s=[];for(const o in r){const c=r[o];delete c.metadata,s.push(c)}return s}if(t){const r=a(e.textures),s=a(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Bn=new G,ss=new G,Ha=new G,Va=new G;class Po{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){ss.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),Va.copy(this.origin).sub(ss);const r=e.distanceTo(t)*.5,s=-this.direction.dot(Ha),o=Va.dot(this.direction),c=-Va.dot(Ha),l=Va.lengthSq(),h=Math.abs(1-s*s);let p,u,f,_;if(h>0)if(p=s*c-o,u=s*o-c,_=r*h,p>=0)if(u>=-_)if(u<=_){const v=1/h;p*=v,u*=v,f=p*(p+s*u+2*o)+u*(s*p+u+2*c)+l}else u=r,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*c)+l;else u<=-_?(p=Math.max(0,-(-s*r+o)),u=p>0?-r:Math.min(Math.max(-r,-c),r),f=-p*p+u*(u+2*c)+l):u<=_?(p=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(p=Math.max(0,-(s*r+o)),u=p>0?r:Math.min(Math.max(-r,-c),r),f=-p*p+u*(u+2*c)+l);else u=s>0?-r:r,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(ss).addScaledVector(Ha,u),f}intersectSphere(e,t){if(e.radius<0)return null;Bn.subVectors(e.center,this.origin);const n=Bn.dot(this.direction),a=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(a>r)return null;const s=Math.sqrt(r-a),o=n-s,c=n+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,s,o,c;const l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,a=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,a=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),p>=0?(o=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),n>c||o>a)||((o>n||n!==n)&&(n=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,a,r){const s=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=e.x-s.x,u=e.y-s.y,f=e.z-s.z,_=t.x-s.x,v=t.y-s.y,m=t.z-s.z,d=n.x-s.x,b=n.y-s.y,C=n.z-s.z,y=Math.abs(c),T=Math.abs(l),E=Math.abs(h);let R,x,A,P,U,D,z,I,B,J,q,j;if(y>=T&&y>=E?(A=c,D=p,B=_,j=d,c>=0?(R=l,x=h,P=u,U=f,z=v,I=m,J=b,q=C):(R=h,x=l,P=f,U=u,z=m,I=v,J=C,q=b)):T>=E?(A=l,D=u,B=v,j=b,l>=0?(R=h,x=c,P=f,U=p,z=m,I=_,J=C,q=d):(R=c,x=h,P=p,U=f,z=_,I=m,J=d,q=C)):(A=h,D=f,B=m,j=C,h>=0?(R=c,x=l,P=p,U=u,z=_,I=v,J=d,q=b):(R=l,x=c,P=u,U=p,z=v,I=_,J=b,q=d)),A===0)return null;const Y=R/A,ee=x/A,ie=1/A,ue=P-Y*D,ve=U-ee*D,Ce=z-Y*B,Re=I-ee*B,Be=J-Y*j,Z=q-ee*j,ne=Be*Re-Z*Ce,me=ue*Z-ve*Be,Le=Ce*ve-Re*ue;if(a){if(ne<0||me<0||Le<0)return null}else if((ne<0||me<0||Le<0)&&(ne>0||me>0||Le>0))return null;const fe=ne+me+Le;if(fe===0)return null;const De=ie*(ne*D+me*B+Le*j);return(fe>0?De<0:De>0)?null:this.at(De/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bi extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xl=new ht,ui=new Po,Wa=new ta,Ml=new G,Xa=new G,qa=new G,Ya=new G,os=new G,Ka=new G,Sl=new G,Za=new G;class dt extends St{constructor(e=new wt,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(r&&o){Ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],p=r[c];h!==0&&(os.fromBufferAttribute(p,e),s?Ka.addScaledVector(os,h):Ka.addScaledVector(os.sub(t),h))}t.add(Ka)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(Wa.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Wa,Ml)===null||ui.origin.distanceToSquared(Ml)>(e.far-e.near)**2))&&(xl.copy(r).invert(),ui.copy(e.ray).applyMatrix4(xl),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let a;const r=this.geometry,s=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,v=u.length;_<v;_++){const m=u[_],d=s[m.materialIndex],b=Math.max(m.start,f.start),C=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,T=C;y<T;y+=3){const E=o.getX(y),R=o.getX(y+1),x=o.getX(y+2);a=$a(this,d,e,n,l,h,p,E,R,x),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=_,d=v;m<d;m+=3){const b=o.getX(m),C=o.getX(m+1),y=o.getX(m+2);a=$a(this,s,e,n,l,h,p,b,C,y),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(s))for(let _=0,v=u.length;_<v;_++){const m=u[_],d=s[m.materialIndex],b=Math.max(m.start,f.start),C=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,T=C;y<T;y+=3){const E=y,R=y+1,x=y+2;a=$a(this,d,e,n,l,h,p,E,R,x),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const _=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=_,d=v;m<d;m+=3){const b=m,C=m+1,y=m+2;a=$a(this,s,e,n,l,h,p,b,C,y),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function Wd(i,e,t,n,a,r,s,o){let c;if(e.side===Yt?c=n.intersectTriangle(s,r,a,!0,o):c=n.intersectTriangle(a,r,s,e.side===xi,o),c===null)return null;Za.copy(o),Za.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Za);return l<t.near||l>t.far?null:{distance:l,point:Za.clone(),object:i}}function $a(i,e,t,n,a,r,s,o,c,l){i.getVertexPosition(o,Xa),i.getVertexPosition(c,qa),i.getVertexPosition(l,Ya);const h=Wd(i,e,t,n,Xa,qa,Ya,Sl);if(h){const p=new G;Mn.getBarycoord(Sl,Xa,qa,Ya,p),a&&(h.uv=Mn.getInterpolatedAttribute(a,o,c,l,p,new Ne)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,o,c,l,p,new Ne)),s&&(h.normal=Mn.getInterpolatedAttribute(s,o,c,l,p,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new G,materialIndex:0};Mn.getNormal(Xa,qa,Ya,u.normal),h.face=u,h.barycoord=p}return h}class Mr extends Vt{constructor(e=null,t=1,n=1,a,r,s,o,c,l=Ft,h=Ft,p,u){super(null,s,o,c,l,h,a,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl extends sn{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zi=new ht,yl=new ht,Ja=[],El=new Ai,Xd=new ht,ca=new dt,ua=new ta;class Sr extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,Xd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),El.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(El)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ta),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),ua.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let o=0;o<n.length;o++)n[o]=a[s+o]}raycast(e,t){const n=this.matrixWorld,a=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,zi),yl.multiplyMatrices(n,zi),ca.matrixWorld=yl,ca.raycast(e,Ja);for(let s=0,o=Ja.length;s<o;s++){const c=Ja[s];c.instanceId=r,c.object=this,t.push(c)}Ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(a*this.count),a,this.count,Cr,Sn));const r=this.morphTexture.source.data.data;let s=0;for(let l=0;l<n.length;l++)s+=n[l];const o=this.geometry.morphTargetsRelative?1:1-s,c=a*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const di=new ta,qd=new Ne(.5,.5),Qa=new G;class Lo{constructor(e=new Cn,t=new Cn,n=new Cn,a=new Cn,r=new Cn,s=new Cn){this.planes=[e,t,n,a,r,s]}set(e,t,n,a,r,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){const a=this.planes,r=e.elements,s=r[0],o=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],f=r[7],_=r[8],v=r[9],m=r[10],d=r[11],b=r[12],C=r[13],y=r[14],T=r[15];if(a[0].setComponents(l-s,f-h,d-_,T-b).normalize(),a[1].setComponents(l+s,f+h,d+_,T+b).normalize(),a[2].setComponents(l+o,f+p,d+v,T+C).normalize(),a[3].setComponents(l-o,f-p,d-v,T-C).normalize(),n)a[4].setComponents(c,u,m,y).normalize(),a[5].setComponents(l-c,f-u,d-m,T-y).normalize();else if(a[4].setComponents(l-c,f-u,d-m,T-y).normalize(),t===Ln)a[5].setComponents(l+c,f+u,d+m,T+y).normalize();else if(t===Ca)a[5].setComponents(c,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);const t=qd.distanceTo(e.center);return di.radius=.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(Qa.x=a.normal.x>0?e.max.x:e.min.x,Qa.y=a.normal.y>0?e.max.y:e.min.y,Qa.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yd extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Al=new ht,ro=new Po,ja=new ta,er=new G;class Kd extends St{constructor(e=new wt,t=new Yd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,a=this.matrixWorld,r=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(a),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Al.copy(a).invert(),ro.copy(e.ray).applyMatrix4(Al);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,p=n.attributes.position;if(l!==null){const u=Math.max(0,s.start),f=Math.min(l.count,s.start+s.count);for(let _=u,v=f;_<v;_++){const m=l.getX(_);er.fromBufferAttribute(p,m),Tl(er,m,c,a,e,t,this)}}else{const u=Math.max(0,s.start),f=Math.min(p.count,s.start+s.count);for(let _=u,v=f;_<v;_++)er.fromBufferAttribute(p,_),Tl(er,_,c,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Tl(i,e,t,n,a,r,s){const o=ro.distanceSqToPoint(i);if(o<t){const c=new G;ro.closestPointToPoint(i,c),c.applyMatrix4(n);const l=a.ray.origin.distanceTo(c);if(l<a.near||l>a.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class Wc extends Vt{constructor(e=[],t=Mi,n,a,r,s,o,c,l,h){super(e,t,n,a,r,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class La extends Vt{constructor(e,t,n=Un,a,r,s,o=Ft,c=Ft,l,h=qn,p=1){if(h!==qn&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:p};super(u,a,r,s,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Zd extends La{constructor(e,t=Un,n=Mi,a,r,s=Ft,o=Ft,c,l=qn){const h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,a,r,s,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xc extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class na extends wt{constructor(e=1,t=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};const o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);const c=[],l=[],h=[],p=[];let u=0,f=0;_("z","y","x",-1,-1,n,t,e,s,r,0),_("z","y","x",1,-1,n,t,-e,s,r,1),_("x","z","y",1,1,e,n,t,a,s,2),_("x","z","y",1,-1,e,n,-t,a,s,3),_("x","y","z",1,-1,e,t,n,a,r,4),_("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(p,2));function _(v,m,d,b,C,y,T,E,R,x,A){const P=y/R,U=T/x,D=y/2,z=T/2,I=E/2,B=R+1,J=x+1;let q=0,j=0;const Y=new G;for(let ee=0;ee<J;ee++){const ie=ee*U-z;for(let ue=0;ue<B;ue++){const ve=ue*P-D;Y[v]=ve*b,Y[m]=ie*C,Y[d]=I,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[d]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),p.push(ue/R),p.push(1-ee/x),q+=1}}for(let ee=0;ee<x;ee++)for(let ie=0;ie<R;ie++){const ue=u+ie+B*ee,ve=u+ie+B*(ee+1),Ce=u+(ie+1)+B*(ee+1),Re=u+(ie+1)+B*ee;c.push(ue,ve,Re),c.push(ve,Ce,Re),j+=6}o.addGroup(f,j,A),f+=j,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Do extends wt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);const r=[],s=[],o=[],c=[],l=new G,h=new Ne;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){const f=n+p/t*a;l.x=e*Math.cos(f),l.y=e*Math.sin(f),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,c.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class br extends wt{constructor(e=1,t=1,n=1,a=32,r=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:c};const l=this;a=Math.floor(a),r=Math.floor(r);const h=[],p=[],u=[],f=[];let _=0;const v=[],m=n/2;let d=0;b(),s===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function b(){const y=new G,T=new G;let E=0;const R=(t-e)/n;for(let x=0;x<=r;x++){const A=[],P=x/r,U=P*(t-e)+e;for(let D=0;D<=a;D++){const z=D/a,I=z*c+o,B=Math.sin(I),J=Math.cos(I);T.x=U*B,T.y=-P*n+m,T.z=U*J,p.push(T.x,T.y,T.z),y.set(B,R,J).normalize(),u.push(y.x,y.y,y.z),f.push(z,1-P),A.push(_++)}v.push(A)}for(let x=0;x<a;x++)for(let A=0;A<r;A++){const P=v[A][x],U=v[A+1][x],D=v[A+1][x+1],z=v[A][x+1];(e>0||A!==0)&&(h.push(P,U,z),E+=3),(t>0||A!==r-1)&&(h.push(U,D,z),E+=3)}l.addGroup(d,E,0),d+=E}function C(y){const T=_,E=new Ne,R=new G;let x=0;const A=y===!0?e:t,P=y===!0?1:-1;for(let D=1;D<=a;D++)p.push(0,m*P,0),u.push(0,P,0),f.push(.5,.5),_++;const U=_;for(let D=0;D<=a;D++){const I=D/a*c+o,B=Math.cos(I),J=Math.sin(I);R.x=A*J,R.y=m*P,R.z=A*B,p.push(R.x,R.y,R.z),u.push(0,P,0),E.x=B*.5+.5,E.y=J*.5*P+.5,f.push(E.x,E.y),_++}for(let D=0;D<a;D++){const z=T+D,I=U+D;y===!0?h.push(I,I+1,z):h.push(I+1,I,z),x+=3}l.addGroup(d,x,y===!0?1:2),d+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rr extends wt{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:a},t=Math.floor(t),a=Ye(a,0,Math.PI*2);const r=[],s=[],o=[],c=[],l=[],h=1/t,p=new G,u=new Ne,f=new G,_=new G,v=new G;let m=0,d=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,f.x=d*1,f.y=-m,f.z=d*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,f.x=d*1,f.y=-m,f.z=d*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(_)}for(let b=0;b<=t;b++){const C=n+b*h*a,y=Math.sin(C),T=Math.cos(C);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*y,p.y=e[E].y,p.z=e[E].x*T,s.push(p.x,p.y,p.z),u.x=b/t,u.y=E/(e.length-1),o.push(u.x,u.y);const R=c[3*E+0]*y,x=c[3*E+1],A=c[3*E+0]*T;l.push(R,x,A)}}for(let b=0;b<t;b++)for(let C=0;C<e.length-1;C++){const y=C+b*e.length,T=y,E=y+e.length,R=y+e.length+1,x=y+1;r.push(T,E,x),r.push(R,x,E)}this.setIndex(r),this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(o,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.points,e.segments,e.phiStart,e.phiLength)}}class Pr extends wt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const r=e/2,s=t/2,o=Math.floor(n),c=Math.floor(a),l=o+1,h=c+1,p=e/o,u=t/c,f=[],_=[],v=[],m=[];for(let d=0;d<h;d++){const b=d*u-s;for(let C=0;C<l;C++){const y=C*p-r;_.push(y,-b,0),v.push(0,0,1),m.push(C/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<o;b++){const C=b+l*d,y=b+l*(d+1),T=b+1+l*(d+1),E=b+1+l*d;f.push(C,y,E),f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lr extends wt{constructor(e=.5,t=1,n=32,a=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:r,thetaLength:s},n=Math.max(3,n),a=Math.max(1,a);const o=[],c=[],l=[],h=[];let p=e;const u=(t-e)/a,f=new G,_=new Ne;for(let v=0;v<=a;v++){for(let m=0;m<=n;m++){const d=r+m/n*s;f.x=p*Math.cos(d),f.y=p*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,h.push(_.x,_.y)}p+=u}for(let v=0;v<a;v++){const m=v*(n+1);for(let d=0;d<n;d++){const b=d+m,C=b,y=b+n+1,T=b+n+2,E=b+1;o.push(C,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}function Qi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];if(wl(a))a.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(wl(a[0])){const r=[];for(let s=0,o=a.length;s<o;s++)r[s]=a[s].clone();e[t][n]=r}else e[t][n]=a.slice();else e[t][n]=a}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=Qi(i[t]);for(const a in n)e[a]=n[a]}return e}function wl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $d(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Jd={clone:Qi,merge:qt};var Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=$d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(a.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(a.value);break;case"v3":this.uniforms[n].value=new G().fromArray(a.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(a.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(a.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class eh extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Dn extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_r,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class th extends Ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_r,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=_o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nh extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ih extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ls={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Cl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Cl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cl(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ah{constructor(e,t,n){const a=this;let r=!1,s=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&a.onStart!==void 0&&a.onStart(h,s,o),r=!0},this.itemEnd=function(h){s++,a.onProgress!==void 0&&a.onProgress(h,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){const p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){const f=l[p],_=l[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const rh=new ah;class Io{constructor(e){this.manager=e!==void 0?e:rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(a,r){n.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Io.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bi=new WeakMap;class sh extends Io{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,s=ls.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let p=Bi.get(s);p===void 0&&(p=[],Bi.set(s,p)),p.push({onLoad:t,onError:a})}return s}const o=Ra("img");function c(){h(),t&&t(this);const p=Bi.get(this)||[];for(let u=0;u<p.length;u++){const f=p[u];f.onLoad&&f.onLoad(this)}Bi.delete(this),r.manager.itemEnd(e)}function l(p){h(),a&&a(p),ls.remove(`image:${e}`);const u=Bi.get(this)||[];for(let f=0;f<u.length;f++){const _=u[f];_.onError&&_.onError(p)}Bi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ls.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class oh extends Io{constructor(e){super(e)}load(e,t,n,a){const r=new Vt,s=new sh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,a),r}}class Uo extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class lh extends Uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const cs=new ht,Rl=new G,Pl=new G;class Yc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lo,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Rl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rl),Pl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){cs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cs,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,s=a?a.z/r.x:1,o=a?a.w/r.y:1,c=a?a.x/r.x:0,l=a?a.y/r.y:0;e.coordinateSystem===Ca||e.reversedDepth?t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(cs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const tr=new G,nr=new ea,Tn=new G;class Kc extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tr,nr,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,nr,Tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(tr,nr,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,nr,Tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ni=new G,Ll=new Ne,Dl=new Ne;class Ut extends Kc{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Ll,Dl),t.subVectors(Dl,Ll)}setViewOffset(e,t,n,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*a/c,t-=s.offsetY*n/l,a*=s.width/c,n*=s.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ch extends Yc{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0}}class uh extends Uo{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Dr extends Kc{constructor(e=-1,t=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let r=n-e,s=n+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class dh extends Yc{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Il extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Gi=-90,Hi=1;class hh extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Ut(Gi,Hi,e,t);a.layers=this.layers,this.add(a);const r=new Ut(Gi,Hi,e,t);r.layers=this.layers,this.add(r);const s=new Ut(Gi,Hi,e,t);s.layers=this.layers,this.add(s);const o=new Ut(Gi,Hi,e,t);o.layers=this.layers,this.add(o);const c=new Ut(Gi,Hi,e,t);c.layers=this.layers,this.add(c);const l=new Ut(Gi,Hi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,r,s,o,c]=t;for(const l of t)this.remove(l);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,o,c,l,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class fh extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Ul=new ht;class Zc{constructor(e,t,n=0,a=1/0){this.ray=new Po(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new Ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ul.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ul),this}intersectObject(e,t=!0,n=[]){return so(e,this,n,t),n.sort(Nl),n}intersectObjects(e,t=!0,n=[]){for(let a=0,r=e.length;a<r;a++)so(e[a],this,n,t);return n.sort(Nl),n}}function Nl(i,e){return i.distance-e.distance}function so(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){const r=i.children;for(let s=0,o=r.length;s<o;s++)so(r[s],e,t,!0)}}const Wo=class Wo{constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=a,this}};Wo.prototype.isMatrix2=!0;let Fl=Wo;function kl(i,e,t,n){const a=ph(n);switch(t){case Fc:return i*e;case Cr:return i*e/a.components*a.byteLength;case bo:return i*e/a.components*a.byteLength;case Si:return i*e*2/a.components*a.byteLength;case yo:return i*e*2/a.components*a.byteLength;case kc:return i*e*3/a.components*a.byteLength;case bn:return i*e*4/a.components*a.byteLength;case Eo:return i*e*4/a.components*a.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ps:case Ds:return Math.max(i,16)*Math.max(e,8)/4;case Rs:case Ls:return Math.max(i,8)*Math.max(e,8)/2;case Is:case Us:case Fs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ns:case mr:case Os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bs:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gs:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hs:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vs:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ws:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xs:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qs:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ys:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ks:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zs:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $s:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Js:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qs:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case js:case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16;case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gr:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ph(i){switch(i){case tn:case Dc:return{byteLength:1,components:1};case Ta:case Ic:case Nn:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case Un:case xo:case Sn:return{byteLength:4,components:1};case Uc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:go}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=go);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $c(){let i=null,e=!1,t=null,n=null;function a(r,s){n=i.requestAnimationFrame(a),t(r,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mh(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,l){const h=c.array,p=c.updateRanges;if(i.bindBuffer(l,o),p.length===0)i.bufferSubData(l,0,h);else{p.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<p.length;f++){const _=p[u],v=p[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++u,p[u]=v)}p.length=u+1;for(let f=0,_=p.length;f<_;f++){const v=p[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:a,remove:r,update:s}}var gh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_h=`#ifdef USE_ALPHAHASH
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
#endif`,vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bh=`#ifdef USE_AOMAP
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
#endif`,Eh=`#ifdef USE_BATCHING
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
#endif`,Ah=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Th=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ch=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Ph=`#ifdef USE_BUMPMAP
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
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Oh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zh=`#define PI 3.141592653589793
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
} // validated`,Bh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gh=`vec3 transformedNormal = objectNormal;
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
#endif`,Hh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kh=`#ifdef USE_ENVMAP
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
#endif`,Zh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$h=`#ifdef USE_ENVMAP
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
#endif`,Jh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qh=`#ifdef USE_ENVMAP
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
#endif`,jh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cf=`#ifdef USE_ENVMAP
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
#endif`,uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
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
#endif`,mf=`uniform sampler2D dfgLUT;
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
}`,gf=`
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xf=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wf=`#if defined( USE_POINTS_UV )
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
#endif`,Cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Df=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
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
#endif`,Uf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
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
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hf=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,np=`float getShadowMask() {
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
}`,ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform samplerCube tCube;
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,Ap=`#define DISTANCE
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
}`,Tp=`#define DISTANCE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cp=`uniform sampler2D tEquirect;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Ip=`#define LAMBERT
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
}`,Up=`#define LAMBERT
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
}`,Np=`#define MATCAP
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
}`,Fp=`#define MATCAP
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
}`,kp=`#define NORMAL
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
}`,Op=`#define NORMAL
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
}`,zp=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Hp=`#define STANDARD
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
}`,Wp=`#define TOON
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
}`,Xp=`uniform float size;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,Kp=`uniform vec3 color;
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
}`,Zp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:gh,alphahash_pars_fragment:_h,alphamap_fragment:vh,alphamap_pars_fragment:xh,alphatest_fragment:Mh,alphatest_pars_fragment:Sh,aomap_fragment:bh,aomap_pars_fragment:yh,batching_pars_vertex:Eh,batching_vertex:Ah,begin_vertex:Th,beginnormal_vertex:wh,bsdfs:Ch,iridescence_fragment:Rh,bumpmap_pars_fragment:Ph,clipping_planes_fragment:Lh,clipping_planes_pars_fragment:Dh,clipping_planes_pars_vertex:Ih,clipping_planes_vertex:Uh,color_fragment:Nh,color_pars_fragment:Fh,color_pars_vertex:kh,color_vertex:Oh,common:zh,cube_uv_reflection_fragment:Bh,defaultnormal_vertex:Gh,displacementmap_pars_vertex:Hh,displacementmap_vertex:Vh,emissivemap_fragment:Wh,emissivemap_pars_fragment:Xh,colorspace_fragment:qh,colorspace_pars_fragment:Yh,envmap_fragment:Kh,envmap_common_pars_fragment:Zh,envmap_pars_fragment:$h,envmap_pars_vertex:Jh,envmap_physical_pars_fragment:cf,envmap_vertex:Qh,fog_vertex:jh,fog_pars_vertex:ef,fog_fragment:tf,fog_pars_fragment:nf,gradientmap_pars_fragment:af,lightmap_pars_fragment:rf,lights_lambert_fragment:sf,lights_lambert_pars_fragment:of,lights_pars_begin:lf,lights_toon_fragment:uf,lights_toon_pars_fragment:df,lights_phong_fragment:hf,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:_f,lights_fragment_end:vf,lightprobes_pars_fragment:xf,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:Sf,logdepthbuf_pars_vertex:bf,logdepthbuf_vertex:yf,map_fragment:Ef,map_pars_fragment:Af,map_particle_fragment:Tf,map_particle_pars_fragment:wf,metalnessmap_fragment:Cf,metalnessmap_pars_fragment:Rf,morphinstance_vertex:Pf,morphcolor_vertex:Lf,morphnormal_vertex:Df,morphtarget_pars_vertex:If,morphtarget_vertex:Uf,normal_fragment_begin:Nf,normal_fragment_maps:Ff,normal_pars_fragment:kf,normal_pars_vertex:Of,normal_vertex:zf,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:Vf,iridescence_pars_fragment:Wf,opaque_fragment:Xf,packing:qf,premultiplied_alpha_fragment:Yf,project_vertex:Kf,dithering_fragment:Zf,dithering_pars_fragment:$f,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:ep,shadowmap_vertex:tp,shadowmask_pars_fragment:np,skinbase_vertex:ip,skinning_pars_vertex:ap,skinning_vertex:rp,skinnormal_vertex:sp,specularmap_fragment:op,specularmap_pars_fragment:lp,tonemapping_fragment:cp,tonemapping_pars_fragment:up,transmission_fragment:dp,transmission_pars_fragment:hp,uv_pars_fragment:fp,uv_pars_vertex:pp,uv_vertex:mp,worldpos_vertex:gp,background_vert:_p,background_frag:vp,backgroundCube_vert:xp,backgroundCube_frag:Mp,cube_vert:Sp,cube_frag:bp,depth_vert:yp,depth_frag:Ep,distance_vert:Ap,distance_frag:Tp,equirect_vert:wp,equirect_frag:Cp,linedashed_vert:Rp,linedashed_frag:Pp,meshbasic_vert:Lp,meshbasic_frag:Dp,meshlambert_vert:Ip,meshlambert_frag:Up,meshmatcap_vert:Np,meshmatcap_frag:Fp,meshnormal_vert:kp,meshnormal_frag:Op,meshphong_vert:zp,meshphong_frag:Bp,meshphysical_vert:Gp,meshphysical_frag:Hp,meshtoon_vert:Vp,meshtoon_frag:Wp,points_vert:Xp,points_frag:qp,shadow_vert:Yp,shadow_frag:Kp,sprite_vert:Zp,sprite_frag:$p},ge={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Rn={basic:{uniforms:qt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:qt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:qt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:qt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:qt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:qt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:qt([ge.points,ge.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:qt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:qt([ge.common,ge.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:qt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:qt([ge.sprite,ge.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:qt([ge.common,ge.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:qt([ge.lights,ge.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Rn.physical={uniforms:qt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const ir={r:0,b:0,g:0},Jp=new ht,Jc=new Oe;Jc.set(-1,0,0,0,1,0,0,0,1);function Qp(i,e,t,n,a,r){const s=new Ge(0);let o=a===!0?0:1,c,l,h=null,p=0,u=null;function f(b){let C=b.isScene===!0?b.background:null;if(C&&C.isTexture){const y=b.backgroundBlurriness>0;C=e.get(C,y)}return C}function _(b){let C=!1;const y=f(b);y===null?m(s,o):y&&y.isColor&&(m(y,1),C=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,C){const y=f(C);y&&(y.isCubeTexture||y.mapping===wr)?(l===void 0&&(l=new dt(new na(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Qi(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(C.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jc),l.material.toneMapped=Ze.getTransfer(y.colorSpace)!==rt,(h!==y||p!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,p=y.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new dt(new Pr(2,2),new on({name:"BackgroundMaterial",uniforms:Qi(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,p=y.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,C){b.getRGB(ir,qc(i)),t.buffers.color.setClear(ir.r,ir.g,ir.b,C,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(b,C=1){s.set(b),o=C,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(s,o)},render:_,addToRenderList:v,dispose:d}}function jp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=u(null);let r=a,s=!1;function o(U,D,z,I,B){let J=!1;const q=p(U,I,z,D);r!==q&&(r=q,l(r.object)),J=f(U,I,z,B),J&&_(U,I,z,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,y(U,D,z,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function p(U,D,z,I){const B=I.wireframe===!0;let J=n[D.id];J===void 0&&(J={},n[D.id]=J);const q=U.isInstancedMesh===!0?U.id:0;let j=J[q];j===void 0&&(j={},J[q]=j);let Y=j[z.id];Y===void 0&&(Y={},j[z.id]=Y);let ee=Y[B];return ee===void 0&&(ee=u(c()),Y[B]=ee),ee}function u(U){const D=[],z=[],I=[];for(let B=0;B<t;B++)D[B]=0,z[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:I,object:U,attributes:{},index:null}}function f(U,D,z,I){const B=r.attributes,J=D.attributes;let q=0;const j=z.getAttributes();for(const Y in j)if(j[Y].location>=0){const ie=B[Y];let ue=J[Y];if(ue===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ue=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ue=U.instanceColor)),ie===void 0||ie.attribute!==ue||ue&&ie.data!==ue.data)return!0;q++}return r.attributesNum!==q||r.index!==I}function _(U,D,z,I){const B={},J=D.attributes;let q=0;const j=z.getAttributes();for(const Y in j)if(j[Y].location>=0){let ie=J[Y];ie===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor));const ue={};ue.attribute=ie,ie&&ie.data&&(ue.data=ie.data),B[Y]=ue,q++}r.attributes=B,r.attributesNum=q,r.index=I}function v(){const U=r.newAttributes;for(let D=0,z=U.length;D<z;D++)U[D]=0}function m(U){d(U,0)}function d(U,D){const z=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;z[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),B[U]!==D&&(i.vertexAttribDivisor(U,D),B[U]=D)}function b(){const U=r.newAttributes,D=r.enabledAttributes;for(let z=0,I=D.length;z<I;z++)D[z]!==U[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function C(U,D,z,I,B,J,q){q===!0?i.vertexAttribIPointer(U,D,z,B,J):i.vertexAttribPointer(U,D,z,I,B,J)}function y(U,D,z,I){v();const B=I.attributes,J=z.getAttributes(),q=D.defaultAttributeValues;for(const j in J){const Y=J[j];if(Y.location>=0){let ee=B[j];if(ee===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){const ie=ee.normalized,ue=ee.itemSize,ve=e.get(ee);if(ve===void 0)continue;const Ce=ve.buffer,Re=ve.type,Be=ve.bytesPerElement,Z=Re===i.INT||Re===i.UNSIGNED_INT||ee.gpuType===xo;if(ee.isInterleavedBufferAttribute){const ne=ee.data,me=ne.stride,Le=ee.offset;if(ne.isInstancedInterleavedBuffer){for(let fe=0;fe<Y.locationSize;fe++)d(Y.location+fe,ne.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let fe=0;fe<Y.locationSize;fe++)m(Y.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let fe=0;fe<Y.locationSize;fe++)C(Y.location+fe,ue/Y.locationSize,Re,ie,me*Be,(Le+ue/Y.locationSize*fe)*Be,Z)}else{if(ee.isInstancedBufferAttribute){for(let ne=0;ne<Y.locationSize;ne++)d(Y.location+ne,ee.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ne=0;ne<Y.locationSize;ne++)m(Y.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let ne=0;ne<Y.locationSize;ne++)C(Y.location+ne,ue/Y.locationSize,Re,ie,ue*Be,ue/Y.locationSize*ne*Be,Z)}}else if(q!==void 0){const ie=q[j];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Y.location,ie);break;case 3:i.vertexAttrib3fv(Y.location,ie);break;case 4:i.vertexAttrib4fv(Y.location,ie);break;default:i.vertexAttrib1fv(Y.location,ie)}}}}b()}function T(){A();for(const U in n){const D=n[U];for(const z in D){const I=D[z];for(const B in I){const J=I[B];for(const q in J)h(J[q].object),delete J[q];delete I[B]}}delete n[U]}}function E(U){if(n[U.id]===void 0)return;const D=n[U.id];for(const z in D){const I=D[z];for(const B in I){const J=I[B];for(const q in J)h(J[q].object),delete J[q];delete I[B]}}delete n[U.id]}function R(U){for(const D in n){const z=n[D];for(const I in z){const B=z[I];if(B[U.id]===void 0)continue;const J=B[U.id];for(const q in J)h(J[q].object),delete J[q];delete B[U.id]}}}function x(U){for(const D in n){const z=n[D],I=U.isInstancedMesh===!0?U.id:0,B=z[I];if(B!==void 0){for(const J in B){const q=B[J];for(const j in q)h(q[j].object),delete q[j];delete B[J]}delete z[I],Object.keys(z).length===0&&delete n[D]}}}function A(){P(),s=!0,r!==a&&(r=a,l(r.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function em(i,e,t){let n;function a(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function s(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function tm(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(R){return!(R!==bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const x=R===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==tn&&R!==Sn&&!x&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Ue("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const p=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:y,maxSamples:T,samples:E}}function nm(i){const e=this;let t=null,n=0,a=!1,r=!1;const s=new Cn,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const f=p.length!==0||u||n!==0||a;return a=u,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,f){const _=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,d=i.get(p);if(!a||_===null||_.length===0||r&&!m)r?h(null):l();else{const b=r?0:n,C=b*4;let y=d.clippingState||null;c.value=y,y=h(_,u,C,f);for(let T=0;T!==C;++T)y[T]=t[T];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,f,_){const v=p!==null?p.length:0;let m=null;if(v!==0){if(m=c.value,_!==!0||m===null){const d=f+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let C=0,y=f;C!==v;++C,y+=4)s.copy(p[C]).applyMatrix4(b,o),s.normal.toArray(m,y),m[y+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const Ki=4,im=6,am=20,rm=256,da=new Dr,Ol=new Ge;let us=null,ds=0,hs=0,fs=!1;const sm=new G,hi=new G;class oo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,a=100,r={}){const{size:s=256,position:o=sm}=r;us=this._renderer.getRenderTarget(),ds=this._renderer.getActiveCubeFace(),hs=this._renderer.getActiveMipmapLevel(),fs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,a,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(us,ds,hs),this._renderer.xr.enabled=fs,e.scissorTest=!1,Vi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),us=this._renderer.getRenderTarget(),ds=this._renderer.getActiveCubeFace(),hs=this._renderer.getActiveMipmapLevel(),fs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:Nn,format:bn,colorSpace:vr,depthBuffer:!1},a=zl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zl(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=om(r)),this._blurMaterial=cm(r,e,t),this._ggxMaterial=lm(r,e,t)}return a}_compileMaterial(e){const t=new dt(new wt,e);this._renderer.compile(t,da)}_sceneToCubeUV(e,t,n,a,r){const c=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,u=p.autoClear,f=p.toneMapping;p.getClearColor(Ol),p.toneMapping=In,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(a),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new na,new bi({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let d=!1;const b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,d=!0):(m.color.copy(Ol),d=!0);for(let C=0;C<6;C++){const y=C%3;y===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[C],r.y,r.z)):y===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[C]));const T=this._cubeSize;Vi(a,y*T,C>2?T:0,T,T),p.setRenderTarget(a),d&&p.render(v,c),p.render(e,c)}p.toneMapping=f,p.autoClear=u,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===Mi||e.mapping===Ji;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const r=a?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Vi(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(s,da)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const a=this._renderer,r=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[n];o.material=s;const c=s.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),p=Math.sqrt(l*l-h*h),u=l*1.25,f=p*u,{_lodMax:_}=this,v=this._sizeLods[n],m=3*v*(n>_-Ki?n-_+Ki:0),d=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=_-t,Vi(r,m,d,3*v,2*v),a.setRenderTarget(r),a.render(o,da),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=_-n,Vi(e,m,d,3*v,2*v),a.setRenderTarget(e),a.render(o,da)}_blur(e,t,n,a){const r=this._pingPongRenderTarget,s=Math.min(a,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,s),this._blurPass(r,e,n,n,s)}_blurPass(e,t,n,a,r){const s=this._renderer,o=this._blurMaterial,c=this._lodMeshes[a];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;const h=this._sizeLods[a],p=3*h*(a>this._lodMax-Ki?a-this._lodMax+Ki:0),u=4*(this._cubeSize-h);Vi(t,p,u,3*h,2*h),s.setRenderTarget(t),s.render(c,da)}}function om(i){const e=[],t=[];let n=i;const a=i-Ki+1+im;for(let r=0;r<a;r++){const s=Math.pow(2,n);e.push(s);const o=1/(s-2),c=-o,l=1+o,h=[c,c,l,c,l,l,c,c,l,l,c,l],p=6,u=6,f=3,_=new Float32Array(f*u*p),v=new Float32Array(f*u*p);for(let d=0;d<p;d++){const b=d%3*2/3-1,C=d>2?0:-1,y=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];_.set(y,f*u*d);for(let T=0;T<u;T++){const E=h[T*2]*2-1,R=h[T*2+1]*2-1;d===0?hi.set(1,R,E):d===1?hi.set(-E,1,-R):d===2?hi.set(-E,R,1):d===3?hi.set(-1,R,-E):d===4?hi.set(-E,-1,R):hi.set(E,R,-1),hi.toArray(v,(d*u+T)*f)}}const m=new wt;m.setAttribute("position",new sn(_,f)),m.setAttribute("outputDirection",new sn(v,f)),t.push(new dt(m,null)),n>Ki&&n--}return{lodMeshes:t,sizeLods:e}}function zl(i,e,t){const n=new yn(i,e,t);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vi(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function lm(i,e,t){return new on({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ir(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function cm(i,e,t){return new on({name:"SphericalGaussianBlur",defines:{SAMPLES:am,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ir(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Bl(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ir(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Gl(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ir(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Ir(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Qc extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new Wc(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new na(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Wn});r.uniforms.tEquirect.value=t;const s=new dt(a,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=kt),new hh(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,a);e.setRenderTarget(r)}}function um(i){let e=new WeakMap,t=new WeakMap,n=null;function a(u,f=!1){return u==null?null:f?s(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Or||f===zr)if(e.has(u)){const _=e.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const v=new Qc(_.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){const f=u.mapping,_=f===Or||f===zr,v=f===Mi||f===Ji;if(_||v){let m=t.get(u);const d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new oo(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const b=u.image;return _&&b&&b.height>0||v&&b&&c(b)?(n===null&&(n=new oo(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Or?u.mapping=Mi:f===zr&&(u.mapping=Ji),u}function c(u){let f=0;const _=6;for(let v=0;v<_;v++)u[v]!==void 0&&f++;return f===_}function l(u){const f=u.target;f.removeEventListener("dispose",l);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:p}}function dm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&Zi("WebGLRenderer: "+n+" extension not supported."),a}}}function hm(i,e,t,n){const a={},r=new WeakMap;function s(p){const u=p.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",s),delete a[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(p,u){return a[u.id]===!0||(u.addEventListener("dispose",s),a[u.id]=!0,t.memory.geometries++),u}function c(p){const u=p.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function l(p){const u=[],f=p.index,_=p.attributes.position;let v=0;if(_===void 0)return;if(f!==null){const b=f.array;v=f.version;for(let C=0,y=b.length;C<y;C+=3){const T=b[C+0],E=b[C+1],R=b[C+2];u.push(T,E,E,R,R,T)}}else{const b=_.array;v=_.version;for(let C=0,y=b.length/3-1;C<y;C+=3){const T=C+0,E=C+1,R=C+2;u.push(T,E,E,R,R,T)}}const m=new(_.count>=65535?Vc:Hc)(u,1);m.version=v;const d=r.get(p);d&&e.remove(d),r.set(p,m)}function h(p){const u=r.get(p);if(u){const f=p.index;f!==null&&u.version<f.version&&l(p)}else l(p);return r.get(p)}return{get:o,update:c,getWireframeAttribute:h}}function fm(i,e,t){let n;function a(p){n=p}let r,s;function o(p){r=p.type,s=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*s),t.update(u,n,1)}function l(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*s,f),t.update(u,n,f))}function h(p,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,n,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function pm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function mm(i,e,t){const n=new WeakMap,a=new _t;function r(s,o,c){const l=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==p){let A=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let C=0;f===!0&&(C=1),_===!0&&(C=2),v===!0&&(C=3);let y=o.attributes.position.count*C,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*T*4*p),R=new zc(E,y,T,p);R.type=Sn,R.needsUpdate=!0;const x=C*4;for(let P=0;P<p;P++){const U=m[P],D=d[P],z=b[P],I=y*T*4*P;for(let B=0;B<U.count;B++){const J=B*x;f===!0&&(a.fromBufferAttribute(U,B),E[I+J+0]=a.x,E[I+J+1]=a.y,E[I+J+2]=a.z,E[I+J+3]=0),_===!0&&(a.fromBufferAttribute(D,B),E[I+J+4]=a.x,E[I+J+5]=a.y,E[I+J+6]=a.z,E[I+J+7]=0),v===!0&&(a.fromBufferAttribute(z,B),E[I+J+8]=a.x,E[I+J+9]=a.y,E[I+J+10]=a.z,E[I+J+11]=z.itemSize===4?a.w:1)}}u={count:p,texture:R,size:new Ne(y,T)},n.set(o,u),o.addEventListener("dispose",A)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function gm(i,e,t,n,a){let r=new WeakMap;function s(l){const h=a.render.frame,p=l.geometry,u=e.get(l,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}const _m={[Ac]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[wc]:"CINEON_TONE_MAPPING",[vo]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function vm(i,e,t,n,a,r){const s=new yn(e,t,{type:i,depthBuffer:a,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new wt;l.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new gt([0,2,0,0,2,0],2));const h=new eh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new dt(l,h),u=new Dr(-1,1,1,-1,0,1);let f=null,_=null,v=!1,m,d=null,b=[],C=!1;this.setSize=function(y,T){s.setSize(y,T),o!==null&&o.setSize(y,T),c!==null&&c.setSize(y,T);for(let E=0;E<b.length;E++){const R=b[E];R.setSize&&R.setSize(y,T)}},this.setEffects=function(y){b=y,C=b.length>0&&b[0].isRenderPass===!0;const T=s.width,E=s.height;b.length>0&&o===null&&(o=new yn(T,E,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),c=new yn(T,E,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<b.length;R++){const x=b[R];x.setSize&&x.setSize(T,E)}},this.begin=function(y,T){if(v||y.toneMapping===In&&b.length===0)return!1;if(d=T,T!==null){const E=T.width,R=T.height;(s.width!==E||s.height!==R)&&this.setSize(E,R)}return C===!1&&y.setRenderTarget(s),m=y.toneMapping,y.toneMapping=In,!0},this.hasRenderPass=function(){return C},this.end=function(y,T){y.toneMapping=m,v=!0;let E=s,R=o;for(let x=0;x<b.length;x++){const A=b[x];A.enabled!==!1&&(A.render(y,R,E,T),A.needsSwap!==!1&&(E=R,R=R===o?c:o))}if(f!==y.outputColorSpace||_!==y.toneMapping){f=y.outputColorSpace,_=y.toneMapping,h.defines={},Ze.getTransfer(f)===rt&&(h.defines.SRGB_TRANSFER="");const x=_m[_];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(d),y.render(p,u),d=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}const jc=new Vt,lo=new La(1,1),eu=new zc,tu=new Pd,nu=new Wc,Hl=[],Vl=[],Wl=new Float32Array(16),Xl=new Float32Array(9),ql=new Float32Array(4);function ia(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let r=Hl[a];if(r===void 0&&(r=new Float32Array(a),Hl[a]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ur(i,e){let t=Vl[e];t===void 0&&(t=new Int32Array(e),Vl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function Sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function ym(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;ql.set(n),i.uniformMatrix2fv(this.addr,!1,ql),Rt(t,n)}}function Em(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Xl.set(n),i.uniformMatrix3fv(this.addr,!1,Xl),Rt(t,n)}}function Am(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Wl.set(n),i.uniformMatrix4fv(this.addr,!1,Wl),Rt(t,n)}}function Tm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function Cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function Pm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function Dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function Im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function Um(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(lo.compareFunction=t.isReversedDepthBuffer()?To:Ao,r=lo):r=jc,t.setTexture2D(e||r,a)}function Nm(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||tu,a)}function Fm(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||nu,a)}function km(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||eu,a)}function Om(i){switch(i){case 5126:return xm;case 35664:return Mm;case 35665:return Sm;case 35666:return bm;case 35674:return ym;case 35675:return Em;case 35676:return Am;case 5124:case 35670:return Tm;case 35667:case 35671:return wm;case 35668:case 35672:return Cm;case 35669:case 35673:return Rm;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return km}}function zm(i,e){i.uniform1fv(this.addr,e)}function Bm(i,e){const t=ia(e,this.size,2);i.uniform2fv(this.addr,t)}function Gm(i,e){const t=ia(e,this.size,3);i.uniform3fv(this.addr,t)}function Hm(i,e){const t=ia(e,this.size,4);i.uniform4fv(this.addr,t)}function Vm(i,e){const t=ia(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wm(i,e){const t=ia(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xm(i,e){const t=ia(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qm(i,e){i.uniform1iv(this.addr,e)}function Ym(i,e){i.uniform2iv(this.addr,e)}function Km(i,e){i.uniform3iv(this.addr,e)}function Zm(i,e){i.uniform4iv(this.addr,e)}function $m(i,e){i.uniform1uiv(this.addr,e)}function Jm(i,e){i.uniform2uiv(this.addr,e)}function Qm(i,e){i.uniform3uiv(this.addr,e)}function jm(i,e){i.uniform4uiv(this.addr,e)}function eg(i,e,t){const n=this.cache,a=e.length,r=Ur(t,a);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));let s;this.type===i.SAMPLER_2D_SHADOW?s=lo:s=jc;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||s,r[o])}function tg(i,e,t){const n=this.cache,a=e.length,r=Ur(t,a);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||tu,r[s])}function ng(i,e,t){const n=this.cache,a=e.length,r=Ur(t,a);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||nu,r[s])}function ig(i,e,t){const n=this.cache,a=e.length,r=Ur(t,a);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||eu,r[s])}function ag(i){switch(i){case 5126:return zm;case 35664:return Bm;case 35665:return Gm;case 35666:return Hm;case 35674:return Vm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Km;case 35669:case 35673:return Zm;case 5125:return $m;case 36294:return Jm;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}class rg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Om(t.type)}}class sg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ag(t.type)}}class og{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let r=0,s=a.length;r!==s;++r){const o=a[r];o.setValue(e,t[o.id],n)}}}const ps=/(\w+)(\])?(\[|\.)?/g;function Yl(i,e){i.seq.push(e),i.map[e.id]=e}function lg(i,e,t){const n=i.name,a=n.length;for(ps.lastIndex=0;;){const r=ps.exec(n),s=ps.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===a){Yl(t,l===void 0?new rg(o,i,e):new sg(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new og(o),Yl(t,p)),t=p}}}class dr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);lg(o,c,this)}const a=[],r=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,n,a){const r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,s=t.length;r!==s;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,r=e.length;a!==r;++a){const s=e[a];s.id in t&&n.push(s)}return n}}function Kl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const cg=37297;let ug=0;function dg(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const Zl=new Oe;function hg(i){Ze._getMatrix(Zl,Ze.workingColorSpace,i);const e=`mat3( ${Zl.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $l(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+dg(i.getShaderSource(e),o)}else return r}function fg(i,e){const t=hg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const pg={[Ac]:"Linear",[Tc]:"Reinhard",[wc]:"Cineon",[vo]:"ACESFilmic",[Rc]:"AgX",[Pc]:"Neutral",[Cc]:"Custom"};function mg(i,e){const t=pg[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ar=new G;function gg(){Ze.getLuminanceCoefficients(ar);const i=ar.x.toFixed(4),e=ar.y.toFixed(4),t=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function vg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const r=i.getActiveAttrib(e,a),s=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function ma(i){return i!==""}function Jl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ql(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(i){return i.replace(Mg,bg)}const Sg=new Map;function bg(i,e){let t=Xe[e];if(t===void 0){const n=Sg.get(e);if(n!==void 0)t=Xe[n],Ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return co(t)}const yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jl(i){return i.replace(yg,Eg)}function Eg(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function ec(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Ag={[xa]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function Tg(i){return Ag[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const wg={[Mi]:"ENVMAP_TYPE_CUBE",[Ji]:"ENVMAP_TYPE_CUBE",[wr]:"ENVMAP_TYPE_CUBE_UV"};function Cg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":wg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Rg={[Ji]:"ENVMAP_MODE_REFRACTION"};function Pg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Lg={[_o]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function Dg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lg[i.combine]||"ENVMAP_BLENDING_NONE"}function Ig(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ug(i,e,t,n){const a=i.getContext(),r=t.defines;let s=t.vertexShader,o=t.fragmentShader;const c=Tg(t),l=Cg(t),h=Pg(t),p=Dg(t),u=Ig(t),f=_g(t),_=vg(r),v=a.createProgram();let m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ma).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ma).join(`
`),d.length>0&&(d+=`
`)):(m=[ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),d=[ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?Xe.tonemapping_pars_fragment:"",t.toneMapping!==In?mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,fg("linearToOutputTexel",t.outputColorSpace),gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),s=co(s),s=Jl(s,t),s=Ql(s,t),o=co(o),o=Jl(o,t),o=Ql(o,t),s=jl(s),o=jl(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const C=b+m+s,y=b+d+o,T=Kl(a,a.VERTEX_SHADER,C),E=Kl(a,a.FRAGMENT_SHADER,y);a.attachShader(v,T),a.attachShader(v,E),t.index0AttributeName!==void 0?a.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function R(U){if(i.debug.checkShaderErrors){const D=a.getProgramInfoLog(v)||"",z=a.getShaderInfoLog(T)||"",I=a.getShaderInfoLog(E)||"",B=D.trim(),J=z.trim(),q=I.trim();let j=!0,Y=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,v,T,E);else{const ee=$l(a,T,"vertex"),ie=$l(a,E,"fragment");je("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+B+`
`+ee+`
`+ie)}else B!==""?Ue("WebGLProgram: Program Info Log:",B):(J===""||q==="")&&(Y=!1);Y&&(U.diagnostics={runnable:j,programLog:B,vertexShader:{log:J,prefix:m},fragmentShader:{log:q,prefix:d}})}a.deleteShader(T),a.deleteShader(E),x=new dr(a,v),A=xg(a,v)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=a.getProgramParameter(v,cg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ug++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}let Ng=0;class Fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kg(e),t.set(e,n)),n}}class kg{constructor(e){this.id=Ng++,this.code=e,this.usedTimes=0}}function Og(i){return i===Si||i===mr||i===gr}function zg(i,e,t,n,a,r){const s=new Ro,o=new Fg,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function v(x,A,P,U,D,z){const I=U.fog,B=D.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=e.get(x.envMap||J,q),Y=j&&j.mapping===wr?j.image.height:null,ee=f[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&Ue("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ue=ie!==void 0?ie.length:0;let ve=0;B.morphAttributes.position!==void 0&&(ve=1),B.morphAttributes.normal!==void 0&&(ve=2),B.morphAttributes.color!==void 0&&(ve=3);let Ce,Re,Be,Z;if(ee){const at=Rn[ee];Ce=at.vertexShader,Re=at.fragmentShader}else{Ce=x.vertexShader,Re=x.fragmentShader;const at=o.getVertexShaderStage(x),$e=o.getFragmentShaderStage(x);o.update(x,at,$e),Be=at.id,Z=$e.id}const ne=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Le=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,De=!!x.map,pt=!!x.matcap,Ie=!!j,Fe=!!x.aoMap,Je=!!x.lightMap,He=!!x.bumpMap&&x.wireframe===!1,Ve=!!x.normalMap,ct=!!x.displacementMap,st=!!x.emissiveMap,tt=!!x.metalnessMap,nt=!!x.roughnessMap,F=x.anisotropy>0,vt=x.clearcoat>0,Ke=x.dispersion>0,M=x.retroreflectivity>0,g=x.iridescence>0,w=x.sheen>0,L=x.transmission>0,O=F&&!!x.anisotropyMap,X=vt&&!!x.clearcoatMap,Q=vt&&!!x.clearcoatNormalMap,H=vt&&!!x.clearcoatRoughnessMap,$=g&&!!x.iridescenceMap,re=g&&!!x.iridescenceThicknessMap,ce=w&&!!x.sheenColorMap,oe=w&&!!x.sheenRoughnessMap,se=!!x.specularMap,be=!!x.specularColorMap,Pe=!!x.specularIntensityMap,ke=L&&!!x.transmissionMap,N=L&&!!x.thicknessMap,de=!!x.gradientMap,te=!!x.alphaMap,he=x.alphaTest>0,pe=!!x.alphaHash,ae=!!x.extensions;let Te=In;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Te=i.toneMapping);const ye={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Ce,fragmentShader:Re,defines:x.defines,customVertexShaderID:Be,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:Le,instancingColor:Le&&D.instanceColor!==null,instancingMorph:Le&&D.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:pt,envMap:Ie,envMapMode:Ie&&j.mapping,envMapCubeUVHeight:Y,aoMap:Fe,lightMap:Je,bumpMap:He,normalMap:Ve,displacementMap:ct,emissiveMap:st,normalMapObjectSpace:Ve&&x.normalMapType===$u,normalMapTangentSpace:Ve&&x.normalMapType===_r,packedNormalMap:Ve&&x.normalMapType===_r&&Og(x.normalMap.format),metalnessMap:tt,roughnessMap:nt,anisotropy:F,anisotropyMap:O,clearcoat:vt,clearcoatMap:X,clearcoatNormalMap:Q,clearcoatRoughnessMap:H,dispersion:Ke,retroreflection:M,iridescence:g,iridescenceMap:$,iridescenceThicknessMap:re,sheen:w,sheenColorMap:ce,sheenRoughnessMap:oe,specularMap:se,specularColorMap:be,specularIntensityMap:Pe,transmission:L,transmissionMap:ke,thicknessMap:N,gradientMap:de,opaque:x.transparent===!1&&x.blending===Ma&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:he,alphaHash:pe,combine:x.combine,mapUv:De&&_(x.map.channel),aoMapUv:Fe&&_(x.aoMap.channel),lightMapUv:Je&&_(x.lightMap.channel),bumpMapUv:He&&_(x.bumpMap.channel),normalMapUv:Ve&&_(x.normalMap.channel),displacementMapUv:ct&&_(x.displacementMap.channel),emissiveMapUv:st&&_(x.emissiveMap.channel),metalnessMapUv:tt&&_(x.metalnessMap.channel),roughnessMapUv:nt&&_(x.roughnessMap.channel),anisotropyMapUv:O&&_(x.anisotropyMap.channel),clearcoatMapUv:X&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Q&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&_(x.sheenRoughnessMap.channel),specularMapUv:se&&_(x.specularMap.channel),specularColorMapUv:be&&_(x.specularColorMap.channel),specularIntensityMapUv:Pe&&_(x.specularIntensityMap.channel),transmissionMapUv:ke&&_(x.transmissionMap.channel),thicknessMapUv:N&&_(x.thicknessMap.channel),alphaMapUv:te&&_(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ve||F),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(De||te),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:me,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ve,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===rt,decodeVideoTextureEmissive:st&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ht,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function m(x){const A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)A.push(P),A.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(d(A,x),b(A,x),A.push(i.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function d(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function b(x,A){s.disableAll(),A.instancing&&s.enable(0),A.instancingColor&&s.enable(1),A.instancingMorph&&s.enable(2),A.matcap&&s.enable(3),A.envMap&&s.enable(4),A.normalMapObjectSpace&&s.enable(5),A.normalMapTangentSpace&&s.enable(6),A.clearcoat&&s.enable(7),A.iridescence&&s.enable(8),A.alphaTest&&s.enable(9),A.vertexColors&&s.enable(10),A.vertexAlphas&&s.enable(11),A.vertexUv1s&&s.enable(12),A.vertexUv2s&&s.enable(13),A.vertexUv3s&&s.enable(14),A.vertexTangents&&s.enable(15),A.anisotropy&&s.enable(16),A.alphaHash&&s.enable(17),A.batching&&s.enable(18),A.dispersion&&s.enable(19),A.retroreflection&&s.enable(24),A.batchingColor&&s.enable(20),A.gradientMap&&s.enable(21),A.packedNormalMap&&s.enable(22),A.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.reversedDepthBuffer&&s.enable(4),A.skinning&&s.enable(5),A.morphTargets&&s.enable(6),A.morphNormals&&s.enable(7),A.morphColors&&s.enable(8),A.premultipliedAlpha&&s.enable(9),A.shadowMapEnabled&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),A.decodeVideoTextureEmissive&&s.enable(20),A.alphaToCoverage&&s.enable(21),A.numLightProbeGrids>0&&s.enable(22),A.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function C(x){const A=f[x.type];let P;if(A){const U=Rn[A];P=Jd.clone(U.uniforms)}else P=x.uniforms;return P}function y(x,A){let P=h.get(A);return P!==void 0?++P.usedTimes:(P=new Ug(i,A,x,a),l.push(P),h.set(A,P)),P}function T(x){if(--x.usedTimes===0){const A=l.indexOf(x);l[A]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function R(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:C,acquireProgram:y,releaseProgram:T,releaseShaderCache:E,programs:l,dispose:R}}function Bg(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,c){i.get(s)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nc(){const i=[];let e=0;const t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function s(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,v,m,d){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:_,materialVariant:s(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:d},i[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=_,b.materialVariant=s(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=m,b.group=d),e++,b}function c(u,f,_,v,m,d,b){b.reversedDepth===!0&&(m=-m);const C=o(u,f,_,v,m,d);_.transmission>0?n.push(C):_.transparent===!0?a.push(C):t.push(C)}function l(u,f,_,v,m,d){const b=o(u,f,_,v,m,d);_.transmission>0?n.unshift(b):_.transparent===!0?a.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||Gg),n.length>1&&n.sort(f||tc),a.length>1&&a.sort(f||tc)}function p(){for(let u=e,f=i.length;u<f;u++){const _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:c,unshift:l,finish:p,sort:h}}function Hg(){let i=new WeakMap;function e(n,a){const r=i.get(n);let s;return r===void 0?(s=new nc,i.set(n,[s])):a>=r.length?(s=new nc,r.push(s)):s=r[a],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ge};break;case"SpotLight":t={position:new G,direction:new G,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Wg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Xg=0;function qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yg(i){const e=new Vg,t=Wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);const a=new G,r=new ht,s=new ht;function o(l){let h=0,p=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,_=0,v=0,m=0,d=0,b=0,C=0,y=0,T=0,E=0,R=0,x=0,A=0,P=0;l.sort(qg);for(let D=0,z=l.length;D<z;D++){const I=l[D],B=I.color,J=I.intensity,q=I.distance;let j=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Si?j=I.shadow.map.texture:j=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*J,p+=B.g*J,u+=B.b*J;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],J);P++}else if(I.isSunLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ee=I.shadow,ie=t.get(I);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[_]=ie,n.sunShadowMap[_]=j;const ue=ee.getViewportCount();for(let ve=0;ve<ue;ve++)n.sunShadowMatrix[v+ve]=ee.getMatrix(ve),n.sunShadowCascade[v+ve]=ee._cascadeData[ve];v+=ue,_++}n.sun[f]=Y,f++}else if(I.isDirectionalLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ee=I.shadow,ie=t.get(I);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=Y,m++}else if(I.isSpotLight){const Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(B).multiplyScalar(J),Y.distance=q,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[b]=Y;const ee=I.shadow;if(I.map&&(n.spotLightMap[x]=I.map,x++,ee.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[b]=ee.matrix,I.castShadow){const ie=t.get(I);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,n.spotShadow[b]=ie,n.spotShadowMap[b]=j,R++}b++}else if(I.isRectAreaLight){const Y=e.get(I);Y.color.copy(B).multiplyScalar(J),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[C]=Y,C++}else if(I.isPointLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){const ee=I.shadow,ie=t.get(I);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,n.pointShadow[d]=ie,n.pointShadowMap[d]=j,n.pointShadowMatrix[d]=I.shadow.matrix,E++}n.point[d]=Y,d++}else if(I.isHemisphereLight){const Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(J),Y.groundColor.copy(I.groundColor).multiplyScalar(J),n.hemi[y]=Y,y++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;const U=n.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==d||U.spotLength!==b||U.rectAreaLength!==C||U.hemiLength!==y||U.numSunShadows!==_||U.numDirectionalShadows!==T||U.numPointShadows!==E||U.numSpotShadows!==R||U.numSpotMaps!==x||U.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=C,n.point.length=d,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+x-A,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,U.sunLength=f,U.directionalLength=m,U.pointLength=d,U.spotLength=b,U.rectAreaLength=C,U.hemiLength=y,U.numSunShadows=_,U.numDirectionalShadows=T,U.numPointShadows=E,U.numSpotShadows=R,U.numSpotMaps=x,U.numLightProbes=P,n.version=Xg++)}function c(l,h){let p=0,u=0,f=0,_=0,v=0,m=0;const d=h.matrixWorldInverse;for(let b=0,C=l.length;b<C;b++){const y=l[b];if(y.isSunLight){const T=n.sun[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),p++}else if(y.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(d),u++}else if(y.isSpotLight){const T=n.spot[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(d),_++}else if(y.isRectAreaLight){const T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),s.identity(),r.copy(y.matrixWorld),r.premultiply(d),s.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),v++}else if(y.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:n}}function ic(i){const e=new Yg(i),t=[],n=[],a=[];function r(u){p.camera=u,t.length=0,n.length=0,a.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function c(u){a.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}const p={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o,pushLightProbeGrid:c}}function Kg(i){let e=new WeakMap;function t(a,r=0){const s=e.get(a);let o;return s===void 0?(o=new ic(i),e.set(a,[o])):r>=s.length?(o=new ic(i),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`,Jg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Qg=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],ac=new ht,ha=new G,ms=new G;function jg(i,e,t){let n=new Lo;const a=new Ne,r=new Ne,s=new _t,o=new nh,c=new ih,l={},h=t.maxTextureSize,p={[xi]:Yt,[Yt]:xi,[Ht]:Ht},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Zg,fragmentShader:$g}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const _=new wt;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dt(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let d=this.type;this.render=function(E,R,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===bc&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);const A=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Wn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=d!==this.type;z&&R.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=E.length;I<B;I++){const J=E[I],q=J.shadow;if(q===void 0){Ue("WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;a.copy(q.mapSize);const j=q.getFrameExtents();a.multiply(j),r.copy(q.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/j.x),a.x=r.x*j.x,q.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/j.y),a.y=r.y*j.y,q.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||z===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===pa){if(J.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new yn(a.x,a.y,{format:Si,type:Nn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),q.map.texture.name=J.name+".shadowMap",q.map.depthTexture=new La(a.x,a.y,Sn),q.map.depthTexture.name=J.name+".shadowMapDepth",q.map.depthTexture.format=qn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ft,q.map.depthTexture.magFilter=Ft}else J.isPointLight?(q.map=new Qc(a.x),q.map.depthTexture=new Zd(a.x,Un)):(q.map=new yn(a.x,a.y),q.map.depthTexture=new La(a.x,a.y,Un)),q.map.depthTexture.name=J.name+".shadowMap",q.map.depthTexture.format=qn,this.type===xa?(q.map.depthTexture.compareFunction=Y?To:Ao,q.map.depthTexture.minFilter=kt,q.map.depthTexture.magFilter=kt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ft,q.map.depthTexture.magFilter=Ft);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==a.x||q.map.height!==a.y)&&q.map.setSize(a.x,a.y);const ee=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();J.isPointLight!==!0&&q.updateMatrices(J,x);for(let ie=0;ie<ee;ie++){const ue=q.getCamera(ie);if(J.isPointLight){const ve=q.camera,Ce=q.matrix,Re=J.distance||ve.far;Re!==ve.far&&(ve.far=Re,ve.updateProjectionMatrix()),ha.setFromMatrixPosition(J.matrixWorld),ve.position.copy(ha),ms.copy(ve.position),ms.add(Jg[ie]),ve.up.copy(Qg[ie]),ve.lookAt(ms),ve.updateMatrixWorld(),Ce.makeTranslation(-ha.x,-ha.y,-ha.z),ac.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ac,ve.coordinateSystem,ve.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(q.map),i.clear());const ve=q.getViewport(ie);s.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),D.viewport(s)}n=q.getFrustum(ie),y(R,x,ue,J,this.type)}q.isPointLightShadow!==!0&&this.type===pa&&b(q,x),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(A,P,U)};function b(E,R){const x=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new yn(a.x,a.y,{format:Si,type:Nn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,x,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,x,f,v,null)}function C(E,R,x,A){let P=null;const U=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)P=U;else if(P=x.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=P.uuid,z=R.uuid;let I=l[D];I===void 0&&(I={},l[D]=I);let B=I[z];B===void 0&&(B=P.clone(),I[z]=B,R.addEventListener("dispose",T)),P=B}if(P.visible=R.visible,P.wireframe=R.wireframe,A===pa?P.side=R.shadowSide!==null?R.shadowSide:R.side:P.side=R.shadowSide!==null?R.shadowSide:p[R.side],P.alphaMap=R.alphaMap,P.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,P.map=R.map,P.clipShadows=R.clipShadows,P.clippingPlanes=R.clippingPlanes,P.clipIntersection=R.clipIntersection,P.displacementMap=R.displacementMap,P.displacementScale=R.displacementScale,P.displacementBias=R.displacementBias,P.wireframeLinewidth=R.wireframeLinewidth,P.linewidth=R.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const D=i.properties.get(P);D.light=x}return P}function y(E,R,x,A,P){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===pa)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);const z=e.update(E),I=E.material;if(Array.isArray(I)){const B=z.groups;for(let J=0,q=B.length;J<q;J++){const j=B[J],Y=I[j.materialIndex];if(Y&&Y.visible){const ee=C(E,Y,A,P);E.onBeforeShadow(i,E,R,x,z,ee,j),i.renderBufferDirect(x,null,z,ee,E,j),E.onAfterShadow(i,E,R,x,z,ee,j)}}}else if(I.visible){const B=C(E,I,A,P);E.onBeforeShadow(i,E,R,x,z,B,null),i.renderBufferDirect(x,null,z,B,E,null),E.onAfterShadow(i,E,R,x,z,B,null)}}const D=E.children;for(let z=0,I=D.length;z<I;z++)y(D[z],R,x,A,P)}function T(E){E.target.removeEventListener("dispose",T);for(const x in l){const A=l[x],P=E.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function e0(i,e){function t(){let N=!1;const de=new _t;let te=null;const he=new _t(0,0,0,0);return{setMask:function(pe){te!==pe&&!N&&(i.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){N=pe},setClear:function(pe,ae,Te,ye,at){at===!0&&(pe*=ye,ae*=ye,Te*=ye),de.set(pe,ae,Te,ye),he.equals(de)===!1&&(i.clearColor(pe,ae,Te,ye),he.copy(de))},reset:function(){N=!1,te=null,he.set(-1,0,0,0)}}}function n(){let N=!1,de=!1,te=null,he=null,pe=null;return{setReversed:function(ae){if(de!==ae){const Te=e.get("EXT_clip_control");ae?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),de=ae;const ye=pe;pe=null,this.setClear(ye)}},getReversed:function(){return de},setTest:function(ae){ae?ne(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(ae){te!==ae&&!N&&(i.depthMask(ae),te=ae)},setFunc:function(ae){if(de&&(ae=ld[ae]),he!==ae){switch(ae){case Ss:i.depthFunc(i.NEVER);break;case bs:i.depthFunc(i.ALWAYS);break;case ys:i.depthFunc(i.LESS);break;case Aa:i.depthFunc(i.LEQUAL);break;case Es:i.depthFunc(i.EQUAL);break;case As:i.depthFunc(i.GEQUAL);break;case Ts:i.depthFunc(i.GREATER);break;case ws:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ae}},setLocked:function(ae){N=ae},setClear:function(ae){pe!==ae&&(pe=ae,de&&(ae=1-ae),i.clearDepth(ae))},reset:function(){N=!1,te=null,he=null,pe=null,de=!1}}}function a(){let N=!1,de=null,te=null,he=null,pe=null,ae=null,Te=null,ye=null,at=null;return{setTest:function($e){N||($e?ne(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function($e){de!==$e&&!N&&(i.stencilMask($e),de=$e)},setFunc:function($e,$t,Jt){(te!==$e||he!==$t||pe!==Jt)&&(i.stencilFunc($e,$t,Jt),te=$e,he=$t,pe=Jt)},setOp:function($e,$t,Jt){(ae!==$e||Te!==$t||ye!==Jt)&&(i.stencilOp($e,$t,Jt),ae=$e,Te=$t,ye=Jt)},setLocked:function($e){N=$e},setClear:function($e){at!==$e&&(i.clearStencil($e),at=$e)},reset:function(){N=!1,de=null,te=null,he=null,pe=null,ae=null,Te=null,ye=null,at=null}}}const r=new t,s=new n,o=new a,c=new WeakMap,l=new WeakMap;let h={},p={},u={},f=new WeakMap,_=[],v=null,m=!1,d=null,b=null,C=null,y=null,T=null,E=null,R=null,x=new Ge(0,0,0),A=0,P=!1,U=null,D=null,z=null,I=null,B=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,j=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=j>=2);let ee=null,ie={};const ue=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Ce=new _t().fromArray(ue),Re=new _t().fromArray(ve);function Be(N,de,te,he){const pe=new Uint8Array(4),ae=i.createTexture();i.bindTexture(N,ae),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<te;Te++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(de+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ae}const Z={};Z[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),s.setFunc(Aa),He(!1),Ve(el),ne(i.CULL_FACE),Fe(Wn);function ne(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function me(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Le(N,de){return u[N]!==de?(i.bindFramebuffer(N,de),u[N]=de,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function fe(N,de){let te=_,he=!1;if(N){te=f.get(de),te===void 0&&(te=[],f.set(de,te));const pe=N.textures;if(te.length!==pe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Te=pe.length;ae<Te;ae++)te[ae]=i.COLOR_ATTACHMENT0+ae;te.length=pe.length,he=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,he=!0);he&&i.drawBuffers(te)}function De(N){return v!==N?(i.useProgram(N),v=N,!0):!1}const pt={[Xi]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};pt[Lu]=i.MIN,pt[Du]=i.MAX;const Ie={[Iu]:i.ZERO,[Uu]:i.ONE,[Nu]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[Ec]:i.ONE_MINUS_SRC_ALPHA,[Bu]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Vu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(N,de,te,he,pe,ae,Te,ye,at,$e){if(N===Wn){m===!0&&(me(i.BLEND),m=!1);return}if(m===!1&&(ne(i.BLEND),m=!0),N!==Cu){if(N!==d||$e!==P){if((b!==Xi||T!==Xi)&&(i.blendEquation(i.FUNC_ADD),b=Xi,T=Xi),$e)switch(N){case Ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFunc(i.ONE,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",N);break}else switch(N){case Ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nl:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",N);break}C=null,y=null,E=null,R=null,x.set(0,0,0),A=0,d=N,P=$e}return}pe=pe||de,ae=ae||te,Te=Te||he,(de!==b||pe!==T)&&(i.blendEquationSeparate(pt[de],pt[pe]),b=de,T=pe),(te!==C||he!==y||ae!==E||Te!==R)&&(i.blendFuncSeparate(Ie[te],Ie[he],Ie[ae],Ie[Te]),C=te,y=he,E=ae,R=Te),(ye.equals(x)===!1||at!==A)&&(i.blendColor(ye.r,ye.g,ye.b,at),x.copy(ye),A=at),d=N,P=!1}function Je(N,de){N.side===Ht?me(i.CULL_FACE):ne(i.CULL_FACE);let te=N.side===Yt;de&&(te=!te),He(te),N.blending===Ma&&N.transparent===!1?Fe(Wn):Fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),r.setMask(N.colorWrite);const he=N.stencilWrite;o.setTest(he),he&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),st(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(N){U!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),U=N)}function Ve(N){N!==Tu?(ne(i.CULL_FACE),N!==D&&(N===el?i.cullFace(i.BACK):N===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),D=N}function ct(N){N!==z&&(q&&i.lineWidth(N),z=N)}function st(N,de,te){N?(ne(i.POLYGON_OFFSET_FILL),(I!==de||B!==te)&&(I=de,B=te,s.getReversed()&&(de=-de),i.polygonOffset(de,te))):me(i.POLYGON_OFFSET_FILL)}function tt(N){N?ne(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function nt(N){N===void 0&&(N=i.TEXTURE0+J-1),ee!==N&&(i.activeTexture(N),ee=N)}function F(N,de,te){te===void 0&&(ee===null?te=i.TEXTURE0+J-1:te=ee);let he=ie[te];he===void 0&&(he={type:void 0,texture:void 0},ie[te]=he),(he.type!==N||he.texture!==de)&&(ee!==te&&(i.activeTexture(te),ee=te),i.bindTexture(N,de||Z[N]),he.type=N,he.texture=de)}function vt(){const N=ie[ee];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ke(){try{i.compressedTexImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function M(){try{i.compressedTexImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function g(){try{i.texSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function w(){try{i.texSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function L(){try{i.compressedTexSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function O(){try{i.compressedTexSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function X(){try{i.texStorage2D(...arguments)}catch(N){je("WebGLState:",N)}}function Q(){try{i.texStorage3D(...arguments)}catch(N){je("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function $(){try{i.texImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function re(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function ce(N,de){p[N]!==de&&(i.pixelStorei(N,de),p[N]=de)}function oe(N){Ce.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ce.copy(N))}function se(N){Re.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Re.copy(N))}function be(N,de){let te=l.get(de);te===void 0&&(te=new WeakMap,l.set(de,te));let he=te.get(N);he===void 0&&(he=i.getUniformBlockIndex(de,N.name),te.set(N,he))}function Pe(N,de){const he=l.get(de).get(N);c.get(de)!==he&&(i.uniformBlockBinding(de,he,N.__bindingPointIndex),c.set(de,he))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},ee=null,ie={},u={},f=new WeakMap,_=[],v=null,m=!1,d=null,b=null,C=null,y=null,T=null,E=null,R=null,x=new Ge(0,0,0),A=0,P=!1,U=null,D=null,z=null,I=null,B=null,Ce.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ne,disable:me,bindFramebuffer:Le,drawBuffers:fe,useProgram:De,setBlending:Fe,setMaterial:Je,setFlipSided:He,setCullFace:Ve,setLineWidth:ct,setPolygonOffset:st,setScissorTest:tt,activeTexture:nt,bindTexture:F,unbindTexture:vt,compressedTexImage2D:Ke,compressedTexImage3D:M,texImage2D:H,texImage3D:$,pixelStorei:ce,getParameter:re,updateUBOMapping:be,uniformBlockBinding:Pe,texStorage2D:X,texStorage3D:Q,texSubImage2D:g,texSubImage3D:w,compressedTexSubImage2D:L,compressedTexSubImage3D:O,scissor:oe,viewport:se,reset:ke}}function t0(i,e,t,n,a,r,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,p=new Set;let u;const f=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(M,g){return _?new OffscreenCanvas(M,g):Ra("canvas")}function m(M,g,w){let L=1;const O=Ke(M);if((O.width>w||O.height>w)&&(L=w/Math.max(O.width,O.height)),L<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const X=Math.floor(L*O.width),Q=Math.floor(L*O.height);u===void 0&&(u=v(X,Q));const H=g?v(X,Q):u;return H.width=X,H.height=Q,H.getContext("2d").drawImage(M,0,0,X,Q),Ue("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+X+"x"+Q+")."),H}else return"data"in M&&Ue("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),M;return M}function d(M){return M.generateMipmaps}function b(M){i.generateMipmap(M)}function C(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(M,g,w,L,O,X=!1){if(M!==null){if(i[M]!==void 0)return i[M];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let Q;L&&(Q=e.get("EXT_texture_norm16"),Q||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=g;if(g===i.RED&&(w===i.FLOAT&&(H=i.R32F),w===i.HALF_FLOAT&&(H=i.R16F),w===i.UNSIGNED_BYTE&&(H=i.R8),w===i.UNSIGNED_SHORT&&Q&&(H=Q.R16_EXT),w===i.SHORT&&Q&&(H=Q.R16_SNORM_EXT)),g===i.RED_INTEGER&&(w===i.UNSIGNED_BYTE&&(H=i.R8UI),w===i.UNSIGNED_SHORT&&(H=i.R16UI),w===i.UNSIGNED_INT&&(H=i.R32UI),w===i.BYTE&&(H=i.R8I),w===i.SHORT&&(H=i.R16I),w===i.INT&&(H=i.R32I)),g===i.RG&&(w===i.FLOAT&&(H=i.RG32F),w===i.HALF_FLOAT&&(H=i.RG16F),w===i.UNSIGNED_BYTE&&(H=i.RG8),w===i.UNSIGNED_SHORT&&Q&&(H=Q.RG16_EXT),w===i.SHORT&&Q&&(H=Q.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(w===i.UNSIGNED_BYTE&&(H=i.RG8UI),w===i.UNSIGNED_SHORT&&(H=i.RG16UI),w===i.UNSIGNED_INT&&(H=i.RG32UI),w===i.BYTE&&(H=i.RG8I),w===i.SHORT&&(H=i.RG16I),w===i.INT&&(H=i.RG32I)),g===i.RGB_INTEGER&&(w===i.UNSIGNED_BYTE&&(H=i.RGB8UI),w===i.UNSIGNED_SHORT&&(H=i.RGB16UI),w===i.UNSIGNED_INT&&(H=i.RGB32UI),w===i.BYTE&&(H=i.RGB8I),w===i.SHORT&&(H=i.RGB16I),w===i.INT&&(H=i.RGB32I)),g===i.RGBA_INTEGER&&(w===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),w===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),w===i.UNSIGNED_INT&&(H=i.RGBA32UI),w===i.BYTE&&(H=i.RGBA8I),w===i.SHORT&&(H=i.RGBA16I),w===i.INT&&(H=i.RGBA32I)),g===i.RGB&&(w===i.UNSIGNED_SHORT&&Q&&(H=Q.RGB16_EXT),w===i.SHORT&&Q&&(H=Q.RGB16_SNORM_EXT),w===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),w===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),g===i.RGBA){const $=X?xr:Ze.getTransfer(O);w===i.FLOAT&&(H=i.RGBA32F),w===i.HALF_FLOAT&&(H=i.RGBA16F),w===i.UNSIGNED_BYTE&&(H=$===rt?i.SRGB8_ALPHA8:i.RGBA8),w===i.UNSIGNED_SHORT&&Q&&(H=Q.RGBA16_EXT),w===i.SHORT&&Q&&(H=Q.RGBA16_SNORM_EXT),w===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),w===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function T(M,g){let w;return M?g===null||g===Un||g===wa?w=i.DEPTH24_STENCIL8:g===Sn?w=i.DEPTH32F_STENCIL8:g===Ta&&(w=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Un||g===wa?w=i.DEPTH_COMPONENT24:g===Sn?w=i.DEPTH_COMPONENT32F:g===Ta&&(w=i.DEPTH_COMPONENT16),w}function E(M,g){return d(M)===!0||M.isFramebufferTexture&&M.minFilter!==Ft&&M.minFilter!==kt?Math.log2(Math.max(g.width,g.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?g.mipmaps.length:1}function R(M){const g=M.target;g.removeEventListener("dispose",R),A(g),g.isVideoTexture&&h.delete(g),g.isHTMLTexture&&p.delete(g)}function x(M){const g=M.target;g.removeEventListener("dispose",x),U(g)}function A(M){const g=n.get(M);if(g.__webglInit===void 0)return;const w=M.source,L=f.get(w);if(L){const O=L[g.__cacheKey];O.usedTimes--,O.usedTimes===0&&P(M),Object.keys(L).length===0&&f.delete(w)}n.remove(M)}function P(M){const g=n.get(M);i.deleteTexture(g.__webglTexture);const w=M.source,L=f.get(w);delete L[g.__cacheKey],s.memory.textures--}function U(M){const g=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(g.__webglFramebuffer[L]))for(let O=0;O<g.__webglFramebuffer[L].length;O++)i.deleteFramebuffer(g.__webglFramebuffer[L][O]);else i.deleteFramebuffer(g.__webglFramebuffer[L]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[L])}else{if(Array.isArray(g.__webglFramebuffer))for(let L=0;L<g.__webglFramebuffer.length;L++)i.deleteFramebuffer(g.__webglFramebuffer[L]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let L=0;L<g.__webglColorRenderbuffer.length;L++)g.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[L]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const w=M.textures;for(let L=0,O=w.length;L<O;L++){const X=n.get(w[L]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),s.memory.textures--),n.remove(w[L])}n.remove(M)}let D=0;function z(){D=0}function I(){return D}function B(M){D=M}function J(){const M=D;return M>=a.maxTextures&&Ue("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+a.maxTextures),D+=1,M}function q(M){const g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function j(M,g){const w=n.get(M);if(M.isVideoTexture&&F(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&w.__version!==M.version){const L=M.image;if(L===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{me(w,M,g);return}}else M.isExternalTexture&&(w.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,w.__webglTexture,i.TEXTURE0+g)}function Y(M,g){const w=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&w.__version!==M.version){me(w,M,g);return}else M.isExternalTexture&&(w.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,w.__webglTexture,i.TEXTURE0+g)}function ee(M,g){const w=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&w.__version!==M.version){me(w,M,g);return}t.bindTexture(i.TEXTURE_3D,w.__webglTexture,i.TEXTURE0+g)}function ie(M,g){const w=n.get(M);if(M.isCubeDepthTexture!==!0&&M.version>0&&w.__version!==M.version){Le(w,M,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+g)}const ue={[Cs]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[pr]:i.MIRRORED_REPEAT},ve={[Ft]:i.NEAREST,[Ku]:i.NEAREST_MIPMAP_NEAREST,[Ua]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Br]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Ce={[Qu]:i.NEVER,[id]:i.ALWAYS,[ju]:i.LESS,[Ao]:i.LEQUAL,[ed]:i.EQUAL,[To]:i.GEQUAL,[td]:i.GREATER,[nd]:i.NOTEQUAL};function Re(M,g){if(g.type===Sn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===kt||g.magFilter===Br||g.magFilter===Ua||g.magFilter===_i||g.minFilter===kt||g.minFilter===Br||g.minFilter===Ua||g.minFilter===_i)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,ue[g.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,ue[g.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,ue[g.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ve[g.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ve[g.minFilter]),g.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Ce[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ft||g.minFilter!==Ua&&g.minFilter!==_i||g.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const w=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,a.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Be(M,g){let w=!1;M.__webglInit===void 0&&(M.__webglInit=!0,g.addEventListener("dispose",R));const L=g.source;let O=f.get(L);O===void 0&&(O={},f.set(L,O));const X=q(g);if(X!==M.__cacheKey){O[X]===void 0&&(O[X]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,w=!0),O[X].usedTimes++;const Q=O[M.__cacheKey];Q!==void 0&&(O[M.__cacheKey].usedTimes--,Q.usedTimes===0&&P(g)),M.__cacheKey=X,M.__webglTexture=O[X].texture}return w}function Z(M,g,w){return Math.floor(Math.floor(M/w)/g)}function ne(M,g,w,L){const X=M.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,w,L,g.data);else{X.sort((ce,oe)=>ce.start-oe.start);let Q=0;for(let ce=1;ce<X.length;ce++){const oe=X[Q],se=X[ce],be=oe.start+oe.count,Pe=Z(se.start,g.width,4),ke=Z(oe.start,g.width,4);se.start<=be+1&&Pe===ke&&Z(se.start+se.count-1,g.width,4)===Pe?oe.count=Math.max(oe.count,se.start+se.count-oe.start):(++Q,X[Q]=se)}X.length=Q+1;const H=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let ce=0,oe=X.length;ce<oe;ce++){const se=X[ce],be=Math.floor(se.start/4),Pe=Math.ceil(se.count/4),ke=be%g.width,N=Math.floor(be/g.width),de=Pe,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,ke,N,de,te,w,L,g.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,H),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function me(M,g,w){let L=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(L=i.TEXTURE_3D);const O=Be(M,g),X=g.source;t.bindTexture(L,M.__webglTexture,i.TEXTURE0+w);const Q=n.get(X);if(X.version!==Q.__version||O===!0){if(t.activeTexture(i.TEXTURE0+w),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const te=Ze.getPrimaries(Ze.workingColorSpace),he=g.colorSpace===ai?null:Ze.getPrimaries(g.colorSpace),pe=g.colorSpace===ai||te===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let $=m(g.image,!1,a.maxTextureSize);$=vt(g,$);const re=r.convert(g.format,g.colorSpace),ce=r.convert(g.type);let oe=y(g.internalFormat,re,ce,g.normalized,g.colorSpace,g.isVideoTexture);Re(L,g);let se;const be=g.mipmaps,Pe=g.isVideoTexture!==!0,ke=Q.__version===void 0||O===!0,N=X.dataReady,de=E(g,$);if(g.isDepthTexture)oe=T(g.format===vi,g.type),ke&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,oe,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,oe,$.width,$.height,0,re,ce,null));else if(g.isDataTexture)if(be.length>0){Pe&&ke&&t.texStorage2D(i.TEXTURE_2D,de,oe,be[0].width,be[0].height);for(let te=0,he=be.length;te<he;te++)se=be[te],Pe?N&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,se.width,se.height,re,ce,se.data):t.texImage2D(i.TEXTURE_2D,te,oe,se.width,se.height,0,re,ce,se.data);g.generateMipmaps=!1}else Pe?(ke&&t.texStorage2D(i.TEXTURE_2D,de,oe,$.width,$.height),N&&ne(g,$,re,ce)):t.texImage2D(i.TEXTURE_2D,0,oe,$.width,$.height,0,re,ce,$.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Pe&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,oe,be[0].width,be[0].height,$.depth);for(let te=0,he=be.length;te<he;te++)if(se=be[te],g.format!==bn)if(re!==null)if(Pe){if(N)if(g.layerUpdates.size>0){const pe=kl(se.width,se.height,g.format,g.type);for(const ae of g.layerUpdates){const Te=se.data.subarray(ae*pe/se.data.BYTES_PER_ELEMENT,(ae+1)*pe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ae,se.width,se.height,1,re,Te)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,se.width,se.height,$.depth,re,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,oe,se.width,se.height,$.depth,0,se.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,se.width,se.height,$.depth,re,ce,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,oe,se.width,se.height,$.depth,0,re,ce,se.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Pe&&ke&&t.texStorage2D(i.TEXTURE_2D,de,oe,be[0].width,be[0].height);for(let te=0,he=be.length;te<he;te++)se=be[te],g.format!==bn?re!==null?Pe?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,se.width,se.height,re,se.data):t.compressedTexImage2D(i.TEXTURE_2D,te,oe,se.width,se.height,0,se.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?N&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,se.width,se.height,re,ce,se.data):t.texImage2D(i.TEXTURE_2D,te,oe,se.width,se.height,0,re,ce,se.data)}else if(g.isDataArrayTexture)if(Pe){if(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,oe,$.width,$.height,$.depth),N)if(g.layerUpdates.size>0){const te=kl($.width,$.height,g.format,g.type);for(const he of g.layerUpdates){const pe=$.data.subarray(he*te/$.data.BYTES_PER_ELEMENT,(he+1)*te/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,$.width,$.height,1,re,ce,pe)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,re,ce,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,$.width,$.height,$.depth,0,re,ce,$.data);else if(g.isData3DTexture)Pe?(ke&&t.texStorage3D(i.TEXTURE_3D,de,oe,$.width,$.height,$.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,re,ce,$.data)):t.texImage3D(i.TEXTURE_3D,0,oe,$.width,$.height,$.depth,0,re,ce,$.data);else if(g.isFramebufferTexture){if(ke)if(Pe)t.texStorage2D(i.TEXTURE_2D,de,oe,$.width,$.height);else{let te=$.width,he=$.height;for(let pe=0;pe<de;pe++)t.texImage2D(i.TEXTURE_2D,pe,oe,te,he,0,re,ce,null),te>>=1,he>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){const te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),$.parentNode!==te){te.appendChild($),p.add(g),te.onpaint=he=>{const pe=he.changedElements;for(const ae of p)pe.includes(ae.image)&&(ae.needsUpdate=!0)},te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{const pe=i.RGBA,ae=i.RGBA,Te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pe,ae,Te,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(Pe&&ke){const te=Ke(be[0]);t.texStorage2D(i.TEXTURE_2D,de,oe,te.width,te.height)}for(let te=0,he=be.length;te<he;te++)se=be[te],Pe?N&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,re,ce,se):t.texImage2D(i.TEXTURE_2D,te,oe,re,ce,se);g.generateMipmaps=!1}else if(Pe){if(ke){const te=Ke($);t.texStorage2D(i.TEXTURE_2D,de,oe,te.width,te.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ce,$)}else t.texImage2D(i.TEXTURE_2D,0,oe,re,ce,$);d(g)&&b(L),Q.__version=X.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function Le(M,g,w){if(g.image.length!==6)return;const L=Be(M,g),O=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+w);const X=n.get(O);if(O.version!==X.__version||L===!0){t.activeTexture(i.TEXTURE0+w);const Q=Ze.getPrimaries(Ze.workingColorSpace),H=g.colorSpace===ai?null:Ze.getPrimaries(g.colorSpace),$=g.colorSpace===ai||Q===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const re=g.isCompressedTexture||g.image[0].isCompressedTexture,ce=g.image[0]&&g.image[0].isDataTexture,oe=[];for(let ae=0;ae<6;ae++)!re&&!ce?oe[ae]=m(g.image[ae],!0,a.maxCubemapSize):oe[ae]=ce?g.image[ae].image:g.image[ae],oe[ae]=vt(g,oe[ae]);const se=oe[0],be=r.convert(g.format,g.colorSpace),Pe=r.convert(g.type),ke=y(g.internalFormat,be,Pe,g.normalized,g.colorSpace),N=g.isVideoTexture!==!0,de=X.__version===void 0||L===!0,te=O.dataReady;let he=E(g,se);Re(i.TEXTURE_CUBE_MAP,g);let pe;if(re){N&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,ke,se.width,se.height);for(let ae=0;ae<6;ae++){pe=oe[ae].mipmaps;for(let Te=0;Te<pe.length;Te++){const ye=pe[Te];g.format!==bn?be!==null?N?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,0,0,ye.width,ye.height,be,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,ke,ye.width,ye.height,0,ye.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,0,0,ye.width,ye.height,be,Pe,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,ke,ye.width,ye.height,0,be,Pe,ye.data)}}}else{if(pe=g.mipmaps,N&&de){pe.length>0&&he++;const ae=Ke(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,ke,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(ce){N?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,oe[ae].width,oe[ae].height,be,Pe,oe[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ke,oe[ae].width,oe[ae].height,0,be,Pe,oe[ae].data);for(let Te=0;Te<pe.length;Te++){const at=pe[Te].image[ae].image;N?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,0,0,at.width,at.height,be,Pe,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,ke,at.width,at.height,0,be,Pe,at.data)}}else{N?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,be,Pe,oe[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ke,be,Pe,oe[ae]);for(let Te=0;Te<pe.length;Te++){const ye=pe[Te];N?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,0,0,be,Pe,ye.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,ke,be,Pe,ye.image[ae])}}}d(g)&&b(i.TEXTURE_CUBE_MAP),X.__version=O.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function fe(M,g,w,L,O,X){const Q=r.convert(w.format,w.colorSpace),H=r.convert(w.type),$=y(w.internalFormat,Q,H,w.normalized,w.colorSpace),re=n.get(g),ce=n.get(w);if(ce.__renderTarget=g,!re.__hasExternalTextures){const oe=Math.max(1,g.width>>X),se=Math.max(1,g.height>>X);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?t.texImage3D(O,X,$,oe,se,g.depth,0,Q,H,null):t.texImage2D(O,X,$,oe,se,0,Q,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),nt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,O,ce.__webglTexture,0,tt(g)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,O,ce.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(M,g,w){if(i.bindRenderbuffer(i.RENDERBUFFER,M),g.depthBuffer){const L=g.depthTexture,O=L&&L.isDepthTexture?L.type:null,X=T(g.stencilBuffer,O),Q=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;nt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(g),X,g.width,g.height):w?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(g),X,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,X,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,M)}else{const L=g.textures;for(let O=0;O<L.length;O++){const X=L[O],Q=r.convert(X.format,X.colorSpace),H=r.convert(X.type),$=y(X.internalFormat,Q,H,X.normalized,X.colorSpace);nt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(g),$,g.width,g.height):w?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(g),$,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,$,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(M,g,w){const L=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const O=n.get(g.depthTexture);if(O.__renderTarget=g,(!O.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),L){if(O.__webglInit===void 0&&(O.__webglInit=!0,g.depthTexture.addEventListener("dispose",R)),O.__webglTexture===void 0){O.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g.depthTexture);const re=r.convert(g.depthTexture.format),ce=r.convert(g.depthTexture.type);let oe;g.depthTexture.format===qn?oe=i.DEPTH_COMPONENT24:g.depthTexture.format===vi&&(oe=i.DEPTH24_STENCIL8);for(let se=0;se<6;se++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,oe,g.width,g.height,0,re,ce,null)}}else j(g.depthTexture,0);const X=O.__webglTexture,Q=tt(g),H=L?i.TEXTURE_CUBE_MAP_POSITIVE_X+w:i.TEXTURE_2D,$=g.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===qn)nt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,H,X,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,$,H,X,0);else if(g.depthTexture.format===vi)nt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,H,X,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,$,H,X,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(M){const g=n.get(M),w=M.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==M.depthTexture){const L=M.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),L){const O=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,L.removeEventListener("dispose",O)};L.addEventListener("dispose",O),g.__depthDisposeCallback=O}g.__boundDepthTexture=L}if(M.depthTexture&&!g.__autoAllocateDepthBuffer)if(w)for(let L=0;L<6;L++)pt(g.__webglFramebuffer[L],M,L);else{const L=M.texture.mipmaps;L&&L.length>0?pt(g.__webglFramebuffer[0],M,0):pt(g.__webglFramebuffer,M,0)}else if(w){g.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[L]),g.__webglDepthbuffer[L]===void 0)g.__webglDepthbuffer[L]=i.createRenderbuffer(),De(g.__webglDepthbuffer[L],M,!1);else{const O=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=g.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,X)}}else{const L=M.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),De(g.__webglDepthbuffer,M,!1);else{const O=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(M,g,w){const L=n.get(M);g!==void 0&&fe(L.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),w!==void 0&&Ie(M)}function Je(M){const g=M.texture,w=n.get(M),L=n.get(g);M.addEventListener("dispose",x);const O=M.textures,X=M.isWebGLCubeRenderTarget===!0,Q=O.length>1;if(Q||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=g.version,s.memory.textures++),X){w.__webglFramebuffer=[];for(let H=0;H<6;H++)if(g.mipmaps&&g.mipmaps.length>0){w.__webglFramebuffer[H]=[];for(let $=0;$<g.mipmaps.length;$++)w.__webglFramebuffer[H][$]=i.createFramebuffer()}else w.__webglFramebuffer[H]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){w.__webglFramebuffer=[];for(let H=0;H<g.mipmaps.length;H++)w.__webglFramebuffer[H]=i.createFramebuffer()}else w.__webglFramebuffer=i.createFramebuffer();if(Q)for(let H=0,$=O.length;H<$;H++){const re=n.get(O[H]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),s.memory.textures++)}if(M.samples>0&&nt(M)===!1){w.__webglMultisampledFramebuffer=i.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let H=0;H<O.length;H++){const $=O[H];w.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,w.__webglColorRenderbuffer[H]);const re=r.convert($.format,$.colorSpace),ce=r.convert($.type),oe=y($.internalFormat,re,ce,$.normalized,$.colorSpace,M.isXRRenderTarget===!0),se=tt(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,oe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,w.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(w.__webglDepthRenderbuffer=i.createRenderbuffer(),De(w.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g);for(let H=0;H<6;H++)if(g.mipmaps&&g.mipmaps.length>0)for(let $=0;$<g.mipmaps.length;$++)fe(w.__webglFramebuffer[H][$],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,$);else fe(w.__webglFramebuffer[H],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);d(g)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){for(let H=0,$=O.length;H<$;H++){const re=O[H],ce=n.get(re);let oe=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(oe=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ce.__webglTexture),Re(oe,re),fe(w.__webglFramebuffer,M,re,i.COLOR_ATTACHMENT0+H,oe,0),d(re)&&b(oe)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(H=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,L.__webglTexture),Re(H,g),g.mipmaps&&g.mipmaps.length>0)for(let $=0;$<g.mipmaps.length;$++)fe(w.__webglFramebuffer[$],M,g,i.COLOR_ATTACHMENT0,H,$);else fe(w.__webglFramebuffer,M,g,i.COLOR_ATTACHMENT0,H,0);d(g)&&b(H),t.unbindTexture()}M.depthBuffer&&Ie(M)}function He(M){const g=M.textures;for(let w=0,L=g.length;w<L;w++){const O=g[w];if(d(O)){const X=C(M),Q=n.get(O).__webglTexture;t.bindTexture(X,Q),b(X),t.unbindTexture()}}}const Ve=[],ct=[];function st(M){if(M.samples>0){if(nt(M)===!1){const g=M.textures,w=M.width,L=M.height;let O=i.COLOR_BUFFER_BIT;const X=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(M),H=g.length>1;if(H)for(let re=0;re<g.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer);const $=M.texture.mipmaps;$&&$.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let re=0;re<g.length;re++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[re]);const ce=n.get(g[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,w,L,0,0,w,L,O,i.NEAREST),c===!0&&(Ve.length=0,ct.length=0,Ve.push(i.COLOR_ATTACHMENT0+re),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&(Ve.push(X),ct.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let re=0;re<g.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Q.__webglColorRenderbuffer[re]);const ce=n.get(g[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&c){const g=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function tt(M){return Math.min(a.maxSamples,M.samples)}function nt(M){const g=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function F(M){const g=s.render.frame;h.get(M)!==g&&(h.set(M,g),M.update())}function vt(M,g){const w=M.colorSpace,L=M.format,O=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||w!==vr&&w!==ai&&(Ze.getTransfer(w)===rt?(L!==bn||O!==tn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",w)),g}function Ke(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=z,this.getTextureUnits=I,this.setTextureUnits=B,this.setTexture2D=j,this.setTexture2DArray=Y,this.setTexture3D=ee,this.setTextureCube=ie,this.rebindTextures=Fe,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function n0(i,e){function t(n,a=ai){let r;const s=Ze.getTransfer(a);if(n===tn)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===So)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===Ta)return i.UNSIGNED_SHORT;if(n===xo)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Fc)return i.ALPHA;if(n===kc)return i.RGB;if(n===bn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===Cr)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===yo)return i.RG_INTEGER;if(n===Eo)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===ur)if(s===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rs||n===Ps||n===Ls||n===Ds)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rs)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ps)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ls)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ds)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Is||n===Us||n===Ns||n===Fs||n===ks||n===mr||n===Os)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Is||n===Us)return s===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ns)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fs)return r.COMPRESSED_R11_EAC;if(n===ks)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mr)return r.COMPRESSED_RG11_EAC;if(n===Os)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zs||n===Bs||n===Gs||n===Hs||n===Vs||n===Ws||n===Xs||n===qs||n===Ys||n===Ks||n===Zs||n===$s||n===Js||n===Qs)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zs)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bs)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gs)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hs)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vs)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ws)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xs)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qs)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ys)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ks)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zs)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$s)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Js)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qs)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===js||n===eo||n===to)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===js)return s===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===io||n===gr||n===ao)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const i0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a0=`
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

}`;class r0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Xc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new on({vertexShader:i0,fragmentShader:a0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s0 extends Ei{constructor(e,t){super();const n=this;let a=null,r=1,s=null,o="local-floor",c=1,l=null,h=null,p=null,u=null,f=null,_=null;const v=typeof XRWebGLBinding<"u",m=new r0,d={},b=t.getContextAttributes();let C=null,y=null;const T=[],E=[],R=new Ne;let x=null,A=null;const P=new Ut;P.viewport=new _t;const U=new Ut;U.viewport=new _t;const D=[P,U],z=new fh;let I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=T[Z];return ne===void 0&&(ne=new Yr,T[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=T[Z];return ne===void 0&&(ne=new Yr,T[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=T[Z];return ne===void 0&&(ne=new Yr,T[Z]=ne),ne.getHandSpace()};function J(Z){const ne=E.indexOf(Z.inputSource);if(ne===-1)return;const me=T[ne];me!==void 0&&(me.update(Z.inputSource,Z.frame,l||s),me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){a.removeEventListener("select",J),a.removeEventListener("selectstart",J),a.removeEventListener("selectend",J),a.removeEventListener("squeeze",J),a.removeEventListener("squeezestart",J),a.removeEventListener("squeezeend",J),a.removeEventListener("end",q),a.removeEventListener("inputsourceschange",j);for(let Z=0;Z<T.length;Z++){const ne=E[Z];ne!==null&&(E[Z]=null,T[Z].disconnect(ne))}I=null,B=null,m.reset();for(const Z in d)delete d[Z];if(e.setRenderTarget(C),f=null,u=null,p=null,a=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(R.width,R.height,!1),A!==null){const Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(a,t)),p},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(C=e.getRenderTarget(),a.addEventListener("select",J),a.addEventListener("selectstart",J),a.addEventListener("selectend",J),a.addEventListener("squeeze",J),a.addEventListener("squeezestart",J),a.addEventListener("squeezeend",J),a.addEventListener("end",q),a.addEventListener("inputsourceschange",j),b.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Le=null,fe=null;b.depth&&(fe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=b.stencil?vi:qn,Le=b.stencil?wa:Un);const De={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(De),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new yn(u.textureWidth,u.textureHeight,{format:bn,type:tn,depthTexture:new La(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(a,t,me),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yn(f.framebufferWidth,f.framebufferHeight,{format:bn,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await a.requestReferenceSpace(o),Be.setContext(a),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let ne=0;ne<Z.removed.length;ne++){const me=Z.removed[ne],Le=E.indexOf(me);Le>=0&&(E[Le]=null,T[Le].disconnect(me))}for(let ne=0;ne<Z.added.length;ne++){const me=Z.added[ne];let Le=E.indexOf(me);if(Le===-1){for(let De=0;De<T.length;De++)if(De>=E.length){E.push(me),Le=De;break}else if(E[De]===null){E[De]=me,Le=De;break}if(Le===-1)break}const fe=T[Le];fe&&fe.connect(me)}}const Y=new G,ee=new G;function ie(Z,ne,me){Y.setFromMatrixPosition(ne.matrixWorld),ee.setFromMatrixPosition(me.matrixWorld);const Le=Y.distanceTo(ee),fe=ne.projectionMatrix.elements,De=me.projectionMatrix.elements,pt=fe[14]/(fe[10]-1),Ie=fe[14]/(fe[10]+1),Fe=(fe[9]+1)/fe[5],Je=(fe[9]-1)/fe[5],He=(fe[8]-1)/fe[0],Ve=(De[8]+1)/De[0],ct=pt*He,st=pt*Ve,tt=Le/(-He+Ve),nt=tt*-He;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(nt),Z.translateZ(tt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),fe[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const F=pt+tt,vt=Ie+tt,Ke=ct-nt,M=st+(Le-nt),g=Fe*Ie/vt*F,w=Je*Ie/vt*F;Z.projectionMatrix.makePerspective(Ke,M,g,w,F,vt),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ue(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let ne=Z.near,me=Z.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(me=m.depthFar)),z.near=U.near=P.near=ne,z.far=U.far=P.far=me,(I!==z.near||B!==z.far)&&(a.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,B=z.far),z.layers.mask=Z.layers.mask|6,P.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;const Le=Z.parent,fe=z.cameras;ue(z,Le);for(let De=0;De<fe.length;De++)ue(fe[De],Le);fe.length===2?ie(z,P,U):z.projectionMatrix.copy(P.projectionMatrix),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),ve(Z,z,Le)};function ve(Z,ne,me){me===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Pa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Z){return d[Z]};let Ce=null;function Re(Z,ne){if(h=ne.getViewerPose(l||s),_=ne,h!==null){const me=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Le=!1;me.length!==z.cameras.length&&(z.cameras.length=0,Le=!0);for(let Ie=0;Ie<me.length;Ie++){const Fe=me[Ie];let Je=null;if(f!==null)Je=f.getViewport(Fe);else{const Ve=p.getViewSubImage(u,Fe);Je=Ve.viewport,Ie===0&&(e.setRenderTargetTextures(y,Ve.colorTexture,Ve.depthStencilTexture),e.setRenderTarget(y))}let He=D[Ie];He===void 0&&(He=new Ut,He.layers.enable(Ie),He.viewport=new _t,D[Ie]=He),He.matrix.fromArray(Fe.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Fe.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Je.x,Je.y,Je.width,Je.height),Ie===0&&(z.matrix.copy(He.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Le===!0&&z.cameras.push(He)}const fe=a.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){p=n.getBinding();const Ie=p.getDepthInformation(me[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,a.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),p=n.getBinding();for(let Ie=0;Ie<me.length;Ie++){const Fe=me[Ie].camera;if(Fe){let Je=d[Fe];Je||(Je=new Xc,d[Fe]=Je);const He=p.getCameraImage(Fe);Je.sourceTexture=He}}}}for(let me=0;me<T.length;me++){const Le=E[me],fe=T[me];Le!==null&&fe!==void 0&&fe.update(Le,ne,l||s)}Ce&&Ce(Z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),_=null}const Be=new $c;Be.setAnimationLoop(Re),this.setAnimationLoop=function(Z){Ce=Z},this.dispose=function(){}}}const o0=new ht,iu=new Oe;iu.set(-1,0,0,0,1,0,0,0,1);function l0(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,qc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function a(m,d,b,C,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),p(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&f(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,b,C):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Yt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Yt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const b=e.get(d),C=b.envMap,y=b.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(iu),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,C){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=C*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function c0(i,e,t,n){let a={},r={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,T){const E=T.program;n.uniformBlockBinding(y,E)}function l(y,T){let E=a[y.id];E===void 0&&(m(y),E=h(y),a[y.id]=E,y.addEventListener("dispose",b));const R=T.program;n.updateUBOMapping(y,R);const x=e.render.frame;r[y.id]!==x&&(u(y),r[y.id]=x)}function h(y){const T=p();y.__bindingPointIndex=T;const E=i.createBuffer(),R=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,R,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,E),E}function p(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const T=a[y.id],E=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let x=0,A=E.length;x<A;x++){const P=E[x];if(Array.isArray(P))for(let U=0,D=P.length;U<D;U++)f(P[U],x,U,R);else f(P,x,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,T,E,R){if(v(y,T,E,R)===!0){const x=y.__offset,A=y.value;if(Array.isArray(A)){let P=0;for(let U=0;U<A.length;U++){const D=A[U],z=d(D);_(D,y.__data,P),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(A,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function _(y,T,E){typeof y=="number"||typeof y=="boolean"?T[0]=y:y.isMatrix3?(T[0]=y.elements[0],T[1]=y.elements[1],T[2]=y.elements[2],T[3]=0,T[4]=y.elements[3],T[5]=y.elements[4],T[6]=y.elements[5],T[7]=0,T[8]=y.elements[6],T[9]=y.elements[7],T[10]=y.elements[8],T[11]=0):ArrayBuffer.isView(y)?T.set(new y.constructor(y.buffer,y.byteOffset,T.length)):y.toArray(T,E)}function v(y,T,E,R){const x=y.value,A=T+"_"+E;if(R[A]===void 0)return typeof x=="number"||typeof x=="boolean"?R[A]=x:ArrayBuffer.isView(x)?R[A]=x.slice():R[A]=x.clone(),!0;{const P=R[A];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return R[A]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function m(y){const T=y.uniforms;let E=0;const R=16;for(let A=0,P=T.length;A<P;A++){const U=Array.isArray(T[A])?T[A]:[T[A]];for(let D=0,z=U.length;D<z;D++){const I=U[D],B=Array.isArray(I.value)?I.value:[I.value];for(let J=0,q=B.length;J<q;J++){const j=B[J],Y=d(j),ee=E%R,ie=ee%Y.boundary,ue=ee+ie;E+=ie,ue!==0&&R-ue<Y.storage&&(E+=R-ue),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=E,E+=Y.storage}}}const x=E%R;return x>0&&(E+=R-x),y.__size=E,y.__cache={},this}function d(y){const T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",y),T}function b(y){const T=y.target;T.removeEventListener("dispose",b);const E=s.indexOf(T.__bindingPointIndex);s.splice(E,1),i.deleteBuffer(a[T.id]),delete a[T.id],delete r[T.id]}function C(){for(const y in a)i.deleteBuffer(a[y]);s=[],a={},r={}}return{bind:c,update:l,dispose:C}}const u0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wn=null;function d0(){return wn===null&&(wn=new Mr(u0,16,16,Si,Nn),wn.name="DFG_LUT",wn.minFilter=kt,wn.magFilter=kt,wn.wrapS=Hn,wn.wrapT=Hn,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}class h0{constructor(e={}){const{canvas:t=sd(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=tn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=s;const v=f,m=new Set([Eo,yo,bo]),d=new Set([tn,Un,Ta,wa,Mo,So]),b=new Uint32Array(4),C=new Int32Array(4),y=new G;let T=null,E=null;const R=[],x=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let U=!1,D=null,z=null,I=null,B=null;this._outputColorSpace=en;let J=0,q=0,j=null,Y=-1,ee=null;const ie=new _t,ue=new _t;let ve=null;const Ce=new Ge(0);let Re=0,Be=t.width,Z=t.height,ne=1,me=null,Le=null;const fe=new _t(0,0,Be,Z),De=new _t(0,0,Be,Z);let pt=!1;const Ie=new Lo;let Fe=!1,Je=!1;const He=new ht,Ve=new G,ct=new _t,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function nt(){return j===null?ne:1}let F=n;function vt(S,k){return t.getContext(S,k)}let Ke,M,g,w,L,O,X,Q,H,$,re,ce,oe,se,be,Pe,ke,N,de,te,he,pe,ae;try{const S={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${go}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",$t,!1),F===null){const k="webgl2";if(F=vt(k,S),F===null)throw vt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(S){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",$t,!1),je("WebGLRenderer: "+S.message),S}function Te(){Ke=new dm(F),Ke.init(),he=new n0(F,Ke),M=new tm(F,Ke,e,he),g=new e0(F,Ke),M.reversedDepthBuffer&&u&&g.buffers.depth.setReversed(!0),z=F.createFramebuffer(),I=F.createFramebuffer(),B=F.createFramebuffer(),w=new pm(F),L=new Bg,O=new t0(F,Ke,g,L,M,he,w),X=new um(P),Q=new mh(F),pe=new jp(F,Q),H=new hm(F,Q,w,pe),$=new gm(F,H,Q,pe,w),N=new mm(F,M,O),be=new nm(L),re=new zg(P,X,Ke,M,pe,be),ce=new l0(P,L),oe=new Hg,se=new Kg(Ke),ke=new Qp(P,X,g,$,_,c),Pe=new jg(P,$,M),ae=new c0(F,w,M,g),de=new em(F,Ke,w),te=new fm(F,Ke,w),w.programs=re.programs,P.capabilities=M,P.extensions=Ke,P.properties=L,P.renderLists=oe,P.shadowMap=Pe,P.state=g,P.info=w}v!==tn&&(A=new vm(v,t.width,t.height,o,a,r));const ye=new s0(P,F);this.xr=ye,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const S=Ke.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ke.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(S){S!==void 0&&(ne=S,this.setSize(Be,Z,!1))},this.getSize=function(S){return S.set(Be,Z)},this.setSize=function(S,k,K=!0){if(ye.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=S,Z=k,t.width=Math.floor(S*ne),t.height=Math.floor(k*ne),K===!0&&(t.style.width=S+"px",t.style.height=k+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(Be*ne,Z*ne).floor()},this.setDrawingBufferSize=function(S,k,K){Be=S,Z=k,ne=K,t.width=Math.floor(S*K),t.height=Math.floor(k*K),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(v===tn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ie)},this.getViewport=function(S){return S.copy(fe)},this.setViewport=function(S,k,K,V){S.isVector4?fe.set(S.x,S.y,S.z,S.w):fe.set(S,k,K,V),g.viewport(ie.copy(fe).multiplyScalar(ne).round())},this.getScissor=function(S){return S.copy(De)},this.setScissor=function(S,k,K,V){S.isVector4?De.set(S.x,S.y,S.z,S.w):De.set(S,k,K,V),g.scissor(ue.copy(De).multiplyScalar(ne).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){g.setScissorTest(pt=S)},this.setOpaqueSort=function(S){me=S},this.setTransparentSort=function(S){Le=S},this.getClearColor=function(S){return S.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,K=!0){let V=0;if(S){let W=!1;if(j!==null){const xe=j.texture.format;W=m.has(xe)}if(W){const xe=j.texture.type,Se=d.has(xe),_e=ke.getClearColor(),Ee=ke.getClearAlpha(),we=_e.r,We=_e.g,qe=_e.b;Se?(b[0]=we,b[1]=We,b[2]=qe,b[3]=Ee,F.clearBufferuiv(F.COLOR,0,b)):(C[0]=we,C[1]=We,C[2]=qe,C[3]=Ee,F.clearBufferiv(F.COLOR,0,C))}else V|=F.COLOR_BUFFER_BIT}k&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",$t,!1),ke.dispose(),oe.dispose(),se.dispose(),L.dispose(),X.dispose(),$.dispose(),pe.dispose(),ae.dispose(),re.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",oi),ye.removeEventListener("sessionend",aa),En.stop()};function at(S){S.preventDefault(),sl("WebGLRenderer: Context Lost."),U=!0}function $e(){sl("WebGLRenderer: Context Restored."),U=!1;const S=w.autoReset,k=Pe.enabled,K=Pe.autoUpdate,V=Pe.needsUpdate,W=Pe.type;Te(),w.autoReset=S,Pe.enabled=k,Pe.autoUpdate=K,Pe.needsUpdate=V,Pe.type=W}function $t(S){je("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Jt(S){const k=S.target;k.removeEventListener("dispose",Jt),kr(k)}function kr(S){et(S),L.remove(S)}function et(S){const k=L.get(S).programs;k!==void 0&&(k.forEach(function(K){re.releaseProgram(K)}),S.isShaderMaterial&&re.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,K,V,W,xe){k===null&&(k=st);const Se=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=xu(S,k,K,V,W);g.setMaterial(V,Se);let Ee=K.index,we=1;if(V.wireframe===!0){if(Ee=H.getWireframeAttribute(K),Ee===void 0)return;we=2}const We=K.drawRange,qe=K.attributes.position;let Ae=We.start*we,it=(We.start+We.count)*we;xe!==null&&(Ae=Math.max(Ae,xe.start*we),it=Math.min(it,(xe.start+xe.count)*we)),Ee!==null?(Ae=Math.max(Ae,0),it=Math.min(it,Ee.count)):qe!=null&&(Ae=Math.max(Ae,0),it=Math.min(it,qe.count));const yt=it-Ae;if(yt<0||yt===1/0)return;pe.setup(W,V,_e,K,Ee);let mt,ut=de;if(Ee!==null&&(mt=Q.get(Ee),ut=te,ut.setIndex(mt)),W.isMesh)V.wireframe===!0?(g.setLineWidth(V.wireframeLinewidth*nt()),ut.setMode(F.LINES)):ut.setMode(F.TRIANGLES);else if(W.isLine){let Ot=V.linewidth;Ot===void 0&&(Ot=1),g.setLineWidth(Ot*nt()),W.isLineSegments?ut.setMode(F.LINES):W.isLineLoop?ut.setMode(F.LINE_LOOP):ut.setMode(F.LINE_STRIP)}else W.isPoints?ut.setMode(F.POINTS):W.isSprite&&ut.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))ut.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ot=W._multiDrawStarts,Me=W._multiDrawCounts,Wt=W._multiDrawCount,Qe=Ee?Q.get(Ee).bytesPerElement:1,nn=L.get(V).currentProgram.getUniforms();for(let An=0;An<Wt;An++)nn.setValue(F,"_gl_DrawID",An),ut.render(Ot[An]/Qe,Me[An])}else if(W.isInstancedMesh)ut.renderInstances(Ae,yt,W.count);else if(K.isInstancedBufferGeometry){const Ot=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Me=Math.min(K.instanceCount,Ot);ut.renderInstances(Ae,yt,Me)}else ut.render(Ae,yt)};function Kt(S,k,K,V){D!==null&&S.isNodeMaterial&&D.setObject(V,S),Fe===!0&&be.setState(S,K,!1),S.transparent===!0&&S.side===Ht&&S.forceSinglePass===!1?(S.side=Yt,S.needsUpdate=!0,Ia(S,k,V),S.side=xi,S.needsUpdate=!0,Ia(S,k,V),S.side=Ht):Ia(S,k,V)}this.compile=function(S,k,K=null){K===null&&(K=S),D!==null&&D.renderStart(S,k,K),E=se.get(K),E.init(k),x.push(E),K.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),S!==K&&S.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Je=this.localClippingEnabled,Fe=be.init(this.clippingPlanes,Je),Fe===!0&&be.setGlobalState(this.clippingPlanes,k),D!==null&&Pe.render(E.state.shadowsArray,K,k);const V=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const xe=W.material;if(xe)if(Array.isArray(xe))for(let Se=0;Se<xe.length;Se++){const _e=xe[Se];Kt(_e,K,k,W),V.add(_e)}else Kt(xe,K,k,W),V.add(xe)}),E=x.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(S,k,K=null){const V=this.compile(S,k,K);return new Promise(W=>{function xe(){if(V.forEach(function(Se){const Ee=L.get(Se).currentProgram;(Ee===void 0||Ee.isReady())&&V.delete(Se)}),V.size===0){W(S);return}setTimeout(xe,10)}Ke.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Pt=null;function Dt(S){Pt&&Pt(S)}function oi(){En.stop()}function aa(){En.start()}const En=new $c;En.setAnimationLoop(Dt),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(S){Pt=S,ye.setAnimationLoop(S),S===null?En.stop():En.start()},ye.addEventListener("sessionstart",oi),ye.addEventListener("sessionend",aa),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;D!==null&&D.renderStart(S,k);const K=ye.enabled===!0&&ye.isPresenting===!0,V=A!==null&&(j===null||K)&&A.begin(P,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(k),k=ye.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,k,j),E=se.get(S,x.length),E.init(k),E.state.textureUnits=O.getTextureUnits(),x.push(E),He.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ie.setFromProjectionMatrix(He,Ln,k.reversedDepth),Je=this.localClippingEnabled,Fe=be.init(this.clippingPlanes,Je),T=oe.get(S,R.length),T.init(),R.push(T),ye.enabled===!0&&ye.isPresenting===!0){const Se=P.xr.getDepthSensingMesh();Se!==null&&Kn(Se,k,-1/0,P.sortObjects)}Kn(S,k,0,P.sortObjects),T.finish(),D!==null&&D.updateLights(E.state.lightsArray),P.sortObjects===!0&&T.sort(me,Le),tt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,tt&&ke.addToRenderList(T,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Fe===!0&&be.beginShadows();const W=E.state.shadowsArray;if(Pe.render(W,S,k),Fe===!0&&be.endShadows(),(V&&A.hasRenderPass())===!1){const Se=T.opaque,_e=T.transmissive;if(E.setupLights(),k.isArrayCamera){const Ee=k.cameras;if(_e.length>0)for(let we=0,We=Ee.length;we<We;we++){const qe=Ee[we];qo(Se,_e,S,qe)}tt&&ke.render(S);for(let we=0,We=Ee.length;we<We;we++){const qe=Ee[we];Xo(T,S,qe,qe.viewport)}}else _e.length>0&&qo(Se,_e,S,k),tt&&ke.render(S),Xo(T,S,k)}j!==null&&q===0&&(O.updateMultisampleRenderTarget(j),O.updateRenderTargetMipmap(j)),V&&A.end(P),S.isScene===!0&&S.onAfterRender(P,S,k),pe.resetDefaultState(),Y=-1,ee=null,x.pop(),x.length>0?(E=x[x.length-1],O.setTextureUnits(E.state.textureUnits),Fe===!0&&be.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,R.pop(),R.length>0?T=R[R.length-1]:T=null,D!==null&&D.renderEnd()};function Kn(S,k,K,V){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLightProbeGrid)E.pushLightProbeGrid(S);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(Ie)){V&&ct.setFromMatrixPosition(S.matrixWorld).applyMatrix4(He);const Se=$.update(S),_e=S.material;_e.visible&&T.push(S,Se,_e,K,ct.z,null,k)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(Ie))){const Se=$.update(S),_e=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ct.copy(S.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ct.copy(Se.boundingSphere.center)),ct.applyMatrix4(S.matrixWorld).applyMatrix4(He)),Array.isArray(_e)){const Ee=Se.groups;for(let we=0,We=Ee.length;we<We;we++){const qe=Ee[we],Ae=_e[qe.materialIndex];Ae&&Ae.visible&&T.push(S,Se,Ae,K,ct.z,qe,k)}}else _e.visible&&T.push(S,Se,_e,K,ct.z,null,k)}}const xe=S.children;for(let Se=0,_e=xe.length;Se<_e;Se++)Kn(xe[Se],k,K,V)}function Xo(S,k,K,V){const{opaque:W,transmissive:xe,transparent:Se}=S;E.setupLightsView(K),Fe===!0&&be.setGlobalState(P.clippingPlanes,K),V&&g.viewport(ie.copy(V)),W.length>0&&Da(W,k,K),xe.length>0&&Da(xe,k,K),Se.length>0&&Da(Se,k,K),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function qo(S,k,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){const Ae=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new yn(1,1,{generateMipmaps:!0,type:Ae?Nn:tn,minFilter:_i,samples:Math.max(4,M.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const xe=E.state.transmissionRenderTarget[V.id],Se=V.viewport||ie;xe.setSize(Se.z*P.transmissionResolutionScale,Se.w*P.transmissionResolutionScale);const _e=P.getRenderTarget(),Ee=P.getActiveCubeFace(),we=P.getActiveMipmapLevel();P.setRenderTarget(xe),P.getClearColor(Ce),Re=P.getClearAlpha(),Re<1&&P.setClearColor(16777215,.5),P.clear(),tt&&ke.render(K);const We=P.toneMapping;P.toneMapping=In;const qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),Fe===!0&&be.setGlobalState(P.clippingPlanes,V),Da(S,K,V),O.updateMultisampleRenderTarget(xe),O.updateRenderTargetMipmap(xe),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let it=0,yt=k.length;it<yt;it++){const mt=k[it],{object:ut,geometry:Ot,material:Me,group:Wt}=mt;if(Me.side===Ht&&ut.layers.test(V.layers)){const Qe=Me.side;Me.side=Yt,Me.needsUpdate=!0,Yo(ut,K,V,Ot,Me,Wt),Me.side=Qe,Me.needsUpdate=!0,Ae=!0}}Ae===!0&&(O.updateMultisampleRenderTarget(xe),O.updateRenderTargetMipmap(xe))}P.setRenderTarget(_e,Ee,we),P.setClearColor(Ce,Re),qe!==void 0&&(V.viewport=qe),P.toneMapping=We}function Da(S,k,K){const V=k.isScene===!0?k.overrideMaterial:null;for(let W=0,xe=S.length;W<xe;W++){const Se=S[W],{object:_e,geometry:Ee,group:we}=Se;let We=Se.material;We.allowOverride===!0&&V!==null&&(We=V),_e.layers.test(K.layers)&&Yo(_e,k,K,Ee,We,we)}}function Yo(S,k,K,V,W,xe){D!==null&&W.isNodeMaterial&&D.setObject(S,W),S.onBeforeRender(P,k,K,V,W,xe),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(P,k,K,V,S,xe),W.transparent===!0&&W.side===Ht&&W.forceSinglePass===!1?(W.side=Yt,W.needsUpdate=!0,P.renderBufferDirect(K,k,V,W,S,xe),W.side=xi,W.needsUpdate=!0,P.renderBufferDirect(K,k,V,W,S,xe),W.side=Ht):P.renderBufferDirect(K,k,V,W,S,xe),S.onAfterRender(P,k,K,V,W,xe)}function Ia(S,k,K){k.isScene!==!0&&(k=st);const V=L.get(S),W=E.state.lights,xe=E.state.shadowsArray,Se=W.state.version,_e=re.getParameters(S,W.state,xe,k,K,E.state.lightProbeGridArray),Ee=re.getProgramCacheKey(_e);let we=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;const We=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=X.get(S.envMap||V.environment,We),V.envMapRotation=V.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,we===void 0&&(S.addEventListener("dispose",Jt),we=new Map,V.programs=we);let qe=we.get(Ee);if(qe!==void 0){if(V.currentProgram===qe&&V.lightsStateVersion===Se)return Zo(S,_e),qe}else _e.uniforms=re.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,K,_e),S.onBeforeCompile(_e,P),qe=re.acquireProgram(_e,Ee),we.set(Ee,qe),V.uniforms=_e.uniforms;const Ae=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=be.uniform),Zo(S,_e),V.needsLights=Su(S),V.lightsStateVersion=Se,V.needsLights&&(Ae.ambientLightColor.value=W.state.ambient,Ae.lightProbe.value=W.state.probe,Ae.sunLights.value=W.state.sun,Ae.sunLightShadows.value=W.state.sunShadow,Ae.directionalLights.value=W.state.directional,Ae.directionalLightShadows.value=W.state.directionalShadow,Ae.spotLights.value=W.state.spot,Ae.spotLightShadows.value=W.state.spotShadow,Ae.rectAreaLights.value=W.state.rectArea,Ae.ltc_1.value=W.state.rectAreaLTC1,Ae.ltc_2.value=W.state.rectAreaLTC2,Ae.pointLights.value=W.state.point,Ae.pointLightShadows.value=W.state.pointShadow,Ae.hemisphereLights.value=W.state.hemi,Ae.sunShadowMatrix.value=W.state.sunShadowMatrix,Ae.sunShadowCascade.value=W.state.sunShadowCascade,Ae.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ae.spotLightMatrix.value=W.state.spotLightMatrix,Ae.spotLightMap.value=W.state.spotLightMap,Ae.pointShadowMatrix.value=W.state.pointShadowMatrix),V.lightProbeGrid=E.state.lightProbeGridArray.length>0,V.currentProgram=qe,V.uniformsList=null,qe}function Ko(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=dr.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Zo(S,k){const K=L.get(S);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function vu(S,k){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;y.setFromMatrixPosition(k.matrixWorld);for(let K=0,V=S.length;K<V;K++){const W=S[K];if(W.texture!==null&&W.boundingBox.containsPoint(y))return W}return null}function xu(S,k,K,V,W){k.isScene!==!0&&(k=st),O.resetTextureUnits();const xe=k.fog,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,_e=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ze.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,we=X.get(V.envMap||Se,Ee),We=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qe=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!K.morphAttributes.position,it=!!K.morphAttributes.normal,yt=!!K.morphAttributes.color;let mt=In;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(mt=P.toneMapping);const ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ot=ut!==void 0?ut.length:0,Me=L.get(V),Wt=E.state.lights;if(Fe===!0&&(Je===!0||S!==ee)){const ft=S===ee&&V.id===Y;be.setState(V,S,ft)}let Qe=!1;V.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Wt.state.version||Me.outputColorSpace!==_e||W.isBatchedMesh&&Me.batching===!1||!W.isBatchedMesh&&Me.batching===!0||W.isBatchedMesh&&Me.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Me.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Me.instancing===!1||!W.isInstancedMesh&&Me.instancing===!0||W.isSkinnedMesh&&Me.skinning===!1||!W.isSkinnedMesh&&Me.skinning===!0||W.isInstancedMesh&&Me.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Me.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Me.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Me.instancingMorph===!1&&W.morphTexture!==null||Me.envMap!==we||V.fog===!0&&Me.fog!==xe||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==be.numPlanes||Me.numIntersection!==be.numIntersection)||Me.vertexAlphas!==We||Me.vertexTangents!==qe||Me.morphTargets!==Ae||Me.morphNormals!==it||Me.morphColors!==yt||Me.toneMapping!==mt||Me.morphTargetsCount!==Ot||!!Me.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Qe=!0):(Qe=!0,Me.__version=V.version);let nn=Me.currentProgram;Qe===!0&&(nn=Ia(V,k,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,nn,Me));let An=!1,Zn=!1,wi=!1;const ot=nn.getUniforms(),bt=Me.uniforms;if(g.useProgram(nn.program)&&(An=!0,Zn=!0,wi=!0),V.id!==Y&&(Y=V.id,Zn=!0),Me.needsLights){const ft=vu(E.state.lightProbeGridArray,W);Me.lightProbeGrid!==ft&&(Me.lightProbeGrid=ft,Zn=!0)}if(An||ee!==S){g.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ot.setValue(F,"projectionMatrix",S.projectionMatrix),ot.setValue(F,"viewMatrix",S.matrixWorldInverse);const Jn=ot.map.cameraPosition;Jn!==void 0&&Jn.setValue(F,Ve.setFromMatrixPosition(S.matrixWorld)),M.logarithmicDepthBuffer&&ot.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ot.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,Zn=!0,wi=!0)}if(Me.needsLights&&(Wt.state.sunShadowMap.length>0&&ot.setValue(F,"sunShadowMap",Wt.state.sunShadowMap,O),Wt.state.directionalShadowMap.length>0&&ot.setValue(F,"directionalShadowMap",Wt.state.directionalShadowMap,O),Wt.state.spotShadowMap.length>0&&ot.setValue(F,"spotShadowMap",Wt.state.spotShadowMap,O),Wt.state.pointShadowMap.length>0&&ot.setValue(F,"pointShadowMap",Wt.state.pointShadowMap,O)),W.isSkinnedMesh){ot.setOptional(F,W,"bindMatrix"),ot.setOptional(F,W,"bindMatrixInverse");const ft=W.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),ot.setValue(F,"boneTexture",ft.boneTexture,O))}W.isBatchedMesh&&(ot.setOptional(F,W,"batchingTexture"),ot.setValue(F,"batchingTexture",W._matricesTexture,O),ot.setOptional(F,W,"batchingIdTexture"),ot.setValue(F,"batchingIdTexture",W._indirectTexture,O),ot.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&ot.setValue(F,"batchingColorTexture",W._colorsTexture,O));const $n=K.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&N.update(W,K,nn),(Zn||Me.receiveShadow!==W.receiveShadow)&&(Me.receiveShadow=W.receiveShadow,ot.setValue(F,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(bt.envMapIntensity.value=k.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=d0()),Zn){if(ot.setValue(F,"toneMappingExposure",P.toneMappingExposure),Me.needsLights&&Mu(bt,wi),xe&&V.fog===!0&&ce.refreshFogUniforms(bt,xe),ce.refreshMaterialUniforms(bt,V,ne,Z,E.state.transmissionRenderTarget[S.id]),Me.needsLights&&Me.lightProbeGrid){const ft=Me.lightProbeGrid;bt.probesSH.value=ft.texture,bt.probesMin.value.copy(ft.boundingBox.min),bt.probesMax.value.copy(ft.boundingBox.max),bt.probesResolution.value.copy(ft.resolution)}dr.upload(F,Ko(Me),bt,O)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(dr.upload(F,Ko(Me),bt,O),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ot.setValue(F,"center",W.center),ot.setValue(F,"modelViewMatrix",W.modelViewMatrix),ot.setValue(F,"normalMatrix",W.normalMatrix),ot.setValue(F,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){const ft=V.uniformsGroups;for(let Jn=0,Ci=ft.length;Jn<Ci;Jn++){const Jo=ft[Jn];ae.update(Jo,nn),ae.bind(Jo,nn)}}return nn}function Mu(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Su(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,k,K){const V=L.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),L.get(S.texture).__webglTexture=k,L.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){const K=L.get(S);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,K=0){j=S,J=k,q=K;let V=null,W=!1,xe=!1;if(S){const _e=L.get(S);if(_e.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),ie.copy(S.viewport),ue.copy(S.scissor),ve=S.scissorTest,g.viewport(ie),g.scissor(ue),g.setScissorTest(ve),Y=-1;return}else if(_e.__webglFramebuffer===void 0)O.setupRenderTarget(S);else if(_e.__hasExternalTextures)O.rebindTextures(S,L.get(S.texture).__webglTexture,L.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const We=S.depthTexture;if(_e.__boundDepthTexture!==We){if(We!==null&&L.has(We)&&(S.width!==We.image.width||S.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(S)}}const Ee=S.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(xe=!0);const we=L.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(we[k])?V=we[k][K]:V=we[k],W=!0):S.samples>0&&O.useMultisampledRTT(S)===!1?V=L.get(S).__webglMultisampledFramebuffer:Array.isArray(we)?V=we[K]:V=we,ie.copy(S.viewport),ue.copy(S.scissor),ve=S.scissorTest}else ie.copy(fe).multiplyScalar(ne).floor(),ue.copy(De).multiplyScalar(ne).floor(),ve=pt;if(K!==0&&(V=z),g.bindFramebuffer(F.FRAMEBUFFER,V)&&g.drawBuffers(S,V),g.viewport(ie),g.scissor(ue),g.setScissorTest(ve),W){const _e=L.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,_e.__webglTexture,K)}else if(xe){const _e=k;for(let Ee=0;Ee<S.textures.length;Ee++){const we=L.get(S.textures[Ee]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ee,we.__webglTexture,K,_e)}}else if(S!==null&&K!==0){const _e=L.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,K)}Y=-1};function $o(S){const k=L.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=M.textureFormatReadable(S.format),k.__typeReadable=M.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,K,V,W,xe,Se,_e=0){if(!(S&&S.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=L.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee){g.bindFramebuffer(F.FRAMEBUFFER,Ee);try{const we=S.textures[_e],We=we.format,qe=we.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const Ae=$o(we);if(Ae.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-V&&K>=0&&K<=S.height-W&&F.readPixels(k,K,V,W,he.convert(We),he.convert(qe),xe)}finally{const we=j!==null?L.get(j).__webglFramebuffer:null;g.bindFramebuffer(F.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(S,k,K,V,W,xe,Se,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=L.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee)if(k>=0&&k<=S.width-V&&K>=0&&K<=S.height-W){g.bindFramebuffer(F.FRAMEBUFFER,Ee);const we=S.textures[_e],We=we.format,qe=we.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const Ae=$o(we);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.bufferData(F.PIXEL_PACK_BUFFER,xe.byteLength,F.STREAM_READ),F.readPixels(k,K,V,W,he.convert(We),he.convert(qe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const yt=j!==null?L.get(j).__webglFramebuffer:null;g.bindFramebuffer(F.FRAMEBUFFER,yt);const mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await od(F,mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(it),F.deleteSync(mt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,K=0){const V=Math.pow(2,-K),W=Math.floor(S.image.width*V),xe=Math.floor(S.image.height*V),Se=k!==null?k.x:0,_e=k!==null?k.y:0;O.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Se,_e,W,xe),g.unbindTexture()},this.copyTextureToTexture=function(S,k,K=null,V=null,W=0,xe=0){let Se,_e,Ee,we,We,qe,Ae,it,yt;const mt=S.isCompressedTexture?S.mipmaps[xe]:S.image;if(K!==null)Se=K.max.x-K.min.x,_e=K.max.y-K.min.y,Ee=K.isBox3?K.max.z-K.min.z:1,we=K.min.x,We=K.min.y,qe=K.isBox3?K.min.z:0;else{const bt=Math.pow(2,-W);Se=Math.floor(mt.width*bt),_e=Math.floor(mt.height*bt),S.isDataArrayTexture?Ee=mt.depth:S.isData3DTexture?Ee=Math.floor(mt.depth*bt):Ee=1,we=0,We=0,qe=0}V!==null?(Ae=V.x,it=V.y,yt=V.z):(Ae=0,it=0,yt=0);const ut=he.convert(k.format),Ot=he.convert(k.type);let Me;k.isData3DTexture?(O.setTexture3D(k,0),Me=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(O.setTexture2DArray(k,0),Me=F.TEXTURE_2D_ARRAY):(O.setTexture2D(k,0),Me=F.TEXTURE_2D),g.activeTexture(F.TEXTURE0),g.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),g.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),g.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);const Wt=g.getParameter(F.UNPACK_ROW_LENGTH),Qe=g.getParameter(F.UNPACK_IMAGE_HEIGHT),nn=g.getParameter(F.UNPACK_SKIP_PIXELS),An=g.getParameter(F.UNPACK_SKIP_ROWS),Zn=g.getParameter(F.UNPACK_SKIP_IMAGES);g.pixelStorei(F.UNPACK_ROW_LENGTH,mt.width),g.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt.height),g.pixelStorei(F.UNPACK_SKIP_PIXELS,we),g.pixelStorei(F.UNPACK_SKIP_ROWS,We),g.pixelStorei(F.UNPACK_SKIP_IMAGES,qe);const wi=S.isDataArrayTexture||S.isData3DTexture,ot=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){const bt=L.get(S),$n=L.get(k),ft=L.get(bt.__renderTarget),Jn=L.get($n.__renderTarget);g.bindFramebuffer(F.READ_FRAMEBUFFER,ft.__webglFramebuffer),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Ci=0;Ci<Ee;Ci++)wi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(S).__webglTexture,W,qe+Ci),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(k).__webglTexture,xe,yt+Ci)),F.blitFramebuffer(we,We,Se,_e,Ae,it,Se,_e,F.DEPTH_BUFFER_BIT,F.NEAREST);g.bindFramebuffer(F.READ_FRAMEBUFFER,null),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||L.has(S)){const bt=L.get(S),$n=L.get(k);g.bindFramebuffer(F.READ_FRAMEBUFFER,I),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let ft=0;ft<Ee;ft++)wi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,W,qe+ft):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,W),ot?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$n.__webglTexture,xe,yt+ft):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$n.__webglTexture,xe),W!==0?F.blitFramebuffer(we,We,Se,_e,Ae,it,Se,_e,F.COLOR_BUFFER_BIT,F.NEAREST):ot?F.copyTexSubImage3D(Me,xe,Ae,it,yt+ft,we,We,Se,_e):F.copyTexSubImage2D(Me,xe,Ae,it,we,We,Se,_e);g.bindFramebuffer(F.READ_FRAMEBUFFER,null),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ot?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Me,xe,Ae,it,yt,Se,_e,Ee,ut,Ot,mt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Me,xe,Ae,it,yt,Se,_e,Ee,ut,mt.data):F.texSubImage3D(Me,xe,Ae,it,yt,Se,_e,Ee,ut,Ot,mt):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xe,Ae,it,Se,_e,ut,Ot,mt.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xe,Ae,it,mt.width,mt.height,ut,mt.data):F.texSubImage2D(F.TEXTURE_2D,xe,Ae,it,Se,_e,ut,Ot,mt);g.pixelStorei(F.UNPACK_ROW_LENGTH,Wt),g.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qe),g.pixelStorei(F.UNPACK_SKIP_PIXELS,nn),g.pixelStorei(F.UNPACK_SKIP_ROWS,An),g.pixelStorei(F.UNPACK_SKIP_IMAGES,Zn),xe===0&&k.generateMipmaps&&F.generateMipmap(Me),g.unbindTexture()},this.initRenderTarget=function(S){L.get(S).__webglFramebuffer===void 0&&O.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?O.setTextureCube(S,0):S.isData3DTexture?O.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?O.setTexture2DArray(S,0):O.setTexture2D(S,0),g.unbindTexture()},this.resetState=function(){J=0,q=0,j=null,g.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}class f0 extends Gc{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new na;e.deleteAttribute("uv");const t=new Dn({side:Yt}),n=new Dn,a=new uh(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const r=new dt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const s=new Sr(e,n,6),o=new St;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),s.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),s.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),s.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),s.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),s.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),s.setMatrixAt(5,o.matrix),this.add(s);const c=new dt(e,Wi(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new dt(e,Wi(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new dt(e,Wi(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const p=new dt(e,Wi(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const u=new dt(e,Wi(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new dt(e,Wi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Wi(i){return new th({color:0,emissive:16777215,emissiveIntensity:i})}const Nr=["ja","en","fr","it","de","es","tr","zh-CN","ko","pt-BR","ru"],p0=["studio","finish","color","size","again","save","share","score","back","sound","music","saved","shareText","hint","result","resume","credits","choose","developing"],m0={ja:["手しごと研究室","できあがり","色","大きさ","もう一つ作る","写真を保存","Xで見せる","点","戻る","効果音","音楽","保存しました","「{game}」で作りました。{title} / {score}点","触って作ろう","あなたの作品","続きから","音源クレジット","遊ぶ作品を選ぶ","試作版"],en:["Odd Craft Studio","Finish","Color","Size","Make another","Save photo","Share on X","pts","Back","Sounds","Music","Saved","Made in {game}: {title} / {score} pts","Make it your own","Your creation","Continue","Audio credits","Choose a craft","Prototype"],fr:["Atelier insolite","Terminer","Couleur","Taille","Créer encore","Enregistrer","Partager sur X","pts","Retour","Sons","Musique","Enregistré","Créé dans {game} : {title} / {score} pts","À toi de créer","Ta création","Continuer","Crédits audio","Choisir un atelier","Prototype"],it:["Bottega insolita","Finito","Colore","Misura","Crea ancora","Salva foto","Condividi su X","pt","Indietro","Suoni","Musica","Salvato","Creato in {game}: {title} / {score} pt","Crea a modo tuo","La tua creazione","Continua","Crediti audio","Scegli una creazione","Prototipo"],de:["Kuriose Werkstatt","Fertig","Farbe","Größe","Noch eins","Foto speichern","Auf X teilen","Pkt","Zurück","Klänge","Musik","Gespeichert","Erstellt in {game}: {title} / {score} Pkt","Gestalte selbst","Dein Werk","Weiter","Audio-Credits","Handwerk wählen","Prototyp"],es:["Taller curioso","Terminar","Color","Tamaño","Crear otro","Guardar foto","Compartir en X","pts","Volver","Sonidos","Música","Guardado","Hecho en {game}: {title} / {score} pts","Crea a tu manera","Tu creación","Continuar","Créditos de audio","Elige un taller","Prototipo"],tr:["Tuhaf Atölye","Bitir","Renk","Boyut","Yeniden yap","Fotoğrafı kaydet","X’te paylaş","puan","Geri","Sesler","Müzik","Kaydedildi","{game} eserim: {title} / {score} puan","Kendin tasarla","Eserin","Devam et","Ses kaynakları","Bir el işi seç","Prototip"],"zh-CN":["奇妙手作室","完成","颜色","大小","再做一个","保存照片","分享到X","分","返回","音效","音乐","已保存","在《{game}》制作：{title} / {score}分","动手创造","你的作品","继续","音源信息","选择手作","试玩版"],ko:["별난 공방","완성","색상","크기","하나 더 만들기","사진 저장","X에 공유","점","뒤로","효과음","음악","저장했어요","{game} 작품: {title} / {score}점","직접 만들어 봐요","나의 작품","계속하기","음원 출처","작품 선택","시제품"],"pt-BR":["Ateliê curioso","Finalizar","Cor","Tamanho","Criar outro","Salvar foto","Compartilhar no X","pts","Voltar","Sons","Música","Salvo","Feito em {game}: {title} / {score} pts","Crie do seu jeito","Sua criação","Continuar","Créditos de áudio","Escolha uma arte","Protótipo"],ru:["Странная мастерская","Готово","Цвет","Размер","Создать ещё","Сохранить фото","В X","балл.","Назад","Звуки","Музыка","Сохранено","Моя работа в {game}: {title} / {score} балл.","Твори по-своему","Твоя работа","Продолжить","Источники звука","Выбери мастерскую","Прототип"]},uo=Object.fromEntries(Nr.map(i=>[i,Object.fromEntries(p0.map((e,t)=>[e,m0[i][t]]))])),rc={ja:["もう一度","前回 {before} → 今回 {after}"],en:["Try again","Previous {before} → Now {after}"],fr:["Réessayer","Avant {before} → Maintenant {after}"],it:["Riprova","Prima {before} → Ora {after}"],de:["Erneut versuchen","Vorher {before} → Jetzt {after}"],es:["Reintentar","Antes {before} → Ahora {after}"],tr:["Tekrar dene","Önce {before} → Şimdi {after}"],"zh-CN":["再试一次","上次 {before} → 本次 {after}"],ko:["다시 도전","이전 {before} → 이번 {after}"],"pt-BR":["Tentar de novo","Antes {before} → Agora {after}"],ru:["Попробовать ещё","Было {before} → Сейчас {after}"]};for(const i of Nr)uo[i].again=rc[i][0],uo[i].comparison=rc[i][1];function g0(){const i=new URLSearchParams(location.search).get("lang"),e=n=>n.toLowerCase().startsWith("zh")?"zh-CN":n.toLowerCase().startsWith("pt")?"pt-BR":n.split("-")[0];let t="";try{t=localStorage.getItem("odd-crafts-lang")??""}catch{}for(const n of[i,t,...navigator.languages,document.documentElement.lang,"en"]){if(!n)continue;const a=e(n);if(Nr.includes(a))return document.documentElement.lang=a,a}return"en"}const _0={ja:"日本語",en:"EN",fr:"FR",it:"IT",de:"DE",es:"ES",tr:"TR","zh-CN":"简体中文",ko:"한국어","pt-BR":"PT",ru:"RU"};function dn(i){const e=i.split("|");if(e.length!==19)throw Error("Missing text "+e[0]);return{title:e[0],ranks:e.slice(1,4),tools:e.slice(4,8),photo:e[8],undo:e[9],zoom:e[10],edit:e[11],guide:e[12],pattern:e[13],ink:e[14],dust:e[15],polish:e[16],done:e[17],move:e[18]}}const hr={ja:dn("金継ぎ工房｜一片だけ、別の器。|伝説の金継ぎ師|漆の名人|金継ぎ見習い|器|漆|金箔|磨く|査定|一手戻す|拡大|手直し|破片を中央へドラッグして合わせる|破片をタップで柄替え。次は「漆」|漆でひびをなぞる。絵や文字も自由に|金箔は1秒1,000円。押して蒔く|余分な箔を払って、金を磨く|仕上がったら査定へ|木の上をドラッグで移動"),ko:dn("금으로 잇는 그릇|전설의 금수선 장인|옻칠 명인|견습 장인|그릇|옻칠|금박|광내기|감정|되돌리기|확대|다듬기|조각을 가운데로 끌어 맞춰요|조각을 눌러 무늬를 바꾸고 옻칠을 골라요|금을 따라 칠하거나 빈 곳에 그림을 그려요|꾹 눌러 금박 뿌리기 · 초당 1,000엔|남은 금박을 털고 광을 내요|마음에 들면 감정을 받아요|나무 위를 끌어 이동해요"),en:dn("Kintsugi Studio|Kintsugi Master|Lacquer Artisan|Apprentice|Plate|Lacquer|Gold|Polish|Value|Undo|Zoom|Retouch|Drag the pieces inward to fit|Tap a piece to swap patterns, then pick lacquer|Trace cracks or draw your own design|Hold to sprinkle gold · ¥1,000/s|Brush off loose gold and buff the seams|Get an appraisal when ready|Drag the wood to pan"),fr:dn("Atelier de kintsugi|Maître du kintsugi|Artisan|Apprenti|Plat|Laque|Or|Polir|Estimer|Annuler|Zoom|Retoucher|Glisse les morceaux au centre|Touche pour changer le motif puis choisis la laque|Suis les fissures ou dessine à la laque|Maintiens pour dorer · 1 000 ¥/s|Brosse et polis les joints|Fais estimer la pièce|Glisse sur le bois pour déplacer"),it:dn("Kintsugi|Maestro kintsugi|Artigiano|Apprendista|Piatto|Lacca|Oro|Lustra|Stima|Annulla|Zoom|Ritocca|Trascina i pezzi al centro|Tocca per cambiare motivo e scegli la lacca|Segui le crepe o disegna con la lacca|Tieni premuto per dorare · 1.000 ¥/s|Spazzola e lucida le giunture|Fai stimare il piatto|Trascina sul legno per spostare"),de:dn("Kintsugi|Kintsugi-Meister|Lackkünstler|Lehrling|Teller|Lack|Gold|Glanz|Wert|Zurück|Zoom|Weiter|Ziehe die Teile zur Mitte|Antippen wechselt das Muster. Weiter mit Lack|Risse nachziehen oder frei zeichnen|Zum Vergolden halten · 1.000 ¥/s|Bürste und poliere die Nähte|Lass den Teller schätzen|Ziehe auf dem Holz zum Verschieben"),es:dn("Taller de kintsugi|Maestro del kintsugi|Artesano|Aprendiz|Plato|Laca|Oro|Pulir|Tasar|Deshacer|Zoom|Retocar|Arrastra las piezas al centro|Toca para cambiar el diseño y elige la laca|Traza las grietas o dibuja con laca|Mantén para dorar · 1.000 ¥/s|Cepilla y pule las uniones|Tasa la pieza terminada|Arrastra en la madera para mover"),tr:dn("Kintsugi|Kintsugi ustası|Zanaatkâr|Çırak|Tabak|Cila|Altın|Parlat|Değer|Geri|Yaklaş|Düzelt|Parçaları ortaya sürükle|Deseni değiştirmek için dokun, sonra cilayı seç|Çatlakları izle veya desen çiz|Basılı tut, altın serp · 1.000 ¥/sn|Fazla tozu fırçala ve parlat|Değerini öğren|Ahşap üzerinde sürükle"),"pt-BR":dn("Kintsugi|Mestre do kintsugi|Artesão|Aprendiz|Prato|Laca|Ouro|Polir|Avaliar|Desfazer|Zoom|Retocar|Arraste as peças ao centro|Toque para trocar o padrão e escolha a laca|Trace as fissuras ou desenhe com laca|Segure para dourar · ¥ 1.000/s|Escove e dê brilho às juntas|Avalie a peça pronta|Arraste na madeira para mover"),"zh-CN":dn("金缮工坊|传奇金缮师|漆艺师|金缮学徒|瓷片|上漆|金箔|打磨|估价|撤销|放大|修整|拖动碎片，向中心拼合|轻点瓷片改变花纹，然后选上漆|沿着裂纹描漆，也可以在空白处画画|按住撒金箔，每秒1,000日元|扫去多余金箔，磨亮金线|完成后估价|拖动木桌移动视角"),ru:dn("Кинцуги|Мастер кинцуги|Ремесленник|Ученик|Узор|Лак|Золото|Блеск|Оценка|Назад|Зум|Доработать|Тяни осколки к центру|Коснись для смены узора, затем выбери лак|Обведи трещины или нарисуй узор|Удерживай для золочения · 1 000 ¥/с|Смахни пыль и отполируй швы|Узнай стоимость работы|Тяни по дереву для сдвига")};function hn(i){const e=i.split("|");if(e.length!==17)throw Error("Missing wash text "+e[0]);return{title:e[0],ranks:e.slice(1,4),tools:e.slice(4,8),photo:e[8],undo:e[9],zoom:e[10],edit:e[11],compare:e[12],guide:e[13],rotate:e[14],pinch:e[15],wheel:e[16]}}const v0={ja:hn("洗車シミュレーター|伝説の洗車職人|洗車の達人|洗車見習い|水|泡|スポンジ|クロス|撮影|一手戻す|拡大|手直し|長押しで洗う前を見る|車をドラッグして洗う|車の外をドラッグで回り込む|2本指で移動・拡大|ホイール"),ko:hn("세차 시뮬레이터|전설의 세차 장인|세차의 달인|세차 초보|물|거품|스펀지|타월|촬영|되돌리기|확대|더 씻기|꾹 눌러 세차 전 보기|차를 문질러 씻어요|차 밖을 드래그해 돌려 봐요|두 손가락으로 이동·확대|휠"),en:hn("Car Wash Simulator|Master Detailer|Detailer|Apprentice|Water|Foam|Sponge|Cloth|Snap|Undo|Zoom|Retouch|Hold for before|Drag on the van to wash|Drag outside to orbit|Pinch to zoom, two fingers to pan|Rims"),fr:hn("Lavage auto|Expert|Spécialiste|Apprenti|Eau|Mousse|Éponge|Tissu|Photo|Annuler|Zoom|Retoucher|Maintenir pour voir avant|Frotte la voiture|Glisse à côté pour tourner|Deux doigts pour zoomer|Jantes"),it:hn("Autolavaggio|Maestro|Esperto|Apprendista|Acqua|Schiuma|Spugna|Panno|Foto|Annulla|Zoom|Ritocca|Tieni premuto per il prima|Strofina sul furgone|Trascina fuori per ruotare|Zoom con due dita|Cerchi"),de:hn("Autowäsche|Waschprofi|Spezialist|Lehrling|Wasser|Schaum|Schwamm|Tuch|Foto|Zurück|Zoom|Weiter|Für Vorher halten|Zum Waschen wischen|Zum Drehen daneben ziehen|Mit zwei Fingern zoomen|Felgen"),es:hn("Lavado de coches|Maestro|Especialista|Aprendiz|Agua|Espuma|Esponja|Paño|Foto|Deshacer|Zoom|Retocar|Mantén para ver el antes|Frota el coche|Arrastra fuera para girar|Usa dos dedos para ampliar|Llantas"),tr:hn("Araç Yıkama|Usta|Uzman|Çırak|Su|Köpük|Sünger|Bez|Foto|Geri|Yaklaş|Düzelt|Öncesi için basılı tut|Aracı sürterek yıka|Dışarıdan sürükleyerek döndür|İki parmakla yakınlaştır|Jantlar"),"pt-BR":hn("Lava-rápido|Mestre|Especialista|Aprendiz|Água|Espuma|Esponja|Pano|Foto|Desfazer|Zoom|Retocar|Segure para ver o antes|Esfregue o carro|Arraste fora para girar|Amplie com dois dedos|Rodas"),"zh-CN":hn("洗车模拟器|传奇洗车师|洗车高手|洗车学徒|水|泡沫|海绵|毛巾|拍照|撤销|放大|继续洗|按住查看清洗前|拖动车身清洗|拖动车外区域旋转|双指平移缩放|轮毂"),ru:hn("Автомойка|Мастер|Специалист|Ученик|Вода|Пена|Губка|Ткань|Фото|Назад|Зум|Домыть|Удерживай для сравнения|Проведи по кузову|Потяни рядом для поворота|Масштаб двумя пальцами|Диски")},x0={ja:{title:"きょうのカレー、どんな切り方？",photoLabel:"きょうのカレー",ranks:["伝説のカレー職人","街のカレー名人","見習いカレー職人"],burnt:"おこげの魔術師",watery:"スープカレーの達人",hint:["4つの食材を指でなぞって切ろう","鍋の中をドラッグして炒めよう","長押しで水を注いで煮込もう","タップでルーを入れ、ドラッグで溶かそう","ドラッグでごはんを盛ろう","長押しでカレーをかけて、離すと止まるよ","タップかドラッグで具をのせよう"],next:["炒める","煮込む","ルーへ","ごはんへ","カレーへ","盛り付けへ","完成・撮影"],cutMore:"まだ切っていない食材をなぞろう",melt:"鍋をぐるぐるなぞってルーを溶かそう",brush:["細め","太め","削る"],foods:["半熟卵","ブロッコリー","トマト","ビーフ","ポテト","エビフライ","タコさん","星にんじん"],edit:"手直しする",undo:"ひとつ戻す",resetSauce:"ごはんだけに戻す",pourMore:"カレーを足す"},en:{title:"Cut Your Own Curry",photoLabel:"MY CURRY",ranks:["Curry Legend","Curry Chef","Curry Apprentice"],burnt:"Master of Char",watery:"Soup Curry Chef",hint:["Swipe to slice all four ingredients","Drag to stir-fry in the pot","Hold to add water and simmer","Tap to add curry roux, then stir by dragging","Drag to serve rice","Hold to pour curry, release to stop","Pick a topping and tap or drag to place it"],next:["Stir-fry","Simmer","Curry roux","Rice","Curry","Toppings","Take photo"],cutMore:"Swipe across the uncut ingredients",melt:"Stir in circles to dissolve the roux",brush:["Thin","Thick","Trim"],foods:["Egg","Broccoli","Tomato","Beef","Potato","Fried shrimp","Octo dog","Carrot star"],edit:"Keep editing",undo:"Undo",resetSauce:"Keep only rice",pourMore:"Add curry"},ko:{title:"카레 재료, 어떻게 썰까?",photoLabel:"오늘의 카레",ranks:["전설의 카레 장인","동네 카레 고수","카레 꿈나무"],burnt:"불맛의 달인",watery:"수프 카레 장인",hint:["도마 위 재료 네 가지를 쓱 그어서 썰어요","냄비 안을 드래그해서 볶아요","꾹 눌러 물을 붓고 끓여요","톡 눌러 카레를 넣고 저어서 녹여요","드래그해서 밥을 담아요","꾹 눌러 카레를 붓고 손을 떼면 멈춰요","토핑을 골라 원하는 곳에 끌어다 놓아요"],next:["볶기","끓이기","카레 넣기","밥 담기","카레 붓기","꾸미기","완성 · 촬영"],cutMore:"아직 안 썬 재료를 쓱 그어 주세요",melt:"냄비 안을 빙글빙글 저어 카레를 녹여요",brush:["얇게","두껍게","깎기"],foods:["반숙란","브로콜리","토마토","소고기","감자","새우튀김","문어 소시지","별 당근"],edit:"더 꾸미기",undo:"되돌리기",resetSauce:"밥만 남기기",pourMore:"카레 추가"},fr:{title:"Un curry à ta façon",photoLabel:"MON CURRY",ranks:["Légende du curry","Chef du curry","Apprenti curry"],burnt:"As du grillé",watery:"As du curry en soupe",hint:["Glisse pour couper les 4 ingrédients","Glisse pour faire revenir les morceaux","Maintiens pour verser l’eau et laisse mijoter","Touche pour ajouter le roux, puis remue","Glisse pour servir le riz","Maintiens pour verser le curry, lâche pour arrêter","Choisis une garniture et glisse-la"],next:["Faire sauter","Mijoter","Roux","Riz","Curry","Garnir","Photo"],cutMore:"Glisse sur les ingrédients encore entiers",melt:"Fais des cercles pour délayer le roux",brush:["Fin","Épais","Ôter"],foods:["Œuf","Brocoli","Tomate","Bœuf","Patate","Crevette","Poulpe","Étoile"],edit:"Retoucher",undo:"Annuler",resetSauce:"Garder le riz seul",pourMore:"Plus de curry"},it:{title:"Il curry a modo tuo",photoLabel:"IL MIO CURRY",ranks:["Leggenda del curry","Chef del curry","Apprendista"],burnt:"Asso della brace",watery:"Re della zuppa",hint:["Scorri per tagliare i 4 ingredienti","Trascina per rosolare i pezzi in pentola","Tieni premuto per versare l’acqua e cuoci","Tocca per aggiungere il roux, poi mescola","Trascina per servire il riso","Tieni premuto per versare il curry, poi rilascia","Scegli una guarnizione e trascinala"],next:["Rosola","Cuoci","Roux","Riso","Curry","Guarnisci","Foto"],cutMore:"Scorri sugli ingredienti ancora interi",melt:"Mescola in cerchio per sciogliere il roux",brush:["Fine","Largo","Togli"],foods:["Uovo","Broccoli","Pomodoro","Manzo","Patata","Gambero","Polpo","Stella"],edit:"Ritocca",undo:"Annulla",resetSauce:"Lascia solo il riso",pourMore:"Altro curry"},es:{title:"Curry a tu manera",photoLabel:"MI CURRY",ranks:["Leyenda del curry","Chef del curry","Aprendiz"],burnt:"As de las brasas",watery:"Chef de sopa de curry",hint:["Desliza para cortar los 4 ingredientes","Arrastra para saltear los trozos en la olla","Mantén pulsado para añadir agua y deja cocer","Toca para añadir el curry y desliza para mezclar","Arrastra para servir el arroz","Mantén pulsado para verter el curry y suelta para parar","Elige un ingrediente, arrastra y suelta"],next:["Saltear","Cocer","Curry","Arroz","Verter","Decorar","Foto"],cutMore:"Desliza sobre los ingredientes sin cortar",melt:"Haz círculos para disolver el curry",brush:["Fino","Ancho","Quitar"],foods:["Huevo","Brócoli","Tomate","Carne","Papa","Camarón","Pulpo","Estrella"],edit:"Retocar",undo:"Deshacer",resetSauce:"Dejar solo el arroz",pourMore:"Más curry"},de:{title:"Curry nach deinem Geschmack",photoLabel:"MEIN CURRY",ranks:["Curry-Legende","Curry-Profi","Curry-Lehrling"],burnt:"Grillmeister",watery:"Suppenprofi",hint:["Wische über alle 4 Zutaten, um sie zu schneiden","Zum Anbraten im Topf wischen","Gedrückt halten, Wasser zugießen und köcheln","Antippen für Currywürfel, dann umrühren","Wischen, um Reis anzurichten","Zum Gießen gedrückt halten, zum Stoppen loslassen","Belag wählen, ziehen und loslassen"],next:["Anbraten","Köcheln","Würfel","Reis","Curry","Belegen","Foto"],cutMore:"Wische über die noch ganzen Zutaten",melt:"Im Kreis rühren, bis die Würfel aufgelöst sind",brush:["Fein","Breit","Weg"],foods:["Ei","Brokkoli","Tomate","Rind","Kartoffel","Garnele","Krake","Stern"],edit:"Bearbeiten",undo:"Rückgängig",resetSauce:"Nur Reis behalten",pourMore:"Mehr Curry"},tr:{title:"Köriyi kendi tarzında yap",photoLabel:"KÖRİM",ranks:["Köri efsanesi","Köri ustası","Köri çırağı"],burnt:"Köz ustası",watery:"Çorba ustası",hint:["Dört malzemeyi de kaydırarak kes","Tencerede sürükleyerek kavur","Basılı tutup su ekle ve kaynat","Köri eklemek için dokun, sonra karıştır","Pilavı sürükleyerek tabağa koy","Köri dökmek için basılı tut, durmak için bırak","Malzemeyi seç, sürükle ve bırak"],next:["Kavur","Kaynat","Köri ekle","Pilav","Köri dök","Süsle","Fotoğraf"],cutMore:"Kesmediğin malzemelerin üstünde kaydır",melt:"Köriyi eritmek için daireler çiz",brush:["İnce","Kalın","Sil"],foods:["Yumurta","Brokoli","Domates","Et","Patates","Karides","Ahtapot","Yıldız"],edit:"Düzenle",undo:"Geri al",resetSauce:"Sadece pirinç kalsın",pourMore:"Köri ekle"},"zh-CN":{title:"今天的咖喱，食材怎么切？",photoLabel:"今日咖喱",ranks:["传奇咖喱大师","咖喱高手","咖喱学徒"],burnt:"焦香大师",watery:"汤咖喱达人",hint:["滑动切开砧板上的四种食材","在锅里滑动翻炒食材","长按加水，慢慢炖煮","轻点加入咖喱块，滑动搅拌至融化","拖动盛米饭","长按浇咖喱，松手停止","选好配料，轻点或拖到盘子里"],next:["翻炒","炖煮","加咖喱块","盛饭","浇咖喱","摆盘","完成拍照"],cutMore:"滑过还没切开的食材",melt:"在锅里画圈，搅拌至咖喱块融化",brush:["细","粗","削掉"],foods:["溏心蛋","西兰花","番茄","牛肉","土豆","炸虾","章鱼肠","星星胡萝卜"],edit:"继续装饰",undo:"撤销",resetSauce:"只保留米饭",pourMore:"再加咖喱"},"pt-BR":{title:"Curry do seu jeito",photoLabel:"MEU CURRY",ranks:["Lenda do curry","Chef de curry","Aprendiz"],burnt:"Mestre da brasa",watery:"Mestre da sopa",hint:["Deslize para cortar os 4 ingredientes","Arraste para refogar na panela","Segure para pôr água e deixe cozinhar","Toque para pôr o curry e arraste para mexer","Arraste para servir o arroz","Segure para servir o curry e solte para parar","Escolha um ingrediente, arraste e solte"],next:["Refogar","Cozinhar","Curry","Arroz","Servir","Enfeitar","Foto"],cutMore:"Deslize sobre os ingredientes inteiros",melt:"Mexa em círculos para dissolver o curry",brush:["Fino","Largo","Tirar"],foods:["Ovo","Brócolis","Tomate","Carne","Batata","Camarão","Polvo","Estrela"],edit:"Retocar",undo:"Desfazer",resetSauce:"Deixar só o arroz",pourMore:"Mais curry"},ru:{title:"Карри на твой вкус",photoLabel:"МОЁ КАРРИ",ranks:["Легенда карри","Мастер карри","Подмастерье"],burnt:"Мастер углей",watery:"Мастер супа",hint:["Проведи по всем 4 продуктам, чтобы нарезать их","Обжаривай, водя пальцем по кастрюле","Зажми, чтобы налить воду, и дай закипеть","Коснись, чтобы добавить карри, и размешай","Выложи рис движением пальца","Зажми, чтобы налить карри, и отпусти","Выбери начинку и перетащи на тарелку"],next:["Обжарить","Варить","Карри","Рис","Полить","Украсить","Фото"],cutMore:"Проведи по целым продуктам",melt:"Мешай по кругу, чтобы растворить карри",brush:["Узко","Шире","Снять"],foods:["Яйцо","Брокколи","Томат","Мясо","Картофель","Креветка","Осьминог","Звезда"],edit:"Изменить",undo:"Отменить",resetSauce:"Оставить только рис",pourMore:"Ещё карри"}};function fn(i){const[e,t,n,a,r,s,o,c,l,h,p,u,f,_,v,m,d,b]=i.split("|");return{title:e,ranks:[t,n,a],hint:[r,s,o],next:[c,l,h],edit:p,undo:u,guide:f,wipe:_,back:v,shade:m,turn:d,size:b}}const M0={ja:fn("年賀状、ねこだらけ。|伝説のねこ版画師|ねこのはんこ職人|はんこ見習い|ドラッグで猫の顔を彫ろう|色を選んで、ドラッグで塗ろう|ドラッグして、離すとペタン！|インクへ|紙に押す|完成・撮影|手直しする|戻す|下絵|消す|彫り直す|色を変える|回転|大きさ"),en:fn("Cat Stamp Studio|Legendary Printmaker|Cat Stamp Artist|Stamp Apprentice|Drag to carve a face|Pick a color and drag to ink|Drag to aim, release to stamp|Ink it|To paper|Finish|Keep editing|Undo|Guide|Clear|Carve|Re-ink|Rotate|Size"),ko:fn("고양이 연하장|전설의 고양이 판화가|고양이 도장 장인|도장 수습생|드래그해서 고양이 얼굴을 새겨요|색을 고르고 드래그해 칠해요|드래그하다 손을 떼면 꾹!|잉크 칠하기|찍으러 가기|완성 · 촬영|더 꾸미기|되돌리기|밑그림|지우기|새기기|색 바꾸기|회전|크기"),fr:fn("Tampons chats|Maître graveur|Artiste félin|Apprenti|Glisse pour graver un chat|Glisse pour colorer|Glisse puis lâche pour imprimer|Encrer|Imprimer|Photo|Retoucher|Annuler|Guide|Effacer|Graver|Encrer|Pivoter|Taille"),it:fn("Timbri felini|Incisore maestro|Artista felino|Apprendista|Trascina per incidere il muso|Trascina per colorare|Trascina e rilascia per stampare|Colora|Stampa|Foto|Modifica|Annulla|Guida|Pulisci|Incidi|Colora|Ruota|Misura"),es:fn("Sellos de gatos|Artista legendario|Grabador felino|Aprendiz|Arrastra para tallar la cara|Arrastra para pintar|Suelta para estampar|Pintar|Sellar|Foto|Editar|Deshacer|Guía|Borrar|Tallar|Pintar|Girar|Tamaño"),de:fn("Katzenstempel|Stempellegende|Katzenkünstler|Lehrling|Ziehe, um das Gesicht zu schnitzen|Ziehe zum Färben|Zum Stempeln loslassen|Färben|Papier|Foto|Bearbeiten|Zurück|Skizze|Leeren|Gravur|Färben|Drehen|Größe"),tr:fn("Kedi damgası|Efsane usta|Kedi ustası|Çırak|Yüzü oymak için sürükle|Boyamak için sürükle|Damga için bırak|Boya|Bas|Fotoğraf|Düzenle|Geri|Kılavuz|Sil|Oy|Boya|Döndür|Boyut"),"pt-BR":fn("Carimbo de gato|Mestre lendário|Artista felino|Aprendiz|Arraste para esculpir o rosto|Arraste para pintar|Solte para carimbar|Pintar|Papel|Foto|Editar|Voltar|Guia|Limpar|Gravar|Pintar|Girar|Tamanho"),"zh-CN":fn("猫咪贺卡|传说中的版画大师|猫咪印章匠|印章学徒|拖动刻出猫脸|选择颜色，拖动上色|拖动瞄准，松手盖章|上色|盖章|完成拍照|继续修改|撤销|底稿|清除|继续刻|换颜色|旋转|大小"),ru:fn("Котоштамп|Легенда гравюры|Мастер котов|Новичок|Проведи, чтобы вырезать мордочку|Проведи, чтобы раскрасить|Отпусти, чтобы поставить штамп|Краска|Бумага|Фото|Править|Назад|Эскиз|Стереть|Резать|Краска|Поворот|Размер")};function S0(){return{ja:{title:"切るまで内緒。",ranks:["伝説の飾り巻き職人","飾り巻き職人","巻き寿司見習い"]},en:{title:"Secret Sushi Roll",ranks:["Legendary Maki Artist","Maki Chef","Maki Apprentice"]},ko:{title:"자르면 보여요",ranks:["전설의 꽃초밥 장인","꽃초밥 요리사","초밥 견습생"]},fr:{title:"Maki surprise",ranks:["Légende du maki","Artiste du maki","Apprenti du maki"]},it:{title:"Maki a sorpresa",ranks:["Leggenda dei maki","Artista dei maki","Apprendista di sushi"]},de:{title:"Geheime Sushirolle",ranks:["Legendärer Maki-Künstler","Maki-Profi","Maki-Lehrling"]},es:{title:"Maki sorpresa",ranks:["Leyenda del maki","Artista del maki","Aprendiz de sushi"]},tr:{title:"Sürpriz Suşi",ranks:["Efsane maki sanatçısı","Maki ustası","Maki çırağı"]},"zh-CN":{title:"切开才知道！",ranks:["传说中的花式寿司大师","花式寿司师傅","寿司学徒"]},"pt-BR":{title:"Maki surpresa",ranks:["Lenda da arte do maki","Mestre do maki","Aprendiz de sushi"]},ru:{title:"Ролл с секретом",ranks:["Легенда фигурных роллов","Мастер роллов","Ученик сушиста"]}}}const b0={ja:{title:"もこもこラテアート",ranks:["伝説の泡アーティスト","ラテの絵描きさん","泡の見習い"],hint:["コーヒーを長押し。もこもこの泡で耳を作ろう","ピンで泡をドラッグして、耳を伸ばそう","ペンの色を選んで、好きなところに顔を描こう","もこもこラテアート"],next:["耳をのばす","顔を描く","完成・撮影"],again:"手直しする",retouch:["顔を残したままピンで泡を整えよう","描き足す"]},en:{title:"Fluffy Latte Art",ranks:["Legendary Foam Artist","Latte Illustrator","Foam Apprentice"],hint:["Press and hold on the coffee to make ears out of foam.","Drag the foam with the pin to stretch the ears.","Pick a pen color and draw a face wherever you like.","Fluffy Latte Art"],next:["Stretch ears","Draw a face","Take photo"],again:"Touch up",retouch:["Reshape the foam. Your drawing stays.","Add details"]},ko:{title:"몽글몽글 라테아트",ranks:["전설의 거품 예술가","라테 화가","새내기 바리스타"],hint:["커피를 꾹 눌러 폭신한 거품으로 귀를 만들어요","핀으로 거품을 끌어 귀를 길게 늘려요","펜 색을 고르고 원하는 곳에 얼굴을 그려요","몽글몽글 라테아트"],next:["귀 늘리기","얼굴 그리기","완성하고 촬영"],again:"수정하기",retouch:["그림은 그대로 두고 핀으로 거품을 다듬어요","더 그리기"]},fr:{title:"Latte tout en mousse",ranks:["Légende de la mousse","Artiste du latte","Apprenti barista"],hint:["Garde le doigt sur le café pour faire des oreilles en mousse.","Tire la mousse avec le pic pour allonger les oreilles.","Choisis la couleur du stylo et dessine un visage où tu veux.","Latte tout en mousse"],next:["Étirer les oreilles","Dessiner le visage","Prendre la photo"],again:"Retoucher",retouch:["Ajuste la mousse sans effacer le dessin.","Dessiner"]},it:{title:"Latte art soffice",ranks:["Leggenda della schiuma","Artista del latte","Barista in erba"],hint:["Tieni premuto sul caffè per creare orecchie di schiuma.","Trascina la schiuma con lo spillo per allungare le orecchie.","Scegli il colore della penna e disegna il viso dove vuoi.","Latte art soffice"],next:["Allunga le orecchie","Disegna il viso","Scatta foto"],again:"Ritocca",retouch:["Modella la schiuma senza perdere il disegno.","Disegna"]},de:{title:"Fluffige Latte Art",ranks:["Milchschaumlegende","Latte-Künstler","Barista-Lehrling"],hint:["Drück länger auf den Kaffee, um Ohren aus Schaum zu formen.","Zieh den Schaum mit der Nadel zu langen Ohren.","Wähl eine Stiftfarbe und mal ein Gesicht, wo du magst.","Fluffige Latte Art"],next:["Ohren verlängern","Gesicht malen","Foto machen"],again:"Weiterzeichnen",retouch:["Forme den Schaum. Die Zeichnung bleibt.","Malen"]},es:{title:"Arte en espuma",ranks:["Leyenda de la espuma","Artista del café","Aprendiz de barista"],hint:["Mantén pulsado el café para hacer orejas de espuma.","Arrastra la espuma con la aguja para alargar las orejas.","Elige el color del lápiz y dibuja la cara donde quieras.","Arte en espuma"],next:["Estirar orejas","Dibujar la cara","Tomar foto"],again:"Retocar",retouch:["Ajusta la espuma sin borrar el dibujo.","Dibujar"]},tr:{title:"Köpük sanatı",ranks:["Efsanevi köpük ustası","Latte sanatçısı","Barista çırağı"],hint:["Kahveye basılı tutup köpükten kulaklar yap.","İğneyle köpüğü sürükleyip kulakları uzat.","Kalemin rengini seçip istediğin yere bir yüz çiz.","Köpük sanatı"],next:["Kulakları uzat","Yüz çiz","Fotoğraf çek"],again:"Düzenle",retouch:["Köpüğü düzelt. Çizimin kalır.","Çiz"]},"zh-CN":{title:"绵绵拿铁拉花",ranks:["传说中的奶泡艺术家","拿铁画师","奶泡学徒"],hint:["长按咖啡表面，先用蓬松的奶泡堆出耳朵","用拉花针拖动奶泡，把耳朵拉长","选好画笔颜色，想在哪儿画张脸都行","绵绵拿铁拉花"],next:["拉长耳朵","画张脸","完成并拍照"],again:"继续画",retouch:["用拉花针调整奶泡，保留画好的图案","继续画"]},"pt-BR":{title:"Arte na espuma",ranks:["Lenda da espuma","Artista do café","Aprendiz de barista"],hint:["Toque e segure no café para fazer orelhas de espuma.","Arraste a espuma com a agulha para esticar as orelhas.","Escolha a cor da caneta e desenhe a carinha onde quiser.","Arte na espuma"],next:["Esticar orelhas","Desenhar o rosto","Tirar foto"],again:"Retocar",retouch:["Modele a espuma sem apagar o desenho.","Desenhar"]},ru:{title:"Пенный латте-арт",ranks:["Легенда латте-арта","Художник на пенке","Начинающий бариста"],hint:["Нажми на кофе и удерживай, чтобы сделать ушки из пенки.","Потяни пенку иголкой, чтобы вытянуть ушки.","Выбери цвет ручки и нарисуй мордочку, где хочешь.","Пенный латте-арт"],next:["Вытянуть ушки","Нарисовать мордочку","Снять фото"],again:"Дорисовать",retouch:["Исправь пенку, сохранив рисунок.","Рисовать"]}};function y0(){return b0}function E0(){return{ja:{title:"お持ち帰りで。",ranks:["伝説のわたあめ職人","雲を包む職人","縁日の見習い"]},ko:{title:"포장해 주세요!",ranks:["전설의 솜사탕 장인","구름 포장 달인","솜사탕 견습생"]},en:{title:"Cotton Candy to Go",ranks:["Cotton candy legend","Cloud wrapper","Fairground rookie"]},fr:{title:"Barbe à papa à emporter",ranks:["Légende de la barbe à papa","Maître des nuages","Apprenti confiseur"]},it:{title:"Zucchero filato da asporto",ranks:["Leggenda dello zucchero filato","Artista delle nuvole","Apprendista"]},es:{title:"Algodón para llevar",ranks:["Leyenda del algodón","Artista de las nubes","Aprendiz de feria"]},de:{title:"Zuckerwatte zum Mitnehmen",ranks:["Zuckerwatte-Legende","Wolkenkünstler","Jahrmarkt-Lehrling"]},tr:{title:"Pamuk şeker paket olsun",ranks:["Pamuk şeker efsanesi","Bulut ustası","Lunapark çırağı"]},"zh-CN":{title:"棉花糖，打包！",ranks:["传奇棉花糖大师","云朵包装师","夜市小徒弟"]},"pt-BR":{title:"Algodão-doce para levar",ranks:["Lenda do algodão-doce","Artista das nuvens","Aprendiz da feira"]},ru:{title:"Вату с собой!",ranks:["Легенда сладкой ваты","Ловец облаков","Ученик кондитера"]}}}function xt(i,e,t,n){return{title:i,ranks:[e,t,n]}}const A0={ja:xt("パンダ弁当","伝説のキャラ弁職人","おかずの建築家","駆け出しの弁当職人"),en:xt("Panda Bento","Legendary Bento Artist","Lunchbox Architect","Picnic Picasso"),ko:xt("판다 도시락","전설의 도시락 장인","반찬 건축가","점심의 추상화가"),fr:xt("Bento panda","Légende du bento","Architecte du déjeuner","Artiste abstrait"),it:xt("Bento panda","Leggenda del bento","Architetto del pranzo","Artista astratto"),de:xt("Panda-Bento","Bento-Legende","Pausenbrot-Profi","Abstrakte Kunst"),es:xt("Bento panda","Leyenda del bento","Arquitecto del almuerzo","Artista abstracto"),tr:xt("Panda Bento","Efsane bento ustası","Yemek mimarı","Soyut ressam"),"zh-CN":xt("熊猫便当","传说中的便当大师","配菜建筑师","午餐抽象画家"),"pt-BR":xt("Bentô panda","Lenda do bentô","Arquiteto do almoço","Artista abstrato"),ru:xt("Бэнто с пандой","Легенда бэнто","Архитектор обеда","Абстракционист")},T0={ja:xt("もう一匹、入るよね？","伝説のちぎりパン職人","ふわもちパン職人","ぎゅうぎゅう動物園の園長"),en:xt("Room for One More?","Legendary Bun Baker","Pillow-Soft Baker","Keeper of the Bun Zoo"),ko:xt("한 마리 더 들어가겠지?","전설의 모닝빵 장인","폭신폭신 제빵사","빵 동물원 원장"),fr:xt("Encore une petite place ?","Légende de la brioche","Boulanger duveteux","Gardien du zoo"),it:xt("Ce ne sta un altro?","Leggenda del forno","Re dei panini","Custode dello zoo"),de:xt("Eins passt noch, oder?","Brötchenlegende","Meisterbäcker","Zoo-Leitung"),es:xt("¿Cabe uno más?","Leyenda de la panadería","Panadero de nubes","Guardián del zoo"),tr:xt("Bir tane daha sığar mı?","Efsane fırıncı","Pamuk ekmek ustası","Hayvanat bahçesi müdürü"),"zh-CN":xt("还能再挤一只吧？","传说中的面包大师","松软面包师","面包动物园园长"),"pt-BR":xt("Cabe mais um?","Lenda do pãozinho","Padeiro das nuvens","Diretor do zoológico"),ru:xt("Ещё один поместится?","Легенда выпечки","Мастер булочек","Директор зоопарка")},sc={ja:["8切れ、ちゃんとあるよ。","伝説のピザ泥棒","つまみ食いの名人","バレバレのつまみ食い犯","こっそり食べて8切れに。端から端へドラッグ","タップで食べる。ドラッグで寄せる","耳から切る。サラミは長押しで動く","端まで引くと切れるよ","ここに置く？","箱を閉じる","切れ","つまみ食い"],en:["Still Eight Slices!","Legendary Pizza Thief","Smooth Snacker","Caught Red-Handed","Sneak a bite. Keep 8 slices. Drag edge to edge","Tap to eat. Drag to hide the gap","Cut from crust. Hold to move toppings","Slice all the way across","Drop it here?","Close box"," slices","Eaten"],ko:["분명 여덟 조각인데?","전설의 피자 도둑","몰래 먹기 달인","딱 걸린 피자 도둑","몰래 먹고 8조각으로! 끝에서 끝까지 드래그","톡 눌러 먹고 드래그해서 붙여요","테두리에서 자르고 토핑은 꾹 눌러요","반대편 끝까지 그어 보세요","여기 둘까요?","상자 닫기","조각","몰래 먹은 양"],fr:["Encore huit parts !","As du chapardage","Petit malin","Pris la main dans le sac","Grignote en douce. Garde 8 parts. Glisse d’un bord à l’autre","Touche pour manger, glisse pour déplacer","Coupe du bord. Appui long sur le salami","Glisse jusqu’au bord","Poser ici ?","Fermer"," parts","Mangé"],it:["Sempre otto fette!","Ladro leggendario","Furbo","Beccato!","Ruba un morso ma lascia 8 fette. Taglia da bordo a bordo","Tocca per mangiare, trascina per spostare","Taglia dal bordo. Tieni il salame","Arriva fino al bordo","Qui?","Chiudi"," fette","Mangiato"],de:["Immer noch acht!","Legendärer Pizzadieb","Profi","Erwischt!","Nasche, aber lass 8 Stücke übrig. Von Rand zu Rand ziehen","Antippen zum Essen, ziehen zum Schieben","Vom Rand schneiden. Salami halten","Bis zum Rand ziehen","Hier?","Zu"," Stücke","Gegessen"],es:["¡Aún hay ocho!","Ladrón de leyenda","Ladrón experto","¡Te pillaron!","Roba un bocado y deja 8 trozos. Desliza de lado a lado","Toca para comer, arrastra para mover","Corta desde el borde. Mantén el salami","Llega hasta el borde","¿Aquí?","Cerrar"," trozos","Comido"],tr:["Hâlâ sekiz dilim!","Pizza efsanesi","Usta","Yakalandın","Gizlice ye ve 8 dilim bırak. Kenardan kenara sürükle","Yemek için dokun, taşımak için sürükle","Kenardan kes. Salamı basılı tut","Kenara kadar kes","Buraya mı?","Kapat"," dilim","Yenen"],"zh-CN":["明明还有八块！","传说中的披萨大盗","偷吃高手","当场被抓","偷吃后还要剩8块。从一边拖到另一边切开","点击偷吃，拖动拼好","从饼边切，长按挪动配料","拖到另一端","放这里？","盖盒","块","偷吃了"],"pt-BR":["Ainda tem oito!","Lenda da pizza","Mestre do furto","Flagra!","Belisque e deixe 8 fatias. Arraste de borda a borda","Toque para comer, arraste para mover","Corte da borda. Segure o salame","Corte até a borda","Aqui?","Fechar"," fatias","Comeu"],ru:["Всё ещё восемь!","Легенда пиццы","Умелец","Попался!","Поешьте тайком, оставьте 8 кусков. Режьте от края до края","Нажмите, чтобы съесть. Тяните кусок","Режьте с края. Зажмите колбасу","Режьте до края","Сюда?","Закрыть"," шт.","Съедено"]};function w0(){const i={};for(const e of Object.keys(sc)){const[t,n,a,r]=sc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const oc={ja:["無加工です。","伝説の釣果盛り師","港の大物ハンター","小アジの名人","頭や尾を外にドラッグして大物に","親指や背景もドラッグで戻せるよ","撮影","一番あやしい所をタップ！","答え合わせ","親指","灯台","手すり","左手","お見通し！","ここが怪しい"],en:["No Filter.","Legendary Fish Faker","Big Catch Artist","Minnow Angler","Drag the head or tail out to grow it","Drag the thumb or scenery back","Snap","Tap the most suspicious spot!","Reveal","Thumb","Lighthouse","Railing","Left hand","Caught!","Giveaway"],ko:["무보정입니다.","전설의 월척 조작가","월척 사냥꾼","전갱이 낚시꾼","머리나 꼬리를 밖으로 당겨 보세요","엄지나 배경도 끌어서 되돌려 보세요","찰칵","가장 수상한 곳을 톡!","정답 보기","엄지","등대","난간","왼손","딱 걸렸다!","수상한 곳"],fr:["Sans retouche.","Pro du trucage","Belle prise","Petit pêcheur","Étire la tête ou la queue","Redresse le pouce ou le décor","Photo","Touche la zone la plus suspecte","Révéler","Pouce","Phare","Rampe","Main","Trouvé !","Indice"],it:["Senza ritocchi.","Re del ritocco","Preda gigante","Pescatore","Trascina il muso o la coda","Sistema il pollice o lo sfondo","Scatta","Tocca il punto più sospetto","Svela","Pollice","Faro","Barra","Mano","Beccato!","Indizio"],de:["Ohne Filter.","Meister der Tricks","Großer Fang","Angler","Ziehe an Kopf oder Schwanz","Zieh Daumen oder Kulisse zurück","Foto","Tippe auf die auffälligste Stelle","Zeigen","Daumen","Turm","Geländer","Hand","Erwischt!","Indiz"],es:["Sin retoques.","Leyenda del retoque","Gran captura","Pescador","Estira la cabeza o la cola","Arrastra el pulgar o el fondo","Foto","Toca lo más sospechoso","Revelar","Pulgar","Faro","Baranda","Mano","¡Bien!","Pista"],tr:["Filtresiz.","Efsane Düzenleyici","Büyük Balık","Balıkçı","Başı veya kuyruğu çek","Başparmağı veya arka planı düzelt","Çek","En şüpheli yere dokun","Göster","Parmak","Fener","Korkuluk","El","Bildin!","İpucu"],"zh-CN":["真的没修图。","传说中的钓鱼大师","巨物猎手","小鱼钓手","向外拖鱼头或鱼尾，把鱼变大","拖动拇指或背景也可以修复","拍照","点一下最可疑的地方！","看答案","拇指","灯塔","栏杆","左手","答对了！","破绽"],"pt-BR":["Sem filtro.","Lenda da Edição","Grande Pesca","Pescador","Puxe a cabeça ou a cauda","Ajuste o polegar ou o fundo","Foto","Toque no ponto mais suspeito","Revelar","Polegar","Farol","Grade","Mão","Acertou!","Pista"],ru:["Без фильтров.","Легенда ретуши","Крупный улов","Рыболов","Тяни рыбу за голову или хвост","Поправь палец или фон","Снять","Где подвох? Коснись экрана","Ответ","Палец","Маяк","Перила","Рука","Верно!","Улика"]};function C0(){const i={};for(const e of Object.keys(oc)){const[t,n,a,r]=oc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const lc={ja:["月、もうちょい右。","伝説の月撮り師","波待ちの写真家","浜辺の見習い","月をドラッグして、ハートの中へ","海までついてきた！","撮影","ハートに満月","主役は漁船でした","波ごと一枚","海辺の記念写真","海をなぞると、船も動くよ"],en:["Moon, a Little Right!","Legendary Moon Catcher","Tide Photographer","Beach Rookie","Drag the moon into the heart","Here comes the sea!","Snap","A moon full of love","Photobombed by a boat!","Caught a wave","A night by the sea","Swipe the sea to move the boat"],ko:["달아, 조금만 오른쪽으로!","전설의 달빛 사진사","파도 사진가","바닷가 초보","달을 드래그해 하트 안에 넣어 봐요","바다까지 따라오네!","촬영","하트 속 보름달","주인공은 어선이었다","파도까지 한 컷","바닷가 기념사진","바다를 쓸면 배도 움직여요"],fr:["Lune, un peu à droite !","Légende lunaire","Photographe des marées","Débutant","Glisse la lune dans le cœur","La mer suit !","Photo","Pleine lune au cœur","La vedette, un bateau !","Sur la vague","Nuit en mer","Fais glisser la mer pour bouger le bateau"],it:["Luna, più a destra!","Leggenda lunare","Fotografo di mare","Principiante","Trascina la luna nel cuore","Arriva il mare!","Foto","Luna nel cuore","Una barca in foto!","Sulla cresta","Notte al mare","Scorri sul mare per muovere la barca"],de:["Mond, weiter rechts!","Mondlegende","Wellenfotograf","Strandneuling","Zieh den Mond ins Herz","Das Meer kommt!","Foto","Mond im Herzen","Das Boot im Bild!","Auf der Welle","Nacht am Meer","Wisch übers Meer, um das Boot zu bewegen"],es:["Luna, ¡a la derecha!","Leyenda lunar","Fotógrafo de mareas","Novato","Arrastra la luna al corazón","¡Viene el mar!","Foto","Luna en el corazón","¡Se coló un barco!","Sobre la ola","Noche en el mar","Desliza el mar para mover el barco"],tr:["Ay, biraz sağa!","Ay efsanesi","Dalga fotoğrafçısı","Acemi","Ayı kalbe sürükle","Deniz de geliyor!","Fotoğraf","Kalpteki ay","Tekne de karede!","Dalga anı","Deniz kıyısı","Tekne için denizi kaydır"],"zh-CN":["月亮，再往右一点！","传说中的拍月大师","追浪摄影师","海边学徒","拖动月亮，放进爱心里","海水也跟来了！","拍照","爱心里的满月","渔船抢镜！","抓拍浪花","海滨留念","划动海面，船也会跟着动"],"pt-BR":["Lua, mais à direita!","Lenda lunar","Fotógrafo de marés","Novato","Arraste a lua para o coração","Lá vem o mar!","Foto","Lua no coração","Um barco roubou a cena!","Na onda","Noite à beira-mar","Deslize no mar para mover o barco"],ru:["Луна, чуть правее!","Легенда Луны","Фотограф приливов","Новичок","Перетащите луну в сердце","А вот и волна!","Снять","Луна в сердце","Лодка попала в кадр!","На гребне","Ночь у моря","Проведи по морю, чтобы сдвинуть лодку"]};function R0(){const i={};for(const e of Object.keys(lc)){const[t,n,a,r]=lc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const au={ja:{title:"マシュマロ、うまくやける？",ranks:["伝説のマシュマロ焼き師","こんがり職人","焚き火の見習い"],finish:"焼き上がり",turn:"串を回す",hint:"ドラッグで移動",shake:"左右にサッと振って火を消そう",extinguished:"消えた！",split:"割って中を見てみよう"},en:{title:"Can You Toast It Golden All Over?",ranks:["Legendary Marshmallow Roaster","Golden Toast Artisan","Campfire Apprentice"],finish:"Done toasting",turn:"Turn skewer",hint:"Drag to move the skewer.",shake:"Shake side to side to put it out!",extinguished:"Flame’s out!",split:"Let’s see the middle."},fr:{title:"Une guimauve dorée de tous les côtés ?",ranks:["Légende de la guimauve grillée","Artisan du doré","Apprenti du feu de camp"],finish:"C’est grillé",turn:"Tourner",hint:"Glisse pour déplacer la brochette.",shake:"Secoue de gauche à droite !",extinguished:"Flamme éteinte !",split:"Voyons l’intérieur."},it:{title:"Un marshmallow dorato da ogni lato?",ranks:["Maestro dei marshmallow","Artigiano della doratura","Apprendista del falò"],finish:"È pronto",turn:"Gira",hint:"Trascina per muovere lo spiedo.",shake:"Scuoti da un lato all’altro!",extinguished:"Fiamma spenta!",split:"Vediamo com’è dentro."},de:{title:"Wird dein Marshmallow rundum goldbraun?",ranks:["Marshmallow-Meister","Goldbraun-Profi","Lagerfeuer-Lehrling"],finish:"Fertig geröstet",turn:"Spieß drehen",hint:"Ziehe, um den Spieß zu bewegen.",shake:"Zum Löschen hin und her schütteln!",extinguished:"Flamme aus!",split:"Schauen wir hinein."},es:{title:"¿Puedes dorar una nube por todos lados?",ranks:["Leyenda de las nubes tostadas","Maestro del dorado","Aprendiz de fogata"],finish:"Ya está tostada",turn:"Girar",hint:"Arrastra para mover el pincho.",shake:"¡Sacude de lado a lado para apagarla!",extinguished:"¡Se apagó!",split:"Veamos el interior."},tr:{title:"Marshmallow’un her yanı kızaracak mı?",ranks:["Efsane Marshmallow Ustası","Altın Kızartma Ustası","Kamp Ateşi Çırağı"],finish:"Kızartmayı bitir",turn:"Şişi çevir",hint:"Şişi sürükleyerek hareket ettir.",shake:"Söndürmek için sağa sola salla!",extinguished:"Alev söndü!",split:"İçine bakalım."},"zh-CN":{title:"棉花糖能烤得四面金黄吗？",ranks:["传奇棉花糖烤手","金黄烤制师","篝火学徒"],finish:"烤好了",turn:"转动竹签",hint:"拖动竹签调整位置",shake:"左右快速晃动，把火甩灭！",extinguished:"火灭了！",split:"掰开看看里面"},ko:{title:"마시멜로를 골고루 노릇하게 구울 수 있을까?",ranks:["전설의 마시멜로 장인","노릇노릇 굽기 달인","모닥불 수습생"],finish:"다 구웠어요",turn:"꼬치 돌리기",hint:"드래그해서 꼬치를 옮겨요.",shake:"좌우로 재빨리 흔들어 불을 꺼요!",extinguished:"불이 꺼졌어요!",split:"반으로 갈라 속을 봐요."},"pt-BR":{title:"Dá para dourar todo o marshmallow?",ranks:["Lenda do Marshmallow","Mestre do Dourado","Aprendiz de Fogueira"],finish:"Está pronto",turn:"Girar espeto",hint:"Arraste para mover o espeto.",shake:"Sacuda de um lado para o outro!",extinguished:"Apagou!",split:"Vamos ver por dentro."},ru:{title:"Сможешь подрумянить маршмеллоу со всех сторон?",ranks:["Легендарный мастер маршмеллоу","Мастер золотистой корочки","Ученик у костра"],finish:"Готово",turn:"Повернуть",hint:"Перетаскивайте шпажку пальцем.",shake:"Быстро качните шпажку из стороны в сторону!",extinguished:"Огонь погас!",split:"Посмотрим, что внутри."}},P0={ja:{title:"お好み焼き、でかくしすぎた。",ranks:["伝説の大返し職人","鉄板の名人","屋台の見習い"],hints:["おたまを外に滑らせて、生地を好きな形に","両側のヘラを片方ずつ、生地の下に差し込もう","軽く持ち上げて、奥にシュッと払う","着地は……？","ソースの刷毛で好きなところを塗ろう","指でマヨを描いて仕上げよう"],buttons:["ヘラを差す","持ち上げる","差し直す","マヨをかける","いただきます"],shapes:["丸ごと一枚","二つ折り","まっぷたつ"]},en:{title:"I Made It Too Big to Flip",ranks:["Legendary Griddle Flipper","Griddle Ace","Food Stall Rookie"],hints:["Sweep the ladle outward to shape your pancake.","Slide each spatula under the pancake, one at a time.","Lift gently, then flick toward the far edge.","Will it land?","Brush the pancake with brown sauce.","Draw your own mayonnaise pattern."],buttons:["Get the spatulas","Lift it","Adjust spatulas","Add mayo","Serve it"],shapes:["One piece","Folded over","Split in two"]},fr:{title:"Trop grande pour la retourner ?",ranks:["Légende de la spatule","As de la plaque","Apprenti du stand"],hints:["Étale la pâte vers les bords avec la louche.","Glisse les spatules sous la galette, une à une.","Soulève puis donne un coup vers le fond.","Va-t-elle bien retomber ?","Badigeonne la galette de sauce.","Dessine avec la mayonnaise."],buttons:["Prendre les spatules","Soulever","Replacer","Ajouter la mayo","Servir"],shapes:["D’un seul morceau","Pliée en deux","En deux morceaux"]},it:{title:"Troppo grande da girare?",ranks:["Leggenda della piastra","Asso della spatola","Apprendista al chiosco"],hints:["Stendi la pastella verso i bordi con il mestolo.","Infila le spatole sotto la frittella, una alla volta.","Solleva, poi dai un colpo verso il fondo.","Come atterrerà?","Spennella la salsa sulla frittella.","Disegna con la maionese."],buttons:["Prendi le spatole","Solleva","Ripiazza","Aggiungi maionese","Servi"],shapes:["Tutta intera","Piegata in due","In due pezzi"]},de:{title:"Zu groß zum Wenden?",ranks:["Legende am Teppan","Wendeprofi","Imbisslehrling"],hints:["Streiche den Teig mit der Kelle nach außen.","Schiebe beide Wender einzeln unter den Fladen.","Hebe ihn an und schnippe ihn nach hinten.","Wie landet er wohl?","Bestreiche den Fladen mit Sauce.","Male mit Mayonnaise."],buttons:["Wender nehmen","Anheben","Neu ansetzen","Mayo dazu","Servieren"],shapes:["Am Stück","Zusammengeklappt","Zweigeteilt"]},es:{title:"¿Demasiado grande para voltearla?",ranks:["Leyenda de la plancha","As de la espátula","Aprendiz del puesto"],hints:["Extiende la masa hacia fuera con el cucharón.","Mete las dos espátulas debajo, una a una.","Levanta y desliza rápido hacia el fondo.","¿Cómo caerá?","Pinta la tortita con salsa.","Dibuja con la mayonesa."],buttons:["Tomar espátulas","Levantar","Recolocar","Añadir mayonesa","Servir"],shapes:["De una pieza","Doblada","Partida en dos"]},tr:{title:"Çevirmek için fazla mı büyük?",ranks:["Efsane Izgara Ustası","Spatula Ustası","Tezgâh Çırağı"],hints:["Hamuru kepçeyle dışa doğru yay.","Spatulaları birer birer altına kaydır.","Hafifçe kaldırıp ileri doğru savur.","Nasıl düşecek?","Üzerine sos sür.","Mayonezle desen çiz."],buttons:["Spatulaları al","Kaldır","Yeniden yerleştir","Mayonez ekle","Servis et"],shapes:["Tek parça","Katlandı","İkiye ayrıldı"]},"zh-CN":{title:"大阪烧，摊得太大了。",ranks:["传说中的翻饼大师","铁板高手","小摊学徒"],hints:["用勺子向外推，摊出喜欢的形状","把两把铲子从两侧分别插进饼底","轻轻抬起，再向前快速一甩","能稳稳落下吗？","用刷子在饼上涂酱汁","用蛋黄酱画出喜欢的花纹"],buttons:["拿起铲子","抬起来","调整铲子","挤蛋黄酱","上菜"],shapes:["完整一张","对折了","裂成两半"]},ko:{title:"오코노미야키를 너무 크게 부쳤다",ranks:["전설의 뒤집기 장인","철판의 달인","포장마차 견습생"],hints:["국자로 반죽을 바깥쪽으로 펴 보세요.","뒤집개를 하나씩 양옆에서 밀어 넣으세요.","살짝 들어 올렸다가 앞으로 휙 밀어 보세요.","잘 착지할까요?","솔로 소스를 발라 보세요.","마요네즈로 그림을 그려 보세요."],buttons:["뒤집개 잡기","들어 올리기","다시 끼우기","마요네즈 뿌리기","완성"],shapes:["통째로 한 장","반으로 접힘","두 동강"]},"pt-BR":{title:"Grande demais para virar?",ranks:["Lenda da Chapa","Mestre da Espátula","Aprendiz da Barraca"],hints:["Espalhe a massa para fora com a concha.","Encaixe uma espátula de cada lado, uma por vez.","Levante e dê um toque rápido para a frente.","Como vai cair?","Pincele o molho na panqueca.","Desenhe com maionese."],buttons:["Pegar espátulas","Levantar","Reposicionar","Colocar maionese","Servir"],shapes:["Inteira","Dobrada","Em dois pedaços"]},ru:{title:"Слишком большой, чтобы перевернуть?",ranks:["Легенда гриля","Мастер лопатки","Ученик повара"],hints:["Распредели тесто половником от центра к краям.","Подведи лопатки под блин по очереди.","Приподними и резко толкни к дальнему краю.","Как он приземлится?","Смажь блин соусом.","Нарисуй узор майонезом."],buttons:["Взять лопатки","Приподнять","Поправить","Добавить майонез","Подать"],shapes:["Целый","Сложился пополам","В двух частях"]}},L0={ja:{title:"テーブルクロス、抜けるよね？",ranks:["伝説のクロス引き師","食卓の手品師","見習いウェイター"],arrange:"棚から食器を並べよう。お皿の上にも重ねられるよ",arm:"布を引く",pull:"手前の布をつかんで、サッと引いて離そう",watch:"グラスが止まるまで……",saved:"残った食器"},en:{title:"Can You Pull the Tablecloth?",ranks:["Legendary Tablecloth Magician","Tableside Illusionist","Apprentice Waiter"],arrange:"Set the table from the shelf. Try stacking the dishes.",arm:"Pull the cloth",pull:"Grab the front hem, swipe out and release.",watch:"Wait for the last glass…",saved:"Still standing"},fr:{title:"Tu retires la nappe ?",ranks:["Légende du tour de nappe","Magicien de la table","Apprenti serveur"],arrange:"Prends la vaisselle sur l’étagère. Tu peux l’empiler.",arm:"Tirer la nappe",pull:"Saisis le bord, tire vers toi et lâche.",watch:"Le dernier verre oscille…",saved:"Encore debout"},it:{title:"Riesci a sfilare la tovaglia?",ranks:["Leggenda della tovaglia","Prestigiatore a tavola","Cameriere apprendista"],arrange:"Apparecchia dallo scaffale. Puoi impilare le stoviglie.",arm:"Sfila la tovaglia",pull:"Afferra il bordo, tira verso di te e lascia.",watch:"Occhio all’ultimo bicchiere…",saved:"Ancora in piedi"},de:{title:"Kriegst du die Tischdecke raus?",ranks:["Legende des Tischdeckentricks","Tischzauberer","Kellnerlehrling"],arrange:"Deck den Tisch vom Regal aus. Du kannst Geschirr stapeln.",arm:"Tuch ziehen",pull:"Greif den vorderen Saum, zieh und lass los.",watch:"Das letzte Glas wackelt noch…",saved:"Stehen geblieben"},es:{title:"¿Puedes sacar el mantel?",ranks:["Leyenda del mantel","Ilusionista de mesa","Aprendiz de camarero"],arrange:"Pon la mesa desde el estante. Puedes apilar la vajilla.",arm:"Tirar del mantel",pull:"Agarra el borde, tira hacia ti y suelta.",watch:"Esa última copa…",saved:"Siguen en pie"},tr:{title:"Masa örtüsünü çekebilir misin?",ranks:["Efsane Örtü Sihirbazı","Masa Sihirbazı","Çırak Garson"],arrange:"Raftan eşya alıp masayı kur. Tabakları üst üste koyabilirsin.",arm:"Örtüyü çek",pull:"Ön kenarı tut, kendine doğru çek ve bırak.",watch:"Son bardak hâlâ sallanıyor…",saved:"Ayakta kalan"},"zh-CN":{title:"能把桌布抽出来吗？",ranks:["传说中的抽桌布大师","餐桌魔术师","见习服务员"],arrange:"从架子上取餐具摆桌，也可以叠在盘子上。",arm:"抽桌布",pull:"抓住前面的布边，向外一抽再松手。",watch:"最后一个杯子还在晃……",saved:"站稳的餐具"},ko:{title:"식탁보, 뺄 수 있지?",ranks:["전설의 식탁보 마술사","식탁의 마술사","견습 웨이터"],arrange:"선반의 식기를 놓아 보세요. 접시 위에 쌓을 수도 있어요.",arm:"식탁보 당기기",pull:"앞쪽 끝을 잡고 몸 쪽으로 휙 당겨 놓으세요.",watch:"마지막 잔이 멈출 때까지…",saved:"남은 식기"},"pt-BR":{title:"Consegue puxar a toalha?",ranks:["Lenda do Truque da Toalha","Ilusionista da Mesa","Aprendiz de Garçom"],arrange:"Ponha a mesa com a louça da prateleira. Dá para empilhar.",arm:"Puxar a toalha",pull:"Segure a borda, puxe para você e solte.",watch:"O último copo ainda balança…",saved:"Ainda de pé"},ru:{title:"Сможешь выдернуть скатерть?",ranks:["Легенда трюка со скатертью","Застольный фокусник","Официант-ученик"],arrange:"Накрой стол посудой с полки. Её можно ставить друг на друга.",arm:"Потянуть скатерть",pull:"Схвати ближний край, потяни к себе и отпусти.",watch:"Последний бокал ещё качается…",saved:"Осталось стоять"}},D0={ja:{title:"そのぬいぐるみ、タグで取れる？",ranks:["伝説のタグ取り師","ぬいぐるみ救出職人","クレーン見習い"],aim:"ドラッグで爪を金色の輪に合わせ、離して下ろす",carry:"アームが落とし口へ戻っています",missed:"空振り！ 次はどの爪を通す？",slipped:"すべった！ 動いたぬいぐるみをもう一度",won:"景品ゲット！",hooked:"タグに爪が通った",gripped:"ボディをつかんだ",finish:"ここで終了",empty:"空振り"},en:{title:"Can You Hook the Plush Tag?",ranks:["Legendary Loop Catcher","Plush Wrangler","Claw Apprentice"],aim:"Drag a claw tip over a gold loop. Release to lower.",carry:"The claw is returning to the chute.",missed:"Missed! Which tip will you line up next?",slipped:"It slipped! Try its new position.",won:"Prize won!",hooked:"Hooked the tag",gripped:"Body grip",finish:"Finish here",empty:"Empty claw"},fr:{title:"Peux-tu attraper la boucle ?",ranks:["Légende du grappin","As des peluches","Apprenti du grappin"],aim:"Glisse une griffe sur un anneau doré, puis relâche.",carry:"La pince revient vers la trappe.",missed:"Raté ! Essaie avec une autre griffe.",slipped:"Elle a glissé ! Retente ta chance.",won:"Peluche gagnée !",hooked:"Boucle accrochée",gripped:"Corps saisi",finish:"Terminer ici",empty:"Pince vide"},it:{title:"Riesci ad agganciare il peluche?",ranks:["Leggenda del gancio","Asso dei peluche","Apprendista della gru"],aim:"Porta un artiglio su un anello dorato e rilascia.",carry:"La pinza sta tornando allo scivolo.",missed:"Mancato! Prova con un altro artiglio.",slipped:"È scivolato! Riprova nella nuova posizione.",won:"Premio vinto!",hooked:"Anello agganciato",gripped:"Presa sul corpo",finish:"Termina qui",empty:"Pinza vuota"},de:{title:"Angelst du das Plüschtier an der Schlaufe?",ranks:["Legende am Greifer","Plüschtier-Profi","Greiferlehrling"],aim:"Zieh eine Greiferspitze über eine goldene Schlaufe. Loslassen!",carry:"Der Greifer fährt zurück zum Ausgabeschacht.",missed:"Daneben! Versuch eine andere Spitze.",slipped:"Abgerutscht! Versuch es an der neuen Stelle.",won:"Preis gewonnen!",hooked:"Schlaufe erwischt",gripped:"Am Körper gepackt",finish:"Beenden",empty:"Leerer Greifer"},es:{title:"¿Puedes enganchar el peluche?",ranks:["Leyenda del gancho","As de los peluches","Aprendiz de grúa"],aim:"Arrastra una punta sobre un aro dorado y suelta.",carry:"La garra vuelve a la salida.",missed:"¡Fallaste! Prueba con otra punta.",slipped:"¡Se resbaló! Prueba donde ha caído.",won:"¡Premio conseguido!",hooked:"Aro enganchado",gripped:"Agarre del cuerpo",finish:"Terminar aquí",empty:"Garra vacía"},tr:{title:"Peluşu halkasından yakalar mısın?",ranks:["Efsane Halka Avcısı","Peluş Ustası","Pençe Çırağı"],aim:"Bir pençe ucunu altın halkanın üstüne sürükleyip bırak.",carry:"Pençe çıkışa dönüyor.",missed:"Iskaladın! Başka bir uçla dene.",slipped:"Kaydı! Yeni konumunda tekrar dene.",won:"Ödülü kazandın!",hooked:"Halka yakalandı",gripped:"Gövdeden tutuldu",finish:"Burada bitir",empty:"Boş pençe"},"zh-CN":{title:"能勾住玩偶的吊环吗？",ranks:["传说中的勾环大师","抓娃娃高手","抓娃娃学徒"],aim:"拖动爪尖对准金色吊环，松手下爪。",carry:"机械爪正在返回出口。",missed:"抓空了！换个爪尖试试？",slipped:"滑掉了！换个角度再来。",won:"抓到玩偶啦！",hooked:"勾住吊环",gripped:"抓住身体",finish:"结束挑战",empty:"抓空了"},ko:{title:"인형을 고리로 뽑을 수 있을까?",ranks:["전설의 고리 낚시꾼","인형뽑기 달인","집게 견습생"],aim:"집게 끝을 금색 고리에 맞추고 손을 떼세요.",carry:"집게가 배출구로 돌아가고 있어요.",missed:"빗나갔어! 다른 집게 끝을 노려볼까요?",slipped:"미끄러졌어! 옮겨 간 자리에서 다시 도전해요.",won:"인형 획득!",hooked:"고리를 걸었어요",gripped:"몸통을 잡았어요",finish:"여기서 마치기",empty:"빈 집게"},"pt-BR":{title:"Pega o bichinho pela alça?",ranks:["Lenda da Garra","Mestre dos Bichinhos","Aprendiz da Garra"],aim:"Arraste uma ponta até a argola dourada e solte.",carry:"A garra está voltando para a saída.",missed:"Errou! Tente outra ponta.",slipped:"Escapou! Tente na nova posição.",won:"Prêmio conquistado!",hooked:"Alça fisgada",gripped:"Pegou pelo corpo",finish:"Terminar aqui",empty:"Garra vazia"},ru:{title:"Подцепишь игрушку за петельку?",ranks:["Легенда ловли за петлю","Мастер мягких игрушек","Ученик крановщика"],aim:"Наведи зубец на золотую петлю и отпусти.",carry:"Клешня возвращается к лотку.",missed:"Мимо! Попробуй другим зубцом.",slipped:"Выскользнула! Попробуй ещё раз.",won:"Приз твой!",hooked:"Зацеп за петлю",gripped:"Захват за туловище",finish:"Закончить",empty:"Пустая клешня"}},pn=(i,e,t,n,a,r,s)=>({title:i,ranks:e,hint:t,shallow:n,deep:a,finish:r,longest:s}),I0={ja:pn("りんごの皮、どこまでつながる？",["伝説のりんご皮むき師","ひと巻きの達人","果物屋の見習い"],"横になぞってりんごを回す。指を上下すると刃の深さが変わるよ","刃が浮いてる。指を少し手前に","深く入った！　少し奥に戻そう","皮を並べる","最長"),en:pn("How Long Can You Peel an Apple?",["Legendary Apple Peeler","Ribbon Artist","Fruit Stand Rookie"],"Swipe sideways to turn the apple. Move up or down to set the blade depth.","The blade is skimming. Pull down a little.","Cutting deep! Ease the blade back up.","Lay out the peel","Longest"),fr:pn("Quelle longueur de pelure ?",["Légende de la pelure","Artiste du ruban","Apprenti fruitier"],"Glisse de côté pour tourner. Monte ou descends pour régler la lame.","La lame effleure la peau. Descends un peu.","Trop profond ! Remonte un peu.","Étaler la pelure","Record"),it:pn("Quanto è lunga la tua buccia?",["Leggenda delle mele","Artista del nastro","Apprendista fruttivendolo"],"Scorri di lato per girare. Muovi il dito in verticale per regolare la lama.","La lama sfiora la buccia. Scendi un po’.","Troppo a fondo! Risali un po’.","Stendi la buccia","Più lunga"),de:pn("Wie lang wird deine Apfelschale?",["Apfelschällegende","Schalenkünstler","Obststandlehrling"],"Wische seitlich zum Drehen. Hoch und runter ändert die Schnitttiefe.","Die Klinge streift die Schale. Zieh etwas nach unten.","Zu tief! Geh etwas nach oben.","Schale auslegen","Längste"),es:pn("¿Cuánto mide tu tira de manzana?",["Leyenda de la manzana","Artista de la espiral","Aprendiz de frutero"],"Desliza de lado para girar. Sube o baja el dedo para ajustar la cuchilla.","La hoja roza la piel. Baja un poco.","¡Muy profundo! Sube un poco.","Extender la piel","Más larga"),tr:pn("Elma kabuğun ne kadar uzun?",["Efsane Elma Soyucu","Şerit Ustası","Manav Çırağı"],"Elmayı çevirmek için yana kaydır. Bıçak derinliği için yukarı ya da aşağı kaydır.","Bıçak yüzeyde. Biraz aşağı çek.","Çok derin! Biraz yukarı çek.","Kabuğu ser","En uzun"),"zh-CN":pn("苹果皮能削多长？",["传说中的削皮大师","果皮艺术家","水果摊学徒"],"左右滑动转苹果，上下滑动调刀深。","刀刃擦过果皮，往下滑一点。","削深了！往上退一点。","摊开果皮","最长"),ko:pn("사과 껍질, 얼마나 길게 깎을까?",["전설의 사과 깎기 장인","껍질 리본 장인","과일 가게 견습생"],"옆으로 밀어 사과를 돌리고 위아래로 칼 깊이를 조절해요.","칼이 떠 있어요. 조금 아래로.","너무 깊어요! 조금 위로.","껍질 펼치기","최장"),"pt-BR":pn("Até onde vai a casca da maçã?",["Lenda da Maçã","Artista da Espiral","Aprendiz de Feira"],"Deslize de lado para girar. Suba ou desça o dedo para ajustar a lâmina.","A lâmina só roçou. Desça um pouco.","Fundo demais! Suba um pouco.","Estender a casca","Mais longa"),ru:pn("Какой длины получится кожура?",["Легенда яблочной кожуры","Мастер спирали","Ученик лавочника"],"Веди вбок, чтобы крутить яблоко. Вверх и вниз — глубина лезвия.","Лезвие скользит сверху. Потяни вниз.","Слишком глубоко! Подними лезвие.","Разложить кожуру","Длина")},mn=(i,e,t,n,a,r,s)=>({title:i,ranks:e,hint:t,wet:n,broken:a,finish:r,caught:s}),U0={ja:mn("金魚すくい、何匹いける？",["伝説の金魚すくい師","縁日の金魚名人","屋台の見習い"],"水を押してポイを沈め、金魚の下で指を離そう","紙がふやけてきた。そっと離そう","ポイが破れた！　お椀に何匹いるかな","お椀を見る","すくった金魚"),en:mn("How Many Goldfish Can You Scoop?",["Legendary Goldfish Scooper","Festival Net Ace","Festival Stall Rookie"],"Press to dip the paper net. Slide under a fish and let go to lift.","The paper is soaking through. Lift gently.","The paper tore! Check your bowl.","See my bowl","Goldfish caught"),fr:mn("Combien de poissons peux-tu attraper ?",["Légende du filet","As de la kermesse","Apprenti du stand"],"Appuie pour plonger le filet. Glisse sous un poisson et relâche.","Le papier se détrempe. Soulève doucement.","Le papier a craqué ! Regarde le bol.","Voir le bol","Poissons pris"),it:mn("Quanti pesci rossi riesci a prendere?",["Leggenda del retino","Asso della sagra","Apprendista dello stand"],"Premi per immergere il retino. Scorri sotto un pesce e rilascia.","La carta è fradicia. Solleva piano.","La carta si è rotta! Guarda nella ciotola.","Guarda la ciotola","Pesci presi"),de:mn("Wie viele Goldfische fängst du?",["Goldfischlegende","Jahrmarktsprofi","Standneuling"],"Drücke, um das Papiernetz einzutauchen. Unter einen Fisch schieben und loslassen.","Das Papier weicht durch. Hebe vorsichtig an.","Das Papier ist gerissen! Schau in die Schale.","Schale ansehen","Gefangene Fische"),es:mn("¿Cuántos peces puedes pescar?",["Leyenda de los peces","As de la feria","Aprendiz de puesto"],"Presiona para hundir la red. Deslízala bajo un pez y suelta.","El papel se está empapando. Levanta con cuidado.","¡Se rompió el papel! Mira el cuenco.","Ver mi cuenco","Peces atrapados"),tr:mn("Kaç Japon balığı yakalarsın?",["Efsane Balık Ustası","Panayır Ustası","Tezgâh Çırağı"],"Ağı batırmak için bas. Balığın altına kaydır ve kaldırmak için bırak.","Kâğıt su çekiyor. Yavaşça kaldır.","Kâğıt yırtıldı! Kâseye bak.","Kâseye bak","Yakalanan balık"),"zh-CN":mn("捞金鱼，能捞几条？",["传说中的捞鱼大师","庙会捞鱼高手","摊位学徒"],"按住让纸网下沉，滑到鱼身下再松手。","纸网湿透了，轻轻提起来。","纸网破了！看看碗里有几条。","看鱼碗","捞到的金鱼"),ko:mn("금붕어 몇 마리나 뜰 수 있을까?",["전설의 금붕어 장인","축제의 뜰채 달인","노점 견습생"],"눌러서 종이 뜰채를 담그고 물고기 밑에서 손을 떼세요.","종이가 젖었어요. 살짝 들어 올려요.","종이가 찢어졌어요! 그릇을 보세요.","그릇 보기","잡은 금붕어"),"pt-BR":mn("Quantos peixinhos você consegue pegar?",["Lenda dos Peixinhos","Ás da Festa","Aprendiz da Barraca"],"Pressione para mergulhar a rede. Deslize sob um peixe e solte.","O papel está encharcando. Levante devagar.","O papel rasgou! Confira a tigela.","Ver minha tigela","Peixes pegos"),ru:mn("Сколько золотых рыбок поймаешь?",["Легенда золотых рыбок","Мастер сачка","Новичок ярмарки"],"Нажми, чтобы опустить сачок. Подведи под рыбку и отпусти.","Бумага размокает. Поднимай осторожно.","Бумага порвалась! Загляни в миску.","Посмотреть улов","Поймано рыбок")};function gn(i,e,t,n,a){return{title:i,ranks:e,hints:t,buttons:n,finishes:a}}const N0={ja:gn("いちごに、チョコを落としてく。",["伝説のいちご職人","いちごのショコラティエ","見習いショコラティエ"],["いちごをチョコにくぐらせて、くるっとひと回し","手前の色を選んで、いちごに線やナッツをのせよう"],["お皿にのせる","できあがり"],["白チョコ","ルビーチョコ","ピスタチオ"]),en:gn("A Strawberry in a Chocolate Bath",["Legendary Berry Dipper","Berry Chocolatier","Apprentice Dipper"],["Dip the berry in the bowl and swirl it through the chocolate.","Pick a topping along the front, then draw on the berry."],["Plate it","Serve"],["White chocolate","Ruby chocolate","Pistachio"]),fr:gn("Une fraise au chocolat",["Légende de la fraise","Chocolatier des fraises","Apprenti chocolatier"],["Trempe la fraise et fais-la tourner dans le chocolat.","Choisis un nappage devant toi et décore la fraise."],["Dresser","Servir"],["Chocolat blanc","Chocolat rubis","Pistache"]),it:gn("Una fragola nel cioccolato",["Leggenda delle fragole","Cioccolatiere delle fragole","Apprendista cioccolatiere"],["Immergi la fragola e falla girare nel cioccolato.","Scegli un ingrediente in basso e decora la fragola."],["Impiatta","Servi"],["Cioccolato bianco","Cioccolato ruby","Pistacchio"]),de:gn("Erdbeere im Schokobad",["Legendäre Erdbeerkunst","Erdbeer-Chocolatier","Pralinenlehrling"],["Tauche die Erdbeere ein und ziehe Kreise in der Schokolade.","Wähle vorne eine Zutat und verziere die Erdbeere."],["Anrichten","Servieren"],["Weiße Schokolade","Rubinschokolade","Pistazie"]),es:gn("Una fresa bañada en chocolate",["Leyenda de las fresas","Chocolatero de fresas","Aprendiz de chocolatero"],["Sumerge la fresa y gírala dentro del chocolate.","Elige un adorno de la fila inferior y decora la fresa."],["Emplatar","Servir"],["Chocolate blanco","Chocolate rubí","Pistacho"]),tr:gn("Çikolataya Batırılmış Çilek",["Efsane Çilek Ustası","Çilek Çikolatacısı","Çikolatacı Çırağı"],["Çileği kaseye batırıp çikolatada döndür.","Önden bir süs seçip çileğin üzerine çiz."],["Tabağa al","Servis et"],["Beyaz çikolata","Yakut çikolata","Antep fıstığı"]),"zh-CN":gn("给草莓淋上巧克力",["传奇草莓巧匠","草莓巧克力师","巧克力学徒"],["把草莓浸进巧克力里，轻轻打个圈。","选下方的配料，在草莓上画出花纹。"],["装盘","完成"],["白巧克力","红宝石巧克力","开心果"]),ko:gn("딸기에 초콜릿을 입혀요",["전설의 딸기 장인","딸기 쇼콜라티에","견습 쇼콜라티에"],["딸기를 초콜릿에 담그고 빙글 돌려 보세요.","아래에서 토핑을 골라 딸기를 꾸며 보세요."],["접시에 담기","완성"],["화이트초콜릿","루비초콜릿","피스타치오"]),"pt-BR":gn("Um morango no banho de chocolate",["Lenda dos morangos","Chocolatier de morangos","Aprendiz de chocolatier"],["Mergulhe o morango e gire no chocolate.","Escolha uma cobertura na frente e decore o morango."],["Empratar","Servir"],["Chocolate branco","Chocolate rubi","Pistache"]),ru:gn("Клубника в шоколадной ванне",["Легендарный мастер клубники","Клубничный шоколатье","Ученик шоколатье"],["Окуни ягоду и покружи её в шоколаде.","Выбери посыпку в нижнем ряду и укрась ягоду."],["На тарелку","Подать"],["Белый шоколад","Рубиновый шоколад","Фисташки"])};function _n(i,e,t,n,a){return{title:i,ranks:e,hints:t,buttons:n,shapes:a}}const F0={ja:_n("砂のプリン、きれいに抜ける？",["伝説の砂プリン職人","浜辺の造形師","砂遊び見習い"],["左右の砂をすくって、バケツに落とそう","スコップの背で砂をまんべんなくポンポン","バケツをつかんで、画面の上へそっと引いて","手前の貝や旗を選んで、好きなところに飾ろう"],["砂をならす","ひっくり返す","飾る","できあがり"],["きれいに抜けた","波打つお城","ころんと砂山"]),en:_n("Can You Unmold the Sandcastle?",["Legendary Sand Sculptor","Shoreline Architect","Beach Apprentice"],["Scoop sand from either side and drop it into the pail.","Pat the sand all around with the back of the shovel.","Grab the bucket and slide slowly up the screen.","Choose a shell or flag in front and plant it on the beach."],["Pack the sand","Turn it over","Decorate","Finish"],["Clean mold","Wavy castle","Tumbled dune"]),fr:_n("Le château va-t-il tenir ?",["Légende du sable","Architecte de plage","Apprenti des dunes"],["Prends du sable de chaque côté et verse-le dans le seau.","Tasse partout avec le dos de la pelle.","Attrape le seau et glisse doucement vers le haut.","Choisis devant toi un coquillage ou un drapeau à planter."],["Tasser","Retourner","Décorer","Terminer"],["Moulage net","Château ondulé","Petite dune"]),it:_n("Il castello resterà in piedi?",["Leggenda della sabbia","Architetto di spiaggia","Apprendista delle dune"],["Raccogli la sabbia ai lati e versala nel secchiello.","Compatta tutta la sabbia col dorso della pala.","Afferra il secchio e fallo scorrere lentamente verso l’alto.","Scegli davanti una conchiglia o una bandiera e posizionala."],["Compatta","Capovolgi","Decora","Fine"],["Stampo perfetto","Castello ondulato","Duna crollata"]),de:_n("Hält die Sandburg?",["Sandburgenlegende","Strandbaumeister","Sandburgenlehrling"],["Schaufle Sand von den Seiten in den Eimer.","Klopfe den Sand rundherum mit dem Schaufelrücken fest.","Ziehe den Eimer langsam zum oberen Bildschirmrand.","Wähle vorne eine Muschel oder Fahne und platziere sie."],["Sand festklopfen","Umdrehen","Verzieren","Fertig"],["Saubere Form","Wellige Burg","Kleine Düne"]),es:_n("¿Aguantará el castillo de arena?",["Leyenda de la arena","Arquitecto de playa","Aprendiz de las dunas"],["Recoge arena de los lados y échala en el cubo.","Compacta toda la arena con el dorso de la pala.","Agarra el cubo y deslízalo despacio hacia arriba.","Elige una concha o bandera delante y colócala."],["Compactar","Voltear","Decorar","Terminar"],["Molde limpio","Castillo ondulado","Duna desmoronada"]),tr:_n("Kum Kalesi Ayakta Kalacak mı?",["Efsane Kum Heykeltıraşı","Kumsal Mimarı","Kum Çırağı"],["İki yandan kum alıp kovaya bırak.","Küreğin arkasıyla her tarafı bastır.","Kovayı tut ve ekranda yavaşça yukarı çek.","Önden bir kabuk veya bayrak seçip kuma yerleştir."],["Kumu sıkıştır","Ters çevir","Süsle","Bitir"],["Düzgün kalıp","Dalgalı kale","Küçük kumul"]),"zh-CN":_n("沙堡能完整脱模吗？",["传奇沙雕大师","海滩建筑师","沙雕学徒"],["从两边铲起沙子，放进桶里。","用铲背把每一处都拍实。","抓住桶，慢慢向屏幕上方提。","选前面的贝壳或小旗，放到喜欢的位置。"],["拍实沙子","翻转","装饰","完成"],["完整脱模","波浪沙堡","小小沙丘"]),ko:_n("모래성, 예쁘게 나올까?",["전설의 모래 조각가","해변의 건축가","모래성 견습생"],["양쪽에서 모래를 떠서 양동이에 넣으세요.","삽 뒷면으로 모래를 골고루 두드리세요.","양동이를 잡고 화면 위쪽으로 천천히 끌어 주세요.","앞쪽의 조개나 깃발을 골라 원하는 자리에 놓으세요."],["모래 다지기","뒤집기","꾸미기","완성"],["깔끔한 모래성","물결 모래성","작은 모래 언덕"]),"pt-BR":_n("O castelo de areia vai ficar em pé?",["Lenda da escultura em areia","Arquiteto da praia","Aprendiz das dunas"],["Pegue areia dos lados e despeje no balde.","Bata por toda parte com as costas da pá.","Segure o balde e arraste devagar para cima.","Escolha uma concha ou bandeira na frente e enfeite."],["Compactar","Virar","Decorar","Concluir"],["Molde perfeito","Castelo ondulado","Duna caída"]),ru:_n("Получится ли вынуть замок?",["Легенда песчаных замков","Пляжный архитектор","Ученик скульптора"],["Зачерпни песок по бокам и высыпь в ведро.","Утрамбуй весь песок тыльной стороной лопатки.","Возьми ведро и медленно потяни вверх по экрану.","Выбери внизу ракушку или флаг и укрась замок."],["Утрамбовать","Перевернуть","Украсить","Готово"],["Чёткая форма","Волнистый замок","Песчаная горка"])};function vn(i,e,t,n,a,r,s,o,c,l){return{title:i,ranks:e,pull:t,catch:n,turn:a,spike:r,big:s,small:o,base:c,missed:l}}const ru={ja:vn("けん玉",["伝説のけん玉師","受け技の名手","けん玉見習い"],"押したまま振り上げる","指を滑らせて、皿かけん先で受ける","回す","けん先に刺さった！","大皿に乗った！","小皿に乗った！","中皿に乗った！","玉が落ちた"),en:vn("Kendama",["Kendama Legend","Kendama Ace","Kendama Rookie"],"Hold and flick up","Keep dragging to catch on a cup or spike","Turn","On the spike!","Big cup!","Small cup!","Base cup!","Dropped it"),fr:vn("Kendama",["Légende du kendama","As du kendama","Novice du kendama"],"Maintiens et donne un coup vers le haut","Continue à glisser pour rattraper la boule","Tourner","Sur la pointe !","Grande coupe !","Petite coupe !","Coupe du bas !","Boule tombée"),it:vn("Kendama",["Leggenda del kendama","Asso del kendama","Principiante del kendama"],"Tieni premuto e scatta verso l’alto","Continua a trascinare per prendere la sfera","Ruota","Sulla punta!","Coppa grande!","Coppa piccola!","Coppa di base!","Sfera caduta"),de:vn("Kendama",["Kendama-Legende","Kendama-Ass","Kendama-Neuling"],"Halten und nach oben schnellen","Ziehe weiter, um den Ball zu fangen","Drehen","Auf der Spitze!","Große Schale!","Kleine Schale!","Bodenschale!","Ball gefallen"),es:vn("Kendama",["Leyenda del kendama","As del kendama","Aprendiz de kendama"],"Mantén pulsado y desliza rápido hacia arriba","Sigue arrastrando para atrapar la bola","Girar","¡En la punta!","¡Copa grande!","¡Copa pequeña!","¡Copa inferior!","Se cayó la bola"),tr:vn("Kendama",["Efsane Kendama Ustası","Kendama Ustası","Kendama Çırağı"],"Basılı tut ve hızla yukarı kaydır","Topu yakalamak için sürüklemeye devam et","Döndür","Sivri uca oturdu!","Büyük kupa!","Küçük kupa!","Alt kupa!","Top düştü"),"zh-CN":vn("剑玉",["传奇剑玉师","剑玉高手","剑玉新手"],"按住并快速向上滑动","继续滑动，用皿或剑尖接球","旋转","刺中了剑尖！","接入大皿！","接入小皿！","接入中皿！","球掉了"),ko:vn("켄다마",["전설의 켄다마 장인","켄다마 달인","켄다마 초보"],"누른 채 위로 빠르게 밀기","계속 밀어서 접시나 검끝으로 받기","회전","검끝에 꽂혔다!","큰 접시!","작은 접시!","바닥 접시!","공을 놓쳤다"),"pt-BR":vn("Kendama",["Lenda do kendama","Craque do kendama","Aprendiz do kendama"],"Segure e deslize rápido para cima","Continue arrastando para pegar a bola","Girar","Na ponta!","Copo grande!","Copo pequeno!","Copo da base!","A bola caiu"),ru:vn("Кендама",["Легенда кендамы","Ас кендамы","Новичок кендамы"],"Держи и резко веди вверх","Продолжай вести, чтобы поймать шар","Вращать","На шипе!","Большая чаша!","Малая чаша!","Нижняя чаша!","Шар упал")},su={ja:{title:"ドミノ、最後まで倒れる？",ranks:["伝説のドミノ設計師","連鎖の名人","ドミノ見習い"],draw:"赤いドミノからドラッグ。障害物をよけてベルまで",push:"最初の1枚を倒す",watch:"最後のベルまで届くかな……",fallen:"倒れたドミノ"},en:{title:"Will Every Domino Fall?",ranks:["Legendary Domino Architect","Chain Reaction Ace","Domino Apprentice"],draw:"Drag from red and go around the walls to the bell",push:"Tip the first tile",watch:"Will it reach the bell?",fallen:"Dominoes toppled"},fr:{title:"Tous les dominos tomberont-ils ?",ranks:["Architecte légendaire des dominos","As des cascades","Apprenti des dominos"],draw:"Pars du domino rouge et contourne les murs jusqu’à la cloche",push:"Pousser le premier domino",watch:"La cloche va-t-elle sonner ?",fallen:"Dominos tombés"},it:{title:"Cadrà anche l’ultimo domino?",ranks:["Architetto leggendario del domino","Asso delle reazioni a catena","Apprendista del domino"],draw:"Trascina dal domino rosso e aggira i muri fino alla campanella",push:"Spingi la prima tessera",watch:"Suonerà la campanella?",fallen:"Tessere cadute"},de:{title:"Fällt auch der letzte Domino?",ranks:["Legendärer Domino-Baumeister","Kettenreaktionsprofi","Domino-Lehrling"],draw:"Zieh vom roten Stein aus um die Wände bis zur Glocke",push:"Ersten Stein anstoßen",watch:"Klingelt die Glocke?",fallen:"Gefallene Steine"},es:{title:"¿Caerá hasta la última ficha?",ranks:["Leyenda del dominó","As de las reacciones en cadena","Aprendiz de dominó"],draw:"Arrastra desde la ficha roja y esquiva los muros hasta la campana",push:"Empujar la primera ficha",watch:"¿Sonará la campana?",fallen:"Fichas caídas"},tr:{title:"Son Domino da Devrilir mi?",ranks:["Efsane Domino Mimarı","Zincirleme Tepki Ustası","Domino Çırağı"],draw:"Kırmızı taştan sürükle, engelleri aşarak zile ulaş",push:"İlk taşı devir",watch:"Zile ulaşacak mı?",fallen:"Devrilen taşlar"},"zh-CN":{title:"多米诺，能倒到最后吗？",ranks:["传奇多米诺设计师","连锁高手","多米诺学徒"],draw:"从红色骨牌开始拖动，绕过挡板排到铃铛",push:"推倒第一张",watch:"能碰响铃铛吗？",fallen:"倒下的骨牌"},ko:{title:"도미노, 끝까지 쓰러질까?",ranks:["전설의 도미노 설계자","연쇄 반응의 달인","도미노 견습생"],draw:"빨간 도미노에서 시작해 벽을 피해 종까지 이어 보세요",push:"첫 도미노 밀기",watch:"마지막 종이 울릴까요?",fallen:"쓰러진 도미노"},"pt-BR":{title:"Até a última peça vai cair?",ranks:["Lenda do dominó","Mestre das reações em cadeia","Aprendiz de dominó"],draw:"Arraste da peça vermelha e contorne as paredes até o sino",push:"Derrubar a primeira peça",watch:"Será que o sino vai tocar?",fallen:"Peças derrubadas"},ru:{title:"Упадёт ли последнее домино?",ranks:["Легендарный архитектор домино","Мастер цепной реакции","Ученик домино"],draw:"Веди от красной костяшки в обход стенок до колокольчика",push:"Толкнуть первую",watch:"Зазвенит ли колокольчик?",fallen:"Упало костяшек"}},k0={ja:["段差ドミノ","赤からドラッグ。坂をつないで金の印とベルへ","金の印"],en:["Downhill Dominoes","Drag from red down the ramps. Hit the gold marks and the bell","Gold marks"],fr:["Dominos en descente","Pars du domino rouge. Suis les rampes vers les marques dorées et la cloche","Marques dorées"],it:["Domino in discesa","Parti dal domino rosso e segui le rampe verso i dischi dorati e la campanella","Dischi dorati"],de:["Domino bergab","Zieh vom roten Stein aus über die Rampen zu den Goldmarken und zur Glocke","Goldmarken"],es:["Dominó cuesta abajo","Arrastra desde la ficha roja por las rampas hasta las marcas doradas y la campana","Marcas doradas"],tr:["Yokuş aşağı domino","Kırmızı taştan başlayıp rampalardan altın işaretlere ve zile uzan","Altın işaretler"],"zh-CN":["下坡骨牌","从红色骨牌开始，沿斜坡连接金色圆标和铃铛","金色圆标"],ko:["계단 도미노","빨간 도미노에서 시작해 경사로를 따라 금색 표식과 종까지 이어 보세요","금색 표식"],"pt-BR":["Dominó ladeira abaixo","Arraste da peça vermelha pelas rampas até as marcas douradas e o sino","Marcas douradas"],ru:["Домино с горки","Веди от красной костяшки по спускам к золотым меткам и колокольчику","Золотые метки"]},O0=Object.fromEntries(Object.entries(k0).map(([i,[e,t,n]])=>[i,{...su[i],title:e,draw:t,medals:n}])),ou=["tako-turn","cookie-cut","popcorn-catch","paper-glider","shaved-ice","eraser-sumo","sparkler-drop"],cc={ja:["たこ焼き、まん丸に返せる？","クッキー、何枚抜ける？","ポップコーン、全部キャッチできる？","紙飛行機、輪をくぐれる？","かき氷、どこまで盛れる？","消しゴム相撲","線香花火、火玉を落とさずに"],en:["Takoyaki Turn","Cookie Cutter","Catch Every Popcorn?","Paper Plane Through the Hoops?","How High Can You Pile Shaved Ice?","Eraser Sumo","Keep the Sparkler Glowing"],fr:["Retourne les takoyaki","Emporte-pièces","Attrape tout le popcorn","Avion en papier","Glace pilée","Sumo des gommes","Fleur de feu"],it:["Gira i takoyaki","Formine per biscotti","Prendi tutti i popcorn","Aereo di carta","Montagna di ghiaccio","Sumo delle gomme","Scintilla estiva"],de:["Takoyaki wenden","Plätzchen ausstechen","Fang das Popcorn","Papierflieger durch die Ringe","Berg aus Schabeis","Radiergummi-Sumo","Eine Sommerwunderkerze"],es:["Voltea los takoyaki","Corta las galletas","Atrapa las palomitas","Avión de papel","Montaña de hielo raspado","Sumo de gomas","Enciende el verano"],tr:["Takoyakiyi çevir","Kurabiye kalıbı","Patlamış mısırı yakala","Kâğıt uçak","Buz dağı","Silgi sumosu","Yaz kıvılcımı"],"zh-CN":["章鱼烧翻面","饼干模具","接住爆米花","纸飞机穿圆环","刨冰能堆多高？","橡皮相扑","线香花火"],ko:["타코야키 뒤집기","쿠키 모양 찍기","팝콘을 받아라","종이비행기 고리 통과","빙수 쌓기","지우개 스모","여름의 선향불꽃"],"pt-BR":["Vire os takoyakis","Corte os biscoitos","Pegue a pipoca","Avião de papel","Montanha de gelo raspado","Sumô de borrachas","Faísca de verão"],ru:["Переверни такояки","Формочки для печенья","Поймай попкорн","Бумажный самолётик","Гора ледяной стружки","Сумо ластиков","Летняя искра"]},z0={ja:[["伝説のたこ焼き職人","屋台の名人","たこ焼き見習い"],["伝説の型抜き職人","生地のやりくり上手","クッキー見習い"],["伝説のポップコーン受け師","ボウルの名人","ポップコーン見習い"],["伝説の紙飛行士","輪くぐりの名人","紙飛行機見習い"],["伝説のかき氷職人","山盛りの名人","かき氷見習い"],["消しゴム相撲の横綱","机上の勝負師","消しゴム新弟子"],["伝説の花火守り","火玉の名手","花火見習い"]],en:[["Takoyaki Legend","Street Stall Ace","Takoyaki Rookie"],["Cookie Cutter Legend","Dough Packing Pro","Baking Rookie"],["Popcorn Legend","Bowl Catch Ace","Popcorn Rookie"],["Paper Flight Legend","Hoop Flying Ace","Glider Rookie"],["Shaved Ice Legend","Mountain Maker","Shaved Ice Rookie"],["Eraser Sumo Champion","Desk Duelist","Eraser Rookie"],["Sparkler Legend","Keeper of the Ember","Sparkler Rookie"]]},B0={fr:["Légende","Virtuose","En apprentissage"],it:["Leggenda","Asso","Apprendista"],de:["Legende","Ass","Neuling"],es:["Leyenda","As","Aprendiz"],tr:["Efsane","Usta","Çaylak"],"zh-CN":["传奇","高手","新手"],ko:["전설","달인","초보"],"pt-BR":["Lenda","Craque","Aprendiz"],ru:["Легенда","Мастер","Новичок"]};function fi(i){const e=ou.indexOf(i);function t(n){const a=n==="ja"||n==="en"?z0[n][e]:B0[n];return{title:cc[n][e],ranks:a}}return Object.fromEntries(Object.keys(cc).map(n=>[n,t(n)]))}const lu=["snowball-run","cake-thirds","chimney-toss"],uc={ja:[["雪玉、どこまで大きくなる？","伝説の雪だるまさらい","雪山の転がし屋","雪玉見習い"],["ケーキ、ぴったり3等分？","伝説の三等分職人","おやつの分配係","大きいのは僕の分"],["煙突にプレゼント、入る？","伝説の配達サンタ","屋根の上の名投手","サンタ見習い"]],en:[["How Big Can You Roll It?","Snowball Legend","Snow Roller","First Snow"],["Three Equal Slices?","Master of Thirds","Cake Carver","Big Slice for Me"],["Down the Chimney!","Legendary Santa","Rooftop Ace","Santa in Training"]],ko:[["눈덩이, 어디까지 커질까?","전설의 눈사람 수집가","눈 굴리기 고수","첫눈 새내기"],["케이크, 딱 3등분 가능?","전설의 3등분 장인","케이크 나누기 고수","큰 조각은 내 거"],["굴뚝에 선물 넣기","전설의 산타","지붕 위의 명사수","산타 수습생"]],fr:[["Boule de neige géante","Légende des neiges","As de la glisse","Premiers flocons"],["Trois parts égales ?","Maître des tiers","As du gâteau","La grosse part pour moi"],["Cadeaux dans la cheminée","Père Noël légendaire","As des toits","Apprenti du Père Noël"]],it:[["Palla di neve gigante","Leggenda della neve","Asso della neve","Prima neve"],["Tre fette uguali?","Maestro dei terzi","Asso della torta","La più grande è mia"],["Regali nel camino","Babbo Natale leggendario","Asso dei tetti","Babbo Natale alle prime armi"]],de:[["Riesenschneeball","Schneelegende","Schneeprofi","Erster Schnee"],["Drei gleiche Stücke?","Drittelmeister","Tortenprofi","Das größte für mich"],["Ab in den Kamin","Weihnachtslegende","Dachprofi","Weihnachtslehrling"]],es:[["Bola de nieve gigante","Leyenda de la nieve","As de la nieve","Primera nevada"],["¿Tres porciones iguales?","Leyenda de los tercios","As del pastel","La grande para mí"],["Regalos por la chimenea","Papá Noel legendario","As de los tejados","Aprendiz de Papá Noel"]],tr:[["Dev kartopu","Kar efsanesi","Kar ustası","İlk kar"],["Üç eşit dilim mi?","Dilim efsanesi","Pasta ustası","Büyüğü benim"],["Bacaya hediye at","Efsane Noel Baba","Çatı ustası","Acemi Noel Baba"]],"zh-CN":[["雪球能滚多大？","传说中的雪人收藏家","滚球高手","雪球新手"],["蛋糕能平分三份吗？","传说中的三等分大师","切蛋糕高手","大块归我"],["把礼物投进烟囱","传说中的圣诞老人","屋顶神投手","实习圣诞老人"]],"pt-BR":[["Bola de neve gigante","Lenda da neve","Craque da neve","Primeira neve"],["Três fatias iguais?","Mestre das fatias","Craque do bolo","A maior é minha"],["Presentes na chaminé","Papai Noel lendário","Craque dos telhados","Papai Noel aprendiz"]],ru:[["Огромный снежный ком","Снежная легенда","Мастер снега","Первый снег"],["Три равных куска?","Мастер равных долей","Знаток тортов","Большой кусок мне"],["Подарок в дымоход","Легендарный Санта","Снайпер крыш","Санта-стажёр"]]};function gs(i){const e=lu.indexOf(i),t={};for(const n of Object.keys(uc)){const[a,...r]=uc[n][e];t[n]={title:a,ranks:r}}return t}const dc={ja:["前髪、ちょっとだけね","伝説の犬の美容師","街の人気トリマー","見習いトリマー","前髪をドラッグして切ろう","鼻で角度調整。飾りもドラッグ","撮影","前髪のすき間から","切りすぎちゃった","ななめバング","視界良好！"],en:["Just a Little Trim","Legendary Dog Stylist","Top Dog Groomer","Groomer in Training","Drag across the bangs to trim","Drag the nose to tilt, or add clips","Photo","Still hiding","A little too short","Side swept","I can see!"],ko:["앞머리만 살짝!","전설의 애견 미용사","인기 만점 미용사","초보 미용사","앞머리를 드래그해서 잘라 주세요","코를 끌어 각도를 바꾸거나 핀을 꽂아 봐요","사진 찍기","앞머리 사이로 빼꼼","너무 짧아졌어요","사선 앞머리","잘 보여요!"],fr:["Juste la frange","As du toilettage","Pro du toilettage","Apprenti toiletteur","Glisse pour couper la frange","Glisse la truffe pour incliner la tête","Photo","Yeux cachés","Trop court !","En biais","Je vois !"],it:["Solo la frangia","Toelettatore mitico","Maestro di stile","Apprendista","Trascina per tagliare la frangia","Trascina il naso per inclinare la testa","Foto","Occhi nascosti","Troppo corto","Di lato","Ci vedo!"],de:["Nur die Spitzen","Legende im Hundesalon","Hundefrisör-Profi","Azubi im Hundesalon","Zum Schneiden über den Pony ziehen","Zieh an der Nase, um den Kopf zu neigen","Foto","Augen versteckt","Zu kurz!","Schräger Pony","Ich sehe!"],es:["Solo las puntas","Leyenda del peinado","Estilista canino","Aprendiz","Desliza para cortar el flequillo","Arrastra la nariz para ladear la cabeza","Foto","Ojos ocultos","¡Muy corto!","De lado","¡Ya veo!"],tr:["Sadece perçem","Efsane kuaför","Usta kuaför","Çırak","Perçemi kesmek için sürükle","Başı eğmek için burnu sürükle","Fotoğraf","Gözler kapalı","Çok kısa","Yana taralı","Görüyorum!"],"zh-CN":["刘海只剪一点点","传说中的宠物美容师","人气美容师","实习美容师","在刘海上拖动剪发","拖动鼻子让小狗歪头","拍照","还是看不见","剪太短啦","斜刘海","看清啦！"],"pt-BR":["Só as pontinhas","Lenda da tosa","Mestre da tosa","Aprendiz","Arraste para cortar a franja","Arraste o focinho para inclinar a cabeça","Foto","Olhos cobertos","Curto demais","De lado","Já vejo!"],ru:["Только чёлку","Легенда груминга","Мастер груминга","Ученик","Проведи по чёлке, чтобы подстричь","Потяни за нос, чтобы наклонить голову","Фото","Глаза скрыты","Коротковато","Набок","Я вижу!"]};function G0(){const i={};for(const e of Object.keys(dc)){const[t,n,a,r]=dc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const hc={ja:["ケチャップ、出ないんだけど。","伝説のオムライス絵師","洋食屋の画伯","見習い絵師","ドラッグで描こう。野菜も動くよ","詰まったら、指を離す？","撮影","できあがり！","今、出るんかい","お皿もキャンバス","ケチャップたっぷり"],en:["Ketchup, Please Come Out!","Legendary Omelet Artist","Diner Artist","Sauce Rookie","Drag to draw or move the veggies","Stuck. Let go or squeeze?","Photo","Served!","Now it comes out!","Painted the plate, too","Extra ketchup"],ko:["케첩이 안 나오는데?","전설의 오므라이스 화가","경양식집 화가","초보 화가","드래그해서 그리고 채소도 옮겨 봐요","막혔다! 손을 뗄까?","사진 찍기","완성!","왜 지금 나와!","접시까지 캔버스","케첩 듬뿍"],fr:["Le ketchup est coincé !","Artiste de légende","Artiste du bistrot","Apprenti","Glisse pour dessiner ou déplacer les légumes","Ça coince. Lâcher ?","Photo","À table !","Tout d’un coup !","Même sur l’assiette","Extra ketchup"],it:["Il ketchup non esce!","Artista leggendario","Artista del bistrot","Apprendista","Trascina per disegnare o spostare le verdure","Si è bloccato. Lasci?","Foto","A tavola!","Tutto insieme!","Anche sul piatto","Tanto ketchup"],de:["Der Ketchup klemmt!","Legendärer Koch","Küchenkünstler","Lehrling","Zum Malen oder Verschieben ziehen","Verstopft. Loslassen?","Foto","Fertig!","Jetzt kommt alles!","Auch auf dem Teller","Extra Ketchup"],es:["¡No sale el kétchup!","Artista legendario","Artista del café","Aprendiz","Arrastra para dibujar o mover verduras","Se atascó. ¿Sueltas?","Foto","¡Listo!","¡Ahora sí sale!","Hasta en el plato","Mucho kétchup"],tr:["Ketçap akmıyor!","Efsane ressam","Mutfak sanatçısı","Çırak","Çizmek veya sebzeleri taşımak için sürükle","Tıkandı. Bıraksak mı?","Fotoğraf","Hazır!","Şimdi mi aktı!","Tabakta da sanat","Bol ketçap"],"zh-CN":["番茄酱挤不出来！","传说中的蛋包饭画师","餐厅画家","见习画师","拖动画画，也能移动蔬菜","堵住了！要松手吗？","拍照","完成！","偏偏这时喷出来","盘子也是画布","满满番茄酱"],"pt-BR":["O ketchup não sai!","Artista lendário","Artista do café","Aprendiz","Arraste para desenhar ou mover os legumes","Entupiu. Vai soltar?","Foto","Pronto!","Justo agora!","Até no prato","Muito ketchup"],ru:["Кетчуп не идёт!","Легенда кухни","Художник в кафе","Новичок","Рисуйте или двигайте овощи пальцем","Застряло. Отпустить?","Фото","Готово!","Вот и брызнуло!","Даже на тарелке","Много кетчупа"]};function H0(){const i={};for(const e of Object.keys(hc)){const[t,n,a,r]=hc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const fc={ja:["ねこ鍋、何匹入る？","伝説のねこ鍋師","すきまの達人","ねこのお布団係","下の猫を鍋にドラッグして離そう","寝てる子もドラッグで動かせるよ","ここで撮る","鍋の中に @ 匹"],en:["How Many Cats Fit?","Cat Cuddling Legend","Master of Snug Fits","Cat Bed Maker","Drag the cat into the pot and let go","You can move sleeping cats too","Take photo","Cats in the pot · @"],ko:["냄비에 고양이 몇 마리?","전설의 고양이 집사","빈틈의 달인","고양이 이불 담당","아래 고양이를 냄비로 끌어다 놓으세요","자는 고양이도 옮길 수 있어요","사진 찍기","냄비 안에 @마리"],fr:["Ça rentre, les chats ?","Légende des câlins","As du rangement","Gardien des chats","Glisse le chat dans le plat et lâche","Tu peux déplacer les chats endormis","Photo","Chats dans le plat · @"],it:["Quanti gatti ci stanno?","Leggenda delle fusa","Asso degli incastri","Gattaro","Trascina il gatto nella pentola e lascia","Puoi spostare anche chi dorme","Scatta","Gatti nella pentola · @"],de:["Wie viele Katzen passen?","Kuschellegende","Platzwunder","Katzenhüter","Zieh die Katze in den Topf und lass los","Du kannst schlafende Katzen bewegen","Foto","Katzen im Topf · @"],es:["¿Cuántos gatos caben?","Leyenda de los mimos","As del espacio","Cuidador de gatos","Arrastra el gato a la olla y suéltalo","Puedes mover a los que duermen","Foto","Gatos en la olla · @"],tr:["Kaç kedi sığar?","Mırıltı efsanesi","Yer açma ustası","Kedi bakıcısı","Kediyi tencereye sürükleyip bırak","Uyuyanları da taşıyabilirsin","Fotoğraf","Tencerede @ kedi"],"zh-CN":["猫锅能装几只？","传说中的猫锅大师","空间达人","猫咪饲养员","把下方的猫咪拖到锅里松手","睡着的小猫也能移动哦","拍照","锅里有 @ 只猫"],"pt-BR":["Quantos gatos cabem?","Lenda do ronrom","Mestre do espaço","Babá de gatos","Arraste o gato até a panela e solte","Pode mover os que estão dormindo","Tirar foto","Gatos na panela · @"],ru:["Сколько котов влезет?","Легенда мурчания","Мастер уюта","Няня котов","Перетащи котика в горшок и отпусти","Спящих тоже можно двигать","Снять","Котов в горшке · @"]};function V0(){const i={};for(const e of Object.keys(fc)){const[t,n,a,r]=fc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const pc={ja:["ペンギンカーリング","伝説の氷上滑走師","氷の読み手","ひよっこスイーパー","赤い子を的へドラッグして離そう","左右にこすると、もっと滑るよ","的の中に赤い子 @ 羽","次の赤い子も的の中へ"],en:["Penguin Curling","Ice Rink Legend","Master Sweeper","Rookie on Ice","Drag the red penguin toward the rings and release","Rub side to side to slide farther","@ reds in the rings","Slide the next red into the rings"],ko:["펭귄 컬링","전설의 빙판술사","얼음판의 달인","초보 스위퍼","빨간 펭귄을 표적 쪽으로 밀고 놓으세요","좌우로 문지르면 더 멀리 가요","표적 안의 빨간 펭귄 @마리","다음 빨간 펭귄도 원 안으로 밀어 보세요"],fr:["Curling des manchots","Légende de la glace","As du balayage","Petit manchot","Glisse le rouge vers la cible et lâche","Frotte de gauche à droite pour aller plus loin","@ rouges dans la cible","Fais glisser le rouge suivant dans la cible"],de:["Pinguin-Curling","Eislegende","Wischprofi","Küken auf Eis","Zieh den Roten zum Ziel und lass los","Wische hin und her für mehr Schwung","Rot im Ziel · @","Schieb den nächsten Roten ins Ziel"],it:["Curling dei pinguini","Leggenda del ghiaccio","Asso della scopa","Principiante","Trascina il rosso verso il centro e lascia","Strofina a destra e sinistra per andare oltre","Rossi a bersaglio · @","Spingi il prossimo rosso nei cerchi"],es:["Curling de pingüinos","Leyenda del hielo","As de la escoba","Polluelo","Arrastra el rojo hacia el blanco y suelta","Frota de lado a lado para llegar más lejos","Rojos en la diana · @","Lanza otro rojo a los círculos"],tr:["Penguen Körlingi","Buz Efsanesi","Süpürge Ustası","Acemi Penguen","Kırmızı pengueni hedefe sürükle ve bırak","Daha uzağa kaymak için sağa sola sürt","Hedefte @ kırmızı","Sıradaki kırmızıyı halkaya kaydır"],"zh-CN":["企鹅冰壶","传说中的冰上大师","扫冰高手","冰上新手","向靶心拖动红企鹅，松手发射","左右擦冰，滑得更远","圈内有 @ 只红企鹅","把下一只红企鹅也送进圈里"],"pt-BR":["Curling de pinguins","Lenda do gelo","Mestre da vassoura","Novato no gelo","Arraste o vermelho até o alvo e solte","Esfregue de lado a lado para ir mais longe","Vermelhos no alvo · @","Deslize o próximo vermelho até o alvo"],ru:["Кёрлинг пингвинов","Легенда льда","Мастер щётки","Птенец","Тяни красного к мишени и отпусти","Три лёд из стороны в сторону для разгона","Красных в круге · @","Отправь следующего красного в круг"]};function W0(){const i={};for(const e of Object.keys(pc)){const[t,n,a,r]=pc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const mc={ja:["だるま、上だけ残せる？","伝説のだるま落とし師","木槌の達人","だるま転がし師","抜きたい段を横にドラッグして離そう","上下で高さを調整。離すと打つよ","抜いた段"],en:["Keep Daruma Standing","Daruma Legend","Mallet Maestro","Daruma Tumbler","Drag a block sideways and let go","Aim up or down. Release to strike.","Blocks out"],ko:["다루마만 남길 수 있어?","전설의 다루마 장인","나무망치의 달인","다루마 굴리기 선수","뺄 블록을 옆으로 드래그하고 놓으세요","높이를 맞추고 놓으면 쳐요","빼낸 블록"],fr:["Debout, Daruma !","As du Daruma","Maître du maillet","Roi des roulades","Tire un bloc sur le côté et lâche","Ajuste la hauteur et lâche pour frapper","Blocs retirés"],it:["Daruma in piedi","Leggenda Daruma","Maestro del martello","Acrobata","Trascina un blocco di lato e lascia","Regola l’altezza e lascia per colpire","Blocchi tolti"],de:["Bleib stehen, Daruma!","Daruma-Legende","Hammerprofi","Purzelmeister","Zieh einen Block zur Seite und lass los","Höhe wählen, zum Schlagen loslassen","Entfernt"],es:["¡De pie, Daruma!","Leyenda del Daruma","As del mazo","Acróbata","Arrastra un bloque de lado y suelta","Ajusta la altura y suelta para golpear","Bloques fuera"],tr:["Düşme Daruma!","Daruma efsanesi","Tokmak ustası","Yuvarlanma ustası","Bir bloğu yana sürükle ve bırak","Yüksekliği ayarla ve vurmak için bırak","Çıkan bloklar"],"zh-CN":["只留下达摩？","传说中的达摩大师","木槌高手","达摩翻滚家","横向拖动想打出的木块再松手","上下调整高度，松手敲击","击出的木块"],"pt-BR":["Fique de pé, Daruma!","Lenda do Daruma","Mestre da marreta","Acrobata","Arraste o bloco para o lado e solte","Ajuste a altura e solte para bater","Blocos retirados"],ru:["Устой, Дарума!","Легенда Дарумы","Мастер молотка","Акробат","Потяни блок вбок и отпусти","Выбери высоту и отпусти, чтобы ударить","Выбито"]};function X0(){const i={};for(const e of Object.keys(mc)){const[t,n,a,r]=mc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const gc={ja:["ツリー、倒さず飾れる？","伝説のツリー職人","飾り付けの達人","うっかりサンタ","下の飾りを枝の金の輪までドラッグ","掛けた飾りも動かせるよ","ここで撮る","残った飾り"],en:["Can You Balance the Tree?","Tree Whisperer","Holiday Stylist","Oops, Santa!","Drag an ornament to a gold ring","You can move ornaments you hung, too","Take photo","Still hanging"],ko:["트리, 안 넘어지게 꾸밀 수 있어?","전설의 트리 장인","장식의 달인","덜렁이 산타","아래 장식을 금색 고리까지 드래그하세요","걸어 둔 장식도 옮길 수 있어요","사진 찍기","남은 장식"],fr:["Le sapin tiendra ?","As du sapin","Artiste de Noël","Père Noël distrait","Glisse une déco sur un anneau doré","Tu peux déplacer les décorations","Photo","Décos en place"],it:["L’albero reggerà?","Mago dell’albero","Asso delle feste","Babbo distratto","Trascina un addobbo su un anello dorato","Puoi spostare gli addobbi appesi","Scatta","Addobbi rimasti"],de:["Kippt der Baum?","Baumlegende","Schmuckprofi","Tollpatsch","Zieh den Schmuck an einen goldenen Ring","Du kannst Schmuck auch umhängen","Foto","Am Baum"],es:["¿Se caerá el árbol?","Leyenda del abeto","Artista navideño","Papá Noel torpe","Arrastra un adorno a una anilla dorada","Puedes mover los adornos colgados","Foto","Adornos colgados"],tr:["Ağaç devrilir mi?","Ağaç efsanesi","Süsleme ustası","Sakar Noel Baba","Süsü altın halkaya sürükle","Astığın süsleri de taşıyabilirsin","Fotoğraf","Kalan süsler"],"zh-CN":["圣诞树会倒吗？","传说中的圣诞树大师","装饰达人","迷糊圣诞老人","把下方的挂饰拖到金色圆环上","挂上去的装饰也能移动","拍照","剩余挂饰"],"pt-BR":["A árvore vai cair?","Lenda do Natal","Mestre dos enfeites","Papai Noel distraído","Arraste um enfeite até a argola dourada","Você pode mover os enfeites pendurados","Foto","Enfeites na árvore"],ru:["Ёлка устоит?","Легенда ёлки","Мастер украшений","Рассеянный Дед Мороз","Перетащи игрушку на золотое кольцо","Игрушки можно перевесить","Снимок","Осталось"]};function q0(){const i={};for(const e of Object.keys(gc)){const[t,n,a,r]=gc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const cu={"yobi-tsugi":{localized:hr,color:"#9d411b"},"van-wash":{localized:v0,color:"#c03d13"},"cheese-pull":{names:["チーズ、どこまで伸ばせる？","How Far Can Cheese Stretch?"],ranks:["伝説のチーズ伸ばし師","とろけるチーズ職人","チーズ見習い","Legendary Cheese Puller","Melted Cheese Artisan","Cheese Apprentice"],color:"#e8ae4f"},"pudding-stack":{names:["プリン、何段のせられる？","How High Can You Stack Puddings?"],ranks:["伝説のプリン積み師","ぷるぷるタワー職人","プリン見習い","Legendary Pudding Stacker","Wobble Tower Builder","Pudding Apprentice"],color:"#f4bd70"},"watermelon-bands":{names:["スイカ、輪ゴムで割れる？","Can Rubber Bands Burst a Watermelon?"],ranks:["伝説のスイカ割り師","輪ゴム職人","スイカ見習い","Legendary Melon Burster","Rubber Band Specialist","Melon Apprentice"],color:"#fba583"},"bubble-inside":{names:["シャボン玉の中に、何個つくれる？","How Many Bubbles Fit Inside a Bubble?"],ranks:["伝説のシャボン玉師","虹色の息吹職人","シャボン玉見習い","Legendary Bubble Blower","Soap Film Artist","Bubble Apprentice"],color:"#d0adf3"},"tape-peel":{names:["梱包テープ、一本ではがせる？","Peel It in One Piece"],ranks:["伝説のテープ剥がし師","梱包の達人","開封見習い","Legendary Tape Peeler","Packing Pro","Peeling Apprentice"],color:"#b58348"},"egg-shell":{names:["卵に落ちた殻、取れる？","Get the Shell Out"],ranks:["伝説の卵殻すくい師","台所の殻取り職人","卵の見習い","Legendary Shell Scooper","Shell-Scooping Pro","Egg Apprentice"],color:"#d48d4c"},"fridge-fit":{names:["満員冷蔵庫","Will It Fit? Fridge"],ranks:["伝説の冷蔵庫詰め師","冷蔵庫の整理職人","棚の見習い","Legendary Fridge Packer","Shelf Organizer","Fridge Apprentice"],color:"#679898"},"needle-thread":{names:["針に糸、通せる？","Thread the Needle"],ranks:["伝説の糸通し師","糸通しの達人","裁縫見習い","Legendary Needle Threader","Threading Pro","Sewing Apprentice"],color:"#c28075"},"tea-tray":{names:["一滴もこぼさず運べる？","Can You Carry the Tea?"],ranks:["伝説のお盆運び師","喫茶の運び職人","給仕見習い","Legendary Tea Carrier","Café Tray Pro","Tea Apprentice"],color:"#b29655"},"marshmallow-roast":{localized:au,color:"#f6bd73"},"griddle-flip":{localized:P0,color:"#e8a759"},"cloth-pull":{localized:L0,color:"#f1bcaa"},"tag-crane":{localized:D0,color:"#e4c197"},"apple-ribbon":{localized:I0,color:"#f2ab8b"},"festival-scoop":{localized:U0,color:"#87dcdd"},"choco-dip":{localized:N0,color:"#f0b9ae"},"tower-sand":{localized:F0,color:"#f1cc92"},"kendama-cup":{localized:ru,color:"#efbc87"},"domino-path":{localized:su,color:"#93e0bf"},"domino-terraces":{localized:O0,color:"#f1c478"},"tako-turn":{localized:fi("tako-turn"),color:"#b4503d"},"cookie-cut":{localized:fi("cookie-cut"),color:"#92623b"},"popcorn-catch":{localized:fi("popcorn-catch"),color:"#a75237"},"paper-glider":{localized:fi("paper-glider"),color:"#356e63"},"shaved-ice":{localized:fi("shaved-ice"),color:"#a43859"},"eraser-sumo":{localized:fi("eraser-sumo"),color:"#405e88"},"sparkler-drop":{localized:fi("sparkler-drop"),color:"#9a5126"},"snowball-run":{localized:gs("snowball-run"),color:"#295274"},"cake-thirds":{localized:gs("cake-thirds"),color:"#8d323a"},"chimney-toss":{localized:gs("chimney-toss"),color:"#8d2d31"},"pup-fringe":{localized:G0(),color:"#126363"},"maki-faces":{localized:S0(),color:"#225236"},"panda-commute":{localized:A0,color:"#ae361d"},"floss-bag":{localized:E0(),color:"#a43560"},"curry-dam":{localized:x0,color:"#075955"},"neko-print":{localized:M0,color:"#16442f"},"foam-sip":{localized:y0(),color:"#18513e"},"bun-buddies":{localized:T0,color:"#943d1a"},"pizza-alibi":{localized:w0(),color:"#98291c"},"fish-fib":{localized:C0(),color:"#085669"},"moon-snap":{localized:R0(),color:"#33386b"},"ketchup-heart":{localized:H0(),color:"#a42b1c"},"cat-nest":{localized:V0(),color:"#186269"},"penguin-curling":{localized:W0(),color:"#165376"},"daruma-strike":{localized:X0(),color:"#9a251c"},"bauble-balance":{localized:q0(),color:"#8c2630"}},Y0=Object.keys(cu);function K0(i){return Y0.find(e=>e===i)??"tape-peel"}function Z0(i,e){const t=cu[i],n=s=>s>=95?0:s>=69?1:2;if("localized"in t){const s=t.localized[e];return{title:s.title,rank:o=>s.ranks[n(o)],color:t.color}}return{title:t.names[e==="ja"?0:1],rank:s=>t.ranks[n(s)+(e==="ja"?0:3)],color:t.color}}const No={ja:["結果をシェア","画像付きで共有","画像を保存","Xの投稿を開く","共有先でXを選んでください","保存した画像をXの投稿画面で添付できます","画像を準備しています","プレイはこちらから","閉じる"],en:["Share your result","Share with image","Save image","Open X composer","Choose X in the share menu","Attach the saved image in X","Preparing your image","Play here","Close"],fr:["Partager le résultat","Partager avec l’image","Enregistrer l’image","Ouvrir X","Choisis X dans le menu de partage","Ajoute l’image enregistrée dans X","Préparation de l’image","Joue ici","Fermer"],it:["Condividi il risultato","Condividi con immagine","Salva immagine","Apri X","Scegli X nel menu di condivisione","Allega l’immagine salvata su X","Preparazione dell’immagine","Gioca qui","Chiudi"],de:["Ergebnis teilen","Mit Bild teilen","Bild speichern","X öffnen","Wähle X im Teilen-Menü","Hänge das gespeicherte Bild in X an","Bild wird vorbereitet","Hier spielen","Schließen"],es:["Comparte tu resultado","Compartir con imagen","Guardar imagen","Abrir X","Elige X en el menú de compartir","Adjunta la imagen guardada en X","Preparando la imagen","Juega aquí","Cerrar"],tr:["Sonucu paylaş","Görselle paylaş","Görseli kaydet","X’i aç","Paylaşım menüsünde X’i seç","Kaydettiğin görseli X’te ekle","Görsel hazırlanıyor","Buradan oyna","Kapat"],"zh-CN":["分享结果","分享图片和文字","保存图片","打开 X 发帖页","在分享菜单中选择 X","在 X 发帖时添加已保存的图片","正在准备图片","点击这里游玩","关闭"],ko:["결과 공유","이미지와 함께 공유","이미지 저장","X 작성 화면 열기","공유 메뉴에서 X를 선택하세요","저장한 이미지를 X 게시물에 첨부하세요","이미지를 준비하고 있어요","여기서 플레이","닫기"],"pt-BR":["Compartilhe o resultado","Compartilhar com imagem","Salvar imagem","Abrir X","Escolha X no menu de compartilhamento","Anexe a imagem salva no X","Preparando a imagem","Jogue aqui","Fechar"],ru:["Поделиться результатом","Поделиться с картинкой","Сохранить картинку","Открыть X","Выберите X в меню «Поделиться»","Прикрепите сохранённую картинку в X","Готовим картинку","Играть здесь","Закрыть"]},$0={ja:["Xの投稿欄でペーストすると写真が付きます","写真をコピーしました。Xの投稿欄でペーストしてください","結果画像を作成できませんでした"],en:["Paste in X to attach your photo.","Photo copied. Paste it into your X post.","Couldn’t create the result image."],fr:["Colle la photo dans ta publication sur X.","Photo copiée. Colle-la sur X.","Impossible de créer l’image."],it:["Incolla la foto nel post su X.","Foto copiata. Incollala su X.","Impossibile creare l’immagine."],de:["Füge dein Foto in den X-Post ein.","Foto kopiert. Füge es auf X ein.","Das Bild konnte nicht erstellt werden."],es:["Pega la foto en tu publicación de X.","Foto copiada. Pégala en X.","No se pudo crear la imagen."],tr:["Fotoğrafı X gönderine yapıştır.","Fotoğraf kopyalandı. X gönderine yapıştır.","Sonuç görseli oluşturulamadı."],"zh-CN":["在 X 发帖框粘贴照片。","照片已复制，请在 X 发帖框粘贴。","无法生成成绩图片。"],ko:["X 게시물에 사진을 붙여넣으세요.","사진을 복사했어요. X 게시물에 붙여넣으세요.","결과 이미지를 만들 수 없어요."],"pt-BR":["Cole a foto no post do X.","Foto copiada. Cole no X.","Não foi possível criar a imagem."],ru:["Вставь фото в пост в X.","Фото скопировано. Вставь его в X.","Не удалось создать изображение."]};function uu(i,e,t,n,a,r){const o="#"+(i==="yobi-tsugi"&&e==="ja"?"金継ぎ工房":t).normalize("NFKC").replace(/[^\p{L}\p{N}\p{M}]/gu,""),c=new URL(`/browser_play/${i}/`,"https://koyotap.com");c.searchParams.set("lang",e),i==="fish-fib"&&typeof location<"u"&&/^#fib=[a-zA-Z0-9_-]{12}$/.test(location.hash)&&(c.hash=location.hash);const h=`${[t,n,a,r].filter(Boolean).join(" · ")}
${o}
${No[e][7]} → ${c.href}`,p=new URL("https://x.com/intent/tweet");return p.searchParams.set("text",h),{caption:h,hashtag:o,href:p.href}}function J0(i,e,t){const[,n,a,,,r]=No[t],[s,o,c]=$0[t],l=document.createElement("div");l.className="result-image-help",l.hidden=!0;const h=document.createElement("span");h.id="result-image-hint",h.setAttribute("role","status");const p=document.createElement("a");p.textContent=a,p.download=`${e}-result.png`;const u=document.createElement("button");u.type="button",u.textContent=n,u.hidden=!0,l.append(h,p,u),i.closest(".actions").after(l),i.setAttribute("aria-describedby",h.id);const f=typeof ClipboardItem<"u"&&typeof navigator.clipboard?.write=="function";let _="",v,m,d;return i.addEventListener("click",async()=>{const b=m;if(!(!b||!f))try{const C=b.then(y=>{if(!y)throw new Error("No result image");return y});await navigator.clipboard.write([new ClipboardItem({"image/png":C})]),m===b&&(h.textContent=o)}catch{m===b&&v&&(h.textContent=r)}}),u.onclick=async()=>{const b=v;if(!(!b||u.disabled)){u.disabled=!0;try{await navigator.share({files:[b],text:_})}catch(C){v===b&&!(C instanceof DOMException&&C.name==="AbortError")&&(h.textContent=r)}finally{v===b&&(u.disabled=!1)}}},{setResult(b,C,y,T){const E=uu(e,t,b,C,y,T);_=E.caption,i.href=E.href,m=new Promise(R=>{d=R})},setImage(b,C){d?.(b),d=void 0,v=b&&new File([b],p.download,{type:"image/png"}),u.hidden=!(v&&typeof navigator.share=="function"&&navigator.canShare?.({files:[v],text:_})),l.hidden=!1,p.hidden=!C,C?p.href=C:p.removeAttribute("href"),h.textContent=b?f?s:r:c},reset(){d?.(),d=void 0,m=void 0,v=void 0,_="",u.hidden=!0,u.disabled=!1,i.removeAttribute("href"),p.removeAttribute("href"),h.textContent="",l.hidden=!0}}}function Q0(i,e,t,n){if(e instanceof HTMLAnchorElement)return J0(e,t,n);const[a,r,s,o,c,l,h,,p]=No[n],u=document.createElement("dialog");u.className="share-sheet",u.setAttribute("aria-labelledby","share-heading"),u.innerHTML=`
    <h2 id="share-heading">${a}</h2>
    <button type="button" class="share-close" aria-label="${p}" autofocus>×</button>
    <p class="share-tag"></p>
    <p class="share-hint" role="status"></p>
    <button type="button" class="share-native" hidden>${r}</button>
    <div class="share-actions">
      <a class="share-save" download="${t}-result.png" hidden>${s}</a>
      <a class="share-x" target="_blank" rel="noopener noreferrer">${o}</a>
    </div>`,i.append(u);const f=u.querySelector(".share-close"),_=u.querySelector(".share-tag"),v=u.querySelector(".share-hint"),m=u.querySelector(".share-native"),d=u.querySelector(".share-save"),b=u.querySelector(".share-x");let C="",y;return e.setAttribute("aria-haspopup","dialog"),e.onclick=()=>u.showModal(),f.onclick=()=>u.close(),m.onclick=async()=>{const T=y;if(T){m.disabled=!0;try{await navigator.share({files:[T],text:C})}catch(E){y===T&&!(E instanceof DOMException&&E.name==="AbortError")&&(m.hidden=!0,v.textContent=l,u.open&&d.focus())}finally{y===T&&(m.disabled=!1)}}},{setResult(T,E,R,x){const A=uu(t,n,T,E,R,x);C=A.caption,b.href=A.href,_.textContent=A.hashtag,v.textContent=h,v.hidden=!1},setImage(T,E){y=T?new File([T],d.download,{type:"image/png"}):void 0,d.hidden=!E,E?d.href=E:d.removeAttribute("href");const R=!!(y&&typeof navigator.share=="function"&&navigator.canShare?.({files:[y]})&&navigator.canShare({text:C}));m.hidden=!R,m.disabled=!1,v.textContent=R?c:l,v.hidden=!y},reset(){u.open&&u.close(),y=void 0,d.hidden=!0,d.removeAttribute("href"),m.hidden=!0,m.disabled=!1}}}function _c(i,e){return Math.min(34,i*.085,e*.085)}function j0(i,e,t){const n=new Ut(45,1,.1,45);return n.position.set(0,6.45,4.96),t.set(0,.17,.08),n.lookAt(t),i.toneMappingExposure=.94,i.shadowMap.enabled=!0,i.shadowMap.type=xa,e.position.set(-3.7,7,2.6),e.color.set("#ffe1ae"),e.intensity=3.35,e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:14}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-45e-5,e.shadow.normalBias=.008,e.shadow.radius=2,n}const e_=3.96,t_=6;function n_(i){const e=i.getWorldPosition(new G),t=new Ut(25,800/862,.1,35);return t.position.copy(e).add(new G(e.x>0?-2.15:2.15,4.7,-4.05)),e.z+=.48,t.lookAt(e),t}const i_={"yobi-tsugi":()=>Eu(()=>Promise.resolve().then(()=>z_),void 0,import.meta.url).then(i=>i.createYobi)},a_=new URLSearchParams(location.search),r_=location.hostname==="127.0.0.1"||location.hostname==="localhost",le=K0((r_?a_.get("game"):null)??document.documentElement.dataset.game??""),lt=g0(),Pn=uo[lt],si=Z0(le,lt),ii=le==="van-wash"||le==="yobi-tsugi",ya=ii||le==="panda-commute"||le==="floss-bag"||le==="bun-buddies"||le==="foam-sip"||le==="neko-print"||le==="curry-dam",gi=ya||le==="maki-faces"||le==="pizza-alibi"||le==="fish-fib"||le==="moon-snap",yr=gi||le==="ketchup-heart"||le==="pup-fringe"||le==="penguin-curling"||le==="cat-nest"||le==="daruma-strike"||le==="bauble-balance"||lu.includes(le),Fo=yr||ou.includes(le),ko=["griddle-flip","cloth-pull","tag-crane","apple-ribbon","festival-scoop","choco-dip","tower-sand","kendama-cup","domino-path","domino-terraces"].includes(le)||Fo,Mt=document.querySelector("#game");Mt.dataset.game=le;Mt.toggleAttribute("data-trio",gi);Mt.toggleAttribute("data-handmade",ya);Mt.toggleAttribute("data-table-series",ko);Mt.toggleAttribute("data-december-week",Fo);Mt.toggleAttribute("data-winter-game",yr);Mt.dataset.phase="play";Mt.style.setProperty("--accent",si.color);document.title=si.title;document.documentElement.lang=lt;Mt.innerHTML=`
<header>
  <select id="language" aria-label="Language"></select>
  <h1>${si.title}</h1>
  <button id="sound" type="button" aria-pressed="true" aria-label="${Pn.sound}">♫</button>
</header>
<section class="stage" aria-label="${si.title}">
  <div class="board" tabindex="0" aria-describedby="hint"></div>
  <time id="countdown" role="timer" hidden></time>
  <figure class="photo" hidden><img id="photo" alt="${Pn.result}"></figure>
</section>
<section class="panel">
  <div class="play">
    <p id="hint" aria-live="polite"></p>
    <button id="advance" class="primary" type="button" hidden>${Pn.finish}</button>
  </div>
  <div class="result" hidden>
    <div class="result-copy"><h2 id="score"></h2><p id="rank"></p><p id="detail" hidden></p></div>
    <div class="actions">
      ${le==="marshmallow-roast"||ko?`<a class="primary" id="share" target="_blank" rel="noopener noreferrer">${Pn.share}</a>`:`<button class="primary" id="share" type="button">${Pn.share}</button>`}
      <button id="retry" type="button">${Pn.again}</button>
    </div>
  </div>
</section>`;const Tt=i=>Mt.querySelector(i),At=Tt(".board"),Gt=Tt("#advance"),ho=Tt("#hint"),rr=Tt("#countdown"),Er=Tt("#language"),fa=Tt("#photo"),ga=Tt("#share"),pi=Q0(Mt,ga,le,lt);for(const i of Nr){const e=new Option(_0[i],i);Er.append(e)}Er.value=lt;Er.onchange=()=>{const i=new URL(location.href);i.searchParams.set("lang",Er.value),location.assign(i)};let Vn,sr,Gn=!1;function Yi(){Gn||typeof AudioContext>"u"||(Vn??(Vn=new AudioContext),Vn.state==="suspended"&&Vn.resume().catch(()=>{}))}const fr=i=>{if(!Vn||Gn)return;const e=Vn;if(le==="curry-dam"&&!document.hidden&&Au(e,e.currentTime,Mt.dataset.phase==="result"?7:Number(Mt.querySelector(".play")?.dataset.dam??0),i))return;if(i==="crackle"||i==="flare"||i==="extinguish"){if(e.state!=="running"||document.hidden)return;if(!sr){sr=e.createBuffer(1,Math.ceil(e.sampleRate*.75),e.sampleRate);const p=sr.getChannelData(0);for(let u=0;u<p.length;u++)p[u]=Math.random()*2-1}const n=i==="flare",a=i==="extinguish",r=a?.17:n?.48:.027+Math.random()*.05,s=a?.2:n?.31:.036+Math.random()*.052,o=e.currentTime,c=e.createBufferSource(),l=e.createBiquadFilter(),h=e.createGain();c.buffer=sr,l.type=n?"lowpass":"bandpass",l.Q.value=n?.77:1.15,l.frequency.setValueAtTime(a?2600:n?430:900+Math.random()*2450,o),a&&l.frequency.exponentialRampToValueAtTime(430,o+r),n&&l.frequency.exponentialRampToValueAtTime(1740,o+.085),h.gain.setValueAtTime(.001,o),h.gain.exponentialRampToValueAtTime(s,o+(n?.06:.003)),h.gain.exponentialRampToValueAtTime(.001,o+r),c.connect(l).connect(h).connect(e.destination),c.start(o,Math.random()*(.75-r),r);return}({touch:[390],success:[510,680,830],fail:[180,116]})[i].forEach((n,a)=>{const r=e.createOscillator(),s=e.createGain(),o=e.currentTime+a*.036;r.type=i==="fail"?"triangle":"sine",r.frequency.setValueAtTime(n,o),r.frequency.exponentialRampToValueAtTime(n*.72,o+.11),s.gain.setValueAtTime(.001,o),s.gain.exponentialRampToValueAtTime(.095,o+.008),s.gain.exponentialRampToValueAtTime(.001,o+.12),r.connect(s).connect(e.destination),r.start(o),r.stop(o+.125)})},_s=Tt("#sound");_s.onclick=()=>{Gn=!Gn,_s.setAttribute("aria-pressed",String(!Gn)),_s.textContent=Gn?"×":"♫",Gn||(Yi(),fr("touch"))};function s_(){try{return new h0({antialias:!0,alpha:le==="yobi-tsugi",powerPreference:"low-power"})}catch{ho.textContent=lt==="ja"?"この端末で3D表示を開始できませんでした。":"3D rendering is unavailable on this device.",Gt.hidden=!0;return}}const vc=s_();vc&&o_(vc);async function o_(i){const e=new Gc;e.background=new Ge(3491131);const t=le==="tag-crane",n=le==="kendama-cup";e.add(new lh(16773078,t?6050119:5400415,t?.86:2));const a=new Il(t?16774110:16771797,t?2.3:3.1);t?a.position.set(-3.2,7,2.2):a.position.set(-4,8,-4),t&&(i.shadowMap.enabled=!0,i.shadowMap.type=bc,a.castShadow=!0,a.shadow.mapSize.set(512,512),a.shadow.intensity=.44,Object.assign(a.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:15}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.012,a.shadow.bias=-25e-5),e.add(a);const r=new Il(t?14738910:14087663,t?.68:2.15);if(r.position.set(4,4,3),e.add(r),!ii){const M=new f0,g=new oo(i);e.environment=g.fromScene(M,.032).texture,e.environmentIntensity=t?.35:.52,M.dispose(),g.dispose()}i.setPixelRatio(Math.min(devicePixelRatio,1.5)),i.toneMapping=vo,i.toneMappingExposure=n||t?.91:1.02,At.append(i.domElement);const s=le==="cheese-pull",o=le==="pudding-stack",c=le==="watermelon-bands",l=le==="marshmallow-roast",h=le==="tako-turn",p=le==="cookie-cut",u=le==="domino-terraces",f=le==="paper-glider",_=new G(0,l?1.05:o||c?.48:0,l?.18:0),v=f?j0(i,a,_):l||ii?new Ut(45,1,.1,45):new Dr(-2.5,2.5,4.175,-4.175,.1,45);f||v.position.set(0,s?7.6:o?8.3:c?7.45:l?3.35:9.6,s?6.4:o?6.5:c?6.55:l?6.5:4.2),le==="tag-crane"&&(v.position.set(0,7.7,5.72),_.set(0,.4,.32)),n&&(v.position.set(2.1,4.32,9),_.set(0,2.2,0)),le==="shaved-ice"&&(v.position.set(0,5.6,7.8),_.set(0,.36,-.2)),p&&v.position.set(0,7.7,6.2),le==="chimney-toss"&&v.position.set(0,7.8,7.8),le==="snowball-run"&&v.position.set(0,7.45,6.6),(gi||le==="pup-fringe"||le==="ketchup-heart")&&v.position.set(0,0,11),le==="cat-nest"&&v.position.set(0,9.6,3.2),le==="penguin-curling"&&v.position.set(0,8.6,6.35),le==="daruma-strike"&&v.position.set(0,1.68,14),le==="bauble-balance"&&v.position.set(0,2.5,10),u&&(v.position.set(0,7.4,-8.1),_.set(0,.65,0)),v.lookAt(_),v.updateMatrixWorld();const m=new Zc,d=new Ne,b=new G,C=new Cn(n?new G(0,0,1):new G(0,1,0),0);let y=[1,1];const T=ya?6.7:le==="maki-faces"?6.46:le==="moon-snap"?6.8:f?t_:le==="tag-crane"?7.35:ko?6:s?7.65:c?7.35:l?6.7:8.35;let E=T,R;function x(M,g,w=ya||le==="maki-faces"?5:f?e_:n?3.85:s?4.24:l?4.55:4.7){const L=M/g;if(R&&v instanceof Ut){R(v,L);return}const O=Math.max(E,w/L);if(v instanceof Ut)v.aspect=L,v.fov=ri.radToDeg(2*Math.atan(O/(2*v.position.distanceTo(_))));else{const X=O*L;v.left=-X/2,v.right=X/2,v.top=O/2,v.bottom=-O/2}v.updateProjectionMatrix()}function A(M,g,w){x(M,g,w),i.setSize(M,g,!1)}function P(){const M=At.clientWidth,g=At.clientHeight;!M||!g||M===y[0]&&g===y[1]||(y=[M,g],A(M,g),i.render(e,v))}new ResizeObserver(P).observe(At),P();const D=(await i_[le]())(e,fr);D.attachAudio?.(()=>Gn?void 0:Vn),gi&&await e.userData.ready,D.frameView&&(R=D.frameView,x(...y));const z=Tt("#retry");"collection"in D&&(ga.before(z),z.classList.add("primary"),ga.classList.remove("primary"));const I=D.turn?document.createElement("button"):void 0;if(I){I.id="turn",I.type="button",I.className="primary",I.textContent=n?ru[lt].turn:au[lt].turn;const M=document.createElement("span");M.className="turn-arrow",M.setAttribute("aria-hidden","true"),n||I.prepend(M);const g=matchMedia("(prefers-reduced-motion: reduce)");I.onclick=()=>{Je()&&(Yi(),fr("touch"),D.turn?.(),g.matches||M.animate([{transform:"rotate(-90deg)"},{transform:"rotate(0)"}],{duration:190,easing:"ease-out"}))},Gt.classList.remove("primary"),Gt.before(I)}const B=D.timed,J=!B&&(!!D.finish||!D.singleAttemptFinished);Gt.textContent=D.finishLabel?.(lt)??Pn.finish;const q=B?new Intl.NumberFormat(lt,{style:"unit",unit:"second",unitDisplay:lt==="ja"?"short":"narrow"}):void 0;let j=!1,Y,ee=-1,ie,ue,ve=!1,Ce={x:0,z:0},Re=performance.now(),Be=0,Z=0;function ne(){At.tabIndex=j?-1:0,Tt(".play").hidden=j,Tt(".result").hidden=!j,Mt.dataset.phase=j?"result":"play",Gt.hidden=!J,rr.hidden=!B||j,me(performance.now()),Le()}function me(M){if(!B||!q)return;const g=Y===void 0?B.seconds:Math.max(0,Math.ceil((Y-M)/1e3));g!==ee&&(ee=g,rr.textContent=q.format(g),rr.dateTime="PT"+g+"S",rr.toggleAttribute("data-ending",g<=10))}function Le(){const M=D.hint(lt);if(ho.textContent!==M&&(ho.textContent=M),D.canAdvance){Gt.disabled=!D.canAdvance();const g=D.finishLabel?.(lt)??Pn.finish;(le==="bun-buddies"||le==="foam-sip"||le==="neko-print"||le==="curry-dam")&&(Gt.hidden=!g),Gt.textContent!==g&&(Gt.textContent=g)}}let fe=!1,De=!1;D.installReward?.(Tt(".panel"),lt,M=>{fe!==M&&(fe=M,Re=performance.now(),M?(Ve(),De=Vn?.state==="running",De&&Vn?.suspend().catch(()=>{})):De&&!Gn&&Vn?.resume().catch(()=>{}))},()=>F(!1)),D.reset(0),ne();function pt(){m.setFromCamera(d,v),D.projectSurface?D.projectSurface(m.ray,b):m.ray.intersectPlane(C,b)}function Ie(M){const g=At.getBoundingClientRect();if(ii){const w=2*(M.clientX-g.left)/g.width-1,L=2*(M.clientY-g.top)/g.height-1,O=M.pointerType==="touch"?_c(g.width,g.height):0;return{x:w,z:L-2*O/g.height,fingerX:w,fingerZ:L}}if(l){const w=(M.clientX-g.left-g.width/2)/Math.min(g.width,g.height*.9)*4.3,L=((M.clientY-g.top)/g.height-.5)*10.5;return{x:w,z:L}}if(d.set((M.clientX-g.left)/g.width*2-1,1-(M.clientY-g.top)/g.height*2),pt(),n)return{x:b.x,z:-b.y};if((Fo||u)&&M.pointerType==="touch"){const w=b.x,L=b.z;return d.y+=2*_c(g.width,g.height)/g.height,pt(),{x:b.x,z:b.z,fingerX:w,fingerZ:L}}if(le==="festival-scoop"&&M.pointerType==="touch"){const w=b.z,L=Math.min(56,g.height*.14);return d.y+=2*L/g.height,m.setFromCamera(d,v),m.ray.intersectPlane(C,b),{x:b.x,z:b.z,fingerZ:w}}return{x:b.x,z:b.z}}function Fe(M,g){const w=performance.now();if(M!=="cancel"&&Y!==void 0&&w>=Y){D.input("cancel",Ce);return}Ce=g,(ii||le==="neko-print"||le==="curry-dam")&&(vt=w),D.input(M,g),B&&Y===void 0&&B.started()&&(Y=w+B.seconds*1e3),Le()}function Je(){return!fe&&!j&&(!!D.canAdvance||!Gt.disabled)&&(Y===void 0||performance.now()<Y)}if(le==="curry-dam")for(const M of Mt.querySelectorAll(".dam-toppings button"))M.onpointerdown=g=>{if(!Je()||ue!==void 0||ve||g.button!==0||M.disabled)return;g.preventDefault(),M.click(),Yi(),ue=g.pointerId,At.setPointerCapture(ue),Mt.setAttribute("data-grab","");const w={...Ie(g),fromTray:!0};Fe("down",w)};At.onpointerdown=M=>{!Je()||ue!==void 0||ve||M.button!==0||(M.preventDefault(),Yi(),ue=M.pointerId,At.setPointerCapture(ue),Mt.setAttribute("data-grab",""),Fe("down",Ie(M)))},At.onpointermove=M=>{M.pointerId===ue&&Fe("move",Ie(M))};function He(){const M=ue;ue=void 0,ve=!1,Mt.removeAttribute("data-grab"),M!==void 0&&At.hasPointerCapture(M)&&At.releasePointerCapture(M)}function Ve(){ue===void 0&&!ve||(He(),Fe("cancel",Ce))}At.onpointerup=M=>{M.pointerId===ue&&(ue=void 0,Mt.removeAttribute("data-grab"),Fe("up",Ie(M)))},At.onpointercancel=M=>{M.pointerId===ue&&Ve()},At.onlostpointercapture=M=>{M.pointerId===ue&&Ve()},At.onkeydown=M=>{if(!Je()||ue!==void 0)return;const g=M.shiftKey?.26:.098,w={ArrowLeft:[-g,0],ArrowRight:[g,0],ArrowUp:[0,-g],ArrowDown:[0,g]}[M.key];w?(M.preventDefault(),Ce={x:ri.clamp(Ce.x+w[0],-2.6,2.6),z:ri.clamp(Ce.z+w[1],-3.6,3.6)},ve&&Fe("move",Ce)):(M.key===" "||M.key==="Enter")&&!M.repeat?(M.preventDefault(),Yi(),ve=!ve,Fe(ve?"down":"up",Ce)):M.key==="Escape"&&Ve()},window.addEventListener("blur",Ve),document.addEventListener("visibilitychange",()=>{Re=performance.now(),document.hidden&&Ve()});function ct(M,g,w){const L=document.createElement("canvas"),O=ii||le==="foam-sip"||le==="neko-print"||le==="curry-dam";L.width=O?960:872,L.height=O?1200:1104;const X=L.getContext("2d");if(!X)return;const Q=gi?getComputedStyle(Mt):null;X.fillStyle=Q?Q.getPropertyValue("--chrome").trim():n?"#f4f0e7":"#faedd0",X.fillRect(0,0,872,1104);const H=i.getPixelRatio(),$=E,re=_.clone();try{le==="penguin-curling"&&(E=5.58,_.set(0,0,-1.04),v.position.z-=1.04,v.lookAt(_),v.updateMatrixWorld()),(le==="pup-fringe"||le==="ketchup-heart")&&(E=5.1),gi&&(E=le==="pizza-alibi"?5.1:le==="fish-fib"?6:6.6),O&&(E=6.25),le==="panda-commute"&&(E=5.39),le==="bun-buddies"&&(E=6.4),le==="floss-bag"&&(E=5.6),le==="cat-nest"&&(E=6.79,_.set(0,0,-.18),v.lookAt(_),v.updateMatrixWorld()),l&&(E=5.45,_.set(0,1.23,.35),v.lookAt(_),v.updateMatrixWorld()),(h||p)&&(E=4.15,_.set(0,h?.28:.21,h?.34:-.24),v.lookAt(_),v.updateMatrixWorld()),i.setPixelRatio(1),O?A(L.width,L.height):A(800,862,l?3.05:h||p?4.2:void 0);const ce=f&&e.getObjectByName("Folded ivory dart");if(i.render(e,ce?n_(ce):v),O)return X.drawImage(i.domElement,0,0),ii&&D.captureOriginal?.(()=>(A(480,600),i.render(e,v),i.domElement)),L;X.drawImage(i.domElement,36,35,800,862),D.captureOriginal?.(()=>(i.render(e,v),i.domElement))}finally{(gi||l||h||p||le==="pup-fringe"||le==="ketchup-heart"||le==="cat-nest"||le==="penguin-curling")&&(le==="penguin-curling"&&(v.position.z=6.35),E=$,_.copy(re),v.lookAt(_),v.updateMatrixWorld()),i.setPixelRatio(H),A(...y),i.render(e,v)}return X.fillStyle=Q?Q.getPropertyValue("--ink").trim():n?"#28231e":"#243d31",X.textAlign="center",X.textBaseline="middle",X.font="700 39px system-ui,sans-serif",X.fillText(si.title,436,w?924:934,764),w&&(X.font="600 34px system-ui,sans-serif",X.fillText(w,436,966,764)),Q&&(X.fillStyle=Q.getPropertyValue("--button").trim()),X.font="700 67px Georgia,serif",X.fillText(M,436,w?1017:999,764),X.font="650 43px system-ui,sans-serif",X.fillText(g,436,w?1070:1059,764),L}let st;function tt(){st?.(),st=void 0,ie&&URL.revokeObjectURL(ie),ie=void 0,fa.onload=null,fa.removeAttribute("src"),Tt(".photo").hidden=!0,Mt.removeAttribute("data-photo")}Gt.onclick=()=>{if(!(fe||j||!J||Gt.disabled)){if(Yi(),Ve(),D.finish){if(document.activeElement===Gt&&At.focus({preventScroll:!0}),D.canAdvance||(Gt.disabled=!0),I&&(I.disabled=!0),D.finish(),le==="snowball-run"){nt();return}Le();return}nt()}};function nt(){j=!0,He();const M=++Z,g=D.detail?.(lt)??"";let w,L;if("collection"in D){const O=D.collection.result(lt);w=O.title,L=O.progress,z.textContent=O.continueLabel??Pn.again,pi.setResult(si.title,w,L,"")}else{const O=Math.round(ri.clamp(D.score(),0,100));w=O+" / 100",L=D.resultRank?.(lt)??si.rank(O),pi.setResult(si.title,L,w,g)}Tt("#score").textContent=w,Tt("#rank").textContent=L,Tt("#detail").textContent=D.localDetail?.(lt)??g,Tt("#detail").hidden=!g,ne(),(document.activeElement===At||document.activeElement===Gt)&&("collection"in D?z:ga).focus({preventScroll:!0}),D.showcase||fr("success");try{const O=ct(w,L,g);if(!O){pi.setImage();return}O.toBlob(X=>{if(M!==Z)return;if(!X){pi.setImage();return}const Q=URL.createObjectURL(X);ie=Q,pi.setImage(X,Q),fa.onload=()=>{M===Z&&(Mt.setAttribute("data-photo",""),Tt(".photo").hidden=!!D.showcase,D.presentPhoto&&(st=D.presentPhoto(fa,lt,L,Number.parseInt(w,10))))},fa.src=Q},"image/png")}catch{pi.setImage()}finally{D.showcase&&(D.showcase.open(),P(),D.showcase.draw(performance.now())&&i.render(e,v))}}function F(M){!j||fe||(D.showcase?.close(),j=!1,Gt.disabled=!1,I&&(I.disabled=!1),Z++,pi.reset(),tt(),Y=void 0,ee=-1,E=T,x(...y),M&&D.rework?D.rework.resume():"collection"in D&&D.collection.result(lt).continueLabel?D.collection.resume():D.reset(0),ne(),At.focus({preventScroll:!0}))}if(z.onclick=()=>F(!1),D.rework){const M=document.createElement("button");if(M.type="button",M.className="repack",M.textContent=D.rework.label(lt),M.onclick=()=>F(!0),le==="foam-sip"||le==="neko-print"||le==="curry-dam"){const g=Tt(".result-image-help");z.before(M),g.after(z),lt==="ja"&&(ga.textContent="Xでシェア",z.textContent="もう一杯"),lt==="ko"&&(z.textContent="한 잔 더"),lt==="en"&&(z.textContent="Another cup"),le==="curry-dam"&&(z.textContent=lt==="ja"?"もう一皿":lt==="ko"?"새 접시":Pn.again),le==="neko-print"&&(z.textContent=lt==="ja"?"新しい紙":lt==="ko"?"새 엽서":"New card")}else z.closest(".actions").before(M)}let vt=0;function Ke(M){const g=Math.max(0,Math.min(yr?.18:.045,(M-Re)/1e3));if(Re=M,j&&D.showcase&&!document.hidden&&!fe&&D.showcase.draw(M)&&i.render(e,v),!document.hidden&&!j&&!fe){const w=Y===void 0?-1:M-Y,L=B&&w>=0;if(L&&Ve(),yr){const O=Math.max(1,Math.ceil(g/.025));for(let X=0;X<O;X++)D.tick(g/O,ya&&X+1<O)}else D.tick(g);if(D.cameraSpan&&ue===void 0&&!ve){const O=Math.max(T,D.cameraSpan());Math.abs(O-E)>.015&&(E+=(O-E)*Math.min(1,g*5),x(...y))}me(M),D.singleAttemptFinished?.()||L&&(B.settled()||w>=1100)?nt():M-Be>=((ii||le==="neko-print"||le==="curry-dam")&&ue===void 0&&M-vt>650?82:25)&&(Be=M,Le(),i.render(e,v))}requestAnimationFrame(Ke)}i.render(e,v),requestAnimationFrame(Ke)}const vs={ja:["広告を見て3種類からランダムで1つ","今は広告がありません","広告の視聴を中断しました","広告を再生できませんでした"],ko:["광고를 보고 3종 중 1개 무작위로 받기","지금은 광고가 없어요","광고 시청을 중단했어요","광고를 재생할 수 없어요"],en:["Watch an ad for 1 of 3 random extras","No ad is available right now","Ad closed early","Could not play the ad"]};function l_(i){if(new Set(i.items).size!==3)throw Error("Three unique surprises required");const e=i.lang==="ja"?vs.ja:i.lang==="ko"?vs.ko:vs.en,t=new AbortController,n={},a=[...i.items];let r=!1,s=!1;function o(){const c=window.KoyoTapNikoReward;if(c?.game===i.slug&&!r&&!t.signal.aborted&&i.valid())return c}return{label:e[0],get available(){const c=o()?.state();return!s&&(c==="ready"||c==="ask")},dispose(){t.abort()},async watch(c){const l=o();if(!l||s)return"";s=!0;try{const h=await l.watch(c,{round:n,signal:t.signal,items:a,pause:i.pause,grant(p){return r||t.signal.aborted||!i.valid()||!a.includes(p)?!1:(r=i.grant(p),r)}});return t.signal.aborted||r?"":h==="empty"?e[1]:h==="closed"?e[2]:["error","failed","timeout","invalid","off"].includes(h)?e[3]:""}catch{return t.signal.aborted?"":e[3]}finally{s=!1}}}}const Oo=["sakura-porcelain","abalone-lacquer","hammered-gold","chrysanthemum"],du=[4,5,6,1],c_=i=>Oo.filter((e,t)=>du[t]!==i).slice(0,3);function u_(i,e,t,n){const a=c_(i);let r=0,s=!0,o=!1;const c=()=>s&&t(),l=l_({slug:"yobi-tsugi",lang:e,items:a,valid:c,pause:n,grant(h){const p=du[Oo.indexOf(h)];return!o||!p||r||!c()||p===i?!1:(r=p,!0)}});return{items:a,get available(){return c()&&l.available},async watch(h,p){if(!c()||o||!l.available)return"";o=!0;try{const u=await l.watch(h);return r&&c()&&(s=!1,p(r)),u}finally{o=!1}},dispose(){s=!1,l.dispose()}}}const hu=""+new URL("yobi-gifts-DU2bpaHA.webp",import.meta.url).href,fu=""+new URL("yobi-plates-C-blcBcl.webp",import.meta.url).href,d_={ja:["広告","別の皿で遊ぶ","最後まで視聴で3種からランダムに1枚","桜","夜の螺鈿","打ち出し金","菊花","準備中…","Xでシェア"],ko:["광고","다른 접시로 도전","끝까지 시청하면 3종 중 1개 무작위","벚꽃","밤의 자개","금빛","국화","준비 중…","X에 공유"],en:["Ad","Try another plate","Watch to the end for 1 of 3 at random","Sakura","Inlaid shell","Hammered gold","Chrysanthemum","Loading…","Share on X"],fr:["Pub","Changer d’assiette","Vidéo complète · 1 sur 3 au hasard","Sakura","Nacre","Or","Chrysanthème","Patientez…","Partager sur X"],it:["Pub","Cambia piatto","Video completo · 1 su 3 a caso","Sakura","Madreperla","Oro","Crisantemo","Attendi…","Condividi su X"],de:["Werbung","Anderer Teller","Ganz ansehen · 1 von 3 per Zufall","Kirschblüte","Perlmutt","Gold","Chrysantheme","Lädt…","Auf X teilen"],es:["Anuncio","Cambiar de plato","Vídeo completo · 1 de 3 al azar","Cerezo","Nácar","Oro","Crisantemo","Espera…","Compartir en X"],tr:["Reklam","Farklı tabak","Sonuna dek izle · 3 seçenekten 1’i","Kiraz","Sedef","Altın","Kasımpatı","Bekle…","X’te paylaş"],"pt-BR":["Anúncio","Trocar de prato","Vídeo completo · 1 de 3 aleatório","Cerejeira","Madrepérola","Ouro","Crisântemo","Aguarde…","Compartilhar no X"],"zh-CN":["广告","换个盘子","看完视频，随机获得三款中的一款","樱花","螺钿","锤纹金","菊花","准备中…","分享到X"],ru:["Реклама","Другая тарелка","Весь ролик · 1 из 3 случайно","Сакура","Перламутр","Золото","Хризантема","Загрузка…","Поделиться в X"]};function h_(i,e,t,n,a){const r=i.closest("main"),s=d_[e],o=i.querySelector(".result"),c=o.querySelector("#share");c.textContent=s[8];const l=document.createElement("div"),h=document.createElement("button"),p=document.createElement("output");l.className="new-plate",l.hidden=!0,h.type="button",h.innerHTML="<b></b><strong></strong><small></small><span></span>";const u=h.querySelector("b"),f=h.querySelector("strong"),_=h.querySelector("small"),v=h.querySelector("span");u.textContent=s[0],f.textContent=s[1],_.textContent=s[2],l.append(h,p),o.append(l);let m,d=!1;function b(){m?.dispose(),m=void 0,d=!1,l.hidden=!0,p.textContent=""}function C(){if(r.dataset.phase!=="result"||!t().done){m&&b();return}if(!m){const R=t();m=u_(R.vessel,e,()=>t()===R&&R.done&&r.dataset.phase==="result",n),v.replaceChildren(...m.items.map(x=>{const A=Oo.indexOf(x),P=document.createElement("i");return P.title=s[A+3],P.style.background=A===3?'url("'+fu+'") 100% 0 / 200% 200%':'url("'+hu+'") '+A*50+"% 50% / 300% 100%",P}))}l.hidden=!d&&!m.available&&!p.textContent,h.hidden=!d&&!m.available,h.disabled=d,_.textContent=d?s[7]:s[2]}h.onclick=async R=>{if(d||!m?.available)return;const x=m;p.textContent="";const A=x.watch(R,a);d=!0,C();const P=await A;m===x&&(d=!1,p.textContent=P,C(),P&&window.setTimeout(()=>{m===x&&(p.textContent="",C())},2700))};let y=0;function T(){clearTimeout(y),C(),r.isConnected&&t().done&&(y=window.setTimeout(T,400))}return new MutationObserver(T).observe(r,{attributes:!0,attributeFilter:["data-phase"]}),b}const Zt=(i,e,t)=>({x:i.x+(e.x-i.x)*t,z:i.z+(e.z-i.z)*t}),rn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),It={x:0,z:0},_a=(i,e=1)=>({x:e*Math.cos(i),z:e*Math.sin(i)}),fo=2*Math.PI,f_=(i,e)=>({x:i.x+e.x,z:i.z+e.z}),zo=(i,e)=>({x:i.x-e.x,z:i.z-e.z}),ze=512,Ar=i=>Math.round((i+1)*.5*ze-.5),xc=i=>Math.max(0,Math.min(ze-1,Ar(i.z)))*ze+Math.max(0,Math.min(ze-1,Ar(i.x)));function pu(i,e){const t=p_(i,e);return{...t,...g_(t.cracks)}}function p_(i,e){const t=Math.max(0,Math.min(1,e)),n=3+Math.min(3,Math.floor(t*3.65));let a=1259+113*n;function r(){return a=Math.imul(1664525,a)+1013904223>>>0,a/4294967296-.5}const s=Math.hypot(i.x,i.z),o=Zt(It,i,Math.min(.78,.395/Math.max(.001,s))),c=i.x*2.5+i.z*1.35-.26+r()*.33,l=Array.from({length:n},(d,b)=>c+(b+.18*r())*fo/n),h=l.map(d=>_a(d)),p=h.map(d=>Zt(o,d,.32+r()*.12+(n-3)*.016));function u(d,b){const C=b.x-d.x,y=b.z-d.z,T=Math.hypot(C,y);return Array.from({length:25},(E,R)=>{const x=R/24,A=Zt(d,b,x),P=Math.sin(x*Math.PI)*(.027*Math.sin(x*6+C*4)+.01*Math.cos(x*15)+r()*.022);return{x:A.x-y*P/T,z:A.z+C*P/T}})}const f=p.map((d,b)=>u(d,p[(b+1)%n])),_=p.map((d,b)=>u(d,h[b])),v=[..._,...f],m=[{center:o,edge:f.flatMap(d=>d.slice(0,-1)),start:o}];for(let d=0;d<n;d++){const b=(d+1)%n,C=l[d],y=l[b]+(b===0?fo:0),T=(C+y)/2,E=Array.from({length:48},(A,P)=>_a(C+(y-C)*P/48)),R=[..._[d].slice(0,-1),...E,..._[b].slice(1).reverse(),...f[d].slice(1).reverse()],x=Zt(Zt(p[d],p[b],.5),_a(T),.51);m.push({center:x,edge:R,start:_a(T,1.45)})}return{pieces:m,cracks:v}}function mu(i,e){const t=i.edge.map(o=>zo(o,i.center)),n=-e.x-Math.min(...t.map(o=>o.x)),a=e.x-Math.max(...t.map(o=>o.x)),r=-e.z-Math.min(...t.map(o=>o.z)),s=e.z-Math.max(...t.map(o=>o.z));return o=>({x:Math.min(a,Math.max(n,o.x)),z:Math.min(s,Math.max(r,o.z))})}function m_(i,e){const t=[i[0].center];for(const n of i.slice(1)){const a=mu(n,e);let r=-1/0;for(let s=0;s<96;s++){const o=s*fo/96,c=a({x:e.x*.91*Math.cos(o),z:e.z*.87*Math.sin(o)}),l=Math.min(...t.map(u=>rn(u,c))),h=rn(c,n.center),p=Math.min(1.43,l)*2.7+Math.min(1.55,rn(c,It))*.94-h*.53;p>r&&(r=p,n.start=c)}t.push(n.start)}}function g_(i){const e=new Float32Array(ze*ze).fill(40),t=[];for(const s of i)for(let o=1;o<s.length;o++){const c=s[o-1],l=s[o],h=Math.ceil(rn(c,l)*ze*.6);for(let p=0;p<h;p++){const u=Zt(c,l,p/h);p%3===0&&t.push(xc(u));const f=(1+u.x)*.5*ze-.5,_=(1+u.z)*.5*ze-.5;for(let v=Math.max(0,Math.floor(_)-18);v<=Math.min(ze-1,_+20);v++)for(let m=Math.max(0,Math.floor(f)-18);m<=Math.min(ze-1,f+20);m++){const d=v*ze+m;e[d]=Math.min(e[d],Math.sqrt((m-f)**2+(v-_)**2))}}}const n=Uint8Array.from(e,s=>Math.round(255*Math.max(0,Math.min(1,1.72-s)))),a=s=>Math.hypot(s.x,s.z)<1.08&&e[xc(s)]<17,r=[];for(let s=1;s<ze;s+=3)for(let o=1;o<ze;o+=3){const c=s*ze+o;e[c]>11&&(o+.5-ze/2)**2+(s+.5-ze/2)**2<(ze/2)**2&&r.push(c*4+2)}return{nearCut:a,samples:t,crackMask:n,ornament:r}}const __=(i,e)=>i.map((t,n)=>({fit:n===0,tile:e,at:t.start}));class xs{constructor(e=pu({x:.1,z:-.25},.61),t=0){this.tool=0,this.done=!1,this.spent=0,this.layer=new Uint8Array(ze*ze*4),this.stack=[],this.fresh=!1,this.vessel=t,this.plan=e,this.layout=__(e.pieces,t)}get leafCost(){return Math.round(this.spent)}get valuation(){return 10*this.score**2}get proceeds(){return this.valuation-this.leafCost}flow(e){this.current&&this.last&&this.tool===2&&!this.done&&e>0&&Number.isFinite(e)&&(this.spent+=e*1e3,this.fresh=!0)}get assembled(){return this.layout.every(e=>e.fit)}get undoable(){return this.stack.length>0}get active(){return!!this.current}get level(){const{samples:e}=this.plan;let t=0,n=0,a=0;for(const s of e)t+=this.layer[s*4],n+=this.layer[s*4+1],a+=this.layer[s*4+2];const r=e.length*255;return{ink:t/r,gold:n/r,shine:a/r}}get score(){if(!this.assembled)return 0;const{ink:e,gold:t,shine:n}=this.level,a=24*e+31*t+33*n;let r=0;for(const c of this.plan.ornament)r+=this.layer[c];const s=Math.min(1,r/43350),o=12*Math.min(1,8*e+s);return Math.round(o+a+16*s*(1-a/88))}begin(){this.current={spent:this.spent,layout:this.layout.map(e=>({...e})),layer:this.tool?this.layer.slice():void 0,tool:this.tool},this.fresh=!1,this.last=void 0}restore(e){this.spent=e.spent,this.layout=e.layout,this.tool=e.tool,e.layer&&this.layer.set(e.layer)}end(e=!1){this.current&&(e?this.restore(this.current):this.fresh&&(this.stack.push(this.current),this.stack.length>15&&this.stack.shift())),this.current=void 0,this.last=void 0}undo(){if(!this.active){const e=this.stack.pop();e&&this.restore(e)}}place(e,t){const n=this.layout[e];n.fit||(n.at=t,this.fresh=!0)}fit(e){const t=this.layout[e];t.fit||(t.fit=!0,t.at=this.plan.pieces[e].center,this.fresh=!0,this.assembled&&(this.tool=1))}pattern(e){const t=this.layout[e];t.tile=t.tile===3&&this.vessel>3?this.vessel:t.tile>=3?0:t.tile+1,this.fresh=!0}stroke(e){if(!this.current||!this.assembled||!this.tool)return;if(!e||Math.hypot(e.x,e.z)>1.11){this.last=void 0;return}const t=this.last??e,n=Math.max(1,Math.ceil(rn(t,e)/(this.tool===1?.012:.044)));for(let a=1;a<=n;a++)this.dab(Zt(t,e,a/n));this.last=e}dab(e){const t=Ar(e.x),n=Ar(e.z),a=this.layer,r=this.tool,s=r===1?6:r===2?37:49,o=(e.x+1)*.5*ze-.5,c=(e.z+1)*.5*ze-.5;for(let l=Math.max(0,n-s);l<=Math.min(n+s,ze-1);l++)for(let h=Math.max(0,t-s);h<=Math.min(t+s,ze-1);h++){const p=(h-o)**2+(l-c)**2;if(p>s*s)continue;const u=l*ze+h,f=u*4,_=Math.sqrt(p),v=a[f],m=a[f+1],d=a[f+2],b=a[f+3];if(r===1){const C=4.32+.17*Math.sin(.3*h+.2*l)-_;if(C>0){const y=Math.min(255,Math.round(C*255));a[f]=Math.max(v,y),y>128&&(a[f+1]=0,a[f+2]=0,a[f+3]=0)}}else if(r===2){const C=Math.min(1,(s-_)*.11);v?a[f+1]=Math.max(m,Math.round(v*C)):a[f+3]=Math.max(b,Math.round(255*C))}else{const C=Math.min(1,(s-_)*.09);a[f+3]=Math.round(b*(1-C)),m&&(a[f+2]=Math.min(m,d+Math.round(110*C)))}(v!==a[f]||m!==a[f+1]||d!==a[f+2]||b!==a[f+3])&&(this.fresh=!0)}}}const v_=""+new URL("yobi-desk-CJxBDfgI.webp",import.meta.url).href,x_=""+new URL("yobi-leaf--HdkSnPm.webp",import.meta.url).href,yi=i=>.025+.19*Math.pow(i.x*i.x+i.z*i.z,2.3)+.019*Math.exp(-(((Math.hypot(i.x,i.z)-.985)/.019)**2)),po=(i,e=0)=>new G(i.x,yi(i)+e,i.z);function M_(i,e){const t=new wt,n=new wt,a=[],r=[],s=[],o=[],c=e.length;return[0,.13,.27,.4,.53,.65,.75,.82,.87,.91,.94,.96,.972,.982,.992,1].forEach((h,p)=>e.forEach((u,f)=>{const _=Zt(i,u,h);if(a.push(...po(_).toArray()),p){const v=p*c+f,m=p*c+(f+1)%c;r.push(v-c,m,v,m,m-c,v-c)}})),e.forEach((h,p)=>{const u=p*3,f=(p+1)%c*3,_=Math.hypot(h.x,h.z)>.999,v=Zt(h,i,_?.019:.001);s.push(...po(h).toArray(),h.x,yi(h)-.023,h.z,v.x,yi(h)-.049,v.z),o.push(u,f,f+1,u,f+1,u+1,u+1,f+1,f+2,u+1,f+2,u+2)}),t.setAttribute("position",new gt(a,3)),t.setIndex(r),n.setAttribute("position",new gt(s,3)),n.setIndex(o),n.computeVertexNormals(),{top:t,wall:n}}const S_=`
 uniform sampler2D atlas,extras,paint,breaks,leafTex;
 uniform float tile,t,picked,joined,intact,ceremony;
 varying vec3 local,world;
 varying mat3 rotation;
 float grain(vec2 uv){
   vec3 p=fract(vec3(uv.xyx)*.1031);
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 float lobe(float v,float spread){return exp(-v*v*spread);}
 void main(){
   vec2 p=local.xz;
   float r=length(p);
   vec2 uv=.5+.5*p;
   vec2 q=vec2(uv.x,1.-uv.y);
   vec2 offset=vec2(mod(tile,2.),1.-floor(tile*.5));
   vec3 base=texture2D(atlas,(offset+.01+.98*q)*.5).rgb;
   // The same UVs span the intact dish and every broken piece.
   vec2 ceramicUV=p*vec2(.443,-.443);
   vec2 guv=vec2((tile-4.+.5+ceramicUV.x)/3.,.5+ceramicUV.y);
   if(tile>3.5)base=texture2D(extras,guv).rgb;
   float edge=smoothstep(.914,.96,r);
   float lines=lobe(r-.937,77000.)+.63*lobe(r-.965,130000.);
   vec3 blue=vec3(.015,.052,.16);
   base=mix(base,vec3(.91,.807,.64),smoothstep(.923,.937,r));
   if(tile>3.5){
    base=mix(base,vec3(.077,.037,.018),smoothstep(.92,.985,r));
    blue=vec3(.94,.56,.17);
   }
   base=mix(base,blue,min(1.,lines));
   float fleck=grain(floor(uv*930.));
   vec4 m=texture2D(paint,uv)*(1.-intact);
   float gap=texture2D(breaks,uv).r*(1.-intact);
   float edgeY=exp(-pow(abs((r-.985)/.019),2.));
   float slope=.874*pow(r,3.6)-105.26*(r-.985)*edgeY;
   vec3 n=normalize(rotation*vec3(-p.x*slope,1.,-p.y*slope));
   vec3 eye=normalize(cameraPosition-world);
   vec3 ref=reflect(-eye,n);
   float sun=.5+.5*sin(dot(p,vec2(3.3,-4.1))+.3);
   float bounce=.90+.09*sun+.16*dot(n,normalize(vec3(-1.,1.,-.75)));
   float band=dot(ref,vec3(.89,0.,.46))+.08+.023*sin(t*.93);
   float light=lobe(band+.39,55.)+.65*lobe(band+.61,120.);
   float white=pow(1.-clamp(dot(n,eye),0.,1.),3.);
   float windowEdge=smoothstep(.0,.05,ref.z+.84)*smoothstep(.0,.06,-.34-ref.z);
   float pane=smoothstep(.0,.06,.27-abs(ref.x+.43))*(1.-.94*lobe(ref.x+.43,1200.));
   float gloss=.038*light+.25*white+.033*lobe(band-.36,55.)+.34*windowEdge*pane;
   gloss+=.23*lobe(r-.985,75000.)*(.5+.5*sin(atan(p.y,p.x)*3.3));
   vec3 body=base*bounce*(.975+.05*fleck)+vec3(1.,.91,.81)*gloss;
   body*=1.-.17*edge-.176*lobe(r-.815,44.)+.065*lobe(r-.91,166.);
   body+=.055*lobe(r-.96,900.)*light;
   body=mix(body,vec3(.064,.024,.008),gap*(.51+.48*joined));
   // Shape a rounded bead from the lacquer height and its immediate shoulders.
   if(m.r>.001||m.a>.001){
    vec2 px=vec2(.001953125,0.);
    vec2 edge1=vec2(texture2D(paint,uv+px).r-texture2D(paint,uv-px).r,
                   texture2D(paint,uv+px.yx).r-texture2D(paint,uv-px.yx).r);
    vec2 edge3=vec2(texture2D(paint,uv+px*3.).r-texture2D(paint,uv-px*3.).r,
                   texture2D(paint,uv+px.yx*3.).r-texture2D(paint,uv-px.yx*3.).r);
    // Reduce pixel-scale chatter along the polished lip without flattening
    // the underlying wrinkles of freshly laid leaf.
    vec2 diag=vec2(px.x,px.x);
    float ne=texture2D(paint,uv+diag).r-texture2D(paint,uv-diag).r;
    float se=texture2D(paint,uv+vec2(px.x,-px.x)).r-texture2D(paint,uv-vec2(px.x,-px.x)).r;
    vec2 grad=edge1*.20+vec2(ne+se,ne-se)*.14+edge3*.39;
    vec3 wrinkle=texture2D(leafTex,uv*1.86+.07).rgb;
    float crease=wrinkle.g-.49;
    vec2 dent=vec2(crease,texture2D(leafTex,uv.yx*1.37).g-.51);
    vec3 metallicN=normalize(n-vec3(grad.x,0.,grad.y)+vec3(dent.x,.0,dent.y)*mix(.94,.055,m.b));
    vec3 rr=reflect(-eye,metallicN);
    float along=dot(rr,normalize(vec3(.8,.24,-.58)))+.10*sin(t*.96);
    float bright=lobe(along-.22,90.)+.65*lobe(along+.6,43.);
    float room=.16+.47*smoothstep(-.75,.9,rr.z)+.17*lobe(along-.08,18.);
    float paneLine=smoothstep(.00,.044,.108-abs(along+.22));
    float hairline=.84*lobe(along+.12,1250.)+.56*lobe(along-.42,680.);
    vec3 wet=vec3(.13,.012,.004)*(.51+room)+vec3(.18,.105,.061)*(bright+.4*paneLine);
    body=mix(body,wet,m.r);
    // Warm light reflected from the table, a narrow white window, and darker
    // creases. Polishing flattens microfacets; the foil keeps its own grain.
    vec3 low=vec3(.13,.041,.006);
    vec3 metal=vec3(1.,.545,.096);
    vec3 mirror=vec3(1.,.865,.54);
    float luma=clamp(.14+wrinkle.g*.92+.19*crease+.18*(fleck-.5),.03,1.);
    vec3 raw=mix(low,wrinkle*vec3(1.13,.95,.64),luma)*(.48+room);
    raw+=mirror*max(0.,bright+.85*crease-.20)*.70;
    vec3 burnished=mix(low,metal,clamp(.16+.89*room+crease*.29-.28*length(grad),.0,1.));
    burnished+=mirror*(bright*.61+paneLine*.72+hairline*.49);
    burnished*=.978+.048*fleck;
    vec3 gold=mix(raw,burnished,m.b)*(.58+.42*smoothstep(.1,.96,m.r));
    if(ceremony>=0.){
     // Only deposited gold picks up the narrow moving strip of light.
     float path=p.x*.85-p.y*.43;
     float sweep=lobe(path+1.4-1.28*ceremony,46.);
     float spec=lobe(path-.70*sin(ceremony*1.66)-.14,430.);
     gold*=1.12;
     gold+=vec3(1.,.56,.12)*(1.60*sweep+.32*spec);
     gold+=vec3(.12,.062,.013)*m.b;
     gold+=vec3(1.65,.94,.21)*lobe(ceremony-2.245,46.)*(.61+.39*m.b);
    }
    body=mix(body,gold,m.g);
    if(m.a>.002){
     // Sparse folded chips with irregular sizes and directions between fine dust.
     vec2 grid=uv*96.;
     vec2 cell=floor(grid);
     float s1=grain(cell),s2=grain(cell+31.);
     vec2 d=fract(grid)-.5+(vec2(s1,s2)-.5)*.26;
     vec2 f=mat2(cos(8.*s2),sin(8.*s2),-sin(8.*s2),cos(8.*s2))*d;
     float jag=max(abs(f.x)*1.37,abs(f.y+f.x*.36));
     float chip=(1.-smoothstep(.242,.352,jag+.045*fleck))*step(.73,s1);
     float spark=grain(floor(uv*360.));
     float grainMask=.13+smoothstep(.76,.99,spark)*.72;
     vec3 chipTint=mix(low,metal,clamp(.24+.64*s2+crease,.0,1.));
     chipTint+=mirror*(.33+.64*step(.02,f.x))*lobe(s2+.2*sin(t+7.*s1)-.68,21.);
     body=mix(body,chipTint,m.a*max(chip,grainMask));
    }
   }
   if(ceremony>=0.){
    float rim=smoothstep(.967,1.,r)*(.47+.53*pow(abs(ref.y),2.));
    float edgeLight=.26+.68*lobe(dot(p,vec2(.59,.81))-.72*sin(ceremony*1.6),14.);
    body+=rim*edgeLight*vec3(2.1,1.32,.40);
   }
   body+=.065*picked;
   gl_FragColor=vec4(body,1.);
   #include <colorspace_fragment>
 }`,b_=`
 varying vec3 local,world;
 varying mat3 rotation;
 void main(){
  local=position;
  rotation=mat3(modelMatrix);
  world=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`;function y_(i,e){const t=new oh,n=[];function a(R){let x,A;n.push(new Promise((U,D)=>{x=U,A=D}));const P=t.load(R,x,void 0,A);return P.colorSpace=en,P}const r=a(fu),s=a(hu),o=a(v_),c=a(x_);c.wrapS=c.wrapT=pr,i.background=o,i.userData.ready=Promise.all(n);const l=new Mr(e().layer,ze,ze),h=new Mr(e().plan.crackMask,ze,ze,Cr);for(const R of[l,h])R.magFilter=R.minFilter=kt,R.needsUpdate=!0;const p=new Dn({color:13347715,roughness:.66,side:Ht}),u=new bi({color:1574912,transparent:!0,opacity:.16,depthWrite:!1,side:Ht});function f(R,x,A){const P=M_(R,x),U=new Nt,D=new on({uniforms:{ceremony:{value:-1},leafTex:{value:c},paint:{value:l},breaks:{value:h},atlas:{value:r},extras:{value:s},t:{value:0},tile:{value:0},picked:{value:0},joined:{value:0},intact:{value:0}},vertexShader:b_,fragmentShader:S_,side:Ht}),z=new dt(P.top,D),I=new dt(P.wall,p);U.add(z,I);const B=new Nt;for(let q=0;q<7;q++){const j=new dt(P.top,u);j.position.set(.006+q*.011,-.066,.01+.014*q),j.scale.set(1+.011*q,.002,1+.012*q),B.add(j)}U.scale.setScalar(.998),i.add(B,U),z.userData.id=A;function J(){i.remove(U,B),D.dispose(),P.top.dispose(),P.wall.dispose()}return{top:z,group:U,shadeGroup:B,u:D.uniforms,dispose:J}}const _=f(It,Array.from({length:200},(R,x)=>_a(Math.PI*x/100)),-1);_.group.scale.setScalar(1);const v=[];function m(){for(const R of v)R.dispose();v.length=0;for(const[R,x]of e().plan.pieces.entries())v.push(f(x.center,x.edge,R));h.image.data=e().plan.crackMask,h.needsUpdate=!0}const d=new dt(new Lr(.991,1.005,150),new bi({color:16769709,opacity:.45,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=-.023,i.add(d);const b=R=>{_.group.visible=_.shadeGroup.visible=R,_.u.intact.value=R?1:0,_.u.tile.value=e().vessel,d.visible=!R&&!e().assembled;for(const x of v)x.group.visible=x.shadeGroup.visible=!R};function C(R,x,A,P){T(R,zo(x,e().plan.pieces[R].center),A,P)}const y=()=>{l.image.data=e().layer,l.needsUpdate=!0},T=(R,x,A,P)=>{const{group:U,shadeGroup:D,u:z}=v[R],I=e().layout[R];U.position.set(x.x,A,x.z),D.position.set(x.x+A*.32,-.002,x.z+A*.32),z.picked.value=P?1:0,z.tile.value=I.tile,z.joined.value=I.fit?1:0};return{pieces3:v,rebuild:m,intact:b,position:C,change:y,update:R=>{_.u.t.value=R;for(const{u:x}of v)x.t.value=R},desk:o}}function E_(i){const e=new Nt,t=[new Nt,new Nt,new Nt,new Nt],n=new Map;function a(_,v,m,d,b,C,y=0){n.has(C)||n.set(C,new Dn({color:C,metalness:y,roughness:.32}));const T=new dt(new br(b,d,m,24),n.get(C));return T.position.y=v+m*.5,t[_].add(T),T}a(1,0,.16,.004,.026,5447690),a(1,.16,.044,.026,.02,12683843,.63),a(1,.204,1.52,.019,.031,9183508),a(1,.3,.01,.022,.022,16757860,.7);const r=new Dn({color:13869403,roughness:.48,side:Ht});r.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   diffuseColor.rgb*=.94+.075*sin(vTube.x*387.+.33*sin(vTube.y*9.))+.047*sin(1197.*vTube.x);
  `),_.vertexShader=`varying vec2 vTube;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTube=uv;`),_.fragmentShader=`varying vec2 vTube;
`+_.fragmentShader};const s=new dt(new Rr([[.058,.34],[.057,.337],[.056,.213],[.058,.208],[.068,.206],[.073,.212],[.074,1.95],[0,1.95]].map(([_,v])=>new Ne(_,v)),32),r);t[2].add(s),a(2,.234,.003,.057,.057,4071693),a(2,.34,.026,.076,.076,8799508),a(2,.37,.007,.076,.076,14788951,.48),a(2,.933,.016,.076,.076,8406297),a(3,.026,.243,.117,.055,15390125);const o=new Sr(new br(.0024,.0038,1,4),new Dn({roughness:.85}),240),c=new St,l=new Ge;for(let _=0;_<o.count;_++){const v=_*2.4,m=.089+.044*Math.sqrt(_/o.count),d=.249+.018*Math.sin(_*47),b=new G(m*Math.cos(v),.26-d,m*Math.sin(v)),C=new G(.052*Math.cos(v),.26,.052*Math.sin(v));c.position.lerpVectors(b,C,.5),c.scale.y=b.distanceTo(C),c.quaternion.setFromUnitVectors(new G(0,1,0),C.sub(b).normalize()),c.updateMatrix(),o.setMatrixAt(_,c.matrix),o.setColorAt(_,l.set(16770233).multiplyScalar(.4+.58*(.5+.5*Math.cos(27*_))))}t[3].add(o),a(3,.269,.12,.059,.065,6958100),a(3,.372,.023,.067,.067,13411680,.51),a(3,.39,1.78,.062,.053,4662295);const h=new G(0,1,0);for(let _=1;_<4;_++){const v=t[_];v.quaternion.setFromUnitVectors(h,new G(1,_===2?.62:.98,_===2?-.82:.72).normalize()),e.add(v)}const p=new wt;p.setAttribute("position",new gt([-.7,0,-.65,.35,.1,-.86,.08,.45,.19,.35,.1,-.86,.84,.05,.12,.08,.45,.19,.84,.05,.12,.32,-.09,.73,.08,.45,.19,.32,-.09,.73,-.93,0,.46,.08,.45,.19,-.93,0,.46,-.7,0,-.65,.08,.45,.19],3)),p.computeVertexNormals();const u=new Sr(p,new Dn({color:16759872,emissive:7614985,roughness:.23,metalness:.37,side:Ht}),72);u.frustumCulled=!1,e.add(u),i.add(e),e.visible=!1;const f=new St;return(_,v,m)=>{if(!v||!_){e.visible=!1;return}if(e.visible=!0,e.position.copy(po(v,.006)),t.forEach((d,b)=>{d.visible=b===_}),u.visible=_===2,u.visible){for(let d=0;d<u.count;d++){const b=(d*.618+m*(1.85+.34*Math.sin(d*3)))%1,C=d*39.37,y=(.012+.113*b)*(.78+.21*Math.sin(d*2.6)),T=.14*(1-b)+y*Math.cos(C+b*1.2),E=-.11*(1-b)+y*Math.sin(C+b*.82);f.position.set(T,.104*(1-b*b)+.016*Math.sin(b*3.14),E),f.rotation.set(C+m*7,.8*C+m*11,2*C-b*4),f.scale.setScalar((.004+.014*(d*.41%1)**2)*Math.min(1,8*(1-b))),f.updateMatrix(),u.setMatrixAt(d,f.matrix)}u.instanceMatrix.needsUpdate=!0}}}function A_(i){const e=new Nt,t=new Nt,n=new Nt,a=new Dn({color:13211474,roughness:.29,metalness:.57}),r=new Dn({color:6825747,roughness:.46}),s=new Dn({color:14261075,roughness:.48});s.onBeforeCompile=u=>{u.vertexShader=`varying vec3 wood;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wood=position;`),u.fragmentShader=`varying vec3 wood;
`+u.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float ring=length(wood.xz+vec2(.053,.084))+.003*sin(wood.y*17.+wood.x*8.);
    diffuseColor.rgb*=.90+.06*sin(ring*550.)+.08*sin(ring*203.)-.14*pow(.5+.5*sin(ring*233.),9.);
  `)};function o(u,f){const _=new dt(new Rr(u.map(v=>new Ne(v[0],v[1])),40),f);return t.add(_),_}o([[0,0],[.104,0],[.119,.013],[.126,.03],[.124,.072],[.115,.12],[.115,.283],[.127,.34],[.125,.384],[.111,.399],[0,.399]],s);for(const u of[.085,.298])o([[.118,u],[.125,u+.004],[.125,u+.022],[.116,u+.027]],a);function c(u,f){const _=o(u,f);_.rotation.z=-Math.PI/2,_.position.y=.2}c([[0,-.13],[.042,-.13],[.041,.2],[.032,.56],[.04,.84],[.04,1.4],[0,1.4]],s),c([[.038,.72],[.047,.75],[.052,1.33],[.061,1.36],[.056,1.405],[0,1.405]],r),c([[.044,.73],[.048,.735],[.048,.794],[.044,.798]],a),c([[.043,.116],[.054,.122],[.05,.157],[.04,.162]],a);const l=new Nt,h=new Nt;for(let u=0;u<5;u++){const f=new dt(new Do(.068+u*.021,40),new bi({color:2558982,transparent:!0,opacity:.133,depthWrite:!1}));f.rotation.x=-Math.PI/2,l.add(f)}const p=new dt(new Lr(.056,.066,36),new bi({color:16768637,side:Ht}));return p.rotation.x=-Math.PI/2,h.add(p),l.add(h),e.rotation.y=-.65,n.position.set(1.21,.2,0),t.position.set(-1.21,-.2,0),n.add(t),e.add(n),i.add(e,l),(u,f,_,v)=>{if(e.visible=l.visible=u,!u)return;const m=yi(f);e.position.set(f.x,m+.003,f.z),n.rotation.z=-Math.max(0,_)*.82,l.position.set(f.x,m+.006,f.z);const d=y=>yi(y),b=d({x:f.x-.01,z:f.z})-d({x:f.x+.01,z:f.z}),C=d({x:f.x,z:f.z-.01})-d({x:f.x,z:f.z+.01});l.quaternion.setFromUnitVectors(new G(0,1,0),new G(b,.02,C).normalize()),h.visible=v,h.scale.setScalar(.93+_*.65)}}const gu={ja:["皿をタップして割る。長押しで細かく","打つ場所を決めて指を離す","離すと強打！","絵を合わせて破片をドラッグ","金箔代","査定額","収支"],ko:["접시를 톡！ 길게 누르면 잘게 깨져요","끌어 조준하고 손을 떼세요","손을 떼면 세게 쳐요","그림에 맞춰 조각을 끌어 놓으세요","금박값","감정가","손익"],en:["Tap to break. Hold for more pieces","Drag to aim, release to strike","Release for a big hit","Drag the pieces to restore the picture","Gold leaf","Appraisal","Net"],fr:["Touche pour casser. Maintiens pour plus de morceaux","Vise et relâche pour frapper","Relâche pour frapper fort","Glisse les morceaux pour réunir le motif","Or","Estimation","Bilan"],it:["Tocca per rompere. Tieni premuto per più pezzi","Mira e rilascia","Rilascia per colpire forte","Trascina i pezzi al loro posto","Oro","Stima","Saldo"],de:["Tippen zum Zerbrechen. Halten für mehr Teile","Zielen und loslassen","Für einen kräftigen Schlag loslassen","Ziehe die Teile an ihren Platz","Blattgold","Schätzwert","Saldo"],es:["Toca para romper. Mantén para más piezas","Apunta y suelta","Suelta para golpear fuerte","Arrastra las piezas para encajarlas","Oro","Tasación","Saldo"],tr:["Kırmak için dokun. Daha çok parça için basılı tut","Hedefle ve bırak","Sert vurmak için bırak","Parçaları yerine sürükle","Altın","Değer","Bakiye"],"pt-BR":["Toque para quebrar. Segure para mais peças","Mire e solte","Solte para bater forte","Arraste as peças para encaixar","Ouro","Avaliação","Saldo"],"zh-CN":["轻点敲碎。按得越久碎片越多","拖动瞄准，松手敲碎","松手重击","对齐图案，拖动拼合","金箔费","估价","盈亏"],ru:["Коснись, чтобы разбить. Удержи для мелких осколков","Прицелься и отпусти","Отпусти для сильного удара","Перетащи осколки на свои места","Золото","Оценка","Итог"]},Ms=(i,e)=>gu[i][e];function Ea(i,e,t=!1){const n=Math.abs(e).toLocaleString("en-US"),a=i==="ja"?n+"円":i==="ko"?n+"엔":i==="zh-CN"?n+"日元":"¥"+n;return(e<0?"−":t&&e>0?"+":"")+a}function _u(i,e,t){const[,,,,n,a,r]=gu[i];return{leaf:n,label:a,net:r,amount:Ea(i,e),expense:Ea(i,-t),balance:Ea(i,e-t,!0)}}const T_=""+new URL("sweep-fS9Lj9mF.mp3",import.meta.url).href,w_=""+new URL("wood-yMK80ZhC.mp3",import.meta.url).href,C_=""+new URL("struck-DpVkQFxj.mp3",import.meta.url).href,R_=""+new URL("shine-YYP_VlYi.mp3",import.meta.url).href,P_=""+new URL("high-C-AvQnyI.mp3",import.meta.url).href,Mc={sweep:T_,wood:w_,bell:C_,glass:R_,deep:P_},Fr=2.2;async function L_(i,e){await Promise.all(Object.keys(Mc).map(async t=>{try{const n=await fetch(Mc[t]);if(!n.ok)return;e[t]=await i.decodeAudioData(await n.arrayBuffer())}catch{}}))}function D_(i,e,t=!1){const n=i.currentTime+.018,a=i.createGain(),r=[];a.gain.value=.72,a.connect(i.destination);const s=(l,h,p,u)=>{if(!e[l])return;const f=i.createBufferSource(),_=i.createGain();f.buffer=e[l],f.playbackRate.value=u,_.gain.value=p,f.connect(_).connect(a),r.push(f),f.start(n+h)},o=(l,h,p,u)=>{for(const[f,_]of[[1,1],[2.73,.24],[4.13,.105]]){const v=i.createOscillator(),m=i.createGain(),d=n+l;v.frequency.value=h*f,m.gain.value=0,m.gain.setValueAtTime(0,d),m.gain.linearRampToValueAtTime(p*_,d+.004),m.gain.exponentialRampToValueAtTime(1e-5,d+u/Math.sqrt(f)),v.connect(m).connect(a),r.push(v),v.start(d),v.stop(d+u+.012)}},c=t?0:Fr;if(!t){s("sweep",0,.22,.58),s("deep",.04,.2,.78),s("glass",.53,.2,1.35),o(.55,1925,.056,1.05),o(.93,2760,.032,.68),o(1.32,2248,.035,.82);for(let l=0;l<10;l++)s("wood",.88+l*.084+l*l*.004,.088+l*.005,1.95-l*.065);s("sweep",c-.31,.085,.82)}return s("wood",c,.63,.68),s("bell",c+.016,.4,1.16),s("glass",c+.046,.16,.91),o(c+.025,891,.077,2.04),o(c+.062,1785,.037,1.5),o(c+.158,3198,.021,1.45),()=>{const l=i.currentTime;a.gain.setTargetAtTime(0,l,.008);for(const h of r)h.stop(l+.045)}}function I_(i){let e=!1,t;const n={},a=()=>{const s=i();!s||e||(e=!0,L_(s,n))},r=()=>{t?.(),t=void 0};return{prepare:a,silence:r,play(s){r();const o=i();o&&o.state==="running"&&!document.hidden&&(t=D_(o,n,s))},update(){t&&!i()&&r()}}}const mo=ri.clamp,va=i=>1-Math.pow(1-mo(i,0,1),3),xn=i=>{const e=Math.sin(i*8.959+92.113)*47459.5;return e-Math.floor(e)},Sc=Math.PI*2;function U_(i){const e=va(i/2.85),t=va((i-2.25)/3),n=-2.17*(1-e)+.12*Math.sin(1.69*i)*Math.exp(-.54*i)+t*.125*Math.sin((i-2.4)*.785),a=.301+.66*(1-va(i/2.63))+.052*t*Math.sin(i*.72);return{azimuth:n,tilt:a,span:2.34+.51*(1-va(i/1.9))-.051*Math.exp(-(((i-Fr)/.21)**2))}}function N_(i){const n=new wt,a=new sn(new Float32Array(312),3),r=new sn(new Float32Array(104),1);n.setAttribute("position",a),n.setAttribute("mode",r);for(let p=18;p<104;p++){const u=xn(p)*Sc,f=1.07+xn(p+132)*.69;a.setXYZ(p,f*Math.cos(u),.05+xn(p+112)*.5,f*Math.sin(u)),r.setX(p,2+xn(p+311))}const s={value:0},o={value:0},c=new on({uniforms:{phase:s,size:o},transparent:!0,depthWrite:!1,vertexShader:`
  attribute float mode;
  uniform float phase,size;
  varying float fade,kind,tint;
  void main(){
   vec3 p=position;
   kind=mode;tint=fract(mode*83.);
   float seed=fract(mode*11.76);
   if(mode<1.){
    float pass=1.28*phase-1.4-dot(p.xz,vec2(.85,-.43));
    float spec=pow(max(0.,cos(phase*(1.5+seed*1.34)+44.*mode)),24.);
    fade=mode<0.?0.:max(exp(-pass*pass*39.),spec*(.46+.53*seed));
    float center=1.-step(.0001,mode);
    float pulse=exp(-pow(abs(phase-2.26)*6.,2.));
    if(mode>=0.)fade=max(fade,pulse*(center+.61*step(.77,seed)));
    gl_PointSize=max(1.,size*(.05+.12*fade+.04*seed+.155*center*pulse));
   }else{
    p.z+=.10*sin(phase*.59+77.*mode);
    p.x+=.095*cos(phase*.88+53.*mode);
    fade=(.11+.62*pow(.5+.5*cos(phase*2.+83.*mode),4.))*(.28+seed*.6);
    gl_PointSize=max(1.,size*(.012+.093*pow(tint,4.)));
   }
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,fragmentShader:`
  varying float fade,kind,tint;
  void main(){
   vec2 q=gl_PointCoord*2.-1.;
   float r=length(q);
   if(r>=1.||fade<.002)discard;
   vec3 sun=vec3(1.,.66,.16);
   if(kind>1.){
    float iris=1.-smoothstep(.31,.98,r);
    gl_FragColor=vec4(mix(sun,vec3(1.,.85,.49),tint),fade*iris);
   }else{
    q=mat2(.94,.342,-.342,.94)*q;
    float ray=pow(max(0.,1.-min(abs(q.x),abs(q.y))*24.),3.)*pow(1.-r,1.85);
    float hot=exp(-r*r*68.)+ray*2.1;
    if(kind==0.)hot+=exp(-r*r*24.)*.44+pow(max(0.,1.-abs(abs(q.x)-abs(q.y))*34.),3.)*pow(1.-r,4.)*.92;
    gl_FragColor=vec4(mix(sun,vec3(1.,1.,.94),clamp(hot*1.75,0.,1.)),clamp((hot+.52*exp(-r*r*6.))*fade,0.,1.));
   }
  }`}),l=new Kd(n,c);i.add(l),l.frustumCulled=!1,l.renderOrder=5;const h=new Ne;return l.onBeforeRender=p=>{p.getDrawingBufferSize(h),o.value=Math.min(h.x,h.y)},{step(p){s.value=p},link(p){const u=[];let f=1,_=-1;for(let d=0;d<ze*ze;d++)if(p.layer[d*4+1]>145){const b=((d%ze+.5)*2/ze-1)**2+((Math.floor(d/ze)+.5)*2/ze-1)**2;b<f&&(f=b,_=d),d%2||u.push(d)}let v=0;function m(d,b){const C={x:d,z:b};a.setXYZ(v,d,yi(C)+.016,b),r.setX(v,xn(v+30)),v++}_>=0&&m((_%ze+.5)*2/ze-1,(Math.floor(_/ze)+.5)*2/ze-1);for(let d=0;d<4;d++){const b=(.17+.25*d)*Sc;m(.988*Math.cos(b),.988*Math.sin(b))}for(let d=0;d<110&&v<18&&u.length;d++){const b=u[Math.floor(xn(d+1)*u.length)],C=(b%ze+.5)*2/ze-1,y=(Math.floor(b/ze)+.5)*2/ze-1;let T=C*C+y*y<.97;for(let E=0;T&&E<v;E++)T=(C-a.getX(E))**2+(y-a.getZ(E))**2>.031;T&&m(C,y)}for(let d=v;d<18;d++)r.setX(d,-1);a.needsUpdate=r.needsUpdate=!0}}}function F_(i){const e=new wt;e.setAttribute("position",new gt([-.9,0,-.66,.3,.25,-1,.98,0,.17,-.9,0,-.66,.98,0,.17,-.19,.49,.92],3));const t=new Sr(e,new bi({side:Ht}),86);t.frustumCulled=!1,i.add(t);const n=new St,a=new Ge,r=new Ge(10968078),s=new Ge(16772250);return o=>{for(let c=0;c<t.count;c++){const l=xn(c+79),h=c*2.4,p=c>=36,u=o-Fr-.27*l,f=p?u/1.81:(o*(.09+l*.08)+xn(134+c))%1;if(f<0||f>=1)n.scale.setScalar(0);else{const _=p?.91+(.38+xn(15+c)*.62)*va(f):1.06+.4*xn(c+2),v=p?.74*f*f:0,m=h+o*(p?.1:.048)+.05*Math.sin(o*1.41+c);n.position.set(_*Math.cos(m),.08+Math.sin(f*Math.PI)*.39,_*Math.sin(m)+v),n.rotation.set(h+o*(2.1+l*2),o*4.18+c,o*1.52+21*c);const d=(.005+.018*xn(45+c))*Math.min(1,f*12,(1-f)*4);n.scale.set(d,.8*d,d*(.61+l)),t.setColorAt(c,a.copy(r).lerp(s,.55+.45*Math.sin(6.11*o+h)))}n.updateMatrix(),t.setMatrixAt(c,n.matrix)}t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function k_(i,e,t,n){const a=new Nt;a.visible=!1,i.add(a);const r=N_(a),s=F_(a),o=I_(n);let c,l=1,h=0,p=0,u=-1/0,f=!1,_=0,v,m=0,d=0,b=()=>{},C=0;const y=(A,P)=>{if(c=A,l=P,!a.visible)return!1;const{azimuth:U,tilt:D,span:z}=U_(p),I=U+_,B=5.8,J=Math.max(2.31,z/P);return A.aspect=P,A.fov=ri.radToDeg(2*Math.atan(J/(2*B))),A.position.set(B*Math.sin(D)*Math.sin(I),.165+B*Math.cos(D),B*Math.sin(D)*Math.cos(I)),A.lookAt(0,.165,0),A.updateProjectionMatrix(),A.updateMatrixWorld(),!0};return{bind:(A,P)=>{const U=A.closest("main"),D=U.querySelector(".stage"),z=D.querySelector(".board"),I=A.querySelector("#rank");D.append(I);const B=A.querySelector(".yobi-account b"),J=document.createElement("span"),q=document.createElement("span");B.replaceChildren(J,q);const j=P==="ja"?"円":P==="ko"?"엔":P==="zh-CN"?"日元":"";q.textContent=j;let Y=-1;b=Ce=>{const Re=Math.round(C*Ce);Y!==Re&&(J.textContent=Ea(P,Re).replace(j,""),Y=Re)},z.addEventListener("pointerdown",Ce=>{!a.visible||v!==void 0||(Ce.preventDefault(),v=Ce.pointerId,m=Ce.clientX,d=_,z.setPointerCapture(v))}),z.addEventListener("pointermove",Ce=>{Ce.pointerId===v&&(_=d+(Ce.clientX-m)/Math.max(1,z.clientWidth)*4.55,u=-1/0)}),z.addEventListener("lostpointercapture",Ce=>{v===Ce.pointerId&&(v=void 0)}),document.addEventListener("visibilitychange",()=>{document.hidden&&o.silence()}),U.querySelector("#sound")?.addEventListener("click",()=>o.update()),z.addEventListener("pointerup",o.prepare),z.addEventListener("keyup",o.prepare);const ee=A.querySelector(".yobi-account"),ie=ee.querySelector("small"),ue=document.createElement("span"),ve=document.createElement("span");return ie.replaceChildren(ue,ve),()=>{const Ce=t(),Re=_u(P,Ce.valuation,Ce.leafCost);ee.querySelector("span").textContent=Re.label,ue.textContent=Re.leaf+"  "+Re.expense,ve.textContent=Re.net+"  "+Re.balance,B.setAttribute("aria-label",Re.amount),ve.toggleAttribute("data-loss",Ce.proceeds<0)}},view:y,open:()=>{f=window.matchMedia("(prefers-reduced-motion: reduce)").matches,a.visible=!0,i.background=null,_=0,p=f?3:0,u=-1/0,C=t().valuation,r.link(t());for(const A of e.pieces3)A.shadeGroup.visible=!1;h=performance.now(),o.play(f)},draw:A=>{if(!a.visible||!c)return!1;const P=6.4;if((f||p>=P)&&u!==-1/0||A-u<(p<4?30:49))return!1;if(u=A,p=f?3:mo((A-h)/1e3,0,P),p<2.65){const U=mo((p-.68)/(Fr-.68),0,1);b(1-(1-U)**1.62)}else b(1);y(c,l),r.step(p),s(p),e.update(p);for(const U of e.pieces3)U.u.ceremony.value=p;return!0},close:()=>{o.silence(),a.visible=!1,i.background=e.desk,v=void 0;for(const A of e.pieces3)A.u.ceremony.value=-1,A.shadeGroup.visible=!0},silence:o.silence}}const mi=ri.clamp;function O_(i,e){let t=new xs,n=0,a=()=>{};const r=y_(i,()=>t),s=E_(i),o=new Zc,c=new Ne,l=new G,h=new Cn(new G(0,1,0),0),p=A_(i),u=[];let f,_=!0,v=!1,m=0,d=-1,b=0,C={x:.2,z:.02},y={x:1.61,z:2.1},T=!1;const E=()=>!_&&b<=0,R=()=>E()&&t.assembled;let x,A=1,P=1,U=It,D=0,z=0,I=1,B=0,J=It,q=-1,j=It,Y=It,ee=!1,ie,ue=!1,ve=It,Ce=!1,Re=!1,Be=!1,Z=()=>{},ne=()=>{},me,Le=!1;function fe(){if(me===void 0)return;const w=performance.now();!document.hidden&&!Be&&t.flow((w-me)/1e3),me=w,ne()}let De=()=>{},pt=-1;const Ie=k_(i,r,()=>t,()=>De());function Fe(w){const L=De();if(!L||L.state!=="running")return;const O=L.currentTime;if(w===0){for(const ce of[1080,2760,4230]){const oe=L.createOscillator(),se=L.createGain();oe.frequency.value=ce,se.gain.setValueAtTime(.025*(1080/ce),O),se.gain.exponentialRampToValueAtTime(1e-4,O+.23),oe.connect(se).connect(L.destination),oe.start(),oe.stop(O+.25)}return}if(O-pt<.066)return;pt=O;const X=L.createBuffer(1,Math.ceil(L.sampleRate*.11),L.sampleRate),Q=X.getChannelData(0);for(let ce=0;ce<Q.length;ce++)Q[ce]=(Math.random()-.5)*(w===2&&Math.random()>.15?.04:1);const H=L.createBufferSource(),$=L.createGain(),re=L.createBiquadFilter();H.buffer=X,re.type="bandpass",re.frequency.value=w===3?2950:w===2?5600:1300,$.gain.setValueAtTime(.001,O),$.gain.linearRampToValueAtTime(w===2?.108:.05,O+.015),$.gain.exponentialRampToValueAtTime(1e-4,O+.11),H.connect(re).connect($).connect(L.destination),H.start()}function Je(){const w=De();if(!w||w.state!=="running")return;const L=w.currentTime;for(let H=0;H<16;H++){const $=L+(H<4?0:.06+H%4*.028+Math.random()*.15),re=w.createOscillator(),ce=w.createGain(),oe=H?815+Math.random()*4430:163;re.frequency.setValueAtTime(oe,$),re.frequency.exponentialRampToValueAtTime(oe*(H?.972:.39),$+.055),ce.gain.setValueAtTime(H?.022:.092,$),ce.gain.exponentialRampToValueAtTime(1e-4,$+(H?.058+Math.random()*.18:.075)),re.connect(ce).connect(w.destination),re.start($),re.stop($+.26)}const O=w.createBuffer(1,Math.round(w.sampleRate*.08),w.sampleRate),X=O.getChannelData(0);for(let H=0;H<X.length;H++)X[H]=(Math.random()-.5)*.29*(1-H/X.length)**3;const Q=w.createBufferSource();Q.buffer=O,Q.connect(w.destination),Q.start(L)}function He(){const w=pu(C,m),L=Math.max(4.04,4.94*A);y={x:Math.min(2.26,L*.429),z:Math.min(2.31,L/A*.398)},m_(w.pieces,y),t=new xs(w,t.vessel),_=!1,d=-1,b=.76,r.rebuild(),u.splice(0,u.length,...r.pieces3.map(O=>O.top)),Je(),Re=!0,Z()}function Ve(){if(!x||Ie.view(x,A))return;const w=6.4,L=Math.max(4.94,4.04/A),O=Math.max(2.74,2.28/A),X=t.done?Math.max(2.32,2.28/A):(L+(O-L)*I)/P,Q=t.done?.36:.242,H=t.done?It:U,$=H.z-.037;x.aspect=A,x.fov=2*Math.atan(X*.5/w)*180/Math.PI,x.position.set(H.x,w*Math.cos(Q),$+w*Math.sin(Q)),x.lookAt(H.x,0,$),x.updateProjectionMatrix(),x.updateMatrixWorld();const re=r.desk,ce=852/1846;re.repeat.set(Math.min(1,A/ce),Math.min(1,ce/A)),re.offset.set((1-re.repeat.x)/2,1-re.repeat.y)}function ct(w){c.set(w.x,-w.z),o.setFromCamera(c,x)}function st(w){return h.constant=-w,o.ray.intersectPlane(h,l),{x:l.x,z:l.z}}function tt(w){ct(w);const L=st(.04);if(Math.hypot(L.x,L.z)>1.23)return;let O=L;for(let X=0;X<5;X++)O=st(Math.min(.235,yi(O)));return O}function nt(){const{pieces:w}=t.plan;r.intact(_);const L=Math.max(0,b-.51),O=d>=0?Math.min(1,d/.146):1,X=v||d>=0?.19+m*.86:.28+.055*Math.sin(3.8*D);if(p(_||L>0,C,_?X*Math.sin(O*Math.PI/2):(.25-L)*4.8,v),!_)for(let Q=0;Q<w.length;Q++){const H=t.layout[Q],$=w[Q],re=q===Q&&!H.fit;let ce=0,oe=H.at;if(b>0&&Q){const se=1-b/.76,be=1-(1-se)**3;oe=Zt($.center,H.at,be);const Pe=se<.69?se/.69:(se-.69)/.31;ce=Math.sin(Math.PI*Pe)*(se<.69?.32+.16*m:.063)}else re&&(ce=ee?.025:.22,oe=Y);r.position(Q,oe,ce,re&&ee)}Re&&(r.change(),Re=!1),r.update(D),s(t.tool,ie,D)}function F(){P=1,U=It,Ve()}function vt(){if(!(t.active||t.done||Be)&&E()){if(!t.undoable){t.layout.slice(1).some(w=>w.fit)||(n=t.vessel,g.reset(0));return}t.undo(),M()}}function Ke(w){t.active||t.done||Be||!E()||w&&!t.assembled||(t.tool=w,Z(),nt())}function M(){me=void 0,!R()&&P!==1&&F(),q=-1,ue=ee=!1,ie=void 0,Re=!0,nt(),Z()}const g={showcase:Ie,attachAudio(w){De=w},frameView(w,L){x=w,A=L,Ve()},reset(){a(),t=new xs(void 0,n),n=0,Ce=v=!1,_=!0,f=void 0,m=b=0,d=-1,C={x:.2,z:.02},I=1,z=D=0,F(),M()},input(w,L){if(!x||t.done||(Be||Ce)&&w!=="cancel")return;const O={x:L.fingerX??L.x,z:L.fingerZ??L.z};if(_){if(d>=0)return;if(w==="cancel"){v=!1,m=0;return}const X=tt(O);if(w==="down"){if(!X||rn(X,It)>1.025)return;v=!0,m=0}if(!v)return;if(X){const Q=tt(L),H=Q&&rn(Q,It)<1?Q:X;C=Zt(It,H,Math.min(1,.969/Math.max(.001,rn(H,It))))}w==="up"&&(f!==void 0&&(m=mi((performance.now()-f)/980,0,1)),d=.146,v=!1,f=void 0),nt();return}if(!(b>0)){if(w==="down"){J=O,ct(O),i.updateMatrixWorld();const X=o.intersectObjects(u,!1)[0]?.object.userData.id;if(P>1&&X===void 0&&rn(st(.1),It)>1.04){ue=!0,ve=U,j=st(0);return}if(!t.tool){if(X===void 0)return;q=X,T=!1;const Q=t.layout[X];j=st(.12),Y=Q.at}if(B=0,t.tool===1&&O.z!==L.z){const Q=tt(L),H=tt(O);H&&t.plan.nearCut(H)&&(!Q||!t.plan.nearCut(Q))&&(B=O.z-L.z)}t.begin()}if(ue){ct(O);const X=st(0);U=w==="cancel"?ve:{x:mi(U.x+j.x-X.x,-.64,.64),z:mi(U.z+j.z-X.z,-.68,.68)},w!=="down"&&w!=="move"&&(ue=!1),Ve();return}if(t.active){if(w==="cancel"){t.end(!0),M();return}if(q>=0){const X=t.layout[q],Q=t.plan.pieces[q];if(T=T||rn(J,O)>.036,X.fit)w==="up"&&!T&&t.assembled&&(t.pattern(q),e("touch"));else{ct(O);const H=f_(X.at,zo(st(.12),j)),$=rn(H,Q.center)<.207;if(ee=T&&$,Y=ee?Zt(Q.center,H,.08):H,w==="up"&&T)if(ee)t.fit(q),Fe(0);else{const re=mu(Q,y)(H);t.layout.some((oe,se)=>se!==q&&rn(oe.at,re)<.54)||t.place(q,re),Fe(3)}}}else{const X=tt({x:L.x,z:L.z+B});ie=X&&Math.hypot(X.x,X.z)<1.115?X:void 0,ie&&w!=="up"&&Fe(t.tool),fe(),t.stroke(ie),Re=!0,t.tool===2&&ie&&w!=="up"?me===void 0&&Le&&(me=performance.now()):me=void 0}w==="up"?(t.end(),M()):nt()}}},tick(w,L){Le?fe():t.flow(w),v&&(m=f===void 0?Math.min(1,m+w/.98):mi((performance.now()-f)/980,0,1)),d>=0&&(d-=w,d<=0&&He()),b>0&&(b=Math.max(0,b-w),b||Z()),!t.active&&!ue&&(I=ri.damp(I,_||t.assembled?1:0,9,w)),z+=w,L||(D+=z,z=0,Ve(),nt())},installReward(w,L,O,X){Le=!0;const Q=w.closest("main").querySelector(".board"),H=new Map;let $=1,re=1,ce=It;const oe=et=>{const Kt=Q.getBoundingClientRect();H.set(et.pointerId,{x:(et.clientX-Kt.left)/Kt.width*2-1,z:(et.clientY-Kt.top)/Kt.height*2-1});const Pt=[...H.values()];if(Pt.length!==2)return;const Dt=Pt[0],oi=Pt[1],aa=Math.max(.03,Math.hypot(Dt.x-oi.x,(Dt.z-oi.z)/A));Ce||(g.input("cancel",It),Ce=!0,$=aa,re=P,ct(Zt(Dt,oi,.5)),ce=st(.08)),P=mi(re*aa/$,1,2.55),Ve(),ct(Zt(Dt,oi,.5));const En=st(.08),Kn=1.11*(1-1/P);U={x:mi(U.x+ce.x-En.x,-Kn,Kn),z:mi(U.z+ce.z-En.z,-Kn,Kn)},Ve(),Z()};Q.addEventListener("pointerdown",et=>{_&&!v&&d<0&&(f=performance.now()),!(et.pointerType!=="touch"||!R()||t.done||Be)&&(Q.setPointerCapture(et.pointerId),oe(et))},!0),Q.addEventListener("pointermove",et=>{H.has(et.pointerId)&&oe(et)},!0);function se(et){H.delete(et.pointerId),H.size||(Ce=!1)}Q.addEventListener("pointerup",se,!0),Q.addEventListener("pointercancel",se,!0),Q.addEventListener("lostpointercapture",se,!0);const be=hr[L],Pe=w.querySelector(".play"),ke=w.closest("main").querySelector(".stage"),N=document.createElement("div"),de=document.createElement("div");de.className="yobi-kit",N.className="yobi-actions",ke.append(N),Pe.prepend(de);function te(et,Kt,Pt){const Dt=document.createElement("button");return Dt.type="button",Dt.textContent=Kt,et.append(Dt),Dt.onclick=()=>{t.active||Ce||Be||t.done||(Pt(),Z(),e("touch"))},Dt}const he=te(N,"↶",vt),pe=te(N,"＋",()=>{P>1?F():(P=1.65,Ve())});he.ariaLabel=be.undo,pe.ariaLabel=be.zoom;const ae=w.closest("main").querySelector("#sound");ae&&N.append(ae);const Te=document.createElement("div");Te.className="yobi-cost";const ye=document.createElement("span"),at=document.createElement("strong");ye.textContent=Ms(L,4),Te.append(ye,at),N.insertBefore(Te,ae);const $e=document.createElement("div");$e.className="yobi-account",$e.innerHTML="<span></span><b></b><small></small>",w.querySelector(".result-copy").after($e);const $t=Ie.bind(w,L);let Jt=-1;ne=()=>{Te.toggleAttribute("data-running",!!ie&&t.active&&t.tool===2);const et=t.leafCost;Jt!==et&&(at.textContent=Ea(L,-et),Jt=et)};const kr=be.tools.map((et,Kt)=>{const Pt=te(de,et,()=>Ke(Kt));return Pt.prepend(document.createElement("i")),Pt});Z=()=>{ne(),t.done&&$t(),w.closest("main").toggleAttribute("data-whole",_),he.disabled=!E()||!t.undoable&&t.layout.slice(1).some(Pt=>Pt.fit),pe.disabled=!R(),pe.textContent=P>1?"−":"＋",pe.setAttribute("aria-pressed",String(P>1));const et=t.level,Kt=t.assembled?et.ink<.72?1:et.gold<.68?2:et.shine<.6?3:4:0;kr.forEach((Pt,Dt)=>{Pt.disabled=!!Dt&&!t.assembled,Pt.setAttribute("aria-pressed",String(t.tool===Dt)),Pt.toggleAttribute("data-suggest",Kt===Dt&&t.tool!==Dt)}),w.querySelector("#advance").toggleAttribute("data-suggest",Kt===4)},X&&(a=h_(w,L,()=>t,et=>{et&&Ie.silence(),Be=et,O(et)},et=>{n=et,X()})),Z()},hint(w){const L=hr[w],O=t.level;return _?Ms(w,v?m>.8?2:1:0):t.assembled?P>1?L.move:t.tool?t.tool===1?L.ink:t.tool===2?L.dust:O.shine>.6?L.done:L.polish:L.pattern:Ms(w,3)},canAdvance:()=>R()&&!t.active&&!ue&&!Ce,finishLabel:w=>hr[w].photo,finish(){g.canAdvance?.()&&(t.done=!0,I=1,F(),M())},detail(w){const L=_u(w,t.valuation,t.leafCost);return L.label+" "+L.amount+" · "+L.net+" "+L.balance},singleAttemptFinished:()=>t.done,score:()=>t.score};return Object.assign(g,{select:Ke,undo:vt,getState:()=>t})}const z_=Object.freeze(Object.defineProperty({__proto__:null,createYobi:O_},Symbol.toStringTag,{value:"Module"}));
