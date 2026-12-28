const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cheese-BfDvQPTB.js","./counter-CZav5_Qd.js","./watermelon-DEW_LI01.js","./fridge-C9N8H_Kt.js","./RoundedBoxGeometry-BMgVR8Yh.js","./griddle-B4UwJ9qp.js","./cloth-65r3aiyb.js","./cloth-surface-CdYh-Aso.js","./crane-OXO9O8YS.js","./BufferGeometryUtils-memnOFn_.js","./rapier.es-ByaTtX8I.js","./apple-ribbon-DMjBWDw_.js","./festival-scoop-CyrIUuGd.js","./domino-path-BvZCuTqa.js","./domino-terraces-CaOJ38f7.js","./tako-turn-C_Ib2paN.js","./cookie-cut-BlqzEosu.js","./popcorn-catch-oFCxWU2v.js","./paper-glider-QhnUPv3Y.js","./eraser-sumo-_a48PrOx.js","./sparkler-drop-BRSAQ6Fb.js","./snowball-run-BmcV4En6.js","./cake-thirds-Af7nsIcV.js","./chimney-toss-DbB8jRIZ.js","./pup-fringe-BMy8fF5f.js","./maki-faces-BIF1mLJk.js","./maki-material-D5QeAnSv.js","./panda-commute-BMcRkwEd.js","./handmade-reward-jhS6Ndy7.js","./niko-reward-offer-B1JFU-Ni.js","./handmade-reward-D1RqoVA1.css","./floss-bag-DhXj5KXK.js","./foam-sip-Bmr7fZyD.js","./bun-buddies-BpBLYmoZ.js","./pizza-alibi-yZMz281j.js","./pizza-alibi-4glnqS4t.css","./fish-fib-M-kbnplQ.js","./fish-fib-Bb0b5Vmy.css","./moon-snap-D7Szqj1Z.js","./moon-snap-CtlGUczn.css","./cat-nest-1VBOpKUJ.js","./penguin-curling-Cy9CyeN-.js","./daruma-strike-CWnS82y-.js","./bauble-balance-w7zqCHa6.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();const qu="modulepreload",Yu=function(i,e){return new URL(i,e).href},Ko={},We=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const s=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");r=c(t.map(d=>{if(d=Yu(d,n),d in Ko)return;Ko[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(!!n)for(let M=s.length-1;M>=0;M--){const m=s[M];if(m.href===d&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const _=document.createElement("link");if(_.rel=f?"stylesheet":qu,f||(_.as="script"),_.crossOrigin="",_.href=d,l&&_.setAttribute("nonce",l),document.head.appendChild(_),f)return new Promise((M,m)=>{_.addEventListener("load",M),_.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${d}`)))})}))}function a(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return r.then(s=>{for(const o of s||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oo="186",Ku=0,Zo=1,Zu=2,tr=1,Ac=2,$i=3,ai=0,Vt=1,Cn=2,Ln=0,nr=1,Jo=2,$o=3,Qo=4,Ju=5,Li=100,$u=101,Qu=102,ju=103,ed=104,td=200,nd=201,id=202,rd=203,Tc=204,wc=205,ad=206,sd=207,od=208,ld=209,cd=210,ud=211,dd=212,hd=213,fd=214,hs=0,fs=1,ps=2,lr=3,ms=4,gs=5,_s=6,vs=7,lo=0,pd=1,md=2,mn=0,Cc=1,Rc=2,Pc=3,co=4,Lc=5,Dc=6,Ic=7,Nc=300,si=301,Fi=302,Ca=303,Ra=304,xa=306,xs=1e3,Rn=1001,Ss=1002,Lt=1003,gd=1004,Mr=1005,kt=1006,Pa=1007,ii=1008,Xt=1009,Uc=1010,Fc=1011,cr=1012,uo=1013,_n=1014,sn=1015,vn=1016,ho=1017,fo=1018,ur=1020,Oc=35902,kc=35899,Bc=1021,zc=1022,on=1023,In=1026,ri=1027,po=1028,mo=1029,oi=1030,go=1031,_o=1033,ta=33776,na=33777,ia=33778,ra=33779,Ms=35840,ys=35841,bs=35842,Es=35843,As=36196,Ts=37492,ws=37496,Cs=37488,Rs=37489,la=37490,Ps=37491,Ls=37808,Ds=37809,Is=37810,Ns=37811,Us=37812,Fs=37813,Os=37814,ks=37815,Bs=37816,zs=37817,Gs=37818,Vs=37819,Hs=37820,Ws=37821,Xs=36492,qs=36494,Ys=36495,Ks=36283,Zs=36284,ca=36285,Js=36286,_d=3200,ua=0,vd=1,Hn="",Kt="srgb",da="srgb-linear",ha="linear",lt="srgb",La=7680,xd=519,Sd=512,Md=513,yd=514,vo=515,bd=516,Ed=517,xo=518,Ad=519,Td=35044,dv=35048,jo="300 es",pn=2e3,dr=2001;function wd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){const i=hr("canvas");return i.style.display="block",i}const el={};function tl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Gc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Gc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Gc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ni(...i){const e=i.join(" ");e in el||(el[e]=!0,Ge(...i))}function Rd(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Pd={[hs]:fs,[ps]:_s,[ms]:vs,[lr]:gs,[fs]:hs,[_s]:ps,[vs]:ms,[gs]:lr};class ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nl=1234567;const ir=Math.PI/180,fr=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function So(i,e){return(i%e+e)%e}function Ld(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Dd(i,e,t){return i!==e?(t-i)/(e-i):0}function rr(i,e,t){return(1-t)*i+t*e}function Id(i,e,t,n){return rr(i,e,1-Math.exp(-t*n))}function Nd(i,e=1){return e-Math.abs(So(i,e*2)-e)}function Ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Od(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kd(i,e){return i+Math.random()*(e-i)}function Bd(i){return i*(.5-Math.random())}function zd(i){i!==void 0&&(nl=i);let e=nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gd(i){return i*ir}function Vd(i){return i*fr}function Hd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qd(i,e,t,n,r){const a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),d=s((e+n)/2),f=a((e-n)/2),u=s((e-n)/2),p=a((n-e)/2),_=s((n-e)/2);switch(r){case"XYX":i.set(o*d,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*_,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*_,o*c);break;case"ZYZ":i.set(l*_,l*p,o*d,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const yr={DEG2RAD:ir,RAD2DEG:fr,generateUUID:ui,clamp:Qe,euclideanModulo:So,mapLinear:Ld,inverseLerp:Dd,lerp:rr,damp:Id,pingpong:Nd,smoothstep:Ud,smootherstep:Fd,randInt:Od,randFloat:kd,randFloatSpread:Bd,seededRandom:zd,degToRad:Gd,radToDeg:Vd,isPowerOfTwo:Hd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Xd,setQuaternionFromProperEuler:qd,normalize:zt,denormalize:Di},Io=class Io{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Io.prototype.isVector2=!0;let ce=Io;class Bi{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],d=n[r+2],f=n[r+3],u=a[s+0],p=a[s+1],_=a[s+2],M=a[s+3];if(f!==M||l!==u||c!==p||d!==_){let m=l*u+c*p+d*_+f*M;m<0&&(u=-u,p=-p,_=-_,M=-M,m=-m);let h=1-o;if(m<.9995){const S=Math.acos(m),T=Math.sin(S);h=Math.sin(h*S)/T,o=Math.sin(o*S)/T,l=l*h+u*o,c=c*h+p*o,d=d*h+_*o,f=f*h+M*o}else{l=l*h+u*o,c=c*h+p*o,d=d*h+_*o,f=f*h+M*o;const S=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=S,c*=S,d*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,a,s){const o=n[r],l=n[r+1],c=n[r+2],d=n[r+3],f=a[s],u=a[s+1],p=a[s+2],_=a[s+3];return e[t]=o*_+d*f+l*p-c*u,e[t+1]=l*_+d*u+c*f-o*p,e[t+2]=c*_+d*p+o*u-l*f,e[t+3]=d*_-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(r/2),f=o(a/2),u=l(n/2),p=l(r/2),_=l(a/2);switch(s){case"XYZ":this._x=u*d*f+c*p*_,this._y=c*p*f-u*d*_,this._z=c*d*_+u*p*f,this._w=c*d*f-u*p*_;break;case"YXZ":this._x=u*d*f+c*p*_,this._y=c*p*f-u*d*_,this._z=c*d*_-u*p*f,this._w=c*d*f+u*p*_;break;case"ZXY":this._x=u*d*f-c*p*_,this._y=c*p*f+u*d*_,this._z=c*d*_+u*p*f,this._w=c*d*f-u*p*_;break;case"ZYX":this._x=u*d*f-c*p*_,this._y=c*p*f+u*d*_,this._z=c*d*_-u*p*f,this._w=c*d*f+u*p*_;break;case"YZX":this._x=u*d*f+c*p*_,this._y=c*p*f+u*d*_,this._z=c*d*_-u*p*f,this._w=c*d*f-u*p*_;break;case"XZY":this._x=u*d*f-c*p*_,this._y=c*p*f-u*d*_,this._z=c*d*_+u*p*f,this._w=c*d*f+u*p*_;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=n+o+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(d-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+s*o+r*c-a*l,this._y=r*d+s*l+a*o-n*c,this._z=a*d+s*c+n*l-r*o,this._w=s*d-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const No=class No{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(il.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),d=2*(o*t-a*r),f=2*(a*n-s*t);return this.x=t+l*c+s*f-o*d,this.y=n+l*d+o*c-a*f,this.z=r+l*f+a*d-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};No.prototype.isVector3=!0;let P=No;const Da=new P,il=new Bi,Uo=class Uo{constructor(e,t,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=n,d[7]=s,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],d=n[4],f=n[7],u=n[2],p=n[5],_=n[8],M=r[0],m=r[3],h=r[6],S=r[1],T=r[4],x=r[7],A=r[2],b=r[5],C=r[8];return a[0]=s*M+o*S+l*A,a[3]=s*m+o*T+l*b,a[6]=s*h+o*x+l*C,a[1]=c*M+d*S+f*A,a[4]=c*m+d*T+f*b,a[7]=c*h+d*x+f*C,a[2]=u*M+p*S+_*A,a[5]=u*m+p*T+_*b,a[8]=u*h+p*x+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*s*d-t*o*c-n*a*d+n*o*l+r*a*c-r*s*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*s-o*c,u=o*l-d*a,p=c*a-s*l,_=t*f+n*u+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=f*M,e[1]=(r*c-d*n)*M,e[2]=(o*n-r*s)*M,e[3]=u*M,e[4]=(d*t-r*l)*M,e[5]=(r*a-o*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(s*t-n*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ia.makeScale(e,t)),this}rotate(e){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ia.makeRotation(-e)),this}translate(e,t){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ia.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uo.prototype.isMatrix3=!0;let Xe=Uo;const Ia=new Xe,rl=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),al=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){const i={enabled:!0,workingColorSpace:da,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===lt&&(r.r=Dn(r.r),r.g=Dn(r.g),r.b=Dn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===lt&&(r.r=Ui(r.r),r.g=Ui(r.g),r.b=Ui(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hn?ha:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Ni("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Ni("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[da]:{primaries:e,whitePoint:n,transfer:ha,toXYZ:rl,fromXYZ:al,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:rl,fromXYZ:al,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}const tt=Yd();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let mi;class Kd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mi===void 0&&(mi=hr("canvas")),mi.width=e.width,mi.height=e.height;const r=mi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=mi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Dn(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zd=0;class Mo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Na(r[s].image)):a.push(Na(r[s]))}else a=Na(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Jd=0;const Ua=new P;class Dt extends ci{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=Rn,r=Rn,a=kt,s=ii,o=on,l=Xt,c=Dt.DEFAULT_ANISOTROPY,d=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ui(),this.name="",this.source=new Mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ua).x}get height(){return this.source.getSize(Ua).y}get depth(){return this.source.getSize(Ua).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Ss:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Ss:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Nc;Dt.DEFAULT_ANISOTROPY=1;const Fo=class Fo{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],p=l[5],_=l[9],M=l[2],m=l[6],h=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,x=(p+1)/2,A=(h+1)/2,b=(d+u)/4,C=(f+M)/4,v=(_+m)/4;return T>x&&T>A?T<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(T),r=b/n,a=C/n):x>A?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=b/r,a=v/r):A<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(A),n=C/a,r=v/a),this.set(n,r,a,t),this}let S=Math.sqrt((m-_)*(m-_)+(f-M)*(f-M)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(f-M)/S,this.z=(u-d)/S,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fo.prototype.isVector4=!0;let mt=Fo;class $d extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},a=new Dt(r),s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Mo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends $d{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vc extends Dt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qd extends Dt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const va=class va{constructor(e,t,n,r,a,s,o,l,c,d,f,u,p,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,d,f,u,p,_,M,m)}set(e,t,n,r,a,s,o,l,c,d,f,u,p,_,M,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=a,h[5]=s,h[9]=o,h[13]=l,h[2]=c,h[6]=d,h[10]=f,h[14]=u,h[3]=p,h[7]=_,h[11]=M,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/gi.setFromMatrixColumn(e,0).length(),a=1/gi.setFromMatrixColumn(e,1).length(),s=1/gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const u=s*d,p=s*f,_=o*d,M=o*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=p+_*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=_+p*c,t[10]=s*l}else if(e.order==="YXZ"){const u=l*d,p=l*f,_=c*d,M=c*f;t[0]=u+M*o,t[4]=_*o-p,t[8]=s*c,t[1]=s*f,t[5]=s*d,t[9]=-o,t[2]=p*o-_,t[6]=M+u*o,t[10]=s*l}else if(e.order==="ZXY"){const u=l*d,p=l*f,_=c*d,M=c*f;t[0]=u-M*o,t[4]=-s*f,t[8]=_+p*o,t[1]=p+_*o,t[5]=s*d,t[9]=M-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const u=s*d,p=s*f,_=o*d,M=o*f;t[0]=l*d,t[4]=_*c-p,t[8]=u*c+M,t[1]=l*f,t[5]=M*c+u,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const u=s*l,p=s*c,_=o*l,M=o*c;t[0]=l*d,t[4]=M-u*f,t[8]=_*f+p,t[1]=f,t[5]=s*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*f+_,t[10]=u-M*f}else if(e.order==="XZY"){const u=s*l,p=s*c,_=o*l,M=o*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+M,t[5]=s*d,t[9]=p*f-_,t[2]=_*f-p,t[6]=o*d,t[10]=M*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jd,e,eh)}lookAt(e,t,n){const r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),kn.crossVectors(n,Ht),kn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),kn.crossVectors(n,Ht)),kn.normalize(),br.crossVectors(Ht,kn),r[0]=kn.x,r[4]=br.x,r[8]=Ht.x,r[1]=kn.y,r[5]=br.y,r[9]=Ht.y,r[2]=kn.z,r[6]=br.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],d=n[1],f=n[5],u=n[9],p=n[13],_=n[2],M=n[6],m=n[10],h=n[14],S=n[3],T=n[7],x=n[11],A=n[15],b=r[0],C=r[4],v=r[8],w=r[12],R=r[1],D=r[5],B=r[9],N=r[13],I=r[2],z=r[6],q=r[10],Y=r[14],ie=r[3],W=r[7],J=r[11],ne=r[15];return a[0]=s*b+o*R+l*I+c*ie,a[4]=s*C+o*D+l*z+c*W,a[8]=s*v+o*B+l*q+c*J,a[12]=s*w+o*N+l*Y+c*ne,a[1]=d*b+f*R+u*I+p*ie,a[5]=d*C+f*D+u*z+p*W,a[9]=d*v+f*B+u*q+p*J,a[13]=d*w+f*N+u*Y+p*ne,a[2]=_*b+M*R+m*I+h*ie,a[6]=_*C+M*D+m*z+h*W,a[10]=_*v+M*B+m*q+h*J,a[14]=_*w+M*N+m*Y+h*ne,a[3]=S*b+T*R+x*I+A*ie,a[7]=S*C+T*D+x*z+A*W,a[11]=S*v+T*B+x*q+A*J,a[15]=S*w+T*N+x*Y+A*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],p=e[14],_=e[3],M=e[7],m=e[11],h=e[15],S=l*p-c*u,T=o*p-c*f,x=o*u-l*f,A=s*p-c*d,b=s*u-l*d,C=s*f-o*d;return t*(M*S-m*T+h*x)-n*(_*S-m*A+h*b)+r*(_*T-M*A+h*C)-a*(_*x-M*b+m*C)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(s*d-o*c)-n*(a*d-o*l)+r*(a*c-s*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],p=e[11],_=e[12],M=e[13],m=e[14],h=e[15],S=t*o-n*s,T=t*l-r*s,x=t*c-a*s,A=n*l-r*o,b=n*c-a*o,C=r*c-a*l,v=d*M-f*_,w=d*m-u*_,R=d*h-p*_,D=f*m-u*M,B=f*h-p*M,N=u*h-p*m,I=S*N-T*B+x*D+A*R-b*w+C*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/I;return e[0]=(o*N-l*B+c*D)*z,e[1]=(r*B-n*N-a*D)*z,e[2]=(M*C-m*b+h*A)*z,e[3]=(u*b-f*C-p*A)*z,e[4]=(l*R-s*N-c*w)*z,e[5]=(t*N-r*R+a*w)*z,e[6]=(m*x-_*C-h*T)*z,e[7]=(d*C-u*x+p*T)*z,e[8]=(s*B-o*R+c*v)*z,e[9]=(n*R-t*B-a*v)*z,e[10]=(_*b-M*x+h*S)*z,e[11]=(f*x-d*b-p*S)*z,e[12]=(o*w-s*D-l*v)*z,e[13]=(t*D-n*w+r*v)*z,e[14]=(M*T-_*A-m*S)*z,e[15]=(d*A-f*T+u*S)*z,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,d=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+n,d*l-r*s,0,c*l-r*o,d*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,d=s+s,f=o+o,u=a*c,p=a*d,_=a*f,M=s*d,m=s*f,h=o*f,S=l*c,T=l*d,x=l*f,A=n.x,b=n.y,C=n.z;return r[0]=(1-(M+h))*A,r[1]=(p+x)*A,r[2]=(_-T)*A,r[3]=0,r[4]=(p-x)*b,r[5]=(1-(u+h))*b,r[6]=(m+S)*b,r[7]=0,r[8]=(_+T)*C,r[9]=(m-S)*C,r[10]=(1-(u+M))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=gi.set(r[0],r[1],r[2]).length();const o=gi.set(r[4],r[5],r[6]).length(),l=gi.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Jt.copy(this);const c=1/s,d=1/o,f=1/l;return Jt.elements[0]*=c,Jt.elements[1]*=c,Jt.elements[2]*=c,Jt.elements[4]*=d,Jt.elements[5]*=d,Jt.elements[6]*=d,Jt.elements[8]*=f,Jt.elements[9]*=f,Jt.elements[10]*=f,t.setFromRotationMatrix(Jt),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=pn,l=!1){const c=this.elements,d=2*a/(t-e),f=2*a/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r);let _,M;if(l)_=a/(s-a),M=s*a/(s-a);else if(o===pn)_=-(s+a)/(s-a),M=-2*s*a/(s-a);else if(o===dr)_=-s/(s-a),M=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=pn,l=!1){const c=this.elements,d=2/(t-e),f=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r);let _,M;if(l)_=1/(s-a),M=s/(s-a);else if(o===pn)_=-2/(s-a),M=-(s+a)/(s-a);else if(o===dr)_=-1/(s-a),M=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};va.prototype.isMatrix4=!0;let ct=va;const gi=new P,Jt=new ct,jd=new P(0,0,0),eh=new P(1,1,1),kn=new P,br=new P,Ht=new P,sl=new ct,ol=new Bi;class Nn{constructor(e=0,t=0,n=0,r=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],d=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ol.setFromEuler(this),this.setFromQuaternion(ol,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class yo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let th=0;const ll=new P,_i=new Bi,Mn=new ct,Er=new P,Vi=new P,nh=new P,ih=new Bi,cl=new P(1,0,0),ul=new P(0,1,0),dl=new P(0,0,1),hl={type:"added"},rh={type:"removed"},vi={type:"childadded",child:null},Fa={type:"childremoved",child:null};class bt extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new P,t=new Nn,n=new Bi,r=new P(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new Xe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(cl,e)}rotateY(e){return this.rotateOnAxis(ul,e)}rotateZ(e){return this.rotateOnAxis(dl,e)}translateOnAxis(e,t){return ll.copy(e).applyQuaternion(this.quaternion),this.position.add(ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cl,e)}translateY(e){return this.translateOnAxis(ul,e)}translateZ(e){return this.translateOnAxis(dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(Vi,Er,this.up):Mn.lookAt(Er,Vi,this.up),this.quaternion.setFromRotationMatrix(Mn),r&&(Mn.extractRotation(r.matrixWorld),_i.setFromRotationMatrix(Mn),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hl),vi.child=e,this.dispatchEvent(vi),vi.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rh),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hl),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,e,nh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,ih,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),d=s(e.images),f=s(e.shapes),u=s(e.skeletons),p=s(e.animations),_=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=r,n;function s(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bt.DEFAULT_UP=new P(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ar extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ah={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),h=this._getHandJoint(c,M);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ah)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ar;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function ka(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=So(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=ka(s,a,e+1/3),this.g=ka(s,a,e),this.b=ka(s,a,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Kt){function n(a){a!==void 0&&parseFloat(a)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const n=Hc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return tt.workingToColorSpace(Ut.copy(this),e),Math.round(Qe(Ut.r*255,0,255))*65536+Math.round(Qe(Ut.g*255,0,255))*256+Math.round(Qe(Ut.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ut.copy(this),t);const n=Ut.r,r=Ut.g,a=Ut.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let l,c;const d=(o+s)/2;if(o===s)l=0,c=0;else{const f=s-o;switch(c=d<=.5?f/(s+o):f/(2-s-o),s){case n:l=(r-a)/f+(r<a?6:0);break;case r:l=(a-n)/f+2;break;case a:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Kt){tt.workingToColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,r=Ut.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Tr);const n=rr(Bn.h,Tr.h,t),r=rr(Bn.s,Tr.s,t),a=rr(Bn.l,Tr.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new qe;qe.NAMES=Hc;class Wc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new Wc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xc extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const $t=new P,yn=new P,Ba=new P,bn=new P,xi=new P,Si=new P,fl=new P,za=new P,Ga=new P,Va=new P,Ha=new mt,Wa=new mt,Xa=new mt;class an{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$t.subVectors(e,t),r.cross($t);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){$t.subVectors(r,t),yn.subVectors(n,t),Ba.subVectors(e,t);const s=$t.dot($t),o=$t.dot(yn),l=$t.dot(Ba),c=yn.dot(yn),d=yn.dot(Ba),f=s*c-o*o;if(f===0)return a.set(0,0,0),null;const u=1/f,p=(c*l-o*d)*u,_=(s*d-o*l)*u;return a.set(1-p-_,_,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,bn.x),l.addScaledVector(s,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return Ha.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ha.fromBufferAttribute(e,t),Wa.fromBufferAttribute(e,n),Xa.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ha,a.x),s.addScaledVector(Wa,a.y),s.addScaledVector(Xa,a.z),s}static isFrontFacing(e,t,n,r){return $t.subVectors(n,t),yn.subVectors(e,t),$t.cross(yn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $t.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),$t.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return an.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,o;xi.subVectors(r,n),Si.subVectors(a,n),za.subVectors(e,n);const l=xi.dot(za),c=Si.dot(za);if(l<=0&&c<=0)return t.copy(n);Ga.subVectors(e,r);const d=xi.dot(Ga),f=Si.dot(Ga);if(d>=0&&f<=d)return t.copy(r);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return s=l/(l-d),t.copy(n).addScaledVector(xi,s);Va.subVectors(e,a);const p=xi.dot(Va),_=Si.dot(Va);if(_>=0&&p<=_)return t.copy(a);const M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Si,o);const m=d*_-p*f;if(m<=0&&f-d>=0&&p-_>=0)return fl.subVectors(a,r),o=(f-d)/(f-d+(p-_)),t.copy(r).addScaledVector(fl,o);const h=1/(m+M+u);return s=M*h,o=u*h,t.copy(n).addScaledVector(xi,s).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class di{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Qt):Qt.fromBufferAttribute(a,s),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hi),Cr.subVectors(this.max,Hi),Mi.subVectors(e.a,Hi),yi.subVectors(e.b,Hi),bi.subVectors(e.c,Hi),zn.subVectors(yi,Mi),Gn.subVectors(bi,yi),Zn.subVectors(Mi,bi);let t=[0,-zn.z,zn.y,0,-Gn.z,Gn.y,0,-Zn.z,Zn.y,zn.z,0,-zn.x,Gn.z,0,-Gn.x,Zn.z,0,-Zn.x,-zn.y,zn.x,0,-Gn.y,Gn.x,0,-Zn.y,Zn.x,0];return!qa(t,Mi,yi,bi,Cr)||(t=[1,0,0,0,1,0,0,0,1],!qa(t,Mi,yi,bi,Cr))?!1:(Rr.crossVectors(zn,Gn),t=[Rr.x,Rr.y,Rr.z],qa(t,Mi,yi,bi,Cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const En=[new P,new P,new P,new P,new P,new P,new P,new P],Qt=new P,wr=new di,Mi=new P,yi=new P,bi=new P,zn=new P,Gn=new P,Zn=new P,Hi=new P,Cr=new P,Rr=new P,Jn=new P;function qa(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Jn.fromArray(i,a);const o=r.x*Math.abs(Jn.x)+r.y*Math.abs(Jn.y)+r.z*Math.abs(Jn.z),l=e.dot(Jn),c=t.dot(Jn),d=n.dot(Jn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Mt=new P,Pr=new ce;let sh=0;class gn extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),r=zt(r,this.array),a=zt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class qc extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yc extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ye extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const oh=new di,Wi=new P,Ya=new P;class hi{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):oh.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wi.subVectors(e,this.center);const t=Wi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Wi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wi.copy(e.center).add(Ya)),this.expandByPoint(Wi.copy(e.center).sub(Ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let lh=0;const Yt=new ct,Ka=new bt,Ei=new P,Wt=new di,Xi=new di,Tt=new P;class _t extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wd(e)?Yc:qc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Xe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,n){return Yt.makeTranslation(e,t,n),this.applyMatrix4(Yt),this}scale(e,t,n){return Yt.makeScale(e,t,n),this.applyMatrix4(Yt),this}lookAt(e){return Ka.lookAt(e),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ye(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];Wt.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Xi.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Wt.min,Xi.min),Wt.expandByPoint(Tt),Tt.addVectors(Wt.max,Xi.max),Wt.expandByPoint(Tt)):(Wt.expandByPoint(Xi.min),Wt.expandByPoint(Xi.max))}Wt.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Tt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Tt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Tt.fromBufferAttribute(o,c),l&&(Ei.fromBufferAttribute(e,c),Tt.add(Ei)),r=Math.max(r,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new P,l[v]=new P;const c=new P,d=new P,f=new P,u=new ce,p=new ce,_=new ce,M=new P,m=new P;function h(v,w,R){c.fromBufferAttribute(n,v),d.fromBufferAttribute(n,w),f.fromBufferAttribute(n,R),u.fromBufferAttribute(a,v),p.fromBufferAttribute(a,w),_.fromBufferAttribute(a,R),d.sub(c),f.sub(c),p.sub(u),_.sub(u);const D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(M.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(D),o[v].add(M),o[w].add(M),o[R].add(M),l[v].add(m),l[w].add(m),l[R].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let v=0,w=S.length;v<w;++v){const R=S[v],D=R.start,B=R.count;for(let N=D,I=D+B;N<I;N+=3)h(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const T=new P,x=new P,A=new P,b=new P;function C(v){A.fromBufferAttribute(r,v),b.copy(A);const w=o[v];T.copy(w),T.sub(A.multiplyScalar(A.dot(w))).normalize(),x.crossVectors(b,w);const D=x.dot(l[v])<0?-1:1;s.setXYZW(v,T.x,T.y,T.z,D)}for(let v=0,w=S.length;v<w;++v){const R=S[v],D=R.start,B=R.count;for(let N=D,I=D+B;N<I;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const r=new P,a=new P,s=new P,o=new P,l=new P,c=new P,d=new P,f=new P;if(e)for(let u=0,p=e.count;u<p;u+=3){const _=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,M),s.fromBufferAttribute(t,m),d.subVectors(s,a),f.subVectors(r,a),d.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),d.subVectors(s,a),f.subVectors(r,a),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,f=o.normalized,u=new c.constructor(l.length*d);let p=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*d;for(let h=0;h<d;h++)u[_++]=c[p++]}return new gn(u,d,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _t,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,f=c.length;d<f;d++){const u=c[d],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],f=a[c];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,d=s.length;c<d;c++){const f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Za=new P,ch=new P,uh=new Xe;class Tn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Za.subVectors(n,t).cross(ch.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Za),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||uh.getNormalMatrix(e),r=this.coplanarPoint(Za).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let dh=0;class Yn extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=nr,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=wc,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const An=new P,Ja=new P,Lr=new P,Dr=new P;class Sa{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ja.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(Ja);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Lr),o=Dr.dot(this.direction),l=-Dr.dot(Lr),c=Dr.lengthSq(),d=Math.abs(1-s*s);let f,u,p,_;if(d>0)if(f=s*l-o,u=s*o-l,_=a*d,f>=0)if(u>=-_)if(u<=_){const M=1/d;f*=M,u*=M,p=f*(f+s*u+2*o)+u*(s*f+u+2*l)+c}else u=a,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-s*a+o)),u=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(f=Math.max(0,-(s*a+o)),u=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+u*(u+2*l)+c);else u=s>0?-a:a,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ja).addScaledVector(Lr,u),p}intersectSphere(e,t){if(e.radius<0)return null;An.subVectors(e.center,this.origin);const n=An.dot(this.direction),r=An.dot(An)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,r,a){const s=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=e.x-s.x,u=e.y-s.y,p=e.z-s.z,_=t.x-s.x,M=t.y-s.y,m=t.z-s.z,h=n.x-s.x,S=n.y-s.y,T=n.z-s.z,x=Math.abs(l),A=Math.abs(c),b=Math.abs(d);let C,v,w,R,D,B,N,I,z,q,Y,ie;if(x>=A&&x>=b?(w=l,B=f,z=_,ie=h,l>=0?(C=c,v=d,R=u,D=p,N=M,I=m,q=S,Y=T):(C=d,v=c,R=p,D=u,N=m,I=M,q=T,Y=S)):A>=b?(w=c,B=u,z=M,ie=S,c>=0?(C=d,v=l,R=p,D=f,N=m,I=_,q=T,Y=h):(C=l,v=d,R=f,D=p,N=_,I=m,q=h,Y=T)):(w=d,B=p,z=m,ie=T,d>=0?(C=l,v=c,R=f,D=u,N=_,I=M,q=h,Y=S):(C=c,v=l,R=u,D=f,N=M,I=_,q=S,Y=h)),w===0)return null;const W=C/w,J=v/w,ne=1/w,we=R-W*B,he=D-J*B,Ze=N-W*z,He=I-J*z,je=q-W*ie,K=Y-J*ie,$=je*He-K*Ze,fe=we*K-he*je,ke=Ze*he-He*we;if(r){if($<0||fe<0||ke<0)return null}else if(($<0||fe<0||ke<0)&&($>0||fe>0||ke>0))return null;const Me=$+fe+ke;if(Me===0)return null;const Oe=ne*($*B+fe*z+ke*ie);return(Me>0?Oe<0:Oe>0)?null:this.at(Oe/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kc extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pl=new ct,$n=new Sa,Ir=new hi,ml=new P,Nr=new P,Ur=new P,Fr=new P,$a=new P,Or=new P,gl=new P,kr=new P;class Rt extends bt{constructor(e=new _t,t=new Kc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Or.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],f=a[l];d!==0&&($a.fromBufferAttribute(f,e),s?Or.addScaledVector($a,d):Or.addScaledVector($a.sub(t),d))}t.add(Or)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(a),$n.copy(e.ray).recast(e.near),!(Ir.containsPoint($n.origin)===!1&&($n.intersectSphere(Ir,ml)===null||$n.origin.distanceToSquared(ml)>(e.far-e.near)**2))&&(pl.copy(a).invert(),$n.copy(e.ray).applyMatrix4(pl),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,M=u.length;_<M;_++){const m=u[_],h=s[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,A=T;x<A;x+=3){const b=o.getX(x),C=o.getX(x+1),v=o.getX(x+2);r=Br(this,h,e,n,c,d,f,b,C,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=_,h=M;m<h;m+=3){const S=o.getX(m),T=o.getX(m+1),x=o.getX(m+2);r=Br(this,s,e,n,c,d,f,S,T,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,M=u.length;_<M;_++){const m=u[_],h=s[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,A=T;x<A;x+=3){const b=x,C=x+1,v=x+2;r=Br(this,h,e,n,c,d,f,b,C,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=_,h=M;m<h;m+=3){const S=m,T=m+1,x=m+2;r=Br(this,s,e,n,c,d,f,S,T,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function hh(i,e,t,n,r,a,s,o){let l;if(e.side===Vt?l=n.intersectTriangle(s,a,r,!0,o):l=n.intersectTriangle(r,a,s,e.side===ai,o),l===null)return null;kr.copy(o),kr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(kr);return c<t.near||c>t.far?null:{distance:c,point:kr.clone(),object:i}}function Br(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,Nr),i.getVertexPosition(l,Ur),i.getVertexPosition(c,Fr);const d=hh(i,e,t,n,Nr,Ur,Fr,gl);if(d){const f=new P;an.getBarycoord(gl,Nr,Ur,Fr,f),r&&(d.uv=an.getInterpolatedAttribute(r,o,l,c,f,new ce)),a&&(d.uv1=an.getInterpolatedAttribute(a,o,l,c,f,new ce)),s&&(d.normal=an.getInterpolatedAttribute(s,o,l,c,f,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new P,materialIndex:0};an.getNormal(Nr,Ur,Fr,u.normal),d.face=u,d.barycoord=f}return d}class Zc extends Dt{constructor(e=null,t=1,n=1,r,a,s,o,l,c=Lt,d=Lt,f,u){super(null,s,o,l,c,d,r,a,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l extends gn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ai=new ct,vl=new ct,zr=[],xl=new di,fh=new ct,qi=new Rt,Yi=new hi;class ph extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,fh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ai),xl.copy(e.boundingBox).applyMatrix4(Ai),this.boundingBox.union(xl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ai),Yi.copy(e.boundingSphere).applyMatrix4(Ai),this.boundingSphere.union(Yi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,s=e*a+1;for(let o=0;o<n.length;o++)n[o]=r[s+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(qi.geometry=this.geometry,qi.material=this.material,qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yi.copy(this.boundingSphere),Yi.applyMatrix4(n),e.ray.intersectsSphere(Yi)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ai),vl.multiplyMatrices(n,Ai),qi.matrixWorld=vl,qi.raycast(e,zr);for(let s=0,o=zr.length;s<o;s++){const l=zr[s];l.instanceId=a,l.object=this,t.push(l)}zr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zc(new Float32Array(r*this.count),r,this.count,po,sn));const a=this.morphTexture.source.data.data;let s=0;for(let c=0;c<n.length;c++)s+=n[c];const o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qn=new hi,mh=new ce(.5,.5),Gr=new P;class bo{constructor(e=new Tn,t=new Tn,n=new Tn,r=new Tn,a=new Tn,s=new Tn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],d=a[4],f=a[5],u=a[6],p=a[7],_=a[8],M=a[9],m=a[10],h=a[11],S=a[12],T=a[13],x=a[14],A=a[15];if(r[0].setComponents(c-s,p-d,h-_,A-S).normalize(),r[1].setComponents(c+s,p+d,h+_,A+S).normalize(),r[2].setComponents(c+o,p+f,h+M,A+T).normalize(),r[3].setComponents(c-o,p-f,h-M,A-T).normalize(),n)r[4].setComponents(l,u,m,x).normalize(),r[5].setComponents(c-l,p-u,h-m,A-x).normalize();else if(r[4].setComponents(c-l,p-u,h-m,A-x).normalize(),t===pn)r[5].setComponents(c+l,p+u,h+m,A+x).normalize();else if(t===dr)r[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);const t=mh.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Gr.x=r.normal.x>0?e.max.x:e.min.x,Gr.y=r.normal.y>0?e.max.y:e.min.y,Gr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gh extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const fa=new P,pa=new P,Sl=new ct,Ki=new Sa,Vr=new hi,Qa=new P,Ml=new P;class _h extends bt{constructor(e=new _t,t=new gh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)fa.fromBufferAttribute(t,r-1),pa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=fa.distanceTo(pa);e.setAttribute("lineDistance",new Ye(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Vr.radius+=a,e.ray.intersectsSphere(Vr)===!1)return;Sl.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Sl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const p=Math.max(0,s.start),_=Math.min(d.count,s.start+s.count);for(let M=p,m=_-1;M<m;M+=c){const h=d.getX(M),S=d.getX(M+1),T=Hr(this,e,Ki,l,h,S,M);T&&t.push(T)}if(this.isLineLoop){const M=d.getX(_-1),m=d.getX(p),h=Hr(this,e,Ki,l,M,m,_-1);h&&t.push(h)}}else{const p=Math.max(0,s.start),_=Math.min(u.count,s.start+s.count);for(let M=p,m=_-1;M<m;M+=c){const h=Hr(this,e,Ki,l,M,M+1,M);h&&t.push(h)}if(this.isLineLoop){const M=Hr(this,e,Ki,l,_-1,p,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Hr(i,e,t,n,r,a,s){const o=i.geometry.attributes.position;if(fa.fromBufferAttribute(o,r),pa.fromBufferAttribute(o,a),t.distanceSqToSegment(fa,pa,Qa,Ml)>n)return;Qa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Qa);if(!(c<e.near||c>e.far))return{distance:c,point:Ml.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const yl=new P,bl=new P;class hv extends _h{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)yl.fromBufferAttribute(t,r),bl.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+yl.distanceTo(bl);e.setAttribute("lineDistance",new Ye(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vh extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const El=new ct,$s=new Sa,Wr=new hi,Xr=new P;class fv extends bt{constructor(e=new _t,t=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Wr.radius+=a,e.ray.intersectsSphere(Wr)===!1)return;El.copy(r).invert(),$s.copy(e.ray).applyMatrix4(El);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let _=u,M=p;_<M;_++){const m=c.getX(_);Xr.fromBufferAttribute(f,m),Al(Xr,m,l,r,e,t,this)}}else{const u=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let _=u,M=p;_<M;_++)Xr.fromBufferAttribute(f,_),Al(Xr,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Al(i,e,t,n,r,a,s){const o=$s.distanceSqToPoint(i);if(o<t){const l=new P;$s.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class Jc extends Dt{constructor(e=[],t=si,n,r,a,s,o,l,c,d){super(e,t,n,r,a,s,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pv extends Dt{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pr extends Dt{constructor(e,t,n=_n,r,a,s,o=Lt,l=Lt,c,d=In,f=1){if(d!==In&&d!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,r,a,s,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class xh extends pr{constructor(e,t=_n,n=si,r,a,s=Lt,o=Lt,l,c=In){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,r,a,s,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $c extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zi extends _t{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],d=[],f=[];let u=0,p=0;_("z","y","x",-1,-1,n,t,e,s,a,0),_("z","y","x",1,-1,n,t,-e,s,a,1),_("x","z","y",1,1,e,n,t,r,s,2),_("x","z","y",1,-1,e,n,-t,r,s,3),_("x","y","z",1,-1,e,t,n,r,a,4),_("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function _(M,m,h,S,T,x,A,b,C,v,w){const R=x/C,D=A/v,B=x/2,N=A/2,I=b/2,z=C+1,q=v+1;let Y=0,ie=0;const W=new P;for(let J=0;J<q;J++){const ne=J*D-N;for(let we=0;we<z;we++){const he=we*R-B;W[M]=he*S,W[m]=ne*T,W[h]=I,c.push(W.x,W.y,W.z),W[M]=0,W[m]=0,W[h]=b>0?1:-1,d.push(W.x,W.y,W.z),f.push(we/C),f.push(1-J/v),Y+=1}}for(let J=0;J<v;J++)for(let ne=0;ne<C;ne++){const we=u+ne+z*J,he=u+ne+z*(J+1),Ze=u+(ne+1)+z*(J+1),He=u+(ne+1)+z*J;l.push(we,he,He),l.push(he,Ze,He),ie+=6}o.addGroup(p,ie,w),p+=ie,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Qc extends _t{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));const s=[],o=[],l=[],c=[],d=t/2,f=Math.PI/2*e,u=t,p=2*f+u,_=n*2+a,M=r+1,m=new P,h=new P;for(let S=0;S<=_;S++){let T=0,x=0,A=0,b=0;if(S<=n){const w=S/n,R=w*Math.PI/2;x=-d-e*Math.cos(R),A=e*Math.sin(R),b=-e*Math.cos(R),T=w*f}else if(S<=n+a){const w=(S-n)/a;x=-d+w*t,A=e,b=0,T=f+w*u}else{const w=(S-n-a)/n,R=w*Math.PI/2;x=d+e*Math.sin(R),A=e*Math.cos(R),b=e*Math.sin(R),T=f+u+w*f}const C=Math.max(0,Math.min(1,T/p));let v=0;S===0?v=.5/r:S===_&&(v=-.5/r);for(let w=0;w<=r;w++){const R=w/r,D=R*Math.PI*2,B=Math.sin(D),N=Math.cos(D);h.x=-A*N,h.y=x,h.z=A*B,o.push(h.x,h.y,h.z),m.set(-A*N,b,A*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+v,C)}if(S>0){const w=(S-1)*M;for(let R=0;R<r;R++){const D=w+R,B=w+R+1,N=S*M+R,I=S*M+R+1;s.push(D,B,N),s.push(B,I,N)}}}this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class jc extends _t{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const a=[],s=[],o=[],l=[],c=new P,d=new ce;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const p=n+f/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(s[u]/e+1)/2,d.y=(s[u+1]/e+1)/2,l.push(d.x,d.y)}for(let f=1;f<=t;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Eo extends _t{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),a=Math.floor(a);const d=[],f=[],u=[],p=[];let _=0;const M=[],m=n/2;let h=0;S(),s===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(p,2));function S(){const x=new P,A=new P;let b=0;const C=(t-e)/n;for(let v=0;v<=a;v++){const w=[],R=v/a,D=R*(t-e)+e;for(let B=0;B<=r;B++){const N=B/r,I=N*l+o,z=Math.sin(I),q=Math.cos(I);A.x=D*z,A.y=-R*n+m,A.z=D*q,f.push(A.x,A.y,A.z),x.set(z,C,q).normalize(),u.push(x.x,x.y,x.z),p.push(N,1-R),w.push(_++)}M.push(w)}for(let v=0;v<r;v++)for(let w=0;w<a;w++){const R=M[w][v],D=M[w+1][v],B=M[w+1][v+1],N=M[w][v+1];(e>0||w!==0)&&(d.push(R,D,N),b+=3),(t>0||w!==a-1)&&(d.push(D,B,N),b+=3)}c.addGroup(h,b,0),h+=b}function T(x){const A=_,b=new ce,C=new P;let v=0;const w=x===!0?e:t,R=x===!0?1:-1;for(let B=1;B<=r;B++)f.push(0,m*R,0),u.push(0,R,0),p.push(.5,.5),_++;const D=_;for(let B=0;B<=r;B++){const I=B/r*l+o,z=Math.cos(I),q=Math.sin(I);C.x=w*q,C.y=m*R,C.z=w*z,f.push(C.x,C.y,C.z),u.push(0,R,0),b.x=z*.5+.5,b.y=q*.5*R+.5,p.push(b.x,b.y),_++}for(let B=0;B<r;B++){const N=A+B,I=D+B;x===!0?d.push(I,I+1,N):d.push(I+1,I,N),v+=3}c.addGroup(h,v,x===!0?1:2),h+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class eu extends Eo{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new eu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vr extends _t{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const a=[],s=[];o(r),c(n),d(),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(a.slice(),3)),this.setAttribute("uv",new Ye(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const T=new P,x=new P,A=new P;for(let b=0;b<t.length;b+=3)p(t[b+0],T),p(t[b+1],x),p(t[b+2],A),l(T,x,A,S)}function l(S,T,x,A){const b=A+1,C=[];for(let v=0;v<=b;v++){C[v]=[];const w=S.clone().lerp(x,v/b),R=T.clone().lerp(x,v/b),D=b-v;for(let B=0;B<=D;B++)B===0&&v===b?C[v][B]=w:C[v][B]=w.clone().lerp(R,B/D)}for(let v=0;v<b;v++)for(let w=0;w<2*(b-v)-1;w++){const R=Math.floor(w/2);w%2===0?(u(C[v][R+1]),u(C[v+1][R]),u(C[v][R])):(u(C[v][R+1]),u(C[v+1][R+1]),u(C[v+1][R]))}}function c(S){const T=new P;for(let x=0;x<a.length;x+=3)T.x=a[x+0],T.y=a[x+1],T.z=a[x+2],T.normalize().multiplyScalar(S),a[x+0]=T.x,a[x+1]=T.y,a[x+2]=T.z}function d(){const S=new P;for(let T=0;T<a.length;T+=3){S.x=a[T+0],S.y=a[T+1],S.z=a[T+2];const x=m(S)/2/Math.PI+.5,A=h(S)/Math.PI+.5;s.push(x,1-A)}_(),f()}function f(){for(let S=0;S<s.length;S+=6){const T=s[S+0],x=s[S+2],A=s[S+4],b=Math.max(T,x,A),C=Math.min(T,x,A);b>.9&&C<.1&&(T<.2&&(s[S+0]+=1),x<.2&&(s[S+2]+=1),A<.2&&(s[S+4]+=1))}}function u(S){a.push(S.x,S.y,S.z)}function p(S,T){const x=S*3;T.x=e[x+0],T.y=e[x+1],T.z=e[x+2]}function _(){const S=new P,T=new P,x=new P,A=new P,b=new ce,C=new ce,v=new ce;for(let w=0,R=0;w<a.length;w+=9,R+=6){S.set(a[w+0],a[w+1],a[w+2]),T.set(a[w+3],a[w+4],a[w+5]),x.set(a[w+6],a[w+7],a[w+8]),b.set(s[R+0],s[R+1]),C.set(s[R+2],s[R+3]),v.set(s[R+4],s[R+5]),A.copy(S).add(T).add(x).divideScalar(3);const D=m(A);M(b,R+0,S,D),M(C,R+2,T,D),M(v,R+4,x,D)}}function M(S,T,x,A){A<0&&S.x===1&&(s[T]=S.x-1),x.x===0&&x.z===0&&(s[T]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function h(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.vertices,e.indices,e.radius,e.detail)}}class tu extends vr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tu(e.radius,e.detail)}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const a=n.length;let s;t?s=t:s=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-s,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===s)return r/(a-1);const d=n[r],u=n[r+1]-d,p=(s-d)/u;return(r+p)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);const s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ce:new P);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new P,r=[],a=[],s=[],o=new P,l=new ct;for(let p=0;p<=e;p++){const _=p/e;r[p]=this.getTangentAt(_,new P)}a[0]=new P,s[0]=new P;let c=Number.MAX_VALUE;const d=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Qe(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,_))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(Qe(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let _=1;_<=e;_++)a[_].applyMatrix4(l.makeRotationAxis(r[_],p*_)),s[_].crossVectors(r[_],a[_])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ao extends Sn{constructor(e=0,t=0,n=1,r=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){const n=t,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*f+this.aX,c=u*f+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sh extends Ao{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}}function To(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,d,f){let u=(s-a)/c-(o-a)/(c+d)+(o-s)/d,p=(o-s)/d-(l-s)/(d+f)+(l-o)/f;u*=d,p*=d,r(s,o,u,p)},calc:function(a){const s=a*a,o=s*a;return i+e*a+t*s+n*o}}}const Tl=new P,wl=new P,ja=new To,es=new To,ts=new To;class Mh extends Sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new P){const n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e;let o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=r[(o-1)%a]:(wl.subVectors(r[0],r[1]).add(r[0]),c=wl);const f=r[o%a],u=r[(o+1)%a];if(this.closed||o+2<a?d=r[(o+2)%a]:(Tl.subVectors(r[a-1],r[a-2]).add(r[a-1]),d=Tl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p);M<1e-4&&(M=1),_<1e-4&&(_=M),m<1e-4&&(m=M),ja.initNonuniformCatmullRom(c.x,f.x,u.x,d.x,_,M,m),es.initNonuniformCatmullRom(c.y,f.y,u.y,d.y,_,M,m),ts.initNonuniformCatmullRom(c.z,f.z,u.z,d.z,_,M,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,f.x,u.x,d.x,this.tension),es.initCatmullRom(c.y,f.y,u.y,d.y,this.tension),ts.initCatmullRom(c.z,f.z,u.z,d.z,this.tension));return n.set(ja.calc(l),es.calc(l),ts.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Cl(i,e,t,n,r){const a=(n-e)*.5,s=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+s)*l+(-3*t+3*n-2*a-s)*o+a*i+t}function yh(i,e){const t=1-i;return t*t*e}function bh(i,e){return 2*(1-i)*i*e}function Eh(i,e){return i*i*e}function ar(i,e,t,n){return yh(i,e)+bh(i,t)+Eh(i,n)}function Ah(i,e){const t=1-i;return t*t*t*e}function Th(i,e){const t=1-i;return 3*t*t*i*e}function wh(i,e){return 3*(1-i)*i*i*e}function Ch(i,e){return i*i*i*e}function sr(i,e,t,n,r){return Ah(i,e)+Th(i,t)+wh(i,n)+Ch(i,r)}class nu extends Sn{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){const n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(sr(e,r.x,a.x,s.x,o.x),sr(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Rh extends Sn{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){const n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(sr(e,r.x,a.x,s.x,o.x),sr(e,r.y,a.y,s.y,o.y),sr(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class iu extends Sn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ph extends Sn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ru extends Sn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ar(e,r.x,a.x,s.x),ar(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends Sn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ar(e,r.x,a.x,s.x),ar(e,r.y,a.y,s.y),ar(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class su extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],d=r[s>r.length-2?r.length-1:s+1],f=r[s>r.length-3?r.length-1:s+2];return n.set(Cl(o,l.x,c.x,d.x,f.x),Cl(o,l.y,c.y,d.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var ma=Object.freeze({__proto__:null,ArcCurve:Sh,CatmullRomCurve3:Mh,CubicBezierCurve:nu,CubicBezierCurve3:Rh,EllipseCurve:Ao,LineCurve:iu,LineCurve3:Ph,QuadraticBezierCurve:ru,QuadraticBezierCurve3:au,SplineCurve:su});class Lh extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=n){const s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,a=this.curves;r<a.length;r++){const s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new ma[r.type]().fromJSON(r))}return this}}class Rl extends Lh{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new iu(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const a=new ru(this.currentPoint.clone(),new ce(e,t),new ce(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){const o=new nu(this.currentPoint.clone(),new ce(e,t),new ce(n,r),new ce(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new su(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){const c=new Ao(e,t,n,r,a,s,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ou extends Rl{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Rl().fromJSON(r))}return this}}function Dh(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let a=lu(i,0,r,t,!0);const s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=Oh(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let d=o,f=l;for(let u=t;u<r;u+=t){const p=i[u],_=i[u+1];p<o&&(o=p),_<l&&(l=_),p>d&&(d=p),_>f&&(f=_)}c=Math.max(d-o,f-l),c=c!==0?32767/c:0}return mr(a,s,t,o,l,c,0),s}function lu(i,e,t,n,r){let a;if(r===Kh(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Pl(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Pl(s/n|0,i[s],i[s+1],a);return a&&Oi(a,a.next)&&(_r(a),a=a.next),a}function li(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Oi(t,t.next)||gt(t.prev,t,t.next)===0)){if(_r(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mr(i,e,t,n,r,a,s){if(!i)return;!s&&a&&Vh(i,n,r,a);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(a?Nh(i,n,r,a):Ih(i)){e.push(l.i,i.i,c.i),_r(i),i=c.next,o=c.next;continue}if(i=c,i===o){s?s===1?(i=Uh(li(i),e),mr(i,e,t,n,r,a,2)):s===2&&Fh(i,e,t,n,r,a):mr(li(i),e,t,n,r,a,1);break}}}function Ih(i){const e=i.prev,t=i,n=i.next;if(gt(e,t,n)>=0)return!1;const r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(r,a,s),f=Math.min(o,l,c),u=Math.max(r,a,s),p=Math.max(o,l,c);let _=n.next;for(;_!==e;){if(_.x>=d&&_.x<=u&&_.y>=f&&_.y<=p&&Qi(r,o,a,l,s,c,_.x,_.y)&&gt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Nh(i,e,t,n){const r=i.prev,a=i,s=i.next;if(gt(r,a,s)>=0)return!1;const o=r.x,l=a.x,c=s.x,d=r.y,f=a.y,u=s.y,p=Math.min(o,l,c),_=Math.min(d,f,u),M=Math.max(o,l,c),m=Math.max(d,f,u),h=Qs(p,_,e,t,n),S=Qs(M,m,e,t,n);let T=i.prevZ,x=i.nextZ;for(;T&&T.z>=h&&x&&x.z<=S;){if(T.x>=p&&T.x<=M&&T.y>=_&&T.y<=m&&T!==r&&T!==s&&Qi(o,d,l,f,c,u,T.x,T.y)&&gt(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=p&&x.x<=M&&x.y>=_&&x.y<=m&&x!==r&&x!==s&&Qi(o,d,l,f,c,u,x.x,x.y)&&gt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=h;){if(T.x>=p&&T.x<=M&&T.y>=_&&T.y<=m&&T!==r&&T!==s&&Qi(o,d,l,f,c,u,T.x,T.y)&&gt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=S;){if(x.x>=p&&x.x<=M&&x.y>=_&&x.y<=m&&x!==r&&x!==s&&Qi(o,d,l,f,c,u,x.x,x.y)&&gt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Uh(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Oi(n,r)&&uu(n,t,t.next,r)&&gr(n,r)&&gr(r,n)&&(e.push(n.i,t.i,r.i),_r(t),_r(t.next),t=i=r),t=t.next}while(t!==i);return li(t)}function Fh(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Xh(s,o)){let l=du(s,o);s=li(s,s.next),l=li(l,l.next),mr(s,e,t,n,r,a,0),mr(l,e,t,n,r,a,0);return}o=o.next}s=s.next}while(s!==i)}function Oh(i,e,t,n){const r=[];for(let a=0,s=e.length;a<s;a++){const o=e[a]*n,l=a<s-1?e[a+1]*n:i.length,c=lu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Wh(c))}r.sort(kh);for(let a=0;a<r.length;a++)t=Bh(r[a],t);return t}function kh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Bh(i,e){const t=zh(i,e);if(!t)return e;const n=du(t,i);return li(n,n.next),li(t,t.next)}function zh(i,e){let t=e;const n=i.x,r=i.y;let a=-1/0,s;if(Oi(i,t))return t;do{if(Oi(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>a&&(a=f,s=t.x<t.next.x?t:t.next,f===n))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let d=1/0;t=s;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cu(r<c?n:a,r,l,c,r<c?a:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);gr(t,i)&&(f<d||f===d&&(t.x>s.x||t.x===s.x&&Gh(s,t)))&&(s=t,d=f)}t=t.next}while(t!==o);return s}function Gh(i,e){return gt(i.prev,i,e.prev)<0&&gt(e.next,i,i.next)<0}function Vh(i,e,t,n){let r=i;do r.z===0&&(r.z=Qs(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Hh(r)}function Hh(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let s=n,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(r=n,n=n.nextZ,o--):(r=s,s=s.nextZ,l--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=s}a.nextZ=null,t*=2}while(e>1);return i}function Qs(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Wh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cu(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function Qi(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&cu(i,e,t,n,r,a,s,o)}function Xh(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!qh(i,e)&&(gr(i,e)&&gr(e,i)&&Yh(i,e)&&(gt(i.prev,i,e.prev)||gt(i,e.prev,e))||Oi(i,e)&&gt(i.prev,i,i.next)>0&&gt(e.prev,e,e.next)>0)}function gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Oi(i,e){return i.x===e.x&&i.y===e.y}function uu(i,e,t,n){const r=Yr(gt(i,e,t)),a=Yr(gt(i,e,n)),s=Yr(gt(t,n,i)),o=Yr(gt(t,n,e));return!!(r!==a&&s!==o||r===0&&qr(i,t,e)||a===0&&qr(i,n,e)||s===0&&qr(t,i,n)||o===0&&qr(t,e,n))}function qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yr(i){return i>0?1:i<0?-1:0}function qh(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&uu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function gr(i,e){return gt(i.prev,i,i.next)<0?gt(i,e,i.next)>=0&&gt(i,i.prev,e)>=0:gt(i,e,i.prev)<0||gt(i,i.next,e)<0}function Yh(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function du(i,e){const t=js(i.i,i.x,i.y),n=js(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Pl(i,e,t,n){const r=js(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function _r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function js(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kh(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}class Zh{static triangulate(e,t,n=2){return Dh(e,t,n)}}class Pn{static area(e){const t=e.length;let n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return Pn.area(e)<0}static triangulateShape(e,t){const n=[],r=[],a=[];Ll(e),Dl(n,e);let s=e.length;t.forEach(Ll);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Dl(n,t[l]);const o=Zh.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Ll(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class hu extends _t{constructor(e=new ou([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];s(c)}this.setAttribute("position",new Ye(r,3)),this.setAttribute("uv",new Ye(a,2)),this.computeVertexNormals();function s(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Jh;let T,x=!1,A,b,C,v;if(h){T=h.getSpacedPoints(d),x=!0,u=!1;const te=h.isCatmullRomCurve3?h.closed:!1;A=h.computeFrenetFrames(d,te),b=new P,C=new P,v=new P}u||(m=0,p=0,_=0,M=0);const w=o.extractPoints(c);let R=w.shape;const D=w.holes;if(!Pn.isClockWise(R)){R=R.reverse();for(let te=0,ae=D.length;te<ae;te++){const se=D[te];Pn.isClockWise(se)&&(D[te]=se.reverse())}}function N(te){const se=10000000000000001e-36;let oe=te[0];for(let ue=1;ue<=te.length;ue++){const Pe=ue%te.length,Ue=te[Pe],ze=Ue.x-oe.x,Ve=Ue.y-oe.y,L=ze*ze+Ve*Ve,rt=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(oe.x),Math.abs(oe.y)),ee=se*rt*rt;if(L<=ee){te.splice(Pe,1),ue--;continue}oe=Ue}}N(R),D.forEach(N);const I=D.length,z=R;for(let te=0;te<I;te++){const ae=D[te];R=R.concat(ae)}function q(te,ae,se){return ae||nt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ae,se)}const Y=R.length;function ie(te,ae,se){let oe,ue,Pe;const Ue=te.x-ae.x,ze=te.y-ae.y,Ve=se.x-te.x,L=se.y-te.y,rt=Ue*Ue+ze*ze,ee=Ue*L-ze*Ve;if(Math.abs(ee)>Number.EPSILON){const E=Math.sqrt(rt),g=Math.sqrt(Ve*Ve+L*L),U=ae.x-ze/E,O=ae.y+Ue/E,H=se.x-L/g,le=se.y+Ve/g,de=((H-U)*L-(le-O)*Ve)/(Ue*L-ze*Ve);oe=U+Ue*de-te.x,ue=O+ze*de-te.y;const Z=oe*oe+ue*ue;if(Z<=2)return new ce(oe,ue);Pe=Math.sqrt(Z/2)}else{let E=!1;Ue>Number.EPSILON?Ve>Number.EPSILON&&(E=!0):Ue<-Number.EPSILON?Ve<-Number.EPSILON&&(E=!0):Math.sign(ze)===Math.sign(L)&&(E=!0),E?(oe=-ze,ue=Ue,Pe=Math.sqrt(rt)):(oe=Ue,ue=ze,Pe=Math.sqrt(rt/2))}return new ce(oe/Pe,ue/Pe)}const W=[];for(let te=0,ae=z.length,se=ae-1,oe=te+1;te<ae;te++,se++,oe++)se===ae&&(se=0),oe===ae&&(oe=0),W[te]=ie(z[te],z[se],z[oe]);const J=[];let ne,we=W.concat();for(let te=0,ae=I;te<ae;te++){const se=D[te];ne=[];for(let oe=0,ue=se.length,Pe=ue-1,Ue=oe+1;oe<ue;oe++,Pe++,Ue++)Pe===ue&&(Pe=0),Ue===ue&&(Ue=0),ne[oe]=ie(se[oe],se[Pe],se[Ue]);J.push(ne),we=we.concat(ne)}let he;if(m===0)he=Pn.triangulateShape(z,D);else{const te=[],ae=[];for(let se=0;se<m;se++){const oe=se/m,ue=p*Math.cos(oe*Math.PI/2),Pe=_*Math.sin(oe*Math.PI/2)+M;for(let Ue=0,ze=z.length;Ue<ze;Ue++){const Ve=q(z[Ue],W[Ue],Pe);fe(Ve.x,Ve.y,-ue),oe===0&&te.push(Ve)}for(let Ue=0,ze=I;Ue<ze;Ue++){const Ve=D[Ue];ne=J[Ue];const L=[];for(let rt=0,ee=Ve.length;rt<ee;rt++){const E=q(Ve[rt],ne[rt],Pe);fe(E.x,E.y,-ue),oe===0&&L.push(E)}oe===0&&ae.push(L)}}he=Pn.triangulateShape(te,ae)}const Ze=he.length,He=_+M;for(let te=0;te<Y;te++){const ae=u?q(R[te],we[te],He):R[te];x?(C.copy(A.normals[0]).multiplyScalar(ae.x),b.copy(A.binormals[0]).multiplyScalar(ae.y),v.copy(T[0]).add(C).add(b),fe(v.x,v.y,v.z)):fe(ae.x,ae.y,0)}for(let te=1;te<=d;te++)for(let ae=0;ae<Y;ae++){const se=u?q(R[ae],we[ae],He):R[ae];x?(C.copy(A.normals[te]).multiplyScalar(se.x),b.copy(A.binormals[te]).multiplyScalar(se.y),v.copy(T[te]).add(C).add(b),fe(v.x,v.y,v.z)):fe(se.x,se.y,f/d*te)}for(let te=m-1;te>=0;te--){const ae=te/m,se=p*Math.cos(ae*Math.PI/2),oe=_*Math.sin(ae*Math.PI/2)+M;for(let ue=0,Pe=z.length;ue<Pe;ue++){const Ue=q(z[ue],W[ue],oe);fe(Ue.x,Ue.y,f+se)}for(let ue=0,Pe=D.length;ue<Pe;ue++){const Ue=D[ue];ne=J[ue];for(let ze=0,Ve=Ue.length;ze<Ve;ze++){const L=q(Ue[ze],ne[ze],oe);x?fe(L.x,L.y+T[d-1].y,T[d-1].x+se):fe(L.x,L.y,f+se)}}}je(),K();function je(){const te=r.length/3;if(u){let ae=0,se=Y*ae;for(let oe=0;oe<Ze;oe++){const ue=he[oe];ke(ue[2]+se,ue[1]+se,ue[0]+se)}ae=d+m*2,se=Y*ae;for(let oe=0;oe<Ze;oe++){const ue=he[oe];ke(ue[0]+se,ue[1]+se,ue[2]+se)}}else{for(let ae=0;ae<Ze;ae++){const se=he[ae];ke(se[2],se[1],se[0])}for(let ae=0;ae<Ze;ae++){const se=he[ae];ke(se[0]+Y*d,se[1]+Y*d,se[2]+Y*d)}}n.addGroup(te,r.length/3-te,0)}function K(){const te=r.length/3;let ae=0;$(z,ae),ae+=z.length;for(let se=0,oe=D.length;se<oe;se++){const ue=D[se];$(ue,ae),ae+=ue.length}n.addGroup(te,r.length/3-te,1)}function $(te,ae){let se=te.length;for(;--se>=0;){const oe=se;let ue=se-1;ue<0&&(ue=te.length-1);for(let Pe=0,Ue=d+m*2;Pe<Ue;Pe++){const ze=Y*Pe,Ve=Y*(Pe+1),L=ae+oe+ze,rt=ae+ue+ze,ee=ae+ue+Ve,E=ae+oe+Ve;Me(L,rt,ee,E)}}}function fe(te,ae,se){l.push(te),l.push(ae),l.push(se)}function ke(te,ae,se){Oe(te),Oe(ae),Oe(se);const oe=r.length/3,ue=S.generateTopUV(n,r,oe-3,oe-2,oe-1);it(ue[0]),it(ue[1]),it(ue[2])}function Me(te,ae,se,oe){Oe(te),Oe(ae),Oe(oe),Oe(ae),Oe(se),Oe(oe);const ue=r.length/3,Pe=S.generateSideWallUV(n,r,ue-6,ue-3,ue-2,ue-1);it(Pe[0]),it(Pe[1]),it(Pe[3]),it(Pe[1]),it(Pe[2]),it(Pe[3])}function Oe(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function it(te){a.push(te.x),a.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $h(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,s=e.shapes.length;a<s;a++){const o=t[e.shapes[a]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ma[r.type]().fromJSON(r)),new hu(n,e.options)}}const Jh={generateTopUV:function(i,e,t,n,r){const a=e[t*3],s=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],d=e[r*3+1];return[new ce(a,s),new ce(o,l),new ce(c,d)]},generateSideWallUV:function(i,e,t,n,r,a){const s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],f=e[n*3+2],u=e[r*3],p=e[r*3+1],_=e[r*3+2],M=e[a*3],m=e[a*3+1],h=e[a*3+2];return Math.abs(o-d)<Math.abs(s-c)?[new ce(s,1-l),new ce(c,1-f),new ce(u,1-_),new ce(M,1-h)]:[new ce(o,1-l),new ce(d,1-f),new ce(p,1-_),new ce(m,1-h)]}};function $h(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class fu extends vr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fu(e.radius,e.detail)}}class pu extends _t{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Qe(r,0,Math.PI*2);const a=[],s=[],o=[],l=[],c=[],d=1/t,f=new P,u=new ce,p=new P,_=new P,M=new P;let m=0,h=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,h=e[S+1].y-e[S].y,p.x=h*1,p.y=-m,p.z=h*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:m=e[S+1].x-e[S].x,h=e[S+1].y-e[S].y,p.x=h*1,p.y=-m,p.z=h*0,_.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(_)}for(let S=0;S<=t;S++){const T=n+S*d*r,x=Math.sin(T),A=Math.cos(T);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*x,f.y=e[b].y,f.z=e[b].x*A,s.push(f.x,f.y,f.z),u.x=S/t,u.y=b/(e.length-1),o.push(u.x,u.y);const C=l[3*b+0]*x,v=l[3*b+1],w=l[3*b+0]*A;c.push(C,v,w)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){const x=T+S*e.length,A=x,b=x+e.length,C=x+e.length+1,v=x+1;a.push(A,b,v),a.push(C,v,b)}this.setIndex(a),this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pu(e.points,e.segments,e.phiStart,e.phiLength)}}class mu extends vr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mu(e.radius,e.detail)}}class Ma extends _t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,d=l+1,f=e/o,u=t/l,p=[],_=[],M=[],m=[];for(let h=0;h<d;h++){const S=h*u-s;for(let T=0;T<c;T++){const x=T*f-a;_.push(x,-S,0),M.push(0,0,1),m.push(T/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let S=0;S<o;S++){const T=S+c*h,x=S+c*(h+1),A=S+1+c*(h+1),b=S+1+c*h;p.push(T,x,b),p.push(x,A,b)}this.setIndex(p),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(M,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ma(e.width,e.height,e.widthSegments,e.heightSegments)}}class gu extends _t{constructor(e=.5,t=1,n=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],d=[];let f=e;const u=(t-e)/r,p=new P,_=new ce;for(let M=0;M<=r;M++){for(let m=0;m<=n;m++){const h=a+m/n*s;p.x=f*Math.cos(h),p.y=f*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,d.push(_.x,_.y)}f+=u}for(let M=0;M<r;M++){const m=M*(n+1);for(let h=0;h<n;h++){const S=h+m,T=S,x=S+n+1,A=S+n+2,b=S+1;o.push(T,x,b),o.push(x,A,b)}}this.setIndex(o),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _u extends _t{constructor(e=new ou([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],a=[],s=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(s,2));function c(d){const f=r.length/3,u=d.extractPoints(t);let p=u.shape;const _=u.holes;Pn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,h=_.length;m<h;m++){const S=_[m];Pn.isClockWise(S)===!0&&(_[m]=S.reverse())}const M=Pn.triangulateShape(p,_);for(let m=0,h=_.length;m<h;m++){const S=_[m];p=p.concat(S)}for(let m=0,h=p.length;m<h;m++){const S=p[m];r.push(S.x,S.y,0),a.push(0,0,1),s.push(S.x,S.y)}for(let m=0,h=M.length;m<h;m++){const S=M[m],T=S[0]+f,x=S[1]+f,A=S[2]+f;n.push(T,x,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Qh(t,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const s=t[e.shapes[r]];n.push(s)}return new _u(n,e.curveSegments)}}function Qh(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class vu extends _t{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(s+o,Math.PI);let c=0;const d=[],f=new P,u=new P,p=[],_=[],M=[],m=[];for(let h=0;h<=n;h++){const S=[],T=h/n,x=s+T*o,A=e*Math.cos(x),b=Math.sqrt(e*e-A*A);let C=0;h===0&&s===0?C=.5/t:h===n&&l===Math.PI&&(C=-.5/t);for(let v=0;v<=t;v++){const w=v/t,R=r+w*a;f.x=-b*Math.cos(R),f.y=A,f.z=b*Math.sin(R),_.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),m.push(w+C,1-T),S.push(c++)}d.push(S)}for(let h=0;h<n;h++)for(let S=0;S<t;S++){const T=d[h][S+1],x=d[h][S],A=d[h+1][S],b=d[h+1][S+1];(h!==0||s>0)&&p.push(T,x,b),(h!==n-1||l<Math.PI)&&p.push(x,A,b)}this.setIndex(p),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(M,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xu extends _t{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],d=[],f=[],u=new P,p=new P,_=new P;for(let M=0;M<=n;M++){const m=s+M/n*o;for(let h=0;h<=r;h++){const S=h/r*a;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),_.subVectors(p,u).normalize(),d.push(_.x,_.y,_.z),f.push(h/r),f.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=r;m++){const h=(r+1)*M+m-1,S=(r+1)*(M-1)+m-1,T=(r+1)*(M-1)+m,x=(r+1)*M+m;l.push(h,S,x),l.push(S,T,x)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Su extends _t{constructor(e=new au(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};const s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const o=new P,l=new P,c=new ce;let d=new P;const f=[],u=[],p=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(p,2));function M(){for(let T=0;T<t;T++)m(T);m(a===!1?t:0),S(),h()}function m(T){d=e.getPointAt(T/t,d);const x=s.normals[T],A=s.binormals[T];for(let b=0;b<=r;b++){const C=b/r*Math.PI*2,v=Math.sin(C),w=-Math.cos(C);l.x=w*x.x+v*A.x,l.y=w*x.y+v*A.y,l.z=w*x.z+v*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,f.push(o.x,o.y,o.z)}}function h(){for(let T=1;T<=t;T++)for(let x=1;x<=r;x++){const A=(r+1)*(T-1)+(x-1),b=(r+1)*T+(x-1),C=(r+1)*T+x,v=(r+1)*(T-1)+x;_.push(A,b,v),_.push(b,C,v)}}function S(){for(let T=0;T<=t;T++)for(let x=0;x<=r;x++)c.x=T/t,c.y=x/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Su(new ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ki(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Il(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Il(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Gt(i){const e={};for(let t=0;t<i.length;t++){const n=ki(i[t]);for(const r in n)e[r]=n[r]}return e}function Il(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const ef={clone:ki,merge:Gt};var tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tf,this.fragmentShader=nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ki(e.uniforms),this.uniformsGroups=jh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(r.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[n].value=new P().fromArray(r.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rf extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class eo extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mv extends eo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class af extends Yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sf extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class of extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ns={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Nl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Nl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nl(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class lf{constructor(e,t,n){const r=this;let a=!1,s=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,a===!1&&r.onStart!==void 0&&r.onStart(d,s,o),a=!0},this.itemEnd=function(d){s++,r.onProgress!==void 0&&r.onProgress(d,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){const f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=c.length;f<u;f+=2){const p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const cf=new lf;class wo{constructor(e){this.manager=e!==void 0?e:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}wo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ti=new WeakMap;class uf extends wo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,s=ns.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let f=Ti.get(s);f===void 0&&(f=[],Ti.set(s,f)),f.push({onLoad:t,onError:r})}return s}const o=hr("img");function l(){d(),t&&t(this);const f=Ti.get(this)||[];for(let u=0;u<f.length;u++){const p=f[u];p.onLoad&&p.onLoad(this)}Ti.delete(this),a.manager.itemEnd(e)}function c(f){d(),r&&r(f),ns.remove(`image:${e}`);const u=Ti.get(this)||[];for(let p=0;p<u.length;p++){const _=u[p];_.onError&&_.onError(f)}Ti.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ns.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}}class gv extends wo{constructor(e){super(e)}load(e,t,n,r){const a=new Dt,s=new uf(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}}class Co extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class df extends Co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const is=new ct,Ul=new P,Fl=new P;class yu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Xt,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ul),Fl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){is.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(is,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===dr||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(is)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Kr=new P,Zr=new Bi,dn=new P;class bu extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kr,Zr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,Zr,dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Kr,Zr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,Zr,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new P,Ol=new ce,kl=new ce;class Ot extends bu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,Ol,kl),t.subVectors(kl,Ol)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ir*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hf extends yu{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0}}class ff extends Co{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ya extends bu{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pf extends yu{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bl extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class _v extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const wi=-90,Ci=1;class mf extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ot(wi,Ci,e,t);r.layers=this.layers,this.add(r);const a=new Ot(wi,Ci,e,t);a.layers=this.layers,this.add(a);const s=new Ot(wi,Ci,e,t);s.layers=this.layers,this.add(s);const o=new Ot(wi,Ci,e,t);o.layers=this.layers,this.add(o);const l=new Ot(wi,Ci,e,t);l.layers=this.layers,this.add(l);const c=new Ot(wi,Ci,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,u,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class gf extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const zl=new ct;class _f{constructor(e,t,n=0,r=1/0){this.ray=new Sa(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zl),this}intersectObject(e,t=!0,n=[]){return to(e,this,n,t),n.sort(Gl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)to(e[r],this,n,t);return n.sort(Gl),n}}function Gl(i,e){return i.distance-e.distance}function to(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const a=i.children;for(let s=0,o=a.length;s<o;s++)to(a[s],e,t,!0)}}const Oo=class Oo{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Oo.prototype.isMatrix2=!0;let Vl=Oo;function Hl(i,e,t,n){const r=vf(n);switch(t){case Bc:return i*e;case po:return i*e/r.components*r.byteLength;case mo:return i*e/r.components*r.byteLength;case oi:return i*e*2/r.components*r.byteLength;case go:return i*e*2/r.components*r.byteLength;case zc:return i*e*3/r.components*r.byteLength;case on:return i*e*4/r.components*r.byteLength;case _o:return i*e*4/r.components*r.byteLength;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ys:case Es:return Math.max(i,16)*Math.max(e,8)/4;case Ms:case bs:return Math.max(i,8)*Math.max(e,8)/2;case As:case Ts:case Cs:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ws:case la:case Ps:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ls:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ds:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Is:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ns:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Us:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fs:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Os:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ks:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bs:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zs:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gs:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vs:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hs:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ws:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xs:case qs:case Ys:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ks:case Zs:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ca:case Js:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vf(i){switch(i){case Xt:case Uc:return{byteLength:1,components:1};case cr:case Fc:case vn:return{byteLength:2,components:1};case ho:case fo:return{byteLength:2,components:4};case _n:case uo:case sn:return{byteLength:4,components:1};case Oc:case kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oo}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Eu(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function xf(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const d=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,d);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){const _=f[u],M=f[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,f[u]=M)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){const M=f[p];i.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hp=`#ifdef USE_ENVMAP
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,vp=`uniform sampler2D dfgLUT;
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
}`,xp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Cm=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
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
}`,Km=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Qm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Sf,alphahash_pars_fragment:Mf,alphamap_fragment:yf,alphamap_pars_fragment:bf,alphatest_fragment:Ef,alphatest_pars_fragment:Af,aomap_fragment:Tf,aomap_pars_fragment:wf,batching_pars_vertex:Cf,batching_vertex:Rf,begin_vertex:Pf,beginnormal_vertex:Lf,bsdfs:Df,iridescence_fragment:If,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:kf,color_fragment:Bf,color_pars_fragment:zf,color_pars_vertex:Gf,color_vertex:Vf,common:Hf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:Kf,emissivemap_pars_fragment:Zf,colorspace_fragment:Jf,colorspace_pars_fragment:$f,envmap_fragment:Qf,envmap_common_pars_fragment:jf,envmap_pars_fragment:ep,envmap_pars_vertex:tp,envmap_physical_pars_fragment:hp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:rp,fog_fragment:ap,fog_pars_fragment:sp,gradientmap_pars_fragment:op,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:up,lights_pars_begin:dp,lights_toon_fragment:fp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:_p,lights_physical_pars_fragment:vp,lights_fragment_begin:xp,lights_fragment_maps:Sp,lights_fragment_end:Mp,lightprobes_pars_fragment:yp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Tp,map_fragment:wp,map_pars_fragment:Cp,map_particle_fragment:Rp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Ip,morphcolor_vertex:Np,morphnormal_vertex:Up,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:kp,normal_fragment_maps:Bp,normal_pars_fragment:zp,normal_pars_vertex:Gp,normal_vertex:Vp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Kp,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:$p,dithering_fragment:Qp,dithering_pars_fragment:jp,roughnessmap_fragment:em,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:rm,shadowmask_pars_fragment:am,skinbase_vertex:sm,skinning_pars_vertex:om,skinning_vertex:lm,skinnormal_vertex:cm,specularmap_fragment:um,specularmap_pars_fragment:dm,tonemapping_fragment:hm,tonemapping_pars_fragment:fm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:_m,uv_vertex:vm,worldpos_vertex:xm,background_vert:Sm,background_frag:Mm,backgroundCube_vert:ym,backgroundCube_frag:bm,cube_vert:Em,cube_frag:Am,depth_vert:Tm,depth_frag:wm,distance_vert:Cm,distance_frag:Rm,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Im,meshbasic_vert:Nm,meshbasic_frag:Um,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:km,meshmatcap_frag:Bm,meshnormal_vert:zm,meshnormal_frag:Gm,meshphong_vert:Vm,meshphong_frag:Hm,meshphysical_vert:Wm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:Km,points_frag:Zm,shadow_vert:Jm,shadow_frag:$m,sprite_vert:Qm,sprite_frag:jm},xe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},fn={basic:{uniforms:Gt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Gt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Gt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Gt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Gt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new qe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Gt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Gt([xe.points,xe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Gt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Gt([xe.common,xe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Gt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Gt([xe.sprite,xe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Gt([xe.common,xe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Gt([xe.lights,xe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};fn.physical={uniforms:Gt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Jr={r:0,b:0,g:0},eg=new ct,Au=new Xe;Au.set(-1,0,0,0,1,0,0,0,1);function tg(i,e,t,n,r,a){const s=new qe(0);let o=r===!0?0:1,l,c,d=null,f=0,u=null;function p(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){const x=S.backgroundBlurriness>0;T=e.get(T,x)}return T}function _(S){let T=!1;const x=p(S);x===null?m(s,o):x&&x.isColor&&(m(x,1),T=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,T){const x=p(T);x&&(x.isCubeTexture||x.mapping===xa)?(c===void 0&&(c=new Rt(new zi(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:ki(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Au),c.material.toneMapped=tt.getTransfer(x.colorSpace)!==lt,(d!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Rt(new Ma(2,2),new xn({name:"BackgroundMaterial",uniforms:ki(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=tt.getTransfer(x.colorSpace)!==lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,T){S.getRGB(Jr,Mu(i)),t.buffers.color.setClear(Jr.r,Jr.g,Jr.b,T,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,T=1){s.set(S),o=T,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(s,o)},render:_,addToRenderList:M,dispose:h}}function ng(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let a=r,s=!1;function o(D,B,N,I,z){let q=!1;const Y=f(D,I,N,B);a!==Y&&(a=Y,c(a.object)),q=p(D,I,N,z),q&&_(D,I,N,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(q||s)&&(s=!1,x(D,B,N,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function d(D){return i.deleteVertexArray(D)}function f(D,B,N,I){const z=I.wireframe===!0;let q=n[B.id];q===void 0&&(q={},n[B.id]=q);const Y=D.isInstancedMesh===!0?D.id:0;let ie=q[Y];ie===void 0&&(ie={},q[Y]=ie);let W=ie[N.id];W===void 0&&(W={},ie[N.id]=W);let J=W[z];return J===void 0&&(J=u(l()),W[z]=J),J}function u(D){const B=[],N=[],I=[];for(let z=0;z<t;z++)B[z]=0,N[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:I,object:D,attributes:{},index:null}}function p(D,B,N,I){const z=a.attributes,q=B.attributes;let Y=0;const ie=N.getAttributes();for(const W in ie)if(ie[W].location>=0){const ne=z[W];let we=q[W];if(we===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(we=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(we=D.instanceColor)),ne===void 0||ne.attribute!==we||we&&ne.data!==we.data)return!0;Y++}return a.attributesNum!==Y||a.index!==I}function _(D,B,N,I){const z={},q=B.attributes;let Y=0;const ie=N.getAttributes();for(const W in ie)if(ie[W].location>=0){let ne=q[W];ne===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor));const we={};we.attribute=ne,ne&&ne.data&&(we.data=ne.data),z[W]=we,Y++}a.attributes=z,a.attributesNum=Y,a.index=I}function M(){const D=a.newAttributes;for(let B=0,N=D.length;B<N;B++)D[B]=0}function m(D){h(D,0)}function h(D,B){const N=a.newAttributes,I=a.enabledAttributes,z=a.attributeDivisors;N[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),z[D]!==B&&(i.vertexAttribDivisor(D,B),z[D]=B)}function S(){const D=a.newAttributes,B=a.enabledAttributes;for(let N=0,I=B.length;N<I;N++)B[N]!==D[N]&&(i.disableVertexAttribArray(N),B[N]=0)}function T(D,B,N,I,z,q,Y){Y===!0?i.vertexAttribIPointer(D,B,N,z,q):i.vertexAttribPointer(D,B,N,I,z,q)}function x(D,B,N,I){M();const z=I.attributes,q=N.getAttributes(),Y=B.defaultAttributeValues;for(const ie in q){const W=q[ie];if(W.location>=0){let J=z[ie];if(J===void 0&&(ie==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),ie==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){const ne=J.normalized,we=J.itemSize,he=e.get(J);if(he===void 0)continue;const Ze=he.buffer,He=he.type,je=he.bytesPerElement,K=He===i.INT||He===i.UNSIGNED_INT||J.gpuType===uo;if(J.isInterleavedBufferAttribute){const $=J.data,fe=$.stride,ke=J.offset;if($.isInstancedInterleavedBuffer){for(let Me=0;Me<W.locationSize;Me++)h(W.location+Me,$.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Me=0;Me<W.locationSize;Me++)m(W.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Me=0;Me<W.locationSize;Me++)T(W.location+Me,we/W.locationSize,He,ne,fe*je,(ke+we/W.locationSize*Me)*je,K)}else{if(J.isInstancedBufferAttribute){for(let $=0;$<W.locationSize;$++)h(W.location+$,J.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let $=0;$<W.locationSize;$++)m(W.location+$);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let $=0;$<W.locationSize;$++)T(W.location+$,we/W.locationSize,He,ne,we*je,we/W.locationSize*$*je,K)}}else if(Y!==void 0){const ne=Y[ie];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(W.location,ne);break;case 3:i.vertexAttrib3fv(W.location,ne);break;case 4:i.vertexAttrib4fv(W.location,ne);break;default:i.vertexAttrib1fv(W.location,ne)}}}}S()}function A(){w();for(const D in n){const B=n[D];for(const N in B){const I=B[N];for(const z in I){const q=I[z];for(const Y in q)d(q[Y].object),delete q[Y];delete I[z]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;const B=n[D.id];for(const N in B){const I=B[N];for(const z in I){const q=I[z];for(const Y in q)d(q[Y].object),delete q[Y];delete I[z]}}delete n[D.id]}function C(D){for(const B in n){const N=n[B];for(const I in N){const z=N[I];if(z[D.id]===void 0)continue;const q=z[D.id];for(const Y in q)d(q[Y].object),delete q[Y];delete z[D.id]}}}function v(D){for(const B in n){const N=n[B],I=D.isInstancedMesh===!0?D.id:0,z=N[I];if(z!==void 0){for(const q in z){const Y=z[q];for(const ie in Y)d(Y[ie].object),delete Y[ie];delete z[q]}delete N[I],Object.keys(N).length===0&&delete n[B]}}}function w(){R(),s=!0,a!==r&&(a=r,c(a.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function ig(i,e,t){let n;function r(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function s(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];t.update(u,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function rg(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(C){return!(C!==on&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const v=C===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Xt&&C!==sn&&!v&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Ge("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:x,maxSamples:A,samples:b}}function ag(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new Tn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||r;return r=u,n=f.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,p){const _=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!r||_===null||_.length===0||a&&!m)a?d(null):c();else{const S=a?0:n,T=S*4;let x=h.clippingState||null;l.value=x,x=d(_,u,T,p);for(let A=0;A!==T;++A)x[A]=t[A];h.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,u,p,_){const M=f!==null?f.length:0;let m=null;if(M!==0){if(m=l.value,_!==!0||m===null){const h=p+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<h)&&(m=new Float32Array(h));for(let T=0,x=p;T!==M;++T,x+=4)s.copy(f[T]).applyMatrix4(S,o),s.normal.toArray(m,x),m[x+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}const Ii=4,sg=6,og=20,lg=256,Zi=new ya,Wl=new qe;let rs=null,as=0,ss=0,os=!1;const cg=new P,jn=new P;class no{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){const{size:s=256,position:o=cg}=a;rs=this._renderer.getRenderTarget(),as=this._renderer.getActiveCubeFace(),ss=this._renderer.getActiveMipmapLevel(),os=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(rs,as,ss),this._renderer.xr.enabled=os,e.scissorTest=!1,Ri(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===si||e.mapping===Fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rs=this._renderer.getRenderTarget(),as=this._renderer.getActiveCubeFace(),ss=this._renderer.getActiveMipmapLevel(),os=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:vn,format:on,colorSpace:da,depthBuffer:!1},r=Xl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(e,t,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ug(a)),this._blurMaterial=hg(a,e,t),this._ggxMaterial=dg(a,e,t)}return r}_compileMaterial(e){const t=new Rt(new _t,e);this._renderer.compile(t,Zi)}_sceneToCubeUV(e,t,n,r,a){const l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Wl),f.toneMapping=mn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Rt(new zi,new Kc({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,m=M.material;let h=!1;const S=e.background;S?S.isColor&&(m.color.copy(S),e.background=null,h=!0):(m.color.copy(Wl),h=!0);for(let T=0;T<6;T++){const x=T%3;x===0?(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[T],a.y,a.z)):x===1?(l.up.set(0,0,c[T]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[T],a.z)):(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[T]));const A=this._cubeSize;Ri(r,x*A,T>2?A:0,A,A),f.setRenderTarget(r),h&&f.render(M,l),f.render(e,l)}f.toneMapping=p,f.autoClear=u,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===si||e.mapping===Fi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ql());const a=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;Ri(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(s,Zi)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[n];o.material=s;const l=s.uniforms,c=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-d*d),u=c*1.25,p=f*u,{_lodMax:_}=this,M=this._sizeLods[n],m=3*M*(n>_-Ii?n-_+Ii:0),h=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=_-t,Ri(a,m,h,3*M,2*M),r.setRenderTarget(a),r.render(o,Zi),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=_-n,Ri(e,m,h,3*M,2*M),r.setRenderTarget(e),r.render(o,Zi)}_blur(e,t,n,r){const a=this._pingPongRenderTarget,s=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,n,s),this._blurPass(a,e,n,n,s)}_blurPass(e,t,n,r,a){const s=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-n;const d=this._sizeLods[r],f=3*d*(r>this._lodMax-Ii?r-this._lodMax+Ii:0),u=4*(this._cubeSize-d);Ri(t,f,u,3*d,2*d),s.setRenderTarget(t),s.render(l,Zi)}}function ug(i){const e=[],t=[];let n=i;const r=i-Ii+1+sg;for(let a=0;a<r;a++){const s=Math.pow(2,n);e.push(s);const o=1/(s-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,p=3,_=new Float32Array(p*u*f),M=new Float32Array(p*u*f);for(let h=0;h<f;h++){const S=h%3*2/3-1,T=h>2?0:-1,x=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];_.set(x,p*u*h);for(let A=0;A<u;A++){const b=d[A*2]*2-1,C=d[A*2+1]*2-1;h===0?jn.set(1,C,b):h===1?jn.set(-b,1,-C):h===2?jn.set(-b,C,1):h===3?jn.set(-1,C,-b):h===4?jn.set(-b,-1,C):jn.set(b,C,-1),jn.toArray(M,(h*u+A)*p)}}const m=new _t;m.setAttribute("position",new gn(_,p)),m.setAttribute("outputDirection",new gn(M,p)),t.push(new Rt(m,null)),n>Ii&&n--}return{lodMeshes:t,sizeLods:e}}function Xl(i,e,t){const n=new ln(i,e,t);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ri(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function dg(i,e,t){return new xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:lg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ba(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function hg(i,e,t){return new xn({name:"SphericalGaussianBlur",defines:{SAMPLES:og,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ba(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function ql(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ba(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Yl(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function ba(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Tu extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Jc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zi(5,5,5),a=new xn({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Ln});a.uniforms.tEquirect.value=t;const s=new Rt(r,a),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=kt),new mf(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}function fg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,p=!1){return u==null?null:p?s(u):a(u)}function a(u){if(u&&u.isTexture){const p=u.mapping;if(p===Ca||p===Ra)if(e.has(u)){const _=e.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const M=new Tu(_.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){const p=u.mapping,_=p===Ca||p===Ra,M=p===si||p===Fi;if(_||M){let m=t.get(u);const h=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new no(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const S=u.image;return _&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new no(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,p){return p===Ca?u.mapping=si:p===Ra&&(u.mapping=Fi),u}function l(u){let p=0;const _=6;for(let M=0;M<_;M++)u[M]!==void 0&&p++;return p===_}function c(u){const p=u.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function d(u){const p=u.target;p.removeEventListener("dispose",d);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function pg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ni("WebGLRenderer: "+n+" extension not supported."),r}}}function mg(i,e,t,n){const r={},a=new WeakMap;function s(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",s),delete r[u.id];const p=a.get(u);p&&(e.remove(p),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return r[u.id]===!0||(u.addEventListener("dispose",s),r[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(f){const u=[],p=f.index,_=f.attributes.position;let M=0;if(_===void 0)return;if(p!==null){const S=p.array;M=p.version;for(let T=0,x=S.length;T<x;T+=3){const A=S[T+0],b=S[T+1],C=S[T+2];u.push(A,b,b,C,C,A)}}else{const S=_.array;M=_.version;for(let T=0,x=S.length/3-1;T<x;T+=3){const A=T+0,b=T+1,C=T+2;u.push(A,b,b,C,C,A)}}const m=new(_.count>=65535?Yc:qc)(u,1);m.version=M;const h=a.get(f);h&&e.remove(h),a.set(f,m)}function d(f){const u=a.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function gg(i,e,t){let n;function r(f){n=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,u){i.drawElements(n,u,a,f*s),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,a,f*s,p),t.update(u,n,p))}function d(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,f,0,p);let M=0;for(let m=0;m<p;m++)M+=u[m];t.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function _g(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:nt("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function vg(i,e,t){const n=new WeakMap,r=new mt;function a(s,o,l){const c=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let T=0;p===!0&&(T=1),_===!0&&(T=2),M===!0&&(T=3);let x=o.attributes.position.count*T,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*A*4*f),C=new Vc(b,x,A,f);C.type=sn,C.needsUpdate=!0;const v=T*4;for(let R=0;R<f;R++){const D=m[R],B=h[R],N=S[R],I=x*A*4*R;for(let z=0;z<D.count;z++){const q=z*v;p===!0&&(r.fromBufferAttribute(D,z),b[I+q+0]=r.x,b[I+q+1]=r.y,b[I+q+2]=r.z,b[I+q+3]=0),_===!0&&(r.fromBufferAttribute(B,z),b[I+q+4]=r.x,b[I+q+5]=r.y,b[I+q+6]=r.z,b[I+q+7]=0),M===!0&&(r.fromBufferAttribute(N,z),b[I+q+8]=r.x,b[I+q+9]=r.y,b[I+q+10]=r.z,b[I+q+11]=N.itemSize===4?r.w:1)}}u={count:f,texture:C,size:new ce(x,A)},n.set(o,u),o.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function xg(i,e,t,n,r){let a=new WeakMap;function s(c){const d=r.render.frame,f=c.geometry,u=e.get(c,f);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==d&&(p.update(),a.set(p,d))}return u}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const Sg={[Cc]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Pc]:"CINEON_TONE_MAPPING",[co]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Lc]:"CUSTOM_TONE_MAPPING"};function Mg(i,e,t,n,r,a){const s=new ln(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new _t;c.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ye([0,2,0,0,2,0],2));const d=new rf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Rt(c,d),u=new ya(-1,1,1,-1,0,1);let p=null,_=null,M=!1,m,h=null,S=[],T=!1;this.setSize=function(x,A){s.setSize(x,A),o!==null&&o.setSize(x,A),l!==null&&l.setSize(x,A);for(let b=0;b<S.length;b++){const C=S[b];C.setSize&&C.setSize(x,A)}},this.setEffects=function(x){S=x,T=S.length>0&&S[0].isRenderPass===!0;const A=s.width,b=s.height;S.length>0&&o===null&&(o=new ln(A,b,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(A,b,{type:vn,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<S.length;C++){const v=S[C];v.setSize&&v.setSize(A,b)}},this.begin=function(x,A){if(M||x.toneMapping===mn&&S.length===0)return!1;if(h=A,A!==null){const b=A.width,C=A.height;(s.width!==b||s.height!==C)&&this.setSize(b,C)}return T===!1&&x.setRenderTarget(s),m=x.toneMapping,x.toneMapping=mn,!0},this.hasRenderPass=function(){return T},this.end=function(x,A){x.toneMapping=m,M=!0;let b=s,C=o;for(let v=0;v<S.length;v++){const w=S[v];w.enabled!==!1&&(w.render(x,C,b,A),w.needsSwap!==!1&&(b=C,C=C===o?l:o))}if(p!==x.outputColorSpace||_!==x.toneMapping){p=x.outputColorSpace,_=x.toneMapping,d.defines={},tt.getTransfer(p)===lt&&(d.defines.SRGB_TRANSFER="");const v=Sg[_];v&&(d.defines[v]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,x.setRenderTarget(h),x.render(f,u),h=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const wu=new Dt,io=new pr(1,1),Cu=new Vc,Ru=new Qd,Pu=new Jc,Kl=[],Zl=[],Jl=new Float32Array(16),$l=new Float32Array(9),Ql=new Float32Array(4);function Gi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=Kl[r];if(a===void 0&&(a=new Float32Array(r),Kl[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ea(i,e){let t=Zl[e];t===void 0&&(t=new Int32Array(e),Zl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function Eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function Tg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;Ql.set(n),i.uniformMatrix2fv(this.addr,!1,Ql),At(t,n)}}function wg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;$l.set(n),i.uniformMatrix3fv(this.addr,!1,$l),At(t,n)}}function Cg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;Jl.set(n),i.uniformMatrix4fv(this.addr,!1,Jl),At(t,n)}}function Rg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Ig(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function Og(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?(io.compareFunction=t.isReversedDepthBuffer()?xo:vo,a=io):a=wu,t.setTexture2D(e||a,r)}function kg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ru,r)}function Bg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Pu,r)}function zg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Cu,r)}function Gg(i){switch(i){case 5126:return yg;case 35664:return bg;case 35665:return Eg;case 35666:return Ag;case 35674:return Tg;case 35675:return wg;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ig;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}function Vg(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){const t=Gi(e,this.size,2);i.uniform2fv(this.addr,t)}function Wg(i,e){const t=Gi(e,this.size,3);i.uniform3fv(this.addr,t)}function Xg(i,e){const t=Gi(e,this.size,4);i.uniform4fv(this.addr,t)}function qg(i,e){const t=Gi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yg(i,e){const t=Gi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kg(i,e){const t=Gi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zg(i,e){i.uniform1iv(this.addr,e)}function Jg(i,e){i.uniform2iv(this.addr,e)}function $g(i,e){i.uniform3iv(this.addr,e)}function Qg(i,e){i.uniform4iv(this.addr,e)}function jg(i,e){i.uniform1uiv(this.addr,e)}function e_(i,e){i.uniform2uiv(this.addr,e)}function t_(i,e){i.uniform3uiv(this.addr,e)}function n_(i,e){i.uniform4uiv(this.addr,e)}function i_(i,e,t){const n=this.cache,r=e.length,a=Ea(t,r);Et(n,a)||(i.uniform1iv(this.addr,a),At(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=io:s=wu;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function r_(i,e,t){const n=this.cache,r=e.length,a=Ea(t,r);Et(n,a)||(i.uniform1iv(this.addr,a),At(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Ru,a[s])}function a_(i,e,t){const n=this.cache,r=e.length,a=Ea(t,r);Et(n,a)||(i.uniform1iv(this.addr,a),At(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Pu,a[s])}function s_(i,e,t){const n=this.cache,r=e.length,a=Ea(t,r);Et(n,a)||(i.uniform1iv(this.addr,a),At(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Cu,a[s])}function o_(i){switch(i){case 5126:return Vg;case 35664:return Hg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Kg;case 5124:case 35670:return Zg;case 35667:case 35671:return Jg;case 35668:case 35672:return $g;case 35669:case 35673:return Qg;case 5125:return jg;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return s_}}class l_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gg(t.type)}}class c_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}}class u_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],n)}}}const ls=/(\w+)(\])?(\[|\.)?/g;function jl(i,e){i.seq.push(e),i.map[e.id]=e}function d_(i,e,t){const n=i.name,r=n.length;for(ls.lastIndex=0;;){const a=ls.exec(n),s=ls.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){jl(t,c===void 0?new l_(o,i,e):new c_(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new u_(o),jl(t,f)),t=f}}}class aa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);d_(o,l,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function ec(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const h_=37297;let f_=0;function p_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const tc=new Xe;function m_(i){tt._getMatrix(tc,tt.workingColorSpace,i);const e=`mat3( ${tc.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case ha:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+p_(i.getShaderSource(e),o)}else return a}function g_(i,e){const t=m_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const __={[Cc]:"Linear",[Rc]:"Reinhard",[Pc]:"Cineon",[co]:"ACESFilmic",[Dc]:"AgX",[Ic]:"Neutral",[Lc]:"Custom"};function v_(i,e){const t=__[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $r=new P;function x_(){tt.getLuminanceCoefficients($r);const i=$r.x.toFixed(4),e=$r.y.toFixed(4),t=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ji).join(`
`)}function M_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function y_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function ji(i){return i!==""}function ic(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ro(i){return i.replace(b_,A_)}const E_=new Map;function A_(i,e){let t=$e[e];if(t===void 0){const n=E_.get(e);if(n!==void 0)t=$e[n],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ro(t)}const T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ac(i){return i.replace(T_,w_)}function w_(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function sc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const C_={[tr]:"SHADOWMAP_TYPE_PCF",[$i]:"SHADOWMAP_TYPE_VSM"};function R_(i){return C_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const P_={[si]:"ENVMAP_TYPE_CUBE",[Fi]:"ENVMAP_TYPE_CUBE",[xa]:"ENVMAP_TYPE_CUBE_UV"};function L_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":P_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const D_={[Fi]:"ENVMAP_MODE_REFRACTION"};function I_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const N_={[lo]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[md]:"ENVMAP_BLENDING_ADD"};function U_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":N_[i.combine]||"ENVMAP_BLENDING_NONE"}function F_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function O_(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=R_(t),c=L_(t),d=I_(t),f=U_(t),u=F_(t),p=S_(t),_=M_(a),M=r.createProgram();let m,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ji).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ji).join(`
`),h.length>0&&(h+=`
`)):(m=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ji).join(`
`),h=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?$e.tonemapping_pars_fragment:"",t.toneMapping!==mn?v_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,g_("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ji).join(`
`)),s=ro(s),s=ic(s,t),s=rc(s,t),o=ro(o),o=ic(o,t),o=rc(o,t),s=ac(s),o=ac(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const T=S+m+s,x=S+h+o,A=ec(r,r.VERTEX_SHADER,T),b=ec(r,r.FRAGMENT_SHADER,x);r.attachShader(M,A),r.attachShader(M,b),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function C(D){if(i.debug.checkShaderErrors){const B=r.getProgramInfoLog(M)||"",N=r.getShaderInfoLog(A)||"",I=r.getShaderInfoLog(b)||"",z=B.trim(),q=N.trim(),Y=I.trim();let ie=!0,W=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,A,b);else{const J=nc(r,A,"vertex"),ne=nc(r,b,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+J+`
`+ne)}else z!==""?Ge("WebGLProgram: Program Info Log:",z):(q===""||Y==="")&&(W=!1);W&&(D.diagnostics={runnable:ie,programLog:z,vertexShader:{log:q,prefix:m},fragmentShader:{log:Y,prefix:h}})}r.deleteShader(A),r.deleteShader(b),v=new aa(r,M),w=y_(r,M)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(M,h_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f_++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=b,this}let k_=0;class B_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new z_(e),t.set(e,n)),n}}class z_{constructor(e){this.id=k_++,this.code=e,this.usedTimes=0}}function G_(i){return i===oi||i===la||i===ca}function V_(i,e,t,n,r,a){const s=new yo,o=new B_,l=new Set,c=[],d=new Map,f=n.logarithmicDepthBuffer;let u=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function M(v,w,R,D,B,N){const I=D.fog,z=B.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ie=e.get(v.envMap||q,Y),W=ie&&ie.mapping===xa?ie.image.height:null,J=p[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const ne=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,we=ne!==void 0?ne.length:0;let he=0;z.morphAttributes.position!==void 0&&(he=1),z.morphAttributes.normal!==void 0&&(he=2),z.morphAttributes.color!==void 0&&(he=3);let Ze,He,je,K;if(J){const ht=fn[J];Ze=ht.vertexShader,He=ht.fragmentShader}else{Ze=v.vertexShader,He=v.fragmentShader;const ht=o.getVertexShaderStage(v),st=o.getFragmentShaderStage(v);o.update(v,ht,st),je=ht.id,K=st.id}const $=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ke=B.isInstancedMesh===!0,Me=B.isBatchedMesh===!0,Oe=!!v.map,it=!!v.matcap,te=!!ie,ae=!!v.aoMap,se=!!v.lightMap,oe=!!v.bumpMap&&v.wireframe===!1,ue=!!v.normalMap,Pe=!!v.displacementMap,Ue=!!v.emissiveMap,ze=!!v.metalnessMap,Ve=!!v.roughnessMap,L=v.anisotropy>0,rt=v.clearcoat>0,ee=v.dispersion>0,E=v.retroreflectivity>0,g=v.iridescence>0,U=v.sheen>0,O=v.transmission>0,H=L&&!!v.anisotropyMap,le=rt&&!!v.clearcoatMap,de=rt&&!!v.clearcoatNormalMap,Z=rt&&!!v.clearcoatRoughnessMap,Q=g&&!!v.iridescenceMap,pe=g&&!!v.iridescenceThicknessMap,Ie=U&&!!v.sheenColorMap,ve=U&&!!v.sheenRoughnessMap,me=!!v.specularMap,Ne=!!v.specularColorMap,Be=!!v.specularIntensityMap,Ke=O&&!!v.transmissionMap,k=O&&!!v.thicknessMap,ge=!!v.gradientMap,j=!!v.alphaMap,_e=v.alphaTest>0,be=!!v.alphaHash,re=!!v.extensions;let Fe=mn;v.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Fe=i.toneMapping);const Le={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Ze,fragmentShader:He,defines:v.defines,customVertexShaderID:je,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Me,batchingColor:Me&&B._colorsTexture!==null,instancing:ke,instancingColor:ke&&B.instanceColor!==null,instancingMorph:ke&&B.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Oe,matcap:it,envMap:te,envMapMode:te&&ie.mapping,envMapCubeUVHeight:W,aoMap:ae,lightMap:se,bumpMap:oe,normalMap:ue,displacementMap:Pe,emissiveMap:Ue,normalMapObjectSpace:ue&&v.normalMapType===vd,normalMapTangentSpace:ue&&v.normalMapType===ua,packedNormalMap:ue&&v.normalMapType===ua&&G_(v.normalMap.format),metalnessMap:ze,roughnessMap:Ve,anisotropy:L,anisotropyMap:H,clearcoat:rt,clearcoatMap:le,clearcoatNormalMap:de,clearcoatRoughnessMap:Z,dispersion:ee,retroreflection:E,iridescence:g,iridescenceMap:Q,iridescenceThicknessMap:pe,sheen:U,sheenColorMap:Ie,sheenRoughnessMap:ve,specularMap:me,specularColorMap:Ne,specularIntensityMap:Be,transmission:O,transmissionMap:Ke,thicknessMap:k,gradientMap:ge,opaque:v.transparent===!1&&v.blending===nr&&v.alphaToCoverage===!1,alphaMap:j,alphaTest:_e,alphaHash:be,combine:v.combine,mapUv:Oe&&_(v.map.channel),aoMapUv:ae&&_(v.aoMap.channel),lightMapUv:se&&_(v.lightMap.channel),bumpMapUv:oe&&_(v.bumpMap.channel),normalMapUv:ue&&_(v.normalMap.channel),displacementMapUv:Pe&&_(v.displacementMap.channel),emissiveMapUv:Ue&&_(v.emissiveMap.channel),metalnessMapUv:ze&&_(v.metalnessMap.channel),roughnessMapUv:Ve&&_(v.roughnessMap.channel),anisotropyMapUv:H&&_(v.anisotropyMap.channel),clearcoatMapUv:le&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(v.sheenRoughnessMap.channel),specularMapUv:me&&_(v.specularMap.channel),specularColorMapUv:Ne&&_(v.specularColorMap.channel),specularIntensityMapUv:Be&&_(v.specularIntensityMap.channel),transmissionMapUv:Ke&&_(v.transmissionMap.channel),thicknessMapUv:k&&_(v.thicknessMap.channel),alphaMapUv:j&&_(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ue||L),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(Oe||j),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:he,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Oe&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===lt,decodeVideoTextureEmissive:Ue&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Cn,flipSided:v.side===Vt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function m(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(h(w,v),S(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function h(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function S(v,w){s.disableAll(),w.instancing&&s.enable(0),w.instancingColor&&s.enable(1),w.instancingMorph&&s.enable(2),w.matcap&&s.enable(3),w.envMap&&s.enable(4),w.normalMapObjectSpace&&s.enable(5),w.normalMapTangentSpace&&s.enable(6),w.clearcoat&&s.enable(7),w.iridescence&&s.enable(8),w.alphaTest&&s.enable(9),w.vertexColors&&s.enable(10),w.vertexAlphas&&s.enable(11),w.vertexUv1s&&s.enable(12),w.vertexUv2s&&s.enable(13),w.vertexUv3s&&s.enable(14),w.vertexTangents&&s.enable(15),w.anisotropy&&s.enable(16),w.alphaHash&&s.enable(17),w.batching&&s.enable(18),w.dispersion&&s.enable(19),w.retroreflection&&s.enable(24),w.batchingColor&&s.enable(20),w.gradientMap&&s.enable(21),w.packedNormalMap&&s.enable(22),w.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),w.fog&&s.enable(0),w.useFog&&s.enable(1),w.flatShading&&s.enable(2),w.logarithmicDepthBuffer&&s.enable(3),w.reversedDepthBuffer&&s.enable(4),w.skinning&&s.enable(5),w.morphTargets&&s.enable(6),w.morphNormals&&s.enable(7),w.morphColors&&s.enable(8),w.premultipliedAlpha&&s.enable(9),w.shadowMapEnabled&&s.enable(10),w.doubleSided&&s.enable(11),w.flipSided&&s.enable(12),w.useDepthPacking&&s.enable(13),w.dithering&&s.enable(14),w.transmission&&s.enable(15),w.sheen&&s.enable(16),w.opaque&&s.enable(17),w.pointsUvs&&s.enable(18),w.decodeVideoTexture&&s.enable(19),w.decodeVideoTextureEmissive&&s.enable(20),w.alphaToCoverage&&s.enable(21),w.numLightProbeGrids>0&&s.enable(22),w.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function T(v){const w=p[v.type];let R;if(w){const D=fn[w];R=ef.clone(D.uniforms)}else R=v.uniforms;return R}function x(v,w){let R=d.get(w);return R!==void 0?++R.usedTimes:(R=new O_(i,w,v,r),c.push(R),d.set(w,R)),R}function A(v){if(--v.usedTimes===0){const w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function C(){o.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:T,acquireProgram:x,releaseProgram:A,releaseShaderCache:b,programs:c,dispose:C}}function H_(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,l){i.get(s)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function W_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function oc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lc(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,M,m,h){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:_,materialVariant:s(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:h},i[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=_,S.materialVariant=s(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=m,S.group=h),e++,S}function l(u,p,_,M,m,h,S){S.reversedDepth===!0&&(m=-m);const T=o(u,p,_,M,m,h);_.transmission>0?n.push(T):_.transparent===!0?r.push(T):t.push(T)}function c(u,p,_,M,m,h){const S=o(u,p,_,M,m,h);_.transmission>0?n.unshift(S):_.transparent===!0?r.unshift(S):t.unshift(S)}function d(u,p){t.length>1&&t.sort(u||W_),n.length>1&&n.sort(p||oc),r.length>1&&r.sort(p||oc)}function f(){for(let u=e,p=i.length;u<p;u++){const _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:l,unshift:c,finish:f,sort:d}}function X_(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new lc,i.set(n,[s])):r>=a.length?(s=new lc,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function q_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new qe};break;case"SpotLight":t={position:new P,direction:new P,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Y_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let K_=0;function Z_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J_(i){const e=new q_,t=Y_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const r=new P,a=new ct,s=new ct;function o(c){let d=0,f=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let p=0,_=0,M=0,m=0,h=0,S=0,T=0,x=0,A=0,b=0,C=0,v=0,w=0,R=0;c.sort(Z_);for(let B=0,N=c.length;B<N;B++){const I=c[B],z=I.color,q=I.intensity,Y=I.distance;let ie=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===oi?ie=I.shadow.map.texture:ie=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=z.r*q,f+=z.g*q,u+=z.b*q;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],q);R++}else if(I.isSunLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const J=I.shadow,ne=t.get(I);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[_]=ne,n.sunShadowMap[_]=ie;const we=J.getViewportCount();for(let he=0;he<we;he++)n.sunShadowMatrix[M+he]=J.getMatrix(he),n.sunShadowCascade[M+he]=J._cascadeData[he];M+=we,_++}n.sun[p]=W,p++}else if(I.isDirectionalLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const J=I.shadow,ne=t.get(I);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=W,m++}else if(I.isSpotLight){const W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(z).multiplyScalar(q),W.distance=Y,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[S]=W;const J=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,J.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[S]=J.matrix,I.castShadow){const ne=t.get(I);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.spotShadow[S]=ne,n.spotShadowMap[S]=ie,C++}S++}else if(I.isRectAreaLight){const W=e.get(I);W.color.copy(z).multiplyScalar(q),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=W,T++}else if(I.isPointLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const J=I.shadow,ne=t.get(I);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,ne.shadowCameraNear=J.camera.near,ne.shadowCameraFar=J.camera.far,n.pointShadow[h]=ne,n.pointShadowMap[h]=ie,n.pointShadowMatrix[h]=I.shadow.matrix,b++}n.point[h]=W,h++}else if(I.isHemisphereLight){const W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(q),W.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[x]=W,x++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;const D=n.hash;(D.sunLength!==p||D.directionalLength!==m||D.pointLength!==h||D.spotLength!==S||D.rectAreaLength!==T||D.hemiLength!==x||D.numSunShadows!==_||D.numDirectionalShadows!==A||D.numPointShadows!==b||D.numSpotShadows!==C||D.numSpotMaps!==v||D.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=S,n.rectArea.length=T,n.point.length=h,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,D.sunLength=p,D.directionalLength=m,D.pointLength=h,D.spotLength=S,D.rectAreaLength=T,D.hemiLength=x,D.numSunShadows=_,D.numDirectionalShadows=A,D.numPointShadows=b,D.numSpotShadows=C,D.numSpotMaps=v,D.numLightProbes=R,n.version=K_++)}function l(c,d){let f=0,u=0,p=0,_=0,M=0,m=0;const h=d.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){const x=c[S];if(x.isSunLight){const A=n.sun[f];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(h),f++}else if(x.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(h),u++}else if(x.isSpotLight){const A=n.spot[_];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(h),A.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(h),_++}else if(x.isRectAreaLight){const A=n.rectArea[M];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(h),s.identity(),a.copy(x.matrixWorld),a.premultiply(h),s.extractRotation(a),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),M++}else if(x.isPointLight){const A=n.point[p];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(h),p++}else if(x.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(h),m++}}}return{setup:o,setupView:l,state:n}}function cc(i){const e=new J_(i),t=[],n=[],r=[];function a(u){f.camera=u,t.length=0,n.length=0,r.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function l(u){r.push(u)}function c(){e.setup(t)}function d(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:c,setupLightsView:d,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function $_(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new cc(i),e.set(r,[o])):a>=s.length?(o=new cc(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j_=`uniform sampler2D shadow_pass;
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
}`,e0=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],t0=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],uc=new ct,Ji=new P,cs=new P;function n0(i,e,t){let n=new bo;const r=new ce,a=new ce,s=new mt,o=new sf,l=new of,c={},d=t.maxTextureSize,f={[ai]:Vt,[Vt]:ai,[Cn]:Cn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Q_,fragmentShader:j_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new _t;_.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Rt(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let h=this.type;this.render=function(b,C,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Ac&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);const w=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ln),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const N=h!==this.type;N&&C.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=b.length;I<z;I++){const q=b[I],Y=q.shadow;if(Y===void 0){Ge("WebGLShadowMap:",q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const ie=Y.getFrameExtents();r.multiply(ie),a.copy(Y.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/ie.x),r.x=a.x*ie.x,Y.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/ie.y),r.y=a.y*ie.y,Y.mapSize.y=a.y));const W=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=W,Y.map===null||N===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===$i){if(q.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new ln(r.x,r.y,{format:oi,type:vn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),Y.map.texture.name=q.name+".shadowMap",Y.map.depthTexture=new pr(r.x,r.y,sn),Y.map.depthTexture.name=q.name+".shadowMapDepth",Y.map.depthTexture.format=In,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Lt,Y.map.depthTexture.magFilter=Lt}else q.isPointLight?(Y.map=new Tu(r.x),Y.map.depthTexture=new xh(r.x,_n)):(Y.map=new ln(r.x,r.y),Y.map.depthTexture=new pr(r.x,r.y,_n)),Y.map.depthTexture.name=q.name+".shadowMap",Y.map.depthTexture.format=In,this.type===tr?(Y.map.depthTexture.compareFunction=W?xo:vo,Y.map.depthTexture.minFilter=kt,Y.map.depthTexture.magFilter=kt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Lt,Y.map.depthTexture.magFilter=Lt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);const J=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();q.isPointLight!==!0&&Y.updateMatrices(q,v);for(let ne=0;ne<J;ne++){const we=Y.getCamera(ne);if(q.isPointLight){const he=Y.camera,Ze=Y.matrix,He=q.distance||he.far;He!==he.far&&(he.far=He,he.updateProjectionMatrix()),Ji.setFromMatrixPosition(q.matrixWorld),he.position.copy(Ji),cs.copy(he.position),cs.add(e0[ne]),he.up.copy(t0[ne]),he.lookAt(cs),he.updateMatrixWorld(),Ze.makeTranslation(-Ji.x,-Ji.y,-Ji.z),uc.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(uc,he.coordinateSystem,he.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(Y.map),i.clear());const he=Y.getViewport(ne);s.set(a.x*he.x,a.y*he.y,a.x*he.z,a.y*he.w),B.viewport(s)}n=Y.getFrustum(ne),x(C,v,we,q,this.type)}Y.isPointLightShadow!==!0&&this.type===$i&&S(Y,v),Y.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(w,R,D)};function S(b,C){const v=e.update(M);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new ln(r.x,r.y,{format:oi,type:vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,v,u,M,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,v,p,M,null)}function T(b,C,v,w){let R=null;const D=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const B=R.uuid,N=C.uuid;let I=c[B];I===void 0&&(I={},c[B]=I);let z=I[N];z===void 0&&(z=R.clone(),I[N]=z,C.addEventListener("dispose",A)),R=z}if(R.visible=C.visible,R.wireframe=C.wireframe,w===$i?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:f[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const B=i.properties.get(R);B.light=v}return R}function x(b,C,v,w,R){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===$i)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);const N=e.update(b),I=b.material;if(Array.isArray(I)){const z=N.groups;for(let q=0,Y=z.length;q<Y;q++){const ie=z[q],W=I[ie.materialIndex];if(W&&W.visible){const J=T(b,W,w,R);b.onBeforeShadow(i,b,C,v,N,J,ie),i.renderBufferDirect(v,null,N,J,b,ie),b.onAfterShadow(i,b,C,v,N,J,ie)}}}else if(I.visible){const z=T(b,I,w,R);b.onBeforeShadow(i,b,C,v,N,z,null),i.renderBufferDirect(v,null,N,z,b,null),b.onAfterShadow(i,b,C,v,N,z,null)}}const B=b.children;for(let N=0,I=B.length;N<I;N++)x(B[N],C,v,w,R)}function A(b){b.target.removeEventListener("dispose",A);for(const v in c){const w=c[v],R=b.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function i0(i,e){function t(){let k=!1;const ge=new mt;let j=null;const _e=new mt(0,0,0,0);return{setMask:function(be){j!==be&&!k&&(i.colorMask(be,be,be,be),j=be)},setLocked:function(be){k=be},setClear:function(be,re,Fe,Le,ht){ht===!0&&(be*=Le,re*=Le,Fe*=Le),ge.set(be,re,Fe,Le),_e.equals(ge)===!1&&(i.clearColor(be,re,Fe,Le),_e.copy(ge))},reset:function(){k=!1,j=null,_e.set(-1,0,0,0)}}}function n(){let k=!1,ge=!1,j=null,_e=null,be=null;return{setReversed:function(re){if(ge!==re){const Fe=e.get("EXT_clip_control");re?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ge=re;const Le=be;be=null,this.setClear(Le)}},getReversed:function(){return ge},setTest:function(re){re?$(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(re){j!==re&&!k&&(i.depthMask(re),j=re)},setFunc:function(re){if(ge&&(re=Pd[re]),_e!==re){switch(re){case hs:i.depthFunc(i.NEVER);break;case fs:i.depthFunc(i.ALWAYS);break;case ps:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case ms:i.depthFunc(i.EQUAL);break;case gs:i.depthFunc(i.GEQUAL);break;case _s:i.depthFunc(i.GREATER);break;case vs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=re}},setLocked:function(re){k=re},setClear:function(re){be!==re&&(be=re,ge&&(re=1-re),i.clearDepth(re))},reset:function(){k=!1,j=null,_e=null,be=null,ge=!1}}}function r(){let k=!1,ge=null,j=null,_e=null,be=null,re=null,Fe=null,Le=null,ht=null;return{setTest:function(st){k||(st?$(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(st){ge!==st&&!k&&(i.stencilMask(st),ge=st)},setFunc:function(st,Zt,cn){(j!==st||_e!==Zt||be!==cn)&&(i.stencilFunc(st,Zt,cn),j=st,_e=Zt,be=cn)},setOp:function(st,Zt,cn){(re!==st||Fe!==Zt||Le!==cn)&&(i.stencilOp(st,Zt,cn),re=st,Fe=Zt,Le=cn)},setLocked:function(st){k=st},setClear:function(st){ht!==st&&(i.clearStencil(st),ht=st)},reset:function(){k=!1,ge=null,j=null,_e=null,be=null,re=null,Fe=null,Le=null,ht=null}}}const a=new t,s=new n,o=new r,l=new WeakMap,c=new WeakMap;let d={},f={},u={},p=new WeakMap,_=[],M=null,m=!1,h=null,S=null,T=null,x=null,A=null,b=null,C=null,v=new qe(0,0,0),w=0,R=!1,D=null,B=null,N=null,I=null,z=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ie=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=ie>=1):W.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=ie>=2);let J=null,ne={};const we=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),Ze=new mt().fromArray(we),He=new mt().fromArray(he);function je(k,ge,j,_e){const be=new Uint8Array(4),re=i.createTexture();i.bindTexture(k,re),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<j;Fe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(ge+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return re}const K={};K[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),$(i.DEPTH_TEST),s.setFunc(lr),oe(!1),ue(Zo),$(i.CULL_FACE),ae(Ln);function $(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function fe(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function ke(k,ge){return u[k]!==ge?(i.bindFramebuffer(k,ge),u[k]=ge,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Me(k,ge){let j=_,_e=!1;if(k){j=p.get(ge),j===void 0&&(j=[],p.set(ge,j));const be=k.textures;if(j.length!==be.length||j[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Fe=be.length;re<Fe;re++)j[re]=i.COLOR_ATTACHMENT0+re;j.length=be.length,_e=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,_e=!0);_e&&i.drawBuffers(j)}function Oe(k){return M!==k?(i.useProgram(k),M=k,!0):!1}const it={[Li]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};it[ju]=i.MIN,it[ed]=i.MAX;const te={[td]:i.ZERO,[nd]:i.ONE,[id]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[ad]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(k,ge,j,_e,be,re,Fe,Le,ht,st){if(k===Ln){m===!0&&(fe(i.BLEND),m=!1);return}if(m===!1&&($(i.BLEND),m=!0),k!==Ju){if(k!==h||st!==R){if((S!==Li||A!==Li)&&(i.blendEquation(i.FUNC_ADD),S=Li,A=Li),st)switch(k){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.ONE,i.ONE);break;case $o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",k);break}else switch(k){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $o:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qo:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",k);break}T=null,x=null,b=null,C=null,v.set(0,0,0),w=0,h=k,R=st}return}be=be||ge,re=re||j,Fe=Fe||_e,(ge!==S||be!==A)&&(i.blendEquationSeparate(it[ge],it[be]),S=ge,A=be),(j!==T||_e!==x||re!==b||Fe!==C)&&(i.blendFuncSeparate(te[j],te[_e],te[re],te[Fe]),T=j,x=_e,b=re,C=Fe),(Le.equals(v)===!1||ht!==w)&&(i.blendColor(Le.r,Le.g,Le.b,ht),v.copy(Le),w=ht),h=k,R=!1}function se(k,ge){k.side===Cn?fe(i.CULL_FACE):$(i.CULL_FACE);let j=k.side===Vt;ge&&(j=!j),oe(j),k.blending===nr&&k.transparent===!1?ae(Ln):ae(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);const _e=k.stencilWrite;o.setTest(_e),_e&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ue(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(k){D!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),D=k)}function ue(k){k!==Ku?($(i.CULL_FACE),k!==B&&(k===Zo?i.cullFace(i.BACK):k===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),B=k}function Pe(k){k!==N&&(Y&&i.lineWidth(k),N=k)}function Ue(k,ge,j){k?($(i.POLYGON_OFFSET_FILL),(I!==ge||z!==j)&&(I=ge,z=j,s.getReversed()&&(ge=-ge),i.polygonOffset(ge,j))):fe(i.POLYGON_OFFSET_FILL)}function ze(k){k?$(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Ve(k){k===void 0&&(k=i.TEXTURE0+q-1),J!==k&&(i.activeTexture(k),J=k)}function L(k,ge,j){j===void 0&&(J===null?j=i.TEXTURE0+q-1:j=J);let _e=ne[j];_e===void 0&&(_e={type:void 0,texture:void 0},ne[j]=_e),(_e.type!==k||_e.texture!==ge)&&(J!==j&&(i.activeTexture(j),J=j),i.bindTexture(k,ge||K[k]),_e.type=k,_e.texture=ge)}function rt(){const k=ne[J];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function E(){try{i.compressedTexImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function g(){try{i.texSubImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function U(){try{i.texSubImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function O(){try{i.compressedTexSubImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function H(){try{i.compressedTexSubImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function le(){try{i.texStorage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function de(){try{i.texStorage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function Z(){try{i.texImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function Q(){try{i.texImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function pe(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function Ie(k,ge){f[k]!==ge&&(i.pixelStorei(k,ge),f[k]=ge)}function ve(k){Ze.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ze.copy(k))}function me(k){He.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),He.copy(k))}function Ne(k,ge){let j=c.get(ge);j===void 0&&(j=new WeakMap,c.set(ge,j));let _e=j.get(k);_e===void 0&&(_e=i.getUniformBlockIndex(ge,k.name),j.set(k,_e))}function Be(k,ge){const _e=c.get(ge).get(k);l.get(ge)!==_e&&(i.uniformBlockBinding(ge,_e,k.__bindingPointIndex),l.set(ge,_e))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},J=null,ne={},u={},p=new WeakMap,_=[],M=null,m=!1,h=null,S=null,T=null,x=null,A=null,b=null,C=null,v=new qe(0,0,0),w=0,R=!1,D=null,B=null,N=null,I=null,z=null,Ze.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:$,disable:fe,bindFramebuffer:ke,drawBuffers:Me,useProgram:Oe,setBlending:ae,setMaterial:se,setFlipSided:oe,setCullFace:ue,setLineWidth:Pe,setPolygonOffset:Ue,setScissorTest:ze,activeTexture:Ve,bindTexture:L,unbindTexture:rt,compressedTexImage2D:ee,compressedTexImage3D:E,texImage2D:Z,texImage3D:Q,pixelStorei:Ie,getParameter:pe,updateUBOMapping:Ne,uniformBlockBinding:Be,texStorage2D:le,texStorage3D:de,texSubImage2D:g,texSubImage3D:U,compressedTexSubImage2D:O,compressedTexSubImage3D:H,scissor:ve,viewport:me,reset:Ke}}function r0(i,e,t,n,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,d=new WeakMap,f=new Set;let u;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(E,g){return _?new OffscreenCanvas(E,g):hr("canvas")}function m(E,g,U){let O=1;const H=ee(E);if((H.width>U||H.height>U)&&(O=U/Math.max(H.width,H.height)),O<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const le=Math.floor(O*H.width),de=Math.floor(O*H.height);u===void 0&&(u=M(le,de));const Z=g?M(le,de):u;return Z.width=le,Z.height=de,Z.getContext("2d").drawImage(E,0,0,le,de),Ge("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+le+"x"+de+")."),Z}else return"data"in E&&Ge("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),E;return E}function h(E){return E.generateMipmaps}function S(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(E,g,U,O,H,le=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let de;O&&(de=e.get("EXT_texture_norm16"),de||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=g;if(g===i.RED&&(U===i.FLOAT&&(Z=i.R32F),U===i.HALF_FLOAT&&(Z=i.R16F),U===i.UNSIGNED_BYTE&&(Z=i.R8),U===i.UNSIGNED_SHORT&&de&&(Z=de.R16_EXT),U===i.SHORT&&de&&(Z=de.R16_SNORM_EXT)),g===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.R8UI),U===i.UNSIGNED_SHORT&&(Z=i.R16UI),U===i.UNSIGNED_INT&&(Z=i.R32UI),U===i.BYTE&&(Z=i.R8I),U===i.SHORT&&(Z=i.R16I),U===i.INT&&(Z=i.R32I)),g===i.RG&&(U===i.FLOAT&&(Z=i.RG32F),U===i.HALF_FLOAT&&(Z=i.RG16F),U===i.UNSIGNED_BYTE&&(Z=i.RG8),U===i.UNSIGNED_SHORT&&de&&(Z=de.RG16_EXT),U===i.SHORT&&de&&(Z=de.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RG8UI),U===i.UNSIGNED_SHORT&&(Z=i.RG16UI),U===i.UNSIGNED_INT&&(Z=i.RG32UI),U===i.BYTE&&(Z=i.RG8I),U===i.SHORT&&(Z=i.RG16I),U===i.INT&&(Z=i.RG32I)),g===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),U===i.UNSIGNED_INT&&(Z=i.RGB32UI),U===i.BYTE&&(Z=i.RGB8I),U===i.SHORT&&(Z=i.RGB16I),U===i.INT&&(Z=i.RGB32I)),g===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),U===i.UNSIGNED_INT&&(Z=i.RGBA32UI),U===i.BYTE&&(Z=i.RGBA8I),U===i.SHORT&&(Z=i.RGBA16I),U===i.INT&&(Z=i.RGBA32I)),g===i.RGB&&(U===i.UNSIGNED_SHORT&&de&&(Z=de.RGB16_EXT),U===i.SHORT&&de&&(Z=de.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),g===i.RGBA){const Q=le?ha:tt.getTransfer(H);U===i.FLOAT&&(Z=i.RGBA32F),U===i.HALF_FLOAT&&(Z=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Z=Q===lt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&de&&(Z=de.RGBA16_EXT),U===i.SHORT&&de&&(Z=de.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function A(E,g){let U;return E?g===null||g===_n||g===ur?U=i.DEPTH24_STENCIL8:g===sn?U=i.DEPTH32F_STENCIL8:g===cr&&(U=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===_n||g===ur?U=i.DEPTH_COMPONENT24:g===sn?U=i.DEPTH_COMPONENT32F:g===cr&&(U=i.DEPTH_COMPONENT16),U}function b(E,g){return h(E)===!0||E.isFramebufferTexture&&E.minFilter!==Lt&&E.minFilter!==kt?Math.log2(Math.max(g.width,g.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?g.mipmaps.length:1}function C(E){const g=E.target;g.removeEventListener("dispose",C),w(g),g.isVideoTexture&&d.delete(g),g.isHTMLTexture&&f.delete(g)}function v(E){const g=E.target;g.removeEventListener("dispose",v),D(g)}function w(E){const g=n.get(E);if(g.__webglInit===void 0)return;const U=E.source,O=p.get(U);if(O){const H=O[g.__cacheKey];H.usedTimes--,H.usedTimes===0&&R(E),Object.keys(O).length===0&&p.delete(U)}n.remove(E)}function R(E){const g=n.get(E);i.deleteTexture(g.__webglTexture);const U=E.source,O=p.get(U);delete O[g.__cacheKey],s.memory.textures--}function D(E){const g=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(g.__webglFramebuffer[O]))for(let H=0;H<g.__webglFramebuffer[O].length;H++)i.deleteFramebuffer(g.__webglFramebuffer[O][H]);else i.deleteFramebuffer(g.__webglFramebuffer[O]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[O])}else{if(Array.isArray(g.__webglFramebuffer))for(let O=0;O<g.__webglFramebuffer.length;O++)i.deleteFramebuffer(g.__webglFramebuffer[O]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let O=0;O<g.__webglColorRenderbuffer.length;O++)g.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[O]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const U=E.textures;for(let O=0,H=U.length;O<H;O++){const le=n.get(U[O]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),s.memory.textures--),n.remove(U[O])}n.remove(E)}let B=0;function N(){B=0}function I(){return B}function z(E){B=E}function q(){const E=B;return E>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,E}function Y(E){const g=[];return g.push(E.wrapS),g.push(E.wrapT),g.push(E.wrapR||0),g.push(E.magFilter),g.push(E.minFilter),g.push(E.anisotropy),g.push(E.internalFormat),g.push(E.format),g.push(E.type),g.push(E.generateMipmaps),g.push(E.premultiplyAlpha),g.push(E.flipY),g.push(E.unpackAlignment),g.push(E.colorSpace),g.join()}function ie(E,g){const U=n.get(E);if(E.isVideoTexture&&L(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){const O=E.image;if(O===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(U,E,g);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+g)}function W(E,g){const U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){fe(U,E,g);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+g)}function J(E,g){const U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){fe(U,E,g);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+g)}function ne(E,g){const U=n.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&U.__version!==E.version){ke(U,E,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+g)}const we={[xs]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Ss]:i.MIRRORED_REPEAT},he={[Lt]:i.NEAREST,[gd]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Ze={[Sd]:i.NEVER,[Ad]:i.ALWAYS,[Md]:i.LESS,[vo]:i.LEQUAL,[yd]:i.EQUAL,[xo]:i.GEQUAL,[bd]:i.GREATER,[Ed]:i.NOTEQUAL};function He(E,g){if(g.type===sn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===kt||g.magFilter===Pa||g.magFilter===Mr||g.magFilter===ii||g.minFilter===kt||g.minFilter===Pa||g.minFilter===Mr||g.minFilter===ii)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,we[g.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,we[g.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,we[g.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,he[g.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,he[g.minFilter]),g.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ze[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Lt||g.minFilter!==Mr&&g.minFilter!==ii||g.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function je(E,g){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,g.addEventListener("dispose",C));const O=g.source;let H=p.get(O);H===void 0&&(H={},p.set(O,H));const le=Y(g);if(le!==E.__cacheKey){H[le]===void 0&&(H[le]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,U=!0),H[le].usedTimes++;const de=H[E.__cacheKey];de!==void 0&&(H[E.__cacheKey].usedTimes--,de.usedTimes===0&&R(g)),E.__cacheKey=le,E.__webglTexture=H[le].texture}return U}function K(E,g,U){return Math.floor(Math.floor(E/U)/g)}function $(E,g,U,O){const le=E.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,U,O,g.data);else{le.sort((Ie,ve)=>Ie.start-ve.start);let de=0;for(let Ie=1;Ie<le.length;Ie++){const ve=le[de],me=le[Ie],Ne=ve.start+ve.count,Be=K(me.start,g.width,4),Ke=K(ve.start,g.width,4);me.start<=Ne+1&&Be===Ke&&K(me.start+me.count-1,g.width,4)===Be?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++de,le[de]=me)}le.length=de+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Ie=0,ve=le.length;Ie<ve;Ie++){const me=le[Ie],Ne=Math.floor(me.start/4),Be=Math.ceil(me.count/4),Ke=Ne%g.width,k=Math.floor(Ne/g.width),ge=Be,j=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Ke,k,ge,j,U,O,g.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function fe(E,g,U){let O=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(O=i.TEXTURE_3D);const H=je(E,g),le=g.source;t.bindTexture(O,E.__webglTexture,i.TEXTURE0+U);const de=n.get(le);if(le.version!==de.__version||H===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const j=tt.getPrimaries(tt.workingColorSpace),_e=g.colorSpace===Hn?null:tt.getPrimaries(g.colorSpace),be=g.colorSpace===Hn||j===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let Q=m(g.image,!1,r.maxTextureSize);Q=rt(g,Q);const pe=a.convert(g.format,g.colorSpace),Ie=a.convert(g.type);let ve=x(g.internalFormat,pe,Ie,g.normalized,g.colorSpace,g.isVideoTexture);He(O,g);let me;const Ne=g.mipmaps,Be=g.isVideoTexture!==!0,Ke=de.__version===void 0||H===!0,k=le.dataReady,ge=b(g,Q);if(g.isDepthTexture)ve=A(g.format===ri,g.type),Ke&&(Be?t.texStorage2D(i.TEXTURE_2D,1,ve,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,ve,Q.width,Q.height,0,pe,Ie,null));else if(g.isDataTexture)if(Ne.length>0){Be&&Ke&&t.texStorage2D(i.TEXTURE_2D,ge,ve,Ne[0].width,Ne[0].height);for(let j=0,_e=Ne.length;j<_e;j++)me=Ne[j],Be?k&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,me.width,me.height,pe,Ie,me.data):t.texImage2D(i.TEXTURE_2D,j,ve,me.width,me.height,0,pe,Ie,me.data);g.generateMipmaps=!1}else Be?(Ke&&t.texStorage2D(i.TEXTURE_2D,ge,ve,Q.width,Q.height),k&&$(g,Q,pe,Ie)):t.texImage2D(i.TEXTURE_2D,0,ve,Q.width,Q.height,0,pe,Ie,Q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Be&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ve,Ne[0].width,Ne[0].height,Q.depth);for(let j=0,_e=Ne.length;j<_e;j++)if(me=Ne[j],g.format!==on)if(pe!==null)if(Be){if(k)if(g.layerUpdates.size>0){const be=Hl(me.width,me.height,g.format,g.type);for(const re of g.layerUpdates){const Fe=me.data.subarray(re*be/me.data.BYTES_PER_ELEMENT,(re+1)*be/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,re,me.width,me.height,1,pe,Fe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,me.width,me.height,Q.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,ve,me.width,me.height,Q.depth,0,me.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,me.width,me.height,Q.depth,pe,Ie,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,ve,me.width,me.height,Q.depth,0,pe,Ie,me.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Be&&Ke&&t.texStorage2D(i.TEXTURE_2D,ge,ve,Ne[0].width,Ne[0].height);for(let j=0,_e=Ne.length;j<_e;j++)me=Ne[j],g.format!==on?pe!==null?Be?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,j,ve,me.width,me.height,0,me.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?k&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,me.width,me.height,pe,Ie,me.data):t.texImage2D(i.TEXTURE_2D,j,ve,me.width,me.height,0,pe,Ie,me.data)}else if(g.isDataArrayTexture)if(Be){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ve,Q.width,Q.height,Q.depth),k)if(g.layerUpdates.size>0){const j=Hl(Q.width,Q.height,g.format,g.type);for(const _e of g.layerUpdates){const be=Q.data.subarray(_e*j/Q.data.BYTES_PER_ELEMENT,(_e+1)*j/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,Q.width,Q.height,1,pe,Ie,be)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pe,Ie,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,Q.width,Q.height,Q.depth,0,pe,Ie,Q.data);else if(g.isData3DTexture)Be?(Ke&&t.texStorage3D(i.TEXTURE_3D,ge,ve,Q.width,Q.height,Q.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pe,Ie,Q.data)):t.texImage3D(i.TEXTURE_3D,0,ve,Q.width,Q.height,Q.depth,0,pe,Ie,Q.data);else if(g.isFramebufferTexture){if(Ke)if(Be)t.texStorage2D(i.TEXTURE_2D,ge,ve,Q.width,Q.height);else{let j=Q.width,_e=Q.height;for(let be=0;be<ge;be++)t.texImage2D(i.TEXTURE_2D,be,ve,j,_e,0,pe,Ie,null),j>>=1,_e>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){const j=i.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),Q.parentNode!==j){j.appendChild(Q),f.add(g),j.onpaint=_e=>{const be=_e.changedElements;for(const re of f)be.includes(re.image)&&(re.needsUpdate=!0)},j.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{const be=i.RGBA,re=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,be,re,Fe,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Be&&Ke){const j=ee(Ne[0]);t.texStorage2D(i.TEXTURE_2D,ge,ve,j.width,j.height)}for(let j=0,_e=Ne.length;j<_e;j++)me=Ne[j],Be?k&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,pe,Ie,me):t.texImage2D(i.TEXTURE_2D,j,ve,pe,Ie,me);g.generateMipmaps=!1}else if(Be){if(Ke){const j=ee(Q);t.texStorage2D(i.TEXTURE_2D,ge,ve,j.width,j.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ie,Q)}else t.texImage2D(i.TEXTURE_2D,0,ve,pe,Ie,Q);h(g)&&S(O),de.__version=le.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function ke(E,g,U){if(g.image.length!==6)return;const O=je(E,g),H=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+U);const le=n.get(H);if(H.version!==le.__version||O===!0){t.activeTexture(i.TEXTURE0+U);const de=tt.getPrimaries(tt.workingColorSpace),Z=g.colorSpace===Hn?null:tt.getPrimaries(g.colorSpace),Q=g.colorSpace===Hn||de===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const pe=g.isCompressedTexture||g.image[0].isCompressedTexture,Ie=g.image[0]&&g.image[0].isDataTexture,ve=[];for(let re=0;re<6;re++)!pe&&!Ie?ve[re]=m(g.image[re],!0,r.maxCubemapSize):ve[re]=Ie?g.image[re].image:g.image[re],ve[re]=rt(g,ve[re]);const me=ve[0],Ne=a.convert(g.format,g.colorSpace),Be=a.convert(g.type),Ke=x(g.internalFormat,Ne,Be,g.normalized,g.colorSpace),k=g.isVideoTexture!==!0,ge=le.__version===void 0||O===!0,j=H.dataReady;let _e=b(g,me);He(i.TEXTURE_CUBE_MAP,g);let be;if(pe){k&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ke,me.width,me.height);for(let re=0;re<6;re++){be=ve[re].mipmaps;for(let Fe=0;Fe<be.length;Fe++){const Le=be[Fe];g.format!==on?Ne!==null?k?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,Le.width,Le.height,Ne,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,Ke,Le.width,Le.height,0,Le.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,Le.width,Le.height,Ne,Be,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,Ke,Le.width,Le.height,0,Ne,Be,Le.data)}}}else{if(be=g.mipmaps,k&&ge){be.length>0&&_e++;const re=ee(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ke,re.width,re.height)}for(let re=0;re<6;re++)if(Ie){k?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ve[re].width,ve[re].height,Ne,Be,ve[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ke,ve[re].width,ve[re].height,0,Ne,Be,ve[re].data);for(let Fe=0;Fe<be.length;Fe++){const ht=be[Fe].image[re].image;k?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,ht.width,ht.height,Ne,Be,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,Ke,ht.width,ht.height,0,Ne,Be,ht.data)}}else{k?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ne,Be,ve[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ke,Ne,Be,ve[re]);for(let Fe=0;Fe<be.length;Fe++){const Le=be[Fe];k?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,Ne,Be,Le.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,Ke,Ne,Be,Le.image[re])}}}h(g)&&S(i.TEXTURE_CUBE_MAP),le.__version=H.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function Me(E,g,U,O,H,le){const de=a.convert(U.format,U.colorSpace),Z=a.convert(U.type),Q=x(U.internalFormat,de,Z,U.normalized,U.colorSpace),pe=n.get(g),Ie=n.get(U);if(Ie.__renderTarget=g,!pe.__hasExternalTextures){const ve=Math.max(1,g.width>>le),me=Math.max(1,g.height>>le);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,le,Q,ve,me,g.depth,0,de,Z,null):t.texImage2D(H,le,Q,ve,me,0,de,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,H,Ie.__webglTexture,0,ze(g)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,H,Ie.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(E,g,U){if(i.bindRenderbuffer(i.RENDERBUFFER,E),g.depthBuffer){const O=g.depthTexture,H=O&&O.isDepthTexture?O.type:null,le=A(g.stencilBuffer,H),de=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(g),le,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(g),le,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,le,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,E)}else{const O=g.textures;for(let H=0;H<O.length;H++){const le=O[H],de=a.convert(le.format,le.colorSpace),Z=a.convert(le.type),Q=x(le.internalFormat,de,Z,le.normalized,le.colorSpace);Ve(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(g),Q,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(g),Q,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Q,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(E,g,U){const O=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const H=n.get(g.depthTexture);if(H.__renderTarget=g,(!H.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),O){if(H.__webglInit===void 0&&(H.__webglInit=!0,g.depthTexture.addEventListener("dispose",C)),H.__webglTexture===void 0){H.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),He(i.TEXTURE_CUBE_MAP,g.depthTexture);const pe=a.convert(g.depthTexture.format),Ie=a.convert(g.depthTexture.type);let ve;g.depthTexture.format===In?ve=i.DEPTH_COMPONENT24:g.depthTexture.format===ri&&(ve=i.DEPTH24_STENCIL8);for(let me=0;me<6;me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ve,g.width,g.height,0,pe,Ie,null)}}else ie(g.depthTexture,0);const le=H.__webglTexture,de=ze(g),Z=O?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,Q=g.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===In)Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,le,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,le,0);else if(g.depthTexture.format===ri)Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,le,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(E){const g=n.get(E),U=E.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==E.depthTexture){const O=E.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),O){const H=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,O.removeEventListener("dispose",H)};O.addEventListener("dispose",H),g.__depthDisposeCallback=H}g.__boundDepthTexture=O}if(E.depthTexture&&!g.__autoAllocateDepthBuffer)if(U)for(let O=0;O<6;O++)it(g.__webglFramebuffer[O],E,O);else{const O=E.texture.mipmaps;O&&O.length>0?it(g.__webglFramebuffer[0],E,0):it(g.__webglFramebuffer,E,0)}else if(U){g.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[O]),g.__webglDepthbuffer[O]===void 0)g.__webglDepthbuffer[O]=i.createRenderbuffer(),Oe(g.__webglDepthbuffer[O],E,!1);else{const H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=g.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,le)}}else{const O=E.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Oe(g.__webglDepthbuffer,E,!1);else{const H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,le)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(E,g,U){const O=n.get(E);g!==void 0&&Me(O.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&te(E)}function se(E){const g=E.texture,U=n.get(E),O=n.get(g);E.addEventListener("dispose",v);const H=E.textures,le=E.isWebGLCubeRenderTarget===!0,de=H.length>1;if(de||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=g.version,s.memory.textures++),le){U.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[Z]=[];for(let Q=0;Q<g.mipmaps.length;Q++)U.__webglFramebuffer[Z][Q]=i.createFramebuffer()}else U.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let Z=0;Z<g.mipmaps.length;Z++)U.__webglFramebuffer[Z]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(de)for(let Z=0,Q=H.length;Z<Q;Z++){const pe=n.get(H[Z]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),s.memory.textures++)}if(E.samples>0&&Ve(E)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Z=0;Z<H.length;Z++){const Q=H[Z];U.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[Z]);const pe=a.convert(Q.format,Q.colorSpace),Ie=a.convert(Q.type),ve=x(Q.internalFormat,pe,Ie,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),me=ze(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ve,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,U.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(U.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),He(i.TEXTURE_CUBE_MAP,g);for(let Z=0;Z<6;Z++)if(g.mipmaps&&g.mipmaps.length>0)for(let Q=0;Q<g.mipmaps.length;Q++)Me(U.__webglFramebuffer[Z][Q],E,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else Me(U.__webglFramebuffer[Z],E,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);h(g)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let Z=0,Q=H.length;Z<Q;Z++){const pe=H[Z],Ie=n.get(pe);let ve=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ve=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,Ie.__webglTexture),He(ve,pe),Me(U.__webglFramebuffer,E,pe,i.COLOR_ATTACHMENT0+Z,ve,0),h(pe)&&S(ve)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,O.__webglTexture),He(Z,g),g.mipmaps&&g.mipmaps.length>0)for(let Q=0;Q<g.mipmaps.length;Q++)Me(U.__webglFramebuffer[Q],E,g,i.COLOR_ATTACHMENT0,Z,Q);else Me(U.__webglFramebuffer,E,g,i.COLOR_ATTACHMENT0,Z,0);h(g)&&S(Z),t.unbindTexture()}E.depthBuffer&&te(E)}function oe(E){const g=E.textures;for(let U=0,O=g.length;U<O;U++){const H=g[U];if(h(H)){const le=T(E),de=n.get(H).__webglTexture;t.bindTexture(le,de),S(le),t.unbindTexture()}}}const ue=[],Pe=[];function Ue(E){if(E.samples>0){if(Ve(E)===!1){const g=E.textures,U=E.width,O=E.height;let H=i.COLOR_BUFFER_BIT;const le=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(E),Z=g.length>1;if(Z)for(let pe=0;pe<g.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);const Q=E.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let pe=0;pe<g.length;pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[pe]);const Ie=n.get(g[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,U,O,0,0,U,O,H,i.NEAREST),l===!0&&(ue.length=0,Pe.length=0,ue.push(i.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(ue.push(le),Pe.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let pe=0;pe<g.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,de.__webglColorRenderbuffer[pe]);const Ie=n.get(g[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){const g=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ze(E){return Math.min(r.maxSamples,E.samples)}function Ve(E){const g=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function L(E){const g=s.render.frame;d.get(E)!==g&&(d.set(E,g),E.update())}function rt(E,g){const U=E.colorSpace,O=E.format,H=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==da&&U!==Hn&&(tt.getTransfer(U)===lt?(O!==on||H!==Xt)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",U)),g}function ee(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=N,this.getTextureUnits=I,this.setTextureUnits=z,this.setTexture2D=ie,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=ne,this.rebindTextures=ae,this.setupRenderTarget=se,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function a0(i,e){function t(n,r=Hn){let a;const s=tt.getTransfer(r);if(n===Xt)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===zc)return i.RGB;if(n===on)return i.RGBA;if(n===In)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===po)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===oi)return i.RG;if(n===go)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===ta||n===na||n===ia||n===ra)if(s===lt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ta)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ta)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ms||n===ys||n===bs||n===Es)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ms)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ys)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bs)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Es)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===As||n===Ts||n===ws||n===Cs||n===Rs||n===la||n===Ps)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===As||n===Ts)return s===lt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===ws)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cs)return a.COMPRESSED_R11_EAC;if(n===Rs)return a.COMPRESSED_SIGNED_R11_EAC;if(n===la)return a.COMPRESSED_RG11_EAC;if(n===Ps)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ls||n===Ds||n===Is||n===Ns||n===Us||n===Fs||n===Os||n===ks||n===Bs||n===zs||n===Gs||n===Vs||n===Hs||n===Ws)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ls)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ds)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Is)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ns)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Us)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Os)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ks)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ws)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xs||n===qs||n===Ys)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Xs)return s===lt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qs)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ys)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ks||n===Zs||n===ca||n===Js)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ks)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Zs)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Js)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o0=`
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

}`;class l0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new $c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new xn({vertexShader:s0,fragmentShader:o0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Ma(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c0 extends ci{constructor(e,t){super();const n=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",m=new l0,h={},S=t.getContextAttributes();let T=null,x=null;const A=[],b=[],C=new ce;let v=null,w=null;const R=new Ot;R.viewport=new mt;const D=new Ot;D.viewport=new mt;const B=[R,D],N=new gf;let I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let $=A[K];return $===void 0&&($=new Oa,A[K]=$),$.getTargetRaySpace()},this.getControllerGrip=function(K){let $=A[K];return $===void 0&&($=new Oa,A[K]=$),$.getGripSpace()},this.getHand=function(K){let $=A[K];return $===void 0&&($=new Oa,A[K]=$),$.getHandSpace()};function q(K){const $=b.indexOf(K.inputSource);if($===-1)return;const fe=A[$];fe!==void 0&&(fe.update(K.inputSource,K.frame,c||s),fe.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",ie);for(let K=0;K<A.length;K++){const $=b[K];$!==null&&(b[K]=null,A[K].disconnect($))}I=null,z=null,m.reset();for(const K in h)delete h[K];if(e.setRenderTarget(T),p=null,u=null,f=null,r=null,x=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(C.width,C.height,!1),w!==null){const K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(C),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ke=null,Me=null;S.depth&&(Me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?ri:In,ke=S.stencil?ur:_n);const Oe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};f=this.getBinding(),u=f.createProjectionLayer(Oe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new ln(u.textureWidth,u.textureHeight,{format:on,type:Xt,depthTexture:new pr(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ln(p.framebufferWidth,p.framebufferHeight,{format:on,type:Xt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),je.setContext(r),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(K){for(let $=0;$<K.removed.length;$++){const fe=K.removed[$],ke=b.indexOf(fe);ke>=0&&(b[ke]=null,A[ke].disconnect(fe))}for(let $=0;$<K.added.length;$++){const fe=K.added[$];let ke=b.indexOf(fe);if(ke===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=b.length){b.push(fe),ke=Oe;break}else if(b[Oe]===null){b[Oe]=fe,ke=Oe;break}if(ke===-1)break}const Me=A[ke];Me&&Me.connect(fe)}}const W=new P,J=new P;function ne(K,$,fe){W.setFromMatrixPosition($.matrixWorld),J.setFromMatrixPosition(fe.matrixWorld);const ke=W.distanceTo(J),Me=$.projectionMatrix.elements,Oe=fe.projectionMatrix.elements,it=Me[14]/(Me[10]-1),te=Me[14]/(Me[10]+1),ae=(Me[9]+1)/Me[5],se=(Me[9]-1)/Me[5],oe=(Me[8]-1)/Me[0],ue=(Oe[8]+1)/Oe[0],Pe=it*oe,Ue=it*ue,ze=ke/(-oe+ue),Ve=ze*-oe;if($.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ve),K.translateZ(ze),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Me[10]===-1)K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const L=it+ze,rt=te+ze,ee=Pe-Ve,E=Ue+(ke-Ve),g=ae*te/rt*L,U=se*te/rt*L;K.projectionMatrix.makePerspective(ee,E,g,U,L,rt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function we(K,$){$===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices($.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let $=K.near,fe=K.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),N.near=D.near=R.near=$,N.far=D.far=R.far=fe,(I!==N.near||z!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,z=N.far),N.layers.mask=K.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;const ke=K.parent,Me=N.cameras;we(N,ke);for(let Oe=0;Oe<Me.length;Oe++)we(Me[Oe],ke);Me.length===2?ne(N,R,D):N.projectionMatrix.copy(R.projectionMatrix),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),he(K,N,ke)};function he(K,$,fe){fe===null?K.matrix.copy($.matrixWorld):(K.matrix.copy(fe.matrixWorld),K.matrix.invert(),K.matrix.multiply($.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return h[K]};let Ze=null;function He(K,$){if(d=$.getViewerPose(c||s),_=$,d!==null){const fe=d.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ke=!1;fe.length!==N.cameras.length&&(N.cameras.length=0,ke=!0);for(let te=0;te<fe.length;te++){const ae=fe[te];let se=null;if(p!==null)se=p.getViewport(ae);else{const ue=f.getViewSubImage(u,ae);se=ue.viewport,te===0&&(e.setRenderTargetTextures(x,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(x))}let oe=B[te];oe===void 0&&(oe=new Ot,oe.layers.enable(te),oe.viewport=new mt,B[te]=oe),oe.matrix.fromArray(ae.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ae.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(se.x,se.y,se.width,se.height),te===0&&(N.matrix.copy(oe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ke===!0&&N.cameras.push(oe)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=n.getBinding();const te=f.getDepthInformation(fe[0]);te&&te.isValid&&te.texture&&m.init(te,r.renderState)}if(Me&&Me.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let te=0;te<fe.length;te++){const ae=fe[te].camera;if(ae){let se=h[ae];se||(se=new $c,h[ae]=se);const oe=f.getCameraImage(ae);se.sourceTexture=oe}}}}for(let fe=0;fe<A.length;fe++){const ke=b[fe],Me=A[fe];ke!==null&&Me!==void 0&&Me.update(ke,$,c||s)}Ze&&Ze(K,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),_=null}const je=new Eu;je.setAnimationLoop(He),this.setAnimationLoop=function(K){Ze=K},this.dispose=function(){}}}const u0=new ct,Lu=new Xe;Lu.set(-1,0,0,0,1,0,0,0,1);function d0(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Mu(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,S,T,x){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(m,h):h.isMeshLambertMaterial?(a(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(m,h),f(m,h)):h.isMeshPhongMaterial?(a(m,h),d(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(m,h),u(m,h),h.isMeshPhysicalMaterial&&p(m,h,x)):h.isMeshMatcapMaterial?(a(m,h),_(m,h)):h.isMeshDepthMaterial?a(m,h):h.isMeshDistanceMaterial?(a(m,h),M(m,h)):h.isMeshNormalMaterial?a(m,h):h.isLineBasicMaterial?(s(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,S,T):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Vt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Vt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const S=e.get(h),T=S.envMap,x=S.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(u0.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lu),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function s(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,S,T){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*S,m.scale.value=T*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,S){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Vt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function M(m,h){const S=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function h0(i,e,t,n){let r={},a={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,A){const b=A.program;n.uniformBlockBinding(x,b)}function c(x,A){let b=r[x.id];b===void 0&&(m(x),b=d(x),r[x.id]=b,x.addEventListener("dispose",S));const C=A.program;n.updateUBOMapping(x,C);const v=e.render.frame;a[x.id]!==v&&(u(x),a[x.id]=v)}function d(x){const A=f();x.__bindingPointIndex=A;const b=i.createBuffer(),C=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,b),b}function f(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const A=r[x.id],b=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let v=0,w=b.length;v<w;v++){const R=b[v];if(Array.isArray(R))for(let D=0,B=R.length;D<B;D++)p(R[D],v,D,C);else p(R,v,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,A,b,C){if(M(x,A,b,C)===!0){const v=x.__offset,w=x.value;if(Array.isArray(w)){let R=0;for(let D=0;D<w.length;D++){const B=w[D],N=h(B);_(B,x.__data,R),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(R+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(w,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function _(x,A,b){typeof x=="number"||typeof x=="boolean"?A[0]=x:x.isMatrix3?(A[0]=x.elements[0],A[1]=x.elements[1],A[2]=x.elements[2],A[3]=0,A[4]=x.elements[3],A[5]=x.elements[4],A[6]=x.elements[5],A[7]=0,A[8]=x.elements[6],A[9]=x.elements[7],A[10]=x.elements[8],A[11]=0):ArrayBuffer.isView(x)?A.set(new x.constructor(x.buffer,x.byteOffset,A.length)):x.toArray(A,b)}function M(x,A,b,C){const v=x.value,w=A+"_"+b;if(C[w]===void 0)return typeof v=="number"||typeof v=="boolean"?C[w]=v:ArrayBuffer.isView(v)?C[w]=v.slice():C[w]=v.clone(),!0;{const R=C[w];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return C[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(x){const A=x.uniforms;let b=0;const C=16;for(let w=0,R=A.length;w<R;w++){const D=Array.isArray(A[w])?A[w]:[A[w]];for(let B=0,N=D.length;B<N;B++){const I=D[B],z=Array.isArray(I.value)?I.value:[I.value];for(let q=0,Y=z.length;q<Y;q++){const ie=z[q],W=h(ie),J=b%C,ne=J%W.boundary,we=J+ne;b+=ne,we!==0&&C-we<W.storage&&(b+=C-we),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=W.storage}}}const v=b%C;return v>0&&(b+=C-v),x.__size=b,x.__cache={},this}function h(x){const A={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(A.boundary=4,A.storage=4):x.isVector2?(A.boundary=8,A.storage=8):x.isVector3||x.isColor?(A.boundary=16,A.storage=12):x.isVector4?(A.boundary=16,A.storage=16):x.isMatrix3?(A.boundary=48,A.storage=48):x.isMatrix4?(A.boundary=64,A.storage=64):x.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(A.boundary=16,A.storage=x.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",x),A}function S(x){const A=x.target;A.removeEventListener("dispose",S);const b=s.indexOf(A.__bindingPointIndex);s.splice(b,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete a[A.id]}function T(){for(const x in r)i.deleteBuffer(r[x]);s=[],r={},a={}}return{bind:l,update:c,dispose:T}}const f0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hn=null;function p0(){return hn===null&&(hn=new Zc(f0,16,16,oi,vn),hn.name="DFG_LUT",hn.minFilter=kt,hn.magFilter=kt,hn.wrapS=Rn,hn.wrapT=Rn,hn.generateMipmaps=!1,hn.needsUpdate=!0),hn}class m0{constructor(e={}){const{canvas:t=Cd(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Xt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=s;const M=p,m=new Set([_o,go,mo]),h=new Set([Xt,_n,cr,ur,ho,fo]),S=new Uint32Array(4),T=new Int32Array(4),x=new P;let A=null,b=null;const C=[],v=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,B=null,N=null,I=null,z=null;this._outputColorSpace=Kt;let q=0,Y=0,ie=null,W=-1,J=null;const ne=new mt,we=new mt;let he=null;const Ze=new qe(0);let He=0,je=t.width,K=t.height,$=1,fe=null,ke=null;const Me=new mt(0,0,je,K),Oe=new mt(0,0,je,K);let it=!1;const te=new bo;let ae=!1,se=!1;const oe=new ct,ue=new P,Pe=new mt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function Ve(){return ie===null?$:1}let L=n;function rt(y,F){return t.getContext(y,F)}let ee,E,g,U,O,H,le,de,Z,Q,pe,Ie,ve,me,Ne,Be,Ke,k,ge,j,_e,be,re;try{const y={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oo}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Zt,!1),L===null){const F="webgl2";if(L=rt(F,y),L===null)throw rt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(y){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Zt,!1),nt("WebGLRenderer: "+y.message),y}function Fe(){ee=new pg(L),ee.init(),_e=new a0(L,ee),E=new rg(L,ee,e,_e),g=new i0(L,ee),E.reversedDepthBuffer&&u&&g.buffers.depth.setReversed(!0),N=L.createFramebuffer(),I=L.createFramebuffer(),z=L.createFramebuffer(),U=new _g(L),O=new H_,H=new r0(L,ee,g,O,E,_e,U),le=new fg(R),de=new xf(L),be=new ng(L,de),Z=new mg(L,de,U,be),Q=new xg(L,Z,de,be,U),k=new vg(L,E,H),Ne=new ag(O),pe=new V_(R,le,ee,E,be,Ne),Ie=new d0(R,O),ve=new X_,me=new $_(ee),Ke=new tg(R,le,g,Q,_,l),Be=new n0(R,Q,E),re=new h0(L,U,E,g),ge=new ig(L,ee,U),j=new gg(L,ee,U),U.programs=pe.programs,R.capabilities=E,R.extensions=ee,R.properties=O,R.renderLists=ve,R.shadowMap=Be,R.state=g,R.info=U}M!==Xt&&(w=new Mg(M,t.width,t.height,o,r,a));const Le=new c0(R,L);this.xr=Le,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const y=ee.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ee.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(y){y!==void 0&&($=y,this.setSize(je,K,!1))},this.getSize=function(y){return y.set(je,K)},this.setSize=function(y,F,X=!0){if(Le.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}je=y,K=F,t.width=Math.floor(y*$),t.height=Math.floor(F*$),X===!0&&(t.style.width=y+"px",t.style.height=F+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(je*$,K*$).floor()},this.setDrawingBufferSize=function(y,F,X){je=y,K=F,$=X,t.width=Math.floor(y*X),t.height=Math.floor(F*X),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(M===Xt){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ne)},this.getViewport=function(y){return y.copy(Me)},this.setViewport=function(y,F,X,G){y.isVector4?Me.set(y.x,y.y,y.z,y.w):Me.set(y,F,X,G),g.viewport(ne.copy(Me).multiplyScalar($).round())},this.getScissor=function(y){return y.copy(Oe)},this.setScissor=function(y,F,X,G){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,F,X,G),g.scissor(we.copy(Oe).multiplyScalar($).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(y){g.setScissorTest(it=y)},this.setOpaqueSort=function(y){fe=y},this.setTransparentSort=function(y){ke=y},this.getClearColor=function(y){return y.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,X=!0){let G=0;if(y){let V=!1;if(ie!==null){const ye=ie.texture.format;V=m.has(ye)}if(V){const ye=ie.texture.type,Ae=h.has(ye),Se=Ke.getClearColor(),Ce=Ke.getClearAlpha(),De=Se.r,Je=Se.g,et=Se.b;Ae?(S[0]=De,S[1]=Je,S[2]=et,S[3]=Ce,L.clearBufferuiv(L.COLOR,0,S)):(T[0]=De,T[1]=Je,T[2]=et,T[3]=Ce,L.clearBufferiv(L.COLOR,0,T))}else G|=L.COLOR_BUFFER_BIT}F&&(G|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Zt,!1),Ke.dispose(),ve.dispose(),me.dispose(),O.dispose(),le.dispose(),Q.dispose(),be.dispose(),re.dispose(),pe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Bo),Le.removeEventListener("sessionend",zo),Kn.stop()};function ht(y){y.preventDefault(),tl("WebGLRenderer: Context Lost."),D=!0}function st(){tl("WebGLRenderer: Context Restored."),D=!1;const y=U.autoReset,F=Be.enabled,X=Be.autoUpdate,G=Be.needsUpdate,V=Be.type;Fe(),U.autoReset=y,Be.enabled=F,Be.autoUpdate=X,Be.needsUpdate=G,Be.type=V}function Zt(y){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function cn(y){const F=y.target;F.removeEventListener("dispose",cn),Bu(F)}function Bu(y){zu(y),O.remove(y)}function zu(y){const F=O.get(y).programs;F!==void 0&&(F.forEach(function(X){pe.releaseProgram(X)}),y.isShaderMaterial&&pe.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,X,G,V,ye){F===null&&(F=Ue);const Ae=V.isMesh&&V.matrixWorld.determinantAffine()<0,Se=Hu(y,F,X,G,V);g.setMaterial(G,Ae);let Ce=X.index,De=1;if(G.wireframe===!0){if(Ce=Z.getWireframeAttribute(X),Ce===void 0)return;De=2}const Je=X.drawRange,et=X.attributes.position;let Re=Je.start*De,ot=(Je.start+Je.count)*De;ye!==null&&(Re=Math.max(Re,ye.start*De),ot=Math.min(ot,(ye.start+ye.count)*De)),Ce!==null?(Re=Math.max(Re,0),ot=Math.min(ot,Ce.count)):et!=null&&(Re=Math.max(Re,0),ot=Math.min(ot,et.count));const St=ot-Re;if(St<0||St===1/0)return;be.setup(V,G,Se,X,Ce);let pt,dt=ge;if(Ce!==null&&(pt=de.get(Ce),dt=j,dt.setIndex(pt)),V.isMesh)G.wireframe===!0?(g.setLineWidth(G.wireframeLinewidth*Ve()),dt.setMode(L.LINES)):dt.setMode(L.TRIANGLES);else if(V.isLine){let It=G.linewidth;It===void 0&&(It=1),g.setLineWidth(It*Ve()),V.isLineSegments?dt.setMode(L.LINES):V.isLineLoop?dt.setMode(L.LINE_LOOP):dt.setMode(L.LINE_STRIP)}else V.isPoints?dt.setMode(L.POINTS):V.isSprite&&dt.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const It=V._multiDrawStarts,Ee=V._multiDrawCounts,Bt=V._multiDrawCount,at=Ce?de.get(Ce).bytesPerElement:1,qt=O.get(G).currentProgram.getUniforms();for(let un=0;un<Bt;un++)qt.setValue(L,"_gl_DrawID",un),dt.render(It[un]/at,Ee[un])}else if(V.isInstancedMesh)dt.renderInstances(Re,St,V.count);else if(X.isInstancedBufferGeometry){const It=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,It);dt.renderInstances(Re,St,Ee)}else dt.render(Re,St)};function ko(y,F,X,G){B!==null&&y.isNodeMaterial&&B.setObject(G,y),ae===!0&&Ne.setState(y,X,!1),y.transparent===!0&&y.side===Cn&&y.forceSinglePass===!1?(y.side=Vt,y.needsUpdate=!0,Sr(y,F,G),y.side=ai,y.needsUpdate=!0,Sr(y,F,G),y.side=Cn):Sr(y,F,G)}this.compile=function(y,F,X=null){X===null&&(X=y),B!==null&&B.renderStart(y,F,X),b=me.get(X),b.init(F),v.push(b),X.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),y!==X&&y.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),se=this.localClippingEnabled,ae=Ne.init(this.clippingPlanes,se),ae===!0&&Ne.setGlobalState(this.clippingPlanes,F),B!==null&&Be.render(b.state.shadowsArray,X,F);const G=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ye=V.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){const Se=ye[Ae];ko(Se,X,F,V),G.add(Se)}else ko(ye,X,F,V),G.add(ye)}),b=v.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(y,F,X=null){const G=this.compile(y,F,X);return new Promise(V=>{function ye(){if(G.forEach(function(Ae){const Ce=O.get(Ae).currentProgram;(Ce===void 0||Ce.isReady())&&G.delete(Ae)}),G.size===0){V(y);return}setTimeout(ye,10)}ee.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ta=null;function Gu(y){Ta&&Ta(y)}function Bo(){Kn.stop()}function zo(){Kn.start()}const Kn=new Eu;Kn.setAnimationLoop(Gu),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(y){Ta=y,Le.setAnimationLoop(y),y===null?Kn.stop():Kn.start()},Le.addEventListener("sessionstart",Bo),Le.addEventListener("sessionend",zo),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(y,F);const X=Le.enabled===!0&&Le.isPresenting===!0,G=w!==null&&(ie===null||X)&&w.begin(R,ie);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(F),F=Le.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,F,ie),b=me.get(y,v.length),b.init(F),b.state.textureUnits=H.getTextureUnits(),v.push(b),oe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),te.setFromProjectionMatrix(oe,pn,F.reversedDepth),se=this.localClippingEnabled,ae=Ne.init(this.clippingPlanes,se),A=ve.get(y,C.length),A.init(),C.push(A),Le.enabled===!0&&Le.isPresenting===!0){const Ae=R.xr.getDepthSensingMesh();Ae!==null&&wa(Ae,F,-1/0,R.sortObjects)}wa(y,F,0,R.sortObjects),A.finish(),B!==null&&B.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(fe,ke),ze=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,ze&&Ke.addToRenderList(A,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&Ne.beginShadows();const V=b.state.shadowsArray;if(Be.render(V,y,F),ae===!0&&Ne.endShadows(),(G&&w.hasRenderPass())===!1){const Ae=A.opaque,Se=A.transmissive;if(b.setupLights(),F.isArrayCamera){const Ce=F.cameras;if(Se.length>0)for(let De=0,Je=Ce.length;De<Je;De++){const et=Ce[De];Vo(Ae,Se,y,et)}ze&&Ke.render(y);for(let De=0,Je=Ce.length;De<Je;De++){const et=Ce[De];Go(A,y,et,et.viewport)}}else Se.length>0&&Vo(Ae,Se,y,F),ze&&Ke.render(y),Go(A,y,F)}ie!==null&&Y===0&&(H.updateMultisampleRenderTarget(ie),H.updateRenderTargetMipmap(ie)),G&&w.end(R),y.isScene===!0&&y.onAfterRender(R,y,F),be.resetDefaultState(),W=-1,J=null,v.pop(),v.length>0?(b=v[v.length-1],H.setTextureUnits(b.state.textureUnits),ae===!0&&Ne.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,C.pop(),C.length>0?A=C[C.length-1]:A=null,B!==null&&B.renderEnd()};function wa(y,F,X,G){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLightProbeGrid)b.pushLightProbeGrid(y);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(te)){G&&Pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(oe);const Ae=Q.update(y),Se=y.material;Se.visible&&A.push(y,Ae,Se,X,Pe.z,null,F)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(te))){const Ae=Q.update(y),Se=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pe.copy(y.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Pe.copy(Ae.boundingSphere.center)),Pe.applyMatrix4(y.matrixWorld).applyMatrix4(oe)),Array.isArray(Se)){const Ce=Ae.groups;for(let De=0,Je=Ce.length;De<Je;De++){const et=Ce[De],Re=Se[et.materialIndex];Re&&Re.visible&&A.push(y,Ae,Re,X,Pe.z,et,F)}}else Se.visible&&A.push(y,Ae,Se,X,Pe.z,null,F)}}const ye=y.children;for(let Ae=0,Se=ye.length;Ae<Se;Ae++)wa(ye[Ae],F,X,G)}function Go(y,F,X,G){const{opaque:V,transmissive:ye,transparent:Ae}=y;b.setupLightsView(X),ae===!0&&Ne.setGlobalState(R.clippingPlanes,X),G&&g.viewport(ne.copy(G)),V.length>0&&xr(V,F,X),ye.length>0&&xr(ye,F,X),Ae.length>0&&xr(Ae,F,X),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Vo(y,F,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){const Re=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new ln(1,1,{generateMipmaps:!0,type:Re?vn:Xt,minFilter:ii,samples:Math.max(4,E.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const ye=b.state.transmissionRenderTarget[G.id],Ae=G.viewport||ne;ye.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);const Se=R.getRenderTarget(),Ce=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(Ze),He=R.getClearAlpha(),He<1&&R.setClearColor(16777215,.5),R.clear(),ze&&Ke.render(X);const Je=R.toneMapping;R.toneMapping=mn;const et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),ae===!0&&Ne.setGlobalState(R.clippingPlanes,G),xr(y,X,G),H.updateMultisampleRenderTarget(ye),H.updateRenderTargetMipmap(ye),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ot=0,St=F.length;ot<St;ot++){const pt=F[ot],{object:dt,geometry:It,material:Ee,group:Bt}=pt;if(Ee.side===Cn&&dt.layers.test(G.layers)){const at=Ee.side;Ee.side=Vt,Ee.needsUpdate=!0,Ho(dt,X,G,It,Ee,Bt),Ee.side=at,Ee.needsUpdate=!0,Re=!0}}Re===!0&&(H.updateMultisampleRenderTarget(ye),H.updateRenderTargetMipmap(ye))}R.setRenderTarget(Se,Ce,De),R.setClearColor(Ze,He),et!==void 0&&(G.viewport=et),R.toneMapping=Je}function xr(y,F,X){const G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,ye=y.length;V<ye;V++){const Ae=y[V],{object:Se,geometry:Ce,group:De}=Ae;let Je=Ae.material;Je.allowOverride===!0&&G!==null&&(Je=G),Se.layers.test(X.layers)&&Ho(Se,F,X,Ce,Je,De)}}function Ho(y,F,X,G,V,ye){B!==null&&V.isNodeMaterial&&B.setObject(y,V),y.onBeforeRender(R,F,X,G,V,ye),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(R,F,X,G,y,ye),V.transparent===!0&&V.side===Cn&&V.forceSinglePass===!1?(V.side=Vt,V.needsUpdate=!0,R.renderBufferDirect(X,F,G,V,y,ye),V.side=ai,V.needsUpdate=!0,R.renderBufferDirect(X,F,G,V,y,ye),V.side=Cn):R.renderBufferDirect(X,F,G,V,y,ye),y.onAfterRender(R,F,X,G,V,ye)}function Sr(y,F,X){F.isScene!==!0&&(F=Ue);const G=O.get(y),V=b.state.lights,ye=b.state.shadowsArray,Ae=V.state.version,Se=pe.getParameters(y,V.state,ye,F,X,b.state.lightProbeGridArray),Ce=pe.getProgramCacheKey(Se);let De=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;const Je=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=le.get(y.envMap||G.environment,Je),G.envMapRotation=G.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",cn),De=new Map,G.programs=De);let et=De.get(Ce);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===Ae)return Xo(y,Se),et}else Se.uniforms=pe.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,X,Se),y.onBeforeCompile(Se,R),et=pe.acquireProgram(Se,Ce),De.set(Ce,et),G.uniforms=Se.uniforms;const Re=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Re.clippingPlanes=Ne.uniform),Xo(y,Se),G.needsLights=Xu(y),G.lightsStateVersion=Ae,G.needsLights&&(Re.ambientLightColor.value=V.state.ambient,Re.lightProbe.value=V.state.probe,Re.sunLights.value=V.state.sun,Re.sunLightShadows.value=V.state.sunShadow,Re.directionalLights.value=V.state.directional,Re.directionalLightShadows.value=V.state.directionalShadow,Re.spotLights.value=V.state.spot,Re.spotLightShadows.value=V.state.spotShadow,Re.rectAreaLights.value=V.state.rectArea,Re.ltc_1.value=V.state.rectAreaLTC1,Re.ltc_2.value=V.state.rectAreaLTC2,Re.pointLights.value=V.state.point,Re.pointLightShadows.value=V.state.pointShadow,Re.hemisphereLights.value=V.state.hemi,Re.sunShadowMatrix.value=V.state.sunShadowMatrix,Re.sunShadowCascade.value=V.state.sunShadowCascade,Re.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Re.spotLightMatrix.value=V.state.spotLightMatrix,Re.spotLightMap.value=V.state.spotLightMap,Re.pointShadowMatrix.value=V.state.pointShadowMatrix),G.lightProbeGrid=b.state.lightProbeGridArray.length>0,G.currentProgram=et,G.uniformsList=null,et}function Wo(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=aa.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Xo(y,F){const X=O.get(y);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Vu(y,F){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;x.setFromMatrixPosition(F.matrixWorld);for(let X=0,G=y.length;X<G;X++){const V=y[X];if(V.texture!==null&&V.boundingBox.containsPoint(x))return V}return null}function Hu(y,F,X,G,V){F.isScene!==!0&&(F=Ue),H.resetTextureUnits();const ye=F.fog,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,Se=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:tt.workingColorSpace,Ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,De=le.get(G.envMap||Ae,Ce),Je=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,et=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Re=!!X.morphAttributes.position,ot=!!X.morphAttributes.normal,St=!!X.morphAttributes.color;let pt=mn;G.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(pt=R.toneMapping);const dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,It=dt!==void 0?dt.length:0,Ee=O.get(G),Bt=b.state.lights;if(ae===!0&&(se===!0||y!==J)){const ft=y===J&&G.id===W;Ne.setState(G,y,ft)}let at=!1;G.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Bt.state.version||Ee.outputColorSpace!==Se||V.isBatchedMesh&&Ee.batching===!1||!V.isBatchedMesh&&Ee.batching===!0||V.isBatchedMesh&&Ee.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ee.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ee.instancing===!1||!V.isInstancedMesh&&Ee.instancing===!0||V.isSkinnedMesh&&Ee.skinning===!1||!V.isSkinnedMesh&&Ee.skinning===!0||V.isInstancedMesh&&Ee.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ee.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ee.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ee.instancingMorph===!1&&V.morphTexture!==null||Ee.envMap!==De||G.fog===!0&&Ee.fog!==ye||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Ne.numPlanes||Ee.numIntersection!==Ne.numIntersection)||Ee.vertexAlphas!==Je||Ee.vertexTangents!==et||Ee.morphTargets!==Re||Ee.morphNormals!==ot||Ee.morphColors!==St||Ee.toneMapping!==pt||Ee.morphTargetsCount!==It||!!Ee.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(at=!0):(at=!0,Ee.__version=G.version);let qt=Ee.currentProgram;at===!0&&(qt=Sr(G,F,V),B&&G.isNodeMaterial&&B.onUpdateProgram(G,qt,Ee));let un=!1,Un=!1,fi=!1;const ut=qt.getUniforms(),xt=Ee.uniforms;if(g.useProgram(qt.program)&&(un=!0,Un=!0,fi=!0),G.id!==W&&(W=G.id,Un=!0),Ee.needsLights){const ft=Vu(b.state.lightProbeGridArray,V);Ee.lightProbeGrid!==ft&&(Ee.lightProbeGrid=ft,Un=!0)}if(un||J!==y){g.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ut.setValue(L,"projectionMatrix",y.projectionMatrix),ut.setValue(L,"viewMatrix",y.matrixWorldInverse);const On=ut.map.cameraPosition;On!==void 0&&On.setValue(L,ue.setFromMatrixPosition(y.matrixWorld)),E.logarithmicDepthBuffer&&ut.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ut.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),J!==y&&(J=y,Un=!0,fi=!0)}if(Ee.needsLights&&(Bt.state.sunShadowMap.length>0&&ut.setValue(L,"sunShadowMap",Bt.state.sunShadowMap,H),Bt.state.directionalShadowMap.length>0&&ut.setValue(L,"directionalShadowMap",Bt.state.directionalShadowMap,H),Bt.state.spotShadowMap.length>0&&ut.setValue(L,"spotShadowMap",Bt.state.spotShadowMap,H),Bt.state.pointShadowMap.length>0&&ut.setValue(L,"pointShadowMap",Bt.state.pointShadowMap,H)),V.isSkinnedMesh){ut.setOptional(L,V,"bindMatrix"),ut.setOptional(L,V,"bindMatrixInverse");const ft=V.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),ut.setValue(L,"boneTexture",ft.boneTexture,H))}V.isBatchedMesh&&(ut.setOptional(L,V,"batchingTexture"),ut.setValue(L,"batchingTexture",V._matricesTexture,H),ut.setOptional(L,V,"batchingIdTexture"),ut.setValue(L,"batchingIdTexture",V._indirectTexture,H),ut.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&ut.setValue(L,"batchingColorTexture",V._colorsTexture,H));const Fn=X.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&k.update(V,X,qt),(Un||Ee.receiveShadow!==V.receiveShadow)&&(Ee.receiveShadow=V.receiveShadow,ut.setValue(L,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(xt.envMapIntensity.value=F.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=p0()),Un){if(ut.setValue(L,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&Wu(xt,fi),ye&&G.fog===!0&&Ie.refreshFogUniforms(xt,ye),Ie.refreshMaterialUniforms(xt,G,$,K,b.state.transmissionRenderTarget[y.id]),Ee.needsLights&&Ee.lightProbeGrid){const ft=Ee.lightProbeGrid;xt.probesSH.value=ft.texture,xt.probesMin.value.copy(ft.boundingBox.min),xt.probesMax.value.copy(ft.boundingBox.max),xt.probesResolution.value.copy(ft.resolution)}aa.upload(L,Wo(Ee),xt,H)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(aa.upload(L,Wo(Ee),xt,H),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ut.setValue(L,"center",V.center),ut.setValue(L,"modelViewMatrix",V.modelViewMatrix),ut.setValue(L,"normalMatrix",V.normalMatrix),ut.setValue(L,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const ft=G.uniformsGroups;for(let On=0,pi=ft.length;On<pi;On++){const Yo=ft[On];re.update(Yo,qt),re.bind(Yo,qt)}}return qt}function Wu(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function Xu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(y,F,X){const G=O.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),O.get(y.texture).__webglTexture=F,O.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const X=O.get(y);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,X=0){ie=y,q=F,Y=X;let G=null,V=!1,ye=!1;if(y){const Se=O.get(y);if(Se.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(L.FRAMEBUFFER,Se.__webglFramebuffer),ne.copy(y.viewport),we.copy(y.scissor),he=y.scissorTest,g.viewport(ne),g.scissor(we),g.setScissorTest(he),W=-1;return}else if(Se.__webglFramebuffer===void 0)H.setupRenderTarget(y);else if(Se.__hasExternalTextures)H.rebindTextures(y,O.get(y.texture).__webglTexture,O.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Je=y.depthTexture;if(Se.__boundDepthTexture!==Je){if(Je!==null&&O.has(Je)&&(y.width!==Je.image.width||y.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(y)}}const Ce=y.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ye=!0);const De=O.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[F])?G=De[F][X]:G=De[F],V=!0):y.samples>0&&H.useMultisampledRTT(y)===!1?G=O.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?G=De[X]:G=De,ne.copy(y.viewport),we.copy(y.scissor),he=y.scissorTest}else ne.copy(Me).multiplyScalar($).floor(),we.copy(Oe).multiplyScalar($).floor(),he=it;if(X!==0&&(G=N),g.bindFramebuffer(L.FRAMEBUFFER,G)&&g.drawBuffers(y,G),g.viewport(ne),g.scissor(we),g.setScissorTest(he),V){const Se=O.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,X)}else if(ye){const Se=F;for(let Ce=0;Ce<y.textures.length;Ce++){const De=O.get(y.textures[Ce]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ce,De.__webglTexture,X,Se)}}else if(y!==null&&X!==0){const Se=O.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,X)}W=-1};function qo(y){const F=O.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=E.textureFormatReadable(y.format),F.__typeReadable=E.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,X,G,V,ye,Ae,Se=0){if(!(y&&y.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=O.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce){g.bindFramebuffer(L.FRAMEBUFFER,Ce);try{const De=y.textures[Se],Je=De.format,et=De.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se);const Re=qo(De);if(Re.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-G&&X>=0&&X<=y.height-V&&L.readPixels(F,X,G,V,_e.convert(Je),_e.convert(et),ye)}finally{const De=ie!==null?O.get(ie).__webglFramebuffer:null;g.bindFramebuffer(L.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,F,X,G,V,ye,Ae,Se=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=O.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce)if(F>=0&&F<=y.width-G&&X>=0&&X<=y.height-V){g.bindFramebuffer(L.FRAMEBUFFER,Ce);const De=y.textures[Se],Je=De.format,et=De.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se);const Re=qo(De);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.bufferData(L.PIXEL_PACK_BUFFER,ye.byteLength,L.STREAM_READ),L.readPixels(F,X,G,V,_e.convert(Je),_e.convert(et),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const St=ie!==null?O.get(ie).__webglFramebuffer:null;g.bindFramebuffer(L.FRAMEBUFFER,St);const pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Rd(L,pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ye),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ot),L.deleteSync(pt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,X=0){const G=Math.pow(2,-X),V=Math.floor(y.image.width*G),ye=Math.floor(y.image.height*G),Ae=F!==null?F.x:0,Se=F!==null?F.y:0;H.setTexture2D(y,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ae,Se,V,ye),g.unbindTexture()},this.copyTextureToTexture=function(y,F,X=null,G=null,V=0,ye=0){let Ae,Se,Ce,De,Je,et,Re,ot,St;const pt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if(X!==null)Ae=X.max.x-X.min.x,Se=X.max.y-X.min.y,Ce=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,Je=X.min.y,et=X.isBox3?X.min.z:0;else{const xt=Math.pow(2,-V);Ae=Math.floor(pt.width*xt),Se=Math.floor(pt.height*xt),y.isDataArrayTexture?Ce=pt.depth:y.isData3DTexture?Ce=Math.floor(pt.depth*xt):Ce=1,De=0,Je=0,et=0}G!==null?(Re=G.x,ot=G.y,St=G.z):(Re=0,ot=0,St=0);const dt=_e.convert(F.format),It=_e.convert(F.type);let Ee;F.isData3DTexture?(H.setTexture3D(F,0),Ee=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(H.setTexture2DArray(F,0),Ee=L.TEXTURE_2D_ARRAY):(H.setTexture2D(F,0),Ee=L.TEXTURE_2D),g.activeTexture(L.TEXTURE0),g.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),g.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),g.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const Bt=g.getParameter(L.UNPACK_ROW_LENGTH),at=g.getParameter(L.UNPACK_IMAGE_HEIGHT),qt=g.getParameter(L.UNPACK_SKIP_PIXELS),un=g.getParameter(L.UNPACK_SKIP_ROWS),Un=g.getParameter(L.UNPACK_SKIP_IMAGES);g.pixelStorei(L.UNPACK_ROW_LENGTH,pt.width),g.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt.height),g.pixelStorei(L.UNPACK_SKIP_PIXELS,De),g.pixelStorei(L.UNPACK_SKIP_ROWS,Je),g.pixelStorei(L.UNPACK_SKIP_IMAGES,et);const fi=y.isDataArrayTexture||y.isData3DTexture,ut=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const xt=O.get(y),Fn=O.get(F),ft=O.get(xt.__renderTarget),On=O.get(Fn.__renderTarget);g.bindFramebuffer(L.READ_FRAMEBUFFER,ft.__webglFramebuffer),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let pi=0;pi<Ce;pi++)fi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,O.get(y).__webglTexture,V,et+pi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,O.get(F).__webglTexture,ye,St+pi)),L.blitFramebuffer(De,Je,Ae,Se,Re,ot,Ae,Se,L.DEPTH_BUFFER_BIT,L.NEAREST);g.bindFramebuffer(L.READ_FRAMEBUFFER,null),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||O.has(y)){const xt=O.get(y),Fn=O.get(F);g.bindFramebuffer(L.READ_FRAMEBUFFER,I),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,z);for(let ft=0;ft<Ce;ft++)fi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.__webglTexture,V,et+ft):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,V),ut?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fn.__webglTexture,ye,St+ft):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fn.__webglTexture,ye),V!==0?L.blitFramebuffer(De,Je,Ae,Se,Re,ot,Ae,Se,L.COLOR_BUFFER_BIT,L.NEAREST):ut?L.copyTexSubImage3D(Ee,ye,Re,ot,St+ft,De,Je,Ae,Se):L.copyTexSubImage2D(Ee,ye,Re,ot,De,Je,Ae,Se);g.bindFramebuffer(L.READ_FRAMEBUFFER,null),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ut?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(Ee,ye,Re,ot,St,Ae,Se,Ce,dt,It,pt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ee,ye,Re,ot,St,Ae,Se,Ce,dt,pt.data):L.texSubImage3D(Ee,ye,Re,ot,St,Ae,Se,Ce,dt,It,pt):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ye,Re,ot,Ae,Se,dt,It,pt.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ye,Re,ot,pt.width,pt.height,dt,pt.data):L.texSubImage2D(L.TEXTURE_2D,ye,Re,ot,Ae,Se,dt,It,pt);g.pixelStorei(L.UNPACK_ROW_LENGTH,Bt),g.pixelStorei(L.UNPACK_IMAGE_HEIGHT,at),g.pixelStorei(L.UNPACK_SKIP_PIXELS,qt),g.pixelStorei(L.UNPACK_SKIP_ROWS,un),g.pixelStorei(L.UNPACK_SKIP_IMAGES,Un),ye===0&&F.generateMipmaps&&L.generateMipmap(Ee),g.unbindTexture()},this.initRenderTarget=function(y){O.get(y).__webglFramebuffer===void 0&&H.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?H.setTextureCube(y,0):y.isData3DTexture?H.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?H.setTexture2DArray(y,0):H.setTexture2D(y,0),g.unbindTexture()},this.resetState=function(){q=0,Y=0,ie=null,g.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class g0 extends Xc{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new zi;e.deleteAttribute("uv");const t=new eo({side:Vt}),n=new eo,r=new ff(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const a=new Rt(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const s=new ph(e,n,6),o=new bt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),s.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),s.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),s.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),s.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),s.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),s.setMatrixAt(5,o.matrix),this.add(s);const l=new Rt(e,Pi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Rt(e,Pi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new Rt(e,Pi(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const f=new Rt(e,Pi(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const u=new Rt(e,Pi(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const p=new Rt(e,Pi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Pi(i){return new af({color:0,emissive:16777215,emissiveIntensity:i})}const Aa=["ja","en","fr","it","de","es","tr","zh-CN","ko","pt-BR","ru"],_0=["studio","finish","color","size","again","save","share","score","back","sound","music","saved","shareText","hint","result","resume","credits","choose","developing"],v0={ja:["手しごと研究室","できあがり","色","大きさ","もう一つ作る","写真を保存","Xで見せる","点","戻る","効果音","音楽","保存しました","「{game}」で作りました。{title} / {score}点","触って作ろう","あなたの作品","続きから","音源クレジット","遊ぶ作品を選ぶ","試作版"],en:["Odd Craft Studio","Finish","Color","Size","Make another","Save photo","Share on X","pts","Back","Sounds","Music","Saved","Made in {game}: {title} / {score} pts","Make it your own","Your creation","Continue","Audio credits","Choose a craft","Prototype"],fr:["Atelier insolite","Terminer","Couleur","Taille","Créer encore","Enregistrer","Partager sur X","pts","Retour","Sons","Musique","Enregistré","Créé dans {game} : {title} / {score} pts","À toi de créer","Ta création","Continuer","Crédits audio","Choisir un atelier","Prototype"],it:["Bottega insolita","Finito","Colore","Misura","Crea ancora","Salva foto","Condividi su X","pt","Indietro","Suoni","Musica","Salvato","Creato in {game}: {title} / {score} pt","Crea a modo tuo","La tua creazione","Continua","Crediti audio","Scegli una creazione","Prototipo"],de:["Kuriose Werkstatt","Fertig","Farbe","Größe","Noch eins","Foto speichern","Auf X teilen","Pkt","Zurück","Klänge","Musik","Gespeichert","Erstellt in {game}: {title} / {score} Pkt","Gestalte selbst","Dein Werk","Weiter","Audio-Credits","Handwerk wählen","Prototyp"],es:["Taller curioso","Terminar","Color","Tamaño","Crear otro","Guardar foto","Compartir en X","pts","Volver","Sonidos","Música","Guardado","Hecho en {game}: {title} / {score} pts","Crea a tu manera","Tu creación","Continuar","Créditos de audio","Elige un taller","Prototipo"],tr:["Tuhaf Atölye","Bitir","Renk","Boyut","Yeniden yap","Fotoğrafı kaydet","X’te paylaş","puan","Geri","Sesler","Müzik","Kaydedildi","{game} eserim: {title} / {score} puan","Kendin tasarla","Eserin","Devam et","Ses kaynakları","Bir el işi seç","Prototip"],"zh-CN":["奇妙手作室","完成","颜色","大小","再做一个","保存照片","分享到X","分","返回","音效","音乐","已保存","在《{game}》制作：{title} / {score}分","动手创造","你的作品","继续","音源信息","选择手作","试玩版"],ko:["별난 공방","완성","색상","크기","하나 더 만들기","사진 저장","X에 공유","점","뒤로","효과음","음악","저장했어요","{game} 작품: {title} / {score}점","직접 만들어 봐요","나의 작품","계속하기","음원 출처","작품 선택","시제품"],"pt-BR":["Ateliê curioso","Finalizar","Cor","Tamanho","Criar outro","Salvar foto","Compartilhar no X","pts","Voltar","Sons","Música","Salvo","Feito em {game}: {title} / {score} pts","Crie do seu jeito","Sua criação","Continuar","Créditos de áudio","Escolha uma arte","Protótipo"],ru:["Странная мастерская","Готово","Цвет","Размер","Создать ещё","Сохранить фото","В X","балл.","Назад","Звуки","Музыка","Сохранено","Моя работа в {game}: {title} / {score} балл.","Твори по-своему","Твоя работа","Продолжить","Источники звука","Выбери мастерскую","Прототип"]},ao=Object.fromEntries(Aa.map(i=>[i,Object.fromEntries(_0.map((e,t)=>[e,v0[i][t]]))])),dc={ja:["もう一度","前回 {before} → 今回 {after}"],en:["Try again","Previous {before} → Now {after}"],fr:["Réessayer","Avant {before} → Maintenant {after}"],it:["Riprova","Prima {before} → Ora {after}"],de:["Erneut versuchen","Vorher {before} → Jetzt {after}"],es:["Reintentar","Antes {before} → Ahora {after}"],tr:["Tekrar dene","Önce {before} → Şimdi {after}"],"zh-CN":["再试一次","上次 {before} → 本次 {after}"],ko:["다시 도전","이전 {before} → 이번 {after}"],"pt-BR":["Tentar de novo","Antes {before} → Agora {after}"],ru:["Попробовать ещё","Было {before} → Сейчас {after}"]};for(const i of Aa)ao[i].again=dc[i][0],ao[i].comparison=dc[i][1];function x0(){const i=new URLSearchParams(location.search).get("lang"),e=n=>n.toLowerCase().startsWith("zh")?"zh-CN":n.toLowerCase().startsWith("pt")?"pt-BR":n.split("-")[0];let t="";try{t=localStorage.getItem("odd-crafts-lang")??""}catch{}for(const n of[i,t,...navigator.languages,document.documentElement.lang,"en"]){if(!n)continue;const r=e(n);if(Aa.includes(r))return document.documentElement.lang=r,r}return"en"}const S0={ja:"日本語",en:"EN",fr:"FR",it:"IT",de:"DE",es:"ES",tr:"TR","zh-CN":"简体中文",ko:"한국어","pt-BR":"PT",ru:"RU"};function M0(){return{ja:{title:"切るまで内緒。",ranks:["伝説の飾り巻き職人","飾り巻き職人","巻き寿司見習い"]},en:{title:"Secret Sushi Roll",ranks:["Legendary Maki Artist","Maki Chef","Maki Apprentice"]},ko:{title:"자르면 보여요",ranks:["전설의 꽃초밥 장인","꽃초밥 요리사","초밥 견습생"]},fr:{title:"Maki surprise",ranks:["Légende du maki","Artiste du maki","Apprenti du maki"]},it:{title:"Maki a sorpresa",ranks:["Leggenda dei maki","Artista dei maki","Apprendista di sushi"]},de:{title:"Geheime Sushirolle",ranks:["Legendärer Maki-Künstler","Maki-Profi","Maki-Lehrling"]},es:{title:"Maki sorpresa",ranks:["Leyenda del maki","Artista del maki","Aprendiz de sushi"]},tr:{title:"Sürpriz Suşi",ranks:["Efsane maki sanatçısı","Maki ustası","Maki çırağı"]},"zh-CN":{title:"切开才知道！",ranks:["传说中的花式寿司大师","花式寿司师傅","寿司学徒"]},"pt-BR":{title:"Maki surpresa",ranks:["Lenda da arte do maki","Mestre do maki","Aprendiz de sushi"]},ru:{title:"Ролл с секретом",ranks:["Легенда фигурных роллов","Мастер роллов","Ученик сушиста"]}}}const y0=new Intl.PluralRules("ru");function hc(i,e,t,n){switch(y0.select(i)){case"one":return e;case"few":return t;default:return n}}const b0={ja:{rice:"しゃもじをドラッグ",spread:"のり全体にごはんを広げよう",fill:"お皿から具をドラッグ。のりで目も作れるよ",placed:"端を引いて長さ調整、中央で移動",roll:"下から巻く。逆に引くと具に戻る",slice:"切りたい所で包丁を上から下へ",more:"場所を変えてもうひと切り",plate:"ドラッグで並べて、タップで回転",buttons:["具をのせる","巻く","切る","盛りつけ","完成"],detail:(i,e)=>`${i}切れ・${e}種類`},en:{rice:"Drag the rice paddle",spread:"Cover the nori with rice",fill:"Drag toppings. Try nori for eyes.",placed:"Drag ends to resize, center to move",roll:"Roll up. Pull back to edit.",slice:"Pick a spot. Drag the knife down",more:"Cut again in a new spot",plate:"Drag to arrange, tap to rotate",buttons:["Add fillings","Roll","Slice","Plate","Done"],detail:(i,e)=>`${i} ${i===1?"piece":"pieces"} · ${e} ${e===1?"kind":"kinds"}`},ko:{rice:"주걱을 드래그해요",spread:"김 위에 밥을 골고루 펴요",fill:"재료를 끌어와요. 김으로 눈을 만들어 볼까요?",placed:"끝을 당겨 길이 조절, 가운데를 끌어 이동",roll:"위로 밀어 말아요. 아래로 당겨 풀어요",slice:"자를 곳에서 칼을 아래로 그어요",more:"다른 곳도 잘라 봐요",plate:"끌어서 놓고 톡 눌러 돌려요",buttons:["재료 올리기","말기","썰기","담기","완성"],detail:(i,e)=>`${i}조각 · ${e}종류`},fr:{rice:"Fais glisser la spatule",spread:"Couvre toute l’algue de riz",fill:"Glisse la garniture depuis l’assiette",placed:"Étire par le bout, déplace par le milieu",roll:"Glisse la natte de bas en haut",slice:"Baisse le couteau là où tu veux couper",more:"Coupe à un autre endroit",plate:"Glisse pour placer, touche pour tourner",buttons:["Garnir","Rouler","Couper","Dresser","Terminer"],detail:(i,e)=>`${i} ${i>1?"tranches":"tranche"} · ${e} ${e>1?"sortes":"sorte"}`},it:{rice:"Trascina la spatola",spread:"Copri tutta l’alga con il riso",fill:"Trascina gli ingredienti dal piatto",placed:"Allunga dai lati, sposta dal centro",roll:"Trascina la stuoia dal basso in su",slice:"Abbassa il coltello dove vuoi tagliare",more:"Taglia ancora in un altro punto",plate:"Trascina per disporre, tocca per ruotare",buttons:["Farcisci","Arrotola","Taglia","Impiatta","Finito"],detail:(i,e)=>`${i} ${i===1?"fetta":"fette"} · ${e} ${e===1?"tipo":"tipi"}`},de:{rice:"Zieh den Reislöffel",spread:"Bedecke das ganze Noriblatt mit Reis",fill:"Zieh Zutaten vom Teller",placed:"Am Ende strecken, mittig bewegen",roll:"Zieh die Matte von unten hoch",slice:"Setz an und zieh das Messer runter",more:"Schneide an einer anderen Stelle",plate:"Ziehen zum Ordnen, Tippen zum Drehen",buttons:["Belegen","Rollen","Schneiden","Anrichten","Fertig"],detail:(i,e)=>`${i} ${i===1?"Stück":"Stücke"} · ${e} ${e===1?"Sorte":"Sorten"}`},es:{rice:"Arrastra la paleta",spread:"Cubre toda el alga con arroz",fill:"Arrastra el relleno desde el plato",placed:"Estira por la punta, mueve por el centro",roll:"Desliza la esterilla de abajo arriba",slice:"Baja el cuchillo donde quieras cortar",more:"Corta en otro sitio",plate:"Arrastra para colocar, toca para girar",buttons:["Rellenar","Enrollar","Cortar","Emplatar","Listo"],detail:(i,e)=>`${i} ${i===1?"pieza":"piezas"} · ${e} ${e===1?"tipo":"tipos"}`},tr:{rice:"Pirinç kaşığını sürükle",spread:"Pirinci tüm yosuna yay",fill:"Tabaktan malzeme sürükle",placed:"Ucundan çekip uzat, ortasından taşı",roll:"Hasırı aşağıdan yukarı sürükle",slice:"Keseceğin yerde bıçağı aşağı çek",more:"Başka bir yerden tekrar kes",plate:"Sürükleyip diz, dokunup döndür",buttons:["Malzeme ekle","Sar","Kes","Tabağa diz","Bitti"],detail:(i,e)=>`${i} dilim · ${e} çeşit`},"zh-CN":{rice:"拖动饭勺",spread:"把米饭铺满整张海苔",fill:"从盘子里拖出喜欢的配料",placed:"拖两端调长度，拖中间移动",roll:"从下往上拖动竹帘",slice:"在想切的位置从上往下拖刀",more:"换个位置再切一刀",plate:"拖动摆盘，轻点旋转",buttons:["加配料","卷起","切片","摆盘","完成"],detail:(i,e)=>`${i}片 · ${e}种`},"pt-BR":{rice:"Arraste a espátula",spread:"Cubra toda a alga com arroz",fill:"Arraste o recheio do prato",placed:"Estique pela ponta, mova pelo meio",roll:"Arraste a esteira de baixo para cima",slice:"Abaixe a faca onde quiser cortar",more:"Corte em outro ponto",plate:"Arraste para arrumar, toque para girar",buttons:["Rechear","Enrolar","Cortar","Empratar","Pronto"],detail:(i,e)=>`${i} ${i>1?"fatias":"fatia"} · ${e} ${e>1?"tipos":"tipo"}`},ru:{rice:"Потяни за лопатку",spread:"Покрой весь лист нори рисом",fill:"Перетащи начинку с тарелки",placed:"Тяни за край, двигай за середину",roll:"Потяни коврик снизу вверх",slice:"Проведи ножом вниз в месте разреза",more:"Разрежь ещё в другом месте",plate:"Тяни для сдвига, тапни для поворота",buttons:["Начинка","Свернуть","Нарезать","Разложить","Готово"],detail:(i,e)=>`${i} ${hc(i,"кусочек","кусочка","кусочков")} · ${e} ${hc(e,"вид","вида","видов")}`}};function vv(i){return b0[i]}function E0(){return{ja:{title:"ラテ、ひとくちだけ。",ranks:["ひとくちの達人","やさしいひとくち","豪快なひとくち"]},en:{title:"Just a Sip of Latte",ranks:["A perfect sip","A gentle sip","A big gulp"]},ko:{title:"라테, 딱 한 모금만.",ranks:["한 모금의 달인","살살 한 모금","시원하게 꿀꺽"]},fr:{title:"Juste une gorgée de latte",ranks:["Une gorgée parfaite","Tout en douceur","Une grande gorgée"]},it:{title:"Solo un sorso di caffellatte",ranks:["Un sorso perfetto","Un sorso delicato","Un bel sorso"]},de:{title:"Nur ein Schluck Milchkaffee",ranks:["Ein perfekter Schluck","Ganz vorsichtig","Ein kräftiger Schluck"]},es:{title:"Solo un sorbo de café con leche",ranks:["Un sorbo perfecto","Un sorbito suave","Un buen trago"]},tr:{title:"Sadece bir yudum latte",ranks:["Kusursuz bir yudum","Minik bir yudum","Koca bir yudum"]},"zh-CN":{title:"拿铁，就喝一小口。",ranks:["完美的一口","轻轻抿一口","咕嘟一大口"]},"pt-BR":{title:"Só um gole de café com leite",ranks:["Um gole perfeito","Um golinho de leve","Um belo golão"]},ru:{title:"Всего глоточек латте",ranks:["Идеальный глоток","Маленький глоточек","Большой глоток"]}}}const A0={ja:{hint:["コーヒーを長押し。もこもこの泡で耳を作ろう","ピンで泡をドラッグして、耳を伸ばそう","ペンの色を選んで、好きなところに顔を描こう","泡を残して飲める？　カップのふちから外へドラッグ","泡はどれくらい残ったかな？"],next:["耳をのばす","顔を描く","ひとくち飲む","縁を引く","完成"],again:"飲み直す",detail:["まだこんなにふわふわ！","ひとくちで、こんな形に。","泡ごと、ごちそうさま！"]},en:{hint:["Press and hold on the coffee to make ears out of foam.","Drag the foam with the pin to stretch the ears.","Pick a pen color and draw a face wherever you like.","Save the foam! Drag from the rim outwards to sip.","How much foam is left?"],next:["Stretch ears","Draw a face","Take a sip","Pull the rim","Done"],again:"Try the sip again",detail:["Still so fluffy!","A little lopsided and just as cute!","Mmm, a mouthful of foam!"]},ko:{hint:["커피를 꾹 눌러 폭신한 거품으로 귀를 만들어요","핀으로 거품을 끌어 귀를 길게 늘려요","펜 색을 고르고 원하는 곳에 얼굴을 그려요","거품을 지켜 봐요! 잔 가장자리에서 바깥으로 끌어 한 모금.","거품이 얼마나 남았을까요?"],next:["귀 늘리기","얼굴 그리기","한 모금 마시기","잔 가장자리 당기기","완성"],again:"다시 마시기",detail:["아직도 이렇게 폭신해요!","한 모금에 이렇게 변했어요!","거품까지 맛있게 꿀꺽!"]},fr:{hint:["Garde le doigt sur le café pour faire des oreilles en mousse.","Tire la mousse avec le pic pour allonger les oreilles.","Choisis la couleur du stylo et dessine un visage où tu veux.","Garde la mousse ! Glisse du bord vers l’extérieur.","Il reste combien de mousse ?"],next:["Étirer les oreilles","Dessiner le visage","Boire une gorgée","Tirer le bord","Terminé"],again:"Boire à nouveau",detail:["Toujours aussi légère !","Un peu de travers, mais adorable !","Miam, toute cette mousse !"]},it:{hint:["Tieni premuto sul caffè per creare orecchie di schiuma.","Trascina la schiuma con lo spillo per allungare le orecchie.","Scegli il colore della penna e disegna il viso dove vuoi.","Salva la schiuma! Trascina dal bordo verso l’esterno.","Quanta schiuma è rimasta?"],next:["Allunga le orecchie","Disegna il viso","Bevi un sorso","Tira il bordo","Fatto"],again:"Bevi di nuovo",detail:["È ancora così soffice!","Che carino quel musetto storto!","Che bontà, anche la schiuma!"]},de:{hint:["Drück länger auf den Kaffee, um Ohren aus Schaum zu formen.","Zieh den Schaum mit der Nadel zu langen Ohren.","Wähl eine Stiftfarbe und mal ein Gesicht, wo du magst.","Rette den Schaum! Zieh vom Rand nach außen.","Wie viel Schaum ist noch da?"],next:["Ohren verlängern","Gesicht malen","Schluck nehmen","Am Rand ziehen","Fertig"],again:"Noch mal trinken",detail:["Immer noch so fluffig!","Ein bisschen schief und richtig süß!","Mmm, der ganze Mund voll Schaum!"]},es:{hint:["Mantén pulsado el café para hacer orejas de espuma.","Arrastra la espuma con la aguja para alargar las orejas.","Elige el color del lápiz y dibuja la cara donde quieras.","¡Salva la espuma! Arrastra del borde hacia fuera.","¿Cuánta espuma quedó?"],next:["Estirar orejas","Dibujar la cara","Dar un sorbo","Tirar del borde","Listo"],again:"Volver a beber",detail:["¡Sigue tan esponjosa!","¡Qué linda esa carita torcida!","¡Qué rica la espuma!"]},tr:{hint:["Kahveye basılı tutup köpükten kulaklar yap.","İğneyle köpüğü sürükleyip kulakları uzat.","Kalemin rengini seçip istediğin yere bir yüz çiz.","Köpüğü koru! Kenardan dışa sürükle.","Ne kadar köpük kaldı?"],next:["Kulakları uzat","Yüz çiz","Bir yudum al","Kenarı çek","Bitti"],again:"Tekrar iç",detail:["Hâlâ yumuşacık!","Biraz yamuk hâli de çok tatlı!","Köpüğü de nefismiş!"]},"zh-CN":{hint:["长按咖啡表面，先用蓬松的奶泡堆出耳朵","用拉花针拖动奶泡，把耳朵拉长","选好画笔颜色，想在哪儿画张脸都行","留住奶泡！从杯沿往外拖，喝一小口","还剩多少奶泡呢？"],next:["拉长耳朵","画张脸","喝一口","拉杯沿","完成"],again:"重新喝一口",detail:["还是这么蓬松！","小脸歪了也可爱！","连奶泡都好好喝！"]},"pt-BR":{hint:["Toque e segure no café para fazer orelhas de espuma.","Arraste a espuma com a agulha para esticar as orelhas.","Escolha a cor da caneta e desenhe a carinha onde quiser.","Salve a espuma! Arraste da borda para fora.","Quanta espuma sobrou?"],next:["Esticar orelhas","Desenhar o rosto","Tomar um gole","Puxar a borda","Pronto"],again:"Beber de novo",detail:["Ainda está tão fofinha!","Que graça essa carinha torta!","Até a espuma é uma delícia!"]},ru:{hint:["Нажми на кофе и удерживай, чтобы сделать ушки из пенки.","Потяни пенку иголкой, чтобы вытянуть ушки.","Выбери цвет ручки и нарисуй мордочку, где хочешь.","Сохрани пенку! Проведи от края чашки наружу.","Сколько пенки осталось?"],next:["Вытянуть ушки","Нарисовать мордочку","Сделать глоток","Тяни за край","Готово"],again:"Ещё глоток",detail:["Пенка всё такая же пышная!","Кривая мордашка тоже милая!","Ммм, полный рот вкусной пенки!"]}};function xv(i){return A0[i]}function T0(){return{ja:{title:"お持ち帰りで。",ranks:["伝説のわたあめ職人","雲を包む職人","縁日の見習い"]},ko:{title:"포장해 주세요!",ranks:["전설의 솜사탕 장인","구름 포장 달인","솜사탕 견습생"]},en:{title:"Cotton Candy to Go",ranks:["Cotton candy legend","Cloud wrapper","Fairground rookie"]},fr:{title:"Barbe à papa à emporter",ranks:["Légende de la barbe à papa","Maître des nuages","Apprenti confiseur"]},it:{title:"Zucchero filato da asporto",ranks:["Leggenda dello zucchero filato","Artista delle nuvole","Apprendista"]},es:{title:"Algodón para llevar",ranks:["Leyenda del algodón","Artista de las nubes","Aprendiz de feria"]},de:{title:"Zuckerwatte zum Mitnehmen",ranks:["Zuckerwatte-Legende","Wolkenkünstler","Jahrmarkt-Lehrling"]},tr:{title:"Pamuk şeker paket olsun",ranks:["Pamuk şeker efsanesi","Bulut ustası","Lunapark çırağı"]},"zh-CN":{title:"棉花糖，打包！",ranks:["传奇棉花糖大师","云朵包装师","夜市小徒弟"]},"pt-BR":{title:"Algodão-doce para levar",ranks:["Lenda do algodão-doce","Artista das nuvens","Aprendiz da feira"]},ru:{title:"Вату с собой!",ranks:["Легенда сладкой ваты","Ловец облаков","Ученик кондитера"]}}}const Ro={ja:{scoop:"下の瓶から色ザラメを釜の中央へドラッグ",pour:"光る穴の上で指を離そう",miss:"こぼれた！もう一度、釜の真ん中へ",catch:"釜のふちの色糸をぐるっとなぞろう",roll:"巻きたい高さで棒を左右にこすろう",switch:"次の色を釜へ。高さをずらすと虹色に",fast:"速すぎて糸が切れた！ゆっくり横になぞろう",decorate:"耳を上に引くと伸びるよ。目や口もつけよう",bag:"上へドラッグして袋へ。横にひねると耳が通るよ",tie:"袋の口を横になぞって結ぼう",done:"袋の中までふわふわ？",buttons:["飾る","袋へ","口を結ぶ","撮影"],width:"横幅"},ko:{scoop:"아래 병에서 색설탕을 솥 한가운데로 끌어요",pour:"빛나는 구멍 위에서 손을 떼요",miss:"쏟았어요! 다시 솥 한가운데로 끌어요",catch:"솥 가장자리의 색실을 따라 원을 그려요",roll:"막대를 좌우로 쓸면 손가락 높이에 감겨요",switch:"다음 색을 넣고 높이를 바꿔 무지개를 만들어요",fast:"너무 빨라서 실이 끊겼어요! 천천히 좌우로 쓸어요",decorate:"귀를 위로 길게 당겨요. 눈과 입도 붙여요",bag:"위로 밀어 넣어요. 옆으로 돌리면 귀가 쏙!",tie:"봉투 입구를 옆으로 쓸어 묶어요",done:"봉투에 잘 들어갔나요?",buttons:["꾸미기","포장","묶기","촬영"],width:"가로 폭"},en:{scoop:"Drag sugar from a jar below to the bowl’s center",pour:"Lift your finger over the glowing hole",miss:"Spilled it! Aim for the center again",catch:"Trace the colored threads around the rim",roll:"Swipe across the stick to wrap at that height",switch:"Add a color and shift height for a rainbow",fast:"Too fast! The thread snapped. Swipe slowly sideways",decorate:"Pull up for long ears. Add eyes and a mouth.",bag:"Slide up to bag it. Turn sideways to fit the ears.",tie:"Swipe across the opening to tie it",done:"Still fluffy?",buttons:["Decorate","Bag it","Tie it","Photo"],width:"Width"},fr:{scoop:"Glisse le sucre d’un pot du bas au centre de la cuve",pour:"Lève le doigt au-dessus du trou lumineux",miss:"À côté ! Vise à nouveau le centre",catch:"Suis les fils colorés tout autour du bord",roll:"Frotte le bâton de côté pour enrouler à ce niveau",switch:"Encore ? Glisse la couleur de ton choix au centre",fast:"Trop vite ! Fil cassé. Glisse doucement de côté",decorate:"Ajoute des oreilles et des yeux. Appuie pour sculpter.",bag:"Glisse de côté pour tourner, puis vers le haut",tie:"Glisse sur l’ouverture pour la fermer",done:"Toujours aussi moelleuse ?",buttons:["Décorer","Emballer","Nouer","Photo"],width:"Largeur initiale"},it:{scoop:"Trascina lo zucchero dai vasetti in basso al centro",pour:"Alza il dito sopra il foro luminoso",miss:"È caduto! Riprova mirando al centro",catch:"Segui i fili colorati lungo tutto il bordo",roll:"Scorri di lato sul bastoncino per avvolgere lì",switch:"Ancora? Trascina al centro il colore che vuoi",fast:"Troppo veloce! Filo rotto. Scorri piano di lato",decorate:"Aggiungi occhi e orecchie. Premi per modellare.",bag:"Scorri di lato per girare, poi verso l’alto",tie:"Scorri lungo l’apertura per legare",done:"È ancora soffice?",buttons:["Decora","Imbusta","Lega","Foto"],width:"Larghezza iniziale"},es:{scoop:"Arrastra azúcar de un frasco de abajo al centro del bol",pour:"Levanta el dedo sobre el agujero iluminado",miss:"¡Se derramó! Apunta otra vez al centro",catch:"Sigue los hilos de colores por todo el borde",roll:"Desliza de lado sobre el palo para enrollar a esa altura",switch:"¿Más? Arrastra el color que quieras al centro",fast:"¡Se rompió el hilo! Desliza más despacio de lado",decorate:"Pon ojos y orejas. Presiona para moldear.",bag:"Desliza a los lados para girar y luego hacia arriba",tie:"Desliza por la abertura para atar",done:"¿Sigue esponjoso?",buttons:["Decorar","Guardar","Atar","Foto"],width:"Ancho original"},de:{scoop:"Zieh Zucker aus einem Glas unten in die Schalenmitte",pour:"Lass über dem leuchtenden Loch los",miss:"Verschüttet! Ziele noch mal auf die Mitte",catch:"Folge den bunten Fäden rund um den Rand",roll:"Wisch quer über den Stab, um auf der Höhe zu wickeln",switch:"Noch mehr? Zieh eine Farbe deiner Wahl in die Mitte",fast:"Zu schnell! Faden gerissen. Wisch langsam seitwärts",decorate:"Ohren und Augen setzen. Drücke zum Formen.",bag:"Seitwärts drehen, dann nach oben in den Beutel",tie:"Zum Binden über die Öffnung wischen",done:"Noch fluffig?",buttons:["Verzieren","Einpacken","Binden","Foto"],width:"Vor dem Verpacken"},tr:{scoop:"Alttaki kavanozdan şekeri kabın ortasına sürükle",pour:"Parlayan deliğin üstünde parmağını kaldır",miss:"Döküldü! Tekrar ortayı hedefle",catch:"Kenardaki renkli iplikleri takip ederek daire çiz",roll:"Çubuğu sağa sola ov, şeker o hizaya sarılsın",switch:"Biraz daha mı? İstediğin rengi ortaya sürükle",fast:"Çok hızlı! İplik koptu. Yavaşça sağa sola kaydır",decorate:"Göz ve kulak ekle. Bastırıp şekil ver.",bag:"Çevirmek için yana, sonra yukarı kaydır.",tie:"Bağlamak için ağzını yana sürükle",done:"Hâlâ yumuşak mı?",buttons:["Süsle","Paketle","Bağla","Fotoğraf"],width:"İlk genişlik"},"zh-CN":{scoop:"把下方瓶里的彩色砂糖拖到锅中央",pour:"在发光的小孔上方松开手指",miss:"洒了！再试一次，对准锅中央",catch:"沿着锅边的彩色糖丝画个圈",roll:"在棒子上左右滑，糖丝就缠在手指的高度",switch:"还想加？把喜欢的颜色拖到锅中央",fast:"太快啦，糖丝断了！慢慢左右滑",decorate:"放上耳朵和眼睛，按压塑形",bag:"左右滑动旋转，再向上滑进袋子",tie:"横向划过袋口，系好丝带",done:"还是软绵绵的吗？",buttons:["装饰","装袋","封口","拍照"],width:"装袋前宽度"},"pt-BR":{scoop:"Arraste o açúcar de um pote abaixo até o centro da tigela",pour:"Solte o dedo sobre o furo iluminado",miss:"Derramou! Tente de novo mirando no centro",catch:"Siga os fios coloridos em volta da borda",roll:"Deslize de lado no palito para enrolar nessa altura",switch:"Quer mais? Arraste a cor que quiser para o centro",fast:"O fio arrebentou! Deslize mais devagar para os lados",decorate:"Coloque olhos e orelhas. Aperte para moldar.",bag:"Deslize para os lados para girar e depois para cima",tie:"Deslize pela abertura para amarrar",done:"Ainda está fofinho?",buttons:["Decorar","Embalar","Amarrar","Foto"],width:"Largura inicial"},ru:{scoop:"Перетащи сахар из баночки внизу в центр чаши",pour:"Отпусти над светящимся отверстием",miss:"Сахар просыпался! Попробуй снова попасть в центр",catch:"Обведи цветные нити по кругу вдоль края чаши",roll:"Води поперёк палочки, чтобы намотать на этой высоте",switch:"Ещё? Перетащи любой цвет в центр чаши",fast:"Слишком быстро! Нить порвалась. Веди вбок медленнее",decorate:"Добавь глаза и ушки. Нажми для вмятины.",bag:"Поверни движением вбок, затем веди вверх",tie:"Завяжи, проведя вдоль края",done:"Всё ещё пушистая?",buttons:["Украсить","В пакет","Завязать","Фото"],width:"Ширина до упаковки"}};function Sv(i,e){const t=Ro[e];return i.phase===0?t[i.cue]:i.phase===1?t.decorate:i.phase===2&&i.lift<=.98?t.bag:i.phase===3&&i.twine<1?t.tie:t.done}function Mv(i,e){return Ro[e].buttons[Math.min(3,i.phase)]}const yv={ja:"このわたあめを包み直す",en:"Bag this candy again",ko:"이 솜사탕 다시 포장하기",fr:"Remballer cette barbe à papa",it:"Imbusta di nuovo",es:"Volver a embolsar",de:"Noch mal einpacken",tr:"Tekrar paketle","zh-CN":"重新装袋","pt-BR":"Embalar de novo",ru:"Упаковать заново"};function bv(i,e){return Ro[e].width+" "+i.silhouette(!1)+" cm → "+i.silhouette(!0)+" cm"}function vt(i,e,t,n){return{title:i,ranks:[e,t,n]}}const w0={ja:vt("パンダ弁当","伝説のキャラ弁職人","おかずの建築家","駆け出しの弁当職人"),en:vt("Panda Bento","Legendary Bento Artist","Lunchbox Architect","Picnic Picasso"),ko:vt("판다 도시락","전설의 도시락 장인","반찬 건축가","점심의 추상화가"),fr:vt("Bento panda","Légende du bento","Architecte du déjeuner","Artiste abstrait"),it:vt("Bento panda","Leggenda del bento","Architetto del pranzo","Artista astratto"),de:vt("Panda-Bento","Bento-Legende","Pausenbrot-Profi","Abstrakte Kunst"),es:vt("Bento panda","Leyenda del bento","Arquitecto del almuerzo","Artista abstracto"),tr:vt("Panda Bento","Efsane bento ustası","Yemek mimarı","Soyut ressam"),"zh-CN":vt("熊猫便当","传说中的便当大师","配菜建筑师","午餐抽象画家"),"pt-BR":vt("Bentô panda","Lenda do bentô","Arquiteto do almoço","Artista abstrato"),ru:vt("Бэнто с пандой","Легенда бэнто","Архитектор обеда","Абстракционист")},C0={ja:vt("もう一匹、入るよね？","伝説のちぎりパン職人","ふわもちパン職人","ぎゅうぎゅう動物園の園長"),en:vt("Room for One More?","Legendary Bun Baker","Pillow-Soft Baker","Keeper of the Bun Zoo"),ko:vt("한 마리 더 들어가겠지?","전설의 모닝빵 장인","폭신폭신 제빵사","빵 동물원 원장"),fr:vt("Encore une petite place ?","Légende de la brioche","Boulanger duveteux","Gardien du zoo"),it:vt("Ce ne sta un altro?","Leggenda del forno","Re dei panini","Custode dello zoo"),de:vt("Eins passt noch, oder?","Brötchenlegende","Meisterbäcker","Zoo-Leitung"),es:vt("¿Cabe uno más?","Leyenda de la panadería","Panadero de nubes","Guardián del zoo"),tr:vt("Bir tane daha sığar mı?","Efsane fırıncı","Pamuk ekmek ustası","Hayvanat bahçesi müdürü"),"zh-CN":vt("还能再挤一只吧？","传说中的面包大师","松软面包师","面包动物园园长"),"pt-BR":vt("Cabe mais um?","Lenda do pãozinho","Padeiro das nuvens","Diretor do zoológico"),ru:vt("Ещё один поместится?","Легенда выпечки","Мастер булочек","Директор зоопарка")},fc={ja:["8切れ、ちゃんとあるよ。","伝説のピザ泥棒","つまみ食いの名人","バレバレのつまみ食い犯","こっそり食べて8切れに。端から端へドラッグ","タップで食べる。ドラッグで寄せる","耳から切る。サラミは長押しで動く","端まで引くと切れるよ","ここに置く？","箱を閉じる","切れ","つまみ食い"],en:["Still Eight Slices!","Legendary Pizza Thief","Smooth Snacker","Caught Red-Handed","Sneak a bite. Keep 8 slices. Drag edge to edge","Tap to eat. Drag to hide the gap","Cut from crust. Hold to move toppings","Slice all the way across","Drop it here?","Close box"," slices","Eaten"],ko:["분명 여덟 조각인데?","전설의 피자 도둑","몰래 먹기 달인","딱 걸린 피자 도둑","몰래 먹고 8조각으로! 끝에서 끝까지 드래그","톡 눌러 먹고 드래그해서 붙여요","테두리에서 자르고 토핑은 꾹 눌러요","반대편 끝까지 그어 보세요","여기 둘까요?","상자 닫기","조각","몰래 먹은 양"],fr:["Encore huit parts !","As du chapardage","Petit malin","Pris la main dans le sac","Grignote en douce. Garde 8 parts. Glisse d’un bord à l’autre","Touche pour manger, glisse pour déplacer","Coupe du bord. Appui long sur le salami","Glisse jusqu’au bord","Poser ici ?","Fermer"," parts","Mangé"],it:["Sempre otto fette!","Ladro leggendario","Furbo","Beccato!","Ruba un morso ma lascia 8 fette. Taglia da bordo a bordo","Tocca per mangiare, trascina per spostare","Taglia dal bordo. Tieni il salame","Arriva fino al bordo","Qui?","Chiudi"," fette","Mangiato"],de:["Immer noch acht!","Legendärer Pizzadieb","Profi","Erwischt!","Nasche, aber lass 8 Stücke übrig. Von Rand zu Rand ziehen","Antippen zum Essen, ziehen zum Schieben","Vom Rand schneiden. Salami halten","Bis zum Rand ziehen","Hier?","Zu"," Stücke","Gegessen"],es:["¡Aún hay ocho!","Ladrón de leyenda","Ladrón experto","¡Te pillaron!","Roba un bocado y deja 8 trozos. Desliza de lado a lado","Toca para comer, arrastra para mover","Corta desde el borde. Mantén el salami","Llega hasta el borde","¿Aquí?","Cerrar"," trozos","Comido"],tr:["Hâlâ sekiz dilim!","Pizza efsanesi","Usta","Yakalandın","Gizlice ye ve 8 dilim bırak. Kenardan kenara sürükle","Yemek için dokun, taşımak için sürükle","Kenardan kes. Salamı basılı tut","Kenara kadar kes","Buraya mı?","Kapat"," dilim","Yenen"],"zh-CN":["明明还有八块！","传说中的披萨大盗","偷吃高手","当场被抓","偷吃后还要剩8块。从一边拖到另一边切开","点击偷吃，拖动拼好","从饼边切，长按挪动配料","拖到另一端","放这里？","盖盒","块","偷吃了"],"pt-BR":["Ainda tem oito!","Lenda da pizza","Mestre do furto","Flagra!","Belisque e deixe 8 fatias. Arraste de borda a borda","Toque para comer, arraste para mover","Corte da borda. Segure o salame","Corte até a borda","Aqui?","Fechar"," fatias","Comeu"],ru:["Всё ещё восемь!","Легенда пиццы","Умелец","Попался!","Поешьте тайком, оставьте 8 кусков. Режьте от края до края","Нажмите, чтобы съесть. Тяните кусок","Режьте с края. Зажмите колбасу","Режьте до края","Сюда?","Закрыть"," шт.","Съедено"]},Ev={ja:["なぞって切る","タップで食べる","端から端まで切って、タップでつまみ食い","好きな一切れをタップでつまみ食い","残りを8切れに。端から端までなぞって切る","残りを8切れに。ドラッグで寄せる"],en:["Swipe to cut","Tap to eat","Cut across the pizza, then tap a slice to eat it.","Tap any slice to sneak a bite.","Cut across the last piece to make 8 slices.","Drag the pieces together. Leave 8 slices."],ko:["그어서 자르기","톡 눌러 먹기","피자를 가로질러 자른 뒤 한 조각을 톡 눌러요.","먹고 싶은 조각을 톡 눌러요.","남은 피자를 끝에서 끝까지 그어 8조각으로!","드래그해서 붙이고 8조각을 남겨요."],fr:["Glisse pour couper","Touche pour manger","Coupe de bord à bord, puis touche une part pour la manger.","Touche la part que tu veux manger.","Recoupe la dernière part pour en faire 8.","Rapproche les morceaux. Laisse 8 parts."],it:["Scorri per tagliare","Tocca per mangiare","Taglia da bordo a bordo e tocca una fetta per mangiarla.","Tocca la fetta che vuoi mangiare.","Taglia la fetta rimasta per farne 8.","Avvicina le fette e lasciane 8."],de:["Zum Schneiden ziehen","Antippen zum Essen","Zieh von Rand zu Rand. Tippe dann ein Stück zum Essen an.","Tippe das Stück an, das du essen willst.","Schneide das letzte Stück in 8 Teile.","Schieb die Stücke zusammen. Lass 8 übrig."],es:["Desliza para cortar","Toca para comer","Corta de borde a borde y toca una porción para comerla.","Toca la porción que quieras comer.","Corta lo que queda en 8 porciones.","Junta las porciones y deja 8."],tr:["Kaydırıp kes","Dokun ve ye","Uçtan uca kes. Yemek için bir dilime dokun.","Yemek istediğin dilime dokun.","Son dilimi uçtan uca kesip 8 dilime böl.","Dilimleri birleştir ve 8 dilim bırak."],"zh-CN":["划一下切开","点一下偷吃","从饼边划到另一边，再点一块偷吃。","想吃哪块就点哪块。","把剩下的披萨切成8块。","拖动拼好，留下8块。"],"pt-BR":["Arraste para cortar","Toque para comer","Corte de ponta a ponta e toque numa fatia para comer.","Toque na fatia que quiser comer.","Corte a última fatia para ficar com 8.","Junte as fatias e deixe 8."],ru:["Проведи и разрежь","Нажми, чтобы съесть","Проведи от края до края и нажми на кусок, чтобы съесть.","Нажми на кусок, который хочешь съесть.","Разрежь остаток на 8 кусков.","Сдвинь куски. Оставь 8 штук."]};function R0(){const i={};for(const e of Object.keys(fc)){const[t,n,r,a]=fc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const pc={ja:["無加工です。","伝説の釣果盛り師","港の大物ハンター","小アジの名人","頭や尾を外にドラッグして大物に","親指や背景もドラッグで戻せるよ","撮影","一番あやしい所をタップ！","答え合わせ","親指","灯台","手すり","左手","お見通し！","ここが怪しい"],en:["No Filter.","Legendary Fish Faker","Big Catch Artist","Minnow Angler","Drag the head or tail out to grow it","Drag the thumb or scenery back","Snap","Tap the most suspicious spot!","Reveal","Thumb","Lighthouse","Railing","Left hand","Caught!","Giveaway"],ko:["무보정입니다.","전설의 월척 조작가","월척 사냥꾼","전갱이 낚시꾼","머리나 꼬리를 밖으로 당겨 보세요","엄지나 배경도 끌어서 되돌려 보세요","찰칵","가장 수상한 곳을 톡!","정답 보기","엄지","등대","난간","왼손","딱 걸렸다!","수상한 곳"],fr:["Sans retouche.","Pro du trucage","Belle prise","Petit pêcheur","Étire la tête ou la queue","Redresse le pouce ou le décor","Photo","Touche la zone la plus suspecte","Révéler","Pouce","Phare","Rampe","Main","Trouvé !","Indice"],it:["Senza ritocchi.","Re del ritocco","Preda gigante","Pescatore","Trascina il muso o la coda","Sistema il pollice o lo sfondo","Scatta","Tocca il punto più sospetto","Svela","Pollice","Faro","Barra","Mano","Beccato!","Indizio"],de:["Ohne Filter.","Meister der Tricks","Großer Fang","Angler","Ziehe an Kopf oder Schwanz","Zieh Daumen oder Kulisse zurück","Foto","Tippe auf die auffälligste Stelle","Zeigen","Daumen","Turm","Geländer","Hand","Erwischt!","Indiz"],es:["Sin retoques.","Leyenda del retoque","Gran captura","Pescador","Estira la cabeza o la cola","Arrastra el pulgar o el fondo","Foto","Toca lo más sospechoso","Revelar","Pulgar","Faro","Baranda","Mano","¡Bien!","Pista"],tr:["Filtresiz.","Efsane Düzenleyici","Büyük Balık","Balıkçı","Başı veya kuyruğu çek","Başparmağı veya arka planı düzelt","Çek","En şüpheli yere dokun","Göster","Parmak","Fener","Korkuluk","El","Bildin!","İpucu"],"zh-CN":["真的没修图。","传说中的钓鱼大师","巨物猎手","小鱼钓手","向外拖鱼头或鱼尾，把鱼变大","拖动拇指或背景也可以修复","拍照","点一下最可疑的地方！","看答案","拇指","灯塔","栏杆","左手","答对了！","破绽"],"pt-BR":["Sem filtro.","Lenda da Edição","Grande Pesca","Pescador","Puxe a cabeça ou a cauda","Ajuste o polegar ou o fundo","Foto","Toque no ponto mais suspeito","Revelar","Polegar","Farol","Grade","Mão","Acertou!","Pista"],ru:["Без фильтров.","Легенда ретуши","Крупный улов","Рыболов","Тяни рыбу за голову или хвост","Поправь палец или фон","Снять","Где подвох? Коснись экрана","Ответ","Палец","Маяк","Перила","Рука","Верно!","Улика"]};function P0(){const i={};for(const e of Object.keys(pc)){const[t,n,r,a]=pc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const mc={ja:["月、もうちょい右。","伝説の月撮り師","波待ちの写真家","浜辺の見習い","月をドラッグして、ハートの中へ","海までついてきた！","撮影","ハートに満月","主役は漁船でした","波ごと一枚","海辺の記念写真","海をなぞると、船も動くよ"],en:["Moon, a Little Right!","Legendary Moon Catcher","Tide Photographer","Beach Rookie","Drag the moon into the heart","Here comes the sea!","Snap","A moon full of love","Photobombed by a boat!","Caught a wave","A night by the sea","Swipe the sea to move the boat"],ko:["달아, 조금만 오른쪽으로!","전설의 달빛 사진사","파도 사진가","바닷가 초보","달을 드래그해 하트 안에 넣어 봐요","바다까지 따라오네!","촬영","하트 속 보름달","주인공은 어선이었다","파도까지 한 컷","바닷가 기념사진","바다를 쓸면 배도 움직여요"],fr:["Lune, un peu à droite !","Légende lunaire","Photographe des marées","Débutant","Glisse la lune dans le cœur","La mer suit !","Photo","Pleine lune au cœur","La vedette, un bateau !","Sur la vague","Nuit en mer","Fais glisser la mer pour bouger le bateau"],it:["Luna, più a destra!","Leggenda lunare","Fotografo di mare","Principiante","Trascina la luna nel cuore","Arriva il mare!","Foto","Luna nel cuore","Una barca in foto!","Sulla cresta","Notte al mare","Scorri sul mare per muovere la barca"],de:["Mond, weiter rechts!","Mondlegende","Wellenfotograf","Strandneuling","Zieh den Mond ins Herz","Das Meer kommt!","Foto","Mond im Herzen","Das Boot im Bild!","Auf der Welle","Nacht am Meer","Wisch übers Meer, um das Boot zu bewegen"],es:["Luna, ¡a la derecha!","Leyenda lunar","Fotógrafo de mareas","Novato","Arrastra la luna al corazón","¡Viene el mar!","Foto","Luna en el corazón","¡Se coló un barco!","Sobre la ola","Noche en el mar","Desliza el mar para mover el barco"],tr:["Ay, biraz sağa!","Ay efsanesi","Dalga fotoğrafçısı","Acemi","Ayı kalbe sürükle","Deniz de geliyor!","Fotoğraf","Kalpteki ay","Tekne de karede!","Dalga anı","Deniz kıyısı","Tekne için denizi kaydır"],"zh-CN":["月亮，再往右一点！","传说中的拍月大师","追浪摄影师","海边学徒","拖动月亮，放进爱心里","海水也跟来了！","拍照","爱心里的满月","渔船抢镜！","抓拍浪花","海滨留念","划动海面，船也会跟着动"],"pt-BR":["Lua, mais à direita!","Lenda lunar","Fotógrafo de marés","Novato","Arraste a lua para o coração","Lá vem o mar!","Foto","Lua no coração","Um barco roubou a cena!","Na onda","Noite à beira-mar","Deslize no mar para mover o barco"],ru:["Луна, чуть правее!","Легенда Луны","Фотограф приливов","Новичок","Перетащите луну в сердце","А вот и волна!","Снять","Луна в сердце","Лодка попала в кадр!","На гребне","Ночь у моря","Проведи по морю, чтобы сдвинуть лодку"]};function L0(){const i={};for(const e of Object.keys(mc)){const[t,n,r,a]=mc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Du={ja:{title:"マシュマロ、うまくやける？",ranks:["伝説のマシュマロ焼き師","こんがり職人","焚き火の見習い"],finish:"焼き上がり",turn:"串を回す",hint:"ドラッグで移動",shake:"左右にサッと振って火を消そう",extinguished:"消えた！",split:"割って中を見てみよう"},en:{title:"Can You Toast It Golden All Over?",ranks:["Legendary Marshmallow Roaster","Golden Toast Artisan","Campfire Apprentice"],finish:"Done toasting",turn:"Turn skewer",hint:"Drag to move the skewer.",shake:"Shake side to side to put it out!",extinguished:"Flame’s out!",split:"Let’s see the middle."},fr:{title:"Une guimauve dorée de tous les côtés ?",ranks:["Légende de la guimauve grillée","Artisan du doré","Apprenti du feu de camp"],finish:"C’est grillé",turn:"Tourner",hint:"Glisse pour déplacer la brochette.",shake:"Secoue de gauche à droite !",extinguished:"Flamme éteinte !",split:"Voyons l’intérieur."},it:{title:"Un marshmallow dorato da ogni lato?",ranks:["Maestro dei marshmallow","Artigiano della doratura","Apprendista del falò"],finish:"È pronto",turn:"Gira",hint:"Trascina per muovere lo spiedo.",shake:"Scuoti da un lato all’altro!",extinguished:"Fiamma spenta!",split:"Vediamo com’è dentro."},de:{title:"Wird dein Marshmallow rundum goldbraun?",ranks:["Marshmallow-Meister","Goldbraun-Profi","Lagerfeuer-Lehrling"],finish:"Fertig geröstet",turn:"Spieß drehen",hint:"Ziehe, um den Spieß zu bewegen.",shake:"Zum Löschen hin und her schütteln!",extinguished:"Flamme aus!",split:"Schauen wir hinein."},es:{title:"¿Puedes dorar una nube por todos lados?",ranks:["Leyenda de las nubes tostadas","Maestro del dorado","Aprendiz de fogata"],finish:"Ya está tostada",turn:"Girar",hint:"Arrastra para mover el pincho.",shake:"¡Sacude de lado a lado para apagarla!",extinguished:"¡Se apagó!",split:"Veamos el interior."},tr:{title:"Marshmallow’un her yanı kızaracak mı?",ranks:["Efsane Marshmallow Ustası","Altın Kızartma Ustası","Kamp Ateşi Çırağı"],finish:"Kızartmayı bitir",turn:"Şişi çevir",hint:"Şişi sürükleyerek hareket ettir.",shake:"Söndürmek için sağa sola salla!",extinguished:"Alev söndü!",split:"İçine bakalım."},"zh-CN":{title:"棉花糖能烤得四面金黄吗？",ranks:["传奇棉花糖烤手","金黄烤制师","篝火学徒"],finish:"烤好了",turn:"转动竹签",hint:"拖动竹签调整位置",shake:"左右快速晃动，把火甩灭！",extinguished:"火灭了！",split:"掰开看看里面"},ko:{title:"마시멜로를 골고루 노릇하게 구울 수 있을까?",ranks:["전설의 마시멜로 장인","노릇노릇 굽기 달인","모닥불 수습생"],finish:"다 구웠어요",turn:"꼬치 돌리기",hint:"드래그해서 꼬치를 옮겨요.",shake:"좌우로 재빨리 흔들어 불을 꺼요!",extinguished:"불이 꺼졌어요!",split:"반으로 갈라 속을 봐요."},"pt-BR":{title:"Dá para dourar todo o marshmallow?",ranks:["Lenda do Marshmallow","Mestre do Dourado","Aprendiz de Fogueira"],finish:"Está pronto",turn:"Girar espeto",hint:"Arraste para mover o espeto.",shake:"Sacuda de um lado para o outro!",extinguished:"Apagou!",split:"Vamos ver por dentro."},ru:{title:"Сможешь подрумянить маршмеллоу со всех сторон?",ranks:["Легендарный мастер маршмеллоу","Мастер золотистой корочки","Ученик у костра"],finish:"Готово",turn:"Повернуть",hint:"Перетаскивайте шпажку пальцем.",shake:"Быстро качните шпажку из стороны в сторону!",extinguished:"Огонь погас!",split:"Посмотрим, что внутри."}},D0={ja:{title:"お好み焼き、でかくしすぎた。",ranks:["伝説の大返し職人","鉄板の名人","屋台の見習い"],hints:["おたまを外に滑らせて、生地を好きな形に","両側のヘラを片方ずつ、生地の下に差し込もう","軽く持ち上げて、奥にシュッと払う","着地は……？","ソースの刷毛で好きなところを塗ろう","指でマヨを描いて仕上げよう"],buttons:["ヘラを差す","持ち上げる","差し直す","マヨをかける","いただきます"],shapes:["丸ごと一枚","二つ折り","まっぷたつ"]},en:{title:"I Made It Too Big to Flip",ranks:["Legendary Griddle Flipper","Griddle Ace","Food Stall Rookie"],hints:["Sweep the ladle outward to shape your pancake.","Slide each spatula under the pancake, one at a time.","Lift gently, then flick toward the far edge.","Will it land?","Brush the pancake with brown sauce.","Draw your own mayonnaise pattern."],buttons:["Get the spatulas","Lift it","Adjust spatulas","Add mayo","Serve it"],shapes:["One piece","Folded over","Split in two"]},fr:{title:"Trop grande pour la retourner ?",ranks:["Légende de la spatule","As de la plaque","Apprenti du stand"],hints:["Étale la pâte vers les bords avec la louche.","Glisse les spatules sous la galette, une à une.","Soulève puis donne un coup vers le fond.","Va-t-elle bien retomber ?","Badigeonne la galette de sauce.","Dessine avec la mayonnaise."],buttons:["Prendre les spatules","Soulever","Replacer","Ajouter la mayo","Servir"],shapes:["D’un seul morceau","Pliée en deux","En deux morceaux"]},it:{title:"Troppo grande da girare?",ranks:["Leggenda della piastra","Asso della spatola","Apprendista al chiosco"],hints:["Stendi la pastella verso i bordi con il mestolo.","Infila le spatole sotto la frittella, una alla volta.","Solleva, poi dai un colpo verso il fondo.","Come atterrerà?","Spennella la salsa sulla frittella.","Disegna con la maionese."],buttons:["Prendi le spatole","Solleva","Ripiazza","Aggiungi maionese","Servi"],shapes:["Tutta intera","Piegata in due","In due pezzi"]},de:{title:"Zu groß zum Wenden?",ranks:["Legende am Teppan","Wendeprofi","Imbisslehrling"],hints:["Streiche den Teig mit der Kelle nach außen.","Schiebe beide Wender einzeln unter den Fladen.","Hebe ihn an und schnippe ihn nach hinten.","Wie landet er wohl?","Bestreiche den Fladen mit Sauce.","Male mit Mayonnaise."],buttons:["Wender nehmen","Anheben","Neu ansetzen","Mayo dazu","Servieren"],shapes:["Am Stück","Zusammengeklappt","Zweigeteilt"]},es:{title:"¿Demasiado grande para voltearla?",ranks:["Leyenda de la plancha","As de la espátula","Aprendiz del puesto"],hints:["Extiende la masa hacia fuera con el cucharón.","Mete las dos espátulas debajo, una a una.","Levanta y desliza rápido hacia el fondo.","¿Cómo caerá?","Pinta la tortita con salsa.","Dibuja con la mayonesa."],buttons:["Tomar espátulas","Levantar","Recolocar","Añadir mayonesa","Servir"],shapes:["De una pieza","Doblada","Partida en dos"]},tr:{title:"Çevirmek için fazla mı büyük?",ranks:["Efsane Izgara Ustası","Spatula Ustası","Tezgâh Çırağı"],hints:["Hamuru kepçeyle dışa doğru yay.","Spatulaları birer birer altına kaydır.","Hafifçe kaldırıp ileri doğru savur.","Nasıl düşecek?","Üzerine sos sür.","Mayonezle desen çiz."],buttons:["Spatulaları al","Kaldır","Yeniden yerleştir","Mayonez ekle","Servis et"],shapes:["Tek parça","Katlandı","İkiye ayrıldı"]},"zh-CN":{title:"大阪烧，摊得太大了。",ranks:["传说中的翻饼大师","铁板高手","小摊学徒"],hints:["用勺子向外推，摊出喜欢的形状","把两把铲子从两侧分别插进饼底","轻轻抬起，再向前快速一甩","能稳稳落下吗？","用刷子在饼上涂酱汁","用蛋黄酱画出喜欢的花纹"],buttons:["拿起铲子","抬起来","调整铲子","挤蛋黄酱","上菜"],shapes:["完整一张","对折了","裂成两半"]},ko:{title:"오코노미야키를 너무 크게 부쳤다",ranks:["전설의 뒤집기 장인","철판의 달인","포장마차 견습생"],hints:["국자로 반죽을 바깥쪽으로 펴 보세요.","뒤집개를 하나씩 양옆에서 밀어 넣으세요.","살짝 들어 올렸다가 앞으로 휙 밀어 보세요.","잘 착지할까요?","솔로 소스를 발라 보세요.","마요네즈로 그림을 그려 보세요."],buttons:["뒤집개 잡기","들어 올리기","다시 끼우기","마요네즈 뿌리기","완성"],shapes:["통째로 한 장","반으로 접힘","두 동강"]},"pt-BR":{title:"Grande demais para virar?",ranks:["Lenda da Chapa","Mestre da Espátula","Aprendiz da Barraca"],hints:["Espalhe a massa para fora com a concha.","Encaixe uma espátula de cada lado, uma por vez.","Levante e dê um toque rápido para a frente.","Como vai cair?","Pincele o molho na panqueca.","Desenhe com maionese."],buttons:["Pegar espátulas","Levantar","Reposicionar","Colocar maionese","Servir"],shapes:["Inteira","Dobrada","Em dois pedaços"]},ru:{title:"Слишком большой, чтобы перевернуть?",ranks:["Легенда гриля","Мастер лопатки","Ученик повара"],hints:["Распредели тесто половником от центра к краям.","Подведи лопатки под блин по очереди.","Приподними и резко толкни к дальнему краю.","Как он приземлится?","Смажь блин соусом.","Нарисуй узор майонезом."],buttons:["Взять лопатки","Приподнять","Поправить","Добавить майонез","Подать"],shapes:["Целый","Сложился пополам","В двух частях"]}},Av={ja:["割れた！ ヘラでそれぞれのかけらを寄せよう","ソースを塗る"],en:["It split! Slide the pieces together with the spatula.","Brush on sauce"],fr:["Elle s’est cassée ! Rapproche les morceaux à la spatule.","Passer la sauce"],it:["Si è rotta! Riavvicina i pezzi con la spatola.","Spennella la salsa"],de:["Zerbrochen! Schiebe die Stücke mit dem Wender zusammen.","Sauce auftragen"],es:["¡Se partió! Acerca las piezas con la espátula.","Poner salsa"],tr:["Bölündü! Parçaları spatulayla birbirine yaklaştır.","Sos sür"],"zh-CN":["裂开了！用铲子把两块饼推到一起","刷酱汁"],ko:["갈라졌어요! 뒤집개로 조각을 모아 보세요.","소스 바르기"],"pt-BR":["Partiu! Junte os pedaços com a espátula.","Pincelar o molho"],ru:["Разломился! Сдвинь кусочки лопаткой.","Смазать соусом"]},I0={ja:{title:"テーブルクロス、抜けるよね？",ranks:["伝説のクロス引き師","食卓の手品師","見習いウェイター"],arrange:"棚から食器を並べよう。お皿の上にも重ねられるよ",arm:"布を引く",pull:"手前の布をつかんで、サッと引いて離そう",watch:"グラスが止まるまで……",saved:"残った食器"},en:{title:"Can You Pull the Tablecloth?",ranks:["Legendary Tablecloth Magician","Tableside Illusionist","Apprentice Waiter"],arrange:"Set the table from the shelf. Try stacking the dishes.",arm:"Pull the cloth",pull:"Grab the front hem, swipe out and release.",watch:"Wait for the last glass…",saved:"Still standing"},fr:{title:"Tu retires la nappe ?",ranks:["Légende du tour de nappe","Magicien de la table","Apprenti serveur"],arrange:"Prends la vaisselle sur l’étagère. Tu peux l’empiler.",arm:"Tirer la nappe",pull:"Saisis le bord, tire vers toi et lâche.",watch:"Le dernier verre oscille…",saved:"Encore debout"},it:{title:"Riesci a sfilare la tovaglia?",ranks:["Leggenda della tovaglia","Prestigiatore a tavola","Cameriere apprendista"],arrange:"Apparecchia dallo scaffale. Puoi impilare le stoviglie.",arm:"Sfila la tovaglia",pull:"Afferra il bordo, tira verso di te e lascia.",watch:"Occhio all’ultimo bicchiere…",saved:"Ancora in piedi"},de:{title:"Kriegst du die Tischdecke raus?",ranks:["Legende des Tischdeckentricks","Tischzauberer","Kellnerlehrling"],arrange:"Deck den Tisch vom Regal aus. Du kannst Geschirr stapeln.",arm:"Tuch ziehen",pull:"Greif den vorderen Saum, zieh und lass los.",watch:"Das letzte Glas wackelt noch…",saved:"Stehen geblieben"},es:{title:"¿Puedes sacar el mantel?",ranks:["Leyenda del mantel","Ilusionista de mesa","Aprendiz de camarero"],arrange:"Pon la mesa desde el estante. Puedes apilar la vajilla.",arm:"Tirar del mantel",pull:"Agarra el borde, tira hacia ti y suelta.",watch:"Esa última copa…",saved:"Siguen en pie"},tr:{title:"Masa örtüsünü çekebilir misin?",ranks:["Efsane Örtü Sihirbazı","Masa Sihirbazı","Çırak Garson"],arrange:"Raftan eşya alıp masayı kur. Tabakları üst üste koyabilirsin.",arm:"Örtüyü çek",pull:"Ön kenarı tut, kendine doğru çek ve bırak.",watch:"Son bardak hâlâ sallanıyor…",saved:"Ayakta kalan"},"zh-CN":{title:"能把桌布抽出来吗？",ranks:["传说中的抽桌布大师","餐桌魔术师","见习服务员"],arrange:"从架子上取餐具摆桌，也可以叠在盘子上。",arm:"抽桌布",pull:"抓住前面的布边，向外一抽再松手。",watch:"最后一个杯子还在晃……",saved:"站稳的餐具"},ko:{title:"식탁보, 뺄 수 있지?",ranks:["전설의 식탁보 마술사","식탁의 마술사","견습 웨이터"],arrange:"선반의 식기를 놓아 보세요. 접시 위에 쌓을 수도 있어요.",arm:"식탁보 당기기",pull:"앞쪽 끝을 잡고 몸 쪽으로 휙 당겨 놓으세요.",watch:"마지막 잔이 멈출 때까지…",saved:"남은 식기"},"pt-BR":{title:"Consegue puxar a toalha?",ranks:["Lenda do Truque da Toalha","Ilusionista da Mesa","Aprendiz de Garçom"],arrange:"Ponha a mesa com a louça da prateleira. Dá para empilhar.",arm:"Puxar a toalha",pull:"Segure a borda, puxe para você e solte.",watch:"O último copo ainda balança…",saved:"Ainda de pé"},ru:{title:"Сможешь выдернуть скатерть?",ranks:["Легенда трюка со скатертью","Застольный фокусник","Официант-ученик"],arrange:"Накрой стол посудой с полки. Её можно ставить друг на друга.",arm:"Потянуть скатерть",pull:"Схвати ближний край, потяни к себе и отпусти.",watch:"Последний бокал ещё качается…",saved:"Осталось стоять"}},Tv={ja:{awards:["うさぎをゲット！","くまをゲット！","アザラシをゲット！"],progress:["全3種類コンプリート！","残り1体","残り2体"],continueLabel:"続ける"},en:{awards:["Got the rabbit!","Got the bear!","Got the seal!"],progress:["Collected all 3 plushies!","1 plushie left","2 plushies left"],continueLabel:"Continue"},fr:{awards:["Le lapin est à toi !","L’ours est à toi !","Le phoque est à toi !"],progress:["Les 3 peluches sont à toi !","Encore 1 peluche","Encore 2 peluches"],continueLabel:"Continuer"},it:{awards:["Hai preso il coniglio!","Hai preso l’orso!","Hai preso la foca!"],progress:["Hai tutti e 3 i peluche!","Resta 1 peluche","Restano 2 peluche"],continueLabel:"Continua"},de:{awards:["Hase geangelt!","Bär geangelt!","Robbe geangelt!"],progress:["Alle 3 Kuscheltiere gesammelt!","Noch 1 Kuscheltier","Noch 2 Kuscheltiere"],continueLabel:"Weiter"},es:{awards:["¡Atrapaste al conejo!","¡Atrapaste al oso!","¡Atrapaste a la foca!"],progress:["¡Ya tienes los 3 peluches!","Queda 1 peluche","Quedan 2 peluches"],continueLabel:"Continuar"},tr:{awards:["Tavşanı kaptın!","Ayıyı kaptın!","Foku kaptın!"],progress:["Üç peluşu da topladın!","1 peluş kaldı","2 peluş kaldı"],continueLabel:"Devam et"},"zh-CN":{awards:["抓到兔子啦！","抓到小熊啦！","抓到海豹啦！"],progress:["3种玩偶集齐啦！","还剩1只","还剩2只"],continueLabel:"继续"},ko:{awards:["토끼를 뽑았어요!","곰을 뽑았어요!","물범을 뽑았어요!"],progress:["인형 3종을 모두 모았어요!","1개 남았어요","2개 남았어요"],continueLabel:"계속하기"},"pt-BR":{awards:["Pegou o coelho!","Pegou o urso!","Pegou a foca!"],progress:["Conseguiu os 3 bichinhos!","Falta 1 bichinho","Faltam 2 bichinhos"],continueLabel:"Continuar"},ru:{awards:["Зайчик твой!","Мишка твой!","Тюлень твой!"],progress:["Все 3 игрушки собраны!","Осталась 1 игрушка","Осталось 2 игрушки"],continueLabel:"Продолжить"}},N0={ja:{title:"そのぬいぐるみ、タグで取れる？",ranks:["伝説のタグ取り師","ぬいぐるみ救出職人","クレーン見習い"],aim:"ドラッグで爪を金色の輪に合わせ、離して下ろす",carry:"アームが落とし口へ戻っています",missed:"空振り！ 次はどの爪を通す？",slipped:"すべった！ 動いたぬいぐるみをもう一度",won:"景品ゲット！",hooked:"タグに爪が通った",gripped:"ボディをつかんだ",finish:"ここで終了",empty:"空振り"},en:{title:"Can You Hook the Plush Tag?",ranks:["Legendary Loop Catcher","Plush Wrangler","Claw Apprentice"],aim:"Drag a claw tip over a gold loop. Release to lower.",carry:"The claw is returning to the chute.",missed:"Missed! Which tip will you line up next?",slipped:"It slipped! Try its new position.",won:"Prize won!",hooked:"Hooked the tag",gripped:"Body grip",finish:"Finish here",empty:"Empty claw"},fr:{title:"Peux-tu attraper la boucle ?",ranks:["Légende du grappin","As des peluches","Apprenti du grappin"],aim:"Glisse une griffe sur un anneau doré, puis relâche.",carry:"La pince revient vers la trappe.",missed:"Raté ! Essaie avec une autre griffe.",slipped:"Elle a glissé ! Retente ta chance.",won:"Peluche gagnée !",hooked:"Boucle accrochée",gripped:"Corps saisi",finish:"Terminer ici",empty:"Pince vide"},it:{title:"Riesci ad agganciare il peluche?",ranks:["Leggenda del gancio","Asso dei peluche","Apprendista della gru"],aim:"Porta un artiglio su un anello dorato e rilascia.",carry:"La pinza sta tornando allo scivolo.",missed:"Mancato! Prova con un altro artiglio.",slipped:"È scivolato! Riprova nella nuova posizione.",won:"Premio vinto!",hooked:"Anello agganciato",gripped:"Presa sul corpo",finish:"Termina qui",empty:"Pinza vuota"},de:{title:"Angelst du das Plüschtier an der Schlaufe?",ranks:["Legende am Greifer","Plüschtier-Profi","Greiferlehrling"],aim:"Zieh eine Greiferspitze über eine goldene Schlaufe. Loslassen!",carry:"Der Greifer fährt zurück zum Ausgabeschacht.",missed:"Daneben! Versuch eine andere Spitze.",slipped:"Abgerutscht! Versuch es an der neuen Stelle.",won:"Preis gewonnen!",hooked:"Schlaufe erwischt",gripped:"Am Körper gepackt",finish:"Beenden",empty:"Leerer Greifer"},es:{title:"¿Puedes enganchar el peluche?",ranks:["Leyenda del gancho","As de los peluches","Aprendiz de grúa"],aim:"Arrastra una punta sobre un aro dorado y suelta.",carry:"La garra vuelve a la salida.",missed:"¡Fallaste! Prueba con otra punta.",slipped:"¡Se resbaló! Prueba donde ha caído.",won:"¡Premio conseguido!",hooked:"Aro enganchado",gripped:"Agarre del cuerpo",finish:"Terminar aquí",empty:"Garra vacía"},tr:{title:"Peluşu halkasından yakalar mısın?",ranks:["Efsane Halka Avcısı","Peluş Ustası","Pençe Çırağı"],aim:"Bir pençe ucunu altın halkanın üstüne sürükleyip bırak.",carry:"Pençe çıkışa dönüyor.",missed:"Iskaladın! Başka bir uçla dene.",slipped:"Kaydı! Yeni konumunda tekrar dene.",won:"Ödülü kazandın!",hooked:"Halka yakalandı",gripped:"Gövdeden tutuldu",finish:"Burada bitir",empty:"Boş pençe"},"zh-CN":{title:"能勾住玩偶的吊环吗？",ranks:["传说中的勾环大师","抓娃娃高手","抓娃娃学徒"],aim:"拖动爪尖对准金色吊环，松手下爪。",carry:"机械爪正在返回出口。",missed:"抓空了！换个爪尖试试？",slipped:"滑掉了！换个角度再来。",won:"抓到玩偶啦！",hooked:"勾住吊环",gripped:"抓住身体",finish:"结束挑战",empty:"抓空了"},ko:{title:"인형을 고리로 뽑을 수 있을까?",ranks:["전설의 고리 낚시꾼","인형뽑기 달인","집게 견습생"],aim:"집게 끝을 금색 고리에 맞추고 손을 떼세요.",carry:"집게가 배출구로 돌아가고 있어요.",missed:"빗나갔어! 다른 집게 끝을 노려볼까요?",slipped:"미끄러졌어! 옮겨 간 자리에서 다시 도전해요.",won:"인형 획득!",hooked:"고리를 걸었어요",gripped:"몸통을 잡았어요",finish:"여기서 마치기",empty:"빈 집게"},"pt-BR":{title:"Pega o bichinho pela alça?",ranks:["Lenda da Garra","Mestre dos Bichinhos","Aprendiz da Garra"],aim:"Arraste uma ponta até a argola dourada e solte.",carry:"A garra está voltando para a saída.",missed:"Errou! Tente outra ponta.",slipped:"Escapou! Tente na nova posição.",won:"Prêmio conquistado!",hooked:"Alça fisgada",gripped:"Pegou pelo corpo",finish:"Terminar aqui",empty:"Garra vazia"},ru:{title:"Подцепишь игрушку за петельку?",ranks:["Легенда ловли за петлю","Мастер мягких игрушек","Ученик крановщика"],aim:"Наведи зубец на золотую петлю и отпусти.",carry:"Клешня возвращается к лотку.",missed:"Мимо! Попробуй другим зубцом.",slipped:"Выскользнула! Попробуй ещё раз.",won:"Приз твой!",hooked:"Зацеп за петлю",gripped:"Захват за туловище",finish:"Закончить",empty:"Пустая клешня"}},jt=(i,e,t,n,r,a,s)=>({title:i,ranks:e,hint:t,shallow:n,deep:r,finish:a,longest:s}),U0={ja:jt("りんごの皮、どこまでつながる？",["伝説のりんご皮むき師","ひと巻きの達人","果物屋の見習い"],"横になぞってりんごを回す。指を上下すると刃の深さが変わるよ","刃が浮いてる。指を少し手前に","深く入った！　少し奥に戻そう","皮を並べる","最長"),en:jt("How Long Can You Peel an Apple?",["Legendary Apple Peeler","Ribbon Artist","Fruit Stand Rookie"],"Swipe sideways to turn the apple. Move up or down to set the blade depth.","The blade is skimming. Pull down a little.","Cutting deep! Ease the blade back up.","Lay out the peel","Longest"),fr:jt("Quelle longueur de pelure ?",["Légende de la pelure","Artiste du ruban","Apprenti fruitier"],"Glisse de côté pour tourner. Monte ou descends pour régler la lame.","La lame effleure la peau. Descends un peu.","Trop profond ! Remonte un peu.","Étaler la pelure","Record"),it:jt("Quanto è lunga la tua buccia?",["Leggenda delle mele","Artista del nastro","Apprendista fruttivendolo"],"Scorri di lato per girare. Muovi il dito in verticale per regolare la lama.","La lama sfiora la buccia. Scendi un po’.","Troppo a fondo! Risali un po’.","Stendi la buccia","Più lunga"),de:jt("Wie lang wird deine Apfelschale?",["Apfelschällegende","Schalenkünstler","Obststandlehrling"],"Wische seitlich zum Drehen. Hoch und runter ändert die Schnitttiefe.","Die Klinge streift die Schale. Zieh etwas nach unten.","Zu tief! Geh etwas nach oben.","Schale auslegen","Längste"),es:jt("¿Cuánto mide tu tira de manzana?",["Leyenda de la manzana","Artista de la espiral","Aprendiz de frutero"],"Desliza de lado para girar. Sube o baja el dedo para ajustar la cuchilla.","La hoja roza la piel. Baja un poco.","¡Muy profundo! Sube un poco.","Extender la piel","Más larga"),tr:jt("Elma kabuğun ne kadar uzun?",["Efsane Elma Soyucu","Şerit Ustası","Manav Çırağı"],"Elmayı çevirmek için yana kaydır. Bıçak derinliği için yukarı ya da aşağı kaydır.","Bıçak yüzeyde. Biraz aşağı çek.","Çok derin! Biraz yukarı çek.","Kabuğu ser","En uzun"),"zh-CN":jt("苹果皮能削多长？",["传说中的削皮大师","果皮艺术家","水果摊学徒"],"左右滑动转苹果，上下滑动调刀深。","刀刃擦过果皮，往下滑一点。","削深了！往上退一点。","摊开果皮","最长"),ko:jt("사과 껍질, 얼마나 길게 깎을까?",["전설의 사과 깎기 장인","껍질 리본 장인","과일 가게 견습생"],"옆으로 밀어 사과를 돌리고 위아래로 칼 깊이를 조절해요.","칼이 떠 있어요. 조금 아래로.","너무 깊어요! 조금 위로.","껍질 펼치기","최장"),"pt-BR":jt("Até onde vai a casca da maçã?",["Lenda da Maçã","Artista da Espiral","Aprendiz de Feira"],"Deslize de lado para girar. Suba ou desça o dedo para ajustar a lâmina.","A lâmina só roçou. Desça um pouco.","Fundo demais! Suba um pouco.","Estender a casca","Mais longa"),ru:jt("Какой длины получится кожура?",["Легенда яблочной кожуры","Мастер спирали","Ученик лавочника"],"Веди вбок, чтобы крутить яблоко. Вверх и вниз — глубина лезвия.","Лезвие скользит сверху. Потяни вниз.","Слишком глубоко! Подними лезвие.","Разложить кожуру","Длина")},en=(i,e,t,n,r,a,s)=>({title:i,ranks:e,hint:t,wet:n,broken:r,finish:a,caught:s}),F0={ja:en("金魚すくい、何匹いける？",["伝説の金魚すくい師","縁日の金魚名人","屋台の見習い"],"水を押してポイを沈め、金魚の下で指を離そう","紙がふやけてきた。そっと離そう","ポイが破れた！　お椀に何匹いるかな","お椀を見る","すくった金魚"),en:en("How Many Goldfish Can You Scoop?",["Legendary Goldfish Scooper","Festival Net Ace","Festival Stall Rookie"],"Press to dip the paper net. Slide under a fish and let go to lift.","The paper is soaking through. Lift gently.","The paper tore! Check your bowl.","See my bowl","Goldfish caught"),fr:en("Combien de poissons peux-tu attraper ?",["Légende du filet","As de la kermesse","Apprenti du stand"],"Appuie pour plonger le filet. Glisse sous un poisson et relâche.","Le papier se détrempe. Soulève doucement.","Le papier a craqué ! Regarde le bol.","Voir le bol","Poissons pris"),it:en("Quanti pesci rossi riesci a prendere?",["Leggenda del retino","Asso della sagra","Apprendista dello stand"],"Premi per immergere il retino. Scorri sotto un pesce e rilascia.","La carta è fradicia. Solleva piano.","La carta si è rotta! Guarda nella ciotola.","Guarda la ciotola","Pesci presi"),de:en("Wie viele Goldfische fängst du?",["Goldfischlegende","Jahrmarktsprofi","Standneuling"],"Drücke, um das Papiernetz einzutauchen. Unter einen Fisch schieben und loslassen.","Das Papier weicht durch. Hebe vorsichtig an.","Das Papier ist gerissen! Schau in die Schale.","Schale ansehen","Gefangene Fische"),es:en("¿Cuántos peces puedes pescar?",["Leyenda de los peces","As de la feria","Aprendiz de puesto"],"Presiona para hundir la red. Deslízala bajo un pez y suelta.","El papel se está empapando. Levanta con cuidado.","¡Se rompió el papel! Mira el cuenco.","Ver mi cuenco","Peces atrapados"),tr:en("Kaç Japon balığı yakalarsın?",["Efsane Balık Ustası","Panayır Ustası","Tezgâh Çırağı"],"Ağı batırmak için bas. Balığın altına kaydır ve kaldırmak için bırak.","Kâğıt su çekiyor. Yavaşça kaldır.","Kâğıt yırtıldı! Kâseye bak.","Kâseye bak","Yakalanan balık"),"zh-CN":en("捞金鱼，能捞几条？",["传说中的捞鱼大师","庙会捞鱼高手","摊位学徒"],"按住让纸网下沉，滑到鱼身下再松手。","纸网湿透了，轻轻提起来。","纸网破了！看看碗里有几条。","看鱼碗","捞到的金鱼"),ko:en("금붕어 몇 마리나 뜰 수 있을까?",["전설의 금붕어 장인","축제의 뜰채 달인","노점 견습생"],"눌러서 종이 뜰채를 담그고 물고기 밑에서 손을 떼세요.","종이가 젖었어요. 살짝 들어 올려요.","종이가 찢어졌어요! 그릇을 보세요.","그릇 보기","잡은 금붕어"),"pt-BR":en("Quantos peixinhos você consegue pegar?",["Lenda dos Peixinhos","Ás da Festa","Aprendiz da Barraca"],"Pressione para mergulhar a rede. Deslize sob um peixe e solte.","O papel está encharcando. Levante devagar.","O papel rasgou! Confira a tigela.","Ver minha tigela","Peixes pegos"),ru:en("Сколько золотых рыбок поймаешь?",["Легенда золотых рыбок","Мастер сачка","Новичок ярмарки"],"Нажми, чтобы опустить сачок. Подведи под рыбку и отпусти.","Бумага размокает. Поднимай осторожно.","Бумага порвалась! Загляни в миску.","Посмотреть улов","Поймано рыбок")};function tn(i,e,t,n,r){return{title:i,ranks:e,hints:t,buttons:n,finishes:r}}const O0={ja:tn("いちごに、チョコを落としてく。",["伝説のいちご職人","いちごのショコラティエ","見習いショコラティエ"],["いちごをチョコにくぐらせて、くるっとひと回し","手前の色を選んで、いちごに線やナッツをのせよう"],["お皿にのせる","できあがり"],["白チョコ","ルビーチョコ","ピスタチオ"]),en:tn("A Strawberry in a Chocolate Bath",["Legendary Berry Dipper","Berry Chocolatier","Apprentice Dipper"],["Dip the berry in the bowl and swirl it through the chocolate.","Pick a topping along the front, then draw on the berry."],["Plate it","Serve"],["White chocolate","Ruby chocolate","Pistachio"]),fr:tn("Une fraise au chocolat",["Légende de la fraise","Chocolatier des fraises","Apprenti chocolatier"],["Trempe la fraise et fais-la tourner dans le chocolat.","Choisis un nappage devant toi et décore la fraise."],["Dresser","Servir"],["Chocolat blanc","Chocolat rubis","Pistache"]),it:tn("Una fragola nel cioccolato",["Leggenda delle fragole","Cioccolatiere delle fragole","Apprendista cioccolatiere"],["Immergi la fragola e falla girare nel cioccolato.","Scegli un ingrediente in basso e decora la fragola."],["Impiatta","Servi"],["Cioccolato bianco","Cioccolato ruby","Pistacchio"]),de:tn("Erdbeere im Schokobad",["Legendäre Erdbeerkunst","Erdbeer-Chocolatier","Pralinenlehrling"],["Tauche die Erdbeere ein und ziehe Kreise in der Schokolade.","Wähle vorne eine Zutat und verziere die Erdbeere."],["Anrichten","Servieren"],["Weiße Schokolade","Rubinschokolade","Pistazie"]),es:tn("Una fresa bañada en chocolate",["Leyenda de las fresas","Chocolatero de fresas","Aprendiz de chocolatero"],["Sumerge la fresa y gírala dentro del chocolate.","Elige un adorno de la fila inferior y decora la fresa."],["Emplatar","Servir"],["Chocolate blanco","Chocolate rubí","Pistacho"]),tr:tn("Çikolataya Batırılmış Çilek",["Efsane Çilek Ustası","Çilek Çikolatacısı","Çikolatacı Çırağı"],["Çileği kaseye batırıp çikolatada döndür.","Önden bir süs seçip çileğin üzerine çiz."],["Tabağa al","Servis et"],["Beyaz çikolata","Yakut çikolata","Antep fıstığı"]),"zh-CN":tn("给草莓淋上巧克力",["传奇草莓巧匠","草莓巧克力师","巧克力学徒"],["把草莓浸进巧克力里，轻轻打个圈。","选下方的配料，在草莓上画出花纹。"],["装盘","完成"],["白巧克力","红宝石巧克力","开心果"]),ko:tn("딸기에 초콜릿을 입혀요",["전설의 딸기 장인","딸기 쇼콜라티에","견습 쇼콜라티에"],["딸기를 초콜릿에 담그고 빙글 돌려 보세요.","아래에서 토핑을 골라 딸기를 꾸며 보세요."],["접시에 담기","완성"],["화이트초콜릿","루비초콜릿","피스타치오"]),"pt-BR":tn("Um morango no banho de chocolate",["Lenda dos morangos","Chocolatier de morangos","Aprendiz de chocolatier"],["Mergulhe o morango e gire no chocolate.","Escolha uma cobertura na frente e decore o morango."],["Empratar","Servir"],["Chocolate branco","Chocolate rubi","Pistache"]),ru:tn("Клубника в шоколадной ванне",["Легендарный мастер клубники","Клубничный шоколатье","Ученик шоколатье"],["Окуни ягоду и покружи её в шоколаде.","Выбери посыпку в нижнем ряду и укрась ягоду."],["На тарелку","Подать"],["Белый шоколад","Рубиновый шоколад","Фисташки"])},wv={ja:"お皿のふちを横になぞると、いちごの裏にも描けるよ",en:"Drag across the plate rim to roll the berry and decorate the other side.",fr:"Fais glisser le bord de l’assiette pour rouler la fraise et décorer l’autre côté.",it:"Trascina il bordo del piatto per girare la fragola e decorare l’altro lato.",de:"Streiche über den Tellerrand, um die Erdbeere zu rollen und die Rückseite zu verzieren.",es:"Desliza el dedo por el borde del plato para girar la fresa y decorar el otro lado.",tr:"Çileği döndürüp öbür tarafını süslemek için tabağın kenarını yana kaydır.","zh-CN":"横向拖动盘边，翻动草莓就能装饰背面。",ko:"접시 가장자리를 옆으로 밀면 딸기를 굴려 뒷면도 꾸밀 수 있어요.","pt-BR":"Arraste a borda do prato para rolar o morango e decorar o outro lado.",ru:"Проведи по краю тарелки, чтобы повернуть ягоду и украсить другую сторону."};function nn(i,e,t,n,r){return{title:i,ranks:e,hints:t,buttons:n,shapes:r}}const k0={ja:nn("砂のプリン、きれいに抜ける？",["伝説の砂プリン職人","浜辺の造形師","砂遊び見習い"],["左右の砂をすくって、バケツに落とそう","スコップの背で砂をまんべんなくポンポン","バケツをつかんで、画面の上へそっと引いて","手前の貝や旗を選んで、好きなところに飾ろう"],["砂をならす","ひっくり返す","飾る","できあがり"],["きれいに抜けた","波打つお城","ころんと砂山"]),en:nn("Can You Unmold the Sandcastle?",["Legendary Sand Sculptor","Shoreline Architect","Beach Apprentice"],["Scoop sand from either side and drop it into the pail.","Pat the sand all around with the back of the shovel.","Grab the bucket and slide slowly up the screen.","Choose a shell or flag in front and plant it on the beach."],["Pack the sand","Turn it over","Decorate","Finish"],["Clean mold","Wavy castle","Tumbled dune"]),fr:nn("Le château va-t-il tenir ?",["Légende du sable","Architecte de plage","Apprenti des dunes"],["Prends du sable de chaque côté et verse-le dans le seau.","Tasse partout avec le dos de la pelle.","Attrape le seau et glisse doucement vers le haut.","Choisis devant toi un coquillage ou un drapeau à planter."],["Tasser","Retourner","Décorer","Terminer"],["Moulage net","Château ondulé","Petite dune"]),it:nn("Il castello resterà in piedi?",["Leggenda della sabbia","Architetto di spiaggia","Apprendista delle dune"],["Raccogli la sabbia ai lati e versala nel secchiello.","Compatta tutta la sabbia col dorso della pala.","Afferra il secchio e fallo scorrere lentamente verso l’alto.","Scegli davanti una conchiglia o una bandiera e posizionala."],["Compatta","Capovolgi","Decora","Fine"],["Stampo perfetto","Castello ondulato","Duna crollata"]),de:nn("Hält die Sandburg?",["Sandburgenlegende","Strandbaumeister","Sandburgenlehrling"],["Schaufle Sand von den Seiten in den Eimer.","Klopfe den Sand rundherum mit dem Schaufelrücken fest.","Ziehe den Eimer langsam zum oberen Bildschirmrand.","Wähle vorne eine Muschel oder Fahne und platziere sie."],["Sand festklopfen","Umdrehen","Verzieren","Fertig"],["Saubere Form","Wellige Burg","Kleine Düne"]),es:nn("¿Aguantará el castillo de arena?",["Leyenda de la arena","Arquitecto de playa","Aprendiz de las dunas"],["Recoge arena de los lados y échala en el cubo.","Compacta toda la arena con el dorso de la pala.","Agarra el cubo y deslízalo despacio hacia arriba.","Elige una concha o bandera delante y colócala."],["Compactar","Voltear","Decorar","Terminar"],["Molde limpio","Castillo ondulado","Duna desmoronada"]),tr:nn("Kum Kalesi Ayakta Kalacak mı?",["Efsane Kum Heykeltıraşı","Kumsal Mimarı","Kum Çırağı"],["İki yandan kum alıp kovaya bırak.","Küreğin arkasıyla her tarafı bastır.","Kovayı tut ve ekranda yavaşça yukarı çek.","Önden bir kabuk veya bayrak seçip kuma yerleştir."],["Kumu sıkıştır","Ters çevir","Süsle","Bitir"],["Düzgün kalıp","Dalgalı kale","Küçük kumul"]),"zh-CN":nn("沙堡能完整脱模吗？",["传奇沙雕大师","海滩建筑师","沙雕学徒"],["从两边铲起沙子，放进桶里。","用铲背把每一处都拍实。","抓住桶，慢慢向屏幕上方提。","选前面的贝壳或小旗，放到喜欢的位置。"],["拍实沙子","翻转","装饰","完成"],["完整脱模","波浪沙堡","小小沙丘"]),ko:nn("모래성, 예쁘게 나올까?",["전설의 모래 조각가","해변의 건축가","모래성 견습생"],["양쪽에서 모래를 떠서 양동이에 넣으세요.","삽 뒷면으로 모래를 골고루 두드리세요.","양동이를 잡고 화면 위쪽으로 천천히 끌어 주세요.","앞쪽의 조개나 깃발을 골라 원하는 자리에 놓으세요."],["모래 다지기","뒤집기","꾸미기","완성"],["깔끔한 모래성","물결 모래성","작은 모래 언덕"]),"pt-BR":nn("O castelo de areia vai ficar em pé?",["Lenda da escultura em areia","Arquiteto da praia","Aprendiz das dunas"],["Pegue areia dos lados e despeje no balde.","Bata por toda parte com as costas da pá.","Segure o balde e arraste devagar para cima.","Escolha uma concha ou bandeira na frente e enfeite."],["Compactar","Virar","Decorar","Concluir"],["Molde perfeito","Castelo ondulado","Duna caída"]),ru:nn("Получится ли вынуть замок?",["Легенда песчаных замков","Пляжный архитектор","Ученик скульптора"],["Зачерпни песок по бокам и высыпь в ведро.","Утрамбуй весь песок тыльной стороной лопатки.","Возьми ведро и медленно потяни вверх по экрану.","Выбери внизу ракушку или флаг и укрась замок."],["Утрамбовать","Перевернуть","Украсить","Готово"],["Чёткая форма","Волнистый замок","Песчаная горка"])};function rn(i,e,t,n,r,a,s,o,l,c){return{title:i,ranks:e,pull:t,catch:n,turn:r,spike:a,big:s,small:o,base:l,missed:c}}const Iu={ja:rn("けん玉",["伝説のけん玉師","受け技の名手","けん玉見習い"],"押したまま振り上げる","指を滑らせて、皿かけん先で受ける","回す","けん先に刺さった！","大皿に乗った！","小皿に乗った！","中皿に乗った！","玉が落ちた"),en:rn("Kendama",["Kendama Legend","Kendama Ace","Kendama Rookie"],"Hold and flick up","Keep dragging to catch on a cup or spike","Turn","On the spike!","Big cup!","Small cup!","Base cup!","Dropped it"),fr:rn("Kendama",["Légende du kendama","As du kendama","Novice du kendama"],"Maintiens et donne un coup vers le haut","Continue à glisser pour rattraper la boule","Tourner","Sur la pointe !","Grande coupe !","Petite coupe !","Coupe du bas !","Boule tombée"),it:rn("Kendama",["Leggenda del kendama","Asso del kendama","Principiante del kendama"],"Tieni premuto e scatta verso l’alto","Continua a trascinare per prendere la sfera","Ruota","Sulla punta!","Coppa grande!","Coppa piccola!","Coppa di base!","Sfera caduta"),de:rn("Kendama",["Kendama-Legende","Kendama-Ass","Kendama-Neuling"],"Halten und nach oben schnellen","Ziehe weiter, um den Ball zu fangen","Drehen","Auf der Spitze!","Große Schale!","Kleine Schale!","Bodenschale!","Ball gefallen"),es:rn("Kendama",["Leyenda del kendama","As del kendama","Aprendiz de kendama"],"Mantén pulsado y desliza rápido hacia arriba","Sigue arrastrando para atrapar la bola","Girar","¡En la punta!","¡Copa grande!","¡Copa pequeña!","¡Copa inferior!","Se cayó la bola"),tr:rn("Kendama",["Efsane Kendama Ustası","Kendama Ustası","Kendama Çırağı"],"Basılı tut ve hızla yukarı kaydır","Topu yakalamak için sürüklemeye devam et","Döndür","Sivri uca oturdu!","Büyük kupa!","Küçük kupa!","Alt kupa!","Top düştü"),"zh-CN":rn("剑玉",["传奇剑玉师","剑玉高手","剑玉新手"],"按住并快速向上滑动","继续滑动，用皿或剑尖接球","旋转","刺中了剑尖！","接入大皿！","接入小皿！","接入中皿！","球掉了"),ko:rn("켄다마",["전설의 켄다마 장인","켄다마 달인","켄다마 초보"],"누른 채 위로 빠르게 밀기","계속 밀어서 접시나 검끝으로 받기","회전","검끝에 꽂혔다!","큰 접시!","작은 접시!","바닥 접시!","공을 놓쳤다"),"pt-BR":rn("Kendama",["Lenda do kendama","Craque do kendama","Aprendiz do kendama"],"Segure e deslize rápido para cima","Continue arrastando para pegar a bola","Girar","Na ponta!","Copo grande!","Copo pequeno!","Copo da base!","A bola caiu"),ru:rn("Кендама",["Легенда кендамы","Ас кендамы","Новичок кендамы"],"Держи и резко веди вверх","Продолжай вести, чтобы поймать шар","Вращать","На шипе!","Большая чаша!","Малая чаша!","Нижняя чаша!","Шар упал")},Nu={ja:{title:"ドミノ、最後まで倒れる？",ranks:["伝説のドミノ設計師","連鎖の名人","ドミノ見習い"],draw:"赤いドミノからドラッグ。障害物をよけてベルまで",push:"最初の1枚を倒す",watch:"最後のベルまで届くかな……",fallen:"倒れたドミノ"},en:{title:"Will Every Domino Fall?",ranks:["Legendary Domino Architect","Chain Reaction Ace","Domino Apprentice"],draw:"Drag from red and go around the walls to the bell",push:"Tip the first tile",watch:"Will it reach the bell?",fallen:"Dominoes toppled"},fr:{title:"Tous les dominos tomberont-ils ?",ranks:["Architecte légendaire des dominos","As des cascades","Apprenti des dominos"],draw:"Pars du domino rouge et contourne les murs jusqu’à la cloche",push:"Pousser le premier domino",watch:"La cloche va-t-elle sonner ?",fallen:"Dominos tombés"},it:{title:"Cadrà anche l’ultimo domino?",ranks:["Architetto leggendario del domino","Asso delle reazioni a catena","Apprendista del domino"],draw:"Trascina dal domino rosso e aggira i muri fino alla campanella",push:"Spingi la prima tessera",watch:"Suonerà la campanella?",fallen:"Tessere cadute"},de:{title:"Fällt auch der letzte Domino?",ranks:["Legendärer Domino-Baumeister","Kettenreaktionsprofi","Domino-Lehrling"],draw:"Zieh vom roten Stein aus um die Wände bis zur Glocke",push:"Ersten Stein anstoßen",watch:"Klingelt die Glocke?",fallen:"Gefallene Steine"},es:{title:"¿Caerá hasta la última ficha?",ranks:["Leyenda del dominó","As de las reacciones en cadena","Aprendiz de dominó"],draw:"Arrastra desde la ficha roja y esquiva los muros hasta la campana",push:"Empujar la primera ficha",watch:"¿Sonará la campana?",fallen:"Fichas caídas"},tr:{title:"Son Domino da Devrilir mi?",ranks:["Efsane Domino Mimarı","Zincirleme Tepki Ustası","Domino Çırağı"],draw:"Kırmızı taştan sürükle, engelleri aşarak zile ulaş",push:"İlk taşı devir",watch:"Zile ulaşacak mı?",fallen:"Devrilen taşlar"},"zh-CN":{title:"多米诺，能倒到最后吗？",ranks:["传奇多米诺设计师","连锁高手","多米诺学徒"],draw:"从红色骨牌开始拖动，绕过挡板排到铃铛",push:"推倒第一张",watch:"能碰响铃铛吗？",fallen:"倒下的骨牌"},ko:{title:"도미노, 끝까지 쓰러질까?",ranks:["전설의 도미노 설계자","연쇄 반응의 달인","도미노 견습생"],draw:"빨간 도미노에서 시작해 벽을 피해 종까지 이어 보세요",push:"첫 도미노 밀기",watch:"마지막 종이 울릴까요?",fallen:"쓰러진 도미노"},"pt-BR":{title:"Até a última peça vai cair?",ranks:["Lenda do dominó","Mestre das reações em cadeia","Aprendiz de dominó"],draw:"Arraste da peça vermelha e contorne as paredes até o sino",push:"Derrubar a primeira peça",watch:"Será que o sino vai tocar?",fallen:"Peças derrubadas"},ru:{title:"Упадёт ли последнее домино?",ranks:["Легендарный архитектор домино","Мастер цепной реакции","Ученик домино"],draw:"Веди от красной костяшки в обход стенок до колокольчика",push:"Толкнуть первую",watch:"Зазвенит ли колокольчик?",fallen:"Упало костяшек"}},B0={ja:["段差ドミノ","赤からドラッグ。坂をつないで金の印とベルへ","金の印"],en:["Downhill Dominoes","Drag from red down the ramps. Hit the gold marks and the bell","Gold marks"],fr:["Dominos en descente","Pars du domino rouge. Suis les rampes vers les marques dorées et la cloche","Marques dorées"],it:["Domino in discesa","Parti dal domino rosso e segui le rampe verso i dischi dorati e la campanella","Dischi dorati"],de:["Domino bergab","Zieh vom roten Stein aus über die Rampen zu den Goldmarken und zur Glocke","Goldmarken"],es:["Dominó cuesta abajo","Arrastra desde la ficha roja por las rampas hasta las marcas doradas y la campana","Marcas doradas"],tr:["Yokuş aşağı domino","Kırmızı taştan başlayıp rampalardan altın işaretlere ve zile uzan","Altın işaretler"],"zh-CN":["下坡骨牌","从红色骨牌开始，沿斜坡连接金色圆标和铃铛","金色圆标"],ko:["계단 도미노","빨간 도미노에서 시작해 경사로를 따라 금색 표식과 종까지 이어 보세요","금색 표식"],"pt-BR":["Dominó ladeira abaixo","Arraste da peça vermelha pelas rampas até as marcas douradas e o sino","Marcas douradas"],ru:["Домино с горки","Веди от красной костяшки по спускам к золотым меткам и колокольчику","Золотые метки"]},z0=Object.fromEntries(Object.entries(B0).map(([i,[e,t,n]])=>[i,{...Nu[i],title:e,draw:t,medals:n}])),Uu=["tako-turn","cookie-cut","popcorn-catch","paper-glider","shaved-ice","eraser-sumo","sparkler-drop"],gc={ja:["たこ焼き、まん丸に返せる？","クッキー、何枚抜ける？","ポップコーン、全部キャッチできる？","紙飛行機、輪をくぐれる？","かき氷、どこまで盛れる？","消しゴム相撲","線香花火、火玉を落とさずに"],en:["Takoyaki Turn","Cookie Cutter","Catch Every Popcorn?","Paper Plane Through the Hoops?","How High Can You Pile Shaved Ice?","Eraser Sumo","Keep the Sparkler Glowing"],fr:["Retourne les takoyaki","Emporte-pièces","Attrape tout le popcorn","Avion en papier","Glace pilée","Sumo des gommes","Fleur de feu"],it:["Gira i takoyaki","Formine per biscotti","Prendi tutti i popcorn","Aereo di carta","Montagna di ghiaccio","Sumo delle gomme","Scintilla estiva"],de:["Takoyaki wenden","Plätzchen ausstechen","Fang das Popcorn","Papierflieger durch die Ringe","Berg aus Schabeis","Radiergummi-Sumo","Eine Sommerwunderkerze"],es:["Voltea los takoyaki","Corta las galletas","Atrapa las palomitas","Avión de papel","Montaña de hielo raspado","Sumo de gomas","Enciende el verano"],tr:["Takoyakiyi çevir","Kurabiye kalıbı","Patlamış mısırı yakala","Kâğıt uçak","Buz dağı","Silgi sumosu","Yaz kıvılcımı"],"zh-CN":["章鱼烧翻面","饼干模具","接住爆米花","纸飞机穿圆环","刨冰能堆多高？","橡皮相扑","线香花火"],ko:["타코야키 뒤집기","쿠키 모양 찍기","팝콘을 받아라","종이비행기 고리 통과","빙수 쌓기","지우개 스모","여름의 선향불꽃"],"pt-BR":["Vire os takoyakis","Corte os biscoitos","Pegue a pipoca","Avião de papel","Montanha de gelo raspado","Sumô de borrachas","Faísca de verão"],ru:["Переверни такояки","Формочки для печенья","Поймай попкорн","Бумажный самолётик","Гора ледяной стружки","Сумо ластиков","Летняя искра"]},G0={ja:[["伝説のたこ焼き職人","屋台の名人","たこ焼き見習い"],["伝説の型抜き職人","生地のやりくり上手","クッキー見習い"],["伝説のポップコーン受け師","ボウルの名人","ポップコーン見習い"],["伝説の紙飛行士","輪くぐりの名人","紙飛行機見習い"],["伝説のかき氷職人","山盛りの名人","かき氷見習い"],["消しゴム相撲の横綱","机上の勝負師","消しゴム新弟子"],["伝説の花火守り","火玉の名手","花火見習い"]],en:[["Takoyaki Legend","Street Stall Ace","Takoyaki Rookie"],["Cookie Cutter Legend","Dough Packing Pro","Baking Rookie"],["Popcorn Legend","Bowl Catch Ace","Popcorn Rookie"],["Paper Flight Legend","Hoop Flying Ace","Glider Rookie"],["Shaved Ice Legend","Mountain Maker","Shaved Ice Rookie"],["Eraser Sumo Champion","Desk Duelist","Eraser Rookie"],["Sparkler Legend","Keeper of the Ember","Sparkler Rookie"]]},V0={fr:["Légende","Virtuose","En apprentissage"],it:["Leggenda","Asso","Apprendista"],de:["Legende","Ass","Neuling"],es:["Leyenda","As","Aprendiz"],tr:["Efsane","Usta","Çaylak"],"zh-CN":["传奇","高手","新手"],ko:["전설","달인","초보"],"pt-BR":["Lenda","Craque","Aprendiz"],ru:["Легенда","Мастер","Новичок"]};function ei(i){const e=Uu.indexOf(i);function t(n){const r=n==="ja"||n==="en"?G0[n][e]:V0[n];return{title:gc[n][e],ranks:r}}return Object.fromEntries(Object.keys(gc).map(n=>[n,t(n)]))}const Fu=["snowball-run","cake-thirds","chimney-toss"],_c={ja:[["雪玉、どこまで大きくなる？","伝説の雪だるまさらい","雪山の転がし屋","雪玉見習い"],["ケーキ、ぴったり3等分？","伝説の三等分職人","おやつの分配係","大きいのは僕の分"],["煙突にプレゼント、入る？","伝説の配達サンタ","屋根の上の名投手","サンタ見習い"]],en:[["How Big Can You Roll It?","Snowball Legend","Snow Roller","First Snow"],["Three Equal Slices?","Master of Thirds","Cake Carver","Big Slice for Me"],["Down the Chimney!","Legendary Santa","Rooftop Ace","Santa in Training"]],ko:[["눈덩이, 어디까지 커질까?","전설의 눈사람 수집가","눈 굴리기 고수","첫눈 새내기"],["케이크, 딱 3등분 가능?","전설의 3등분 장인","케이크 나누기 고수","큰 조각은 내 거"],["굴뚝에 선물 넣기","전설의 산타","지붕 위의 명사수","산타 수습생"]],fr:[["Boule de neige géante","Légende des neiges","As de la glisse","Premiers flocons"],["Trois parts égales ?","Maître des tiers","As du gâteau","La grosse part pour moi"],["Cadeaux dans la cheminée","Père Noël légendaire","As des toits","Apprenti du Père Noël"]],it:[["Palla di neve gigante","Leggenda della neve","Asso della neve","Prima neve"],["Tre fette uguali?","Maestro dei terzi","Asso della torta","La più grande è mia"],["Regali nel camino","Babbo Natale leggendario","Asso dei tetti","Babbo Natale alle prime armi"]],de:[["Riesenschneeball","Schneelegende","Schneeprofi","Erster Schnee"],["Drei gleiche Stücke?","Drittelmeister","Tortenprofi","Das größte für mich"],["Ab in den Kamin","Weihnachtslegende","Dachprofi","Weihnachtslehrling"]],es:[["Bola de nieve gigante","Leyenda de la nieve","As de la nieve","Primera nevada"],["¿Tres porciones iguales?","Leyenda de los tercios","As del pastel","La grande para mí"],["Regalos por la chimenea","Papá Noel legendario","As de los tejados","Aprendiz de Papá Noel"]],tr:[["Dev kartopu","Kar efsanesi","Kar ustası","İlk kar"],["Üç eşit dilim mi?","Dilim efsanesi","Pasta ustası","Büyüğü benim"],["Bacaya hediye at","Efsane Noel Baba","Çatı ustası","Acemi Noel Baba"]],"zh-CN":[["雪球能滚多大？","传说中的雪人收藏家","滚球高手","雪球新手"],["蛋糕能平分三份吗？","传说中的三等分大师","切蛋糕高手","大块归我"],["把礼物投进烟囱","传说中的圣诞老人","屋顶神投手","实习圣诞老人"]],"pt-BR":[["Bola de neve gigante","Lenda da neve","Craque da neve","Primeira neve"],["Três fatias iguais?","Mestre das fatias","Craque do bolo","A maior é minha"],["Presentes na chaminé","Papai Noel lendário","Craque dos telhados","Papai Noel aprendiz"]],ru:[["Огромный снежный ком","Снежная легенда","Мастер снега","Первый снег"],["Три равных куска?","Мастер равных долей","Знаток тортов","Большой кусок мне"],["Подарок в дымоход","Легендарный Санта","Снайпер крыш","Санта-стажёр"]]};function us(i){const e=Fu.indexOf(i),t={};for(const n of Object.keys(_c)){const[r,...a]=_c[n][e];t[n]={title:r,ranks:a}}return t}const vc={ja:["前髪、ちょっとだけね","伝説の犬の美容師","街の人気トリマー","見習いトリマー","前髪をドラッグして切ろう","鼻で角度調整。飾りもドラッグ","撮影","前髪のすき間から","切りすぎちゃった","ななめバング","視界良好！"],en:["Just a Little Trim","Legendary Dog Stylist","Top Dog Groomer","Groomer in Training","Drag across the bangs to trim","Drag the nose to tilt, or add clips","Photo","Still hiding","A little too short","Side swept","I can see!"],ko:["앞머리만 살짝!","전설의 애견 미용사","인기 만점 미용사","초보 미용사","앞머리를 드래그해서 잘라 주세요","코를 끌어 각도를 바꾸거나 핀을 꽂아 봐요","사진 찍기","앞머리 사이로 빼꼼","너무 짧아졌어요","사선 앞머리","잘 보여요!"],fr:["Juste la frange","As du toilettage","Pro du toilettage","Apprenti toiletteur","Glisse pour couper la frange","Glisse la truffe pour incliner la tête","Photo","Yeux cachés","Trop court !","En biais","Je vois !"],it:["Solo la frangia","Toelettatore mitico","Maestro di stile","Apprendista","Trascina per tagliare la frangia","Trascina il naso per inclinare la testa","Foto","Occhi nascosti","Troppo corto","Di lato","Ci vedo!"],de:["Nur die Spitzen","Legende im Hundesalon","Hundefrisör-Profi","Azubi im Hundesalon","Zum Schneiden über den Pony ziehen","Zieh an der Nase, um den Kopf zu neigen","Foto","Augen versteckt","Zu kurz!","Schräger Pony","Ich sehe!"],es:["Solo las puntas","Leyenda del peinado","Estilista canino","Aprendiz","Desliza para cortar el flequillo","Arrastra la nariz para ladear la cabeza","Foto","Ojos ocultos","¡Muy corto!","De lado","¡Ya veo!"],tr:["Sadece perçem","Efsane kuaför","Usta kuaför","Çırak","Perçemi kesmek için sürükle","Başı eğmek için burnu sürükle","Fotoğraf","Gözler kapalı","Çok kısa","Yana taralı","Görüyorum!"],"zh-CN":["刘海只剪一点点","传说中的宠物美容师","人气美容师","实习美容师","在刘海上拖动剪发","拖动鼻子让小狗歪头","拍照","还是看不见","剪太短啦","斜刘海","看清啦！"],"pt-BR":["Só as pontinhas","Lenda da tosa","Mestre da tosa","Aprendiz","Arraste para cortar a franja","Arraste o focinho para inclinar a cabeça","Foto","Olhos cobertos","Curto demais","De lado","Já vejo!"],ru:["Только чёлку","Легенда груминга","Мастер груминга","Ученик","Проведи по чёлке, чтобы подстричь","Потяни за нос, чтобы наклонить голову","Фото","Глаза скрыты","Коротковато","Набок","Я вижу!"]};function H0(){const i={};for(const e of Object.keys(vc)){const[t,n,r,a]=vc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const xc={ja:["ケチャップ、出ないんだけど。","伝説のオムライス絵師","洋食屋の画伯","見習い絵師","ドラッグで描こう。野菜も動くよ","詰まったら、指を離す？","撮影","できあがり！","今、出るんかい","お皿もキャンバス","ケチャップたっぷり"],en:["Ketchup, Please Come Out!","Legendary Omelet Artist","Diner Artist","Sauce Rookie","Drag to draw or move the veggies","Stuck. Let go or squeeze?","Photo","Served!","Now it comes out!","Painted the plate, too","Extra ketchup"],ko:["케첩이 안 나오는데?","전설의 오므라이스 화가","경양식집 화가","초보 화가","드래그해서 그리고 채소도 옮겨 봐요","막혔다! 손을 뗄까?","사진 찍기","완성!","왜 지금 나와!","접시까지 캔버스","케첩 듬뿍"],fr:["Le ketchup est coincé !","Artiste de légende","Artiste du bistrot","Apprenti","Glisse pour dessiner ou déplacer les légumes","Ça coince. Lâcher ?","Photo","À table !","Tout d’un coup !","Même sur l’assiette","Extra ketchup"],it:["Il ketchup non esce!","Artista leggendario","Artista del bistrot","Apprendista","Trascina per disegnare o spostare le verdure","Si è bloccato. Lasci?","Foto","A tavola!","Tutto insieme!","Anche sul piatto","Tanto ketchup"],de:["Der Ketchup klemmt!","Legendärer Koch","Küchenkünstler","Lehrling","Zum Malen oder Verschieben ziehen","Verstopft. Loslassen?","Foto","Fertig!","Jetzt kommt alles!","Auch auf dem Teller","Extra Ketchup"],es:["¡No sale el kétchup!","Artista legendario","Artista del café","Aprendiz","Arrastra para dibujar o mover verduras","Se atascó. ¿Sueltas?","Foto","¡Listo!","¡Ahora sí sale!","Hasta en el plato","Mucho kétchup"],tr:["Ketçap akmıyor!","Efsane ressam","Mutfak sanatçısı","Çırak","Çizmek veya sebzeleri taşımak için sürükle","Tıkandı. Bıraksak mı?","Fotoğraf","Hazır!","Şimdi mi aktı!","Tabakta da sanat","Bol ketçap"],"zh-CN":["番茄酱挤不出来！","传说中的蛋包饭画师","餐厅画家","见习画师","拖动画画，也能移动蔬菜","堵住了！要松手吗？","拍照","完成！","偏偏这时喷出来","盘子也是画布","满满番茄酱"],"pt-BR":["O ketchup não sai!","Artista lendário","Artista do café","Aprendiz","Arraste para desenhar ou mover os legumes","Entupiu. Vai soltar?","Foto","Pronto!","Justo agora!","Até no prato","Muito ketchup"],ru:["Кетчуп не идёт!","Легенда кухни","Художник в кафе","Новичок","Рисуйте или двигайте овощи пальцем","Застряло. Отпустить?","Фото","Готово!","Вот и брызнуло!","Даже на тарелке","Много кетчупа"]};function W0(){const i={};for(const e of Object.keys(xc)){const[t,n,r,a]=xc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Cv={ja:"パンでぬぐえるよ。野菜もドラッグ",en:"Drag bread to wipe, veggies to decorate",ko:"빵으로 닦거나 채소를 옮겨 봐요",fr:"Essuie avec le pain",it:"Pulisci con il pane",es:"Limpia con el pan",de:"Mit dem Brot wischen",tr:"Ekmekle sil","zh-CN":"用面包擦一擦，也能移动蔬菜","pt-BR":"Limpe com o pão",ru:"Вытри хлебом"},Sc={ja:["ねこ鍋、何匹入る？","伝説のねこ鍋師","すきまの達人","ねこのお布団係","下の猫を鍋にドラッグして離そう","寝てる子もドラッグで動かせるよ","ここで撮る","鍋の中に @ 匹"],en:["How Many Cats Fit?","Cat Cuddling Legend","Master of Snug Fits","Cat Bed Maker","Drag the cat into the pot and let go","You can move sleeping cats too","Take photo","Cats in the pot · @"],ko:["냄비에 고양이 몇 마리?","전설의 고양이 집사","빈틈의 달인","고양이 이불 담당","아래 고양이를 냄비로 끌어다 놓으세요","자는 고양이도 옮길 수 있어요","사진 찍기","냄비 안에 @마리"],fr:["Ça rentre, les chats ?","Légende des câlins","As du rangement","Gardien des chats","Glisse le chat dans le plat et lâche","Tu peux déplacer les chats endormis","Photo","Chats dans le plat · @"],it:["Quanti gatti ci stanno?","Leggenda delle fusa","Asso degli incastri","Gattaro","Trascina il gatto nella pentola e lascia","Puoi spostare anche chi dorme","Scatta","Gatti nella pentola · @"],de:["Wie viele Katzen passen?","Kuschellegende","Platzwunder","Katzenhüter","Zieh die Katze in den Topf und lass los","Du kannst schlafende Katzen bewegen","Foto","Katzen im Topf · @"],es:["¿Cuántos gatos caben?","Leyenda de los mimos","As del espacio","Cuidador de gatos","Arrastra el gato a la olla y suéltalo","Puedes mover a los que duermen","Foto","Gatos en la olla · @"],tr:["Kaç kedi sığar?","Mırıltı efsanesi","Yer açma ustası","Kedi bakıcısı","Kediyi tencereye sürükleyip bırak","Uyuyanları da taşıyabilirsin","Fotoğraf","Tencerede @ kedi"],"zh-CN":["猫锅能装几只？","传说中的猫锅大师","空间达人","猫咪饲养员","把下方的猫咪拖到锅里松手","睡着的小猫也能移动哦","拍照","锅里有 @ 只猫"],"pt-BR":["Quantos gatos cabem?","Lenda do ronrom","Mestre do espaço","Babá de gatos","Arraste o gato até a panela e solte","Pode mover os que estão dormindo","Tirar foto","Gatos na panela · @"],ru:["Сколько котов влезет?","Легенда мурчания","Мастер уюта","Няня котов","Перетащи котика в горшок и отпусти","Спящих тоже можно двигать","Снять","Котов в горшке · @"]};function X0(){const i={};for(const e of Object.keys(Sc)){const[t,n,r,a]=Sc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Mc={ja:["ペンギンカーリング","伝説の氷上滑走師","氷の読み手","ひよっこスイーパー","赤い子を的へドラッグして離そう","左右にこすると、もっと滑るよ","的の中に赤い子 @ 羽","次の赤い子も的の中へ"],en:["Penguin Curling","Ice Rink Legend","Master Sweeper","Rookie on Ice","Drag the red penguin toward the rings and release","Rub side to side to slide farther","@ reds in the rings","Slide the next red into the rings"],ko:["펭귄 컬링","전설의 빙판술사","얼음판의 달인","초보 스위퍼","빨간 펭귄을 표적 쪽으로 밀고 놓으세요","좌우로 문지르면 더 멀리 가요","표적 안의 빨간 펭귄 @마리","다음 빨간 펭귄도 원 안으로 밀어 보세요"],fr:["Curling des manchots","Légende de la glace","As du balayage","Petit manchot","Glisse le rouge vers la cible et lâche","Frotte de gauche à droite pour aller plus loin","@ rouges dans la cible","Fais glisser le rouge suivant dans la cible"],de:["Pinguin-Curling","Eislegende","Wischprofi","Küken auf Eis","Zieh den Roten zum Ziel und lass los","Wische hin und her für mehr Schwung","Rot im Ziel · @","Schieb den nächsten Roten ins Ziel"],it:["Curling dei pinguini","Leggenda del ghiaccio","Asso della scopa","Principiante","Trascina il rosso verso il centro e lascia","Strofina a destra e sinistra per andare oltre","Rossi a bersaglio · @","Spingi il prossimo rosso nei cerchi"],es:["Curling de pingüinos","Leyenda del hielo","As de la escoba","Polluelo","Arrastra el rojo hacia el blanco y suelta","Frota de lado a lado para llegar más lejos","Rojos en la diana · @","Lanza otro rojo a los círculos"],tr:["Penguen Körlingi","Buz Efsanesi","Süpürge Ustası","Acemi Penguen","Kırmızı pengueni hedefe sürükle ve bırak","Daha uzağa kaymak için sağa sola sürt","Hedefte @ kırmızı","Sıradaki kırmızıyı halkaya kaydır"],"zh-CN":["企鹅冰壶","传说中的冰上大师","扫冰高手","冰上新手","向靶心拖动红企鹅，松手发射","左右擦冰，滑得更远","圈内有 @ 只红企鹅","把下一只红企鹅也送进圈里"],"pt-BR":["Curling de pinguins","Lenda do gelo","Mestre da vassoura","Novato no gelo","Arraste o vermelho até o alvo e solte","Esfregue de lado a lado para ir mais longe","Vermelhos no alvo · @","Deslize o próximo vermelho até o alvo"],ru:["Кёрлинг пингвинов","Легенда льда","Мастер щётки","Птенец","Тяни красного к мишени и отпусти","Три лёд из стороны в сторону для разгона","Красных в круге · @","Отправь следующего красного в круг"]};function q0(){const i={};for(const e of Object.keys(Mc)){const[t,n,r,a]=Mc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const yc={ja:["だるま、上だけ残せる？","伝説のだるま落とし師","木槌の達人","だるま転がし師","抜きたい段を横にドラッグして離そう","上下で高さを調整。離すと打つよ","抜いた段"],en:["Keep Daruma Standing","Daruma Legend","Mallet Maestro","Daruma Tumbler","Drag a block sideways and let go","Aim up or down. Release to strike.","Blocks out"],ko:["다루마만 남길 수 있어?","전설의 다루마 장인","나무망치의 달인","다루마 굴리기 선수","뺄 블록을 옆으로 드래그하고 놓으세요","높이를 맞추고 놓으면 쳐요","빼낸 블록"],fr:["Debout, Daruma !","As du Daruma","Maître du maillet","Roi des roulades","Tire un bloc sur le côté et lâche","Ajuste la hauteur et lâche pour frapper","Blocs retirés"],it:["Daruma in piedi","Leggenda Daruma","Maestro del martello","Acrobata","Trascina un blocco di lato e lascia","Regola l’altezza e lascia per colpire","Blocchi tolti"],de:["Bleib stehen, Daruma!","Daruma-Legende","Hammerprofi","Purzelmeister","Zieh einen Block zur Seite und lass los","Höhe wählen, zum Schlagen loslassen","Entfernt"],es:["¡De pie, Daruma!","Leyenda del Daruma","As del mazo","Acróbata","Arrastra un bloque de lado y suelta","Ajusta la altura y suelta para golpear","Bloques fuera"],tr:["Düşme Daruma!","Daruma efsanesi","Tokmak ustası","Yuvarlanma ustası","Bir bloğu yana sürükle ve bırak","Yüksekliği ayarla ve vurmak için bırak","Çıkan bloklar"],"zh-CN":["只留下达摩？","传说中的达摩大师","木槌高手","达摩翻滚家","横向拖动想打出的木块再松手","上下调整高度，松手敲击","击出的木块"],"pt-BR":["Fique de pé, Daruma!","Lenda do Daruma","Mestre da marreta","Acrobata","Arraste o bloco para o lado e solte","Ajuste a altura e solte para bater","Blocos retirados"],ru:["Устой, Дарума!","Легенда Дарумы","Мастер молотка","Акробат","Потяни блок вбок и отпусти","Выбери высоту и отпусти, чтобы ударить","Выбито"]};function Y0(){const i={};for(const e of Object.keys(yc)){const[t,n,r,a]=yc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const bc={ja:["ツリー、倒さず飾れる？","伝説のツリー職人","飾り付けの達人","うっかりサンタ","下の飾りを枝の金の輪までドラッグ","掛けた飾りも動かせるよ","ここで撮る","残った飾り"],en:["Can You Balance the Tree?","Tree Whisperer","Holiday Stylist","Oops, Santa!","Drag an ornament to a gold ring","You can move ornaments you hung, too","Take photo","Still hanging"],ko:["트리, 안 넘어지게 꾸밀 수 있어?","전설의 트리 장인","장식의 달인","덜렁이 산타","아래 장식을 금색 고리까지 드래그하세요","걸어 둔 장식도 옮길 수 있어요","사진 찍기","남은 장식"],fr:["Le sapin tiendra ?","As du sapin","Artiste de Noël","Père Noël distrait","Glisse une déco sur un anneau doré","Tu peux déplacer les décorations","Photo","Décos en place"],it:["L’albero reggerà?","Mago dell’albero","Asso delle feste","Babbo distratto","Trascina un addobbo su un anello dorato","Puoi spostare gli addobbi appesi","Scatta","Addobbi rimasti"],de:["Kippt der Baum?","Baumlegende","Schmuckprofi","Tollpatsch","Zieh den Schmuck an einen goldenen Ring","Du kannst Schmuck auch umhängen","Foto","Am Baum"],es:["¿Se caerá el árbol?","Leyenda del abeto","Artista navideño","Papá Noel torpe","Arrastra un adorno a una anilla dorada","Puedes mover los adornos colgados","Foto","Adornos colgados"],tr:["Ağaç devrilir mi?","Ağaç efsanesi","Süsleme ustası","Sakar Noel Baba","Süsü altın halkaya sürükle","Astığın süsleri de taşıyabilirsin","Fotoğraf","Kalan süsler"],"zh-CN":["圣诞树会倒吗？","传说中的圣诞树大师","装饰达人","迷糊圣诞老人","把下方的挂饰拖到金色圆环上","挂上去的装饰也能移动","拍照","剩余挂饰"],"pt-BR":["A árvore vai cair?","Lenda do Natal","Mestre dos enfeites","Papai Noel distraído","Arraste um enfeite até a argola dourada","Você pode mover os enfeites pendurados","Foto","Enfeites na árvore"],ru:["Ёлка устоит?","Легенда ёлки","Мастер украшений","Рассеянный Дед Мороз","Перетащи игрушку на золотое кольцо","Игрушки можно перевесить","Снимок","Осталось"]};function K0(){const i={};for(const e of Object.keys(bc)){const[t,n,r,a]=bc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Ou={"cheese-pull":{names:["チーズ、どこまで伸ばせる？","How Far Can Cheese Stretch?"],ranks:["伝説のチーズ伸ばし師","とろけるチーズ職人","チーズ見習い","Legendary Cheese Puller","Melted Cheese Artisan","Cheese Apprentice"],color:"#e8ae4f"},"pudding-stack":{names:["プリン、何段のせられる？","How High Can You Stack Puddings?"],ranks:["伝説のプリン積み師","ぷるぷるタワー職人","プリン見習い","Legendary Pudding Stacker","Wobble Tower Builder","Pudding Apprentice"],color:"#f4bd70"},"watermelon-bands":{names:["スイカ、輪ゴムで割れる？","Can Rubber Bands Burst a Watermelon?"],ranks:["伝説のスイカ割り師","輪ゴム職人","スイカ見習い","Legendary Melon Burster","Rubber Band Specialist","Melon Apprentice"],color:"#fba583"},"bubble-inside":{names:["シャボン玉の中に、何個つくれる？","How Many Bubbles Fit Inside a Bubble?"],ranks:["伝説のシャボン玉師","虹色の息吹職人","シャボン玉見習い","Legendary Bubble Blower","Soap Film Artist","Bubble Apprentice"],color:"#d0adf3"},"tape-peel":{names:["梱包テープ、一本ではがせる？","Peel It in One Piece"],ranks:["伝説のテープ剥がし師","梱包の達人","開封見習い","Legendary Tape Peeler","Packing Pro","Peeling Apprentice"],color:"#b58348"},"egg-shell":{names:["卵に落ちた殻、取れる？","Get the Shell Out"],ranks:["伝説の卵殻すくい師","台所の殻取り職人","卵の見習い","Legendary Shell Scooper","Shell-Scooping Pro","Egg Apprentice"],color:"#d48d4c"},"fridge-fit":{names:["満員冷蔵庫","Will It Fit? Fridge"],ranks:["伝説の冷蔵庫詰め師","冷蔵庫の整理職人","棚の見習い","Legendary Fridge Packer","Shelf Organizer","Fridge Apprentice"],color:"#679898"},"needle-thread":{names:["針に糸、通せる？","Thread the Needle"],ranks:["伝説の糸通し師","糸通しの達人","裁縫見習い","Legendary Needle Threader","Threading Pro","Sewing Apprentice"],color:"#c28075"},"tea-tray":{names:["一滴もこぼさず運べる？","Can You Carry the Tea?"],ranks:["伝説のお盆運び師","喫茶の運び職人","給仕見習い","Legendary Tea Carrier","Café Tray Pro","Tea Apprentice"],color:"#b29655"},"marshmallow-roast":{localized:Du,color:"#f6bd73"},"griddle-flip":{localized:D0,color:"#e8a759"},"cloth-pull":{localized:I0,color:"#f1bcaa"},"tag-crane":{localized:N0,color:"#e4c197"},"apple-ribbon":{localized:U0,color:"#f2ab8b"},"festival-scoop":{localized:F0,color:"#87dcdd"},"choco-dip":{localized:O0,color:"#f0b9ae"},"tower-sand":{localized:k0,color:"#f1cc92"},"kendama-cup":{localized:Iu,color:"#efbc87"},"domino-path":{localized:Nu,color:"#93e0bf"},"domino-terraces":{localized:z0,color:"#f1c478"},"tako-turn":{localized:ei("tako-turn"),color:"#b4503d"},"cookie-cut":{localized:ei("cookie-cut"),color:"#92623b"},"popcorn-catch":{localized:ei("popcorn-catch"),color:"#a75237"},"paper-glider":{localized:ei("paper-glider"),color:"#356e63"},"shaved-ice":{localized:ei("shaved-ice"),color:"#a43859"},"eraser-sumo":{localized:ei("eraser-sumo"),color:"#405e88"},"sparkler-drop":{localized:ei("sparkler-drop"),color:"#9a5126"},"snowball-run":{localized:us("snowball-run"),color:"#295274"},"cake-thirds":{localized:us("cake-thirds"),color:"#8d323a"},"chimney-toss":{localized:us("chimney-toss"),color:"#8d2d31"},"pup-fringe":{localized:H0(),color:"#126363"},"maki-faces":{localized:M0(),color:"#225236"},"panda-commute":{localized:w0,color:"#ae361d"},"floss-bag":{localized:T0(),color:"#a43560"},"foam-sip":{localized:E0(),color:"#18513e"},"bun-buddies":{localized:C0,color:"#943d1a"},"pizza-alibi":{localized:R0(),color:"#98291c"},"fish-fib":{localized:P0(),color:"#085669"},"moon-snap":{localized:L0(),color:"#33386b"},"ketchup-heart":{localized:W0(),color:"#a42b1c"},"cat-nest":{localized:X0(),color:"#186269"},"penguin-curling":{localized:q0(),color:"#165376"},"daruma-strike":{localized:Y0(),color:"#9a251c"},"bauble-balance":{localized:K0(),color:"#8c2630"}},Z0=Object.keys(Ou);function J0(i){return Z0.find(e=>e===i)??"tape-peel"}function $0(i,e){const t=Ou[i],n=s=>s>=95?0:s>=69?1:2;if("localized"in t){const s=t.localized[e];return{title:s.title,rank:o=>s.ranks[n(o)],color:t.color}}return{title:t.names[e==="ja"?0:1],rank:s=>t.ranks[n(s)+(e==="ja"?0:3)],color:t.color}}const Po={ja:["結果をシェア","画像付きで共有","画像を保存","Xの投稿を開く","共有先でXを選んでください","保存した画像をXの投稿画面で添付できます","画像を準備しています","プレイはこちらから","閉じる"],en:["Share your result","Share with image","Save image","Open X composer","Choose X in the share menu","Attach the saved image in X","Preparing your image","Play here","Close"],fr:["Partager le résultat","Partager avec l’image","Enregistrer l’image","Ouvrir X","Choisis X dans le menu de partage","Ajoute l’image enregistrée dans X","Préparation de l’image","Joue ici","Fermer"],it:["Condividi il risultato","Condividi con immagine","Salva immagine","Apri X","Scegli X nel menu di condivisione","Allega l’immagine salvata su X","Preparazione dell’immagine","Gioca qui","Chiudi"],de:["Ergebnis teilen","Mit Bild teilen","Bild speichern","X öffnen","Wähle X im Teilen-Menü","Hänge das gespeicherte Bild in X an","Bild wird vorbereitet","Hier spielen","Schließen"],es:["Comparte tu resultado","Compartir con imagen","Guardar imagen","Abrir X","Elige X en el menú de compartir","Adjunta la imagen guardada en X","Preparando la imagen","Juega aquí","Cerrar"],tr:["Sonucu paylaş","Görselle paylaş","Görseli kaydet","X’i aç","Paylaşım menüsünde X’i seç","Kaydettiğin görseli X’te ekle","Görsel hazırlanıyor","Buradan oyna","Kapat"],"zh-CN":["分享结果","分享图片和文字","保存图片","打开 X 发帖页","在分享菜单中选择 X","在 X 发帖时添加已保存的图片","正在准备图片","点击这里游玩","关闭"],ko:["결과 공유","이미지와 함께 공유","이미지 저장","X 작성 화면 열기","공유 메뉴에서 X를 선택하세요","저장한 이미지를 X 게시물에 첨부하세요","이미지를 준비하고 있어요","여기서 플레이","닫기"],"pt-BR":["Compartilhe o resultado","Compartilhar com imagem","Salvar imagem","Abrir X","Escolha X no menu de compartilhamento","Anexe a imagem salva no X","Preparando a imagem","Jogue aqui","Fechar"],ru:["Поделиться результатом","Поделиться с картинкой","Сохранить картинку","Открыть X","Выберите X в меню «Поделиться»","Прикрепите сохранённую картинку в X","Готовим картинку","Играть здесь","Закрыть"]},Q0={ja:["Xの投稿欄でペーストすると写真が付きます","写真をコピーしました。Xの投稿欄でペーストしてください","結果画像を作成できませんでした"],en:["Paste in X to attach your photo.","Photo copied. Paste it into your X post.","Couldn’t create the result image."],fr:["Colle la photo dans ta publication sur X.","Photo copiée. Colle-la sur X.","Impossible de créer l’image."],it:["Incolla la foto nel post su X.","Foto copiata. Incollala su X.","Impossibile creare l’immagine."],de:["Füge dein Foto in den X-Post ein.","Foto kopiert. Füge es auf X ein.","Das Bild konnte nicht erstellt werden."],es:["Pega la foto en tu publicación de X.","Foto copiada. Pégala en X.","No se pudo crear la imagen."],tr:["Fotoğrafı X gönderine yapıştır.","Fotoğraf kopyalandı. X gönderine yapıştır.","Sonuç görseli oluşturulamadı."],"zh-CN":["在 X 发帖框粘贴照片。","照片已复制，请在 X 发帖框粘贴。","无法生成成绩图片。"],ko:["X 게시물에 사진을 붙여넣으세요.","사진을 복사했어요. X 게시물에 붙여넣으세요.","결과 이미지를 만들 수 없어요."],"pt-BR":["Cole a foto no post do X.","Foto copiada. Cole no X.","Não foi possível criar a imagem."],ru:["Вставь фото в пост в X.","Фото скопировано. Вставь его в X.","Не удалось создать изображение."]};function ku(i,e,t,n,r,a){const s="#"+t.normalize("NFKC").replace(/[^\p{L}\p{N}\p{M}]/gu,""),o=new URL(`/browser_play/${i}/`,"https://koyotap.com");o.searchParams.set("lang",e),i==="fish-fib"&&typeof location<"u"&&/^#fib=[a-zA-Z0-9_-]{12}$/.test(location.hash)&&(o.hash=location.hash);const c=`${[t,n,r,a].filter(Boolean).join(" · ")}
${s}
${Po[e][7]} → ${o.href}`,d=new URL("https://x.com/intent/tweet");return d.searchParams.set("text",c),{caption:c,hashtag:s,href:d.href}}function j0(i,e,t){const[,n,r,,,a]=Po[t],[s,o,l]=Q0[t],c=document.createElement("div");c.className="result-image-help",c.hidden=!0;const d=document.createElement("span");d.id="result-image-hint",d.setAttribute("role","status");const f=document.createElement("a");f.textContent=r,f.download=`${e}-result.png`;const u=document.createElement("button");u.type="button",u.textContent=n,u.hidden=!0,c.append(d,f,u),i.closest(".actions").after(c),i.setAttribute("aria-describedby",d.id);const p=typeof ClipboardItem<"u"&&typeof navigator.clipboard?.write=="function";let _="",M,m,h;return i.addEventListener("click",async()=>{const S=m;if(!(!S||!p))try{const T=S.then(x=>{if(!x)throw new Error("No result image");return x});await navigator.clipboard.write([new ClipboardItem({"image/png":T})]),m===S&&(d.textContent=o)}catch{m===S&&M&&(d.textContent=a)}}),u.onclick=async()=>{const S=M;if(!(!S||u.disabled)){u.disabled=!0;try{await navigator.share({files:[S],text:_})}catch(T){M===S&&!(T instanceof DOMException&&T.name==="AbortError")&&(d.textContent=a)}finally{M===S&&(u.disabled=!1)}}},{setResult(S,T,x,A){const b=ku(e,t,S,T,x,A);_=b.caption,i.href=b.href,m=new Promise(C=>{h=C})},setImage(S,T){h?.(S),h=void 0,M=S&&new File([S],f.download,{type:"image/png"}),u.hidden=!(M&&typeof navigator.share=="function"&&navigator.canShare?.({files:[M],text:_})),c.hidden=!1,f.hidden=!T,T?f.href=T:f.removeAttribute("href"),d.textContent=S?p?s:a:l},reset(){h?.(),h=void 0,m=void 0,M=void 0,_="",u.hidden=!0,u.disabled=!1,i.removeAttribute("href"),f.removeAttribute("href"),d.textContent="",c.hidden=!0}}}function ev(i,e,t,n){if(e instanceof HTMLAnchorElement)return j0(e,t,n);const[r,a,s,o,l,c,d,,f]=Po[n],u=document.createElement("dialog");u.className="share-sheet",u.setAttribute("aria-labelledby","share-heading"),u.innerHTML=`
    <h2 id="share-heading">${r}</h2>
    <button type="button" class="share-close" aria-label="${f}" autofocus>×</button>
    <p class="share-tag"></p>
    <p class="share-hint" role="status"></p>
    <button type="button" class="share-native" hidden>${a}</button>
    <div class="share-actions">
      <a class="share-save" download="${t}-result.png" hidden>${s}</a>
      <a class="share-x" target="_blank" rel="noopener noreferrer">${o}</a>
    </div>`,i.append(u);const p=u.querySelector(".share-close"),_=u.querySelector(".share-tag"),M=u.querySelector(".share-hint"),m=u.querySelector(".share-native"),h=u.querySelector(".share-save"),S=u.querySelector(".share-x");let T="",x;return e.setAttribute("aria-haspopup","dialog"),e.onclick=()=>u.showModal(),p.onclick=()=>u.close(),m.onclick=async()=>{const A=x;if(A){m.disabled=!0;try{await navigator.share({files:[A],text:T})}catch(b){x===A&&!(b instanceof DOMException&&b.name==="AbortError")&&(m.hidden=!0,M.textContent=c,u.open&&h.focus())}finally{x===A&&(m.disabled=!1)}}},{setResult(A,b,C,v){const w=ku(t,n,A,b,C,v);T=w.caption,S.href=w.href,_.textContent=w.hashtag,M.textContent=d,M.hidden=!1},setImage(A,b){x=A?new File([A],h.download,{type:"image/png"}):void 0,h.hidden=!b,b?h.href=b:h.removeAttribute("href");const C=!!(x&&typeof navigator.share=="function"&&navigator.canShare?.({files:[x]})&&navigator.canShare({text:T}));m.hidden=!C,m.disabled=!1,M.textContent=C?l:c,M.hidden=!x},reset(){u.open&&u.close(),x=void 0,h.hidden=!0,h.removeAttribute("href"),m.hidden=!0,m.disabled=!1}}}function tv(i,e){return Math.min(34,i*.085,e*.085)}function Rv(i){return i.fingerX!==void 0&&i.fingerZ!==void 0?{x:i.fingerX,z:i.fingerZ}:i}function nv(i,e,t){const n=new Ot(45,1,.1,45);return n.position.set(0,6.45,4.96),t.set(0,.17,.08),n.lookAt(t),i.toneMappingExposure=.94,i.shadowMap.enabled=!0,i.shadowMap.type=tr,e.position.set(-3.7,7,2.6),e.color.set("#ffe1ae"),e.intensity=3.35,e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:14}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-45e-5,e.shadow.normalBias=.008,e.shadow.radius=2,n}const iv=3.96,rv=6;function av(i){const e=i.getWorldPosition(new P),t=new Ot(25,800/862,.1,35);return t.position.copy(e).add(new P(e.x>0?-2.15:2.15,4.7,-4.05)),e.z+=.48,t.lookAt(e),t}const sv={"cheese-pull":()=>We(()=>import("./cheese-BfDvQPTB.js"),__vite__mapDeps([0,1]),import.meta.url).then(i=>i.createCheese),"pudding-stack":()=>We(()=>import("./pudding-DkrTHsVS.js"),[],import.meta.url).then(i=>i.createPudding),"watermelon-bands":()=>We(()=>import("./watermelon-DEW_LI01.js"),__vite__mapDeps([2,1]),import.meta.url).then(i=>i.createWatermelon),"bubble-inside":()=>We(()=>import("./bubble-BbAgCOR4.js"),[],import.meta.url).then(i=>i.createBubble),"tape-peel":()=>We(()=>import("./tape-DTrShisp.js"),[],import.meta.url).then(i=>i.createTape),"egg-shell":()=>We(()=>import("./egg-BmpjJ50p.js"),[],import.meta.url).then(i=>i.createEgg),"fridge-fit":()=>We(()=>import("./fridge-C9N8H_Kt.js"),__vite__mapDeps([3,4]),import.meta.url).then(i=>i.createFridge),"needle-thread":()=>We(()=>import("./needle-y7Gp_SF6.js"),[],import.meta.url).then(i=>i.createNeedle),"tea-tray":()=>We(()=>import("./tray-YCTjx3c2.js"),[],import.meta.url).then(i=>i.createTray),"marshmallow-roast":()=>We(()=>import("./marshmallow-DVcGsXaP.js"),[],import.meta.url).then(i=>i.createMarshmallow),"griddle-flip":()=>We(()=>import("./griddle-B4UwJ9qp.js"),__vite__mapDeps([5,4]),import.meta.url).then(i=>i.createGriddle),"cloth-pull":()=>We(()=>import("./cloth-65r3aiyb.js"),__vite__mapDeps([6,7]),import.meta.url).then(i=>i.createCloth),"tag-crane":()=>We(()=>import("./crane-OXO9O8YS.js"),__vite__mapDeps([8,4,9,10]),import.meta.url).then(async i=>(await i.initCranePhysics(),i.createCrane)),"apple-ribbon":()=>We(()=>import("./apple-ribbon-DMjBWDw_.js"),__vite__mapDeps([11,4,7]),import.meta.url).then(i=>i.createAppleRibbon),"festival-scoop":()=>We(()=>import("./festival-scoop-CyrIUuGd.js"),__vite__mapDeps([12,4]),import.meta.url).then(i=>i.createFestivalScoop),"choco-dip":()=>We(()=>import("./choco-dip-rAT6OB3I.js"),[],import.meta.url).then(i=>i.createChocoDip),"tower-sand":()=>We(()=>import("./tower-sand-wZLS5iGt.js"),[],import.meta.url).then(i=>i.createTowerSand),"kendama-cup":()=>We(()=>import("./kendama-cup-DBi4FcTZ.js"),[],import.meta.url).then(i=>i.createKendamaCup),"domino-path":()=>We(()=>import("./domino-path-BvZCuTqa.js"),__vite__mapDeps([13,4]),import.meta.url).then(i=>i.createDominoPath),"domino-terraces":()=>We(()=>import("./domino-terraces-CaOJ38f7.js"),__vite__mapDeps([14,13,4]),import.meta.url).then(i=>i.createDominoTerraces),"tako-turn":()=>We(()=>import("./tako-turn-C_Ib2paN.js"),__vite__mapDeps([15,4]),import.meta.url).then(i=>i.createTakoTurn),"cookie-cut":()=>We(()=>import("./cookie-cut-BlqzEosu.js"),__vite__mapDeps([16,4]),import.meta.url).then(i=>i.createCookieCut),"popcorn-catch":()=>We(()=>import("./popcorn-catch-oFCxWU2v.js"),__vite__mapDeps([17,4]),import.meta.url).then(i=>i.createPopcornCatch),"paper-glider":()=>We(()=>import("./paper-glider-QhnUPv3Y.js"),__vite__mapDeps([18,4]),import.meta.url).then(i=>i.createPaperGlider),"shaved-ice":()=>We(()=>import("./shaved-ice-B71fB-ei.js"),[],import.meta.url).then(i=>i.createShavedIce),"eraser-sumo":()=>We(()=>import("./eraser-sumo-_a48PrOx.js"),__vite__mapDeps([19,4]),import.meta.url).then(i=>i.createEraserSumo),"sparkler-drop":()=>We(()=>import("./sparkler-drop-BRSAQ6Fb.js"),__vite__mapDeps([20,4]),import.meta.url).then(i=>i.createSparklerDrop),"snowball-run":()=>We(()=>import("./snowball-run-BmcV4En6.js"),__vite__mapDeps([21,9]),import.meta.url).then(i=>i.createSnowballRun),"cake-thirds":()=>We(()=>import("./cake-thirds-Af7nsIcV.js"),__vite__mapDeps([22,4]),import.meta.url).then(i=>i.createCakeThirds),"chimney-toss":()=>We(()=>import("./chimney-toss-DbB8jRIZ.js"),__vite__mapDeps([23,4]),import.meta.url).then(i=>i.createChimneyToss),"pup-fringe":()=>We(()=>import("./pup-fringe-BMy8fF5f.js"),__vite__mapDeps([24,9,4]),import.meta.url).then(i=>i.createPup),"maki-faces":()=>We(()=>import("./maki-faces-BIF1mLJk.js"),__vite__mapDeps([25,4,9,26]),import.meta.url).then(i=>i.createMaki),"panda-commute":()=>We(()=>import("./panda-commute-BMcRkwEd.js"),__vite__mapDeps([27,28,29,30,4,26]),import.meta.url).then(i=>i.createPanda),"floss-bag":()=>We(()=>import("./floss-bag-DhXj5KXK.js"),__vite__mapDeps([31,28,29,30,4]),import.meta.url).then(i=>i.createFloss),"foam-sip":()=>We(()=>import("./foam-sip-Bmr7fZyD.js"),__vite__mapDeps([32,28,29,30]),import.meta.url).then(i=>i.createLatte),"bun-buddies":()=>We(()=>import("./bun-buddies-BpBLYmoZ.js"),__vite__mapDeps([33,4,28,29,30,26]),import.meta.url).then(i=>i.createBuns),"pizza-alibi":()=>We(()=>import("./pizza-alibi-yZMz281j.js"),__vite__mapDeps([34,29,4,35]),import.meta.url).then(i=>i.createPizza),"fish-fib":()=>We(()=>import("./fish-fib-M-kbnplQ.js"),__vite__mapDeps([36,9,37]),import.meta.url).then(i=>i.createFish),"moon-snap":()=>We(()=>import("./moon-snap-D7Szqj1Z.js"),__vite__mapDeps([38,39]),import.meta.url).then(i=>i.createMoon),"ketchup-heart":()=>We(()=>import("./ketchup-heart-DoDw-G2x.js"),[],import.meta.url).then(i=>i.createOme),"cat-nest":()=>We(()=>import("./cat-nest-1VBOpKUJ.js"),__vite__mapDeps([40,9]),import.meta.url).then(i=>i.createNest),"penguin-curling":()=>We(()=>import("./penguin-curling-Cy9CyeN-.js"),__vite__mapDeps([41,9,4]),import.meta.url).then(i=>i.createCurling),"daruma-strike":()=>We(()=>import("./daruma-strike-CWnS82y-.js"),__vite__mapDeps([42,10,4,9]),import.meta.url).then(async i=>(await i.initDaruma(),i.createDaruma)),"bauble-balance":()=>We(()=>import("./bauble-balance-w7zqCHa6.js"),__vite__mapDeps([43,9,4]),import.meta.url).then(i=>i.createBaubleBalance)},ov=new URLSearchParams(location.search),lv=location.hostname==="127.0.0.1"||location.hostname==="localhost",Te=J0((lv?ov.get("game"):null)??document.documentElement.dataset.game??""),yt=x0(),wn=ao[yt],Xn=$0(Te,yt),or=Te==="panda-commute"||Te==="floss-bag"||Te==="bun-buddies"||Te==="foam-sip",ni=or||Te==="maki-faces"||Te==="pizza-alibi"||Te==="fish-fib"||Te==="moon-snap",ga=ni||Te==="ketchup-heart"||Te==="pup-fringe"||Te==="penguin-curling"||Te==="cat-nest"||Te==="daruma-strike"||Te==="bauble-balance"||Fu.includes(Te),Lo=ga||Uu.includes(Te),Do=["griddle-flip","cloth-pull","tag-crane","apple-ribbon","festival-scoop","choco-dip","tower-sand","kendama-cup","domino-path","domino-terraces"].includes(Te)||Lo,Pt=document.querySelector("#game");Pt.dataset.game=Te;Pt.toggleAttribute("data-trio",ni);Pt.toggleAttribute("data-handmade",or);Pt.toggleAttribute("data-table-series",Do);Pt.toggleAttribute("data-december-week",Lo);Pt.toggleAttribute("data-winter-game",ga);Pt.dataset.phase="play";Pt.style.setProperty("--accent",Xn.color);document.title=Xn.title;document.documentElement.lang=yt;Pt.innerHTML=`
<header>
  <select id="language" aria-label="Language"></select>
  <h1>${Xn.title}</h1>
  <button id="sound" type="button" aria-pressed="true" aria-label="${wn.sound}">♫</button>
</header>
<section class="stage" aria-label="${Xn.title}">
  <div class="board" tabindex="0" aria-describedby="hint"></div>
  <time id="countdown" role="timer" hidden></time>
  <figure class="photo" hidden><img id="photo" alt="${wn.result}"></figure>
</section>
<section class="panel">
  <div class="play">
    <p id="hint" aria-live="polite"></p>
    <button id="advance" class="primary" type="button" hidden>${wn.finish}</button>
  </div>
  <div class="result" hidden>
    <div class="result-copy"><h2 id="score"></h2><p id="rank"></p><p id="detail" hidden></p></div>
    <div class="actions">
      ${Te==="marshmallow-roast"||Do?`<a class="primary" id="share" target="_blank" rel="noopener noreferrer">${wn.share}</a>`:`<button class="primary" id="share" type="button">${wn.share}</button>`}
      <button id="retry" type="button">${wn.again}</button>
    </div>
  </div>
</section>`;const Ct=i=>Pt.querySelector(i),wt=Ct(".board"),Ft=Ct("#advance"),so=Ct("#hint"),Qr=Ct("#countdown"),_a=Ct("#language"),jr=Ct("#photo"),sa=Ct("#share"),ti=ev(Pt,sa,Te,yt);for(const i of Aa){const e=new Option(S0[i],i);_a.append(e)}_a.value=yt;_a.onchange=()=>{const i=new URL(location.href);i.searchParams.set("lang",_a.value),location.assign(i)};let qn,ea,Wn=!1;function er(){Wn||typeof AudioContext>"u"||(qn??(qn=new AudioContext),qn.state==="suspended"&&qn.resume().catch(()=>{}))}const oa=i=>{if(!qn||Wn)return;const e=qn;if(i==="crackle"||i==="flare"||i==="extinguish"){if(e.state!=="running"||document.hidden)return;if(!ea){ea=e.createBuffer(1,Math.ceil(e.sampleRate*.75),e.sampleRate);const f=ea.getChannelData(0);for(let u=0;u<f.length;u++)f[u]=Math.random()*2-1}const n=i==="flare",r=i==="extinguish",a=r?.17:n?.48:.027+Math.random()*.05,s=r?.2:n?.31:.036+Math.random()*.052,o=e.currentTime,l=e.createBufferSource(),c=e.createBiquadFilter(),d=e.createGain();l.buffer=ea,c.type=n?"lowpass":"bandpass",c.Q.value=n?.77:1.15,c.frequency.setValueAtTime(r?2600:n?430:900+Math.random()*2450,o),r&&c.frequency.exponentialRampToValueAtTime(430,o+a),n&&c.frequency.exponentialRampToValueAtTime(1740,o+.085),d.gain.setValueAtTime(.001,o),d.gain.exponentialRampToValueAtTime(s,o+(n?.06:.003)),d.gain.exponentialRampToValueAtTime(.001,o+a),l.connect(c).connect(d).connect(e.destination),l.start(o,Math.random()*(.75-a),a);return}({touch:[390],success:[510,680,830],fail:[180,116]})[i].forEach((n,r)=>{const a=e.createOscillator(),s=e.createGain(),o=e.currentTime+r*.036;a.type=i==="fail"?"triangle":"sine",a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(n*.72,o+.11),s.gain.setValueAtTime(.001,o),s.gain.exponentialRampToValueAtTime(.095,o+.008),s.gain.exponentialRampToValueAtTime(.001,o+.12),a.connect(s).connect(e.destination),a.start(o),a.stop(o+.125)})},ds=Ct("#sound");ds.onclick=()=>{Wn=!Wn,ds.setAttribute("aria-pressed",String(!Wn)),ds.textContent=Wn?"×":"♫",Wn||(er(),oa("touch"))};function cv(){try{return new m0({antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{so.textContent=yt==="ja"?"この端末で3D表示を開始できませんでした。":"3D rendering is unavailable on this device.",Ft.hidden=!0;return}}const Ec=cv();Ec&&uv(Ec);async function uv(i){const e=new Xc;e.background=new qe(3491131);const t=Te==="tag-crane",n=Te==="kendama-cup";e.add(new df(16773078,t?6050119:5400415,t?.86:2));const r=new Bl(t?16774110:16771797,t?2.3:3.1);t?r.position.set(-3.2,7,2.2):r.position.set(-4,8,-4),t&&(i.shadowMap.enabled=!0,i.shadowMap.type=Ac,r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.intensity=.44,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:15}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.012,r.shadow.bias=-25e-5),e.add(r);const a=new Bl(t?14738910:14087663,t?.68:2.15);a.position.set(4,4,3),e.add(a);const s=new g0,o=new no(i);e.environment=o.fromScene(s,.032).texture,e.environmentIntensity=t?.35:.52,s.dispose(),o.dispose(),i.setPixelRatio(Math.min(devicePixelRatio,1.5)),i.toneMapping=co,i.toneMappingExposure=n||t?.91:1.02,wt.append(i.domElement);const l=Te==="cheese-pull",c=Te==="pudding-stack",d=Te==="watermelon-bands",f=Te==="marshmallow-roast",u=Te==="tako-turn",p=Te==="cookie-cut",_=Te==="domino-terraces",M=Te==="paper-glider",m=new P(0,f?1.05:c||d?.48:0,f?.18:0),h=M?nv(i,r,m):f?new Ot(45,1,.1,45):new ya(-2.5,2.5,4.175,-4.175,.1,45);M||h.position.set(0,l?7.6:c?8.3:d?7.45:f?3.35:9.6,l?6.4:c?6.5:d?6.55:f?6.5:4.2),Te==="tag-crane"&&(h.position.set(0,7.7,5.72),m.set(0,.4,.32)),n&&(h.position.set(2.1,4.32,9),m.set(0,2.2,0)),Te==="shaved-ice"&&(h.position.set(0,5.6,7.8),m.set(0,.36,-.2)),p&&h.position.set(0,7.7,6.2),Te==="chimney-toss"&&h.position.set(0,7.8,7.8),Te==="snowball-run"&&h.position.set(0,7.45,6.6),(ni||Te==="pup-fringe"||Te==="ketchup-heart")&&h.position.set(0,0,11),Te==="cat-nest"&&h.position.set(0,9.6,3.2),Te==="penguin-curling"&&h.position.set(0,8.6,6.35),Te==="daruma-strike"&&h.position.set(0,1.68,14),Te==="bauble-balance"&&h.position.set(0,2.5,10),_&&(h.position.set(0,7.4,-8.1),m.set(0,.65,0)),h.lookAt(m),h.updateMatrixWorld();const S=new _f,T=new ce,x=new P,A=new Tn(n?new P(0,0,1):new P(0,1,0),0);let b=[1,1];const C=or?6.7:Te==="maki-faces"?6.46:Te==="moon-snap"?6.8:M?rv:Te==="tag-crane"?7.35:Do?6:l?7.65:d?7.35:f?6.7:8.35;let v=C;function w(ee,E,g=or||Te==="maki-faces"?5:M?iv:n?3.85:l?4.24:f?4.55:4.7){const U=ee/E,O=Math.max(v,g/U);if(h instanceof Ot)h.aspect=U,h.fov=yr.radToDeg(2*Math.atan(O/(2*h.position.distanceTo(m))));else{const H=O*U;h.left=-H/2,h.right=H/2,h.top=O/2,h.bottom=-O/2}h.updateProjectionMatrix()}function R(ee,E,g){w(ee,E,g),i.setSize(ee,E,!1)}function D(){const ee=wt.clientWidth,E=wt.clientHeight;!ee||!E||ee===b[0]&&E===b[1]||(b=[ee,E],R(ee,E),i.render(e,h))}new ResizeObserver(D).observe(wt),D();const N=(await sv[Te]())(e,oa);ni&&await e.userData.ready;const I=Ct("#retry");"collection"in N&&(sa.before(I),I.classList.add("primary"),sa.classList.remove("primary"));const z=N.turn?document.createElement("button"):void 0;if(z){z.id="turn",z.type="button",z.className="primary",z.textContent=n?Iu[yt].turn:Du[yt].turn;const ee=document.createElement("span");ee.className="turn-arrow",ee.setAttribute("aria-hidden","true"),n||z.prepend(ee);const E=matchMedia("(prefers-reduced-motion: reduce)");z.onclick=()=>{oe()&&(er(),oa("touch"),N.turn?.(),E.matches||ee.animate([{transform:"rotate(-90deg)"},{transform:"rotate(0)"}],{duration:190,easing:"ease-out"}))},Ft.classList.remove("primary"),Ft.before(z)}const q=N.timed,Y=!q&&(!!N.finish||!N.singleAttemptFinished);Ft.textContent=N.finishLabel?.(yt)??wn.finish;const ie=q?new Intl.NumberFormat(yt,{style:"unit",unit:"second",unitDisplay:yt==="ja"?"short":"narrow"}):void 0;let W=!1,J,ne=-1,we,he,Ze=!1,He={x:0,z:0},je=performance.now(),K=0,$=0;function fe(){wt.tabIndex=W?-1:0,Ct(".play").hidden=W,Ct(".result").hidden=!W,Pt.dataset.phase=W?"result":"play",Ft.hidden=!Y,Qr.hidden=!q||W,ke(performance.now()),Me()}function ke(ee){if(!q||!ie)return;const E=J===void 0?q.seconds:Math.max(0,Math.ceil((J-ee)/1e3));E!==ne&&(ne=E,Qr.textContent=ie.format(E),Qr.dateTime="PT"+E+"S",Qr.toggleAttribute("data-ending",E<=10))}function Me(){const ee=N.hint(yt);if(so.textContent!==ee&&(so.textContent=ee),N.canAdvance){Ft.disabled=!N.canAdvance();const E=N.finishLabel?.(yt)??wn.finish;(Te==="bun-buddies"||Te==="foam-sip")&&(Ft.hidden=!E),Ft.textContent!==E&&(Ft.textContent=E)}}let Oe=!1,it=!1;N.installReward?.(Ct(".panel"),yt,ee=>{Oe!==ee&&(Oe=ee,je=performance.now(),ee?(Pe(),it=qn?.state==="running",it&&qn?.suspend().catch(()=>{})):it&&!Wn&&qn?.resume().catch(()=>{}))}),N.reset(0),fe();function te(){S.setFromCamera(T,h),N.projectSurface?N.projectSurface(S.ray,x):S.ray.intersectPlane(A,x)}function ae(ee){const E=wt.getBoundingClientRect();if(f){const g=(ee.clientX-E.left-E.width/2)/Math.min(E.width,E.height*.9)*4.3,U=((ee.clientY-E.top)/E.height-.5)*10.5;return{x:g,z:U}}if(T.set((ee.clientX-E.left)/E.width*2-1,1-(ee.clientY-E.top)/E.height*2),te(),n)return{x:x.x,z:-x.y};if((Lo||_)&&ee.pointerType==="touch"){const g=x.x,U=x.z;return T.y+=2*tv(E.width,E.height)/E.height,te(),{x:x.x,z:x.z,fingerX:g,fingerZ:U}}if(Te==="festival-scoop"&&ee.pointerType==="touch"){const g=x.z,U=Math.min(56,E.height*.14);return T.y+=2*U/E.height,S.setFromCamera(T,h),S.ray.intersectPlane(A,x),{x:x.x,z:x.z,fingerZ:g}}return{x:x.x,z:x.z}}function se(ee,E){const g=performance.now();if(ee!=="cancel"&&J!==void 0&&g>=J){N.input("cancel",He);return}He=E,N.input(ee,E),q&&J===void 0&&q.started()&&(J=g+q.seconds*1e3),Me()}function oe(){return!Oe&&!W&&(!!N.canAdvance||!Ft.disabled)&&(J===void 0||performance.now()<J)}wt.onpointerdown=ee=>{!oe()||he!==void 0||Ze||ee.button!==0||(ee.preventDefault(),er(),he=ee.pointerId,wt.setPointerCapture(he),Pt.setAttribute("data-grab",""),se("down",ae(ee)))},wt.onpointermove=ee=>{ee.pointerId===he&&se("move",ae(ee))};function ue(){const ee=he;he=void 0,Ze=!1,Pt.removeAttribute("data-grab"),ee!==void 0&&wt.hasPointerCapture(ee)&&wt.releasePointerCapture(ee)}function Pe(){he===void 0&&!Ze||(ue(),se("cancel",He))}wt.onpointerup=ee=>{ee.pointerId===he&&(he=void 0,Pt.removeAttribute("data-grab"),se("up",ae(ee)))},wt.onpointercancel=ee=>{ee.pointerId===he&&Pe()},wt.onlostpointercapture=ee=>{ee.pointerId===he&&Pe()},wt.onkeydown=ee=>{if(!oe()||he!==void 0)return;const E=ee.shiftKey?.26:.098,g={ArrowLeft:[-E,0],ArrowRight:[E,0],ArrowUp:[0,-E],ArrowDown:[0,E]}[ee.key];g?(ee.preventDefault(),He={x:yr.clamp(He.x+g[0],-2.6,2.6),z:yr.clamp(He.z+g[1],-3.6,3.6)},Ze&&se("move",He)):(ee.key===" "||ee.key==="Enter")&&!ee.repeat?(ee.preventDefault(),er(),Ze=!Ze,se(Ze?"down":"up",He)):ee.key==="Escape"&&Pe()},window.addEventListener("blur",Pe),document.addEventListener("visibilitychange",()=>{je=performance.now(),document.hidden&&Pe()});function Ue(ee,E,g){const U=document.createElement("canvas");U.width=872,U.height=1104;const O=U.getContext("2d");if(!O)return;const H=ni?getComputedStyle(Pt):null;O.fillStyle=H?H.getPropertyValue("--chrome").trim():n?"#f4f0e7":"#faedd0",O.fillRect(0,0,872,1104);const le=i.getPixelRatio(),de=v,Z=m.clone();try{Te==="penguin-curling"&&(v=5.58,m.set(0,0,-1.04),h.position.z-=1.04,h.lookAt(m),h.updateMatrixWorld()),(Te==="pup-fringe"||Te==="ketchup-heart")&&(v=5.1),ni&&(v=Te==="pizza-alibi"?5.1:Te==="fish-fib"?6:6.6),Te==="panda-commute"&&(v=5.39),Te==="bun-buddies"&&(v=6.4),Te==="floss-bag"&&(v=5.6),Te==="cat-nest"&&(v=6.79,m.set(0,0,-.18),h.lookAt(m),h.updateMatrixWorld()),f&&(v=5.45,m.set(0,1.23,.35),h.lookAt(m),h.updateMatrixWorld()),(u||p)&&(v=4.15,m.set(0,u?.28:.21,u?.34:-.24),h.lookAt(m),h.updateMatrixWorld()),i.setPixelRatio(1),R(800,862,f?3.05:u||p?4.2:void 0);const Q=M&&e.getObjectByName("Folded ivory dart");i.render(e,Q?av(Q):h),O.drawImage(i.domElement,36,35,800,862),N.captureOriginal?.(()=>(i.render(e,h),i.domElement))}finally{(ni||f||u||p||Te==="pup-fringe"||Te==="ketchup-heart"||Te==="cat-nest"||Te==="penguin-curling")&&(Te==="penguin-curling"&&(h.position.z=6.35),v=de,m.copy(Z),h.lookAt(m),h.updateMatrixWorld()),i.setPixelRatio(le),R(...b),i.render(e,h)}return O.fillStyle=H?H.getPropertyValue("--ink").trim():n?"#28231e":"#243d31",O.textAlign="center",O.textBaseline="middle",O.font="700 39px system-ui,sans-serif",O.fillText(Xn.title,436,g?924:934,764),g&&(O.font="600 34px system-ui,sans-serif",O.fillText(g,436,966,764)),H&&(O.fillStyle=H.getPropertyValue("--button").trim()),O.font="700 67px Georgia,serif",O.fillText(ee,436,g?1017:999,764),O.font="650 43px system-ui,sans-serif",O.fillText(E,436,g?1070:1059,764),U}function ze(){we&&URL.revokeObjectURL(we),we=void 0,jr.onload=null,jr.removeAttribute("src"),Ct(".photo").hidden=!0,Pt.removeAttribute("data-photo")}Ft.onclick=()=>{if(!(Oe||W||!Y||Ft.disabled)){if(er(),Pe(),N.finish){if(document.activeElement===Ft&&wt.focus({preventScroll:!0}),N.canAdvance||(Ft.disabled=!0),z&&(z.disabled=!0),N.finish(),Te==="snowball-run"){Ve();return}Me();return}Ve()}};function Ve(){W=!0,ue();const ee=++$,E=N.detail?.(yt)??"";let g,U;if("collection"in N){const O=N.collection.result(yt);g=O.title,U=O.progress,I.textContent=O.continueLabel??wn.again,ti.setResult(Xn.title,g,U,"")}else{const O=Math.round(yr.clamp(N.score(),0,100));g=O+" / 100",U=N.resultRank?.(yt)??Xn.rank(O),ti.setResult(Xn.title,U,g,E)}Ct("#score").textContent=g,Ct("#rank").textContent=U,Ct("#detail").textContent=N.localDetail?.(yt)??E,Ct("#detail").hidden=!E,fe(),(document.activeElement===wt||document.activeElement===Ft)&&("collection"in N?I:sa).focus({preventScroll:!0}),oa("success");try{const O=Ue(g,U,E);if(!O){ti.setImage();return}O.toBlob(H=>{if(ee!==$)return;if(!H){ti.setImage();return}const le=URL.createObjectURL(H);we=le,ti.setImage(H,le),jr.onload=()=>{ee===$&&(Pt.setAttribute("data-photo",""),Ct(".photo").hidden=!1)},jr.src=le},"image/png")}catch{ti.setImage()}}function L(ee){!W||Oe||(W=!1,Ft.disabled=!1,z&&(z.disabled=!1),$++,ti.reset(),ze(),J=void 0,ne=-1,v=C,w(...b),ee&&N.rework?N.rework.resume():"collection"in N&&N.collection.result(yt).continueLabel?N.collection.resume():N.reset(0),fe(),wt.focus({preventScroll:!0}))}if(I.onclick=()=>L(!1),N.rework){const ee=document.createElement("button");ee.type="button",ee.className="repack",ee.textContent=N.rework.label(yt),ee.onclick=()=>L(!0),I.closest(".actions").before(ee)}function rt(ee){const E=Math.max(0,Math.min(ga?.18:.045,(ee-je)/1e3));if(je=ee,!document.hidden&&!W&&!Oe){const g=J===void 0?-1:ee-J,U=q&&g>=0;if(U&&Pe(),ga){const O=Math.max(1,Math.ceil(E/.025));for(let H=0;H<O;H++)N.tick(E/O,or&&H+1<O)}else N.tick(E);if(N.cameraSpan&&he===void 0&&!Ze){const O=Math.max(C,N.cameraSpan());Math.abs(O-v)>.015&&(v+=(O-v)*Math.min(1,E*5),w(...b))}ke(ee),N.singleAttemptFinished?.()||U&&(q.settled()||g>=1100)?Ve():ee-K>=25&&(K=ee,Me(),i.render(e,h))}requestAnimationFrame(rt)}i.render(e,h),requestAnimationFrame(rt)}export{on as $,Du as A,zi as B,qe as C,dv as D,hu as E,Ye as F,Ar as G,_f as H,fu as I,D0 as J,Av as K,pu as L,mv as M,I0 as N,bt as O,Ma as P,au as Q,xs as R,Kt as S,gv as T,ct as U,P as V,Bi as W,Qc as X,Tv as Y,N0 as Z,Zc as _,eo as a,kt as a0,ai as a1,_u as a2,U0 as a3,F0 as a4,tu as a5,O0 as a6,wv as a7,k0 as a8,_h as a9,fc as aA,pc as aB,mt as aC,mc as aD,xc as aE,Cv as aF,Sc as aG,Mc as aH,yc as aI,bc as aJ,Iu as aa,vh as ab,z0 as ac,Nu as ad,Rv as ae,df as af,Bl as ag,Tn as ah,Nn as ai,vc as aj,vv as ak,mu as al,yv as am,bv as an,Mv as ao,Sv as ap,xv as aq,pv as ar,hi as as,po as at,_v as au,_l as av,ii as aw,Hn as ax,Jo as ay,Ev as az,Eo as b,xu as c,vu as d,Rt as e,ph as f,_t as g,ou as h,yr as i,jc as j,Kc as k,ce as l,Cn as m,Mh as n,Su as o,gu as p,xn as q,gn as r,hv as s,gh as t,Rl as u,eu as v,Vt as w,fv as x,Wc as y,ff as z};
