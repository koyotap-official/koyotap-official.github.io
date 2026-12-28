const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cheese-CO-Li0SJ.js","./counter-CZav5_Qd.js","./watermelon-aJ95eEEj.js","./fridge-BO5uitJm.js","./RoundedBoxGeometry-BwztVcAb.js","./griddle-H5HylFJc.js","./cloth-DwdZNI8t.js","./cloth-surface-CdYh-Aso.js","./crane-tHNTpbPp.js","./BufferGeometryUtils-CrGdNkCS.js","./rapier.es-ByaTtX8I.js","./apple-ribbon-B0kUBBYZ.js","./festival-scoop-EjMDnVpR.js","./domino-path-Bze_etL_.js","./domino-terraces-CHSete6I.js","./tako-turn-WjhrgaUS.js","./cookie-cut-BKUwBjF_.js","./popcorn-catch-Bl4VHWqu.js","./paper-glider-D5mbWH0g.js","./eraser-sumo-B4ZeBnCb.js","./sparkler-drop-Bi3S7p7i.js","./snowball-run-kqFwJg5_.js","./cake-thirds-BHHlZqMc.js","./chimney-toss-Cp2adZ9W.js","./pup-fringe-B2K3hCHU.js","./maki-faces-DEBpoesg.js","./maki-material-D5QeAnSv.js","./panda-commute-D7C3KA7D.js","./handmade-reward-BsGdkIef.js","./niko-reward-offer-B1JFU-Ni.js","./handmade-reward-BC4LYX9i.css","./floss-bag-Bde4kbYm.js","./bun-buddies-DlJUiY6k.js","./pizza-alibi-DRDHEITE.js","./pizza-alibi-4glnqS4t.css","./fish-fib-DMNPR412.js","./fish-fib-Bb0b5Vmy.css","./moon-snap-CZWkfTdE.js","./moon-snap-CtlGUczn.css","./cat-nest-DBLbSLFp.js","./penguin-curling-E0iZWbEk.js","./daruma-strike-DxRRumP0.js","./bauble-balance-j78SpFU-.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();const fh="modulepreload",ph=function(i,e){return new URL(i,e).href},dl={},qe=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let c=function(u){return Promise.all(u.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const s=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");r=c(t.map(u=>{if(u=ph(u,n),u in dl)return;dl[u]=!0;const d=u.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!n)for(let M=s.length-1;M>=0;M--){const m=s[M];if(m.href===u&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":fh,d||(g.as="script"),g.crossOrigin="",g.href=u,l&&g.setAttribute("nonce",l),document.head.appendChild(g),d)return new Promise((M,m)=>{g.addEventListener("load",M),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return r.then(s=>{for(const o of s||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const To="186",mh=0,fl=1,gh=2,fr=1,qc=2,cr=3,gi=0,qt=1,Fn=2,Bn=0,pr=1,pl=2,ml=3,gl=4,_h=5,Vi=100,vh=101,xh=102,Sh=103,Mh=104,yh=200,bh=201,Eh=202,Ah=203,Yc=204,Kc=205,Th=206,wh=207,Rh=208,Ch=209,Ph=210,Lh=211,Dh=212,Ih=213,Nh=214,Rs=0,Cs=1,Ps=2,Sr=3,Ls=4,Ds=5,Is=6,Ns=7,wo=0,Uh=1,Fh=2,yn=0,Zc=1,Jc=2,$c=3,Ro=4,Qc=5,jc=6,eu=7,tu=300,_i=301,Yi=302,Ga=303,Va=304,Da=306,Us=1e3,On=1001,Fs=1002,Nt=1003,Oh=1004,Ir=1005,zt=1006,Ha=1007,pi=1008,Zt=1009,nu=1010,iu=1011,Mr=1012,Co=1013,En=1014,hn=1015,An=1016,Po=1017,Lo=1018,yr=1020,ru=35902,au=35899,su=1021,ou=1022,dn=1023,Gn=1026,mi=1027,Do=1028,Io=1029,vi=1030,No=1031,Uo=1033,fa=33776,pa=33777,ma=33778,ga=33779,Os=35840,ks=35841,Bs=35842,zs=35843,Gs=36196,Vs=37492,Hs=37496,Ws=37488,Xs=37489,Sa=37490,qs=37491,Ys=37808,Ks=37809,Zs=37810,Js=37811,$s=37812,Qs=37813,js=37814,eo=37815,to=37816,no=37817,io=37818,ro=37819,ao=37820,so=37821,oo=36492,lo=36494,co=36495,uo=36283,ho=36284,Ma=36285,fo=36286,kh=3200,ya=0,Bh=1,jn="",Qt="srgb",ba="srgb-linear",Ea="linear",ct="srgb",Wa=7680,zh=519,Gh=512,Vh=513,Hh=514,Fo=515,Wh=516,Xh=517,Oo=518,qh=519,Yh=35044,Iv=35048,_l="300 es",Mn=2e3,br=2001;function Kh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zh(){const i=Er("canvas");return i.style.display="block",i}const vl={};function xl(...i){const e="THREE."+i.shift();console.log(e,...i)}function lu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=lu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=lu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xi(...i){const e=i.join(" ");e in vl||(vl[e]=!0,Ve(...i))}function Jh(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const $h={[Rs]:Cs,[Ps]:Is,[Ls]:Ns,[Sr]:Ds,[Cs]:Rs,[Is]:Ps,[Ns]:Ls,[Ds]:Sr};class Si{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sl=1234567;const mr=Math.PI/180,Ar=180/Math.PI;function Mi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function ko(i,e){return(i%e+e)%e}function Qh(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function jh(i,e,t){return i!==e?(t-i)/(e-i):0}function gr(i,e,t){return(1-t)*i+t*e}function ed(i,e,t,n){return gr(i,e,1-Math.exp(-t*n))}function td(i,e=1){return e-Math.abs(ko(i,e*2)-e)}function nd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function id(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ad(i,e){return i+Math.random()*(e-i)}function sd(i){return i*(.5-Math.random())}function od(i){i!==void 0&&(Sl=i);let e=Sl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ld(i){return i*mr}function cd(i){return i*Ar}function ud(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function hd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fd(i,e,t,n,r){const a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),u=s((e+n)/2),d=a((e-n)/2),h=s((e-n)/2),p=a((n-e)/2),g=s((n-e)/2);switch(r){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*u,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Nr={DEG2RAD:mr,RAD2DEG:Ar,generateUUID:Mi,clamp:je,euclideanModulo:ko,mapLinear:Qh,inverseLerp:jh,lerp:gr,damp:ed,pingpong:td,smoothstep:nd,smootherstep:id,randInt:rd,randFloat:ad,randFloatSpread:sd,seededRandom:od,degToRad:ld,radToDeg:cd,isPowerOfTwo:ud,ceilPowerOfTwo:hd,floorPowerOfTwo:dd,setQuaternionFromProperEuler:fd,normalize:Wt,denormalize:Hi},$o=class $o{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$o.prototype.isVector2=!0;let ce=$o;class Ji{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],h=a[s+0],p=a[s+1],g=a[s+2],M=a[s+3];if(d!==M||l!==h||c!==p||u!==g){let m=l*h+c*p+u*g+d*M;m<0&&(h=-h,p=-p,g=-g,M=-M,m=-m);let f=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);f=Math.sin(f*S)/A,o=Math.sin(o*S)/A,l=l*f+h*o,c=c*f+p*o,u=u*f+g*o,d=d*f+M*o}else{l=l*f+h*o,c=c*f+p*o,u=u*f+g*o,d=d*f+M*o;const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,a,s){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=a[s],h=a[s+1],p=a[s+2],g=a[s+3];return e[t]=o*g+u*d+l*p-c*h,e[t+1]=l*g+u*h+c*d-o*p,e[t+2]=c*g+u*p+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(a/2),h=l(n/2),p=l(r/2),g=l(a/2);switch(s){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-n*c,this._z=a*u+s*c+n*l-r*o,this._w=s*u-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Qo=class Qo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),u=2*(o*t-a*r),d=2*(a*n-s*t);return this.x=t+l*c+s*d-o*u,this.y=n+l*u+o*c-a*d,this.z=r+l*d+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xa.copy(this).projectOnVector(e),this.sub(Xa)}reflect(e){return this.sub(Xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qo.prototype.isVector3=!0;let L=Qo;const Xa=new L,Ml=new Ji,jo=class jo{constructor(e,t,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],M=r[0],m=r[3],f=r[6],S=r[1],A=r[4],x=r[7],E=r[2],b=r[5],R=r[8];return a[0]=s*M+o*S+l*E,a[3]=s*m+o*A+l*b,a[6]=s*f+o*x+l*R,a[1]=c*M+u*S+d*E,a[4]=c*m+u*A+d*b,a[7]=c*f+u*x+d*R,a[2]=h*M+p*S+g*E,a[5]=h*m+p*A+g*b,a[8]=h*f+p*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-n*a*u+n*o*l+r*a*c-r*s*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*s-o*c,h=o*l-u*a,p=c*a-s*l,g=t*d+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=d*M,e[1]=(r*c-u*n)*M,e[2]=(o*n-r*s)*M,e[3]=h*M,e[4]=(u*t-r*l)*M,e[5]=(r*a-o*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(s*t-n*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qa.makeScale(e,t)),this}rotate(e){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};jo.prototype.isMatrix3=!0;let Xe=jo;const qa=new Xe,yl=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){const i={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ct&&(r.r=zn(r.r),r.g=zn(r.g),r.b=zn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ct&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jn?Ea:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Xi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Xi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ba]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:yl,fromXYZ:bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:yl,fromXYZ:bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}const it=pd();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ti;class md{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ti===void 0&&(Ti=Er("canvas")),Ti.width=e.width,Ti.height=e.height;const r=Ti.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ti}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Er("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=zn(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gd=0;class Bo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Ya(r[s].image)):a.push(Ya(r[s]))}else a=Ya(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?md.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}let _d=0;const Ka=new L;class Gt extends Si{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=On,r=On,a=zt,s=pi,o=dn,l=Zt,c=Gt.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Mi(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case Fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case Fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=tu;Gt.DEFAULT_ANISOTROPY=1;const el=class el{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],M=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,x=(p+1)/2,E=(f+1)/2,b=(u+h)/4,R=(d+M)/4,v=(g+m)/4;return A>x&&A>E?A<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(A),r=b/n,a=R/n):x>E?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=b/r,a=v/r):E<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(E),n=R/a,r=v/a),this.set(n,r,a,t),this}let S=Math.sqrt((m-g)*(m-g)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-M)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};el.prototype.isVector4=!0;let gt=el;class vd extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},a=new Gt(r),s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Bo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends vd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cu extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const La=class La{constructor(e,t,n,r,a,s,o,l,c,u,d,h,p,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,u,d,h,p,g,M,m)}set(e,t,n,r,a,s,o,l,c,u,d,h,p,g,M,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=a,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=M,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new La().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/wi.setFromMatrixColumn(e,0).length(),a=1/wi.setFromMatrixColumn(e,1).length(),s=1/wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const h=s*u,p=s*d,g=o*u,M=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=g+p*c,t[10]=s*l}else if(e.order==="YXZ"){const h=l*u,p=l*d,g=c*u,M=c*d;t[0]=h+M*o,t[4]=g*o-p,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-o,t[2]=p*o-g,t[6]=M+h*o,t[10]=s*l}else if(e.order==="ZXY"){const h=l*u,p=l*d,g=c*u,M=c*d;t[0]=h-M*o,t[4]=-s*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=s*u,t[9]=M-h*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const h=s*u,p=s*d,g=o*u,M=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+M,t[1]=l*d,t[5]=M*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const h=s*l,p=s*c,g=o*l,M=o*c;t[0]=l*u,t[4]=M-h*d,t[8]=g*d+p,t[1]=d,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-M*d}else if(e.order==="XZY"){const h=s*l,p=s*c,g=o*l,M=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+M,t[5]=s*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=M*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sd,e,Md)}lookAt(e,t,n){const r=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),qn.crossVectors(n,Yt),qn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),qn.crossVectors(n,Yt)),qn.normalize(),Ur.crossVectors(Yt,qn),r[0]=qn.x,r[4]=Ur.x,r[8]=Yt.x,r[1]=qn.y,r[5]=Ur.y,r[9]=Yt.y,r[2]=qn.z,r[6]=Ur.z,r[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],M=n[6],m=n[10],f=n[14],S=n[3],A=n[7],x=n[11],E=n[15],b=r[0],R=r[4],v=r[8],T=r[12],C=r[1],I=r[5],k=r[9],U=r[13],N=r[2],B=r[6],W=r[10],q=r[14],ne=r[3],H=r[7],K=r[11],ee=r[15];return a[0]=s*b+o*C+l*N+c*ne,a[4]=s*R+o*I+l*B+c*H,a[8]=s*v+o*k+l*W+c*K,a[12]=s*T+o*U+l*q+c*ee,a[1]=u*b+d*C+h*N+p*ne,a[5]=u*R+d*I+h*B+p*H,a[9]=u*v+d*k+h*W+p*K,a[13]=u*T+d*U+h*q+p*ee,a[2]=g*b+M*C+m*N+f*ne,a[6]=g*R+M*I+m*B+f*H,a[10]=g*v+M*k+m*W+f*K,a[14]=g*T+M*U+m*q+f*ee,a[3]=S*b+A*C+x*N+E*ne,a[7]=S*R+A*I+x*B+E*H,a[11]=S*v+A*k+x*W+E*K,a[15]=S*T+A*U+x*q+E*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],M=e[7],m=e[11],f=e[15],S=l*p-c*h,A=o*p-c*d,x=o*h-l*d,E=s*p-c*u,b=s*h-l*u,R=s*d-o*u;return t*(M*S-m*A+f*x)-n*(g*S-m*E+f*b)+r*(g*A-M*E+f*R)-a*(g*x-M*b+m*R)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-n*(a*u-o*l)+r*(a*c-s*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],M=e[13],m=e[14],f=e[15],S=t*o-n*s,A=t*l-r*s,x=t*c-a*s,E=n*l-r*o,b=n*c-a*o,R=r*c-a*l,v=u*M-d*g,T=u*m-h*g,C=u*f-p*g,I=d*m-h*M,k=d*f-p*M,U=h*f-p*m,N=S*U-A*k+x*I+E*C-b*T+R*v;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/N;return e[0]=(o*U-l*k+c*I)*B,e[1]=(r*k-n*U-a*I)*B,e[2]=(M*R-m*b+f*E)*B,e[3]=(h*b-d*R-p*E)*B,e[4]=(l*C-s*U-c*T)*B,e[5]=(t*U-r*C+a*T)*B,e[6]=(m*x-g*R-f*A)*B,e[7]=(u*R-h*x+p*A)*B,e[8]=(s*k-o*C+c*v)*B,e[9]=(n*C-t*k-a*v)*B,e[10]=(g*b-M*x+f*S)*B,e[11]=(d*x-u*b-p*S)*B,e[12]=(o*T-s*I-l*v)*B,e[13]=(t*I-n*T+r*v)*B,e[14]=(M*A-g*E-m*S)*B,e[15]=(u*E-d*A+h*S)*B,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,d=o+o,h=a*c,p=a*u,g=a*d,M=s*u,m=s*d,f=o*d,S=l*c,A=l*u,x=l*d,E=n.x,b=n.y,R=n.z;return r[0]=(1-(M+f))*E,r[1]=(p+x)*E,r[2]=(g-A)*E,r[3]=0,r[4]=(p-x)*b,r[5]=(1-(h+f))*b,r[6]=(m+S)*b,r[7]=0,r[8]=(g+A)*R,r[9]=(m-S)*R,r[10]=(1-(h+M))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=wi.set(r[0],r[1],r[2]).length();const o=wi.set(r[4],r[5],r[6]).length(),l=wi.set(r[8],r[9],r[10]).length();a<0&&(s=-s),en.copy(this);const c=1/s,u=1/o,d=1/l;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=u,en.elements[5]*=u,en.elements[6]*=u,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,t.setFromRotationMatrix(en),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=Mn,l=!1){const c=this.elements,u=2*a/(t-e),d=2*a/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r);let g,M;if(l)g=a/(s-a),M=s*a/(s-a);else if(o===Mn)g=-(s+a)/(s-a),M=-2*s*a/(s-a);else if(o===br)g=-s/(s-a),M=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=Mn,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r);let g,M;if(l)g=1/(s-a),M=s/(s-a);else if(o===Mn)g=-2/(s-a),M=-(s+a)/(s-a);else if(o===br)g=-1/(s-a),M=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};La.prototype.isMatrix4=!0;let ut=La;const wi=new L,en=new ut,Sd=new L(0,0,0),Md=new L(1,1,1),qn=new L,Ur=new L,Yt=new L,El=new ut,Al=new Ji;class Vn{constructor(e=0,t=0,n=0,r=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return El.makeRotationFromQuaternion(e),this.setFromRotationMatrix(El,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Al.setFromEuler(this),this.setFromQuaternion(Al,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class zo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yd=0;const Tl=new L,Ri=new Ji,Rn=new ut,Fr=new L,ji=new L,bd=new L,Ed=new Ji,wl=new L(1,0,0),Rl=new L(0,1,0),Cl=new L(0,0,1),Pl={type:"added"},Ad={type:"removed"},Ci={type:"childadded",child:null},Za={type:"childremoved",child:null};class Et extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new L,t=new Vn,n=new Ji,r=new L(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new Xe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(wl,e)}rotateY(e){return this.rotateOnAxis(Rl,e)}rotateZ(e){return this.rotateOnAxis(Cl,e)}translateOnAxis(e,t){return Tl.copy(e).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wl,e)}translateY(e){return this.translateOnAxis(Rl,e)}translateZ(e){return this.translateOnAxis(Cl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(ji,Fr,this.up):Rn.lookAt(Fr,ji,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),Ri.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ad),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),h=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function s(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Et.DEFAULT_UP=new L(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Or extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Td={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),f=this._getHandJoint(c,M);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Or;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},kr={h:0,s:0,l:0};function $a(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=ko(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=$a(s,a,e+1/3),this.g=$a(s,a,e),this.b=$a(s,a,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Qt){function n(a){a!==void 0&&parseFloat(a)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){const n=uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return it.workingToColorSpace(Ot.copy(this),e),Math.round(je(Ot.r*255,0,255))*65536+Math.round(je(Ot.g*255,0,255))*256+Math.round(je(Ot.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Ot.copy(this),t);const n=Ot.r,r=Ot.g,a=Ot.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let l,c;const u=(o+s)/2;if(o===s)l=0,c=0;else{const d=s-o;switch(c=u<=.5?d/(s+o):d/(2-s-o),s){case n:l=(r-a)/d+(r<a?6:0);break;case r:l=(a-n)/d+2;break;case a:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Qt){it.workingToColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,r=Ot.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(kr);const n=gr(Yn.h,kr.h,t),r=gr(Yn.s,kr.s,t),a=gr(Yn.l,kr.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Ye;Ye.NAMES=uu;class hu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new hu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class du extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const tn=new L,Cn=new L,Qa=new L,Pn=new L,Pi=new L,Li=new L,Ll=new L,ja=new L,es=new L,ts=new L,ns=new gt,is=new gt,rs=new gt;class un{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),tn.subVectors(e,t),r.cross(tn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){tn.subVectors(r,t),Cn.subVectors(n,t),Qa.subVectors(e,t);const s=tn.dot(tn),o=tn.dot(Cn),l=tn.dot(Qa),c=Cn.dot(Cn),u=Cn.dot(Qa),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;const h=1/d,p=(c*l-o*u)*h,g=(s*u-o*l)*h;return a.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Pn.x),l.addScaledVector(s,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return ns.setScalar(0),is.setScalar(0),rs.setScalar(0),ns.fromBufferAttribute(e,t),is.fromBufferAttribute(e,n),rs.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(ns,a.x),s.addScaledVector(is,a.y),s.addScaledVector(rs,a.z),s}static isFrontFacing(e,t,n,r){return tn.subVectors(n,t),Cn.subVectors(e,t),tn.cross(Cn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),tn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return un.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,o;Pi.subVectors(r,n),Li.subVectors(a,n),ja.subVectors(e,n);const l=Pi.dot(ja),c=Li.dot(ja);if(l<=0&&c<=0)return t.copy(n);es.subVectors(e,r);const u=Pi.dot(es),d=Li.dot(es);if(u>=0&&d<=u)return t.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(n).addScaledVector(Pi,s);ts.subVectors(e,a);const p=Pi.dot(ts),g=Li.dot(ts);if(g>=0&&p<=g)return t.copy(a);const M=p*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Li,o);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Ll.subVectors(a,r),o=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(Ll,o);const f=1/(m+M+h);return s=M*f,o=h*f,t.copy(n).addScaledVector(Pi,s).addScaledVector(Li,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class yi{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,nn):nn.fromBufferAttribute(a,s),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(e.matrixWorld),this.union(Br)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(er),zr.subVectors(this.max,er),Di.subVectors(e.a,er),Ii.subVectors(e.b,er),Ni.subVectors(e.c,er),Kn.subVectors(Ii,Di),Zn.subVectors(Ni,Ii),ai.subVectors(Di,Ni);let t=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-ai.z,ai.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,ai.z,0,-ai.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-ai.y,ai.x,0];return!as(t,Di,Ii,Ni,zr)||(t=[1,0,0,0,1,0,0,0,1],!as(t,Di,Ii,Ni,zr))?!1:(Gr.crossVectors(Kn,Zn),t=[Gr.x,Gr.y,Gr.z],as(t,Di,Ii,Ni,zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ln=[new L,new L,new L,new L,new L,new L,new L,new L],nn=new L,Br=new yi,Di=new L,Ii=new L,Ni=new L,Kn=new L,Zn=new L,ai=new L,er=new L,zr=new L,Gr=new L,si=new L;function as(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){si.fromArray(i,a);const o=r.x*Math.abs(si.x)+r.y*Math.abs(si.y)+r.z*Math.abs(si.z),l=e.dot(si),c=t.dot(si),u=n.dot(si);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const bt=new L,Vr=new ce;let wd=0;class bn extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),r=Wt(r,this.array),a=Wt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class fu extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class pu extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ke extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Rd=new yi,tr=new L,ss=new L;class bi{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);const t=tr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(tr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ss.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(ss)),this.expandByPoint(tr.copy(e.center).sub(ss))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Cd=0;const $t=new ut,os=new Et,Ui=new L,Kt=new yi,nr=new yi,Rt=new L;class vt extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kh(e)?pu:fu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Xe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return os.lookAt(e),os.updateMatrix(),this.applyMatrix4(os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ke(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];Kt.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Kt.min,nr.min),Kt.expandByPoint(Rt),Rt.addVectors(Kt.max,nr.max),Kt.expandByPoint(Rt)):(Kt.expandByPoint(nr.min),Kt.expandByPoint(nr.max))}Kt.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Rt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Rt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Rt.fromBufferAttribute(o,c),l&&(Ui.fromBufferAttribute(e,c),Rt.add(Ui)),r=Math.max(r,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new L,l[v]=new L;const c=new L,u=new L,d=new L,h=new ce,p=new ce,g=new ce,M=new L,m=new L;function f(v,T,C){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,C),h.fromBufferAttribute(a,v),p.fromBufferAttribute(a,T),g.fromBufferAttribute(a,C),u.sub(c),d.sub(c),p.sub(h),g.sub(h);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),o[v].add(M),o[T].add(M),o[C].add(M),l[v].add(m),l[T].add(m),l[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let v=0,T=S.length;v<T;++v){const C=S[v],I=C.start,k=C.count;for(let U=I,N=I+k;U<N;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const A=new L,x=new L,E=new L,b=new L;function R(v){E.fromBufferAttribute(r,v),b.copy(E);const T=o[v];A.copy(T),A.sub(E.multiplyScalar(E.dot(T))).normalize(),x.crossVectors(b,T);const I=x.dot(l[v])<0?-1:1;s.setXYZW(v,A.x,A.y,A.z,I)}for(let v=0,T=S.length;v<T;++v){const C=S[v],I=C.start,k=C.count;for(let U=I,N=I+k;U<N;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new L,a=new L,s=new L,o=new L,l=new L,c=new L,u=new L,d=new L;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),M=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,M),s.fromBufferAttribute(t,m),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let p=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new bn(h,u,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],d=a[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ls=new L,Pd=new L,Ld=new Xe;class Nn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ls.subVectors(n,t).cross(Pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(ls),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ld.getNormalMatrix(e),r=this.coplanarPoint(ls).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Dd=0;class ii extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=pr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Kc,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Dn=new L,cs=new L,Hr=new L,Wr=new L;class Ia{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cs.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Wr.copy(this.origin).sub(cs);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Hr),o=Wr.dot(this.direction),l=-Wr.dot(Hr),c=Wr.lengthSq(),u=Math.abs(1-s*s);let d,h,p,g;if(u>0)if(d=s*l-o,h=s*o-l,g=a*u,d>=0)if(h>=-g)if(h<=g){const M=1/u;d*=M,h*=M,p=d*(d+s*h+2*o)+h*(s*d+h+2*l)+c}else h=a,d=Math.max(0,-(s*h+o)),p=-d*d+h*(h+2*l)+c;else h=-a,d=Math.max(0,-(s*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-s*a+o)),h=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(d=Math.max(0,-(s*a+o)),h=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+h*(h+2*l)+c);else h=s>0?-a:a,d=Math.max(0,-(s*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(cs).addScaledVector(Hr,h),p}intersectSphere(e,t){if(e.radius<0)return null;Dn.subVectors(e.center,this.origin);const n=Dn.dot(this.direction),r=Dn.dot(Dn)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(a=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,r,a){const s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-s.x,h=e.y-s.y,p=e.z-s.z,g=t.x-s.x,M=t.y-s.y,m=t.z-s.z,f=n.x-s.x,S=n.y-s.y,A=n.z-s.z,x=Math.abs(l),E=Math.abs(c),b=Math.abs(u);let R,v,T,C,I,k,U,N,B,W,q,ne;if(x>=E&&x>=b?(T=l,k=d,B=g,ne=f,l>=0?(R=c,v=u,C=h,I=p,U=M,N=m,W=S,q=A):(R=u,v=c,C=p,I=h,U=m,N=M,W=A,q=S)):E>=b?(T=c,k=h,B=M,ne=S,c>=0?(R=u,v=l,C=p,I=d,U=m,N=g,W=A,q=f):(R=l,v=u,C=d,I=p,U=g,N=m,W=f,q=A)):(T=u,k=p,B=m,ne=A,u>=0?(R=l,v=c,C=d,I=h,U=g,N=M,W=f,q=S):(R=c,v=l,C=h,I=d,U=M,N=g,W=S,q=f)),T===0)return null;const H=R/T,K=v/T,ee=1/T,we=C-H*k,pe=I-K*k,Je=U-H*B,We=N-K*B,et=W-H*ne,J=q-K*ne,Q=et*We-J*Je,me=we*J-pe*et,Be=Je*pe-We*we;if(r){if(Q<0||me<0||Be<0)return null}else if((Q<0||me<0||Be<0)&&(Q>0||me>0||Be>0))return null;const ye=Q+me+Be;if(ye===0)return null;const ke=ee*(Q*k+me*B+Be*ne);return(ye>0?ke<0:ke>0)?null:this.at(ke/ye,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mu extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dl=new ut,oi=new Ia,Xr=new bi,Il=new L,qr=new L,Yr=new L,Kr=new L,us=new L,Zr=new L,Nl=new L,Jr=new L;class Dt extends Et{constructor(e=new vt,t=new mu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Zr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],d=a[l];u!==0&&(us.fromBufferAttribute(d,e),s?Zr.addScaledVector(us,u):Zr.addScaledVector(us.sub(t),u))}t.add(Zr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(a),oi.copy(e.ray).recast(e.near),!(Xr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Xr,Il)===null||oi.origin.distanceToSquared(Il)>(e.far-e.near)**2))&&(Dl.copy(a).invert(),oi.copy(e.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,M=h.length;g<M;g++){const m=h[g],f=s[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,E=A;x<E;x+=3){const b=o.getX(x),R=o.getX(x+1),v=o.getX(x+2);r=$r(this,f,e,n,c,u,d,b,R,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){const S=o.getX(m),A=o.getX(m+1),x=o.getX(m+2);r=$r(this,s,e,n,c,u,d,S,A,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,M=h.length;g<M;g++){const m=h[g],f=s[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,E=A;x<E;x+=3){const b=x,R=x+1,v=x+2;r=$r(this,f,e,n,c,u,d,b,R,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){const S=m,A=m+1,x=m+2;r=$r(this,s,e,n,c,u,d,S,A,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Id(i,e,t,n,r,a,s,o){let l;if(e.side===qt?l=n.intersectTriangle(s,a,r,!0,o):l=n.intersectTriangle(r,a,s,e.side===gi,o),l===null)return null;Jr.copy(o),Jr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Jr);return c<t.near||c>t.far?null:{distance:c,point:Jr.clone(),object:i}}function $r(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,qr),i.getVertexPosition(l,Yr),i.getVertexPosition(c,Kr);const u=Id(i,e,t,n,qr,Yr,Kr,Nl);if(u){const d=new L;un.getBarycoord(Nl,qr,Yr,Kr,d),r&&(u.uv=un.getInterpolatedAttribute(r,o,l,c,d,new ce)),a&&(u.uv1=un.getInterpolatedAttribute(a,o,l,c,d,new ce)),s&&(u.normal=un.getInterpolatedAttribute(s,o,l,c,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new L,materialIndex:0};un.getNormal(qr,Yr,Kr,h.normal),u.face=h,u.barycoord=d}return u}class gu extends Gt{constructor(e=null,t=1,n=1,r,a,s,o,l,c=Nt,u=Nt,d,h){super(null,s,o,l,c,u,r,a,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ul extends bn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fi=new ut,Fl=new ut,Qr=[],Ol=new yi,Nd=new ut,ir=new Dt,rr=new bi;class Ud extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ul(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Nd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),Ol.copy(e.boundingBox).applyMatrix4(Fi),this.boundingBox.union(Ol)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),rr.copy(e.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,s=e*a+1;for(let o=0;o<n.length;o++)n[o]=r[s+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Fi),Fl.multiplyMatrices(n,Fi),ir.matrixWorld=Fl,ir.raycast(e,Qr);for(let s=0,o=Qr.length;s<o;s++){const l=Qr[s];l.instanceId=a,l.object=this,t.push(l)}Qr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ul(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gu(new Float32Array(r*this.count),r,this.count,Do,hn));const a=this.morphTexture.source.data.data;let s=0;for(let c=0;c<n.length;c++)s+=n[c];const o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const li=new bi,Fd=new ce(.5,.5),jr=new L;class Go{constructor(e=new Nn,t=new Nn,n=new Nn,r=new Nn,a=new Nn,s=new Nn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],d=a[5],h=a[6],p=a[7],g=a[8],M=a[9],m=a[10],f=a[11],S=a[12],A=a[13],x=a[14],E=a[15];if(r[0].setComponents(c-s,p-u,f-g,E-S).normalize(),r[1].setComponents(c+s,p+u,f+g,E+S).normalize(),r[2].setComponents(c+o,p+d,f+M,E+A).normalize(),r[3].setComponents(c-o,p-d,f-M,E-A).normalize(),n)r[4].setComponents(l,h,m,x).normalize(),r[5].setComponents(c-l,p-h,f-m,E-x).normalize();else if(r[4].setComponents(c-l,p-h,f-m,E-x).normalize(),t===Mn)r[5].setComponents(c+l,p+h,f+m,E+x).normalize();else if(t===br)r[5].setComponents(l,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){li.center.set(0,0,0);const t=Fd.distanceTo(e.center);return li.radius=.7071067811865476+t,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(jr.x=r.normal.x>0?e.max.x:e.min.x,jr.y=r.normal.y>0?e.max.y:e.min.y,jr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Od extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Aa=new L,Ta=new L,kl=new ut,ar=new Ia,ea=new bi,hs=new L,Bl=new L;class kd extends Et{constructor(e=new vt,t=new Od){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)Aa.fromBufferAttribute(t,r-1),Ta.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Aa.distanceTo(Ta);e.setAttribute("lineDistance",new Ke(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ea.radius+=a,e.ray.intersectsSphere(ea)===!1)return;kl.copy(r).invert(),ar.copy(e.ray).applyMatrix4(kl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,s.start),g=Math.min(u.count,s.start+s.count);for(let M=p,m=g-1;M<m;M+=c){const f=u.getX(M),S=u.getX(M+1),A=ta(this,e,ar,l,f,S,M);A&&t.push(A)}if(this.isLineLoop){const M=u.getX(g-1),m=u.getX(p),f=ta(this,e,ar,l,M,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,s.start),g=Math.min(h.count,s.start+s.count);for(let M=p,m=g-1;M<m;M+=c){const f=ta(this,e,ar,l,M,M+1,M);f&&t.push(f)}if(this.isLineLoop){const M=ta(this,e,ar,l,g-1,p,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ta(i,e,t,n,r,a,s){const o=i.geometry.attributes.position;if(Aa.fromBufferAttribute(o,r),Ta.fromBufferAttribute(o,a),t.distanceSqToSegment(Aa,Ta,hs,Bl)>n)return;hs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(hs);if(!(c<e.near||c>e.far))return{distance:c,point:Bl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const zl=new L,Gl=new L;class Nv extends kd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)zl.fromBufferAttribute(t,r),Gl.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+zl.distanceTo(Gl);e.setAttribute("lineDistance",new Ke(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bd extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vl=new ut,po=new Ia,na=new bi,ia=new L;class Uv extends Et{constructor(e=new vt,t=new Bd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),na.radius+=a,e.ray.intersectsSphere(na)===!1)return;Vl.copy(r).invert(),po.copy(e.ray).applyMatrix4(Vl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let g=h,M=p;g<M;g++){const m=c.getX(g);ia.fromBufferAttribute(d,m),Hl(ia,m,l,r,e,t,this)}}else{const h=Math.max(0,s.start),p=Math.min(d.count,s.start+s.count);for(let g=h,M=p;g<M;g++)ia.fromBufferAttribute(d,g),Hl(ia,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Hl(i,e,t,n,r,a,s){const o=po.distanceSqToPoint(i);if(o<t){const l=new L;po.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class _u extends Gt{constructor(e=[],t=_i,n,r,a,s,o,l,c,u){super(e,t,n,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tr extends Gt{constructor(e,t,n=En,r,a,s,o=Nt,l=Nt,c,u=Gn,d=1){if(u!==Gn&&u!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,a,s,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class zd extends Tr{constructor(e,t=En,n=_i,r,a,s=Nt,o=Nt,l,c=Gn){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vu extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $i extends vt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,s,a,0),g("z","y","x",1,-1,n,t,-e,s,a,1),g("x","z","y",1,1,e,n,t,r,s,2),g("x","z","y",1,-1,e,n,-t,r,s,3),g("x","y","z",1,-1,e,t,n,r,a,4),g("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2));function g(M,m,f,S,A,x,E,b,R,v,T){const C=x/R,I=E/v,k=x/2,U=E/2,N=b/2,B=R+1,W=v+1;let q=0,ne=0;const H=new L;for(let K=0;K<W;K++){const ee=K*I-U;for(let we=0;we<B;we++){const pe=we*C-k;H[M]=pe*S,H[m]=ee*A,H[f]=N,c.push(H.x,H.y,H.z),H[M]=0,H[m]=0,H[f]=b>0?1:-1,u.push(H.x,H.y,H.z),d.push(we/R),d.push(1-K/v),q+=1}}for(let K=0;K<v;K++)for(let ee=0;ee<R;ee++){const we=h+ee+B*K,pe=h+ee+B*(K+1),Je=h+(ee+1)+B*(K+1),We=h+(ee+1)+B*K;l.push(we,pe,We),l.push(pe,Je,We),ne+=6}o.addGroup(p,ne,T),p+=ne,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xu extends vt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));const s=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,p=2*d+h,g=n*2+a,M=r+1,m=new L,f=new L;for(let S=0;S<=g;S++){let A=0,x=0,E=0,b=0;if(S<=n){const T=S/n,C=T*Math.PI/2;x=-u-e*Math.cos(C),E=e*Math.sin(C),b=-e*Math.cos(C),A=T*d}else if(S<=n+a){const T=(S-n)/a;x=-u+T*t,E=e,b=0,A=d+T*h}else{const T=(S-n-a)/n,C=T*Math.PI/2;x=u+e*Math.sin(C),E=e*Math.cos(C),b=e*Math.sin(C),A=d+h+T*d}const R=Math.max(0,Math.min(1,A/p));let v=0;S===0?v=.5/r:S===g&&(v=-.5/r);for(let T=0;T<=r;T++){const C=T/r,I=C*Math.PI*2,k=Math.sin(I),U=Math.cos(I);f.x=-E*U,f.y=x,f.z=E*k,o.push(f.x,f.y,f.z),m.set(-E*U,b,E*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+v,R)}if(S>0){const T=(S-1)*M;for(let C=0;C<r;C++){const I=T+C,k=T+C+1,U=S*M+C,N=S*M+C+1;s.push(I,k,U),s.push(k,N,U)}}}this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Su extends vt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const a=[],s=[],o=[],l=[],c=new L,u=new ce;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=n+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[h]/e+1)/2,u.y=(s[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Su(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vo extends vt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),a=Math.floor(a);const u=[],d=[],h=[],p=[];let g=0;const M=[],m=n/2;let f=0;S(),s===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(p,2));function S(){const x=new L,E=new L;let b=0;const R=(t-e)/n;for(let v=0;v<=a;v++){const T=[],C=v/a,I=C*(t-e)+e;for(let k=0;k<=r;k++){const U=k/r,N=U*l+o,B=Math.sin(N),W=Math.cos(N);E.x=I*B,E.y=-C*n+m,E.z=I*W,d.push(E.x,E.y,E.z),x.set(B,R,W).normalize(),h.push(x.x,x.y,x.z),p.push(U,1-C),T.push(g++)}M.push(T)}for(let v=0;v<r;v++)for(let T=0;T<a;T++){const C=M[T][v],I=M[T+1][v],k=M[T+1][v+1],U=M[T][v+1];(e>0||T!==0)&&(u.push(C,I,U),b+=3),(t>0||T!==a-1)&&(u.push(I,k,U),b+=3)}c.addGroup(f,b,0),f+=b}function A(x){const E=g,b=new ce,R=new L;let v=0;const T=x===!0?e:t,C=x===!0?1:-1;for(let k=1;k<=r;k++)d.push(0,m*C,0),h.push(0,C,0),p.push(.5,.5),g++;const I=g;for(let k=0;k<=r;k++){const N=k/r*l+o,B=Math.cos(N),W=Math.sin(N);R.x=T*W,R.y=m*C,R.z=T*B,d.push(R.x,R.y,R.z),h.push(0,C,0),b.x=B*.5+.5,b.y=W*.5*C+.5,p.push(b.x,b.y),g++}for(let k=0;k<r;k++){const U=E+k,N=I+k;x===!0?u.push(N,N+1,U):u.push(N+1,N,U),v+=3}c.addGroup(f,v,x===!0?1:2),f+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mu extends Vo{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new Mu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pr extends vt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const a=[],s=[];o(r),c(n),u(),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(a.slice(),3)),this.setAttribute("uv",new Ke(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const A=new L,x=new L,E=new L;for(let b=0;b<t.length;b+=3)p(t[b+0],A),p(t[b+1],x),p(t[b+2],E),l(A,x,E,S)}function l(S,A,x,E){const b=E+1,R=[];for(let v=0;v<=b;v++){R[v]=[];const T=S.clone().lerp(x,v/b),C=A.clone().lerp(x,v/b),I=b-v;for(let k=0;k<=I;k++)k===0&&v===b?R[v][k]=T:R[v][k]=T.clone().lerp(C,k/I)}for(let v=0;v<b;v++)for(let T=0;T<2*(b-v)-1;T++){const C=Math.floor(T/2);T%2===0?(h(R[v][C+1]),h(R[v+1][C]),h(R[v][C])):(h(R[v][C+1]),h(R[v+1][C+1]),h(R[v+1][C]))}}function c(S){const A=new L;for(let x=0;x<a.length;x+=3)A.x=a[x+0],A.y=a[x+1],A.z=a[x+2],A.normalize().multiplyScalar(S),a[x+0]=A.x,a[x+1]=A.y,a[x+2]=A.z}function u(){const S=new L;for(let A=0;A<a.length;A+=3){S.x=a[A+0],S.y=a[A+1],S.z=a[A+2];const x=m(S)/2/Math.PI+.5,E=f(S)/Math.PI+.5;s.push(x,1-E)}g(),d()}function d(){for(let S=0;S<s.length;S+=6){const A=s[S+0],x=s[S+2],E=s[S+4],b=Math.max(A,x,E),R=Math.min(A,x,E);b>.9&&R<.1&&(A<.2&&(s[S+0]+=1),x<.2&&(s[S+2]+=1),E<.2&&(s[S+4]+=1))}}function h(S){a.push(S.x,S.y,S.z)}function p(S,A){const x=S*3;A.x=e[x+0],A.y=e[x+1],A.z=e[x+2]}function g(){const S=new L,A=new L,x=new L,E=new L,b=new ce,R=new ce,v=new ce;for(let T=0,C=0;T<a.length;T+=9,C+=6){S.set(a[T+0],a[T+1],a[T+2]),A.set(a[T+3],a[T+4],a[T+5]),x.set(a[T+6],a[T+7],a[T+8]),b.set(s[C+0],s[C+1]),R.set(s[C+2],s[C+3]),v.set(s[C+4],s[C+5]),E.copy(S).add(A).add(x).divideScalar(3);const I=m(E);M(b,C+0,S,I),M(R,C+2,A,I),M(v,C+4,x,I)}}function M(S,A,x,E){E<0&&S.x===1&&(s[A]=S.x-1),x.x===0&&x.z===0&&(s[A]=E/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.vertices,e.indices,e.radius,e.detail)}}class yu extends Pr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yu(e.radius,e.detail)}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const a=n.length;let s;t?s=t:s=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-s,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===s)return r/(a-1);const u=n[r],h=n[r+1]-u,p=(s-u)/h;return(r+p)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);const s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ce:new L);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,r=[],a=[],s=[],o=new L,l=new ut;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new L)}a[0]=new L,s[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(je(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,g))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(je(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),s[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ho extends wn{constructor(e=0,t=0,n=1,r=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){const n=t,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Gd extends Ho{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Wo(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,d){let h=(s-a)/c-(o-a)/(c+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+d)+(l-o)/d;h*=u,p*=u,r(s,o,h,p)},calc:function(a){const s=a*a,o=s*a;return i+e*a+t*s+n*o}}}const Wl=new L,Xl=new L,ds=new Wo,fs=new Wo,ps=new Wo;class Vd extends wn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){const n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e;let o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%a]:(Xl.subVectors(r[0],r[1]).add(r[0]),c=Xl);const d=r[o%a],h=r[(o+1)%a];if(this.closed||o+2<a?u=r[(o+2)%a]:(Wl.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=Wl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),ds.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,M,m),fs.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,M,m),ps.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,M,m)}else this.curveType==="catmullrom"&&(ds.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),fs.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),ps.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(ds.calc(l),fs.calc(l),ps.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ql(i,e,t,n,r){const a=(n-e)*.5,s=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+s)*l+(-3*t+3*n-2*a-s)*o+a*i+t}function Hd(i,e){const t=1-i;return t*t*e}function Wd(i,e){return 2*(1-i)*i*e}function Xd(i,e){return i*i*e}function _r(i,e,t,n){return Hd(i,e)+Wd(i,t)+Xd(i,n)}function qd(i,e){const t=1-i;return t*t*t*e}function Yd(i,e){const t=1-i;return 3*t*t*i*e}function Kd(i,e){return 3*(1-i)*i*i*e}function Zd(i,e){return i*i*i*e}function vr(i,e,t,n,r){return qd(i,e)+Yd(i,t)+Kd(i,n)+Zd(i,r)}class bu extends wn{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){const n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(vr(e,r.x,a.x,s.x,o.x),vr(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jd extends wn{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){const n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(vr(e,r.x,a.x,s.x,o.x),vr(e,r.y,a.y,s.y,o.y),vr(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Eu extends wn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $d extends wn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Au extends wn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(_r(e,r.x,a.x,s.x),_r(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tu extends wn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(_r(e,r.x,a.x,s.x),_r(e,r.y,a.y,s.y),_r(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wu extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return n.set(ql(o,l.x,c.x,u.x,d.x),ql(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var wa=Object.freeze({__proto__:null,ArcCurve:Gd,CatmullRomCurve3:Vd,CubicBezierCurve:bu,CubicBezierCurve3:Jd,EllipseCurve:Ho,LineCurve:Eu,LineCurve3:$d,QuadraticBezierCurve:Au,QuadraticBezierCurve3:Tu,SplineCurve:wu});class Qd extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=n){const s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,a=this.curves;r<a.length;r++){const s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new wa[r.type]().fromJSON(r))}return this}}class Yl extends Qd{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Eu(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const a=new Au(this.currentPoint.clone(),new ce(e,t),new ce(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){const o=new bu(this.currentPoint.clone(),new ce(e,t),new ce(n,r),new ce(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new wu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){const c=new Ho(e,t,n,r,a,s,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ru extends Yl{constructor(e){super(e),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Yl().fromJSON(r))}return this}}function jd(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let a=Cu(i,0,r,t,!0);const s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=af(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<r;h+=t){const p=i[h],g=i[h+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return wr(a,s,t,o,l,c,0),s}function Cu(i,e,t,n,r){let a;if(r===gf(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Kl(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Kl(s/n|0,i[s],i[s+1],a);return a&&Ki(a,a.next)&&(Cr(a),a=a.next),a}function xi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ki(t,t.next)||_t(t.prev,t,t.next)===0)){if(Cr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wr(i,e,t,n,r,a,s){if(!i)return;!s&&a&&uf(i,n,r,a);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(a?tf(i,n,r,a):ef(i)){e.push(l.i,i.i,c.i),Cr(i),i=c.next,o=c.next;continue}if(i=c,i===o){s?s===1?(i=nf(xi(i),e),wr(i,e,t,n,r,a,2)):s===2&&rf(i,e,t,n,r,a):wr(xi(i),e,t,n,r,a,1);break}}}function ef(i){const e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;const r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,a,s),d=Math.min(o,l,c),h=Math.max(r,a,s),p=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=p&&ur(r,o,a,l,s,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tf(i,e,t,n){const r=i.prev,a=i,s=i.next;if(_t(r,a,s)>=0)return!1;const o=r.x,l=a.x,c=s.x,u=r.y,d=a.y,h=s.y,p=Math.min(o,l,c),g=Math.min(u,d,h),M=Math.max(o,l,c),m=Math.max(u,d,h),f=mo(p,g,e,t,n),S=mo(M,m,e,t,n);let A=i.prevZ,x=i.nextZ;for(;A&&A.z>=f&&x&&x.z<=S;){if(A.x>=p&&A.x<=M&&A.y>=g&&A.y<=m&&A!==r&&A!==s&&ur(o,u,l,d,c,h,A.x,A.y)&&_t(A.prev,A,A.next)>=0||(A=A.prevZ,x.x>=p&&x.x<=M&&x.y>=g&&x.y<=m&&x!==r&&x!==s&&ur(o,u,l,d,c,h,x.x,x.y)&&_t(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;A&&A.z>=f;){if(A.x>=p&&A.x<=M&&A.y>=g&&A.y<=m&&A!==r&&A!==s&&ur(o,u,l,d,c,h,A.x,A.y)&&_t(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;x&&x.z<=S;){if(x.x>=p&&x.x<=M&&x.y>=g&&x.y<=m&&x!==r&&x!==s&&ur(o,u,l,d,c,h,x.x,x.y)&&_t(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function nf(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Ki(n,r)&&Lu(n,t,t.next,r)&&Rr(n,r)&&Rr(r,n)&&(e.push(n.i,t.i,r.i),Cr(t),Cr(t.next),t=i=r),t=t.next}while(t!==i);return xi(t)}function rf(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ff(s,o)){let l=Du(s,o);s=xi(s,s.next),l=xi(l,l.next),wr(s,e,t,n,r,a,0),wr(l,e,t,n,r,a,0);return}o=o.next}s=s.next}while(s!==i)}function af(i,e,t,n){const r=[];for(let a=0,s=e.length;a<s;a++){const o=e[a]*n,l=a<s-1?e[a+1]*n:i.length,c=Cu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(df(c))}r.sort(sf);for(let a=0;a<r.length;a++)t=of(r[a],t);return t}function sf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function of(i,e){const t=lf(i,e);if(!t)return e;const n=Du(t,i);return xi(n,n.next),xi(t,t.next)}function lf(i,e){let t=e;const n=i.x,r=i.y;let a=-1/0,s;if(Ki(i,t))return t;do{if(Ki(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>a&&(a=d,s=t.x<t.next.x?t:t.next,d===n))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let u=1/0;t=s;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pu(r<c?n:a,r,l,c,r<c?a:n,r,t.x,t.y)){const d=Math.abs(r-t.y)/(n-t.x);Rr(t,i)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&cf(s,t)))&&(s=t,u=d)}t=t.next}while(t!==o);return s}function cf(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function uf(i,e,t,n){let r=i;do r.z===0&&(r.z=mo(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,hf(r)}function hf(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let s=n,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(r=n,n=n.nextZ,o--):(r=s,s=s.nextZ,l--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=s}a.nextZ=null,t*=2}while(e>1);return i}function mo(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function df(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pu(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function ur(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&Pu(i,e,t,n,r,a,s,o)}function ff(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!pf(i,e)&&(Rr(i,e)&&Rr(e,i)&&mf(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||Ki(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ki(i,e){return i.x===e.x&&i.y===e.y}function Lu(i,e,t,n){const r=aa(_t(i,e,t)),a=aa(_t(i,e,n)),s=aa(_t(t,n,i)),o=aa(_t(t,n,e));return!!(r!==a&&s!==o||r===0&&ra(i,t,e)||a===0&&ra(i,n,e)||s===0&&ra(t,i,n)||o===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function aa(i){return i>0?1:i<0?-1:0}function pf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Rr(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function mf(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Du(i,e){const t=go(i.i,i.x,i.y),n=go(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Kl(i,e,t,n){const r=go(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function go(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gf(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}class _f{static triangulate(e,t,n=2){return jd(e,t,n)}}class kn{static area(e){const t=e.length;let n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return kn.area(e)<0}static triangulateShape(e,t){const n=[],r=[],a=[];Zl(e),Jl(n,e);let s=e.length;t.forEach(Zl);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Jl(n,t[l]);const o=_f.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Zl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Jl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Iu extends vt{constructor(e=new Ru([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];s(c)}this.setAttribute("position",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2)),this.computeVertexNormals();function s(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:vf;let A,x=!1,E,b,R,v;if(f){A=f.getSpacedPoints(u),x=!0,h=!1;const te=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(u,te),b=new L,R=new L,v=new L}h||(m=0,p=0,g=0,M=0);const T=o.extractPoints(c);let C=T.shape;const I=T.holes;if(!kn.isClockWise(C)){C=C.reverse();for(let te=0,ae=I.length;te<ae;te++){const se=I[te];kn.isClockWise(se)&&(I[te]=se.reverse())}}function U(te){const se=10000000000000001e-36;let le=te[0];for(let he=1;he<=te.length;he++){const Le=he%te.length,Fe=te[Le],Ge=Fe.x-le.x,He=Fe.y-le.y,D=Ge*Ge+He*He,re=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(le.x),Math.abs(le.y)),oe=se*re*re;if(D<=oe){te.splice(Le,1),he--;continue}le=Fe}}U(C),I.forEach(U);const N=I.length,B=C;for(let te=0;te<N;te++){const ae=I[te];C=C.concat(ae)}function W(te,ae,se){return ae||rt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ae,se)}const q=C.length;function ne(te,ae,se){let le,he,Le;const Fe=te.x-ae.x,Ge=te.y-ae.y,He=se.x-te.x,D=se.y-te.y,re=Fe*Fe+Ge*Ge,oe=Fe*D-Ge*He;if(Math.abs(oe)>Number.EPSILON){const w=Math.sqrt(re),_=Math.sqrt(He*He+D*D),P=ae.x-Ge/w,z=ae.y+Fe/w,Y=se.x-D/_,ue=se.y+He/_,de=((Y-P)*D-(ue-z)*He)/(Fe*D-Ge*He);le=P+Fe*de-te.x,he=z+Ge*de-te.y;const Z=le*le+he*he;if(Z<=2)return new ce(le,he);Le=Math.sqrt(Z/2)}else{let w=!1;Fe>Number.EPSILON?He>Number.EPSILON&&(w=!0):Fe<-Number.EPSILON?He<-Number.EPSILON&&(w=!0):Math.sign(Ge)===Math.sign(D)&&(w=!0),w?(le=-Ge,he=Fe,Le=Math.sqrt(re)):(le=Fe,he=Ge,Le=Math.sqrt(re/2))}return new ce(le/Le,he/Le)}const H=[];for(let te=0,ae=B.length,se=ae-1,le=te+1;te<ae;te++,se++,le++)se===ae&&(se=0),le===ae&&(le=0),H[te]=ne(B[te],B[se],B[le]);const K=[];let ee,we=H.concat();for(let te=0,ae=N;te<ae;te++){const se=I[te];ee=[];for(let le=0,he=se.length,Le=he-1,Fe=le+1;le<he;le++,Le++,Fe++)Le===he&&(Le=0),Fe===he&&(Fe=0),ee[le]=ne(se[le],se[Le],se[Fe]);K.push(ee),we=we.concat(ee)}let pe;if(m===0)pe=kn.triangulateShape(B,I);else{const te=[],ae=[];for(let se=0;se<m;se++){const le=se/m,he=p*Math.cos(le*Math.PI/2),Le=g*Math.sin(le*Math.PI/2)+M;for(let Fe=0,Ge=B.length;Fe<Ge;Fe++){const He=W(B[Fe],H[Fe],Le);me(He.x,He.y,-he),le===0&&te.push(He)}for(let Fe=0,Ge=N;Fe<Ge;Fe++){const He=I[Fe];ee=K[Fe];const D=[];for(let re=0,oe=He.length;re<oe;re++){const w=W(He[re],ee[re],Le);me(w.x,w.y,-he),le===0&&D.push(w)}le===0&&ae.push(D)}}pe=kn.triangulateShape(te,ae)}const Je=pe.length,We=g+M;for(let te=0;te<q;te++){const ae=h?W(C[te],we[te],We):C[te];x?(R.copy(E.normals[0]).multiplyScalar(ae.x),b.copy(E.binormals[0]).multiplyScalar(ae.y),v.copy(A[0]).add(R).add(b),me(v.x,v.y,v.z)):me(ae.x,ae.y,0)}for(let te=1;te<=u;te++)for(let ae=0;ae<q;ae++){const se=h?W(C[ae],we[ae],We):C[ae];x?(R.copy(E.normals[te]).multiplyScalar(se.x),b.copy(E.binormals[te]).multiplyScalar(se.y),v.copy(A[te]).add(R).add(b),me(v.x,v.y,v.z)):me(se.x,se.y,d/u*te)}for(let te=m-1;te>=0;te--){const ae=te/m,se=p*Math.cos(ae*Math.PI/2),le=g*Math.sin(ae*Math.PI/2)+M;for(let he=0,Le=B.length;he<Le;he++){const Fe=W(B[he],H[he],le);me(Fe.x,Fe.y,d+se)}for(let he=0,Le=I.length;he<Le;he++){const Fe=I[he];ee=K[he];for(let Ge=0,He=Fe.length;Ge<He;Ge++){const D=W(Fe[Ge],ee[Ge],le);x?me(D.x,D.y+A[u-1].y,A[u-1].x+se):me(D.x,D.y,d+se)}}}et(),J();function et(){const te=r.length/3;if(h){let ae=0,se=q*ae;for(let le=0;le<Je;le++){const he=pe[le];Be(he[2]+se,he[1]+se,he[0]+se)}ae=u+m*2,se=q*ae;for(let le=0;le<Je;le++){const he=pe[le];Be(he[0]+se,he[1]+se,he[2]+se)}}else{for(let ae=0;ae<Je;ae++){const se=pe[ae];Be(se[2],se[1],se[0])}for(let ae=0;ae<Je;ae++){const se=pe[ae];Be(se[0]+q*u,se[1]+q*u,se[2]+q*u)}}n.addGroup(te,r.length/3-te,0)}function J(){const te=r.length/3;let ae=0;Q(B,ae),ae+=B.length;for(let se=0,le=I.length;se<le;se++){const he=I[se];Q(he,ae),ae+=he.length}n.addGroup(te,r.length/3-te,1)}function Q(te,ae){let se=te.length;for(;--se>=0;){const le=se;let he=se-1;he<0&&(he=te.length-1);for(let Le=0,Fe=u+m*2;Le<Fe;Le++){const Ge=q*Le,He=q*(Le+1),D=ae+le+Ge,re=ae+he+Ge,oe=ae+he+He,w=ae+le+He;ye(D,re,oe,w)}}}function me(te,ae,se){l.push(te),l.push(ae),l.push(se)}function Be(te,ae,se){ke(te),ke(ae),ke(se);const le=r.length/3,he=S.generateTopUV(n,r,le-3,le-2,le-1);at(he[0]),at(he[1]),at(he[2])}function ye(te,ae,se,le){ke(te),ke(ae),ke(le),ke(ae),ke(se),ke(le);const he=r.length/3,Le=S.generateSideWallUV(n,r,he-6,he-3,he-2,he-1);at(Le[0]),at(Le[1]),at(Le[3]),at(Le[1]),at(Le[2]),at(Le[3])}function ke(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function at(te){a.push(te.x),a.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xf(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,s=e.shapes.length;a<s;a++){const o=t[e.shapes[a]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new wa[r.type]().fromJSON(r)),new Iu(n,e.options)}}const vf={generateTopUV:function(i,e,t,n,r){const a=e[t*3],s=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new ce(a,s),new ce(o,l),new ce(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){const s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[r*3],p=e[r*3+1],g=e[r*3+2],M=e[a*3],m=e[a*3+1],f=e[a*3+2];return Math.abs(o-u)<Math.abs(s-c)?[new ce(s,1-l),new ce(c,1-d),new ce(h,1-g),new ce(M,1-f)]:[new ce(o,1-l),new ce(u,1-d),new ce(p,1-g),new ce(m,1-f)]}};function xf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Nu extends Pr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nu(e.radius,e.detail)}}class Uu extends vt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=je(r,0,Math.PI*2);const a=[],s=[],o=[],l=[],c=[],u=1/t,d=new L,h=new ce,p=new L,g=new L,M=new L;let m=0,f=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,p.x=f*1,p.y=-m,p.z=f*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:m=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(g)}for(let S=0;S<=t;S++){const A=n+S*u*r,x=Math.sin(A),E=Math.cos(A);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*x,d.y=e[b].y,d.z=e[b].x*E,s.push(d.x,d.y,d.z),h.x=S/t,h.y=b/(e.length-1),o.push(h.x,h.y);const R=l[3*b+0]*x,v=l[3*b+1],T=l[3*b+0]*E;c.push(R,v,T)}}for(let S=0;S<t;S++)for(let A=0;A<e.length-1;A++){const x=A+S*e.length,E=x,b=x+e.length,R=x+e.length+1,v=x+1;a.push(E,b,v),a.push(R,v,b)}this.setIndex(a),this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uu(e.points,e.segments,e.phiStart,e.phiLength)}}class Fu extends Pr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fu(e.radius,e.detail)}}class Na extends vt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=t/l,p=[],g=[],M=[],m=[];for(let f=0;f<u;f++){const S=f*h-s;for(let A=0;A<c;A++){const x=A*d-a;g.push(x,-S,0),M.push(0,0,1),m.push(A/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){const A=S+c*f,x=S+c*(f+1),E=S+1+c*(f+1),b=S+1+c*f;p.push(A,x,b),p.push(x,E,b)}this.setIndex(p),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(M,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ou extends vt{constructor(e=.5,t=1,n=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/r,p=new L,g=new ce;for(let M=0;M<=r;M++){for(let m=0;m<=n;m++){const f=a+m/n*s;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let M=0;M<r;M++){const m=M*(n+1);for(let f=0;f<n;f++){const S=f+m,A=S,x=S+n+1,E=S+n+2,b=S+1;o.push(A,x,b),o.push(x,E,b)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ou(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ku extends vt{constructor(e=new Ru([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],a=[],s=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(s,2));function c(u){const d=r.length/3,h=u.extractPoints(t);let p=h.shape;const g=h.holes;kn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){const S=g[m];kn.isClockWise(S)===!0&&(g[m]=S.reverse())}const M=kn.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){const S=g[m];p=p.concat(S)}for(let m=0,f=p.length;m<f;m++){const S=p[m];r.push(S.x,S.y,0),a.push(0,0,1),s.push(S.x,S.y)}for(let m=0,f=M.length;m<f;m++){const S=M[m],A=S[0]+d,x=S[1]+d,E=S[2]+d;n.push(A,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Sf(t,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const s=t[e.shapes[r]];n.push(s)}return new ku(n,e.curveSegments)}}function Sf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Bu extends vt{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(s+o,Math.PI);let c=0;const u=[],d=new L,h=new L,p=[],g=[],M=[],m=[];for(let f=0;f<=n;f++){const S=[],A=f/n,x=s+A*o,E=e*Math.cos(x),b=Math.sqrt(e*e-E*E);let R=0;f===0&&s===0?R=.5/t:f===n&&l===Math.PI&&(R=-.5/t);for(let v=0;v<=t;v++){const T=v/t,C=r+T*a;d.x=-b*Math.cos(C),d.y=E,d.z=b*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),M.push(h.x,h.y,h.z),m.push(T+R,1-A),S.push(c++)}u.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){const A=u[f][S+1],x=u[f][S],E=u[f+1][S],b=u[f+1][S+1];(f!==0||s>0)&&p.push(A,x,b),(f!==n-1||l<Math.PI)&&p.push(x,E,b)}this.setIndex(p),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(M,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class zu extends vt{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],u=[],d=[],h=new L,p=new L,g=new L;for(let M=0;M<=n;M++){const m=s+M/n*o;for(let f=0;f<=r;f++){const S=f/r*a;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),g.subVectors(p,h).normalize(),u.push(g.x,g.y,g.z),d.push(f/r),d.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=r;m++){const f=(r+1)*M+m-1,S=(r+1)*(M-1)+m-1,A=(r+1)*(M-1)+m,x=(r+1)*M+m;l.push(f,S,x),l.push(S,A,x)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Gu extends vt{constructor(e=new Tu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};const s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const o=new L,l=new L,c=new ce;let u=new L;const d=[],h=[],p=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(p,2));function M(){for(let A=0;A<t;A++)m(A);m(a===!1?t:0),S(),f()}function m(A){u=e.getPointAt(A/t,u);const x=s.normals[A],E=s.binormals[A];for(let b=0;b<=r;b++){const R=b/r*Math.PI*2,v=Math.sin(R),T=-Math.cos(R);l.x=T*x.x+v*E.x,l.y=T*x.y+v*E.y,l.z=T*x.z+v*E.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function f(){for(let A=1;A<=t;A++)for(let x=1;x<=r;x++){const E=(r+1)*(A-1)+(x-1),b=(r+1)*A+(x-1),R=(r+1)*A+x,v=(r+1)*(A-1)+x;g.push(E,b,v),g.push(b,R,v)}}function S(){for(let A=0;A<=t;A++)for(let x=0;x<=r;x++)c.x=A/t,c.y=x/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Gu(new wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if($l(r))r.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if($l(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Xt(i){const e={};for(let t=0;t<i.length;t++){const n=Zi(i[t]);for(const r in n)e[r]=n[r]}return e}function $l(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const yf={clone:Zi,merge:Xt};var bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[n].value=new L().fromArray(r.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Af extends Tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _o extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fv extends _o{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Tf extends ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wf extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rf extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ms={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ql(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ql(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ql(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Cf{constructor(e,t,n){const r=this;let a=!1,s=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Pf=new Cf;class Xo{constructor(e){this.manager=e!==void 0?e:Pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Oi=new WeakMap;class Lf extends Xo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,s=ms.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let d=Oi.get(s);d===void 0&&(d=[],Oi.set(s,d)),d.push({onLoad:t,onError:r})}return s}const o=Er("img");function l(){u(),t&&t(this);const d=Oi.get(this)||[];for(let h=0;h<d.length;h++){const p=d[h];p.onLoad&&p.onLoad(this)}Oi.delete(this),a.manager.itemEnd(e)}function c(d){u(),r&&r(d),ms.remove(`image:${e}`);const h=Oi.get(this)||[];for(let p=0;p<h.length;p++){const g=h[p];g.onError&&g.onError(d)}Oi.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ms.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}}class Ov extends Xo{constructor(e){super(e)}load(e,t,n,r){const a=new Gt,s=new Lf(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}}class qo extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Df extends qo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const gs=new ut,jl=new L,ec=new L;class Hu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;jl.setFromMatrixPosition(e.matrixWorld),t.position.copy(jl),ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ec),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gs,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===br||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sa=new L,oa=new Ji,gn=new L;class Wu extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sa,oa,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,oa,gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sa,oa,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,oa,gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new L,tc=new ce,nc=new ce;class Bt extends Wu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,tc,nc),t.subVectors(nc,tc)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(mr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class If extends Hu{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}}class Nf extends qo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new If}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ua extends Wu{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Uf extends Hu{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ic extends qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Uf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class kv extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ki=-90,Bi=1;class Ff extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bt(ki,Bi,e,t);r.layers=this.layers,this.add(r);const a=new Bt(ki,Bi,e,t);a.layers=this.layers,this.add(a);const s=new Bt(ki,Bi,e,t);s.layers=this.layers,this.add(s);const o=new Bt(ki,Bi,e,t);o.layers=this.layers,this.add(o);const l=new Bt(ki,Bi,e,t);l.layers=this.layers,this.add(l);const c=new Bt(ki,Bi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Of extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const rc=new ut;class kf{constructor(e,t,n=0,r=1/0){this.ray=new Ia(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rc),this}intersectObject(e,t=!0,n=[]){return vo(e,this,n,t),n.sort(ac),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)vo(e[r],this,n,t);return n.sort(ac),n}}function ac(i,e){return i.distance-e.distance}function vo(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const a=i.children;for(let s=0,o=a.length;s<o;s++)vo(a[s],e,t,!0)}}const tl=class tl{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};tl.prototype.isMatrix2=!0;let sc=tl;function oc(i,e,t,n){const r=Bf(n);switch(t){case su:return i*e;case Do:return i*e/r.components*r.byteLength;case Io:return i*e/r.components*r.byteLength;case vi:return i*e*2/r.components*r.byteLength;case No:return i*e*2/r.components*r.byteLength;case ou:return i*e*3/r.components*r.byteLength;case dn:return i*e*4/r.components*r.byteLength;case Uo:return i*e*4/r.components*r.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ks:case zs:return Math.max(i,16)*Math.max(e,8)/4;case Os:case Bs:return Math.max(i,8)*Math.max(e,8)/2;case Gs:case Vs:case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hs:case Sa:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ks:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zs:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Js:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $s:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qs:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case js:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oo:case lo:case co:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uo:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case fo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bf(i){switch(i){case Zt:case nu:return{byteLength:1,components:1};case Mr:case iu:case An:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case En:case Co:case hn:return{byteLength:4,components:1};case ru:case au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:To}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=To);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xu(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function zf(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],M=d[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++h,d[h]=M)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const M=d[p];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Bp=`uniform sampler2D dfgLUT;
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
}`,zp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,hg=`#define STANDARD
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
}`,dg=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Gf,alphahash_pars_fragment:Vf,alphamap_fragment:Hf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:Kf,batching_pars_vertex:Zf,batching_vertex:Jf,begin_vertex:$f,beginnormal_vertex:Qf,bsdfs:jf,iridescence_fragment:ep,bumpmap_pars_fragment:tp,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:sp,color_pars_fragment:op,color_pars_vertex:lp,color_vertex:cp,common:up,cube_uv_reflection_fragment:hp,defaultnormal_vertex:dp,displacementmap_pars_vertex:fp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:_p,colorspace_pars_fragment:vp,envmap_fragment:xp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:Mp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Ip,envmap_vertex:bp,fog_vertex:Ep,fog_pars_vertex:Ap,fog_fragment:Tp,fog_pars_fragment:wp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Lp,lights_pars_begin:Dp,lights_toon_fragment:Np,lights_toon_pars_fragment:Up,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:kp,lights_physical_pars_fragment:Bp,lights_fragment_begin:zp,lights_fragment_maps:Gp,lights_fragment_end:Vp,lightprobes_pars_fragment:Hp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:Kp,map_pars_fragment:Zp,map_particle_fragment:Jp,map_particle_pars_fragment:$p,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:jp,morphinstance_vertex:em,morphcolor_vertex:tm,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:rm,normal_fragment_begin:am,normal_fragment_maps:sm,normal_pars_fragment:om,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:fm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:_m,project_vertex:vm,dithering_fragment:xm,dithering_pars_fragment:Sm,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:Em,shadowmap_vertex:Am,shadowmask_pars_fragment:Tm,skinbase_vertex:wm,skinning_pars_vertex:Rm,skinning_vertex:Cm,skinnormal_vertex:Pm,specularmap_fragment:Lm,specularmap_pars_fragment:Dm,tonemapping_fragment:Im,tonemapping_pars_fragment:Nm,transmission_fragment:Um,transmission_pars_fragment:Fm,uv_pars_fragment:Om,uv_pars_vertex:km,uv_vertex:Bm,worldpos_vertex:zm,background_vert:Gm,background_frag:Vm,backgroundCube_vert:Hm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:Km,distance_vert:Zm,distance_frag:Jm,equirect_vert:$m,equirect_frag:Qm,linedashed_vert:jm,linedashed_frag:eg,meshbasic_vert:tg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:rg,meshmatcap_vert:ag,meshmatcap_frag:sg,meshnormal_vert:og,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:ug,meshphysical_vert:hg,meshphysical_frag:dg,meshtoon_vert:fg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:_g,shadow_frag:vg,sprite_vert:xg,sprite_frag:Sg},Se={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Sn={basic:{uniforms:Xt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Xt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Xt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Xt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Xt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Xt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Xt([Se.points,Se.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Xt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Xt([Se.common,Se.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Xt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Xt([Se.sprite,Se.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Xt([Se.common,Se.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Xt([Se.lights,Se.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Sn.physical={uniforms:Xt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const la={r:0,b:0,g:0},Mg=new ut,qu=new Xe;qu.set(-1,0,0,0,1,0,0,0,1);function yg(i,e,t,n,r,a){const s=new Ye(0);let o=r===!0?0:1,l,c,u=null,d=0,h=null;function p(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){const x=S.backgroundBlurriness>0;A=e.get(A,x)}return A}function g(S){let A=!1;const x=p(S);x===null?m(s,o):x&&x.isColor&&(m(x,1),A=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,A){const x=p(A);x&&(x.isCubeTexture||x.mapping===Da)?(c===void 0&&(c=new Dt(new $i(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Zi(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qu),c.material.toneMapped=it.getTransfer(x.colorSpace)!==ct,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Dt(new Na(2,2),new Tn({name:"BackgroundMaterial",uniforms:Zi(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,A){S.getRGB(la,Vu(i)),t.buffers.color.setClear(la.r,la.g,la.b,A,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,A=1){s.set(S),o=A,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(s,o)},render:g,addToRenderList:M,dispose:f}}function bg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let a=r,s=!1;function o(I,k,U,N,B){let W=!1;const q=d(I,N,U,k);a!==q&&(a=q,c(a.object)),W=p(I,N,U,B),W&&g(I,N,U,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,x(I,k,U,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function d(I,k,U,N){const B=N.wireframe===!0;let W=n[k.id];W===void 0&&(W={},n[k.id]=W);const q=I.isInstancedMesh===!0?I.id:0;let ne=W[q];ne===void 0&&(ne={},W[q]=ne);let H=ne[U.id];H===void 0&&(H={},ne[U.id]=H);let K=H[B];return K===void 0&&(K=h(l()),H[B]=K),K}function h(I){const k=[],U=[],N=[];for(let B=0;B<t;B++)k[B]=0,U[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:N,object:I,attributes:{},index:null}}function p(I,k,U,N){const B=a.attributes,W=k.attributes;let q=0;const ne=U.getAttributes();for(const H in ne)if(ne[H].location>=0){const ee=B[H];let we=W[H];if(we===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(we=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(we=I.instanceColor)),ee===void 0||ee.attribute!==we||we&&ee.data!==we.data)return!0;q++}return a.attributesNum!==q||a.index!==N}function g(I,k,U,N){const B={},W=k.attributes;let q=0;const ne=U.getAttributes();for(const H in ne)if(ne[H].location>=0){let ee=W[H];ee===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor));const we={};we.attribute=ee,ee&&ee.data&&(we.data=ee.data),B[H]=we,q++}a.attributes=B,a.attributesNum=q,a.index=N}function M(){const I=a.newAttributes;for(let k=0,U=I.length;k<U;k++)I[k]=0}function m(I){f(I,0)}function f(I,k){const U=a.newAttributes,N=a.enabledAttributes,B=a.attributeDivisors;U[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),B[I]!==k&&(i.vertexAttribDivisor(I,k),B[I]=k)}function S(){const I=a.newAttributes,k=a.enabledAttributes;for(let U=0,N=k.length;U<N;U++)k[U]!==I[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function A(I,k,U,N,B,W,q){q===!0?i.vertexAttribIPointer(I,k,U,B,W):i.vertexAttribPointer(I,k,U,N,B,W)}function x(I,k,U,N){M();const B=N.attributes,W=U.getAttributes(),q=k.defaultAttributeValues;for(const ne in W){const H=W[ne];if(H.location>=0){let K=B[ne];if(K===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){const ee=K.normalized,we=K.itemSize,pe=e.get(K);if(pe===void 0)continue;const Je=pe.buffer,We=pe.type,et=pe.bytesPerElement,J=We===i.INT||We===i.UNSIGNED_INT||K.gpuType===Co;if(K.isInterleavedBufferAttribute){const Q=K.data,me=Q.stride,Be=K.offset;if(Q.isInstancedInterleavedBuffer){for(let ye=0;ye<H.locationSize;ye++)f(H.location+ye,Q.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ye=0;ye<H.locationSize;ye++)m(H.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let ye=0;ye<H.locationSize;ye++)A(H.location+ye,we/H.locationSize,We,ee,me*et,(Be+we/H.locationSize*ye)*et,J)}else{if(K.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)f(H.location+Q,K.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<H.locationSize;Q++)m(H.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Q=0;Q<H.locationSize;Q++)A(H.location+Q,we/H.locationSize,We,ee,we*et,we/H.locationSize*Q*et,J)}}else if(q!==void 0){const ee=q[ne];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(H.location,ee);break;case 3:i.vertexAttrib3fv(H.location,ee);break;case 4:i.vertexAttrib4fv(H.location,ee);break;default:i.vertexAttrib1fv(H.location,ee)}}}}S()}function E(){T();for(const I in n){const k=n[I];for(const U in k){const N=k[U];for(const B in N){const W=N[B];for(const q in W)u(W[q].object),delete W[q];delete N[B]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;const k=n[I.id];for(const U in k){const N=k[U];for(const B in N){const W=N[B];for(const q in W)u(W[q].object),delete W[q];delete N[B]}}delete n[I.id]}function R(I){for(const k in n){const U=n[k];for(const N in U){const B=U[N];if(B[I.id]===void 0)continue;const W=B[I.id];for(const q in W)u(W[q].object),delete W[q];delete B[I.id]}}}function v(I){for(const k in n){const U=n[k],N=I.isInstancedMesh===!0?I.id:0,B=U[N];if(B!==void 0){for(const W in B){const q=B[W];for(const ne in q)u(q[ne].object),delete q[ne];delete B[W]}delete U[N],Object.keys(U).length===0&&delete n[k]}}}function T(){C(),s=!0,a!==r&&(a=r,c(a.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function Eg(i,e,t){let n;function r(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function s(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Ag(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(R){return!(R!==dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const v=R===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Zt&&R!==hn&&!v&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:x,maxSamples:E,samples:b}}function Tg(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new Nn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||n!==0||r;return r=h,n=d.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!r||g===null||g.length===0||a&&!m)a?u(null):c();else{const S=a?0:n,A=S*4;let x=f.clippingState||null;l.value=x,x=u(g,h,A,p);for(let E=0;E!==A;++E)x[E]=t[E];f.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){const M=d!==null?d.length:0;let m=null;if(M!==0){if(m=l.value,g!==!0||m===null){const f=p+M*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,x=p;A!==M;++A,x+=4)s.copy(d[A]).applyMatrix4(S,o),s.normal.toArray(m,x),m[x+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}const Wi=4,wg=6,Rg=20,Cg=256,sr=new Ua,lc=new Ye;let _s=null,vs=0,xs=0,Ss=!1;const Pg=new L,ci=new L;class xo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){const{size:s=256,position:o=Pg}=a;_s=this._renderer.getRenderTarget(),vs=this._renderer.getActiveCubeFace(),xs=this._renderer.getActiveMipmapLevel(),Ss=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(_s,vs,xs),this._renderer.xr.enabled=Ss,e.scissorTest=!1,zi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_i||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_s=this._renderer.getRenderTarget(),vs=this._renderer.getActiveCubeFace(),xs=this._renderer.getActiveMipmapLevel(),Ss=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:An,format:dn,colorSpace:ba,depthBuffer:!1},r=cc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cc(e,t,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Lg(a)),this._blurMaterial=Ig(a,e,t),this._ggxMaterial=Dg(a,e,t)}return r}_compileMaterial(e){const t=new Dt(new vt,e);this._renderer.compile(t,sr)}_sceneToCubeUV(e,t,n,r,a){const l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(lc),d.toneMapping=yn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Dt(new $i,new mu({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,m=M.material;let f=!1;const S=e.background;S?S.isColor&&(m.color.copy(S),e.background=null,f=!0):(m.color.copy(lc),f=!0);for(let A=0;A<6;A++){const x=A%3;x===0?(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[A],a.y,a.z)):x===1?(l.up.set(0,0,c[A]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[A],a.z)):(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[A]));const E=this._cubeSize;zi(r,x*E,A>2?E:0,E,E),d.setRenderTarget(r),f&&d.render(M,l),d.render(e,l)}d.toneMapping=p,d.autoClear=h,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===_i||e.mapping===Yi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uc());const a=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;zi(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(s,sr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[n];o.material=s;const l=s.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=c*1.25,p=d*h,{_lodMax:g}=this,M=this._sizeLods[n],m=3*M*(n>g-Wi?n-g+Wi:0),f=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,zi(a,m,f,3*M,2*M),r.setRenderTarget(a),r.render(o,sr),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-n,zi(e,m,f,3*M,2*M),r.setRenderTarget(e),r.render(o,sr)}_blur(e,t,n,r){const a=this._pingPongRenderTarget,s=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,n,s),this._blurPass(a,e,n,n,s)}_blurPass(e,t,n,r,a){const s=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-n;const u=this._sizeLods[r],d=3*u*(r>this._lodMax-Wi?r-this._lodMax+Wi:0),h=4*(this._cubeSize-u);zi(t,d,h,3*u,2*u),s.setRenderTarget(t),s.render(l,sr)}}function Lg(i){const e=[],t=[];let n=i;const r=i-Wi+1+wg;for(let a=0;a<r;a++){const s=Math.pow(2,n);e.push(s);const o=1/(s-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,h=6,p=3,g=new Float32Array(p*h*d),M=new Float32Array(p*h*d);for(let f=0;f<d;f++){const S=f%3*2/3-1,A=f>2?0:-1,x=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];g.set(x,p*h*f);for(let E=0;E<h;E++){const b=u[E*2]*2-1,R=u[E*2+1]*2-1;f===0?ci.set(1,R,b):f===1?ci.set(-b,1,-R):f===2?ci.set(-b,R,1):f===3?ci.set(-1,R,-b):f===4?ci.set(-b,-1,R):ci.set(b,R,-1),ci.toArray(M,(f*h+E)*p)}}const m=new vt;m.setAttribute("position",new bn(g,p)),m.setAttribute("outputDirection",new bn(M,p)),t.push(new Dt(m,null)),n>Wi&&n--}return{lodMeshes:t,sizeLods:e}}function cc(i,e,t){const n=new fn(i,e,t);return n.texture.mapping=Da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zi(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Dg(i,e,t){return new Tn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Cg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Ig(i,e,t){return new Tn({name:"SphericalGaussianBlur",defines:{SAMPLES:Rg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function uc(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function hc(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Fa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Yu extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _u(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $i(5,5,5),a=new Tn({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:Bn});a.uniforms.tEquirect.value=t;const s=new Dt(r,a),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=zt),new Ff(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}function Ng(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?s(h):a(h)}function a(h){if(h&&h.isTexture){const p=h.mapping;if(p===Ga||p===Va)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const M=new Yu(g.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture){const p=h.mapping,g=p===Ga||p===Va,M=p===_i||p===Yi;if(g||M){let m=t.get(h);const f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new xo(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const S=h.image;return g&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new xo(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===Ga?h.mapping=_i:p===Va&&(h.mapping=Yi),h}function l(h){let p=0;const g=6;for(let M=0;M<g;M++)h[M]!==void 0&&p++;return p===g}function c(h){const p=h.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function Ug(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Xi("WebGLRenderer: "+n+" extension not supported."),r}}}function Fg(i,e,t,n){const r={},a=new WeakMap;function s(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",s),delete r[h.id];const p=a.get(h);p&&(e.remove(p),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",s),r[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(d){const h=[],p=d.index,g=d.attributes.position;let M=0;if(g===void 0)return;if(p!==null){const S=p.array;M=p.version;for(let A=0,x=S.length;A<x;A+=3){const E=S[A+0],b=S[A+1],R=S[A+2];h.push(E,b,b,R,R,E)}}else{const S=g.array;M=g.version;for(let A=0,x=S.length/3-1;A<x;A+=3){const E=A+0,b=A+1,R=A+2;h.push(E,b,b,R,R,E)}}const m=new(g.count>=65535?pu:fu)(h,1);m.version=M;const f=a.get(d);f&&e.remove(f),a.set(d,m)}function u(d){const h=a.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Og(i,e,t){let n;function r(d){n=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,h){i.drawElements(n,h,a,d*s),t.update(h,n,1)}function c(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,a,d*s,p),t.update(h,n,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,d,0,p);let M=0;for(let m=0;m<p;m++)M+=h[m];t.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function kg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:rt("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Bg(i,e,t){const n=new WeakMap,r=new gt;function a(s,o,l){const c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let T=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let A=0;p===!0&&(A=1),g===!0&&(A=2),M===!0&&(A=3);let x=o.attributes.position.count*A,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*E*4*d),R=new cu(b,x,E,d);R.type=hn,R.needsUpdate=!0;const v=A*4;for(let C=0;C<d;C++){const I=m[C],k=f[C],U=S[C],N=x*E*4*C;for(let B=0;B<I.count;B++){const W=B*v;p===!0&&(r.fromBufferAttribute(I,B),b[N+W+0]=r.x,b[N+W+1]=r.y,b[N+W+2]=r.z,b[N+W+3]=0),g===!0&&(r.fromBufferAttribute(k,B),b[N+W+4]=r.x,b[N+W+5]=r.y,b[N+W+6]=r.z,b[N+W+7]=0),M===!0&&(r.fromBufferAttribute(U,B),b[N+W+8]=r.x,b[N+W+9]=r.y,b[N+W+10]=r.z,b[N+W+11]=U.itemSize===4?r.w:1)}}h={count:d,texture:R,size:new ce(x,E)},n.set(o,h),o.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function zg(i,e,t,n,r){let a=new WeakMap;function s(c){const u=r.render.frame,d=c.geometry,h=e.get(c,d);if(a.get(h)!==u&&(e.update(h),a.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==u&&(p.update(),a.set(p,u))}return h}function o(){a=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}const Gg={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[$c]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function Vg(i,e,t,n,r,a){const s=new fn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new vt;c.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ke([0,2,0,0,2,0],2));const u=new Af({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Dt(c,u),h=new Ua(-1,1,1,-1,0,1);let p=null,g=null,M=!1,m,f=null,S=[],A=!1;this.setSize=function(x,E){s.setSize(x,E),o!==null&&o.setSize(x,E),l!==null&&l.setSize(x,E);for(let b=0;b<S.length;b++){const R=S[b];R.setSize&&R.setSize(x,E)}},this.setEffects=function(x){S=x,A=S.length>0&&S[0].isRenderPass===!0;const E=s.width,b=s.height;S.length>0&&o===null&&(o=new fn(E,b,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new fn(E,b,{type:An,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<S.length;R++){const v=S[R];v.setSize&&v.setSize(E,b)}},this.begin=function(x,E){if(M||x.toneMapping===yn&&S.length===0)return!1;if(f=E,E!==null){const b=E.width,R=E.height;(s.width!==b||s.height!==R)&&this.setSize(b,R)}return A===!1&&x.setRenderTarget(s),m=x.toneMapping,x.toneMapping=yn,!0},this.hasRenderPass=function(){return A},this.end=function(x,E){x.toneMapping=m,M=!0;let b=s,R=o;for(let v=0;v<S.length;v++){const T=S[v];T.enabled!==!1&&(T.render(x,R,b,E),T.needsSwap!==!1&&(b=R,R=R===o?l:o))}if(p!==x.outputColorSpace||g!==x.toneMapping){p=x.outputColorSpace,g=x.toneMapping,u.defines={},it.getTransfer(p)===ct&&(u.defines.SRGB_TRANSFER="");const v=Gg[g];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,x.setRenderTarget(f),x.render(d,h),f=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const Ku=new Gt,So=new Tr(1,1),Zu=new cu,Ju=new xd,$u=new _u,dc=[],fc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function Qi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=dc[r];if(a===void 0&&(a=new Float32Array(r),dc[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oa(i,e){let t=fc[e];t===void 0&&(t=new Int32Array(e),fc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function Xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function Yg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;gc.set(n),i.uniformMatrix2fv(this.addr,!1,gc),wt(t,n)}}function Kg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;mc.set(n),i.uniformMatrix3fv(this.addr,!1,mc),wt(t,n)}}function Zg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),wt(t,n)}}function Jg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function Qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function e0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function t0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function n0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function i0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function r0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?(So.compareFunction=t.isReversedDepthBuffer()?Oo:Fo,a=So):a=Ku,t.setTexture2D(e||a,r)}function a0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ju,r)}function s0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||$u,r)}function o0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Zu,r)}function l0(i){switch(i){case 5126:return Hg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return Kg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return $g;case 35668:case 35672:return Qg;case 35669:case 35673:return jg;case 5125:return e0;case 36294:return t0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return o0}}function c0(i,e){i.uniform1fv(this.addr,e)}function u0(i,e){const t=Qi(e,this.size,2);i.uniform2fv(this.addr,t)}function h0(i,e){const t=Qi(e,this.size,3);i.uniform3fv(this.addr,t)}function d0(i,e){const t=Qi(e,this.size,4);i.uniform4fv(this.addr,t)}function f0(i,e){const t=Qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function p0(i,e){const t=Qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function m0(i,e){const t=Qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function g0(i,e){i.uniform1iv(this.addr,e)}function _0(i,e){i.uniform2iv(this.addr,e)}function v0(i,e){i.uniform3iv(this.addr,e)}function x0(i,e){i.uniform4iv(this.addr,e)}function S0(i,e){i.uniform1uiv(this.addr,e)}function M0(i,e){i.uniform2uiv(this.addr,e)}function y0(i,e){i.uniform3uiv(this.addr,e)}function b0(i,e){i.uniform4uiv(this.addr,e)}function E0(i,e,t){const n=this.cache,r=e.length,a=Oa(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=So:s=Ku;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function A0(i,e,t){const n=this.cache,r=e.length,a=Oa(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Ju,a[s])}function T0(i,e,t){const n=this.cache,r=e.length,a=Oa(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||$u,a[s])}function w0(i,e,t){const n=this.cache,r=e.length,a=Oa(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Zu,a[s])}function R0(i){switch(i){case 5126:return c0;case 35664:return u0;case 35665:return h0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return x0;case 5125:return S0;case 36294:return M0;case 36295:return y0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return w0}}class C0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l0(t.type)}}class P0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R0(t.type)}}class L0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],n)}}}const Ms=/(\w+)(\])?(\[|\.)?/g;function _c(i,e){i.seq.push(e),i.map[e.id]=e}function D0(i,e,t){const n=i.name,r=n.length;for(Ms.lastIndex=0;;){const a=Ms.exec(n),s=Ms.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){_c(t,c===void 0?new C0(o,i,e):new P0(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new L0(o),_c(t,d)),t=d}}}class _a{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);D0(o,l,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function vc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const I0=37297;let N0=0;function U0(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const xc=new Xe;function F0(i){it._getMatrix(xc,it.workingColorSpace,i);const e=`mat3( ${xc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+U0(i.getShaderSource(e),o)}else return a}function O0(i,e){const t=F0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const k0={[Zc]:"Linear",[Jc]:"Reinhard",[$c]:"Cineon",[Ro]:"ACESFilmic",[jc]:"AgX",[eu]:"Neutral",[Qc]:"Custom"};function B0(i,e){const t=k0[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ca=new L;function z0(){it.getLuminanceCoefficients(ca);const i=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function V0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function hr(i){return i!==""}function Mc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(i){return i.replace(W0,q0)}const X0=new Map;function q0(i,e){let t=Qe[e];if(t===void 0){const n=X0.get(e);if(n!==void 0)t=Qe[n],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Mo(t)}const Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(i){return i.replace(Y0,K0)}function K0(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Ec(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Z0={[fr]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function J0(i){return Z0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $0={[_i]:"ENVMAP_TYPE_CUBE",[Yi]:"ENVMAP_TYPE_CUBE",[Da]:"ENVMAP_TYPE_CUBE_UV"};function Q0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":$0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const j0={[Yi]:"ENVMAP_MODE_REFRACTION"};function e_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":j0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const t_={[wo]:"ENVMAP_BLENDING_MULTIPLY",[Uh]:"ENVMAP_BLENDING_MIX",[Fh]:"ENVMAP_BLENDING_ADD"};function n_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t_[i.combine]||"ENVMAP_BLENDING_NONE"}function i_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function r_(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=J0(t),c=Q0(t),u=e_(t),d=n_(t),h=i_(t),p=G0(t),g=V0(a),M=r.createProgram();let m,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hr).join(`
`),f.length>0&&(f+=`
`)):(m=[Ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),f=[Ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yn?"#define TONE_MAPPING":"",t.toneMapping!==yn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==yn?B0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,O0("linearToOutputTexel",t.outputColorSpace),z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hr).join(`
`)),s=Mo(s),s=Mc(s,t),s=yc(s,t),o=Mo(o),o=Mc(o,t),o=yc(o,t),s=bc(s),o=bc(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const A=S+m+s,x=S+f+o,E=vc(r,r.VERTEX_SHADER,A),b=vc(r,r.FRAGMENT_SHADER,x);r.attachShader(M,E),r.attachShader(M,b),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function R(I){if(i.debug.checkShaderErrors){const k=r.getProgramInfoLog(M)||"",U=r.getShaderInfoLog(E)||"",N=r.getShaderInfoLog(b)||"",B=k.trim(),W=U.trim(),q=N.trim();let ne=!0,H=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,E,b);else{const K=Sc(r,E,"vertex"),ee=Sc(r,b,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+K+`
`+ee)}else B!==""?Ve("WebGLProgram: Program Info Log:",B):(W===""||q==="")&&(H=!1);H&&(I.diagnostics={runnable:ne,programLog:B,vertexShader:{log:W,prefix:m},fragmentShader:{log:q,prefix:f}})}r.deleteShader(E),r.deleteShader(b),v=new _a(r,M),T=H0(r,M)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(M,I0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N0++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=b,this}let a_=0;class s_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new o_(e),t.set(e,n)),n}}class o_{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}}function l_(i){return i===vi||i===Sa||i===Ma}function c_(i,e,t,n,r,a){const s=new zo,o=new s_,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function M(v,T,C,I,k,U){const N=I.fog,B=k.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ne=e.get(v.envMap||W,q),H=ne&&ne.mapping===Da?ne.image.height:null,K=p[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&Ve("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,we=ee!==void 0?ee.length:0;let pe=0;B.morphAttributes.position!==void 0&&(pe=1),B.morphAttributes.normal!==void 0&&(pe=2),B.morphAttributes.color!==void 0&&(pe=3);let Je,We,et,J;if(K){const ft=Sn[K];Je=ft.vertexShader,We=ft.fragmentShader}else{Je=v.vertexShader,We=v.fragmentShader;const ft=o.getVertexShaderStage(v),ot=o.getFragmentShaderStage(v);o.update(v,ft,ot),et=ft.id,J=ot.id}const Q=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Be=k.isInstancedMesh===!0,ye=k.isBatchedMesh===!0,ke=!!v.map,at=!!v.matcap,te=!!ne,ae=!!v.aoMap,se=!!v.lightMap,le=!!v.bumpMap&&v.wireframe===!1,he=!!v.normalMap,Le=!!v.displacementMap,Fe=!!v.emissiveMap,Ge=!!v.metalnessMap,He=!!v.roughnessMap,D=v.anisotropy>0,re=v.clearcoat>0,oe=v.dispersion>0,w=v.retroreflectivity>0,_=v.iridescence>0,P=v.sheen>0,z=v.transmission>0,Y=D&&!!v.anisotropyMap,ue=re&&!!v.clearcoatMap,de=re&&!!v.clearcoatNormalMap,Z=re&&!!v.clearcoatRoughnessMap,$=_&&!!v.iridescenceMap,fe=_&&!!v.iridescenceThicknessMap,De=P&&!!v.sheenColorMap,ge=P&&!!v.sheenRoughnessMap,_e=!!v.specularMap,Ue=!!v.specularColorMap,ze=!!v.specularIntensityMap,Ze=z&&!!v.transmissionMap,O=z&&!!v.thicknessMap,ve=!!v.gradientMap,j=!!v.alphaMap,xe=v.alphaTest>0,Ee=!!v.alphaHash,ie=!!v.extensions;let Oe=yn;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Oe=i.toneMapping);const Ie={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:Je,fragmentShader:We,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:J,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:ye,batchingColor:ye&&k._colorsTexture!==null,instancing:Be,instancingColor:Be&&k.instanceColor!==null,instancingMorph:Be&&k.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ke,matcap:at,envMap:te,envMapMode:te&&ne.mapping,envMapCubeUVHeight:H,aoMap:ae,lightMap:se,bumpMap:le,normalMap:he,displacementMap:Le,emissiveMap:Fe,normalMapObjectSpace:he&&v.normalMapType===Bh,normalMapTangentSpace:he&&v.normalMapType===ya,packedNormalMap:he&&v.normalMapType===ya&&l_(v.normalMap.format),metalnessMap:Ge,roughnessMap:He,anisotropy:D,anisotropyMap:Y,clearcoat:re,clearcoatMap:ue,clearcoatNormalMap:de,clearcoatRoughnessMap:Z,dispersion:oe,retroreflection:w,iridescence:_,iridescenceMap:$,iridescenceThicknessMap:fe,sheen:P,sheenColorMap:De,sheenRoughnessMap:ge,specularMap:_e,specularColorMap:Ue,specularIntensityMap:ze,transmission:z,transmissionMap:Ze,thicknessMap:O,gradientMap:ve,opaque:v.transparent===!1&&v.blending===pr&&v.alphaToCoverage===!1,alphaMap:j,alphaTest:xe,alphaHash:Ee,combine:v.combine,mapUv:ke&&g(v.map.channel),aoMapUv:ae&&g(v.aoMap.channel),lightMapUv:se&&g(v.lightMap.channel),bumpMapUv:le&&g(v.bumpMap.channel),normalMapUv:he&&g(v.normalMap.channel),displacementMapUv:Le&&g(v.displacementMap.channel),emissiveMapUv:Fe&&g(v.emissiveMap.channel),metalnessMapUv:Ge&&g(v.metalnessMap.channel),roughnessMapUv:He&&g(v.roughnessMap.channel),anisotropyMapUv:Y&&g(v.anisotropyMap.channel),clearcoatMapUv:ue&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:De&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(v.sheenRoughnessMap.channel),specularMapUv:_e&&g(v.specularMap.channel),specularColorMapUv:Ue&&g(v.specularColorMap.channel),specularIntensityMapUv:ze&&g(v.specularIntensityMap.channel),transmissionMapUv:Ze&&g(v.transmissionMap.channel),thicknessMapUv:O&&g(v.thicknessMap.channel),alphaMapUv:j&&g(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(he||D),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(ke||j),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:pe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ke&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&it.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Fn,flipSided:v.side===qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function m(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)T.push(C),T.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(f(T,v),S(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function f(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function S(v,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function A(v){const T=p[v.type];let C;if(T){const I=Sn[T];C=yf.clone(I.uniforms)}else C=v.uniforms;return C}function x(v,T){let C=u.get(T);return C!==void 0?++C.usedTimes:(C=new r_(i,T,v,r),c.push(C),u.set(T,C)),C}function E(v){if(--v.usedTimes===0){const T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function R(){o.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:A,acquireProgram:x,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:R}}function u_(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,l){i.get(s)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function h_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ac(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tc(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,M,m,f){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:p,material:g,materialVariant:s(h),groupOrder:M,renderOrder:h.renderOrder,z:m,group:f},i[e]=S):(S.id=h.id,S.object=h,S.geometry=p,S.material=g,S.materialVariant=s(h),S.groupOrder=M,S.renderOrder=h.renderOrder,S.z=m,S.group=f),e++,S}function l(h,p,g,M,m,f,S){S.reversedDepth===!0&&(m=-m);const A=o(h,p,g,M,m,f);g.transmission>0?n.push(A):g.transparent===!0?r.push(A):t.push(A)}function c(h,p,g,M,m,f){const S=o(h,p,g,M,m,f);g.transmission>0?n.unshift(S):g.transparent===!0?r.unshift(S):t.unshift(S)}function u(h,p){t.length>1&&t.sort(h||h_),n.length>1&&n.sort(p||Ac),r.length>1&&r.sort(p||Ac)}function d(){for(let h=e,p=i.length;h<p;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:l,unshift:c,finish:d,sort:u}}function d_(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new Tc,i.set(n,[s])):r>=a.length?(s=new Tc,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function f_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ye};break;case"SpotLight":t={position:new L,direction:new L,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function p_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let m_=0;function g_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function __(i){const e=new f_,t=p_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const r=new L,a=new ut,s=new ut;function o(c){let u=0,d=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let p=0,g=0,M=0,m=0,f=0,S=0,A=0,x=0,E=0,b=0,R=0,v=0,T=0,C=0;c.sort(g_);for(let k=0,U=c.length;k<U;k++){const N=c[k],B=N.color,W=N.intensity,q=N.distance;let ne=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===vi?ne=N.shadow.map.texture:ne=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=B.r*W,d+=B.g*W,h+=B.b*W;else if(N.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(N.sh.coefficients[H],W);C++}else if(N.isSunLight){const H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,ee=t.get(N);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=ne;const we=K.getViewportCount();for(let pe=0;pe<we;pe++)n.sunShadowMatrix[M+pe]=K.getMatrix(pe),n.sunShadowCascade[M+pe]=K._cascadeData[pe];M+=we,g++}n.sun[p]=H,p++}else if(N.isDirectionalLight){const H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,ee=t.get(N);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=N.shadow.matrix,E++}n.directional[m]=H,m++}else if(N.isSpotLight){const H=e.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(B).multiplyScalar(W),H.distance=q,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[S]=H;const K=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,K.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[S]=K.matrix,N.castShadow){const ee=t.get(N);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.spotShadow[S]=ee,n.spotShadowMap[S]=ne,R++}S++}else if(N.isRectAreaLight){const H=e.get(N);H.color.copy(B).multiplyScalar(W),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[A]=H,A++}else if(N.isPointLight){const H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){const K=N.shadow,ee=t.get(N);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,ee.shadowCameraNear=K.camera.near,ee.shadowCameraFar=K.camera.far,n.pointShadow[f]=ee,n.pointShadowMap[f]=ne,n.pointShadowMatrix[f]=N.shadow.matrix,b++}n.point[f]=H,f++}else if(N.isHemisphereLight){const H=e.get(N);H.skyColor.copy(N.color).multiplyScalar(W),H.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[x]=H,x++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==f||I.spotLength!==S||I.rectAreaLength!==A||I.hemiLength!==x||I.numSunShadows!==g||I.numDirectionalShadows!==E||I.numPointShadows!==b||I.numSpotShadows!==R||I.numSpotMaps!==v||I.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=m,n.spot.length=S,n.rectArea.length=A,n.point.length=f,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.sunLength=p,I.directionalLength=m,I.pointLength=f,I.spotLength=S,I.rectAreaLength=A,I.hemiLength=x,I.numSunShadows=g,I.numDirectionalShadows=E,I.numPointShadows=b,I.numSpotShadows=R,I.numSpotMaps=v,I.numLightProbes=C,n.version=m_++)}function l(c,u){let d=0,h=0,p=0,g=0,M=0,m=0;const f=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const x=c[S];if(x.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(f),d++}else if(x.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),h++}else if(x.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),g++}else if(x.isRectAreaLight){const E=n.rectArea[M];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),s.identity(),a.copy(x.matrixWorld),a.premultiply(f),s.extractRotation(a),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),M++}else if(x.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function wc(i){const e=new __(i),t=[],n=[],r=[];function a(h){d.camera=h,t.length=0,n.length=0,r.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function l(h){r.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:u,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function v_(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new wc(i),e.set(r,[o])):a>=s.length?(o=new wc(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`,M_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],y_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Rc=new ut,or=new L,ys=new L;function b_(i,e,t){let n=new Go;const r=new ce,a=new ce,s=new gt,o=new wf,l=new Rf,c={},u=t.maxTextureSize,d={[gi]:qt,[qt]:gi,[Fn]:Fn},h=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:x_,fragmentShader:S_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new vt;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Dt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let f=this.type;this.render=function(b,R,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===qc&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);const T=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Bn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const U=f!==this.type;U&&R.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=b.length;N<B;N++){const W=b[N],q=W.shadow;if(q===void 0){Ve("WebGLShadowMap:",W,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const ne=q.getFrameExtents();r.multiply(ne),a.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/ne.x),r.x=a.x*ne.x,q.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/ne.y),r.y=a.y*ne.y,q.mapSize.y=a.y));const H=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=H,q.map===null||U===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===cr){if(W.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new fn(r.x,r.y,{format:vi,type:An,minFilter:zt,magFilter:zt,generateMipmaps:!1}),q.map.texture.name=W.name+".shadowMap",q.map.depthTexture=new Tr(r.x,r.y,hn),q.map.depthTexture.name=W.name+".shadowMapDepth",q.map.depthTexture.format=Gn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Nt,q.map.depthTexture.magFilter=Nt}else W.isPointLight?(q.map=new Yu(r.x),q.map.depthTexture=new zd(r.x,En)):(q.map=new fn(r.x,r.y),q.map.depthTexture=new Tr(r.x,r.y,En)),q.map.depthTexture.name=W.name+".shadowMap",q.map.depthTexture.format=Gn,this.type===fr?(q.map.depthTexture.compareFunction=H?Oo:Fo,q.map.depthTexture.minFilter=zt,q.map.depthTexture.magFilter=zt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Nt,q.map.depthTexture.magFilter=Nt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);const K=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();W.isPointLight!==!0&&q.updateMatrices(W,v);for(let ee=0;ee<K;ee++){const we=q.getCamera(ee);if(W.isPointLight){const pe=q.camera,Je=q.matrix,We=W.distance||pe.far;We!==pe.far&&(pe.far=We,pe.updateProjectionMatrix()),or.setFromMatrixPosition(W.matrixWorld),pe.position.copy(or),ys.copy(pe.position),ys.add(M_[ee]),pe.up.copy(y_[ee]),pe.lookAt(ys),pe.updateMatrixWorld(),Je.makeTranslation(-or.x,-or.y,-or.z),Rc.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Rc,pe.coordinateSystem,pe.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(q.map),i.clear());const pe=q.getViewport(ee);s.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),k.viewport(s)}n=q.getFrustum(ee),x(R,v,we,W,this.type)}q.isPointLightShadow!==!0&&this.type===cr&&S(q,v),q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(T,C,I)};function S(b,R){const v=e.update(M);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new fn(r.x,r.y,{format:vi,type:An}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(R,null,v,h,M,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(R,null,v,p,M,null)}function A(b,R,v,T){let C=null;const I=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)C=I;else if(C=v.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const k=C.uuid,U=R.uuid;let N=c[k];N===void 0&&(N={},c[k]=N);let B=N[U];B===void 0&&(B=C.clone(),N[U]=B,R.addEventListener("dispose",E)),C=B}if(C.visible=R.visible,C.wireframe=R.wireframe,T===cr?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:d[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const k=i.properties.get(C);k.light=v}return C}function x(b,R,v,T,C){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===cr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);const U=e.update(b),N=b.material;if(Array.isArray(N)){const B=U.groups;for(let W=0,q=B.length;W<q;W++){const ne=B[W],H=N[ne.materialIndex];if(H&&H.visible){const K=A(b,H,T,C);b.onBeforeShadow(i,b,R,v,U,K,ne),i.renderBufferDirect(v,null,U,K,b,ne),b.onAfterShadow(i,b,R,v,U,K,ne)}}}else if(N.visible){const B=A(b,N,T,C);b.onBeforeShadow(i,b,R,v,U,B,null),i.renderBufferDirect(v,null,U,B,b,null),b.onAfterShadow(i,b,R,v,U,B,null)}}const k=b.children;for(let U=0,N=k.length;U<N;U++)x(k[U],R,v,T,C)}function E(b){b.target.removeEventListener("dispose",E);for(const v in c){const T=c[v],C=b.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function E_(i,e){function t(){let O=!1;const ve=new gt;let j=null;const xe=new gt(0,0,0,0);return{setMask:function(Ee){j!==Ee&&!O&&(i.colorMask(Ee,Ee,Ee,Ee),j=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,ie,Oe,Ie,ft){ft===!0&&(Ee*=Ie,ie*=Ie,Oe*=Ie),ve.set(Ee,ie,Oe,Ie),xe.equals(ve)===!1&&(i.clearColor(Ee,ie,Oe,Ie),xe.copy(ve))},reset:function(){O=!1,j=null,xe.set(-1,0,0,0)}}}function n(){let O=!1,ve=!1,j=null,xe=null,Ee=null;return{setReversed:function(ie){if(ve!==ie){const Oe=e.get("EXT_clip_control");ie?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ve=ie;const Ie=Ee;Ee=null,this.setClear(Ie)}},getReversed:function(){return ve},setTest:function(ie){ie?Q(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(ie){j!==ie&&!O&&(i.depthMask(ie),j=ie)},setFunc:function(ie){if(ve&&(ie=$h[ie]),xe!==ie){switch(ie){case Rs:i.depthFunc(i.NEVER);break;case Cs:i.depthFunc(i.ALWAYS);break;case Ps:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case Ls:i.depthFunc(i.EQUAL);break;case Ds:i.depthFunc(i.GEQUAL);break;case Is:i.depthFunc(i.GREATER);break;case Ns:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=ie}},setLocked:function(ie){O=ie},setClear:function(ie){Ee!==ie&&(Ee=ie,ve&&(ie=1-ie),i.clearDepth(ie))},reset:function(){O=!1,j=null,xe=null,Ee=null,ve=!1}}}function r(){let O=!1,ve=null,j=null,xe=null,Ee=null,ie=null,Oe=null,Ie=null,ft=null;return{setTest:function(ot){O||(ot?Q(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(ot){ve!==ot&&!O&&(i.stencilMask(ot),ve=ot)},setFunc:function(ot,jt,pn){(j!==ot||xe!==jt||Ee!==pn)&&(i.stencilFunc(ot,jt,pn),j=ot,xe=jt,Ee=pn)},setOp:function(ot,jt,pn){(ie!==ot||Oe!==jt||Ie!==pn)&&(i.stencilOp(ot,jt,pn),ie=ot,Oe=jt,Ie=pn)},setLocked:function(ot){O=ot},setClear:function(ot){ft!==ot&&(i.clearStencil(ot),ft=ot)},reset:function(){O=!1,ve=null,j=null,xe=null,Ee=null,ie=null,Oe=null,Ie=null,ft=null}}}const a=new t,s=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},h={},p=new WeakMap,g=[],M=null,m=!1,f=null,S=null,A=null,x=null,E=null,b=null,R=null,v=new Ye(0,0,0),T=0,C=!1,I=null,k=null,U=null,N=null,B=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ne=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=ne>=1):H.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=ne>=2);let K=null,ee={};const we=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),Je=new gt().fromArray(we),We=new gt().fromArray(pe);function et(O,ve,j,xe){const Ee=new Uint8Array(4),ie=i.createTexture();i.bindTexture(O,ie),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<j;Oe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ve+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return ie}const J={};J[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),s.setFunc(Sr),le(!1),he(fl),Q(i.CULL_FACE),ae(Bn);function Q(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function me(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Be(O,ve){return h[O]!==ve?(i.bindFramebuffer(O,ve),h[O]=ve,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ve),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function ye(O,ve){let j=g,xe=!1;if(O){j=p.get(ve),j===void 0&&(j=[],p.set(ve,j));const Ee=O.textures;if(j.length!==Ee.length||j[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Oe=Ee.length;ie<Oe;ie++)j[ie]=i.COLOR_ATTACHMENT0+ie;j.length=Ee.length,xe=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,xe=!0);xe&&i.drawBuffers(j)}function ke(O){return M!==O?(i.useProgram(O),M=O,!0):!1}const at={[Vi]:i.FUNC_ADD,[vh]:i.FUNC_SUBTRACT,[xh]:i.FUNC_REVERSE_SUBTRACT};at[Sh]=i.MIN,at[Mh]=i.MAX;const te={[yh]:i.ZERO,[bh]:i.ONE,[Eh]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[Ph]:i.SRC_ALPHA_SATURATE,[Rh]:i.DST_COLOR,[Th]:i.DST_ALPHA,[Ah]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[Ch]:i.ONE_MINUS_DST_COLOR,[wh]:i.ONE_MINUS_DST_ALPHA,[Lh]:i.CONSTANT_COLOR,[Dh]:i.ONE_MINUS_CONSTANT_COLOR,[Ih]:i.CONSTANT_ALPHA,[Nh]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(O,ve,j,xe,Ee,ie,Oe,Ie,ft,ot){if(O===Bn){m===!0&&(me(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),O!==_h){if(O!==f||ot!==C){if((S!==Vi||E!==Vi)&&(i.blendEquation(i.FUNC_ADD),S=Vi,E=Vi),ot)switch(O){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",O);break}else switch(O){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ml:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",O);break}A=null,x=null,b=null,R=null,v.set(0,0,0),T=0,f=O,C=ot}return}Ee=Ee||ve,ie=ie||j,Oe=Oe||xe,(ve!==S||Ee!==E)&&(i.blendEquationSeparate(at[ve],at[Ee]),S=ve,E=Ee),(j!==A||xe!==x||ie!==b||Oe!==R)&&(i.blendFuncSeparate(te[j],te[xe],te[ie],te[Oe]),A=j,x=xe,b=ie,R=Oe),(Ie.equals(v)===!1||ft!==T)&&(i.blendColor(Ie.r,Ie.g,Ie.b,ft),v.copy(Ie),T=ft),f=O,C=!1}function se(O,ve){O.side===Fn?me(i.CULL_FACE):Q(i.CULL_FACE);let j=O.side===qt;ve&&(j=!j),le(j),O.blending===pr&&O.transparent===!1?ae(Bn):ae(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),a.setMask(O.colorWrite);const xe=O.stencilWrite;o.setTest(xe),xe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(O){I!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),I=O)}function he(O){O!==mh?(Q(i.CULL_FACE),O!==k&&(O===fl?i.cullFace(i.BACK):O===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),k=O}function Le(O){O!==U&&(q&&i.lineWidth(O),U=O)}function Fe(O,ve,j){O?(Q(i.POLYGON_OFFSET_FILL),(N!==ve||B!==j)&&(N=ve,B=j,s.getReversed()&&(ve=-ve),i.polygonOffset(ve,j))):me(i.POLYGON_OFFSET_FILL)}function Ge(O){O?Q(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function He(O){O===void 0&&(O=i.TEXTURE0+W-1),K!==O&&(i.activeTexture(O),K=O)}function D(O,ve,j){j===void 0&&(K===null?j=i.TEXTURE0+W-1:j=K);let xe=ee[j];xe===void 0&&(xe={type:void 0,texture:void 0},ee[j]=xe),(xe.type!==O||xe.texture!==ve)&&(K!==j&&(i.activeTexture(j),K=j),i.bindTexture(O,ve||J[O]),xe.type=O,xe.texture=ve)}function re(){const O=ee[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function w(){try{i.compressedTexImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function _(){try{i.texSubImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function P(){try{i.texSubImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function ue(){try{i.texStorage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function de(){try{i.texStorage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function Z(){try{i.texImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function $(){try{i.texImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function fe(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function De(O,ve){d[O]!==ve&&(i.pixelStorei(O,ve),d[O]=ve)}function ge(O){Je.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Je.copy(O))}function _e(O){We.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),We.copy(O))}function Ue(O,ve){let j=c.get(ve);j===void 0&&(j=new WeakMap,c.set(ve,j));let xe=j.get(O);xe===void 0&&(xe=i.getUniformBlockIndex(ve,O.name),j.set(O,xe))}function ze(O,ve){const xe=c.get(ve).get(O);l.get(ve)!==xe&&(i.uniformBlockBinding(ve,xe,O.__bindingPointIndex),l.set(ve,xe))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,ee={},h={},p=new WeakMap,g=[],M=null,m=!1,f=null,S=null,A=null,x=null,E=null,b=null,R=null,v=new Ye(0,0,0),T=0,C=!1,I=null,k=null,U=null,N=null,B=null,Je.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Q,disable:me,bindFramebuffer:Be,drawBuffers:ye,useProgram:ke,setBlending:ae,setMaterial:se,setFlipSided:le,setCullFace:he,setLineWidth:Le,setPolygonOffset:Fe,setScissorTest:Ge,activeTexture:He,bindTexture:D,unbindTexture:re,compressedTexImage2D:oe,compressedTexImage3D:w,texImage2D:Z,texImage3D:$,pixelStorei:De,getParameter:fe,updateUBOMapping:Ue,uniformBlockBinding:ze,texStorage2D:ue,texStorage3D:de,texSubImage2D:_,texSubImage3D:P,compressedTexSubImage2D:z,compressedTexSubImage3D:Y,scissor:ge,viewport:_e,reset:Ze}}function A_(i,e,t,n,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap,d=new Set;let h;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(w,_){return g?new OffscreenCanvas(w,_):Er("canvas")}function m(w,_,P){let z=1;const Y=oe(w);if((Y.width>P||Y.height>P)&&(z=P/Math.max(Y.width,Y.height)),z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ue=Math.floor(z*Y.width),de=Math.floor(z*Y.height);h===void 0&&(h=M(ue,de));const Z=_?M(ue,de):h;return Z.width=ue,Z.height=de,Z.getContext("2d").drawImage(w,0,0,ue,de),Ve("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ue+"x"+de+")."),Z}else return"data"in w&&Ve("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function f(w){return w.generateMipmaps}function S(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(w,_,P,z,Y,ue=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let de;z&&(de=e.get("EXT_texture_norm16"),de||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===i.RED&&(P===i.FLOAT&&(Z=i.R32F),P===i.HALF_FLOAT&&(Z=i.R16F),P===i.UNSIGNED_BYTE&&(Z=i.R8),P===i.UNSIGNED_SHORT&&de&&(Z=de.R16_EXT),P===i.SHORT&&de&&(Z=de.R16_SNORM_EXT)),_===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.R8UI),P===i.UNSIGNED_SHORT&&(Z=i.R16UI),P===i.UNSIGNED_INT&&(Z=i.R32UI),P===i.BYTE&&(Z=i.R8I),P===i.SHORT&&(Z=i.R16I),P===i.INT&&(Z=i.R32I)),_===i.RG&&(P===i.FLOAT&&(Z=i.RG32F),P===i.HALF_FLOAT&&(Z=i.RG16F),P===i.UNSIGNED_BYTE&&(Z=i.RG8),P===i.UNSIGNED_SHORT&&de&&(Z=de.RG16_EXT),P===i.SHORT&&de&&(Z=de.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.RG8UI),P===i.UNSIGNED_SHORT&&(Z=i.RG16UI),P===i.UNSIGNED_INT&&(Z=i.RG32UI),P===i.BYTE&&(Z=i.RG8I),P===i.SHORT&&(Z=i.RG16I),P===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),P===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),P===i.UNSIGNED_INT&&(Z=i.RGB32UI),P===i.BYTE&&(Z=i.RGB8I),P===i.SHORT&&(Z=i.RGB16I),P===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),P===i.UNSIGNED_INT&&(Z=i.RGBA32UI),P===i.BYTE&&(Z=i.RGBA8I),P===i.SHORT&&(Z=i.RGBA16I),P===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&(P===i.UNSIGNED_SHORT&&de&&(Z=de.RGB16_EXT),P===i.SHORT&&de&&(Z=de.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),_===i.RGBA){const $=ue?Ea:it.getTransfer(Y);P===i.FLOAT&&(Z=i.RGBA32F),P===i.HALF_FLOAT&&(Z=i.RGBA16F),P===i.UNSIGNED_BYTE&&(Z=$===ct?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&de&&(Z=de.RGBA16_EXT),P===i.SHORT&&de&&(Z=de.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function E(w,_){let P;return w?_===null||_===En||_===yr?P=i.DEPTH24_STENCIL8:_===hn?P=i.DEPTH32F_STENCIL8:_===Mr&&(P=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===En||_===yr?P=i.DEPTH_COMPONENT24:_===hn?P=i.DEPTH_COMPONENT32F:_===Mr&&(P=i.DEPTH_COMPONENT16),P}function b(w,_){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==Nt&&w.minFilter!==zt?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function R(w){const _=w.target;_.removeEventListener("dispose",R),T(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&d.delete(_)}function v(w){const _=w.target;_.removeEventListener("dispose",v),I(_)}function T(w){const _=n.get(w);if(_.__webglInit===void 0)return;const P=w.source,z=p.get(P);if(z){const Y=z[_.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&C(w),Object.keys(z).length===0&&p.delete(P)}n.remove(w)}function C(w){const _=n.get(w);i.deleteTexture(_.__webglTexture);const P=w.source,z=p.get(P);delete z[_.__cacheKey],s.memory.textures--}function I(w){const _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(_.__webglFramebuffer[z]))for(let Y=0;Y<_.__webglFramebuffer[z].length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[z][Y]);else i.deleteFramebuffer(_.__webglFramebuffer[z]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[z])}else{if(Array.isArray(_.__webglFramebuffer))for(let z=0;z<_.__webglFramebuffer.length;z++)i.deleteFramebuffer(_.__webglFramebuffer[z]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let z=0;z<_.__webglColorRenderbuffer.length;z++)_.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[z]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const P=w.textures;for(let z=0,Y=P.length;z<Y;z++){const ue=n.get(P[z]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),s.memory.textures--),n.remove(P[z])}n.remove(w)}let k=0;function U(){k=0}function N(){return k}function B(w){k=w}function W(){const w=k;return w>=r.maxTextures&&Ve("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,w}function q(w){const _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function ne(w,_){const P=n.get(w);if(w.isVideoTexture&&D(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&P.__version!==w.version){const z=w.image;if(z===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{me(P,w,_);return}}else w.isExternalTexture&&(P.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+_)}function H(w,_){const P=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){me(P,w,_);return}else w.isExternalTexture&&(P.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+_)}function K(w,_){const P=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){me(P,w,_);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+_)}function ee(w,_){const P=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&P.__version!==w.version){Be(P,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+_)}const we={[Us]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[Fs]:i.MIRRORED_REPEAT},pe={[Nt]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[Ha]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Je={[Gh]:i.NEVER,[qh]:i.ALWAYS,[Vh]:i.LESS,[Fo]:i.LEQUAL,[Hh]:i.EQUAL,[Oo]:i.GEQUAL,[Wh]:i.GREATER,[Xh]:i.NOTEQUAL};function We(w,_){if(_.type===hn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===zt||_.magFilter===Ha||_.magFilter===Ir||_.magFilter===pi||_.minFilter===zt||_.minFilter===Ha||_.minFilter===Ir||_.minFilter===pi)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,we[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,we[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,we[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,pe[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,pe[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Je[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Nt||_.minFilter!==Ir&&_.minFilter!==pi||_.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const P=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function et(w,_){let P=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",R));const z=_.source;let Y=p.get(z);Y===void 0&&(Y={},p.set(z,Y));const ue=q(_);if(ue!==w.__cacheKey){Y[ue]===void 0&&(Y[ue]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,P=!0),Y[ue].usedTimes++;const de=Y[w.__cacheKey];de!==void 0&&(Y[w.__cacheKey].usedTimes--,de.usedTimes===0&&C(_)),w.__cacheKey=ue,w.__webglTexture=Y[ue].texture}return P}function J(w,_,P){return Math.floor(Math.floor(w/P)/_)}function Q(w,_,P,z){const ue=w.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,P,z,_.data);else{ue.sort((De,ge)=>De.start-ge.start);let de=0;for(let De=1;De<ue.length;De++){const ge=ue[de],_e=ue[De],Ue=ge.start+ge.count,ze=J(_e.start,_.width,4),Ze=J(ge.start,_.width,4);_e.start<=Ue+1&&ze===Ze&&J(_e.start+_e.count-1,_.width,4)===ze?ge.count=Math.max(ge.count,_e.start+_e.count-ge.start):(++de,ue[de]=_e)}ue.length=de+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let De=0,ge=ue.length;De<ge;De++){const _e=ue[De],Ue=Math.floor(_e.start/4),ze=Math.ceil(_e.count/4),Ze=Ue%_.width,O=Math.floor(Ue/_.width),ve=ze,j=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ze,O,ve,j,P,z,_.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function me(w,_,P){let z=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(z=i.TEXTURE_3D);const Y=et(w,_),ue=_.source;t.bindTexture(z,w.__webglTexture,i.TEXTURE0+P);const de=n.get(ue);if(ue.version!==de.__version||Y===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const j=it.getPrimaries(it.workingColorSpace),xe=_.colorSpace===jn?null:it.getPrimaries(_.colorSpace),Ee=_.colorSpace===jn||j===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let $=m(_.image,!1,r.maxTextureSize);$=re(_,$);const fe=a.convert(_.format,_.colorSpace),De=a.convert(_.type);let ge=x(_.internalFormat,fe,De,_.normalized,_.colorSpace,_.isVideoTexture);We(z,_);let _e;const Ue=_.mipmaps,ze=_.isVideoTexture!==!0,Ze=de.__version===void 0||Y===!0,O=ue.dataReady,ve=b(_,$);if(_.isDepthTexture)ge=E(_.format===mi,_.type),Ze&&(ze?t.texStorage2D(i.TEXTURE_2D,1,ge,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,ge,$.width,$.height,0,fe,De,null));else if(_.isDataTexture)if(Ue.length>0){ze&&Ze&&t.texStorage2D(i.TEXTURE_2D,ve,ge,Ue[0].width,Ue[0].height);for(let j=0,xe=Ue.length;j<xe;j++)_e=Ue[j],ze?O&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,_e.width,_e.height,fe,De,_e.data):t.texImage2D(i.TEXTURE_2D,j,ge,_e.width,_e.height,0,fe,De,_e.data);_.generateMipmaps=!1}else ze?(Ze&&t.texStorage2D(i.TEXTURE_2D,ve,ge,$.width,$.height),O&&Q(_,$,fe,De)):t.texImage2D(i.TEXTURE_2D,0,ge,$.width,$.height,0,fe,De,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ze&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,ge,Ue[0].width,Ue[0].height,$.depth);for(let j=0,xe=Ue.length;j<xe;j++)if(_e=Ue[j],_.format!==dn)if(fe!==null)if(ze){if(O)if(_.layerUpdates.size>0){const Ee=oc(_e.width,_e.height,_.format,_.type);for(const ie of _.layerUpdates){const Oe=_e.data.subarray(ie*Ee/_e.data.BYTES_PER_ELEMENT,(ie+1)*Ee/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ie,_e.width,_e.height,1,fe,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,_e.width,_e.height,$.depth,fe,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,ge,_e.width,_e.height,$.depth,0,_e.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,_e.width,_e.height,$.depth,fe,De,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,ge,_e.width,_e.height,$.depth,0,fe,De,_e.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ze&&Ze&&t.texStorage2D(i.TEXTURE_2D,ve,ge,Ue[0].width,Ue[0].height);for(let j=0,xe=Ue.length;j<xe;j++)_e=Ue[j],_.format!==dn?fe!==null?ze?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,_e.width,_e.height,fe,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,j,ge,_e.width,_e.height,0,_e.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?O&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,_e.width,_e.height,fe,De,_e.data):t.texImage2D(i.TEXTURE_2D,j,ge,_e.width,_e.height,0,fe,De,_e.data)}else if(_.isDataArrayTexture)if(ze){if(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,ge,$.width,$.height,$.depth),O)if(_.layerUpdates.size>0){const j=oc($.width,$.height,_.format,_.type);for(const xe of _.layerUpdates){const Ee=$.data.subarray(xe*j/$.data.BYTES_PER_ELEMENT,(xe+1)*j/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,$.width,$.height,1,fe,De,Ee)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,fe,De,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,$.width,$.height,$.depth,0,fe,De,$.data);else if(_.isData3DTexture)ze?(Ze&&t.texStorage3D(i.TEXTURE_3D,ve,ge,$.width,$.height,$.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,fe,De,$.data)):t.texImage3D(i.TEXTURE_3D,0,ge,$.width,$.height,$.depth,0,fe,De,$.data);else if(_.isFramebufferTexture){if(Ze)if(ze)t.texStorage2D(i.TEXTURE_2D,ve,ge,$.width,$.height);else{let j=$.width,xe=$.height;for(let Ee=0;Ee<ve;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,ge,j,xe,0,fe,De,null),j>>=1,xe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const j=i.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),$.parentNode!==j){j.appendChild($),d.add(_),j.onpaint=xe=>{const Ee=xe.changedElements;for(const ie of d)Ee.includes(ie.image)&&(ie.needsUpdate=!0)},j.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{const Ee=i.RGBA,ie=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ee,ie,Oe,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(ze&&Ze){const j=oe(Ue[0]);t.texStorage2D(i.TEXTURE_2D,ve,ge,j.width,j.height)}for(let j=0,xe=Ue.length;j<xe;j++)_e=Ue[j],ze?O&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,fe,De,_e):t.texImage2D(i.TEXTURE_2D,j,ge,fe,De,_e);_.generateMipmaps=!1}else if(ze){if(Ze){const j=oe($);t.texStorage2D(i.TEXTURE_2D,ve,ge,j.width,j.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,De,$)}else t.texImage2D(i.TEXTURE_2D,0,ge,fe,De,$);f(_)&&S(z),de.__version=ue.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Be(w,_,P){if(_.image.length!==6)return;const z=et(w,_),Y=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+P);const ue=n.get(Y);if(Y.version!==ue.__version||z===!0){t.activeTexture(i.TEXTURE0+P);const de=it.getPrimaries(it.workingColorSpace),Z=_.colorSpace===jn?null:it.getPrimaries(_.colorSpace),$=_.colorSpace===jn||de===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const fe=_.isCompressedTexture||_.image[0].isCompressedTexture,De=_.image[0]&&_.image[0].isDataTexture,ge=[];for(let ie=0;ie<6;ie++)!fe&&!De?ge[ie]=m(_.image[ie],!0,r.maxCubemapSize):ge[ie]=De?_.image[ie].image:_.image[ie],ge[ie]=re(_,ge[ie]);const _e=ge[0],Ue=a.convert(_.format,_.colorSpace),ze=a.convert(_.type),Ze=x(_.internalFormat,Ue,ze,_.normalized,_.colorSpace),O=_.isVideoTexture!==!0,ve=ue.__version===void 0||z===!0,j=Y.dataReady;let xe=b(_,_e);We(i.TEXTURE_CUBE_MAP,_);let Ee;if(fe){O&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Ze,_e.width,_e.height);for(let ie=0;ie<6;ie++){Ee=ge[ie].mipmaps;for(let Oe=0;Oe<Ee.length;Oe++){const Ie=Ee[Oe];_.format!==dn?Ue!==null?O?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe,0,0,Ie.width,Ie.height,Ue,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe,Ze,Ie.width,Ie.height,0,Ie.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe,0,0,Ie.width,Ie.height,Ue,ze,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe,Ze,Ie.width,Ie.height,0,Ue,ze,Ie.data)}}}else{if(Ee=_.mipmaps,O&&ve){Ee.length>0&&xe++;const ie=oe(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Ze,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(De){O?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ge[ie].width,ge[ie].height,Ue,ze,ge[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ze,ge[ie].width,ge[ie].height,0,Ue,ze,ge[ie].data);for(let Oe=0;Oe<Ee.length;Oe++){const ft=Ee[Oe].image[ie].image;O?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe+1,0,0,ft.width,ft.height,Ue,ze,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe+1,Ze,ft.width,ft.height,0,Ue,ze,ft.data)}}else{O?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ue,ze,ge[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ze,Ue,ze,ge[ie]);for(let Oe=0;Oe<Ee.length;Oe++){const Ie=Ee[Oe];O?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe+1,0,0,Ue,ze,Ie.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Oe+1,Ze,Ue,ze,Ie.image[ie])}}}f(_)&&S(i.TEXTURE_CUBE_MAP),ue.__version=Y.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ye(w,_,P,z,Y,ue){const de=a.convert(P.format,P.colorSpace),Z=a.convert(P.type),$=x(P.internalFormat,de,Z,P.normalized,P.colorSpace),fe=n.get(_),De=n.get(P);if(De.__renderTarget=_,!fe.__hasExternalTextures){const ge=Math.max(1,_.width>>ue),_e=Math.max(1,_.height>>ue);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,ue,$,ge,_e,_.depth,0,de,Z,null):t.texImage2D(Y,ue,$,ge,_e,0,de,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),He(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,Y,De.__webglTexture,0,Ge(_)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,Y,De.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(w,_,P){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){const z=_.depthTexture,Y=z&&z.isDepthTexture?z.type:null,ue=E(_.stencilBuffer,Y),de=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;He(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(_),ue,_.width,_.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(_),ue,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ue,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,w)}else{const z=_.textures;for(let Y=0;Y<z.length;Y++){const ue=z[Y],de=a.convert(ue.format,ue.colorSpace),Z=a.convert(ue.type),$=x(ue.internalFormat,de,Z,ue.normalized,ue.colorSpace);He(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(_),$,_.width,_.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(_),$,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,$,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(w,_,P){const z=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Y=n.get(_.depthTexture);if(Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),z){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,_.depthTexture.addEventListener("dispose",R)),Y.__webglTexture===void 0){Y.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),We(i.TEXTURE_CUBE_MAP,_.depthTexture);const fe=a.convert(_.depthTexture.format),De=a.convert(_.depthTexture.type);let ge;_.depthTexture.format===Gn?ge=i.DEPTH_COMPONENT24:_.depthTexture.format===mi&&(ge=i.DEPTH24_STENCIL8);for(let _e=0;_e<6;_e++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ge,_.width,_.height,0,fe,De,null)}}else ne(_.depthTexture,0);const ue=Y.__webglTexture,de=Ge(_),Z=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,$=_.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Gn)He(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Z,ue,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,$,Z,ue,0);else if(_.depthTexture.format===mi)He(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Z,ue,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,$,Z,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(w){const _=n.get(w),P=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){const z=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),z){const Y=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,z.removeEventListener("dispose",Y)};z.addEventListener("dispose",Y),_.__depthDisposeCallback=Y}_.__boundDepthTexture=z}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(P)for(let z=0;z<6;z++)at(_.__webglFramebuffer[z],w,z);else{const z=w.texture.mipmaps;z&&z.length>0?at(_.__webglFramebuffer[0],w,0):at(_.__webglFramebuffer,w,0)}else if(P){_.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[z]),_.__webglDepthbuffer[z]===void 0)_.__webglDepthbuffer[z]=i.createRenderbuffer(),ke(_.__webglDepthbuffer[z],w,!1);else{const Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=_.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ue)}}else{const z=w.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ke(_.__webglDepthbuffer,w,!1);else{const Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ue)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(w,_,P){const z=n.get(w);_!==void 0&&ye(z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&te(w)}function se(w){const _=w.texture,P=n.get(w),z=n.get(_);w.addEventListener("dispose",v);const Y=w.textures,ue=w.isWebGLCubeRenderTarget===!0,de=Y.length>1;if(de||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=_.version,s.memory.textures++),ue){P.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps&&_.mipmaps.length>0){P.__webglFramebuffer[Z]=[];for(let $=0;$<_.mipmaps.length;$++)P.__webglFramebuffer[Z][$]=i.createFramebuffer()}else P.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){P.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)P.__webglFramebuffer[Z]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(de)for(let Z=0,$=Y.length;Z<$;Z++){const fe=n.get(Y[Z]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),s.memory.textures++)}if(w.samples>0&&He(w)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Z=0;Z<Y.length;Z++){const $=Y[Z];P.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[Z]);const fe=a.convert($.format,$.colorSpace),De=a.convert($.type),ge=x($.internalFormat,fe,De,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),_e=Ge(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ge,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,P.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(P.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),We(i.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps&&_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)ye(P.__webglFramebuffer[Z][$],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else ye(P.__webglFramebuffer[Z],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);f(_)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let Z=0,$=Y.length;Z<$;Z++){const fe=Y[Z],De=n.get(fe);let ge=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ge=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,De.__webglTexture),We(ge,fe),ye(P.__webglFramebuffer,w,fe,i.COLOR_ATTACHMENT0+Z,ge,0),f(fe)&&S(ge)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,z.__webglTexture),We(Z,_),_.mipmaps&&_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)ye(P.__webglFramebuffer[$],w,_,i.COLOR_ATTACHMENT0,Z,$);else ye(P.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,Z,0);f(_)&&S(Z),t.unbindTexture()}w.depthBuffer&&te(w)}function le(w){const _=w.textures;for(let P=0,z=_.length;P<z;P++){const Y=_[P];if(f(Y)){const ue=A(w),de=n.get(Y).__webglTexture;t.bindTexture(ue,de),S(ue),t.unbindTexture()}}}const he=[],Le=[];function Fe(w){if(w.samples>0){if(He(w)===!1){const _=w.textures,P=w.width,z=w.height;let Y=i.COLOR_BUFFER_BIT;const ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(w),Z=_.length>1;if(Z)for(let fe=0;fe<_.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);const $=w.texture.mipmaps;$&&$.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let fe=0;fe<_.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[fe]);const De=n.get(_[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,P,z,0,0,P,z,Y,i.NEAREST),l===!0&&(he.length=0,Le.length=0,he.push(i.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(he.push(ue),Le.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let fe=0;fe<_.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,de.__webglColorRenderbuffer[fe]);const De=n.get(_[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ge(w){return Math.min(r.maxSamples,w.samples)}function He(w){const _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function D(w){const _=s.render.frame;u.get(w)!==_&&(u.set(w,_),w.update())}function re(w,_){const P=w.colorSpace,z=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||P!==ba&&P!==jn&&(it.getTransfer(P)===ct?(z!==dn||Y!==Zt)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",P)),_}function oe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=U,this.getTextureUnits=N,this.setTextureUnits=B,this.setTexture2D=ne,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=ee,this.rebindTextures=ae,this.setupRenderTarget=se,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=He,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function T_(i,e){function t(n,r=jn){let a;const s=it.getTransfer(r);if(n===Zt)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===su)return i.ALPHA;if(n===ou)return i.RGB;if(n===dn)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===Io)return i.RED_INTEGER;if(n===vi)return i.RG;if(n===No)return i.RG_INTEGER;if(n===Uo)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(s===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===fa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===fa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Os||n===ks||n===Bs||n===zs)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Os)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ks)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bs)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gs||n===Vs||n===Hs||n===Ws||n===Xs||n===Sa||n===qs)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Gs||n===Vs)return s===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Hs)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ws)return a.COMPRESSED_R11_EAC;if(n===Xs)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return a.COMPRESSED_RG11_EAC;if(n===qs)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ys||n===Ks||n===Zs||n===Js||n===$s||n===Qs||n===js||n===eo||n===to||n===no||n===io||n===ro||n===ao||n===so)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ys)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ks)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zs)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Js)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$s)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qs)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===js)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===to)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ao)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===so)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===lo||n===co)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===oo)return s===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uo||n===ho||n===Ma||n===fo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===uo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`;class C_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new vu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Tn({vertexShader:w_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P_ extends Si{constructor(e,t){super();const n=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",m=new C_,f={},S=t.getContextAttributes();let A=null,x=null;const E=[],b=[],R=new ce;let v=null,T=null;const C=new Bt;C.viewport=new gt;const I=new Bt;I.viewport=new gt;const k=[C,I],U=new Of;let N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=E[J];return Q===void 0&&(Q=new Ja,E[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=E[J];return Q===void 0&&(Q=new Ja,E[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=E[J];return Q===void 0&&(Q=new Ja,E[J]=Q),Q.getHandSpace()};function W(J){const Q=b.indexOf(J.inputSource);if(Q===-1)return;const me=E[Q];me!==void 0&&(me.update(J.inputSource,J.frame,c||s),me.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ne);for(let J=0;J<E.length;J++){const Q=b[J];Q!==null&&(b[J]=null,E[J].disconnect(Q))}N=null,B=null,m.reset();for(const J in f)delete f[J];if(e.setRenderTarget(A),p=null,h=null,d=null,r=null,x=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(R.width,R.height,!1),T!==null){const J=T.camera;J.fov=T.fov,J.zoom=T.zoom,J.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(R),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Be=null,ye=null;S.depth&&(ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=S.stencil?mi:Gn,Be=S.stencil?yr:En);const ke={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:a};d=this.getBinding(),h=d.createProjectionLayer(ke),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new fn(h.textureWidth,h.textureHeight,{format:dn,type:Zt,depthTexture:new Tr(h.textureWidth,h.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new fn(p.framebufferWidth,p.framebufferHeight,{format:dn,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),et.setContext(r),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(J){for(let Q=0;Q<J.removed.length;Q++){const me=J.removed[Q],Be=b.indexOf(me);Be>=0&&(b[Be]=null,E[Be].disconnect(me))}for(let Q=0;Q<J.added.length;Q++){const me=J.added[Q];let Be=b.indexOf(me);if(Be===-1){for(let ke=0;ke<E.length;ke++)if(ke>=b.length){b.push(me),Be=ke;break}else if(b[ke]===null){b[ke]=me,Be=ke;break}if(Be===-1)break}const ye=E[Be];ye&&ye.connect(me)}}const H=new L,K=new L;function ee(J,Q,me){H.setFromMatrixPosition(Q.matrixWorld),K.setFromMatrixPosition(me.matrixWorld);const Be=H.distanceTo(K),ye=Q.projectionMatrix.elements,ke=me.projectionMatrix.elements,at=ye[14]/(ye[10]-1),te=ye[14]/(ye[10]+1),ae=(ye[9]+1)/ye[5],se=(ye[9]-1)/ye[5],le=(ye[8]-1)/ye[0],he=(ke[8]+1)/ke[0],Le=at*le,Fe=at*he,Ge=Be/(-le+he),He=Ge*-le;if(Q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(He),J.translateZ(Ge),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ye[10]===-1)J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const D=at+Ge,re=te+Ge,oe=Le-He,w=Fe+(Be-He),_=ae*te/re*D,P=se*te/re*D;J.projectionMatrix.makePerspective(oe,w,_,P,D,re),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function we(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let Q=J.near,me=J.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(me=m.depthFar)),U.near=I.near=C.near=Q,U.far=I.far=C.far=me,(N!==U.near||B!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,B=U.far),U.layers.mask=J.layers.mask|6,C.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;const Be=J.parent,ye=U.cameras;we(U,Be);for(let ke=0;ke<ye.length;ke++)we(ye[ke],Be);ye.length===2?ee(U,C,I):U.projectionMatrix.copy(C.projectionMatrix),T===null&&J.isPerspectiveCamera&&(T={camera:J,fov:J.fov,zoom:J.zoom}),pe(J,U,Be)};function pe(J,Q,me){me===null?J.matrix.copy(Q.matrixWorld):(J.matrix.copy(me.matrixWorld),J.matrix.invert(),J.matrix.multiply(Q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ar*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(J){return f[J]};let Je=null;function We(J,Q){if(u=Q.getViewerPose(c||s),g=Q,u!==null){const me=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Be=!1;me.length!==U.cameras.length&&(U.cameras.length=0,Be=!0);for(let te=0;te<me.length;te++){const ae=me[te];let se=null;if(p!==null)se=p.getViewport(ae);else{const he=d.getViewSubImage(h,ae);se=he.viewport,te===0&&(e.setRenderTargetTextures(x,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(x))}let le=k[te];le===void 0&&(le=new Bt,le.layers.enable(te),le.viewport=new gt,k[te]=le),le.matrix.fromArray(ae.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ae.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(se.x,se.y,se.width,se.height),te===0&&(U.matrix.copy(le.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Be===!0&&U.cameras.push(le)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const te=d.getDepthInformation(me[0]);te&&te.isValid&&te.texture&&m.init(te,r.renderState)}if(ye&&ye.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let te=0;te<me.length;te++){const ae=me[te].camera;if(ae){let se=f[ae];se||(se=new vu,f[ae]=se);const le=d.getCameraImage(ae);se.sourceTexture=le}}}}for(let me=0;me<E.length;me++){const Be=b[me],ye=E[me];Be!==null&&ye!==void 0&&ye.update(Be,Q,c||s)}Je&&Je(J,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const et=new Xu;et.setAnimationLoop(We),this.setAnimationLoop=function(J){Je=J},this.dispose=function(){}}}const L_=new ut,Qu=new Xe;Qu.set(-1,0,0,0,1,0,0,0,1);function D_(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Vu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,S,A,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(m,f):f.isMeshLambertMaterial?(a(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(m,f),d(m,f)):f.isMeshPhongMaterial?(a(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),M(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,A):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===qt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===qt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const S=e.get(f),A=S.envMap,x=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(x)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=A*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function M(m,f){const S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function I_(i,e,t,n){let r={},a={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,E){const b=E.program;n.uniformBlockBinding(x,b)}function c(x,E){let b=r[x.id];b===void 0&&(m(x),b=u(x),r[x.id]=b,x.addEventListener("dispose",S));const R=E.program;n.updateUBOMapping(x,R);const v=e.render.frame;a[x.id]!==v&&(h(x),a[x.id]=v)}function u(x){const E=d();x.__bindingPointIndex=E;const b=i.createBuffer(),R=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function d(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const E=r[x.id],b=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,T=b.length;v<T;v++){const C=b[v];if(Array.isArray(C))for(let I=0,k=C.length;I<k;I++)p(C[I],v,I,R);else p(C,v,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,E,b,R){if(M(x,E,b,R)===!0){const v=x.__offset,T=x.value;if(Array.isArray(T)){let C=0;for(let I=0;I<T.length;I++){const k=T[I],U=f(k);g(k,x.__data,C),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(C+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function g(x,E,b){typeof x=="number"||typeof x=="boolean"?E[0]=x:x.isMatrix3?(E[0]=x.elements[0],E[1]=x.elements[1],E[2]=x.elements[2],E[3]=0,E[4]=x.elements[3],E[5]=x.elements[4],E[6]=x.elements[5],E[7]=0,E[8]=x.elements[6],E[9]=x.elements[7],E[10]=x.elements[8],E[11]=0):ArrayBuffer.isView(x)?E.set(new x.constructor(x.buffer,x.byteOffset,E.length)):x.toArray(E,b)}function M(x,E,b,R){const v=x.value,T=E+"_"+b;if(R[T]===void 0)return typeof v=="number"||typeof v=="boolean"?R[T]=v:ArrayBuffer.isView(v)?R[T]=v.slice():R[T]=v.clone(),!0;{const C=R[T];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return R[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function m(x){const E=x.uniforms;let b=0;const R=16;for(let T=0,C=E.length;T<C;T++){const I=Array.isArray(E[T])?E[T]:[E[T]];for(let k=0,U=I.length;k<U;k++){const N=I[k],B=Array.isArray(N.value)?N.value:[N.value];for(let W=0,q=B.length;W<q;W++){const ne=B[W],H=f(ne),K=b%R,ee=K%H.boundary,we=K+ee;b+=ee,we!==0&&R-we<H.storage&&(b+=R-we),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=H.storage}}}const v=b%R;return v>0&&(b+=R-v),x.__size=b,x.__cache={},this}function f(x){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",x),E}function S(x){const E=x.target;E.removeEventListener("dispose",S);const b=s.indexOf(E.__bindingPointIndex);s.splice(b,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete a[E.id]}function A(){for(const x in r)i.deleteBuffer(r[x]);s=[],r={},a={}}return{bind:l,update:c,dispose:A}}const N_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _n=null;function U_(){return _n===null&&(_n=new gu(N_,16,16,vi,An),_n.name="DFG_LUT",_n.minFilter=zt,_n.magFilter=zt,_n.wrapS=On,_n.wrapT=On,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}class F_{constructor(e={}){const{canvas:t=Zh(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Zt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=s;const M=p,m=new Set([Uo,No,Io]),f=new Set([Zt,En,Mr,yr,Po,Lo]),S=new Uint32Array(4),A=new Int32Array(4),x=new L;let E=null,b=null;const R=[],v=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,k=null,U=null,N=null,B=null;this._outputColorSpace=Qt;let W=0,q=0,ne=null,H=-1,K=null;const ee=new gt,we=new gt;let pe=null;const Je=new Ye(0);let We=0,et=t.width,J=t.height,Q=1,me=null,Be=null;const ye=new gt(0,0,et,J),ke=new gt(0,0,et,J);let at=!1;const te=new Go;let ae=!1,se=!1;const le=new ut,he=new L,Le=new gt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function He(){return ne===null?Q:1}let D=n;function re(y,F){return t.getContext(y,F)}let oe,w,_,P,z,Y,ue,de,Z,$,fe,De,ge,_e,Ue,ze,Ze,O,ve,j,xe,Ee,ie;try{const y={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${To}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",jt,!1),D===null){const F="webgl2";if(D=re(F,y),D===null)throw re(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(y){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",jt,!1),rt("WebGLRenderer: "+y.message),y}function Oe(){oe=new Ug(D),oe.init(),xe=new T_(D,oe),w=new Ag(D,oe,e,xe),_=new E_(D,oe),w.reversedDepthBuffer&&h&&_.buffers.depth.setReversed(!0),U=D.createFramebuffer(),N=D.createFramebuffer(),B=D.createFramebuffer(),P=new kg(D),z=new u_,Y=new A_(D,oe,_,z,w,xe,P),ue=new Ng(C),de=new zf(D),Ee=new bg(D,de),Z=new Fg(D,de,P,Ee),$=new zg(D,Z,de,Ee,P),O=new Bg(D,w,Y),Ue=new Tg(z),fe=new c_(C,ue,oe,w,Ee,Ue),De=new D_(C,z),ge=new d_,_e=new v_(oe),Ze=new yg(C,ue,_,$,g,l),ze=new b_(C,$,w),ie=new I_(D,P,w,_),ve=new Eg(D,oe,P),j=new Og(D,oe,P),P.programs=fe.programs,C.capabilities=w,C.extensions=oe,C.properties=z,C.renderLists=ge,C.shadowMap=ze,C.state=_,C.info=P}M!==Zt&&(T=new Vg(M,t.width,t.height,o,r,a));const Ie=new P_(C,D);this.xr=Ie,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const y=oe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=oe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(y){y!==void 0&&(Q=y,this.setSize(et,J,!1))},this.getSize=function(y){return y.set(et,J)},this.setSize=function(y,F,X=!0){if(Ie.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}et=y,J=F,t.width=Math.floor(y*Q),t.height=Math.floor(F*Q),X===!0&&(t.style.width=y+"px",t.style.height=F+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(et*Q,J*Q).floor()},this.setDrawingBufferSize=function(y,F,X){et=y,J=F,Q=X,t.width=Math.floor(y*X),t.height=Math.floor(F*X),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(M===Zt){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ee)},this.getViewport=function(y){return y.copy(ye)},this.setViewport=function(y,F,X,G){y.isVector4?ye.set(y.x,y.y,y.z,y.w):ye.set(y,F,X,G),_.viewport(ee.copy(ye).multiplyScalar(Q).round())},this.getScissor=function(y){return y.copy(ke)},this.setScissor=function(y,F,X,G){y.isVector4?ke.set(y.x,y.y,y.z,y.w):ke.set(y,F,X,G),_.scissor(we.copy(ke).multiplyScalar(Q).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(y){_.setScissorTest(at=y)},this.setOpaqueSort=function(y){me=y},this.setTransparentSort=function(y){Be=y},this.getClearColor=function(y){return y.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,X=!0){let G=0;if(y){let V=!1;if(ne!==null){const be=ne.texture.format;V=m.has(be)}if(V){const be=ne.texture.type,Te=f.has(be),Me=Ze.getClearColor(),Re=Ze.getClearAlpha(),Ne=Me.r,$e=Me.g,tt=Me.b;Te?(S[0]=Ne,S[1]=$e,S[2]=tt,S[3]=Re,D.clearBufferuiv(D.COLOR,0,S)):(A[0]=Ne,A[1]=$e,A[2]=tt,A[3]=Re,D.clearBufferiv(D.COLOR,0,A))}else G|=D.COLOR_BUFFER_BIT}F&&(G|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",jt,!1),Ze.dispose(),ge.dispose(),_e.dispose(),z.dispose(),ue.dispose(),$.dispose(),Ee.dispose(),ie.dispose(),fe.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",il),Ie.removeEventListener("sessionend",rl),ri.stop()};function ft(y){y.preventDefault(),xl("WebGLRenderer: Context Lost."),I=!0}function ot(){xl("WebGLRenderer: Context Restored."),I=!1;const y=P.autoReset,F=ze.enabled,X=ze.autoUpdate,G=ze.needsUpdate,V=ze.type;Oe(),P.autoReset=y,ze.enabled=F,ze.autoUpdate=X,ze.needsUpdate=G,ze.type=V}function jt(y){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function pn(y){const F=y.target;F.removeEventListener("dispose",pn),sh(F)}function sh(y){oh(y),z.remove(y)}function oh(y){const F=z.get(y).programs;F!==void 0&&(F.forEach(function(X){fe.releaseProgram(X)}),y.isShaderMaterial&&fe.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,X,G,V,be){F===null&&(F=Fe);const Te=V.isMesh&&V.matrixWorld.determinantAffine()<0,Me=uh(y,F,X,G,V);_.setMaterial(G,Te);let Re=X.index,Ne=1;if(G.wireframe===!0){if(Re=Z.getWireframeAttribute(X),Re===void 0)return;Ne=2}const $e=X.drawRange,tt=X.attributes.position;let Ce=$e.start*Ne,lt=($e.start+$e.count)*Ne;be!==null&&(Ce=Math.max(Ce,be.start*Ne),lt=Math.min(lt,(be.start+be.count)*Ne)),Re!==null?(Ce=Math.max(Ce,0),lt=Math.min(lt,Re.count)):tt!=null&&(Ce=Math.max(Ce,0),lt=Math.min(lt,tt.count));const yt=lt-Ce;if(yt<0||yt===1/0)return;Ee.setup(V,G,Me,X,Re);let mt,dt=ve;if(Re!==null&&(mt=de.get(Re),dt=j,dt.setIndex(mt)),V.isMesh)G.wireframe===!0?(_.setLineWidth(G.wireframeLinewidth*He()),dt.setMode(D.LINES)):dt.setMode(D.TRIANGLES);else if(V.isLine){let Ut=G.linewidth;Ut===void 0&&(Ut=1),_.setLineWidth(Ut*He()),V.isLineSegments?dt.setMode(D.LINES):V.isLineLoop?dt.setMode(D.LINE_LOOP):dt.setMode(D.LINE_STRIP)}else V.isPoints?dt.setMode(D.POINTS):V.isSprite&&dt.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ut=V._multiDrawStarts,Ae=V._multiDrawCounts,Vt=V._multiDrawCount,st=Re?de.get(Re).bytesPerElement:1,Jt=z.get(G).currentProgram.getUniforms();for(let mn=0;mn<Vt;mn++)Jt.setValue(D,"_gl_DrawID",mn),dt.render(Ut[mn]/st,Ae[mn])}else if(V.isInstancedMesh)dt.renderInstances(Ce,yt,V.count);else if(X.isInstancedBufferGeometry){const Ut=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,Ut);dt.renderInstances(Ce,yt,Ae)}else dt.render(Ce,yt)};function nl(y,F,X,G){k!==null&&y.isNodeMaterial&&k.setObject(G,y),ae===!0&&Ue.setState(y,X,!1),y.transparent===!0&&y.side===Fn&&y.forceSinglePass===!1?(y.side=qt,y.needsUpdate=!0,Dr(y,F,G),y.side=gi,y.needsUpdate=!0,Dr(y,F,G),y.side=Fn):Dr(y,F,G)}this.compile=function(y,F,X=null){X===null&&(X=y),k!==null&&k.renderStart(y,F,X),b=_e.get(X),b.init(F),v.push(b),X.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),y!==X&&y.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),se=this.localClippingEnabled,ae=Ue.init(this.clippingPlanes,se),ae===!0&&Ue.setGlobalState(this.clippingPlanes,F),k!==null&&ze.render(b.state.shadowsArray,X,F);const G=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const be=V.material;if(be)if(Array.isArray(be))for(let Te=0;Te<be.length;Te++){const Me=be[Te];nl(Me,X,F,V),G.add(Me)}else nl(be,X,F,V),G.add(be)}),b=v.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(y,F,X=null){const G=this.compile(y,F,X);return new Promise(V=>{function be(){if(G.forEach(function(Te){const Re=z.get(Te).currentProgram;(Re===void 0||Re.isReady())&&G.delete(Te)}),G.size===0){V(y);return}setTimeout(be,10)}oe.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Ba=null;function lh(y){Ba&&Ba(y)}function il(){ri.stop()}function rl(){ri.start()}const ri=new Xu;ri.setAnimationLoop(lh),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(y){Ba=y,Ie.setAnimationLoop(y),y===null?ri.stop():ri.start()},Ie.addEventListener("sessionstart",il),Ie.addEventListener("sessionend",rl),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(y,F);const X=Ie.enabled===!0&&Ie.isPresenting===!0,G=T!==null&&(ne===null||X)&&T.begin(C,ne);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(F),F=Ie.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,F,ne),b=_e.get(y,v.length),b.init(F),b.state.textureUnits=Y.getTextureUnits(),v.push(b),le.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),te.setFromProjectionMatrix(le,Mn,F.reversedDepth),se=this.localClippingEnabled,ae=Ue.init(this.clippingPlanes,se),E=ge.get(y,R.length),E.init(),R.push(E),Ie.enabled===!0&&Ie.isPresenting===!0){const Te=C.xr.getDepthSensingMesh();Te!==null&&za(Te,F,-1/0,C.sortObjects)}za(y,F,0,C.sortObjects),E.finish(),k!==null&&k.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(me,Be),Ge=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Ge&&Ze.addToRenderList(E,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&Ue.beginShadows();const V=b.state.shadowsArray;if(ze.render(V,y,F),ae===!0&&Ue.endShadows(),(G&&T.hasRenderPass())===!1){const Te=E.opaque,Me=E.transmissive;if(b.setupLights(),F.isArrayCamera){const Re=F.cameras;if(Me.length>0)for(let Ne=0,$e=Re.length;Ne<$e;Ne++){const tt=Re[Ne];sl(Te,Me,y,tt)}Ge&&Ze.render(y);for(let Ne=0,$e=Re.length;Ne<$e;Ne++){const tt=Re[Ne];al(E,y,tt,tt.viewport)}}else Me.length>0&&sl(Te,Me,y,F),Ge&&Ze.render(y),al(E,y,F)}ne!==null&&q===0&&(Y.updateMultisampleRenderTarget(ne),Y.updateRenderTargetMipmap(ne)),G&&T.end(C),y.isScene===!0&&y.onAfterRender(C,y,F),Ee.resetDefaultState(),H=-1,K=null,v.pop(),v.length>0?(b=v[v.length-1],Y.setTextureUnits(b.state.textureUnits),ae===!0&&Ue.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,R.pop(),R.length>0?E=R[R.length-1]:E=null,k!==null&&k.renderEnd()};function za(y,F,X,G){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLightProbeGrid)b.pushLightProbeGrid(y);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(te)){G&&Le.setFromMatrixPosition(y.matrixWorld).applyMatrix4(le);const Te=$.update(y),Me=y.material;Me.visible&&E.push(y,Te,Me,X,Le.z,null,F)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(te))){const Te=$.update(y),Me=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Le.copy(y.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Le.copy(Te.boundingSphere.center)),Le.applyMatrix4(y.matrixWorld).applyMatrix4(le)),Array.isArray(Me)){const Re=Te.groups;for(let Ne=0,$e=Re.length;Ne<$e;Ne++){const tt=Re[Ne],Ce=Me[tt.materialIndex];Ce&&Ce.visible&&E.push(y,Te,Ce,X,Le.z,tt,F)}}else Me.visible&&E.push(y,Te,Me,X,Le.z,null,F)}}const be=y.children;for(let Te=0,Me=be.length;Te<Me;Te++)za(be[Te],F,X,G)}function al(y,F,X,G){const{opaque:V,transmissive:be,transparent:Te}=y;b.setupLightsView(X),ae===!0&&Ue.setGlobalState(C.clippingPlanes,X),G&&_.viewport(ee.copy(G)),V.length>0&&Lr(V,F,X),be.length>0&&Lr(be,F,X),Te.length>0&&Lr(Te,F,X),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function sl(y,F,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){const Ce=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new fn(1,1,{generateMipmaps:!0,type:Ce?An:Zt,minFilter:pi,samples:Math.max(4,w.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const be=b.state.transmissionRenderTarget[G.id],Te=G.viewport||ee;be.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);const Me=C.getRenderTarget(),Re=C.getActiveCubeFace(),Ne=C.getActiveMipmapLevel();C.setRenderTarget(be),C.getClearColor(Je),We=C.getClearAlpha(),We<1&&C.setClearColor(16777215,.5),C.clear(),Ge&&Ze.render(X);const $e=C.toneMapping;C.toneMapping=yn;const tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),ae===!0&&Ue.setGlobalState(C.clippingPlanes,G),Lr(y,X,G),Y.updateMultisampleRenderTarget(be),Y.updateRenderTargetMipmap(be),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let lt=0,yt=F.length;lt<yt;lt++){const mt=F[lt],{object:dt,geometry:Ut,material:Ae,group:Vt}=mt;if(Ae.side===Fn&&dt.layers.test(G.layers)){const st=Ae.side;Ae.side=qt,Ae.needsUpdate=!0,ol(dt,X,G,Ut,Ae,Vt),Ae.side=st,Ae.needsUpdate=!0,Ce=!0}}Ce===!0&&(Y.updateMultisampleRenderTarget(be),Y.updateRenderTargetMipmap(be))}C.setRenderTarget(Me,Re,Ne),C.setClearColor(Je,We),tt!==void 0&&(G.viewport=tt),C.toneMapping=$e}function Lr(y,F,X){const G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,be=y.length;V<be;V++){const Te=y[V],{object:Me,geometry:Re,group:Ne}=Te;let $e=Te.material;$e.allowOverride===!0&&G!==null&&($e=G),Me.layers.test(X.layers)&&ol(Me,F,X,Re,$e,Ne)}}function ol(y,F,X,G,V,be){k!==null&&V.isNodeMaterial&&k.setObject(y,V),y.onBeforeRender(C,F,X,G,V,be),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(C,F,X,G,y,be),V.transparent===!0&&V.side===Fn&&V.forceSinglePass===!1?(V.side=qt,V.needsUpdate=!0,C.renderBufferDirect(X,F,G,V,y,be),V.side=gi,V.needsUpdate=!0,C.renderBufferDirect(X,F,G,V,y,be),V.side=Fn):C.renderBufferDirect(X,F,G,V,y,be),y.onAfterRender(C,F,X,G,V,be)}function Dr(y,F,X){F.isScene!==!0&&(F=Fe);const G=z.get(y),V=b.state.lights,be=b.state.shadowsArray,Te=V.state.version,Me=fe.getParameters(y,V.state,be,F,X,b.state.lightProbeGridArray),Re=fe.getProgramCacheKey(Me);let Ne=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;const $e=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=ue.get(y.envMap||G.environment,$e),G.envMapRotation=G.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",pn),Ne=new Map,G.programs=Ne);let tt=Ne.get(Re);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===Te)return cl(y,Me),tt}else Me.uniforms=fe.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,X,Me),y.onBeforeCompile(Me,C),tt=fe.acquireProgram(Me,Re),Ne.set(Re,tt),G.uniforms=Me.uniforms;const Ce=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ce.clippingPlanes=Ue.uniform),cl(y,Me),G.needsLights=dh(y),G.lightsStateVersion=Te,G.needsLights&&(Ce.ambientLightColor.value=V.state.ambient,Ce.lightProbe.value=V.state.probe,Ce.sunLights.value=V.state.sun,Ce.sunLightShadows.value=V.state.sunShadow,Ce.directionalLights.value=V.state.directional,Ce.directionalLightShadows.value=V.state.directionalShadow,Ce.spotLights.value=V.state.spot,Ce.spotLightShadows.value=V.state.spotShadow,Ce.rectAreaLights.value=V.state.rectArea,Ce.ltc_1.value=V.state.rectAreaLTC1,Ce.ltc_2.value=V.state.rectAreaLTC2,Ce.pointLights.value=V.state.point,Ce.pointLightShadows.value=V.state.pointShadow,Ce.hemisphereLights.value=V.state.hemi,Ce.sunShadowMatrix.value=V.state.sunShadowMatrix,Ce.sunShadowCascade.value=V.state.sunShadowCascade,Ce.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ce.spotLightMatrix.value=V.state.spotLightMatrix,Ce.spotLightMap.value=V.state.spotLightMap,Ce.pointShadowMatrix.value=V.state.pointShadowMatrix),G.lightProbeGrid=b.state.lightProbeGridArray.length>0,G.currentProgram=tt,G.uniformsList=null,tt}function ll(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=_a.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function cl(y,F){const X=z.get(y);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function ch(y,F){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;x.setFromMatrixPosition(F.matrixWorld);for(let X=0,G=y.length;X<G;X++){const V=y[X];if(V.texture!==null&&V.boundingBox.containsPoint(x))return V}return null}function uh(y,F,X,G,V){F.isScene!==!0&&(F=Fe),Y.resetTextureUnits();const be=F.fog,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,Me=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:it.workingColorSpace,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ne=ue.get(G.envMap||Te,Re),$e=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ce=!!X.morphAttributes.position,lt=!!X.morphAttributes.normal,yt=!!X.morphAttributes.color;let mt=yn;G.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(mt=C.toneMapping);const dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ut=dt!==void 0?dt.length:0,Ae=z.get(G),Vt=b.state.lights;if(ae===!0&&(se===!0||y!==K)){const pt=y===K&&G.id===H;Ue.setState(G,y,pt)}let st=!1;G.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Vt.state.version||Ae.outputColorSpace!==Me||V.isBatchedMesh&&Ae.batching===!1||!V.isBatchedMesh&&Ae.batching===!0||V.isBatchedMesh&&Ae.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ae.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ae.instancing===!1||!V.isInstancedMesh&&Ae.instancing===!0||V.isSkinnedMesh&&Ae.skinning===!1||!V.isSkinnedMesh&&Ae.skinning===!0||V.isInstancedMesh&&Ae.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ae.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ae.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ae.instancingMorph===!1&&V.morphTexture!==null||Ae.envMap!==Ne||G.fog===!0&&Ae.fog!==be||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Ue.numPlanes||Ae.numIntersection!==Ue.numIntersection)||Ae.vertexAlphas!==$e||Ae.vertexTangents!==tt||Ae.morphTargets!==Ce||Ae.morphNormals!==lt||Ae.morphColors!==yt||Ae.toneMapping!==mt||Ae.morphTargetsCount!==Ut||!!Ae.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(st=!0):(st=!0,Ae.__version=G.version);let Jt=Ae.currentProgram;st===!0&&(Jt=Dr(G,F,V),k&&G.isNodeMaterial&&k.onUpdateProgram(G,Jt,Ae));let mn=!1,Hn=!1,Ei=!1;const ht=Jt.getUniforms(),St=Ae.uniforms;if(_.useProgram(Jt.program)&&(mn=!0,Hn=!0,Ei=!0),G.id!==H&&(H=G.id,Hn=!0),Ae.needsLights){const pt=ch(b.state.lightProbeGridArray,V);Ae.lightProbeGrid!==pt&&(Ae.lightProbeGrid=pt,Hn=!0)}if(mn||K!==y){_.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ht.setValue(D,"projectionMatrix",y.projectionMatrix),ht.setValue(D,"viewMatrix",y.matrixWorldInverse);const Xn=ht.map.cameraPosition;Xn!==void 0&&Xn.setValue(D,he.setFromMatrixPosition(y.matrixWorld)),w.logarithmicDepthBuffer&&ht.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ht.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),K!==y&&(K=y,Hn=!0,Ei=!0)}if(Ae.needsLights&&(Vt.state.sunShadowMap.length>0&&ht.setValue(D,"sunShadowMap",Vt.state.sunShadowMap,Y),Vt.state.directionalShadowMap.length>0&&ht.setValue(D,"directionalShadowMap",Vt.state.directionalShadowMap,Y),Vt.state.spotShadowMap.length>0&&ht.setValue(D,"spotShadowMap",Vt.state.spotShadowMap,Y),Vt.state.pointShadowMap.length>0&&ht.setValue(D,"pointShadowMap",Vt.state.pointShadowMap,Y)),V.isSkinnedMesh){ht.setOptional(D,V,"bindMatrix"),ht.setOptional(D,V,"bindMatrixInverse");const pt=V.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),ht.setValue(D,"boneTexture",pt.boneTexture,Y))}V.isBatchedMesh&&(ht.setOptional(D,V,"batchingTexture"),ht.setValue(D,"batchingTexture",V._matricesTexture,Y),ht.setOptional(D,V,"batchingIdTexture"),ht.setValue(D,"batchingIdTexture",V._indirectTexture,Y),ht.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&ht.setValue(D,"batchingColorTexture",V._colorsTexture,Y));const Wn=X.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&O.update(V,X,Jt),(Hn||Ae.receiveShadow!==V.receiveShadow)&&(Ae.receiveShadow=V.receiveShadow,ht.setValue(D,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(St.envMapIntensity.value=F.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=U_()),Hn){if(ht.setValue(D,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&hh(St,Ei),be&&G.fog===!0&&De.refreshFogUniforms(St,be),De.refreshMaterialUniforms(St,G,Q,J,b.state.transmissionRenderTarget[y.id]),Ae.needsLights&&Ae.lightProbeGrid){const pt=Ae.lightProbeGrid;St.probesSH.value=pt.texture,St.probesMin.value.copy(pt.boundingBox.min),St.probesMax.value.copy(pt.boundingBox.max),St.probesResolution.value.copy(pt.resolution)}_a.upload(D,ll(Ae),St,Y)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(_a.upload(D,ll(Ae),St,Y),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ht.setValue(D,"center",V.center),ht.setValue(D,"modelViewMatrix",V.modelViewMatrix),ht.setValue(D,"normalMatrix",V.normalMatrix),ht.setValue(D,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const pt=G.uniformsGroups;for(let Xn=0,Ai=pt.length;Xn<Ai;Xn++){const hl=pt[Xn];ie.update(hl,Jt),ie.bind(hl,Jt)}}return Jt}function hh(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function dh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(y,F,X){const G=z.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),z.get(y.texture).__webglTexture=F,z.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const X=z.get(y);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,X=0){ne=y,W=F,q=X;let G=null,V=!1,be=!1;if(y){const Me=z.get(y);if(Me.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(D.FRAMEBUFFER,Me.__webglFramebuffer),ee.copy(y.viewport),we.copy(y.scissor),pe=y.scissorTest,_.viewport(ee),_.scissor(we),_.setScissorTest(pe),H=-1;return}else if(Me.__webglFramebuffer===void 0)Y.setupRenderTarget(y);else if(Me.__hasExternalTextures)Y.rebindTextures(y,z.get(y.texture).__webglTexture,z.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const $e=y.depthTexture;if(Me.__boundDepthTexture!==$e){if($e!==null&&z.has($e)&&(y.width!==$e.image.width||y.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(y)}}const Re=y.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(be=!0);const Ne=z.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?G=Ne[F][X]:G=Ne[F],V=!0):y.samples>0&&Y.useMultisampledRTT(y)===!1?G=z.get(y).__webglMultisampledFramebuffer:Array.isArray(Ne)?G=Ne[X]:G=Ne,ee.copy(y.viewport),we.copy(y.scissor),pe=y.scissorTest}else ee.copy(ye).multiplyScalar(Q).floor(),we.copy(ke).multiplyScalar(Q).floor(),pe=at;if(X!==0&&(G=U),_.bindFramebuffer(D.FRAMEBUFFER,G)&&_.drawBuffers(y,G),_.viewport(ee),_.scissor(we),_.setScissorTest(pe),V){const Me=z.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Me.__webglTexture,X)}else if(be){const Me=F;for(let Re=0;Re<y.textures.length;Re++){const Ne=z.get(y.textures[Re]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Re,Ne.__webglTexture,X,Me)}}else if(y!==null&&X!==0){const Me=z.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,X)}H=-1};function ul(y){const F=z.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=w.textureFormatReadable(y.format),F.__typeReadable=w.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,X,G,V,be,Te,Me=0){if(!(y&&y.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=z.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re){_.bindFramebuffer(D.FRAMEBUFFER,Re);try{const Ne=y.textures[Me],$e=Ne.format,tt=Ne.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Me);const Ce=ul(Ne);if(Ce.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-G&&X>=0&&X<=y.height-V&&D.readPixels(F,X,G,V,xe.convert($e),xe.convert(tt),be)}finally{const Ne=ne!==null?z.get(ne).__webglFramebuffer:null;_.bindFramebuffer(D.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(y,F,X,G,V,be,Te,Me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=z.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re)if(F>=0&&F<=y.width-G&&X>=0&&X<=y.height-V){_.bindFramebuffer(D.FRAMEBUFFER,Re);const Ne=y.textures[Me],$e=Ne.format,tt=Ne.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Me);const Ce=ul(Ne);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.bufferData(D.PIXEL_PACK_BUFFER,be.byteLength,D.STREAM_READ),D.readPixels(F,X,G,V,xe.convert($e),xe.convert(tt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const yt=ne!==null?z.get(ne).__webglFramebuffer:null;_.bindFramebuffer(D.FRAMEBUFFER,yt);const mt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Jh(D,mt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,be),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(lt),D.deleteSync(mt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,X=0){const G=Math.pow(2,-X),V=Math.floor(y.image.width*G),be=Math.floor(y.image.height*G),Te=F!==null?F.x:0,Me=F!==null?F.y:0;Y.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Te,Me,V,be),_.unbindTexture()},this.copyTextureToTexture=function(y,F,X=null,G=null,V=0,be=0){let Te,Me,Re,Ne,$e,tt,Ce,lt,yt;const mt=y.isCompressedTexture?y.mipmaps[be]:y.image;if(X!==null)Te=X.max.x-X.min.x,Me=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,$e=X.min.y,tt=X.isBox3?X.min.z:0;else{const St=Math.pow(2,-V);Te=Math.floor(mt.width*St),Me=Math.floor(mt.height*St),y.isDataArrayTexture?Re=mt.depth:y.isData3DTexture?Re=Math.floor(mt.depth*St):Re=1,Ne=0,$e=0,tt=0}G!==null?(Ce=G.x,lt=G.y,yt=G.z):(Ce=0,lt=0,yt=0);const dt=xe.convert(F.format),Ut=xe.convert(F.type);let Ae;F.isData3DTexture?(Y.setTexture3D(F,0),Ae=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Y.setTexture2DArray(F,0),Ae=D.TEXTURE_2D_ARRAY):(Y.setTexture2D(F,0),Ae=D.TEXTURE_2D),_.activeTexture(D.TEXTURE0),_.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),_.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const Vt=_.getParameter(D.UNPACK_ROW_LENGTH),st=_.getParameter(D.UNPACK_IMAGE_HEIGHT),Jt=_.getParameter(D.UNPACK_SKIP_PIXELS),mn=_.getParameter(D.UNPACK_SKIP_ROWS),Hn=_.getParameter(D.UNPACK_SKIP_IMAGES);_.pixelStorei(D.UNPACK_ROW_LENGTH,mt.width),_.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt.height),_.pixelStorei(D.UNPACK_SKIP_PIXELS,Ne),_.pixelStorei(D.UNPACK_SKIP_ROWS,$e),_.pixelStorei(D.UNPACK_SKIP_IMAGES,tt);const Ei=y.isDataArrayTexture||y.isData3DTexture,ht=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const St=z.get(y),Wn=z.get(F),pt=z.get(St.__renderTarget),Xn=z.get(Wn.__renderTarget);_.bindFramebuffer(D.READ_FRAMEBUFFER,pt.__webglFramebuffer),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Ai=0;Ai<Re;Ai++)Ei&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,z.get(y).__webglTexture,V,tt+Ai),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,z.get(F).__webglTexture,be,yt+Ai)),D.blitFramebuffer(Ne,$e,Te,Me,Ce,lt,Te,Me,D.DEPTH_BUFFER_BIT,D.NEAREST);_.bindFramebuffer(D.READ_FRAMEBUFFER,null),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||z.has(y)){const St=z.get(y),Wn=z.get(F);_.bindFramebuffer(D.READ_FRAMEBUFFER,N),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let pt=0;pt<Re;pt++)Ei?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.__webglTexture,V,tt+pt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,St.__webglTexture,V),ht?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wn.__webglTexture,be,yt+pt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wn.__webglTexture,be),V!==0?D.blitFramebuffer(Ne,$e,Te,Me,Ce,lt,Te,Me,D.COLOR_BUFFER_BIT,D.NEAREST):ht?D.copyTexSubImage3D(Ae,be,Ce,lt,yt+pt,Ne,$e,Te,Me):D.copyTexSubImage2D(Ae,be,Ce,lt,Ne,$e,Te,Me);_.bindFramebuffer(D.READ_FRAMEBUFFER,null),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ht?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Ae,be,Ce,lt,yt,Te,Me,Re,dt,Ut,mt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ae,be,Ce,lt,yt,Te,Me,Re,dt,mt.data):D.texSubImage3D(Ae,be,Ce,lt,yt,Te,Me,Re,dt,Ut,mt):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,be,Ce,lt,Te,Me,dt,Ut,mt.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,be,Ce,lt,mt.width,mt.height,dt,mt.data):D.texSubImage2D(D.TEXTURE_2D,be,Ce,lt,Te,Me,dt,Ut,mt);_.pixelStorei(D.UNPACK_ROW_LENGTH,Vt),_.pixelStorei(D.UNPACK_IMAGE_HEIGHT,st),_.pixelStorei(D.UNPACK_SKIP_PIXELS,Jt),_.pixelStorei(D.UNPACK_SKIP_ROWS,mn),_.pixelStorei(D.UNPACK_SKIP_IMAGES,Hn),be===0&&F.generateMipmaps&&D.generateMipmap(Ae),_.unbindTexture()},this.initRenderTarget=function(y){z.get(y).__webglFramebuffer===void 0&&Y.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Y.setTextureCube(y,0):y.isData3DTexture?Y.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Y.setTexture2DArray(y,0):Y.setTexture2D(y,0),_.unbindTexture()},this.resetState=function(){W=0,q=0,ne=null,_.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}class O_ extends du{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new $i;e.deleteAttribute("uv");const t=new _o({side:qt}),n=new _o,r=new Nf(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const a=new Dt(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const s=new Ud(e,n,6),o=new Et;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),s.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),s.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),s.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),s.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),s.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),s.setMatrixAt(5,o.matrix),this.add(s);const l=new Dt(e,Gi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Dt(e,Gi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new Dt(e,Gi(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const d=new Dt(e,Gi(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const h=new Dt(e,Gi(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const p=new Dt(e,Gi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Gi(i){return new Tf({color:0,emissive:16777215,emissiveIntensity:i})}const ka=["ja","en","fr","it","de","es","tr","zh-CN","ko","pt-BR","ru"],k_=["studio","finish","color","size","again","save","share","score","back","sound","music","saved","shareText","hint","result","resume","credits","choose","developing"],B_={ja:["手しごと研究室","できあがり","色","大きさ","もう一つ作る","写真を保存","Xで見せる","点","戻る","効果音","音楽","保存しました","「{game}」で作りました。{title} / {score}点","触って作ろう","あなたの作品","続きから","音源クレジット","遊ぶ作品を選ぶ","試作版"],en:["Odd Craft Studio","Finish","Color","Size","Make another","Save photo","Share on X","pts","Back","Sounds","Music","Saved","Made in {game}: {title} / {score} pts","Make it your own","Your creation","Continue","Audio credits","Choose a craft","Prototype"],fr:["Atelier insolite","Terminer","Couleur","Taille","Créer encore","Enregistrer","Partager sur X","pts","Retour","Sons","Musique","Enregistré","Créé dans {game} : {title} / {score} pts","À toi de créer","Ta création","Continuer","Crédits audio","Choisir un atelier","Prototype"],it:["Bottega insolita","Finito","Colore","Misura","Crea ancora","Salva foto","Condividi su X","pt","Indietro","Suoni","Musica","Salvato","Creato in {game}: {title} / {score} pt","Crea a modo tuo","La tua creazione","Continua","Crediti audio","Scegli una creazione","Prototipo"],de:["Kuriose Werkstatt","Fertig","Farbe","Größe","Noch eins","Foto speichern","Auf X teilen","Pkt","Zurück","Klänge","Musik","Gespeichert","Erstellt in {game}: {title} / {score} Pkt","Gestalte selbst","Dein Werk","Weiter","Audio-Credits","Handwerk wählen","Prototyp"],es:["Taller curioso","Terminar","Color","Tamaño","Crear otro","Guardar foto","Compartir en X","pts","Volver","Sonidos","Música","Guardado","Hecho en {game}: {title} / {score} pts","Crea a tu manera","Tu creación","Continuar","Créditos de audio","Elige un taller","Prototipo"],tr:["Tuhaf Atölye","Bitir","Renk","Boyut","Yeniden yap","Fotoğrafı kaydet","X’te paylaş","puan","Geri","Sesler","Müzik","Kaydedildi","{game} eserim: {title} / {score} puan","Kendin tasarla","Eserin","Devam et","Ses kaynakları","Bir el işi seç","Prototip"],"zh-CN":["奇妙手作室","完成","颜色","大小","再做一个","保存照片","分享到X","分","返回","音效","音乐","已保存","在《{game}》制作：{title} / {score}分","动手创造","你的作品","继续","音源信息","选择手作","试玩版"],ko:["별난 공방","완성","색상","크기","하나 더 만들기","사진 저장","X에 공유","점","뒤로","효과음","음악","저장했어요","{game} 작품: {title} / {score}점","직접 만들어 봐요","나의 작품","계속하기","음원 출처","작품 선택","시제품"],"pt-BR":["Ateliê curioso","Finalizar","Cor","Tamanho","Criar outro","Salvar foto","Compartilhar no X","pts","Voltar","Sons","Música","Salvo","Feito em {game}: {title} / {score} pts","Crie do seu jeito","Sua criação","Continuar","Créditos de áudio","Escolha uma arte","Protótipo"],ru:["Странная мастерская","Готово","Цвет","Размер","Создать ещё","Сохранить фото","В X","балл.","Назад","Звуки","Музыка","Сохранено","Моя работа в {game}: {title} / {score} балл.","Твори по-своему","Твоя работа","Продолжить","Источники звука","Выбери мастерскую","Прототип"]},yo=Object.fromEntries(ka.map(i=>[i,Object.fromEntries(k_.map((e,t)=>[e,B_[i][t]]))])),Cc={ja:["もう一度","前回 {before} → 今回 {after}"],en:["Try again","Previous {before} → Now {after}"],fr:["Réessayer","Avant {before} → Maintenant {after}"],it:["Riprova","Prima {before} → Ora {after}"],de:["Erneut versuchen","Vorher {before} → Jetzt {after}"],es:["Reintentar","Antes {before} → Ahora {after}"],tr:["Tekrar dene","Önce {before} → Şimdi {after}"],"zh-CN":["再试一次","上次 {before} → 本次 {after}"],ko:["다시 도전","이전 {before} → 이번 {after}"],"pt-BR":["Tentar de novo","Antes {before} → Agora {after}"],ru:["Попробовать ещё","Было {before} → Сейчас {after}"]};for(const i of ka)yo[i].again=Cc[i][0],yo[i].comparison=Cc[i][1];function z_(){const i=new URLSearchParams(location.search).get("lang"),e=n=>n.toLowerCase().startsWith("zh")?"zh-CN":n.toLowerCase().startsWith("pt")?"pt-BR":n.split("-")[0];let t="";try{t=localStorage.getItem("odd-crafts-lang")??""}catch{}for(const n of[i,t,...navigator.languages,document.documentElement.lang,"en"]){if(!n)continue;const r=e(n);if(ka.includes(r))return document.documentElement.lang=r,r}return"en"}const G_={ja:"日本語",en:"EN",fr:"FR",it:"IT",de:"DE",es:"ES",tr:"TR","zh-CN":"简体中文",ko:"한국어","pt-BR":"PT",ru:"RU"};function V_(){return{ja:{title:"切るまで内緒。",ranks:["伝説の飾り巻き職人","飾り巻き職人","巻き寿司見習い"]},en:{title:"Secret Sushi Roll",ranks:["Legendary Maki Artist","Maki Chef","Maki Apprentice"]},ko:{title:"자르면 보여요",ranks:["전설의 꽃초밥 장인","꽃초밥 요리사","초밥 견습생"]},fr:{title:"Maki surprise",ranks:["Légende du maki","Artiste du maki","Apprenti du maki"]},it:{title:"Maki a sorpresa",ranks:["Leggenda dei maki","Artista dei maki","Apprendista di sushi"]},de:{title:"Geheime Sushirolle",ranks:["Legendärer Maki-Künstler","Maki-Profi","Maki-Lehrling"]},es:{title:"Maki sorpresa",ranks:["Leyenda del maki","Artista del maki","Aprendiz de sushi"]},tr:{title:"Sürpriz Suşi",ranks:["Efsane maki sanatçısı","Maki ustası","Maki çırağı"]},"zh-CN":{title:"切开才知道！",ranks:["传说中的花式寿司大师","花式寿司师傅","寿司学徒"]},"pt-BR":{title:"Maki surpresa",ranks:["Lenda da arte do maki","Mestre do maki","Aprendiz de sushi"]},ru:{title:"Ролл с секретом",ranks:["Легенда фигурных роллов","Мастер роллов","Ученик сушиста"]}}}const H_=new Intl.PluralRules("ru");function Pc(i,e,t,n){switch(H_.select(i)){case"one":return e;case"few":return t;default:return n}}const W_={ja:{rice:"しゃもじをドラッグ",spread:"のり全体にごはんを広げよう",fill:"お皿から具をドラッグ。のりで目も作れるよ",placed:"端を引いて長さ調整、中央で移動",roll:"下から巻く。逆に引くと具に戻る",slice:"切りたい所で包丁を上から下へ",more:"場所を変えてもうひと切り",plate:"ドラッグで並べて、タップで回転",buttons:["具をのせる","巻く","切る","盛りつけ","完成"],detail:(i,e)=>`${i}切れ・${e}種類`},en:{rice:"Drag the rice paddle",spread:"Cover the nori with rice",fill:"Drag toppings. Try nori for eyes.",placed:"Drag ends to resize, center to move",roll:"Roll up. Pull back to edit.",slice:"Pick a spot. Drag the knife down",more:"Cut again in a new spot",plate:"Drag to arrange, tap to rotate",buttons:["Add fillings","Roll","Slice","Plate","Done"],detail:(i,e)=>`${i} ${i===1?"piece":"pieces"} · ${e} ${e===1?"kind":"kinds"}`},ko:{rice:"주걱을 드래그해요",spread:"김 위에 밥을 골고루 펴요",fill:"재료를 끌어와요. 김으로 눈을 만들어 볼까요?",placed:"끝을 당겨 길이 조절, 가운데를 끌어 이동",roll:"위로 밀어 말아요. 아래로 당겨 풀어요",slice:"자를 곳에서 칼을 아래로 그어요",more:"다른 곳도 잘라 봐요",plate:"끌어서 놓고 톡 눌러 돌려요",buttons:["재료 올리기","말기","썰기","담기","완성"],detail:(i,e)=>`${i}조각 · ${e}종류`},fr:{rice:"Fais glisser la spatule",spread:"Couvre toute l’algue de riz",fill:"Glisse la garniture depuis l’assiette",placed:"Étire par le bout, déplace par le milieu",roll:"Glisse la natte de bas en haut",slice:"Baisse le couteau là où tu veux couper",more:"Coupe à un autre endroit",plate:"Glisse pour placer, touche pour tourner",buttons:["Garnir","Rouler","Couper","Dresser","Terminer"],detail:(i,e)=>`${i} ${i>1?"tranches":"tranche"} · ${e} ${e>1?"sortes":"sorte"}`},it:{rice:"Trascina la spatola",spread:"Copri tutta l’alga con il riso",fill:"Trascina gli ingredienti dal piatto",placed:"Allunga dai lati, sposta dal centro",roll:"Trascina la stuoia dal basso in su",slice:"Abbassa il coltello dove vuoi tagliare",more:"Taglia ancora in un altro punto",plate:"Trascina per disporre, tocca per ruotare",buttons:["Farcisci","Arrotola","Taglia","Impiatta","Finito"],detail:(i,e)=>`${i} ${i===1?"fetta":"fette"} · ${e} ${e===1?"tipo":"tipi"}`},de:{rice:"Zieh den Reislöffel",spread:"Bedecke das ganze Noriblatt mit Reis",fill:"Zieh Zutaten vom Teller",placed:"Am Ende strecken, mittig bewegen",roll:"Zieh die Matte von unten hoch",slice:"Setz an und zieh das Messer runter",more:"Schneide an einer anderen Stelle",plate:"Ziehen zum Ordnen, Tippen zum Drehen",buttons:["Belegen","Rollen","Schneiden","Anrichten","Fertig"],detail:(i,e)=>`${i} ${i===1?"Stück":"Stücke"} · ${e} ${e===1?"Sorte":"Sorten"}`},es:{rice:"Arrastra la paleta",spread:"Cubre toda el alga con arroz",fill:"Arrastra el relleno desde el plato",placed:"Estira por la punta, mueve por el centro",roll:"Desliza la esterilla de abajo arriba",slice:"Baja el cuchillo donde quieras cortar",more:"Corta en otro sitio",plate:"Arrastra para colocar, toca para girar",buttons:["Rellenar","Enrollar","Cortar","Emplatar","Listo"],detail:(i,e)=>`${i} ${i===1?"pieza":"piezas"} · ${e} ${e===1?"tipo":"tipos"}`},tr:{rice:"Pirinç kaşığını sürükle",spread:"Pirinci tüm yosuna yay",fill:"Tabaktan malzeme sürükle",placed:"Ucundan çekip uzat, ortasından taşı",roll:"Hasırı aşağıdan yukarı sürükle",slice:"Keseceğin yerde bıçağı aşağı çek",more:"Başka bir yerden tekrar kes",plate:"Sürükleyip diz, dokunup döndür",buttons:["Malzeme ekle","Sar","Kes","Tabağa diz","Bitti"],detail:(i,e)=>`${i} dilim · ${e} çeşit`},"zh-CN":{rice:"拖动饭勺",spread:"把米饭铺满整张海苔",fill:"从盘子里拖出喜欢的配料",placed:"拖两端调长度，拖中间移动",roll:"从下往上拖动竹帘",slice:"在想切的位置从上往下拖刀",more:"换个位置再切一刀",plate:"拖动摆盘，轻点旋转",buttons:["加配料","卷起","切片","摆盘","完成"],detail:(i,e)=>`${i}片 · ${e}种`},"pt-BR":{rice:"Arraste a espátula",spread:"Cubra toda a alga com arroz",fill:"Arraste o recheio do prato",placed:"Estique pela ponta, mova pelo meio",roll:"Arraste a esteira de baixo para cima",slice:"Abaixe a faca onde quiser cortar",more:"Corte em outro ponto",plate:"Arraste para arrumar, toque para girar",buttons:["Rechear","Enrolar","Cortar","Empratar","Pronto"],detail:(i,e)=>`${i} ${i>1?"fatias":"fatia"} · ${e} ${e>1?"tipos":"tipo"}`},ru:{rice:"Потяни за лопатку",spread:"Покрой весь лист нори рисом",fill:"Перетащи начинку с тарелки",placed:"Тяни за край, двигай за середину",roll:"Потяни коврик снизу вверх",slice:"Проведи ножом вниз в месте разреза",more:"Разрежь ещё в другом месте",plate:"Тяни для сдвига, тапни для поворота",buttons:["Начинка","Свернуть","Нарезать","Разложить","Готово"],detail:(i,e)=>`${i} ${Pc(i,"кусочек","кусочка","кусочков")} · ${e} ${Pc(e,"вид","вида","видов")}`}};function Bv(i){return W_[i]}const nt=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),bo=[16733315,3259899,16316136,16758583,11959290,3401368,16769064],Ra=7,bs=[4,1,5,6,0],X_=[Ra,0,1,2,3,4].map((i,e)=>({tone:i,x:(e-2.5)*.792})),ui=.94,zv=[-1.86,-.93,0,.93,1.86],cn=32,Ht=40,Es=i=>(i/cn-.5)*2.66,{max:Mt,min:$n,sin:In,cos:xn,abs:Ct,exp:vn,sqrt:lr,hypot:Eo}=Math,As=i=>nt(i)**2*(3-2*nt(i)),Lc=1.08,Dc=.02,q_=[[.36,.76],[.405,.405],[.137,.174],[.227,.13],[.22,.109],[.23,.23]];function Qn(i,e){const[t,n]=q_[i.k],r=(t??.2)*i.stretch,a=(n??.2)*i.stretch;return Eo(r*(e?In(i.angle):xn(i.angle)),a*(e?xn(i.angle):In(i.angle)))}function Y_(){return{r:.027,sugar:0,shade:bo.map(()=>0),pull:0,crush:0}}class Gv{constructor(e){this.sound=e,this.phase=0,this.mode="idle",this.rainbowFeed=0,this.tone=-1,this.reward=-1,this.count=0,this.spin=0,this.coast=0,this.elapsed=0,this.t=0,this.tx=0,this.ty=0,this.px=0,this.py=0,this.dash=0,this.lift=0,this.lift0=0,this.twist=0,this.yaw=0,this.shift=0,this.pitch=0,this.damage=0,this.scoopX=0,this.scoopY=0,this.scoopProgress=-1,this.move=0,this.width=.04,this.maxRadius=.03,this.volume=0,this.budget=0,this.twine=0,this.tied=0,this.shot=0,this.bagZoom=1,this.midY=0,this.mouthX=0,this.charms=[],this.strands=Array.from({length:(cn+1)*Ht},Y_),this.revision=0,this.star=0,this.intro=0,this.windTime=0,this.grip=0,this.dx=0,this.dy=0,this.drag=0,this.start={x:0,y:0},this.holdX=0,this.holdY=0,this.spun=0,this.notified=!1}get ribbonLength(){return .125+.875*nt(this.rainbowFeed/ui)}get fullRainbow(){return this.rainbowFeed>=ui}get threadTone(){return this.tone===Ra?bs[Math.min(4,Math.floor(this.rainbowFeed*5/ui))]:this.tone}get ready(){return this.mode==="idle"&&(this.phase===0?this.count>0&&this.volume>.24:this.phase===1?!0:this.phase===2?this.lift>.98:this.phase===3&&this.twine>=1)}get bagY(){return-1.62+3.25*this.lift}get size(){return Math.round(22*this.width)}get score(){const e=nt(this.volume/.95),t=nt((this.width-1)/1.44);return Math.round(nt(18*e+24*t+58*(1-this.damage),0,100))}get scale(){return $n(1,2.05/this.maxRadius)}get room(){return this.phase===0||this.phase===1}grant(e){if(this.reward=e,e===1)for(let t=0;t<5;t++)this.stars(t);this.revision++}stars(e){const t=(e-2)*.32,n=.15+.45*In(e*2.4),r={x:t,y:n,z:0,k:5,angle:e*1.9,tint:e%5,pressure:0,stretch:.73};this.place(r,t,n),this.charms.push(r)}pointColor(e){const t=nt(Math.round((e/2.66+.5)*cn),1,cn-1),n=this.strands[t*Ht].shade;return n.indexOf(Mt(...n))}spinAt(e,t){if(t<=0||this.tone<0)return;const n=t*.36,r=nt(e*.94,-1.18,1.18);this.volume+=n,this.windTime+=t;const a=t*1.78;this.spin+=a,this.coast=2.1;const s=this.tone===Ra;if(s){const u=this.threadTone;this.rainbowFeed+=n,(this.threadTone!==u||this.rainbowFeed>=ui&&this.rainbowFeed-n<ui)&&this.sound("success")}const o=nt(this.rainbowFeed/ui),l=this.ribbonLength,c=Math.log1p(Mt(0,this.rainbowFeed-ui)*1.15);this.maxRadius=.02;for(let u=0;u<=cn;u++){const d=Es(u),h=(u/cn-.5)*2,p=lr(Mt(5e-4,1-h*h)),g=n*p*(.4+.94*vn(-1.4*(d-r)**2)),M=u*Ht,m=1-u/cn,f=lr(Mt(0,1-nt((.107-m)/.107)**2)),S=lr(Mt(0,1-nt((m/l-.875)/.125)**2)),A=f*S*(.29+1.61*m**.91)*(.64+.36*lr(o)+.32*c),x=n*(vn(-1.8*(d-r)**2)-.38);for(let E=0;E<Ht;E++){const b=E/Ht*Math.PI*2-this.spin+d*.47,R=this.strands[M+E],v=g*(1+.43*xn(b)+.11*xn(b*2));if(s){if(A>0){const C=E/Ht*Math.PI*2,I=m+.011*In(2*C+d*2.6)+.007*In(3*C-d*4)+.007*xn(C+d),k=nt((I-.015)*5.18,0,4.99),U=Math.floor(k),N=As((k-U-.73)/.27),B=1-.035*xn((k+.135)*Math.PI*2)+.018*In(C*3+d);R.pull=nt(R.pull+x*(1+.4*xn(b)),-.55,.65);const W=.027+A*B*(1+.22*R.pull);R.r=Mt(R.r,W),R.sugar=Math.expm1((R.r-.027)/(.96*p**.29))/1.18;const q=nt(A*16),ne=bs[U],H=bs[$n(U+1,4)];for(let K=0;K<bo.length;K++){const ee=(K===ne?1-N:0)+(K===H?N:0);R.shade[K]=R.shade[K]*(1-q)+ee*q}}this.maxRadius=Mt(this.maxRadius,R.r);continue}R.sugar+=v;const T=1-vn(-v*(.027+3.38*vn(-3.95*(d-r)**2)));for(let C=0;C<bo.length;C++)R.shade[C]=R.shade[C]*(1-T)+(C===this.tone?T:0);R.r=.027+Math.log1p(1.18*R.sugar)*.96*p**.29,this.maxRadius=Mt(this.maxRadius,R.r)}}if(this.width=this.maxRadius*2,this.revision++,!s&&this.volume>.24&&!this.notified&&(this.notified=!0,this.sound("success")),this.reward===1)for(const u of this.charms)this.place(u,u.x,u.y)}radius(e){const t=nt(Math.round((e/2.66+.5)*cn),0,cn);let n=0;for(let r=0;r<Ht;r++)n+=this.strands[t*Ht+r].r;return n/Ht}place(e,t,n){if(e.k<2){const r=nt(n*.68,-1,1),a=this.radius(r);e.angle=nt(-t*.75,-1.32,1.32),e.x=nt(t,-a-.25,a+.25),e.y=nt(n,-1.46,1.63),e.z=-.035}else{e.y=nt(n,-1.13,1.13);const r=this.radius(e.y);e.x=nt(t,-r*.92,r*.92),e.z=lr(Mt(0,r*r-e.x*e.x))+.055}}sculpt(e,t,n){for(let r=1;r<cn;r++)for(let a=0;a<Ht;a++){const s=this.strands[r*Ht+a],o=a/Ht*2*Math.PI,l=(xn(o)*s.r-e)**2+(Es(r)-t)**2;l<.36&&In(o)>-.2&&(s.r=Mt(.055,s.r-$n(.105,n)*vn(-14*l)))}this.revision++;for(const r of this.charms)r.k>=2&&this.place(r,r.x,r.y)}cuttingScale(){return $n(this.scale,1.77/Mt(1.32,...this.charms.map(e=>Ct(e.x)+Qn(e,0))))}finish(){if(this.ready){if(this.sound("touch"),this.phase===0)this.coast=this.spin=0,this.scoopProgress=-1,this.tx=0,this.ty=.12,this.pitch=0;else if(this.phase===1){let e=1.33,t=-1.33,n=this.maxRadius;for(const r of this.charms)e=Mt(e,r.y+Qn(r,1)),t=$n(t,r.y-Qn(r,1)),n=Mt(n,Ct(r.x)+Qn(r,0));this.midY=(e+t)*.5,this.bagZoom=$n(1,2.68/(e-t),2.04/n),this.measure()}else this.phase===2&&(this.measure(),this.twine=0,this.twist=0,this.yaw=0,this.shift=0);this.phase++,this.intro=0,this.revision++}}get editScale(){return this.phase===1?this.scale:$n(1,this.cuttingScale())}cross(e,t,n){const r=this.bagZoom,a=-1.62+3.25*e-this.midY*r,s=xn(t),o=In(t);for(let l=0;l<=cn;l++){const c=a+r*Es(l)-Dc;if(Ct(c)>.21)continue;const u=1-As(Ct(c)/.21);for(let d=0;d<Ht;d++){const h=this.strands[l*Ht+d],p=d/Ht*2*Math.PI,g=Ct((s*xn(p)+o*In(p))*h.r*r+n);h.crush=Mt(h.crush,u*nt((g-Lc)/Mt(g,.12),0,.78))}}for(const l of this.charms){const c=a+r*l.y-Dc,u=r*Qn(l,1);if(Ct(c)>u+.12)continue;const d=l.x*s+l.z*o,h=r*Qn(l,0),p=Ct(d*r+n)+h*Ct(s);l.pressure=Mt(l.pressure,nt((p-Lc)/(.39+h))*As((u+.12-Ct(c))/.19)*(l.k<2?1:.07))}this.revision++}insert(e,t,n){const r=Math.ceil(Mt(1,Ct(e-this.lift)*43,Ct(t-this.yaw)*9));for(let a=1;a<=r;a++)this.cross(this.lift+(e-this.lift)*a/r,this.yaw+(t-this.yaw)*a/r,this.shift+(n-this.shift)*a/r);this.yaw=t,this.shift=n,this.lift=e,e>.98&&this.lift0<.98&&(this.sound("success"),this.lift0=1)}measure(){let e=0,t=0;for(const r of this.strands)e+=r.r,t+=r.crush*r.r;let n=0;for(const r of this.charms)n=Mt(n,r.pressure);this.damage=nt(t/Mt(.1,e)*4+.47*n)}choose(e,t){const n=X_.reduce((r,a)=>Ct(e-a.x)<Ct(e-r.x)?a:r);this.tone=n.tone,this.count++,this.scoopProgress=0,this.scoopX=n.x,this.scoopY=t,this.mode="scoop",this.sound("touch")}beginPart(e,t,n,r){if(r<-1.91){const o=nt(Math.round(n/.93)+2,0,4),l={x:e,y:t,k:o,z:2.1,tint:this.pointColor(.92),angle:0,pressure:0,stretch:1};this.picked=l,this.charms.push(l),this.mode="shape",this.sound("touch");return}const a=n/this.scale,s=(r-.12)/this.scale;for(let o=this.charms.length-1;o>=0;o--){const l=this.charms[o];if(Eo(a-l.x,s-l.y)<Mt(.29,Qn(l,0),Qn(l,1))){this.picked=l,this.mode="shape",this.sound("touch");return}}this.mode="carve",this.sculpt(e,t,.1)}input(e,t){let n=nt(t.x,-2.49,2.49),r=nt(-t.z,-3.29,3.29);const a=nt(t.fingerX??n,-2.49,2.49),s=nt(-(t.fingerZ??t.z),-3.29,3.29);if(e==="cancel"){this.mode="idle",this.picked=void 0;return}const o=e==="down",l=e==="up";if(o){if(this.px=n,this.py=r,this.start={x:n,y:r},this.drag=0,this.phase===0){if(s<-1.95){this.choose(a,s);return}if(this.tone===-1){this.dash=.72,this.sound("touch");return}this.mode="spin",this.sound("touch")}this.phase===1&&this.beginPart(n/this.scale,(r-.12)/this.scale,a,s),this.phase===2&&(this.mode="pack",this.grip=this.lift,this.lift0=this.lift,this.holdX=this.yaw,this.holdY=this.shift),this.phase===3&&(this.mode="tie",this.dx=n,this.dy=r)}const c=$n(4,Eo(n-this.px,r-this.py));if(this.drag+=c,this.px=n,this.py=r,this.mode==="scoop")!l&&this.drag>.1&&(this.scoopX=n,this.scoopY=r,this.scoopProgress=0),l&&(this.scoopProgress=.001,this.spinAt(.43,.29),this.sound("crackle"));else if(this.mode==="spin")this.holdX=nt(n*.61,-1.12,1.12),this.holdY=nt(r*.57+.59,.05,1.86),(c>.001||o)&&this.spinAt(r,c*.134+(o?.028:0)),this.move+=c,this.move>.94&&(this.move=0,this.sound("crackle"));else if(this.mode==="carve")this.sculpt(n/this.scale,(r-.12)/this.scale,c*.24);else if(this.mode==="shape"&&this.picked){const u=this.picked;if(this.place(u,n/this.scale,(r-.12)/this.scale),!l&&s<-1.59&&(u.x=n/this.scale,u.y=(r-.12)/this.scale,u.z=1.82),l){if(this.drag<.165&&this.start.y<-1.7){const h=this.charms.filter(M=>M.k===u.k).length%2===1?-1:1,p=this.radius(0),g=[.91,.82,.36,0,.62][u.k]??.57;this.place(u,p*g*h,[1.26,1,.145,-.34,-.09][u.k]??.03)}else(s<-1.91||Ct(a)>2.27||s>2.81)&&this.charms.splice(this.charms.indexOf(u),1);this.sound("touch"),this.picked=void 0}}else if(this.mode==="pack"){const u=nt(this.holdX+(n-this.start.x)*1.63,-1.46,1.46),d=nt(this.holdY+(n-this.start.x)*.05,-.09,.09);this.insert(nt(this.grip+(r-this.start.y)/3.12),u,d),this.move+=c,this.move>.52&&(this.sound("crackle"),this.move=0),l&&this.lift>.98&&(this.measure(),this.sound("touch"))}else if(this.mode==="tie"){if(Ct(r+1.31)<1.22||Ct(this.dy+1.31)<1.22||Ct(this.dy)<.46){const u=this.twine;this.twine=nt(this.twine+Ct(n-this.dx)/1.74),u<1&&this.twine>=1&&this.sound("success")}this.dx=n,this.dy=r}l&&(this.mode="idle")}tick(e){if(this.elapsed+=e,this.t+=e,this.intro=nt(this.intro+e*2.7),this.dash=Mt(0,this.dash-e),this.phase===0){this.scoopProgress>0&&(this.scoopProgress+=e*1.56,this.scoopProgress>=1&&(this.scoopProgress=-1));const t=this.mode==="spin";t?(this.spinAt(this.py,.49*e),this.spun+=e,this.spun>.55&&(this.spun=0,this.sound("crackle"))):(this.spin+=e*this.coast,this.coast*=vn(-4.8*e));const n=1-vn(-e*13);this.tx+=((t?this.holdX:0)-this.tx)*n,this.ty+=((t?this.holdY:.71)-this.ty)*n,this.pitch+=((t?nt(-this.holdX*.35,-.48,.48):0)-this.pitch)*n}else this.phase===2&&this.mode!=="pack"?(this.yaw*=vn(-e*6),this.shift*=vn(-e*6)):this.phase===3?this.tied+=(this.twine-this.tied)*(1-vn(-10*e)):this.phase===4&&(this.tied=1,this.shot+=e)}}function K_(){return{ja:{title:"お持ち帰りで。",ranks:["伝説のわたあめ職人","雲を包む職人","縁日の見習い"]},ko:{title:"포장해 주세요!",ranks:["전설의 솜사탕 장인","구름 포장 달인","솜사탕 견습생"]},en:{title:"Cotton Candy to Go",ranks:["Cotton candy legend","Cloud wrapper","Fairground rookie"]},fr:{title:"Barbe à papa à emporter",ranks:["Légende de la barbe à papa","Maître des nuages","Apprenti confiseur"]},it:{title:"Zucchero filato da asporto",ranks:["Leggenda dello zucchero filato","Artista delle nuvole","Apprendista"]},es:{title:"Algodón para llevar",ranks:["Leyenda del algodón","Artista de las nubes","Aprendiz de feria"]},de:{title:"Zuckerwatte zum Mitnehmen",ranks:["Zuckerwatte-Legende","Wolkenkünstler","Jahrmarkt-Lehrling"]},tr:{title:"Pamuk şeker paket olsun",ranks:["Pamuk şeker efsanesi","Bulut ustası","Lunapark çırağı"]},"zh-CN":{title:"棉花糖，打包！",ranks:["传奇棉花糖大师","云朵包装师","夜市小徒弟"]},"pt-BR":{title:"Algodão-doce para levar",ranks:["Lenda do algodão-doce","Artista das nuvens","Aprendiz da feira"]},ru:{title:"Вату с собой!",ranks:["Легенда сладкой ваты","Ловец облаков","Ученик кондитера"]}}}const Yo={ja:["下の瓶を釜にドラッグ","棒をドラッグして糸を巻こう","上下で形を変えて、瓶で色替え","耳や目をのせよう。指でくぼみも作れるよ","左右で向きを決めて、上にドラッグ","袋の口を横になぞって結ぼう","袋の中までふわふわ？","飾る","袋へ","口を結ぶ","撮影","巻いた幅"],ko:["아래 설탕병을 솥으로 끌어요","막대를 드래그해 감아요","위아래로 모양을 잡고 병을 눌러 색을 바꿔요","귀와 눈을 붙여요. 손가락으로 눌러도 돼요","좌우로 돌린 뒤 위로 밀어 넣어요","봉투 입구를 옆으로 쓸어 묶어요","봉투에 잘 들어갔나요?","꾸미기","포장","묶기","촬영","포장 전 폭"],en:["Drag sugar from a jar to the bowl","Drag the stick to spin sugar","Move up or down to shape. Tap a jar to recolor.","Add ears or eyes. Press to sculpt.","Slide sideways to turn, then up to bag it.","Swipe across the opening to tie it","Still fluffy?","Decorate","Bag it","Tie it","Photo","Width before bagging"],fr:["Glisse le sucre dans la cuve","Fais glisser le bâton pour enrouler","Monte ou descends. Touche un pot pour changer de couleur.","Ajoute des oreilles et des yeux. Appuie pour sculpter.","Glisse vers le haut. Tourne en allant de côté.","Glisse sur l’ouverture pour la fermer","Toujours aussi moelleuse ?","Décorer","Emballer","Nouer","Photo","Largeur initiale"],it:["Trascina lo zucchero nella ciotola","Trascina il bastoncino per avvolgere","Muovi su e giù. Tocca un vasetto per il colore.","Aggiungi occhi e orecchie. Premi per modellare.","Spingi in alto. Scorri di lato per girare.","Scorri sul bordo per legare","È ancora soffice?","Decora","Imbusta","Lega","Foto","Larghezza iniziale"],es:["Arrastra el azúcar al bol","Arrastra el palo para enrollar","Sube y baja. Toca un frasco para cambiar de color.","Pon ojos y orejas. Presiona para moldear.","Desliza arriba. Gira moviendo a los lados.","Desliza por la abertura para atar","¿Sigue esponjoso?","Decorar","Guardar","Atar","Foto","Ancho original"],de:["Zucker aus dem Glas in die Schale ziehen","Ziehe den Stab zum Wickeln","Auf und ab formen. Für Farbe ein Glas antippen.","Ohren und Augen setzen. Drücke zum Formen.","Nach oben in den Beutel, seitwärts drehen","Zum Binden über die Öffnung wischen","Noch fluffig?","Verzieren","Einpacken","Binden","Foto","Vor dem Verpacken"],tr:["Kavanozdan kaba şeker sürükle","Sarmak için çubuğu sürükle","Yukarı aşağı şekil ver. Renk için kavanoza dokun.","Göz ve kulak ekle. Bastırıp şekil ver.","Yukarı sürükle. Çevirmek için yana kaydır.","Bağlamak için ağzını yana sürükle","Hâlâ yumuşak mı?","Süsle","Paketle","Bağla","Fotoğraf","İlk genişlik"],"zh-CN":["把下面瓶里的糖拖进锅里","拖动竹签缠糖丝","上下改变形状，点瓶子换颜色","放上耳朵和眼睛，按压塑形","向上滑进袋子，左右滑动旋转","横向划过袋口，系好丝带","还是软绵绵的吗？","装饰","装袋","封口","拍照","装袋前宽度"],"pt-BR":["Arraste açúcar do pote até a tigela","Arraste o palito para enrolar","Suba e desça. Toque no pote para mudar a cor.","Coloque olhos e orelhas. Aperte para moldar.","Empurre para cima. Mova para os lados para girar.","Deslize pela abertura para amarrar","Ainda está fofinho?","Decorar","Embalar","Amarrar","Foto","Largura inicial"],ru:["Перетащи сахар из банки в чашу","Води палочкой, чтобы намотать сахар","Води вверх-вниз. Для смены цвета нажми на банку.","Добавь глаза и ушки. Нажми для вмятины.","Веди вверх. Влево и вправо — поворот.","Завяжи, проведя вдоль края","Всё ещё пушистая?","Украсить","В пакет","Завязать","Фото","Ширина до упаковки"]},Ic={ja:["下の瓶をタップ。左端は虹色！","棒を左右にドラッグして5色を巻こう","さらに巻いて大きくする？"],ko:["아래 병을 톡! 맨 왼쪽은 무지개예요","막대를 좌우로 움직여 다섯 색을 감아요","더 크게 말아 볼까요?"],en:["Tap a jar. Rainbow is on the left!","Drag side to side for all five colors","Keep spinning to go bigger!"],fr:["Choisis un pot. Arc-en-ciel à gauche !","Balaye de gauche à droite pour les 5 couleurs","Encore plus grand ? Continue !"],it:["Tocca un vasetto. Arcobaleno a sinistra!","Scorri a destra e sinistra per i 5 colori","Continua per farlo più grande!"],es:["Toca un frasco. ¡Arcoíris a la izquierda!","Mueve el palo de lado a lado para los 5 colores","¡Sigue para hacerlo gigante!"],de:["Tippe ein Glas an. Links ist der Regenbogen!","Ziehe hin und her für alle 5 Farben","Noch größer? Weiterwickeln!"],tr:["Bir kavanoza dokun. Gökkuşağı en solda!","Beş renk için çubuğu sağa sola sürükle","Daha büyük olsun mu? Sarmaya devam!"],"zh-CN":["点下方的糖罐，最左边是彩虹糖！","左右拖动竹签，卷出五种颜色","继续卷，做得更大吧！"],"pt-BR":["Toque num pote. Arco-íris à esquerda!","Arraste de um lado para o outro para ver as 5 cores","Continue para ficar gigante!"],ru:["Выбери банку. Радуга слева!","Води палочкой из стороны в сторону для 5 цветов","Ещё больше? Продолжай крутить!"]};function Vv(i,e){if(i.phase===0&&i.tone<0)return Ic[e][0];if(i.phase===0&&i.tone===Ra)return Ic[e][i.fullRainbow?2:1];const t=i.phase===0?i.volume<.36?1:2:i.phase===1?3:i.phase===2&&i.lift<.98?4:i.phase===3&&i.twine<1?5:6;return Yo[e][t]}function Hv(i,e){return Yo[e][Math.min(10,7+i.phase)]}function Wv(i,e){return Yo[e][11]+" "+i.size+" cm"}function xt(i,e,t,n){return{title:i,ranks:[e,t,n]}}const Z_={ja:xt("朝はパンダでした。","伝説のキャラ弁職人","おかずの建築家","お昼の福笑い師"),en:xt("It Was a Panda This Morning","Legendary Bento Artist","Lunchbox Architect","Picnic Picasso"),ko:xt("아침엔 판다였어요","전설의 도시락 장인","반찬 건축가","점심의 추상화가"),fr:xt("Ce matin, c’était un panda","Légende du bento","Architecte du déjeuner","Artiste abstrait"),it:xt("Stamattina era un panda","Leggenda del bento","Architetto del pranzo","Artista astratto"),de:xt("Heute früh war’s ein Panda","Bento-Legende","Pausenbrot-Profi","Abstrakte Kunst"),es:xt("Esta mañana era un panda","Leyenda del bento","Arquitecto del almuerzo","Artista abstracto"),tr:xt("Sabah pandaydı","Efsane bento ustası","Yemek mimarı","Soyut ressam"),"zh-CN":xt("早上还是熊猫","传说中的便当大师","配菜建筑师","午餐抽象画家"),"pt-BR":xt("De manhã era um panda","Lenda do bentô","Arquiteto do almoço","Artista abstrato"),ru:xt("Утром это была панда","Легенда бэнто","Архитектор обеда","Абстракционист")},J_={ja:xt("もう一匹、入るよね？","伝説のちぎりパン職人","ふわもちパン職人","ぎゅうぎゅう動物園の園長"),en:xt("Room for One More?","Legendary Bun Baker","Pillow-Soft Baker","Keeper of the Bun Zoo"),ko:xt("한 마리 더 들어가겠지?","전설의 모닝빵 장인","폭신폭신 제빵사","빵 동물원 원장"),fr:xt("Encore une petite place ?","Légende de la brioche","Boulanger duveteux","Gardien du zoo"),it:xt("Ce ne sta un altro?","Leggenda del forno","Re dei panini","Custode dello zoo"),de:xt("Eins passt noch, oder?","Brötchenlegende","Meisterbäcker","Zoo-Leitung"),es:xt("¿Cabe uno más?","Leyenda de la panadería","Panadero de nubes","Guardián del zoo"),tr:xt("Bir tane daha sığar mı?","Efsane fırıncı","Pamuk ekmek ustası","Hayvanat bahçesi müdürü"),"zh-CN":xt("还能再挤一只吧？","传说中的面包大师","松软面包师","面包动物园园长"),"pt-BR":xt("Cabe mais um?","Lenda do pãozinho","Padeiro das nuvens","Diretor do zoológico"),ru:xt("Ещё один поместится?","Легенда выпечки","Мастер булочек","Директор зоопарка")},Nc={ja:["8切れ、ちゃんとあるよ。","伝説のピザ泥棒","つまみ食いの名人","バレバレのつまみ食い犯","こっそり食べて8切れに。端から端へドラッグ","タップで食べる。ドラッグで寄せる","耳から切る。サラミは長押しで動く","端まで引くと切れるよ","ここに置く？","箱を閉じる","切れ","つまみ食い"],en:["Still Eight Slices!","Legendary Pizza Thief","Smooth Snacker","Caught Red-Handed","Sneak a bite. Keep 8 slices. Drag edge to edge","Tap to eat. Drag to hide the gap","Cut from crust. Hold to move toppings","Slice all the way across","Drop it here?","Close box"," slices","Eaten"],ko:["분명 여덟 조각인데?","전설의 피자 도둑","몰래 먹기 달인","딱 걸린 피자 도둑","몰래 먹고 8조각으로! 끝에서 끝까지 드래그","톡 눌러 먹고 드래그해서 붙여요","테두리에서 자르고 토핑은 꾹 눌러요","반대편 끝까지 그어 보세요","여기 둘까요?","상자 닫기","조각","몰래 먹은 양"],fr:["Encore huit parts !","As du chapardage","Petit malin","Pris la main dans le sac","Grignote en douce. Garde 8 parts. Glisse d’un bord à l’autre","Touche pour manger, glisse pour déplacer","Coupe du bord. Appui long sur le salami","Glisse jusqu’au bord","Poser ici ?","Fermer"," parts","Mangé"],it:["Sempre otto fette!","Ladro leggendario","Furbo","Beccato!","Ruba un morso ma lascia 8 fette. Taglia da bordo a bordo","Tocca per mangiare, trascina per spostare","Taglia dal bordo. Tieni il salame","Arriva fino al bordo","Qui?","Chiudi"," fette","Mangiato"],de:["Immer noch acht!","Legendärer Pizzadieb","Profi","Erwischt!","Nasche, aber lass 8 Stücke übrig. Von Rand zu Rand ziehen","Antippen zum Essen, ziehen zum Schieben","Vom Rand schneiden. Salami halten","Bis zum Rand ziehen","Hier?","Zu"," Stücke","Gegessen"],es:["¡Aún hay ocho!","Ladrón de leyenda","Ladrón experto","¡Te pillaron!","Roba un bocado y deja 8 trozos. Desliza de lado a lado","Toca para comer, arrastra para mover","Corta desde el borde. Mantén el salami","Llega hasta el borde","¿Aquí?","Cerrar"," trozos","Comido"],tr:["Hâlâ sekiz dilim!","Pizza efsanesi","Usta","Yakalandın","Gizlice ye ve 8 dilim bırak. Kenardan kenara sürükle","Yemek için dokun, taşımak için sürükle","Kenardan kes. Salamı basılı tut","Kenara kadar kes","Buraya mı?","Kapat"," dilim","Yenen"],"zh-CN":["明明还有八块！","传说中的披萨大盗","偷吃高手","当场被抓","偷吃后还要剩8块。从一边拖到另一边切开","点击偷吃，拖动拼好","从饼边切，长按挪动配料","拖到另一端","放这里？","盖盒","块","偷吃了"],"pt-BR":["Ainda tem oito!","Lenda da pizza","Mestre do furto","Flagra!","Belisque e deixe 8 fatias. Arraste de borda a borda","Toque para comer, arraste para mover","Corte da borda. Segure o salame","Corte até a borda","Aqui?","Fechar"," fatias","Comeu"],ru:["Всё ещё восемь!","Легенда пиццы","Умелец","Попался!","Поешьте тайком, оставьте 8 кусков. Режьте от края до края","Нажмите, чтобы съесть. Тяните кусок","Режьте с края. Зажмите колбасу","Режьте до края","Сюда?","Закрыть"," шт.","Съедено"]},Xv={ja:["なぞって切る","タップで食べる","端から端まで切って、タップでつまみ食い","好きな一切れをタップでつまみ食い","残りを8切れに。端から端までなぞって切る","残りを8切れに。ドラッグで寄せる"],en:["Swipe to cut","Tap to eat","Cut across the pizza, then tap a slice to eat it.","Tap any slice to sneak a bite.","Cut across the last piece to make 8 slices.","Drag the pieces together. Leave 8 slices."],ko:["그어서 자르기","톡 눌러 먹기","피자를 가로질러 자른 뒤 한 조각을 톡 눌러요.","먹고 싶은 조각을 톡 눌러요.","남은 피자를 끝에서 끝까지 그어 8조각으로!","드래그해서 붙이고 8조각을 남겨요."],fr:["Glisse pour couper","Touche pour manger","Coupe de bord à bord, puis touche une part pour la manger.","Touche la part que tu veux manger.","Recoupe la dernière part pour en faire 8.","Rapproche les morceaux. Laisse 8 parts."],it:["Scorri per tagliare","Tocca per mangiare","Taglia da bordo a bordo e tocca una fetta per mangiarla.","Tocca la fetta che vuoi mangiare.","Taglia la fetta rimasta per farne 8.","Avvicina le fette e lasciane 8."],de:["Zum Schneiden ziehen","Antippen zum Essen","Zieh von Rand zu Rand. Tippe dann ein Stück zum Essen an.","Tippe das Stück an, das du essen willst.","Schneide das letzte Stück in 8 Teile.","Schieb die Stücke zusammen. Lass 8 übrig."],es:["Desliza para cortar","Toca para comer","Corta de borde a borde y toca una porción para comerla.","Toca la porción que quieras comer.","Corta lo que queda en 8 porciones.","Junta las porciones y deja 8."],tr:["Kaydırıp kes","Dokun ve ye","Uçtan uca kes. Yemek için bir dilime dokun.","Yemek istediğin dilime dokun.","Son dilimi uçtan uca kesip 8 dilime böl.","Dilimleri birleştir ve 8 dilim bırak."],"zh-CN":["划一下切开","点一下偷吃","从饼边划到另一边，再点一块偷吃。","想吃哪块就点哪块。","把剩下的披萨切成8块。","拖动拼好，留下8块。"],"pt-BR":["Arraste para cortar","Toque para comer","Corte de ponta a ponta e toque numa fatia para comer.","Toque na fatia que quiser comer.","Corte a última fatia para ficar com 8.","Junte as fatias e deixe 8."],ru:["Проведи и разрежь","Нажми, чтобы съесть","Проведи от края до края и нажми на кусок, чтобы съесть.","Нажми на кусок, который хочешь съесть.","Разрежь остаток на 8 кусков.","Сдвинь куски. Оставь 8 штук."]};function $_(){const i={};for(const e of Object.keys(Nc)){const[t,n,r,a]=Nc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Uc={ja:["無加工です。","伝説の釣果盛り師","港の大物ハンター","小アジの名人","頭や尾を外にドラッグして大物に","親指や背景もドラッグで戻せるよ","撮影","一番あやしい所をタップ！","答え合わせ","親指","灯台","手すり","左手","お見通し！","ここが怪しい"],en:["No Filter.","Legendary Fish Faker","Big Catch Artist","Minnow Angler","Drag the head or tail out to grow it","Drag the thumb or scenery back","Snap","Tap the most suspicious spot!","Reveal","Thumb","Lighthouse","Railing","Left hand","Caught!","Giveaway"],ko:["무보정입니다.","전설의 월척 조작가","월척 사냥꾼","전갱이 낚시꾼","머리나 꼬리를 밖으로 당겨 보세요","엄지나 배경도 끌어서 되돌려 보세요","찰칵","가장 수상한 곳을 톡!","정답 보기","엄지","등대","난간","왼손","딱 걸렸다!","수상한 곳"],fr:["Sans retouche.","Pro du trucage","Belle prise","Petit pêcheur","Étire la tête ou la queue","Redresse le pouce ou le décor","Photo","Touche la zone la plus suspecte","Révéler","Pouce","Phare","Rampe","Main","Trouvé !","Indice"],it:["Senza ritocchi.","Re del ritocco","Preda gigante","Pescatore","Trascina il muso o la coda","Sistema il pollice o lo sfondo","Scatta","Tocca il punto più sospetto","Svela","Pollice","Faro","Barra","Mano","Beccato!","Indizio"],de:["Ohne Filter.","Meister der Tricks","Großer Fang","Angler","Ziehe an Kopf oder Schwanz","Zieh Daumen oder Kulisse zurück","Foto","Tippe auf die auffälligste Stelle","Zeigen","Daumen","Turm","Geländer","Hand","Erwischt!","Indiz"],es:["Sin retoques.","Leyenda del retoque","Gran captura","Pescador","Estira la cabeza o la cola","Arrastra el pulgar o el fondo","Foto","Toca lo más sospechoso","Revelar","Pulgar","Faro","Baranda","Mano","¡Bien!","Pista"],tr:["Filtresiz.","Efsane Düzenleyici","Büyük Balık","Balıkçı","Başı veya kuyruğu çek","Başparmağı veya arka planı düzelt","Çek","En şüpheli yere dokun","Göster","Parmak","Fener","Korkuluk","El","Bildin!","İpucu"],"zh-CN":["真的没修图。","传说中的钓鱼大师","巨物猎手","小鱼钓手","向外拖鱼头或鱼尾，把鱼变大","拖动拇指或背景也可以修复","拍照","点一下最可疑的地方！","看答案","拇指","灯塔","栏杆","左手","答对了！","破绽"],"pt-BR":["Sem filtro.","Lenda da Edição","Grande Pesca","Pescador","Puxe a cabeça ou a cauda","Ajuste o polegar ou o fundo","Foto","Toque no ponto mais suspeito","Revelar","Polegar","Farol","Grade","Mão","Acertou!","Pista"],ru:["Без фильтров.","Легенда ретуши","Крупный улов","Рыболов","Тяни рыбу за голову или хвост","Поправь палец или фон","Снять","Где подвох? Коснись экрана","Ответ","Палец","Маяк","Перила","Рука","Верно!","Улика"]};function Q_(){const i={};for(const e of Object.keys(Uc)){const[t,n,r,a]=Uc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Fc={ja:["月、もうちょい右。","伝説の月撮り師","波待ちの写真家","浜辺の見習い","月をドラッグして、ハートの中へ","海までついてきた！","撮影","ハートに満月","主役は漁船でした","波ごと一枚","海辺の記念写真","海をなぞると、船も動くよ"],en:["Moon, a Little Right!","Legendary Moon Catcher","Tide Photographer","Beach Rookie","Drag the moon into the heart","Here comes the sea!","Snap","A moon full of love","Photobombed by a boat!","Caught a wave","A night by the sea","Swipe the sea to move the boat"],ko:["달아, 조금만 오른쪽으로!","전설의 달빛 사진사","파도 사진가","바닷가 초보","달을 드래그해 하트 안에 넣어 봐요","바다까지 따라오네!","촬영","하트 속 보름달","주인공은 어선이었다","파도까지 한 컷","바닷가 기념사진","바다를 쓸면 배도 움직여요"],fr:["Lune, un peu à droite !","Légende lunaire","Photographe des marées","Débutant","Glisse la lune dans le cœur","La mer suit !","Photo","Pleine lune au cœur","La vedette, un bateau !","Sur la vague","Nuit en mer","Fais glisser la mer pour bouger le bateau"],it:["Luna, più a destra!","Leggenda lunare","Fotografo di mare","Principiante","Trascina la luna nel cuore","Arriva il mare!","Foto","Luna nel cuore","Una barca in foto!","Sulla cresta","Notte al mare","Scorri sul mare per muovere la barca"],de:["Mond, weiter rechts!","Mondlegende","Wellenfotograf","Strandneuling","Zieh den Mond ins Herz","Das Meer kommt!","Foto","Mond im Herzen","Das Boot im Bild!","Auf der Welle","Nacht am Meer","Wisch übers Meer, um das Boot zu bewegen"],es:["Luna, ¡a la derecha!","Leyenda lunar","Fotógrafo de mareas","Novato","Arrastra la luna al corazón","¡Viene el mar!","Foto","Luna en el corazón","¡Se coló un barco!","Sobre la ola","Noche en el mar","Desliza el mar para mover el barco"],tr:["Ay, biraz sağa!","Ay efsanesi","Dalga fotoğrafçısı","Acemi","Ayı kalbe sürükle","Deniz de geliyor!","Fotoğraf","Kalpteki ay","Tekne de karede!","Dalga anı","Deniz kıyısı","Tekne için denizi kaydır"],"zh-CN":["月亮，再往右一点！","传说中的拍月大师","追浪摄影师","海边学徒","拖动月亮，放进爱心里","海水也跟来了！","拍照","爱心里的满月","渔船抢镜！","抓拍浪花","海滨留念","划动海面，船也会跟着动"],"pt-BR":["Lua, mais à direita!","Lenda lunar","Fotógrafo de marés","Novato","Arraste a lua para o coração","Lá vem o mar!","Foto","Lua no coração","Um barco roubou a cena!","Na onda","Noite à beira-mar","Deslize no mar para mover o barco"],ru:["Луна, чуть правее!","Легенда Луны","Фотограф приливов","Новичок","Перетащите луну в сердце","А вот и волна!","Снять","Луна в сердце","Лодка попала в кадр!","На гребне","Ночь у моря","Проведи по морю, чтобы сдвинуть лодку"]};function j_(){const i={};for(const e of Object.keys(Fc)){const[t,n,r,a]=Fc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const ju={ja:{title:"マシュマロ、うまくやける？",ranks:["伝説のマシュマロ焼き師","こんがり職人","焚き火の見習い"],finish:"焼き上がり",turn:"串を回す",hint:"ドラッグで移動",shake:"左右にサッと振って火を消そう",extinguished:"消えた！",split:"割って中を見てみよう"},en:{title:"Can You Toast It Golden All Over?",ranks:["Legendary Marshmallow Roaster","Golden Toast Artisan","Campfire Apprentice"],finish:"Done toasting",turn:"Turn skewer",hint:"Drag to move the skewer.",shake:"Shake side to side to put it out!",extinguished:"Flame’s out!",split:"Let’s see the middle."},fr:{title:"Une guimauve dorée de tous les côtés ?",ranks:["Légende de la guimauve grillée","Artisan du doré","Apprenti du feu de camp"],finish:"C’est grillé",turn:"Tourner",hint:"Glisse pour déplacer la brochette.",shake:"Secoue de gauche à droite !",extinguished:"Flamme éteinte !",split:"Voyons l’intérieur."},it:{title:"Un marshmallow dorato da ogni lato?",ranks:["Maestro dei marshmallow","Artigiano della doratura","Apprendista del falò"],finish:"È pronto",turn:"Gira",hint:"Trascina per muovere lo spiedo.",shake:"Scuoti da un lato all’altro!",extinguished:"Fiamma spenta!",split:"Vediamo com’è dentro."},de:{title:"Wird dein Marshmallow rundum goldbraun?",ranks:["Marshmallow-Meister","Goldbraun-Profi","Lagerfeuer-Lehrling"],finish:"Fertig geröstet",turn:"Spieß drehen",hint:"Ziehe, um den Spieß zu bewegen.",shake:"Zum Löschen hin und her schütteln!",extinguished:"Flamme aus!",split:"Schauen wir hinein."},es:{title:"¿Puedes dorar una nube por todos lados?",ranks:["Leyenda de las nubes tostadas","Maestro del dorado","Aprendiz de fogata"],finish:"Ya está tostada",turn:"Girar",hint:"Arrastra para mover el pincho.",shake:"¡Sacude de lado a lado para apagarla!",extinguished:"¡Se apagó!",split:"Veamos el interior."},tr:{title:"Marshmallow’un her yanı kızaracak mı?",ranks:["Efsane Marshmallow Ustası","Altın Kızartma Ustası","Kamp Ateşi Çırağı"],finish:"Kızartmayı bitir",turn:"Şişi çevir",hint:"Şişi sürükleyerek hareket ettir.",shake:"Söndürmek için sağa sola salla!",extinguished:"Alev söndü!",split:"İçine bakalım."},"zh-CN":{title:"棉花糖能烤得四面金黄吗？",ranks:["传奇棉花糖烤手","金黄烤制师","篝火学徒"],finish:"烤好了",turn:"转动竹签",hint:"拖动竹签调整位置",shake:"左右快速晃动，把火甩灭！",extinguished:"火灭了！",split:"掰开看看里面"},ko:{title:"마시멜로를 골고루 노릇하게 구울 수 있을까?",ranks:["전설의 마시멜로 장인","노릇노릇 굽기 달인","모닥불 수습생"],finish:"다 구웠어요",turn:"꼬치 돌리기",hint:"드래그해서 꼬치를 옮겨요.",shake:"좌우로 재빨리 흔들어 불을 꺼요!",extinguished:"불이 꺼졌어요!",split:"반으로 갈라 속을 봐요."},"pt-BR":{title:"Dá para dourar todo o marshmallow?",ranks:["Lenda do Marshmallow","Mestre do Dourado","Aprendiz de Fogueira"],finish:"Está pronto",turn:"Girar espeto",hint:"Arraste para mover o espeto.",shake:"Sacuda de um lado para o outro!",extinguished:"Apagou!",split:"Vamos ver por dentro."},ru:{title:"Сможешь подрумянить маршмеллоу со всех сторон?",ranks:["Легендарный мастер маршмеллоу","Мастер золотистой корочки","Ученик у костра"],finish:"Готово",turn:"Повернуть",hint:"Перетаскивайте шпажку пальцем.",shake:"Быстро качните шпажку из стороны в сторону!",extinguished:"Огонь погас!",split:"Посмотрим, что внутри."}},ev={ja:{title:"お好み焼き、でかくしすぎた。",ranks:["伝説の大返し職人","鉄板の名人","屋台の見習い"],hints:["おたまを外に滑らせて、生地を好きな形に","両側のヘラを片方ずつ、生地の下に差し込もう","軽く持ち上げて、奥にシュッと払う","着地は……？","ソースの刷毛で好きなところを塗ろう","指でマヨを描いて仕上げよう"],buttons:["ヘラを差す","持ち上げる","差し直す","マヨをかける","いただきます"],shapes:["丸ごと一枚","二つ折り","まっぷたつ"]},en:{title:"I Made It Too Big to Flip",ranks:["Legendary Griddle Flipper","Griddle Ace","Food Stall Rookie"],hints:["Sweep the ladle outward to shape your pancake.","Slide each spatula under the pancake, one at a time.","Lift gently, then flick toward the far edge.","Will it land?","Brush the pancake with brown sauce.","Draw your own mayonnaise pattern."],buttons:["Get the spatulas","Lift it","Adjust spatulas","Add mayo","Serve it"],shapes:["One piece","Folded over","Split in two"]},fr:{title:"Trop grande pour la retourner ?",ranks:["Légende de la spatule","As de la plaque","Apprenti du stand"],hints:["Étale la pâte vers les bords avec la louche.","Glisse les spatules sous la galette, une à une.","Soulève puis donne un coup vers le fond.","Va-t-elle bien retomber ?","Badigeonne la galette de sauce.","Dessine avec la mayonnaise."],buttons:["Prendre les spatules","Soulever","Replacer","Ajouter la mayo","Servir"],shapes:["D’un seul morceau","Pliée en deux","En deux morceaux"]},it:{title:"Troppo grande da girare?",ranks:["Leggenda della piastra","Asso della spatola","Apprendista al chiosco"],hints:["Stendi la pastella verso i bordi con il mestolo.","Infila le spatole sotto la frittella, una alla volta.","Solleva, poi dai un colpo verso il fondo.","Come atterrerà?","Spennella la salsa sulla frittella.","Disegna con la maionese."],buttons:["Prendi le spatole","Solleva","Ripiazza","Aggiungi maionese","Servi"],shapes:["Tutta intera","Piegata in due","In due pezzi"]},de:{title:"Zu groß zum Wenden?",ranks:["Legende am Teppan","Wendeprofi","Imbisslehrling"],hints:["Streiche den Teig mit der Kelle nach außen.","Schiebe beide Wender einzeln unter den Fladen.","Hebe ihn an und schnippe ihn nach hinten.","Wie landet er wohl?","Bestreiche den Fladen mit Sauce.","Male mit Mayonnaise."],buttons:["Wender nehmen","Anheben","Neu ansetzen","Mayo dazu","Servieren"],shapes:["Am Stück","Zusammengeklappt","Zweigeteilt"]},es:{title:"¿Demasiado grande para voltearla?",ranks:["Leyenda de la plancha","As de la espátula","Aprendiz del puesto"],hints:["Extiende la masa hacia fuera con el cucharón.","Mete las dos espátulas debajo, una a una.","Levanta y desliza rápido hacia el fondo.","¿Cómo caerá?","Pinta la tortita con salsa.","Dibuja con la mayonesa."],buttons:["Tomar espátulas","Levantar","Recolocar","Añadir mayonesa","Servir"],shapes:["De una pieza","Doblada","Partida en dos"]},tr:{title:"Çevirmek için fazla mı büyük?",ranks:["Efsane Izgara Ustası","Spatula Ustası","Tezgâh Çırağı"],hints:["Hamuru kepçeyle dışa doğru yay.","Spatulaları birer birer altına kaydır.","Hafifçe kaldırıp ileri doğru savur.","Nasıl düşecek?","Üzerine sos sür.","Mayonezle desen çiz."],buttons:["Spatulaları al","Kaldır","Yeniden yerleştir","Mayonez ekle","Servis et"],shapes:["Tek parça","Katlandı","İkiye ayrıldı"]},"zh-CN":{title:"大阪烧，摊得太大了。",ranks:["传说中的翻饼大师","铁板高手","小摊学徒"],hints:["用勺子向外推，摊出喜欢的形状","把两把铲子从两侧分别插进饼底","轻轻抬起，再向前快速一甩","能稳稳落下吗？","用刷子在饼上涂酱汁","用蛋黄酱画出喜欢的花纹"],buttons:["拿起铲子","抬起来","调整铲子","挤蛋黄酱","上菜"],shapes:["完整一张","对折了","裂成两半"]},ko:{title:"오코노미야키를 너무 크게 부쳤다",ranks:["전설의 뒤집기 장인","철판의 달인","포장마차 견습생"],hints:["국자로 반죽을 바깥쪽으로 펴 보세요.","뒤집개를 하나씩 양옆에서 밀어 넣으세요.","살짝 들어 올렸다가 앞으로 휙 밀어 보세요.","잘 착지할까요?","솔로 소스를 발라 보세요.","마요네즈로 그림을 그려 보세요."],buttons:["뒤집개 잡기","들어 올리기","다시 끼우기","마요네즈 뿌리기","완성"],shapes:["통째로 한 장","반으로 접힘","두 동강"]},"pt-BR":{title:"Grande demais para virar?",ranks:["Lenda da Chapa","Mestre da Espátula","Aprendiz da Barraca"],hints:["Espalhe a massa para fora com a concha.","Encaixe uma espátula de cada lado, uma por vez.","Levante e dê um toque rápido para a frente.","Como vai cair?","Pincele o molho na panqueca.","Desenhe com maionese."],buttons:["Pegar espátulas","Levantar","Reposicionar","Colocar maionese","Servir"],shapes:["Inteira","Dobrada","Em dois pedaços"]},ru:{title:"Слишком большой, чтобы перевернуть?",ranks:["Легенда гриля","Мастер лопатки","Ученик повара"],hints:["Распредели тесто половником от центра к краям.","Подведи лопатки под блин по очереди.","Приподними и резко толкни к дальнему краю.","Как он приземлится?","Смажь блин соусом.","Нарисуй узор майонезом."],buttons:["Взять лопатки","Приподнять","Поправить","Добавить майонез","Подать"],shapes:["Целый","Сложился пополам","В двух частях"]}},qv={ja:["割れた！ ヘラでそれぞれのかけらを寄せよう","ソースを塗る"],en:["It split! Slide the pieces together with the spatula.","Brush on sauce"],fr:["Elle s’est cassée ! Rapproche les morceaux à la spatule.","Passer la sauce"],it:["Si è rotta! Riavvicina i pezzi con la spatola.","Spennella la salsa"],de:["Zerbrochen! Schiebe die Stücke mit dem Wender zusammen.","Sauce auftragen"],es:["¡Se partió! Acerca las piezas con la espátula.","Poner salsa"],tr:["Bölündü! Parçaları spatulayla birbirine yaklaştır.","Sos sür"],"zh-CN":["裂开了！用铲子把两块饼推到一起","刷酱汁"],ko:["갈라졌어요! 뒤집개로 조각을 모아 보세요.","소스 바르기"],"pt-BR":["Partiu! Junte os pedaços com a espátula.","Pincelar o molho"],ru:["Разломился! Сдвинь кусочки лопаткой.","Смазать соусом"]},tv={ja:{title:"テーブルクロス、抜けるよね？",ranks:["伝説のクロス引き師","食卓の手品師","見習いウェイター"],arrange:"棚から食器を並べよう。お皿の上にも重ねられるよ",arm:"布を引く",pull:"手前の布をつかんで、サッと引いて離そう",watch:"グラスが止まるまで……",saved:"残った食器"},en:{title:"Can You Pull the Tablecloth?",ranks:["Legendary Tablecloth Magician","Tableside Illusionist","Apprentice Waiter"],arrange:"Set the table from the shelf. Try stacking the dishes.",arm:"Pull the cloth",pull:"Grab the front hem, swipe out and release.",watch:"Wait for the last glass…",saved:"Still standing"},fr:{title:"Tu retires la nappe ?",ranks:["Légende du tour de nappe","Magicien de la table","Apprenti serveur"],arrange:"Prends la vaisselle sur l’étagère. Tu peux l’empiler.",arm:"Tirer la nappe",pull:"Saisis le bord, tire vers toi et lâche.",watch:"Le dernier verre oscille…",saved:"Encore debout"},it:{title:"Riesci a sfilare la tovaglia?",ranks:["Leggenda della tovaglia","Prestigiatore a tavola","Cameriere apprendista"],arrange:"Apparecchia dallo scaffale. Puoi impilare le stoviglie.",arm:"Sfila la tovaglia",pull:"Afferra il bordo, tira verso di te e lascia.",watch:"Occhio all’ultimo bicchiere…",saved:"Ancora in piedi"},de:{title:"Kriegst du die Tischdecke raus?",ranks:["Legende des Tischdeckentricks","Tischzauberer","Kellnerlehrling"],arrange:"Deck den Tisch vom Regal aus. Du kannst Geschirr stapeln.",arm:"Tuch ziehen",pull:"Greif den vorderen Saum, zieh und lass los.",watch:"Das letzte Glas wackelt noch…",saved:"Stehen geblieben"},es:{title:"¿Puedes sacar el mantel?",ranks:["Leyenda del mantel","Ilusionista de mesa","Aprendiz de camarero"],arrange:"Pon la mesa desde el estante. Puedes apilar la vajilla.",arm:"Tirar del mantel",pull:"Agarra el borde, tira hacia ti y suelta.",watch:"Esa última copa…",saved:"Siguen en pie"},tr:{title:"Masa örtüsünü çekebilir misin?",ranks:["Efsane Örtü Sihirbazı","Masa Sihirbazı","Çırak Garson"],arrange:"Raftan eşya alıp masayı kur. Tabakları üst üste koyabilirsin.",arm:"Örtüyü çek",pull:"Ön kenarı tut, kendine doğru çek ve bırak.",watch:"Son bardak hâlâ sallanıyor…",saved:"Ayakta kalan"},"zh-CN":{title:"能把桌布抽出来吗？",ranks:["传说中的抽桌布大师","餐桌魔术师","见习服务员"],arrange:"从架子上取餐具摆桌，也可以叠在盘子上。",arm:"抽桌布",pull:"抓住前面的布边，向外一抽再松手。",watch:"最后一个杯子还在晃……",saved:"站稳的餐具"},ko:{title:"식탁보, 뺄 수 있지?",ranks:["전설의 식탁보 마술사","식탁의 마술사","견습 웨이터"],arrange:"선반의 식기를 놓아 보세요. 접시 위에 쌓을 수도 있어요.",arm:"식탁보 당기기",pull:"앞쪽 끝을 잡고 몸 쪽으로 휙 당겨 놓으세요.",watch:"마지막 잔이 멈출 때까지…",saved:"남은 식기"},"pt-BR":{title:"Consegue puxar a toalha?",ranks:["Lenda do Truque da Toalha","Ilusionista da Mesa","Aprendiz de Garçom"],arrange:"Ponha a mesa com a louça da prateleira. Dá para empilhar.",arm:"Puxar a toalha",pull:"Segure a borda, puxe para você e solte.",watch:"O último copo ainda balança…",saved:"Ainda de pé"},ru:{title:"Сможешь выдернуть скатерть?",ranks:["Легенда трюка со скатертью","Застольный фокусник","Официант-ученик"],arrange:"Накрой стол посудой с полки. Её можно ставить друг на друга.",arm:"Потянуть скатерть",pull:"Схвати ближний край, потяни к себе и отпусти.",watch:"Последний бокал ещё качается…",saved:"Осталось стоять"}},Yv={ja:{awards:["うさぎをゲット！","くまをゲット！","アザラシをゲット！"],progress:["全3種類コンプリート！","残り1体","残り2体"],continueLabel:"続ける"},en:{awards:["Got the rabbit!","Got the bear!","Got the seal!"],progress:["Collected all 3 plushies!","1 plushie left","2 plushies left"],continueLabel:"Continue"},fr:{awards:["Le lapin est à toi !","L’ours est à toi !","Le phoque est à toi !"],progress:["Les 3 peluches sont à toi !","Encore 1 peluche","Encore 2 peluches"],continueLabel:"Continuer"},it:{awards:["Hai preso il coniglio!","Hai preso l’orso!","Hai preso la foca!"],progress:["Hai tutti e 3 i peluche!","Resta 1 peluche","Restano 2 peluche"],continueLabel:"Continua"},de:{awards:["Hase geangelt!","Bär geangelt!","Robbe geangelt!"],progress:["Alle 3 Kuscheltiere gesammelt!","Noch 1 Kuscheltier","Noch 2 Kuscheltiere"],continueLabel:"Weiter"},es:{awards:["¡Atrapaste al conejo!","¡Atrapaste al oso!","¡Atrapaste a la foca!"],progress:["¡Ya tienes los 3 peluches!","Queda 1 peluche","Quedan 2 peluches"],continueLabel:"Continuar"},tr:{awards:["Tavşanı kaptın!","Ayıyı kaptın!","Foku kaptın!"],progress:["Üç peluşu da topladın!","1 peluş kaldı","2 peluş kaldı"],continueLabel:"Devam et"},"zh-CN":{awards:["抓到兔子啦！","抓到小熊啦！","抓到海豹啦！"],progress:["3种玩偶集齐啦！","还剩1只","还剩2只"],continueLabel:"继续"},ko:{awards:["토끼를 뽑았어요!","곰을 뽑았어요!","물범을 뽑았어요!"],progress:["인형 3종을 모두 모았어요!","1개 남았어요","2개 남았어요"],continueLabel:"계속하기"},"pt-BR":{awards:["Pegou o coelho!","Pegou o urso!","Pegou a foca!"],progress:["Conseguiu os 3 bichinhos!","Falta 1 bichinho","Faltam 2 bichinhos"],continueLabel:"Continuar"},ru:{awards:["Зайчик твой!","Мишка твой!","Тюлень твой!"],progress:["Все 3 игрушки собраны!","Осталась 1 игрушка","Осталось 2 игрушки"],continueLabel:"Продолжить"}},nv={ja:{title:"そのぬいぐるみ、タグで取れる？",ranks:["伝説のタグ取り師","ぬいぐるみ救出職人","クレーン見習い"],aim:"ドラッグで爪を金色の輪に合わせ、離して下ろす",carry:"アームが落とし口へ戻っています",missed:"空振り！ 次はどの爪を通す？",slipped:"すべった！ 動いたぬいぐるみをもう一度",won:"景品ゲット！",hooked:"タグに爪が通った",gripped:"ボディをつかんだ",finish:"ここで終了",empty:"空振り"},en:{title:"Can You Hook the Plush Tag?",ranks:["Legendary Loop Catcher","Plush Wrangler","Claw Apprentice"],aim:"Drag a claw tip over a gold loop. Release to lower.",carry:"The claw is returning to the chute.",missed:"Missed! Which tip will you line up next?",slipped:"It slipped! Try its new position.",won:"Prize won!",hooked:"Hooked the tag",gripped:"Body grip",finish:"Finish here",empty:"Empty claw"},fr:{title:"Peux-tu attraper la boucle ?",ranks:["Légende du grappin","As des peluches","Apprenti du grappin"],aim:"Glisse une griffe sur un anneau doré, puis relâche.",carry:"La pince revient vers la trappe.",missed:"Raté ! Essaie avec une autre griffe.",slipped:"Elle a glissé ! Retente ta chance.",won:"Peluche gagnée !",hooked:"Boucle accrochée",gripped:"Corps saisi",finish:"Terminer ici",empty:"Pince vide"},it:{title:"Riesci ad agganciare il peluche?",ranks:["Leggenda del gancio","Asso dei peluche","Apprendista della gru"],aim:"Porta un artiglio su un anello dorato e rilascia.",carry:"La pinza sta tornando allo scivolo.",missed:"Mancato! Prova con un altro artiglio.",slipped:"È scivolato! Riprova nella nuova posizione.",won:"Premio vinto!",hooked:"Anello agganciato",gripped:"Presa sul corpo",finish:"Termina qui",empty:"Pinza vuota"},de:{title:"Angelst du das Plüschtier an der Schlaufe?",ranks:["Legende am Greifer","Plüschtier-Profi","Greiferlehrling"],aim:"Zieh eine Greiferspitze über eine goldene Schlaufe. Loslassen!",carry:"Der Greifer fährt zurück zum Ausgabeschacht.",missed:"Daneben! Versuch eine andere Spitze.",slipped:"Abgerutscht! Versuch es an der neuen Stelle.",won:"Preis gewonnen!",hooked:"Schlaufe erwischt",gripped:"Am Körper gepackt",finish:"Beenden",empty:"Leerer Greifer"},es:{title:"¿Puedes enganchar el peluche?",ranks:["Leyenda del gancho","As de los peluches","Aprendiz de grúa"],aim:"Arrastra una punta sobre un aro dorado y suelta.",carry:"La garra vuelve a la salida.",missed:"¡Fallaste! Prueba con otra punta.",slipped:"¡Se resbaló! Prueba donde ha caído.",won:"¡Premio conseguido!",hooked:"Aro enganchado",gripped:"Agarre del cuerpo",finish:"Terminar aquí",empty:"Garra vacía"},tr:{title:"Peluşu halkasından yakalar mısın?",ranks:["Efsane Halka Avcısı","Peluş Ustası","Pençe Çırağı"],aim:"Bir pençe ucunu altın halkanın üstüne sürükleyip bırak.",carry:"Pençe çıkışa dönüyor.",missed:"Iskaladın! Başka bir uçla dene.",slipped:"Kaydı! Yeni konumunda tekrar dene.",won:"Ödülü kazandın!",hooked:"Halka yakalandı",gripped:"Gövdeden tutuldu",finish:"Burada bitir",empty:"Boş pençe"},"zh-CN":{title:"能勾住玩偶的吊环吗？",ranks:["传说中的勾环大师","抓娃娃高手","抓娃娃学徒"],aim:"拖动爪尖对准金色吊环，松手下爪。",carry:"机械爪正在返回出口。",missed:"抓空了！换个爪尖试试？",slipped:"滑掉了！换个角度再来。",won:"抓到玩偶啦！",hooked:"勾住吊环",gripped:"抓住身体",finish:"结束挑战",empty:"抓空了"},ko:{title:"인형을 고리로 뽑을 수 있을까?",ranks:["전설의 고리 낚시꾼","인형뽑기 달인","집게 견습생"],aim:"집게 끝을 금색 고리에 맞추고 손을 떼세요.",carry:"집게가 배출구로 돌아가고 있어요.",missed:"빗나갔어! 다른 집게 끝을 노려볼까요?",slipped:"미끄러졌어! 옮겨 간 자리에서 다시 도전해요.",won:"인형 획득!",hooked:"고리를 걸었어요",gripped:"몸통을 잡았어요",finish:"여기서 마치기",empty:"빈 집게"},"pt-BR":{title:"Pega o bichinho pela alça?",ranks:["Lenda da Garra","Mestre dos Bichinhos","Aprendiz da Garra"],aim:"Arraste uma ponta até a argola dourada e solte.",carry:"A garra está voltando para a saída.",missed:"Errou! Tente outra ponta.",slipped:"Escapou! Tente na nova posição.",won:"Prêmio conquistado!",hooked:"Alça fisgada",gripped:"Pegou pelo corpo",finish:"Terminar aqui",empty:"Garra vazia"},ru:{title:"Подцепишь игрушку за петельку?",ranks:["Легенда ловли за петлю","Мастер мягких игрушек","Ученик крановщика"],aim:"Наведи зубец на золотую петлю и отпусти.",carry:"Клешня возвращается к лотку.",missed:"Мимо! Попробуй другим зубцом.",slipped:"Выскользнула! Попробуй ещё раз.",won:"Приз твой!",hooked:"Зацеп за петлю",gripped:"Захват за туловище",finish:"Закончить",empty:"Пустая клешня"}},rn=(i,e,t,n,r,a,s)=>({title:i,ranks:e,hint:t,shallow:n,deep:r,finish:a,longest:s}),iv={ja:rn("りんごの皮、どこまでつながる？",["伝説のりんご皮むき師","ひと巻きの達人","果物屋の見習い"],"横になぞってりんごを回す。指を上下すると刃の深さが変わるよ","刃が浮いてる。指を少し手前に","深く入った！　少し奥に戻そう","皮を並べる","最長"),en:rn("How Long Can You Peel an Apple?",["Legendary Apple Peeler","Ribbon Artist","Fruit Stand Rookie"],"Swipe sideways to turn the apple. Move up or down to set the blade depth.","The blade is skimming. Pull down a little.","Cutting deep! Ease the blade back up.","Lay out the peel","Longest"),fr:rn("Quelle longueur de pelure ?",["Légende de la pelure","Artiste du ruban","Apprenti fruitier"],"Glisse de côté pour tourner. Monte ou descends pour régler la lame.","La lame effleure la peau. Descends un peu.","Trop profond ! Remonte un peu.","Étaler la pelure","Record"),it:rn("Quanto è lunga la tua buccia?",["Leggenda delle mele","Artista del nastro","Apprendista fruttivendolo"],"Scorri di lato per girare. Muovi il dito in verticale per regolare la lama.","La lama sfiora la buccia. Scendi un po’.","Troppo a fondo! Risali un po’.","Stendi la buccia","Più lunga"),de:rn("Wie lang wird deine Apfelschale?",["Apfelschällegende","Schalenkünstler","Obststandlehrling"],"Wische seitlich zum Drehen. Hoch und runter ändert die Schnitttiefe.","Die Klinge streift die Schale. Zieh etwas nach unten.","Zu tief! Geh etwas nach oben.","Schale auslegen","Längste"),es:rn("¿Cuánto mide tu tira de manzana?",["Leyenda de la manzana","Artista de la espiral","Aprendiz de frutero"],"Desliza de lado para girar. Sube o baja el dedo para ajustar la cuchilla.","La hoja roza la piel. Baja un poco.","¡Muy profundo! Sube un poco.","Extender la piel","Más larga"),tr:rn("Elma kabuğun ne kadar uzun?",["Efsane Elma Soyucu","Şerit Ustası","Manav Çırağı"],"Elmayı çevirmek için yana kaydır. Bıçak derinliği için yukarı ya da aşağı kaydır.","Bıçak yüzeyde. Biraz aşağı çek.","Çok derin! Biraz yukarı çek.","Kabuğu ser","En uzun"),"zh-CN":rn("苹果皮能削多长？",["传说中的削皮大师","果皮艺术家","水果摊学徒"],"左右滑动转苹果，上下滑动调刀深。","刀刃擦过果皮，往下滑一点。","削深了！往上退一点。","摊开果皮","最长"),ko:rn("사과 껍질, 얼마나 길게 깎을까?",["전설의 사과 깎기 장인","껍질 리본 장인","과일 가게 견습생"],"옆으로 밀어 사과를 돌리고 위아래로 칼 깊이를 조절해요.","칼이 떠 있어요. 조금 아래로.","너무 깊어요! 조금 위로.","껍질 펼치기","최장"),"pt-BR":rn("Até onde vai a casca da maçã?",["Lenda da Maçã","Artista da Espiral","Aprendiz de Feira"],"Deslize de lado para girar. Suba ou desça o dedo para ajustar a lâmina.","A lâmina só roçou. Desça um pouco.","Fundo demais! Suba um pouco.","Estender a casca","Mais longa"),ru:rn("Какой длины получится кожура?",["Легенда яблочной кожуры","Мастер спирали","Ученик лавочника"],"Веди вбок, чтобы крутить яблоко. Вверх и вниз — глубина лезвия.","Лезвие скользит сверху. Потяни вниз.","Слишком глубоко! Подними лезвие.","Разложить кожуру","Длина")},an=(i,e,t,n,r,a,s)=>({title:i,ranks:e,hint:t,wet:n,broken:r,finish:a,caught:s}),rv={ja:an("金魚すくい、何匹いける？",["伝説の金魚すくい師","縁日の金魚名人","屋台の見習い"],"水を押してポイを沈め、金魚の下で指を離そう","紙がふやけてきた。そっと離そう","ポイが破れた！　お椀に何匹いるかな","お椀を見る","すくった金魚"),en:an("How Many Goldfish Can You Scoop?",["Legendary Goldfish Scooper","Festival Net Ace","Festival Stall Rookie"],"Press to dip the paper net. Slide under a fish and let go to lift.","The paper is soaking through. Lift gently.","The paper tore! Check your bowl.","See my bowl","Goldfish caught"),fr:an("Combien de poissons peux-tu attraper ?",["Légende du filet","As de la kermesse","Apprenti du stand"],"Appuie pour plonger le filet. Glisse sous un poisson et relâche.","Le papier se détrempe. Soulève doucement.","Le papier a craqué ! Regarde le bol.","Voir le bol","Poissons pris"),it:an("Quanti pesci rossi riesci a prendere?",["Leggenda del retino","Asso della sagra","Apprendista dello stand"],"Premi per immergere il retino. Scorri sotto un pesce e rilascia.","La carta è fradicia. Solleva piano.","La carta si è rotta! Guarda nella ciotola.","Guarda la ciotola","Pesci presi"),de:an("Wie viele Goldfische fängst du?",["Goldfischlegende","Jahrmarktsprofi","Standneuling"],"Drücke, um das Papiernetz einzutauchen. Unter einen Fisch schieben und loslassen.","Das Papier weicht durch. Hebe vorsichtig an.","Das Papier ist gerissen! Schau in die Schale.","Schale ansehen","Gefangene Fische"),es:an("¿Cuántos peces puedes pescar?",["Leyenda de los peces","As de la feria","Aprendiz de puesto"],"Presiona para hundir la red. Deslízala bajo un pez y suelta.","El papel se está empapando. Levanta con cuidado.","¡Se rompió el papel! Mira el cuenco.","Ver mi cuenco","Peces atrapados"),tr:an("Kaç Japon balığı yakalarsın?",["Efsane Balık Ustası","Panayır Ustası","Tezgâh Çırağı"],"Ağı batırmak için bas. Balığın altına kaydır ve kaldırmak için bırak.","Kâğıt su çekiyor. Yavaşça kaldır.","Kâğıt yırtıldı! Kâseye bak.","Kâseye bak","Yakalanan balık"),"zh-CN":an("捞金鱼，能捞几条？",["传说中的捞鱼大师","庙会捞鱼高手","摊位学徒"],"按住让纸网下沉，滑到鱼身下再松手。","纸网湿透了，轻轻提起来。","纸网破了！看看碗里有几条。","看鱼碗","捞到的金鱼"),ko:an("금붕어 몇 마리나 뜰 수 있을까?",["전설의 금붕어 장인","축제의 뜰채 달인","노점 견습생"],"눌러서 종이 뜰채를 담그고 물고기 밑에서 손을 떼세요.","종이가 젖었어요. 살짝 들어 올려요.","종이가 찢어졌어요! 그릇을 보세요.","그릇 보기","잡은 금붕어"),"pt-BR":an("Quantos peixinhos você consegue pegar?",["Lenda dos Peixinhos","Ás da Festa","Aprendiz da Barraca"],"Pressione para mergulhar a rede. Deslize sob um peixe e solte.","O papel está encharcando. Levante devagar.","O papel rasgou! Confira a tigela.","Ver minha tigela","Peixes pegos"),ru:an("Сколько золотых рыбок поймаешь?",["Легенда золотых рыбок","Мастер сачка","Новичок ярмарки"],"Нажми, чтобы опустить сачок. Подведи под рыбку и отпусти.","Бумага размокает. Поднимай осторожно.","Бумага порвалась! Загляни в миску.","Посмотреть улов","Поймано рыбок")};function sn(i,e,t,n,r){return{title:i,ranks:e,hints:t,buttons:n,finishes:r}}const av={ja:sn("いちごに、チョコを落としてく。",["伝説のいちご職人","いちごのショコラティエ","見習いショコラティエ"],["いちごをチョコにくぐらせて、くるっとひと回し","手前の色を選んで、いちごに線やナッツをのせよう"],["お皿にのせる","できあがり"],["白チョコ","ルビーチョコ","ピスタチオ"]),en:sn("A Strawberry in a Chocolate Bath",["Legendary Berry Dipper","Berry Chocolatier","Apprentice Dipper"],["Dip the berry in the bowl and swirl it through the chocolate.","Pick a topping along the front, then draw on the berry."],["Plate it","Serve"],["White chocolate","Ruby chocolate","Pistachio"]),fr:sn("Une fraise au chocolat",["Légende de la fraise","Chocolatier des fraises","Apprenti chocolatier"],["Trempe la fraise et fais-la tourner dans le chocolat.","Choisis un nappage devant toi et décore la fraise."],["Dresser","Servir"],["Chocolat blanc","Chocolat rubis","Pistache"]),it:sn("Una fragola nel cioccolato",["Leggenda delle fragole","Cioccolatiere delle fragole","Apprendista cioccolatiere"],["Immergi la fragola e falla girare nel cioccolato.","Scegli un ingrediente in basso e decora la fragola."],["Impiatta","Servi"],["Cioccolato bianco","Cioccolato ruby","Pistacchio"]),de:sn("Erdbeere im Schokobad",["Legendäre Erdbeerkunst","Erdbeer-Chocolatier","Pralinenlehrling"],["Tauche die Erdbeere ein und ziehe Kreise in der Schokolade.","Wähle vorne eine Zutat und verziere die Erdbeere."],["Anrichten","Servieren"],["Weiße Schokolade","Rubinschokolade","Pistazie"]),es:sn("Una fresa bañada en chocolate",["Leyenda de las fresas","Chocolatero de fresas","Aprendiz de chocolatero"],["Sumerge la fresa y gírala dentro del chocolate.","Elige un adorno de la fila inferior y decora la fresa."],["Emplatar","Servir"],["Chocolate blanco","Chocolate rubí","Pistacho"]),tr:sn("Çikolataya Batırılmış Çilek",["Efsane Çilek Ustası","Çilek Çikolatacısı","Çikolatacı Çırağı"],["Çileği kaseye batırıp çikolatada döndür.","Önden bir süs seçip çileğin üzerine çiz."],["Tabağa al","Servis et"],["Beyaz çikolata","Yakut çikolata","Antep fıstığı"]),"zh-CN":sn("给草莓淋上巧克力",["传奇草莓巧匠","草莓巧克力师","巧克力学徒"],["把草莓浸进巧克力里，轻轻打个圈。","选下方的配料，在草莓上画出花纹。"],["装盘","完成"],["白巧克力","红宝石巧克力","开心果"]),ko:sn("딸기에 초콜릿을 입혀요",["전설의 딸기 장인","딸기 쇼콜라티에","견습 쇼콜라티에"],["딸기를 초콜릿에 담그고 빙글 돌려 보세요.","아래에서 토핑을 골라 딸기를 꾸며 보세요."],["접시에 담기","완성"],["화이트초콜릿","루비초콜릿","피스타치오"]),"pt-BR":sn("Um morango no banho de chocolate",["Lenda dos morangos","Chocolatier de morangos","Aprendiz de chocolatier"],["Mergulhe o morango e gire no chocolate.","Escolha uma cobertura na frente e decore o morango."],["Empratar","Servir"],["Chocolate branco","Chocolate rubi","Pistache"]),ru:sn("Клубника в шоколадной ванне",["Легендарный мастер клубники","Клубничный шоколатье","Ученик шоколатье"],["Окуни ягоду и покружи её в шоколаде.","Выбери посыпку в нижнем ряду и укрась ягоду."],["На тарелку","Подать"],["Белый шоколад","Рубиновый шоколад","Фисташки"])},Kv={ja:"お皿のふちを横になぞると、いちごの裏にも描けるよ",en:"Drag across the plate rim to roll the berry and decorate the other side.",fr:"Fais glisser le bord de l’assiette pour rouler la fraise et décorer l’autre côté.",it:"Trascina il bordo del piatto per girare la fragola e decorare l’altro lato.",de:"Streiche über den Tellerrand, um die Erdbeere zu rollen und die Rückseite zu verzieren.",es:"Desliza el dedo por el borde del plato para girar la fresa y decorar el otro lado.",tr:"Çileği döndürüp öbür tarafını süslemek için tabağın kenarını yana kaydır.","zh-CN":"横向拖动盘边，翻动草莓就能装饰背面。",ko:"접시 가장자리를 옆으로 밀면 딸기를 굴려 뒷면도 꾸밀 수 있어요.","pt-BR":"Arraste a borda do prato para rolar o morango e decorar o outro lado.",ru:"Проведи по краю тарелки, чтобы повернуть ягоду и украсить другую сторону."};function on(i,e,t,n,r){return{title:i,ranks:e,hints:t,buttons:n,shapes:r}}const sv={ja:on("砂のプリン、きれいに抜ける？",["伝説の砂プリン職人","浜辺の造形師","砂遊び見習い"],["左右の砂をすくって、バケツに落とそう","スコップの背で砂をまんべんなくポンポン","バケツをつかんで、画面の上へそっと引いて","手前の貝や旗を選んで、好きなところに飾ろう"],["砂をならす","ひっくり返す","飾る","できあがり"],["きれいに抜けた","波打つお城","ころんと砂山"]),en:on("Can You Unmold the Sandcastle?",["Legendary Sand Sculptor","Shoreline Architect","Beach Apprentice"],["Scoop sand from either side and drop it into the pail.","Pat the sand all around with the back of the shovel.","Grab the bucket and slide slowly up the screen.","Choose a shell or flag in front and plant it on the beach."],["Pack the sand","Turn it over","Decorate","Finish"],["Clean mold","Wavy castle","Tumbled dune"]),fr:on("Le château va-t-il tenir ?",["Légende du sable","Architecte de plage","Apprenti des dunes"],["Prends du sable de chaque côté et verse-le dans le seau.","Tasse partout avec le dos de la pelle.","Attrape le seau et glisse doucement vers le haut.","Choisis devant toi un coquillage ou un drapeau à planter."],["Tasser","Retourner","Décorer","Terminer"],["Moulage net","Château ondulé","Petite dune"]),it:on("Il castello resterà in piedi?",["Leggenda della sabbia","Architetto di spiaggia","Apprendista delle dune"],["Raccogli la sabbia ai lati e versala nel secchiello.","Compatta tutta la sabbia col dorso della pala.","Afferra il secchio e fallo scorrere lentamente verso l’alto.","Scegli davanti una conchiglia o una bandiera e posizionala."],["Compatta","Capovolgi","Decora","Fine"],["Stampo perfetto","Castello ondulato","Duna crollata"]),de:on("Hält die Sandburg?",["Sandburgenlegende","Strandbaumeister","Sandburgenlehrling"],["Schaufle Sand von den Seiten in den Eimer.","Klopfe den Sand rundherum mit dem Schaufelrücken fest.","Ziehe den Eimer langsam zum oberen Bildschirmrand.","Wähle vorne eine Muschel oder Fahne und platziere sie."],["Sand festklopfen","Umdrehen","Verzieren","Fertig"],["Saubere Form","Wellige Burg","Kleine Düne"]),es:on("¿Aguantará el castillo de arena?",["Leyenda de la arena","Arquitecto de playa","Aprendiz de las dunas"],["Recoge arena de los lados y échala en el cubo.","Compacta toda la arena con el dorso de la pala.","Agarra el cubo y deslízalo despacio hacia arriba.","Elige una concha o bandera delante y colócala."],["Compactar","Voltear","Decorar","Terminar"],["Molde limpio","Castillo ondulado","Duna desmoronada"]),tr:on("Kum Kalesi Ayakta Kalacak mı?",["Efsane Kum Heykeltıraşı","Kumsal Mimarı","Kum Çırağı"],["İki yandan kum alıp kovaya bırak.","Küreğin arkasıyla her tarafı bastır.","Kovayı tut ve ekranda yavaşça yukarı çek.","Önden bir kabuk veya bayrak seçip kuma yerleştir."],["Kumu sıkıştır","Ters çevir","Süsle","Bitir"],["Düzgün kalıp","Dalgalı kale","Küçük kumul"]),"zh-CN":on("沙堡能完整脱模吗？",["传奇沙雕大师","海滩建筑师","沙雕学徒"],["从两边铲起沙子，放进桶里。","用铲背把每一处都拍实。","抓住桶，慢慢向屏幕上方提。","选前面的贝壳或小旗，放到喜欢的位置。"],["拍实沙子","翻转","装饰","完成"],["完整脱模","波浪沙堡","小小沙丘"]),ko:on("모래성, 예쁘게 나올까?",["전설의 모래 조각가","해변의 건축가","모래성 견습생"],["양쪽에서 모래를 떠서 양동이에 넣으세요.","삽 뒷면으로 모래를 골고루 두드리세요.","양동이를 잡고 화면 위쪽으로 천천히 끌어 주세요.","앞쪽의 조개나 깃발을 골라 원하는 자리에 놓으세요."],["모래 다지기","뒤집기","꾸미기","완성"],["깔끔한 모래성","물결 모래성","작은 모래 언덕"]),"pt-BR":on("O castelo de areia vai ficar em pé?",["Lenda da escultura em areia","Arquiteto da praia","Aprendiz das dunas"],["Pegue areia dos lados e despeje no balde.","Bata por toda parte com as costas da pá.","Segure o balde e arraste devagar para cima.","Escolha uma concha ou bandeira na frente e enfeite."],["Compactar","Virar","Decorar","Concluir"],["Molde perfeito","Castelo ondulado","Duna caída"]),ru:on("Получится ли вынуть замок?",["Легенда песчаных замков","Пляжный архитектор","Ученик скульптора"],["Зачерпни песок по бокам и высыпь в ведро.","Утрамбуй весь песок тыльной стороной лопатки.","Возьми ведро и медленно потяни вверх по экрану.","Выбери внизу ракушку или флаг и укрась замок."],["Утрамбовать","Перевернуть","Украсить","Готово"],["Чёткая форма","Волнистый замок","Песчаная горка"])};function ln(i,e,t,n,r,a,s,o,l,c){return{title:i,ranks:e,pull:t,catch:n,turn:r,spike:a,big:s,small:o,base:l,missed:c}}const eh={ja:ln("けん玉",["伝説のけん玉師","受け技の名手","けん玉見習い"],"押したまま振り上げる","指を滑らせて、皿かけん先で受ける","回す","けん先に刺さった！","大皿に乗った！","小皿に乗った！","中皿に乗った！","玉が落ちた"),en:ln("Kendama",["Kendama Legend","Kendama Ace","Kendama Rookie"],"Hold and flick up","Keep dragging to catch on a cup or spike","Turn","On the spike!","Big cup!","Small cup!","Base cup!","Dropped it"),fr:ln("Kendama",["Légende du kendama","As du kendama","Novice du kendama"],"Maintiens et donne un coup vers le haut","Continue à glisser pour rattraper la boule","Tourner","Sur la pointe !","Grande coupe !","Petite coupe !","Coupe du bas !","Boule tombée"),it:ln("Kendama",["Leggenda del kendama","Asso del kendama","Principiante del kendama"],"Tieni premuto e scatta verso l’alto","Continua a trascinare per prendere la sfera","Ruota","Sulla punta!","Coppa grande!","Coppa piccola!","Coppa di base!","Sfera caduta"),de:ln("Kendama",["Kendama-Legende","Kendama-Ass","Kendama-Neuling"],"Halten und nach oben schnellen","Ziehe weiter, um den Ball zu fangen","Drehen","Auf der Spitze!","Große Schale!","Kleine Schale!","Bodenschale!","Ball gefallen"),es:ln("Kendama",["Leyenda del kendama","As del kendama","Aprendiz de kendama"],"Mantén pulsado y desliza rápido hacia arriba","Sigue arrastrando para atrapar la bola","Girar","¡En la punta!","¡Copa grande!","¡Copa pequeña!","¡Copa inferior!","Se cayó la bola"),tr:ln("Kendama",["Efsane Kendama Ustası","Kendama Ustası","Kendama Çırağı"],"Basılı tut ve hızla yukarı kaydır","Topu yakalamak için sürüklemeye devam et","Döndür","Sivri uca oturdu!","Büyük kupa!","Küçük kupa!","Alt kupa!","Top düştü"),"zh-CN":ln("剑玉",["传奇剑玉师","剑玉高手","剑玉新手"],"按住并快速向上滑动","继续滑动，用皿或剑尖接球","旋转","刺中了剑尖！","接入大皿！","接入小皿！","接入中皿！","球掉了"),ko:ln("켄다마",["전설의 켄다마 장인","켄다마 달인","켄다마 초보"],"누른 채 위로 빠르게 밀기","계속 밀어서 접시나 검끝으로 받기","회전","검끝에 꽂혔다!","큰 접시!","작은 접시!","바닥 접시!","공을 놓쳤다"),"pt-BR":ln("Kendama",["Lenda do kendama","Craque do kendama","Aprendiz do kendama"],"Segure e deslize rápido para cima","Continue arrastando para pegar a bola","Girar","Na ponta!","Copo grande!","Copo pequeno!","Copo da base!","A bola caiu"),ru:ln("Кендама",["Легенда кендамы","Ас кендамы","Новичок кендамы"],"Держи и резко веди вверх","Продолжай вести, чтобы поймать шар","Вращать","На шипе!","Большая чаша!","Малая чаша!","Нижняя чаша!","Шар упал")},th={ja:{title:"ドミノ、最後まで倒れる？",ranks:["伝説のドミノ設計師","連鎖の名人","ドミノ見習い"],draw:"赤いドミノからドラッグ。障害物をよけてベルまで",push:"最初の1枚を倒す",watch:"最後のベルまで届くかな……",fallen:"倒れたドミノ"},en:{title:"Will Every Domino Fall?",ranks:["Legendary Domino Architect","Chain Reaction Ace","Domino Apprentice"],draw:"Drag from red and go around the walls to the bell",push:"Tip the first tile",watch:"Will it reach the bell?",fallen:"Dominoes toppled"},fr:{title:"Tous les dominos tomberont-ils ?",ranks:["Architecte légendaire des dominos","As des cascades","Apprenti des dominos"],draw:"Pars du domino rouge et contourne les murs jusqu’à la cloche",push:"Pousser le premier domino",watch:"La cloche va-t-elle sonner ?",fallen:"Dominos tombés"},it:{title:"Cadrà anche l’ultimo domino?",ranks:["Architetto leggendario del domino","Asso delle reazioni a catena","Apprendista del domino"],draw:"Trascina dal domino rosso e aggira i muri fino alla campanella",push:"Spingi la prima tessera",watch:"Suonerà la campanella?",fallen:"Tessere cadute"},de:{title:"Fällt auch der letzte Domino?",ranks:["Legendärer Domino-Baumeister","Kettenreaktionsprofi","Domino-Lehrling"],draw:"Zieh vom roten Stein aus um die Wände bis zur Glocke",push:"Ersten Stein anstoßen",watch:"Klingelt die Glocke?",fallen:"Gefallene Steine"},es:{title:"¿Caerá hasta la última ficha?",ranks:["Leyenda del dominó","As de las reacciones en cadena","Aprendiz de dominó"],draw:"Arrastra desde la ficha roja y esquiva los muros hasta la campana",push:"Empujar la primera ficha",watch:"¿Sonará la campana?",fallen:"Fichas caídas"},tr:{title:"Son Domino da Devrilir mi?",ranks:["Efsane Domino Mimarı","Zincirleme Tepki Ustası","Domino Çırağı"],draw:"Kırmızı taştan sürükle, engelleri aşarak zile ulaş",push:"İlk taşı devir",watch:"Zile ulaşacak mı?",fallen:"Devrilen taşlar"},"zh-CN":{title:"多米诺，能倒到最后吗？",ranks:["传奇多米诺设计师","连锁高手","多米诺学徒"],draw:"从红色骨牌开始拖动，绕过挡板排到铃铛",push:"推倒第一张",watch:"能碰响铃铛吗？",fallen:"倒下的骨牌"},ko:{title:"도미노, 끝까지 쓰러질까?",ranks:["전설의 도미노 설계자","연쇄 반응의 달인","도미노 견습생"],draw:"빨간 도미노에서 시작해 벽을 피해 종까지 이어 보세요",push:"첫 도미노 밀기",watch:"마지막 종이 울릴까요?",fallen:"쓰러진 도미노"},"pt-BR":{title:"Até a última peça vai cair?",ranks:["Lenda do dominó","Mestre das reações em cadeia","Aprendiz de dominó"],draw:"Arraste da peça vermelha e contorne as paredes até o sino",push:"Derrubar a primeira peça",watch:"Será que o sino vai tocar?",fallen:"Peças derrubadas"},ru:{title:"Упадёт ли последнее домино?",ranks:["Легендарный архитектор домино","Мастер цепной реакции","Ученик домино"],draw:"Веди от красной костяшки в обход стенок до колокольчика",push:"Толкнуть первую",watch:"Зазвенит ли колокольчик?",fallen:"Упало костяшек"}},ov={ja:["段差ドミノ","赤からドラッグ。坂をつないで金の印とベルへ","金の印"],en:["Downhill Dominoes","Drag from red down the ramps. Hit the gold marks and the bell","Gold marks"],fr:["Dominos en descente","Pars du domino rouge. Suis les rampes vers les marques dorées et la cloche","Marques dorées"],it:["Domino in discesa","Parti dal domino rosso e segui le rampe verso i dischi dorati e la campanella","Dischi dorati"],de:["Domino bergab","Zieh vom roten Stein aus über die Rampen zu den Goldmarken und zur Glocke","Goldmarken"],es:["Dominó cuesta abajo","Arrastra desde la ficha roja por las rampas hasta las marcas doradas y la campana","Marcas doradas"],tr:["Yokuş aşağı domino","Kırmızı taştan başlayıp rampalardan altın işaretlere ve zile uzan","Altın işaretler"],"zh-CN":["下坡骨牌","从红色骨牌开始，沿斜坡连接金色圆标和铃铛","金色圆标"],ko:["계단 도미노","빨간 도미노에서 시작해 경사로를 따라 금색 표식과 종까지 이어 보세요","금색 표식"],"pt-BR":["Dominó ladeira abaixo","Arraste da peça vermelha pelas rampas até as marcas douradas e o sino","Marcas douradas"],ru:["Домино с горки","Веди от красной костяшки по спускам к золотым меткам и колокольчику","Золотые метки"]},lv=Object.fromEntries(Object.entries(ov).map(([i,[e,t,n]])=>[i,{...th[i],title:e,draw:t,medals:n}])),nh=["tako-turn","cookie-cut","popcorn-catch","paper-glider","shaved-ice","eraser-sumo","sparkler-drop"],Oc={ja:["たこ焼き、まん丸に返せる？","クッキー、何枚抜ける？","ポップコーン、全部キャッチできる？","紙飛行機、輪をくぐれる？","かき氷、どこまで盛れる？","消しゴム相撲","線香花火、火玉を落とさずに"],en:["Takoyaki Turn","Cookie Cutter","Catch Every Popcorn?","Paper Plane Through the Hoops?","How High Can You Pile Shaved Ice?","Eraser Sumo","Keep the Sparkler Glowing"],fr:["Retourne les takoyaki","Emporte-pièces","Attrape tout le popcorn","Avion en papier","Glace pilée","Sumo des gommes","Fleur de feu"],it:["Gira i takoyaki","Formine per biscotti","Prendi tutti i popcorn","Aereo di carta","Montagna di ghiaccio","Sumo delle gomme","Scintilla estiva"],de:["Takoyaki wenden","Plätzchen ausstechen","Fang das Popcorn","Papierflieger durch die Ringe","Berg aus Schabeis","Radiergummi-Sumo","Eine Sommerwunderkerze"],es:["Voltea los takoyaki","Corta las galletas","Atrapa las palomitas","Avión de papel","Montaña de hielo raspado","Sumo de gomas","Enciende el verano"],tr:["Takoyakiyi çevir","Kurabiye kalıbı","Patlamış mısırı yakala","Kâğıt uçak","Buz dağı","Silgi sumosu","Yaz kıvılcımı"],"zh-CN":["章鱼烧翻面","饼干模具","接住爆米花","纸飞机穿圆环","刨冰能堆多高？","橡皮相扑","线香花火"],ko:["타코야키 뒤집기","쿠키 모양 찍기","팝콘을 받아라","종이비행기 고리 통과","빙수 쌓기","지우개 스모","여름의 선향불꽃"],"pt-BR":["Vire os takoyakis","Corte os biscoitos","Pegue a pipoca","Avião de papel","Montanha de gelo raspado","Sumô de borrachas","Faísca de verão"],ru:["Переверни такояки","Формочки для печенья","Поймай попкорн","Бумажный самолётик","Гора ледяной стружки","Сумо ластиков","Летняя искра"]},cv={ja:[["伝説のたこ焼き職人","屋台の名人","たこ焼き見習い"],["伝説の型抜き職人","生地のやりくり上手","クッキー見習い"],["伝説のポップコーン受け師","ボウルの名人","ポップコーン見習い"],["伝説の紙飛行士","輪くぐりの名人","紙飛行機見習い"],["伝説のかき氷職人","山盛りの名人","かき氷見習い"],["消しゴム相撲の横綱","机上の勝負師","消しゴム新弟子"],["伝説の花火守り","火玉の名手","花火見習い"]],en:[["Takoyaki Legend","Street Stall Ace","Takoyaki Rookie"],["Cookie Cutter Legend","Dough Packing Pro","Baking Rookie"],["Popcorn Legend","Bowl Catch Ace","Popcorn Rookie"],["Paper Flight Legend","Hoop Flying Ace","Glider Rookie"],["Shaved Ice Legend","Mountain Maker","Shaved Ice Rookie"],["Eraser Sumo Champion","Desk Duelist","Eraser Rookie"],["Sparkler Legend","Keeper of the Ember","Sparkler Rookie"]]},uv={fr:["Légende","Virtuose","En apprentissage"],it:["Leggenda","Asso","Apprendista"],de:["Legende","Ass","Neuling"],es:["Leyenda","As","Aprendiz"],tr:["Efsane","Usta","Çaylak"],"zh-CN":["传奇","高手","新手"],ko:["전설","달인","초보"],"pt-BR":["Lenda","Craque","Aprendiz"],ru:["Легенда","Мастер","Новичок"]};function hi(i){const e=nh.indexOf(i);function t(n){const r=n==="ja"||n==="en"?cv[n][e]:uv[n];return{title:Oc[n][e],ranks:r}}return Object.fromEntries(Object.keys(Oc).map(n=>[n,t(n)]))}const ih=["snowball-run","cake-thirds","chimney-toss"],kc={ja:[["雪玉、どこまで大きくなる？","伝説の雪だるまさらい","雪山の転がし屋","雪玉見習い"],["ケーキ、ぴったり3等分？","伝説の三等分職人","おやつの分配係","大きいのは僕の分"],["煙突にプレゼント、入る？","伝説の配達サンタ","屋根の上の名投手","サンタ見習い"]],en:[["How Big Can You Roll It?","Snowball Legend","Snow Roller","First Snow"],["Three Equal Slices?","Master of Thirds","Cake Carver","Big Slice for Me"],["Down the Chimney!","Legendary Santa","Rooftop Ace","Santa in Training"]],ko:[["눈덩이, 어디까지 커질까?","전설의 눈사람 수집가","눈 굴리기 고수","첫눈 새내기"],["케이크, 딱 3등분 가능?","전설의 3등분 장인","케이크 나누기 고수","큰 조각은 내 거"],["굴뚝에 선물 넣기","전설의 산타","지붕 위의 명사수","산타 수습생"]],fr:[["Boule de neige géante","Légende des neiges","As de la glisse","Premiers flocons"],["Trois parts égales ?","Maître des tiers","As du gâteau","La grosse part pour moi"],["Cadeaux dans la cheminée","Père Noël légendaire","As des toits","Apprenti du Père Noël"]],it:[["Palla di neve gigante","Leggenda della neve","Asso della neve","Prima neve"],["Tre fette uguali?","Maestro dei terzi","Asso della torta","La più grande è mia"],["Regali nel camino","Babbo Natale leggendario","Asso dei tetti","Babbo Natale alle prime armi"]],de:[["Riesenschneeball","Schneelegende","Schneeprofi","Erster Schnee"],["Drei gleiche Stücke?","Drittelmeister","Tortenprofi","Das größte für mich"],["Ab in den Kamin","Weihnachtslegende","Dachprofi","Weihnachtslehrling"]],es:[["Bola de nieve gigante","Leyenda de la nieve","As de la nieve","Primera nevada"],["¿Tres porciones iguales?","Leyenda de los tercios","As del pastel","La grande para mí"],["Regalos por la chimenea","Papá Noel legendario","As de los tejados","Aprendiz de Papá Noel"]],tr:[["Dev kartopu","Kar efsanesi","Kar ustası","İlk kar"],["Üç eşit dilim mi?","Dilim efsanesi","Pasta ustası","Büyüğü benim"],["Bacaya hediye at","Efsane Noel Baba","Çatı ustası","Acemi Noel Baba"]],"zh-CN":[["雪球能滚多大？","传说中的雪人收藏家","滚球高手","雪球新手"],["蛋糕能平分三份吗？","传说中的三等分大师","切蛋糕高手","大块归我"],["把礼物投进烟囱","传说中的圣诞老人","屋顶神投手","实习圣诞老人"]],"pt-BR":[["Bola de neve gigante","Lenda da neve","Craque da neve","Primeira neve"],["Três fatias iguais?","Mestre das fatias","Craque do bolo","A maior é minha"],["Presentes na chaminé","Papai Noel lendário","Craque dos telhados","Papai Noel aprendiz"]],ru:[["Огромный снежный ком","Снежная легенда","Мастер снега","Первый снег"],["Три равных куска?","Мастер равных долей","Знаток тортов","Большой кусок мне"],["Подарок в дымоход","Легендарный Санта","Снайпер крыш","Санта-стажёр"]]};function Ts(i){const e=ih.indexOf(i),t={};for(const n of Object.keys(kc)){const[r,...a]=kc[n][e];t[n]={title:r,ranks:a}}return t}const Bc={ja:["前髪、ちょっとだけね","伝説の犬の美容師","街の人気トリマー","見習いトリマー","前髪をドラッグして切ろう","鼻で角度調整。飾りもドラッグ","撮影","前髪のすき間から","切りすぎちゃった","ななめバング","視界良好！"],en:["Just a Little Trim","Legendary Dog Stylist","Top Dog Groomer","Groomer in Training","Drag across the bangs to trim","Drag the nose to tilt, or add clips","Photo","Still hiding","A little too short","Side swept","I can see!"],ko:["앞머리만 살짝!","전설의 애견 미용사","인기 만점 미용사","초보 미용사","앞머리를 드래그해서 잘라 주세요","코를 끌어 각도를 바꾸거나 핀을 꽂아 봐요","사진 찍기","앞머리 사이로 빼꼼","너무 짧아졌어요","사선 앞머리","잘 보여요!"],fr:["Juste la frange","As du toilettage","Pro du toilettage","Apprenti toiletteur","Glisse pour couper la frange","Glisse la truffe pour incliner la tête","Photo","Yeux cachés","Trop court !","En biais","Je vois !"],it:["Solo la frangia","Toelettatore mitico","Maestro di stile","Apprendista","Trascina per tagliare la frangia","Trascina il naso per inclinare la testa","Foto","Occhi nascosti","Troppo corto","Di lato","Ci vedo!"],de:["Nur die Spitzen","Legende im Hundesalon","Hundefrisör-Profi","Azubi im Hundesalon","Zum Schneiden über den Pony ziehen","Zieh an der Nase, um den Kopf zu neigen","Foto","Augen versteckt","Zu kurz!","Schräger Pony","Ich sehe!"],es:["Solo las puntas","Leyenda del peinado","Estilista canino","Aprendiz","Desliza para cortar el flequillo","Arrastra la nariz para ladear la cabeza","Foto","Ojos ocultos","¡Muy corto!","De lado","¡Ya veo!"],tr:["Sadece perçem","Efsane kuaför","Usta kuaför","Çırak","Perçemi kesmek için sürükle","Başı eğmek için burnu sürükle","Fotoğraf","Gözler kapalı","Çok kısa","Yana taralı","Görüyorum!"],"zh-CN":["刘海只剪一点点","传说中的宠物美容师","人气美容师","实习美容师","在刘海上拖动剪发","拖动鼻子让小狗歪头","拍照","还是看不见","剪太短啦","斜刘海","看清啦！"],"pt-BR":["Só as pontinhas","Lenda da tosa","Mestre da tosa","Aprendiz","Arraste para cortar a franja","Arraste o focinho para inclinar a cabeça","Foto","Olhos cobertos","Curto demais","De lado","Já vejo!"],ru:["Только чёлку","Легенда груминга","Мастер груминга","Ученик","Проведи по чёлке, чтобы подстричь","Потяни за нос, чтобы наклонить голову","Фото","Глаза скрыты","Коротковато","Набок","Я вижу!"]};function hv(){const i={};for(const e of Object.keys(Bc)){const[t,n,r,a]=Bc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const zc={ja:["ケチャップ、出ないんだけど。","伝説のオムライス絵師","洋食屋の画伯","見習い絵師","ドラッグで描こう。野菜も動くよ","詰まったら、指を離す？","撮影","できあがり！","今、出るんかい","お皿もキャンバス","ケチャップたっぷり"],en:["Ketchup, Please Come Out!","Legendary Omelet Artist","Diner Artist","Sauce Rookie","Drag to draw or move the veggies","Stuck. Let go or squeeze?","Photo","Served!","Now it comes out!","Painted the plate, too","Extra ketchup"],ko:["케첩이 안 나오는데?","전설의 오므라이스 화가","경양식집 화가","초보 화가","드래그해서 그리고 채소도 옮겨 봐요","막혔다! 손을 뗄까?","사진 찍기","완성!","왜 지금 나와!","접시까지 캔버스","케첩 듬뿍"],fr:["Le ketchup est coincé !","Artiste de légende","Artiste du bistrot","Apprenti","Glisse pour dessiner ou déplacer les légumes","Ça coince. Lâcher ?","Photo","À table !","Tout d’un coup !","Même sur l’assiette","Extra ketchup"],it:["Il ketchup non esce!","Artista leggendario","Artista del bistrot","Apprendista","Trascina per disegnare o spostare le verdure","Si è bloccato. Lasci?","Foto","A tavola!","Tutto insieme!","Anche sul piatto","Tanto ketchup"],de:["Der Ketchup klemmt!","Legendärer Koch","Küchenkünstler","Lehrling","Zum Malen oder Verschieben ziehen","Verstopft. Loslassen?","Foto","Fertig!","Jetzt kommt alles!","Auch auf dem Teller","Extra Ketchup"],es:["¡No sale el kétchup!","Artista legendario","Artista del café","Aprendiz","Arrastra para dibujar o mover verduras","Se atascó. ¿Sueltas?","Foto","¡Listo!","¡Ahora sí sale!","Hasta en el plato","Mucho kétchup"],tr:["Ketçap akmıyor!","Efsane ressam","Mutfak sanatçısı","Çırak","Çizmek veya sebzeleri taşımak için sürükle","Tıkandı. Bıraksak mı?","Fotoğraf","Hazır!","Şimdi mi aktı!","Tabakta da sanat","Bol ketçap"],"zh-CN":["番茄酱挤不出来！","传说中的蛋包饭画师","餐厅画家","见习画师","拖动画画，也能移动蔬菜","堵住了！要松手吗？","拍照","完成！","偏偏这时喷出来","盘子也是画布","满满番茄酱"],"pt-BR":["O ketchup não sai!","Artista lendário","Artista do café","Aprendiz","Arraste para desenhar ou mover os legumes","Entupiu. Vai soltar?","Foto","Pronto!","Justo agora!","Até no prato","Muito ketchup"],ru:["Кетчуп не идёт!","Легенда кухни","Художник в кафе","Новичок","Рисуйте или двигайте овощи пальцем","Застряло. Отпустить?","Фото","Готово!","Вот и брызнуло!","Даже на тарелке","Много кетчупа"]};function dv(){const i={};for(const e of Object.keys(zc)){const[t,n,r,a]=zc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Zv={ja:"パンでぬぐえるよ。野菜もドラッグ",en:"Drag bread to wipe, veggies to decorate",ko:"빵으로 닦거나 채소를 옮겨 봐요",fr:"Essuie avec le pain",it:"Pulisci con il pane",es:"Limpia con el pan",de:"Mit dem Brot wischen",tr:"Ekmekle sil","zh-CN":"用面包擦一擦，也能移动蔬菜","pt-BR":"Limpe com o pão",ru:"Вытри хлебом"},Gc={ja:["ねこ鍋、何匹入る？","伝説のねこ鍋師","すきまの達人","ねこのお布団係","下の猫を鍋にドラッグして離そう","寝てる子もドラッグで動かせるよ","ここで撮る","鍋の中に @ 匹"],en:["How Many Cats Fit?","Cat Cuddling Legend","Master of Snug Fits","Cat Bed Maker","Drag the cat into the pot and let go","You can move sleeping cats too","Take photo","Cats in the pot · @"],ko:["냄비에 고양이 몇 마리?","전설의 고양이 집사","빈틈의 달인","고양이 이불 담당","아래 고양이를 냄비로 끌어다 놓으세요","자는 고양이도 옮길 수 있어요","사진 찍기","냄비 안에 @마리"],fr:["Ça rentre, les chats ?","Légende des câlins","As du rangement","Gardien des chats","Glisse le chat dans le plat et lâche","Tu peux déplacer les chats endormis","Photo","Chats dans le plat · @"],it:["Quanti gatti ci stanno?","Leggenda delle fusa","Asso degli incastri","Gattaro","Trascina il gatto nella pentola e lascia","Puoi spostare anche chi dorme","Scatta","Gatti nella pentola · @"],de:["Wie viele Katzen passen?","Kuschellegende","Platzwunder","Katzenhüter","Zieh die Katze in den Topf und lass los","Du kannst schlafende Katzen bewegen","Foto","Katzen im Topf · @"],es:["¿Cuántos gatos caben?","Leyenda de los mimos","As del espacio","Cuidador de gatos","Arrastra el gato a la olla y suéltalo","Puedes mover a los que duermen","Foto","Gatos en la olla · @"],tr:["Kaç kedi sığar?","Mırıltı efsanesi","Yer açma ustası","Kedi bakıcısı","Kediyi tencereye sürükleyip bırak","Uyuyanları da taşıyabilirsin","Fotoğraf","Tencerede @ kedi"],"zh-CN":["猫锅能装几只？","传说中的猫锅大师","空间达人","猫咪饲养员","把下方的猫咪拖到锅里松手","睡着的小猫也能移动哦","拍照","锅里有 @ 只猫"],"pt-BR":["Quantos gatos cabem?","Lenda do ronrom","Mestre do espaço","Babá de gatos","Arraste o gato até a panela e solte","Pode mover os que estão dormindo","Tirar foto","Gatos na panela · @"],ru:["Сколько котов влезет?","Легенда мурчания","Мастер уюта","Няня котов","Перетащи котика в горшок и отпусти","Спящих тоже можно двигать","Снять","Котов в горшке · @"]};function fv(){const i={};for(const e of Object.keys(Gc)){const[t,n,r,a]=Gc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Vc={ja:["ペンギンカーリング","伝説の氷上滑走師","氷の読み手","ひよっこスイーパー","赤い子を的へドラッグして離そう","左右にこすると、もっと滑るよ","的の中に赤い子 @ 羽","次の赤い子も的の中へ"],en:["Penguin Curling","Ice Rink Legend","Master Sweeper","Rookie on Ice","Drag the red penguin toward the rings and release","Rub side to side to slide farther","@ reds in the rings","Slide the next red into the rings"],ko:["펭귄 컬링","전설의 빙판술사","얼음판의 달인","초보 스위퍼","빨간 펭귄을 표적 쪽으로 밀고 놓으세요","좌우로 문지르면 더 멀리 가요","표적 안의 빨간 펭귄 @마리","다음 빨간 펭귄도 원 안으로 밀어 보세요"],fr:["Curling des manchots","Légende de la glace","As du balayage","Petit manchot","Glisse le rouge vers la cible et lâche","Frotte de gauche à droite pour aller plus loin","@ rouges dans la cible","Fais glisser le rouge suivant dans la cible"],de:["Pinguin-Curling","Eislegende","Wischprofi","Küken auf Eis","Zieh den Roten zum Ziel und lass los","Wische hin und her für mehr Schwung","Rot im Ziel · @","Schieb den nächsten Roten ins Ziel"],it:["Curling dei pinguini","Leggenda del ghiaccio","Asso della scopa","Principiante","Trascina il rosso verso il centro e lascia","Strofina a destra e sinistra per andare oltre","Rossi a bersaglio · @","Spingi il prossimo rosso nei cerchi"],es:["Curling de pingüinos","Leyenda del hielo","As de la escoba","Polluelo","Arrastra el rojo hacia el blanco y suelta","Frota de lado a lado para llegar más lejos","Rojos en la diana · @","Lanza otro rojo a los círculos"],tr:["Penguen Körlingi","Buz Efsanesi","Süpürge Ustası","Acemi Penguen","Kırmızı pengueni hedefe sürükle ve bırak","Daha uzağa kaymak için sağa sola sürt","Hedefte @ kırmızı","Sıradaki kırmızıyı halkaya kaydır"],"zh-CN":["企鹅冰壶","传说中的冰上大师","扫冰高手","冰上新手","向靶心拖动红企鹅，松手发射","左右擦冰，滑得更远","圈内有 @ 只红企鹅","把下一只红企鹅也送进圈里"],"pt-BR":["Curling de pinguins","Lenda do gelo","Mestre da vassoura","Novato no gelo","Arraste o vermelho até o alvo e solte","Esfregue de lado a lado para ir mais longe","Vermelhos no alvo · @","Deslize o próximo vermelho até o alvo"],ru:["Кёрлинг пингвинов","Легенда льда","Мастер щётки","Птенец","Тяни красного к мишени и отпусти","Три лёд из стороны в сторону для разгона","Красных в круге · @","Отправь следующего красного в круг"]};function pv(){const i={};for(const e of Object.keys(Vc)){const[t,n,r,a]=Vc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Hc={ja:["だるま、上だけ残せる？","伝説のだるま落とし師","木槌の達人","だるま転がし師","抜きたい段を横にドラッグして離そう","上下で高さを調整。離すと打つよ","抜いた段"],en:["Keep Daruma Standing","Daruma Legend","Mallet Maestro","Daruma Tumbler","Drag a block sideways and let go","Aim up or down. Release to strike.","Blocks out"],ko:["다루마만 남길 수 있어?","전설의 다루마 장인","나무망치의 달인","다루마 굴리기 선수","뺄 블록을 옆으로 드래그하고 놓으세요","높이를 맞추고 놓으면 쳐요","빼낸 블록"],fr:["Debout, Daruma !","As du Daruma","Maître du maillet","Roi des roulades","Tire un bloc sur le côté et lâche","Ajuste la hauteur et lâche pour frapper","Blocs retirés"],it:["Daruma in piedi","Leggenda Daruma","Maestro del martello","Acrobata","Trascina un blocco di lato e lascia","Regola l’altezza e lascia per colpire","Blocchi tolti"],de:["Bleib stehen, Daruma!","Daruma-Legende","Hammerprofi","Purzelmeister","Zieh einen Block zur Seite und lass los","Höhe wählen, zum Schlagen loslassen","Entfernt"],es:["¡De pie, Daruma!","Leyenda del Daruma","As del mazo","Acróbata","Arrastra un bloque de lado y suelta","Ajusta la altura y suelta para golpear","Bloques fuera"],tr:["Düşme Daruma!","Daruma efsanesi","Tokmak ustası","Yuvarlanma ustası","Bir bloğu yana sürükle ve bırak","Yüksekliği ayarla ve vurmak için bırak","Çıkan bloklar"],"zh-CN":["只留下达摩？","传说中的达摩大师","木槌高手","达摩翻滚家","横向拖动想打出的木块再松手","上下调整高度，松手敲击","击出的木块"],"pt-BR":["Fique de pé, Daruma!","Lenda do Daruma","Mestre da marreta","Acrobata","Arraste o bloco para o lado e solte","Ajuste a altura e solte para bater","Blocos retirados"],ru:["Устой, Дарума!","Легенда Дарумы","Мастер молотка","Акробат","Потяни блок вбок и отпусти","Выбери высоту и отпусти, чтобы ударить","Выбито"]};function mv(){const i={};for(const e of Object.keys(Hc)){const[t,n,r,a]=Hc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Wc={ja:["ツリー、倒さず飾れる？","伝説のツリー職人","飾り付けの達人","うっかりサンタ","下の飾りを枝の金の輪までドラッグ","掛けた飾りも動かせるよ","ここで撮る","残った飾り"],en:["Can You Balance the Tree?","Tree Whisperer","Holiday Stylist","Oops, Santa!","Drag an ornament to a gold ring","You can move ornaments you hung, too","Take photo","Still hanging"],ko:["트리, 안 넘어지게 꾸밀 수 있어?","전설의 트리 장인","장식의 달인","덜렁이 산타","아래 장식을 금색 고리까지 드래그하세요","걸어 둔 장식도 옮길 수 있어요","사진 찍기","남은 장식"],fr:["Le sapin tiendra ?","As du sapin","Artiste de Noël","Père Noël distrait","Glisse une déco sur un anneau doré","Tu peux déplacer les décorations","Photo","Décos en place"],it:["L’albero reggerà?","Mago dell’albero","Asso delle feste","Babbo distratto","Trascina un addobbo su un anello dorato","Puoi spostare gli addobbi appesi","Scatta","Addobbi rimasti"],de:["Kippt der Baum?","Baumlegende","Schmuckprofi","Tollpatsch","Zieh den Schmuck an einen goldenen Ring","Du kannst Schmuck auch umhängen","Foto","Am Baum"],es:["¿Se caerá el árbol?","Leyenda del abeto","Artista navideño","Papá Noel torpe","Arrastra un adorno a una anilla dorada","Puedes mover los adornos colgados","Foto","Adornos colgados"],tr:["Ağaç devrilir mi?","Ağaç efsanesi","Süsleme ustası","Sakar Noel Baba","Süsü altın halkaya sürükle","Astığın süsleri de taşıyabilirsin","Fotoğraf","Kalan süsler"],"zh-CN":["圣诞树会倒吗？","传说中的圣诞树大师","装饰达人","迷糊圣诞老人","把下方的挂饰拖到金色圆环上","挂上去的装饰也能移动","拍照","剩余挂饰"],"pt-BR":["A árvore vai cair?","Lenda do Natal","Mestre dos enfeites","Papai Noel distraído","Arraste um enfeite até a argola dourada","Você pode mover os enfeites pendurados","Foto","Enfeites na árvore"],ru:["Ёлка устоит?","Легенда ёлки","Мастер украшений","Рассеянный Дед Мороз","Перетащи игрушку на золотое кольцо","Игрушки можно перевесить","Снимок","Осталось"]};function gv(){const i={};for(const e of Object.keys(Wc)){const[t,n,r,a]=Wc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const rh={"cheese-pull":{names:["チーズ、どこまで伸ばせる？","How Far Can Cheese Stretch?"],ranks:["伝説のチーズ伸ばし師","とろけるチーズ職人","チーズ見習い","Legendary Cheese Puller","Melted Cheese Artisan","Cheese Apprentice"],color:"#e8ae4f"},"pudding-stack":{names:["プリン、何段のせられる？","How High Can You Stack Puddings?"],ranks:["伝説のプリン積み師","ぷるぷるタワー職人","プリン見習い","Legendary Pudding Stacker","Wobble Tower Builder","Pudding Apprentice"],color:"#f4bd70"},"watermelon-bands":{names:["スイカ、輪ゴムで割れる？","Can Rubber Bands Burst a Watermelon?"],ranks:["伝説のスイカ割り師","輪ゴム職人","スイカ見習い","Legendary Melon Burster","Rubber Band Specialist","Melon Apprentice"],color:"#fba583"},"bubble-inside":{names:["シャボン玉の中に、何個つくれる？","How Many Bubbles Fit Inside a Bubble?"],ranks:["伝説のシャボン玉師","虹色の息吹職人","シャボン玉見習い","Legendary Bubble Blower","Soap Film Artist","Bubble Apprentice"],color:"#d0adf3"},"tape-peel":{names:["梱包テープ、一本ではがせる？","Peel It in One Piece"],ranks:["伝説のテープ剥がし師","梱包の達人","開封見習い","Legendary Tape Peeler","Packing Pro","Peeling Apprentice"],color:"#b58348"},"egg-shell":{names:["卵に落ちた殻、取れる？","Get the Shell Out"],ranks:["伝説の卵殻すくい師","台所の殻取り職人","卵の見習い","Legendary Shell Scooper","Shell-Scooping Pro","Egg Apprentice"],color:"#d48d4c"},"fridge-fit":{names:["満員冷蔵庫","Will It Fit? Fridge"],ranks:["伝説の冷蔵庫詰め師","冷蔵庫の整理職人","棚の見習い","Legendary Fridge Packer","Shelf Organizer","Fridge Apprentice"],color:"#679898"},"needle-thread":{names:["針に糸、通せる？","Thread the Needle"],ranks:["伝説の糸通し師","糸通しの達人","裁縫見習い","Legendary Needle Threader","Threading Pro","Sewing Apprentice"],color:"#c28075"},"tea-tray":{names:["一滴もこぼさず運べる？","Can You Carry the Tea?"],ranks:["伝説のお盆運び師","喫茶の運び職人","給仕見習い","Legendary Tea Carrier","Café Tray Pro","Tea Apprentice"],color:"#b29655"},"marshmallow-roast":{localized:ju,color:"#f6bd73"},"griddle-flip":{localized:ev,color:"#e8a759"},"cloth-pull":{localized:tv,color:"#f1bcaa"},"tag-crane":{localized:nv,color:"#e4c197"},"apple-ribbon":{localized:iv,color:"#f2ab8b"},"festival-scoop":{localized:rv,color:"#87dcdd"},"choco-dip":{localized:av,color:"#f0b9ae"},"tower-sand":{localized:sv,color:"#f1cc92"},"kendama-cup":{localized:eh,color:"#efbc87"},"domino-path":{localized:th,color:"#93e0bf"},"domino-terraces":{localized:lv,color:"#f1c478"},"tako-turn":{localized:hi("tako-turn"),color:"#b4503d"},"cookie-cut":{localized:hi("cookie-cut"),color:"#92623b"},"popcorn-catch":{localized:hi("popcorn-catch"),color:"#a75237"},"paper-glider":{localized:hi("paper-glider"),color:"#356e63"},"shaved-ice":{localized:hi("shaved-ice"),color:"#a43859"},"eraser-sumo":{localized:hi("eraser-sumo"),color:"#405e88"},"sparkler-drop":{localized:hi("sparkler-drop"),color:"#9a5126"},"snowball-run":{localized:Ts("snowball-run"),color:"#295274"},"cake-thirds":{localized:Ts("cake-thirds"),color:"#8d323a"},"chimney-toss":{localized:Ts("chimney-toss"),color:"#8d2d31"},"pup-fringe":{localized:hv(),color:"#126363"},"maki-faces":{localized:V_(),color:"#225236"},"panda-commute":{localized:Z_,color:"#ae361d"},"floss-bag":{localized:K_(),color:"#a43560"},"bun-buddies":{localized:J_,color:"#943d1a"},"pizza-alibi":{localized:$_(),color:"#98291c"},"fish-fib":{localized:Q_(),color:"#085669"},"moon-snap":{localized:j_(),color:"#33386b"},"ketchup-heart":{localized:dv(),color:"#a42b1c"},"cat-nest":{localized:fv(),color:"#186269"},"penguin-curling":{localized:pv(),color:"#165376"},"daruma-strike":{localized:mv(),color:"#9a251c"},"bauble-balance":{localized:gv(),color:"#8c2630"}},_v=Object.keys(rh);function vv(i){return _v.find(e=>e===i)??"tape-peel"}function xv(i,e){const t=rh[i],n=s=>s>=95?0:s>=69?1:2;if("localized"in t){const s=t.localized[e];return{title:s.title,rank:o=>s.ranks[n(o)],color:t.color}}return{title:t.names[e==="ja"?0:1],rank:s=>t.ranks[n(s)+(e==="ja"?0:3)],color:t.color}}const Ko={ja:["結果をシェア","画像付きで共有","画像を保存","Xの投稿を開く","共有先でXを選んでください","保存した画像をXの投稿画面で添付できます","画像を準備しています","プレイはこちらから","閉じる"],en:["Share your result","Share with image","Save image","Open X composer","Choose X in the share menu","Attach the saved image in X","Preparing your image","Play here","Close"],fr:["Partager le résultat","Partager avec l’image","Enregistrer l’image","Ouvrir X","Choisis X dans le menu de partage","Ajoute l’image enregistrée dans X","Préparation de l’image","Joue ici","Fermer"],it:["Condividi il risultato","Condividi con immagine","Salva immagine","Apri X","Scegli X nel menu di condivisione","Allega l’immagine salvata su X","Preparazione dell’immagine","Gioca qui","Chiudi"],de:["Ergebnis teilen","Mit Bild teilen","Bild speichern","X öffnen","Wähle X im Teilen-Menü","Hänge das gespeicherte Bild in X an","Bild wird vorbereitet","Hier spielen","Schließen"],es:["Comparte tu resultado","Compartir con imagen","Guardar imagen","Abrir X","Elige X en el menú de compartir","Adjunta la imagen guardada en X","Preparando la imagen","Juega aquí","Cerrar"],tr:["Sonucu paylaş","Görselle paylaş","Görseli kaydet","X’i aç","Paylaşım menüsünde X’i seç","Kaydettiğin görseli X’te ekle","Görsel hazırlanıyor","Buradan oyna","Kapat"],"zh-CN":["分享结果","分享图片和文字","保存图片","打开 X 发帖页","在分享菜单中选择 X","在 X 发帖时添加已保存的图片","正在准备图片","点击这里游玩","关闭"],ko:["결과 공유","이미지와 함께 공유","이미지 저장","X 작성 화면 열기","공유 메뉴에서 X를 선택하세요","저장한 이미지를 X 게시물에 첨부하세요","이미지를 준비하고 있어요","여기서 플레이","닫기"],"pt-BR":["Compartilhe o resultado","Compartilhar com imagem","Salvar imagem","Abrir X","Escolha X no menu de compartilhamento","Anexe a imagem salva no X","Preparando a imagem","Jogue aqui","Fechar"],ru:["Поделиться результатом","Поделиться с картинкой","Сохранить картинку","Открыть X","Выберите X в меню «Поделиться»","Прикрепите сохранённую картинку в X","Готовим картинку","Играть здесь","Закрыть"]},Sv={ja:["Xの投稿欄でペーストすると写真が付きます","写真をコピーしました。Xの投稿欄でペーストしてください","結果画像を作成できませんでした"],en:["Paste in X to attach your photo.","Photo copied. Paste it into your X post.","Couldn’t create the result image."],fr:["Colle la photo dans ta publication sur X.","Photo copiée. Colle-la sur X.","Impossible de créer l’image."],it:["Incolla la foto nel post su X.","Foto copiata. Incollala su X.","Impossibile creare l’immagine."],de:["Füge dein Foto in den X-Post ein.","Foto kopiert. Füge es auf X ein.","Das Bild konnte nicht erstellt werden."],es:["Pega la foto en tu publicación de X.","Foto copiada. Pégala en X.","No se pudo crear la imagen."],tr:["Fotoğrafı X gönderine yapıştır.","Fotoğraf kopyalandı. X gönderine yapıştır.","Sonuç görseli oluşturulamadı."],"zh-CN":["在 X 发帖框粘贴照片。","照片已复制，请在 X 发帖框粘贴。","无法生成成绩图片。"],ko:["X 게시물에 사진을 붙여넣으세요.","사진을 복사했어요. X 게시물에 붙여넣으세요.","결과 이미지를 만들 수 없어요."],"pt-BR":["Cole a foto no post do X.","Foto copiada. Cole no X.","Não foi possível criar a imagem."],ru:["Вставь фото в пост в X.","Фото скопировано. Вставь его в X.","Не удалось создать изображение."]};function ah(i,e,t,n,r,a){const s="#"+t.normalize("NFKC").replace(/[^\p{L}\p{N}\p{M}]/gu,""),o=new URL(`/browser_play/${i}/`,"https://koyotap.com");o.searchParams.set("lang",e),i==="fish-fib"&&typeof location<"u"&&/^#fib=[a-zA-Z0-9_-]{12}$/.test(location.hash)&&(o.hash=location.hash);const c=`${[t,n,r,a].filter(Boolean).join(" · ")}
${s}
${Ko[e][7]} → ${o.href}`,u=new URL("https://x.com/intent/tweet");return u.searchParams.set("text",c),{caption:c,hashtag:s,href:u.href}}function Mv(i,e,t){const[,n,r,,,a]=Ko[t],[s,o,l]=Sv[t],c=document.createElement("div");c.className="result-image-help",c.hidden=!0;const u=document.createElement("span");u.id="result-image-hint",u.setAttribute("role","status");const d=document.createElement("a");d.textContent=r,d.download=`${e}-result.png`;const h=document.createElement("button");h.type="button",h.textContent=n,h.hidden=!0,c.append(u,d,h),i.closest(".actions").after(c),i.setAttribute("aria-describedby",u.id);const p=typeof ClipboardItem<"u"&&typeof navigator.clipboard?.write=="function";let g="",M,m,f;return i.addEventListener("click",async()=>{const S=m;if(!(!S||!p))try{const A=S.then(x=>{if(!x)throw new Error("No result image");return x});await navigator.clipboard.write([new ClipboardItem({"image/png":A})]),m===S&&(u.textContent=o)}catch{m===S&&M&&(u.textContent=a)}}),h.onclick=async()=>{const S=M;if(!(!S||h.disabled)){h.disabled=!0;try{await navigator.share({files:[S],text:g})}catch(A){M===S&&!(A instanceof DOMException&&A.name==="AbortError")&&(u.textContent=a)}finally{M===S&&(h.disabled=!1)}}},{setResult(S,A,x,E){const b=ah(e,t,S,A,x,E);g=b.caption,i.href=b.href,m=new Promise(R=>{f=R})},setImage(S,A){f?.(S),f=void 0,M=S&&new File([S],d.download,{type:"image/png"}),h.hidden=!(M&&typeof navigator.share=="function"&&navigator.canShare?.({files:[M],text:g})),c.hidden=!1,d.hidden=!A,A?d.href=A:d.removeAttribute("href"),u.textContent=S?p?s:a:l},reset(){f?.(),f=void 0,m=void 0,M=void 0,g="",h.hidden=!0,h.disabled=!1,i.removeAttribute("href"),d.removeAttribute("href"),u.textContent="",c.hidden=!0}}}function yv(i,e,t,n){if(e instanceof HTMLAnchorElement)return Mv(e,t,n);const[r,a,s,o,l,c,u,,d]=Ko[n],h=document.createElement("dialog");h.className="share-sheet",h.setAttribute("aria-labelledby","share-heading"),h.innerHTML=`
    <h2 id="share-heading">${r}</h2>
    <button type="button" class="share-close" aria-label="${d}" autofocus>×</button>
    <p class="share-tag"></p>
    <p class="share-hint" role="status"></p>
    <button type="button" class="share-native" hidden>${a}</button>
    <div class="share-actions">
      <a class="share-save" download="${t}-result.png" hidden>${s}</a>
      <a class="share-x" target="_blank" rel="noopener noreferrer">${o}</a>
    </div>`,i.append(h);const p=h.querySelector(".share-close"),g=h.querySelector(".share-tag"),M=h.querySelector(".share-hint"),m=h.querySelector(".share-native"),f=h.querySelector(".share-save"),S=h.querySelector(".share-x");let A="",x;return e.setAttribute("aria-haspopup","dialog"),e.onclick=()=>h.showModal(),p.onclick=()=>h.close(),m.onclick=async()=>{const E=x;if(E){m.disabled=!0;try{await navigator.share({files:[E],text:A})}catch(b){x===E&&!(b instanceof DOMException&&b.name==="AbortError")&&(m.hidden=!0,M.textContent=c,h.open&&f.focus())}finally{x===E&&(m.disabled=!1)}}},{setResult(E,b,R,v){const T=ah(t,n,E,b,R,v);A=T.caption,S.href=T.href,g.textContent=T.hashtag,M.textContent=u,M.hidden=!1},setImage(E,b){x=E?new File([E],f.download,{type:"image/png"}):void 0,f.hidden=!b,b?f.href=b:f.removeAttribute("href");const R=!!(x&&typeof navigator.share=="function"&&navigator.canShare?.({files:[x]})&&navigator.canShare({text:A}));m.hidden=!R,m.disabled=!1,M.textContent=R?l:c,M.hidden=!x},reset(){h.open&&h.close(),x=void 0,f.hidden=!0,f.removeAttribute("href"),m.hidden=!0,m.disabled=!1}}}function bv(i,e){return Math.min(34,i*.085,e*.085)}function Jv(i){return i.fingerX!==void 0&&i.fingerZ!==void 0?{x:i.fingerX,z:i.fingerZ}:i}function Ev(i,e,t){const n=new Bt(45,1,.1,45);return n.position.set(0,6.45,4.96),t.set(0,.17,.08),n.lookAt(t),i.toneMappingExposure=.94,i.shadowMap.enabled=!0,i.shadowMap.type=fr,e.position.set(-3.7,7,2.6),e.color.set("#ffe1ae"),e.intensity=3.35,e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:14}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-45e-5,e.shadow.normalBias=.008,e.shadow.radius=2,n}const Av=3.96,Tv=6;function wv(i){const e=i.getWorldPosition(new L),t=new Bt(25,800/862,.1,35);return t.position.copy(e).add(new L(e.x>0?-2.15:2.15,4.7,-4.05)),e.z+=.48,t.lookAt(e),t}const Rv={"cheese-pull":()=>qe(()=>import("./cheese-CO-Li0SJ.js"),__vite__mapDeps([0,1]),import.meta.url).then(i=>i.createCheese),"pudding-stack":()=>qe(()=>import("./pudding-Cjjmnvg_.js"),[],import.meta.url).then(i=>i.createPudding),"watermelon-bands":()=>qe(()=>import("./watermelon-aJ95eEEj.js"),__vite__mapDeps([2,1]),import.meta.url).then(i=>i.createWatermelon),"bubble-inside":()=>qe(()=>import("./bubble-B-IpVX9g.js"),[],import.meta.url).then(i=>i.createBubble),"tape-peel":()=>qe(()=>import("./tape-e7eaiARC.js"),[],import.meta.url).then(i=>i.createTape),"egg-shell":()=>qe(()=>import("./egg-BOjBQT9o.js"),[],import.meta.url).then(i=>i.createEgg),"fridge-fit":()=>qe(()=>import("./fridge-BO5uitJm.js"),__vite__mapDeps([3,4]),import.meta.url).then(i=>i.createFridge),"needle-thread":()=>qe(()=>import("./needle-CmAilxs4.js"),[],import.meta.url).then(i=>i.createNeedle),"tea-tray":()=>qe(()=>import("./tray-DZ9gQHlE.js"),[],import.meta.url).then(i=>i.createTray),"marshmallow-roast":()=>qe(()=>import("./marshmallow-C8oNMjC3.js"),[],import.meta.url).then(i=>i.createMarshmallow),"griddle-flip":()=>qe(()=>import("./griddle-H5HylFJc.js"),__vite__mapDeps([5,4]),import.meta.url).then(i=>i.createGriddle),"cloth-pull":()=>qe(()=>import("./cloth-DwdZNI8t.js"),__vite__mapDeps([6,7]),import.meta.url).then(i=>i.createCloth),"tag-crane":()=>qe(()=>import("./crane-tHNTpbPp.js"),__vite__mapDeps([8,4,9,10]),import.meta.url).then(async i=>(await i.initCranePhysics(),i.createCrane)),"apple-ribbon":()=>qe(()=>import("./apple-ribbon-B0kUBBYZ.js"),__vite__mapDeps([11,4,7]),import.meta.url).then(i=>i.createAppleRibbon),"festival-scoop":()=>qe(()=>import("./festival-scoop-EjMDnVpR.js"),__vite__mapDeps([12,4]),import.meta.url).then(i=>i.createFestivalScoop),"choco-dip":()=>qe(()=>import("./choco-dip-DR70q45r.js"),[],import.meta.url).then(i=>i.createChocoDip),"tower-sand":()=>qe(()=>import("./tower-sand-NzBCQS4z.js"),[],import.meta.url).then(i=>i.createTowerSand),"kendama-cup":()=>qe(()=>import("./kendama-cup-Dp7a82Sr.js"),[],import.meta.url).then(i=>i.createKendamaCup),"domino-path":()=>qe(()=>import("./domino-path-Bze_etL_.js"),__vite__mapDeps([13,4]),import.meta.url).then(i=>i.createDominoPath),"domino-terraces":()=>qe(()=>import("./domino-terraces-CHSete6I.js"),__vite__mapDeps([14,13,4]),import.meta.url).then(i=>i.createDominoTerraces),"tako-turn":()=>qe(()=>import("./tako-turn-WjhrgaUS.js"),__vite__mapDeps([15,4]),import.meta.url).then(i=>i.createTakoTurn),"cookie-cut":()=>qe(()=>import("./cookie-cut-BKUwBjF_.js"),__vite__mapDeps([16,4]),import.meta.url).then(i=>i.createCookieCut),"popcorn-catch":()=>qe(()=>import("./popcorn-catch-Bl4VHWqu.js"),__vite__mapDeps([17,4]),import.meta.url).then(i=>i.createPopcornCatch),"paper-glider":()=>qe(()=>import("./paper-glider-D5mbWH0g.js"),__vite__mapDeps([18,4]),import.meta.url).then(i=>i.createPaperGlider),"shaved-ice":()=>qe(()=>import("./shaved-ice-Cr1UM-mH.js"),[],import.meta.url).then(i=>i.createShavedIce),"eraser-sumo":()=>qe(()=>import("./eraser-sumo-B4ZeBnCb.js"),__vite__mapDeps([19,4]),import.meta.url).then(i=>i.createEraserSumo),"sparkler-drop":()=>qe(()=>import("./sparkler-drop-Bi3S7p7i.js"),__vite__mapDeps([20,4]),import.meta.url).then(i=>i.createSparklerDrop),"snowball-run":()=>qe(()=>import("./snowball-run-kqFwJg5_.js"),__vite__mapDeps([21,9]),import.meta.url).then(i=>i.createSnowballRun),"cake-thirds":()=>qe(()=>import("./cake-thirds-BHHlZqMc.js"),__vite__mapDeps([22,4]),import.meta.url).then(i=>i.createCakeThirds),"chimney-toss":()=>qe(()=>import("./chimney-toss-Cp2adZ9W.js"),__vite__mapDeps([23,4]),import.meta.url).then(i=>i.createChimneyToss),"pup-fringe":()=>qe(()=>import("./pup-fringe-B2K3hCHU.js"),__vite__mapDeps([24,9,4]),import.meta.url).then(i=>i.createPup),"maki-faces":()=>qe(()=>import("./maki-faces-DEBpoesg.js"),__vite__mapDeps([25,4,9,26]),import.meta.url).then(i=>i.createMaki),"panda-commute":()=>qe(()=>import("./panda-commute-D7C3KA7D.js"),__vite__mapDeps([27,28,29,30,4,26]),import.meta.url).then(i=>i.createPanda),"floss-bag":()=>qe(()=>import("./floss-bag-Bde4kbYm.js"),__vite__mapDeps([31,28,29,30,4]),import.meta.url).then(i=>i.createFloss),"bun-buddies":()=>qe(()=>import("./bun-buddies-DlJUiY6k.js"),__vite__mapDeps([32,4,28,29,30,26]),import.meta.url).then(i=>i.createBuns),"pizza-alibi":()=>qe(()=>import("./pizza-alibi-DRDHEITE.js"),__vite__mapDeps([33,29,4,34]),import.meta.url).then(i=>i.createPizza),"fish-fib":()=>qe(()=>import("./fish-fib-DMNPR412.js"),__vite__mapDeps([35,9,36]),import.meta.url).then(i=>i.createFish),"moon-snap":()=>qe(()=>import("./moon-snap-CZWkfTdE.js"),__vite__mapDeps([37,38]),import.meta.url).then(i=>i.createMoon),"ketchup-heart":()=>qe(()=>import("./ketchup-heart-DHyWjitY.js"),[],import.meta.url).then(i=>i.createOme),"cat-nest":()=>qe(()=>import("./cat-nest-DBLbSLFp.js"),__vite__mapDeps([39,9]),import.meta.url).then(i=>i.createNest),"penguin-curling":()=>qe(()=>import("./penguin-curling-E0iZWbEk.js"),__vite__mapDeps([40,9,4]),import.meta.url).then(i=>i.createCurling),"daruma-strike":()=>qe(()=>import("./daruma-strike-DxRRumP0.js"),__vite__mapDeps([41,10,4,9]),import.meta.url).then(async i=>(await i.initDaruma(),i.createDaruma)),"bauble-balance":()=>qe(()=>import("./bauble-balance-j78SpFU-.js"),__vite__mapDeps([42,9,4]),import.meta.url).then(i=>i.createBaubleBalance)},Cv=new URLSearchParams(location.search),Pv=location.hostname==="127.0.0.1"||location.hostname==="localhost",Pe=vv((Pv?Cv.get("game"):null)??document.documentElement.dataset.game??""),At=z_(),Un=yo[At],ti=xv(Pe,At),xr=Pe==="panda-commute"||Pe==="floss-bag"||Pe==="bun-buddies",fi=xr||Pe==="maki-faces"||Pe==="pizza-alibi"||Pe==="fish-fib"||Pe==="moon-snap",Ca=fi||Pe==="ketchup-heart"||Pe==="pup-fringe"||Pe==="penguin-curling"||Pe==="cat-nest"||Pe==="daruma-strike"||Pe==="bauble-balance"||ih.includes(Pe),Zo=Ca||nh.includes(Pe),Jo=["griddle-flip","cloth-pull","tag-crane","apple-ribbon","festival-scoop","choco-dip","tower-sand","kendama-cup","domino-path","domino-terraces"].includes(Pe)||Zo,It=document.querySelector("#game");It.dataset.game=Pe;It.toggleAttribute("data-trio",fi);It.toggleAttribute("data-handmade",xr);It.toggleAttribute("data-table-series",Jo);It.toggleAttribute("data-december-week",Zo);It.toggleAttribute("data-winter-game",Ca);It.dataset.phase="play";It.style.setProperty("--accent",ti.color);document.title=ti.title;document.documentElement.lang=At;It.innerHTML=`
<header>
  <select id="language" aria-label="Language"></select>
  <h1>${ti.title}</h1>
  <button id="sound" type="button" aria-pressed="true" aria-label="${Un.sound}">♫</button>
</header>
<section class="stage" aria-label="${ti.title}">
  <div class="board" tabindex="0" aria-describedby="hint"></div>
  <time id="countdown" role="timer" hidden></time>
  <figure class="photo" hidden><img id="photo" alt="${Un.result}"></figure>
</section>
<section class="panel">
  <div class="play">
    <p id="hint" aria-live="polite"></p>
    <button id="advance" class="primary" type="button" hidden>${Un.finish}</button>
  </div>
  <div class="result" hidden>
    <div class="result-copy"><h2 id="score"></h2><p id="rank"></p><p id="detail" hidden></p></div>
    <div class="actions">
      ${Pe==="marshmallow-roast"||Jo?`<a class="primary" id="share" target="_blank" rel="noopener noreferrer">${Un.share}</a>`:`<button class="primary" id="share" type="button">${Un.share}</button>`}
      <button id="retry" type="button">${Un.again}</button>
    </div>
  </div>
</section>`;const Lt=i=>It.querySelector(i),Pt=Lt(".board"),kt=Lt("#advance"),Ao=Lt("#hint"),ua=Lt("#countdown"),Pa=Lt("#language"),ha=Lt("#photo"),va=Lt("#share"),di=yv(It,va,Pe,At);for(const i of ka){const e=new Option(G_[i],i);Pa.append(e)}Pa.value=At;Pa.onchange=()=>{const i=new URL(location.href);i.searchParams.set("lang",Pa.value),location.assign(i)};let ni,da,ei=!1;function dr(){ei||typeof AudioContext>"u"||(ni??(ni=new AudioContext),ni.state==="suspended"&&ni.resume().catch(()=>{}))}const xa=i=>{if(!ni||ei)return;const e=ni;if(i==="crackle"||i==="flare"||i==="extinguish"){if(e.state!=="running"||document.hidden)return;if(!da){da=e.createBuffer(1,Math.ceil(e.sampleRate*.75),e.sampleRate);const d=da.getChannelData(0);for(let h=0;h<d.length;h++)d[h]=Math.random()*2-1}const n=i==="flare",r=i==="extinguish",a=r?.17:n?.48:.027+Math.random()*.05,s=r?.2:n?.31:.036+Math.random()*.052,o=e.currentTime,l=e.createBufferSource(),c=e.createBiquadFilter(),u=e.createGain();l.buffer=da,c.type=n?"lowpass":"bandpass",c.Q.value=n?.77:1.15,c.frequency.setValueAtTime(r?2600:n?430:900+Math.random()*2450,o),r&&c.frequency.exponentialRampToValueAtTime(430,o+a),n&&c.frequency.exponentialRampToValueAtTime(1740,o+.085),u.gain.setValueAtTime(.001,o),u.gain.exponentialRampToValueAtTime(s,o+(n?.06:.003)),u.gain.exponentialRampToValueAtTime(.001,o+a),l.connect(c).connect(u).connect(e.destination),l.start(o,Math.random()*(.75-a),a);return}({touch:[390],success:[510,680,830],fail:[180,116]})[i].forEach((n,r)=>{const a=e.createOscillator(),s=e.createGain(),o=e.currentTime+r*.036;a.type=i==="fail"?"triangle":"sine",a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(n*.72,o+.11),s.gain.setValueAtTime(.001,o),s.gain.exponentialRampToValueAtTime(.095,o+.008),s.gain.exponentialRampToValueAtTime(.001,o+.12),a.connect(s).connect(e.destination),a.start(o),a.stop(o+.125)})},ws=Lt("#sound");ws.onclick=()=>{ei=!ei,ws.setAttribute("aria-pressed",String(!ei)),ws.textContent=ei?"×":"♫",ei||(dr(),xa("touch"))};function Lv(){try{return new F_({antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{Ao.textContent=At==="ja"?"この端末で3D表示を開始できませんでした。":"3D rendering is unavailable on this device.",kt.hidden=!0;return}}const Xc=Lv();Xc&&Dv(Xc);async function Dv(i){const e=new du;e.background=new Ye(3491131);const t=Pe==="tag-crane",n=Pe==="kendama-cup";e.add(new Df(16773078,t?6050119:5400415,t?.86:2));const r=new ic(t?16774110:16771797,t?2.3:3.1);t?r.position.set(-3.2,7,2.2):r.position.set(-4,8,-4),t&&(i.shadowMap.enabled=!0,i.shadowMap.type=qc,r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.intensity=.44,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:15}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.012,r.shadow.bias=-25e-5),e.add(r);const a=new ic(t?14738910:14087663,t?.68:2.15);a.position.set(4,4,3),e.add(a);const s=new O_,o=new xo(i);e.environment=o.fromScene(s,.032).texture,e.environmentIntensity=t?.35:.52,s.dispose(),o.dispose(),i.setPixelRatio(Math.min(devicePixelRatio,1.5)),i.toneMapping=Ro,i.toneMappingExposure=n||t?.91:1.02,Pt.append(i.domElement);const l=Pe==="cheese-pull",c=Pe==="pudding-stack",u=Pe==="watermelon-bands",d=Pe==="marshmallow-roast",h=Pe==="tako-turn",p=Pe==="cookie-cut",g=Pe==="domino-terraces",M=Pe==="paper-glider",m=new L(0,d?1.05:c||u?.48:0,d?.18:0),f=M?Ev(i,r,m):d?new Bt(45,1,.1,45):new Ua(-2.5,2.5,4.175,-4.175,.1,45);M||f.position.set(0,l?7.6:c?8.3:u?7.45:d?3.35:9.6,l?6.4:c?6.5:u?6.55:d?6.5:4.2),Pe==="tag-crane"&&(f.position.set(0,7.7,5.72),m.set(0,.4,.32)),n&&(f.position.set(2.1,4.32,9),m.set(0,2.2,0)),Pe==="shaved-ice"&&(f.position.set(0,5.6,7.8),m.set(0,.36,-.2)),p&&f.position.set(0,7.7,6.2),Pe==="chimney-toss"&&f.position.set(0,7.8,7.8),Pe==="snowball-run"&&f.position.set(0,7.45,6.6),(fi||Pe==="pup-fringe"||Pe==="ketchup-heart")&&f.position.set(0,0,11),Pe==="cat-nest"&&f.position.set(0,9.6,3.2),Pe==="penguin-curling"&&f.position.set(0,8.6,6.35),Pe==="daruma-strike"&&f.position.set(0,1.68,14),Pe==="bauble-balance"&&f.position.set(0,2.5,10),g&&(f.position.set(0,7.4,-8.1),m.set(0,.65,0)),f.lookAt(m),f.updateMatrixWorld();const S=new kf,A=new ce,x=new L,E=new Nn(n?new L(0,0,1):new L(0,1,0),0);let b=[1,1];const R=xr?6.7:Pe==="maki-faces"?6.46:Pe==="moon-snap"?6.8:M?Tv:Pe==="tag-crane"?7.35:Jo?6:l?7.65:u?7.35:d?6.7:8.35;let v=R;function T(re,oe,w=xr||Pe==="maki-faces"?5:M?Av:n?3.85:l?4.24:d?4.55:4.7){const _=re/oe,P=Math.max(v,w/_);if(f instanceof Bt)f.aspect=_,f.fov=Nr.radToDeg(2*Math.atan(P/(2*f.position.distanceTo(m))));else{const z=P*_;f.left=-z/2,f.right=z/2,f.top=P/2,f.bottom=-P/2}f.updateProjectionMatrix()}function C(re,oe,w){T(re,oe,w),i.setSize(re,oe,!1)}function I(){const re=Pt.clientWidth,oe=Pt.clientHeight;!re||!oe||re===b[0]&&oe===b[1]||(b=[re,oe],C(re,oe),i.render(e,f))}new ResizeObserver(I).observe(Pt),I();const U=(await Rv[Pe]())(e,xa);fi&&await e.userData.ready;const N=Lt("#retry");"collection"in U&&(va.before(N),N.classList.add("primary"),va.classList.remove("primary"));const B=U.turn?document.createElement("button"):void 0;if(B){B.id="turn",B.type="button",B.className="primary",B.textContent=n?eh[At].turn:ju[At].turn;const re=document.createElement("span");re.className="turn-arrow",re.setAttribute("aria-hidden","true"),n||B.prepend(re);const oe=matchMedia("(prefers-reduced-motion: reduce)");B.onclick=()=>{le()&&(dr(),xa("touch"),U.turn?.(),oe.matches||re.animate([{transform:"rotate(-90deg)"},{transform:"rotate(0)"}],{duration:190,easing:"ease-out"}))},kt.classList.remove("primary"),kt.before(B)}const W=U.timed,q=!W&&(!!U.finish||!U.singleAttemptFinished);kt.textContent=U.finishLabel?.(At)??Un.finish;const ne=W?new Intl.NumberFormat(At,{style:"unit",unit:"second",unitDisplay:At==="ja"?"short":"narrow"}):void 0;let H=!1,K,ee=-1,we,pe,Je=!1,We={x:0,z:0},et=performance.now(),J=0,Q=0;function me(){Pt.tabIndex=H?-1:0,Lt(".play").hidden=H,Lt(".result").hidden=!H,It.dataset.phase=H?"result":"play",kt.hidden=!q,ua.hidden=!W||H,Be(performance.now()),ye()}function Be(re){if(!W||!ne)return;const oe=K===void 0?W.seconds:Math.max(0,Math.ceil((K-re)/1e3));oe!==ee&&(ee=oe,ua.textContent=ne.format(oe),ua.dateTime="PT"+oe+"S",ua.toggleAttribute("data-ending",oe<=10))}function ye(){const re=U.hint(At);if(Ao.textContent!==re&&(Ao.textContent=re),U.canAdvance){kt.disabled=!U.canAdvance();const oe=U.finishLabel?.(At)??Un.finish;Pe==="bun-buddies"&&(kt.hidden=!oe),kt.textContent!==oe&&(kt.textContent=oe)}}let ke=!1,at=!1;U.installReward?.(Lt(".panel"),At,re=>{ke!==re&&(ke=re,et=performance.now(),re?(Le(),at=ni?.state==="running",at&&ni?.suspend().catch(()=>{})):at&&!ei&&ni?.resume().catch(()=>{}))}),U.reset(0),me();function te(){S.setFromCamera(A,f),U.projectSurface?U.projectSurface(S.ray,x):S.ray.intersectPlane(E,x)}function ae(re){const oe=Pt.getBoundingClientRect();if(d){const w=(re.clientX-oe.left-oe.width/2)/Math.min(oe.width,oe.height*.9)*4.3,_=((re.clientY-oe.top)/oe.height-.5)*10.5;return{x:w,z:_}}if(A.set((re.clientX-oe.left)/oe.width*2-1,1-(re.clientY-oe.top)/oe.height*2),te(),n)return{x:x.x,z:-x.y};if((Zo||g)&&re.pointerType==="touch"){const w=x.x,_=x.z;return A.y+=2*bv(oe.width,oe.height)/oe.height,te(),{x:x.x,z:x.z,fingerX:w,fingerZ:_}}if(Pe==="festival-scoop"&&re.pointerType==="touch"){const w=x.z,_=Math.min(56,oe.height*.14);return A.y+=2*_/oe.height,S.setFromCamera(A,f),S.ray.intersectPlane(E,x),{x:x.x,z:x.z,fingerZ:w}}return{x:x.x,z:x.z}}function se(re,oe){const w=performance.now();if(re!=="cancel"&&K!==void 0&&w>=K){U.input("cancel",We);return}We=oe,U.input(re,oe),W&&K===void 0&&W.started()&&(K=w+W.seconds*1e3),ye()}function le(){return!ke&&!H&&(!!U.canAdvance||!kt.disabled)&&(K===void 0||performance.now()<K)}Pt.onpointerdown=re=>{!le()||pe!==void 0||Je||re.button!==0||(re.preventDefault(),dr(),pe=re.pointerId,Pt.setPointerCapture(pe),It.setAttribute("data-grab",""),se("down",ae(re)))},Pt.onpointermove=re=>{re.pointerId===pe&&se("move",ae(re))};function he(){const re=pe;pe=void 0,Je=!1,It.removeAttribute("data-grab"),re!==void 0&&Pt.hasPointerCapture(re)&&Pt.releasePointerCapture(re)}function Le(){pe===void 0&&!Je||(he(),se("cancel",We))}Pt.onpointerup=re=>{re.pointerId===pe&&(pe=void 0,It.removeAttribute("data-grab"),se("up",ae(re)))},Pt.onpointercancel=re=>{re.pointerId===pe&&Le()},Pt.onlostpointercapture=re=>{re.pointerId===pe&&Le()},Pt.onkeydown=re=>{if(!le()||pe!==void 0)return;const oe=re.shiftKey?.26:.098,w={ArrowLeft:[-oe,0],ArrowRight:[oe,0],ArrowUp:[0,-oe],ArrowDown:[0,oe]}[re.key];w?(re.preventDefault(),We={x:Nr.clamp(We.x+w[0],-2.6,2.6),z:Nr.clamp(We.z+w[1],-3.6,3.6)},Je&&se("move",We)):(re.key===" "||re.key==="Enter")&&!re.repeat?(re.preventDefault(),dr(),Je=!Je,se(Je?"down":"up",We)):re.key==="Escape"&&Le()},window.addEventListener("blur",Le),document.addEventListener("visibilitychange",()=>{et=performance.now(),document.hidden&&Le()});function Fe(re,oe,w){const _=document.createElement("canvas");_.width=872,_.height=1104;const P=_.getContext("2d");if(!P)return;const z=fi?getComputedStyle(It):null;P.fillStyle=z?z.getPropertyValue("--chrome").trim():n?"#f4f0e7":"#faedd0",P.fillRect(0,0,872,1104);const Y=i.getPixelRatio(),ue=v,de=m.clone();try{Pe==="penguin-curling"&&(v=5.58,m.set(0,0,-1.04),f.position.z-=1.04,f.lookAt(m),f.updateMatrixWorld()),(Pe==="pup-fringe"||Pe==="ketchup-heart")&&(v=5.1),fi&&(v=Pe==="pizza-alibi"?5.1:Pe==="fish-fib"?6:6.6),Pe==="panda-commute"&&(v=5.39),Pe==="bun-buddies"&&(v=6.4),Pe==="cat-nest"&&(v=6.79,m.set(0,0,-.18),f.lookAt(m),f.updateMatrixWorld()),d&&(v=5.45,m.set(0,1.23,.35),f.lookAt(m),f.updateMatrixWorld()),(h||p)&&(v=4.15,m.set(0,h?.28:.21,h?.34:-.24),f.lookAt(m),f.updateMatrixWorld()),i.setPixelRatio(1),C(800,862,d?3.05:h||p?4.2:void 0);const Z=M&&e.getObjectByName("Folded ivory dart");if(i.render(e,Z?wv(Z):f),P.drawImage(i.domElement,36,35,800,862),U.captureOriginal?.(()=>(i.render(e,f),i.domElement)),Pe==="panda-commute"&&e.userData.pandaMorning instanceof HTMLCanvasElement){const $=document.createElement("canvas");$.width=800,$.height=862,$.getContext("2d").drawImage(_,36,35,800,862,0,0,800,862),P.save(),P.fillRect(36,35,800,862);for(const[fe,De,ge]of[[e.userData.pandaMorning,24,"7:30"],[$,462,"12:30"]])P.drawImage(fe,0,91,800,680,193,De,486,413),P.fillStyle="#9d391f",P.font="bold 38px Georgia,serif",P.textAlign="center",P.fillText(ge,103,De+206);P.restore()}}finally{(fi||d||h||p||Pe==="pup-fringe"||Pe==="ketchup-heart"||Pe==="cat-nest"||Pe==="penguin-curling")&&(Pe==="penguin-curling"&&(f.position.z=6.35),v=ue,m.copy(de),f.lookAt(m),f.updateMatrixWorld()),i.setPixelRatio(Y),C(...b),i.render(e,f)}return P.fillStyle=z?z.getPropertyValue("--ink").trim():n?"#28231e":"#243d31",P.textAlign="center",P.textBaseline="middle",P.font="700 39px system-ui,sans-serif",P.fillText(ti.title,436,w?924:934,764),w&&(P.font="600 34px system-ui,sans-serif",P.fillText(w,436,966,764)),z&&(P.fillStyle=z.getPropertyValue("--button").trim()),P.font="700 67px Georgia,serif",P.fillText(re,436,w?1017:999,764),P.font="650 43px system-ui,sans-serif",P.fillText(oe,436,w?1070:1059,764),_}function Ge(){we&&URL.revokeObjectURL(we),we=void 0,ha.onload=null,ha.removeAttribute("src"),Lt(".photo").hidden=!0,It.removeAttribute("data-photo")}kt.onclick=()=>{if(!(ke||H||!q||kt.disabled)){if(dr(),Le(),U.finish){if(document.activeElement===kt&&Pt.focus({preventScroll:!0}),U.canAdvance||(kt.disabled=!0),B&&(B.disabled=!0),U.finish(),Pe==="snowball-run"){He();return}ye();return}He()}};function He(){H=!0,he();const re=++Q,oe=U.detail?.(At)??"";let w,_;if("collection"in U){const P=U.collection.result(At);w=P.title,_=P.progress,N.textContent=P.continueLabel??Un.again,di.setResult(ti.title,w,_,"")}else{const P=Math.round(Nr.clamp(U.score(),0,100));w=P+" / 100",_=U.resultRank?.(At)??ti.rank(P),di.setResult(ti.title,_,w,oe)}Lt("#score").textContent=w,Lt("#rank").textContent=_,Lt("#detail").textContent=U.localDetail?.(At)??oe,Lt("#detail").hidden=!oe,me(),(document.activeElement===Pt||document.activeElement===kt)&&("collection"in U?N:va).focus({preventScroll:!0}),xa("success");try{const P=Fe(w,_,oe);if(!P){di.setImage();return}P.toBlob(z=>{if(re!==Q)return;if(!z){di.setImage();return}const Y=URL.createObjectURL(z);we=Y,di.setImage(z,Y),ha.onload=()=>{re===Q&&(It.setAttribute("data-photo",""),Lt(".photo").hidden=!1)},ha.src=Y},"image/png")}catch{di.setImage()}}N.onclick=()=>{H&&(H=!1,kt.disabled=!1,B&&(B.disabled=!1),Q++,di.reset(),Ge(),K=void 0,ee=-1,v=R,T(...b),"collection"in U&&U.collection.result(At).continueLabel?U.collection.resume():U.reset(0),me(),Pt.focus({preventScroll:!0}))};function D(re){const oe=Math.max(0,Math.min(Ca?.18:.045,(re-et)/1e3));if(et=re,!document.hidden&&!H&&!ke){const w=K===void 0?-1:re-K,_=W&&w>=0;if(_&&Le(),Ca){const P=Math.max(1,Math.ceil(oe/.025));for(let z=0;z<P;z++)U.tick(oe/P,xr&&z+1<P)}else U.tick(oe);if(U.cameraSpan&&pe===void 0&&!Je){const P=Math.max(R,U.cameraSpan());Math.abs(P-v)>.015&&(v+=(P-v)*Math.min(1,oe*5),T(...b))}Be(re),U.singleAttemptFinished?.()||_&&(W.settled()||w>=1100)?He():re-J>=25&&(J=re,ye(),i.render(e,f))}requestAnimationFrame(D)}i.render(e,f),requestAnimationFrame(D)}export{dn as $,ju as A,$i as B,Ye as C,Iv as D,Iu as E,Ke as F,Or as G,kf as H,Nu as I,ev as J,qv as K,Uu as L,Fv as M,tv as N,Et as O,Na as P,Tu as Q,Us as R,Qt as S,Ov as T,ut as U,L as V,Ji as W,xu as X,Yv as Y,nv as Z,gu as _,_o as a,zt as a0,gi as a1,ku as a2,iv as a3,rv as a4,yu as a5,av as a6,Kv as a7,sv as a8,kd as a9,Do as aA,kv as aB,Ul as aC,pi as aD,jn as aE,pl as aF,Xv as aG,Nc as aH,Uc as aI,gt as aJ,Fc as aK,zc as aL,Zv as aM,Gc as aN,Vc as aO,Hc as aP,Wc as aQ,eh as aa,Bd as ab,lv as ac,th as ad,Jv as ae,Df as af,ic as ag,Nn as ah,Vn as ai,Bc as aj,Bv as ak,bo as al,Ht as am,cn as an,Es as ao,nt as ap,X_ as aq,Fu as ar,Ra as as,bs as at,Gv as au,Wv as av,Hv as aw,Vv as ax,zv as ay,bi as az,Vo as b,zu as c,Bu as d,Dt as e,Ud as f,vt as g,Ru as h,Nr as i,Su as j,mu as k,ce as l,Fn as m,Vd as n,Gu as o,Ou as p,Tn as q,bn as r,Nv as s,Od as t,Yl as u,Mu as v,qt as w,Uv as x,hu as y,Nf as z};
