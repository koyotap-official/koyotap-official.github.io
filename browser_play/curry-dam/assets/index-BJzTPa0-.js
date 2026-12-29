const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cheese-Bw9HHWz9.js","./counter-CZav5_Qd.js","./watermelon-mnVPY24r.js","./fridge-Dfgq3bPF.js","./RoundedBoxGeometry-GKIO-Icj.js","./griddle-BN9KLH9f.js","./cloth-TlytQX55.js","./cloth-surface-CdYh-Aso.js","./crane-DbGvPMqq.js","./BufferGeometryUtils-Ba9wedB2.js","./rapier.es-ByaTtX8I.js","./apple-ribbon-BuP6Q8xA.js","./festival-scoop-CyltjX2T.js","./domino-path-CgSPydXr.js","./domino-terraces-DfsLiagr.js","./tako-turn-B8bVyIHh.js","./cookie-cut-CZoWQ4s0.js","./popcorn-catch-YtySA6z2.js","./paper-glider-CRrdtFGF.js","./eraser-sumo-CLJlUso3.js","./sparkler-drop-C246IXAp.js","./snowball-run-CnwWriRz.js","./cake-thirds-Bd_ZYfP9.js","./chimney-toss-DhyJguHq.js","./pup-fringe-jDXlljRG.js","./maki-faces-Dmo1HPSR.js","./maki-material-D5QeAnSv.js","./panda-commute-BUpyoi9s.js","./handmade-reward-DGHCeHXE.js","./niko-reward-offer-B1JFU-Ni.js","./handmade-reward-O4usNAc6.css","./floss-bag-Dz5J025g.js","./curry-dam-CIxpPIEB.js","./curry-dam-CUWmYd7c.css","./neko-print-D5NBxs-O.js","./neko-print-DNfX7pRQ.css","./foam-sip-ChtE5YH-.js","./bun-buddies-DoO1nq_a.js","./pizza-alibi-CBqLYe0c.js","./pizza-alibi-4glnqS4t.css","./fish-fib-Cz-hjSBR.js","./fish-fib-Bb0b5Vmy.css","./moon-snap-jhHIMlGG.js","./moon-snap-CtlGUczn.css","./cat-nest-CsXN5KAh.js","./penguin-curling-CgmkRzE6.js","./daruma-strike-DswJDiZu.js","./bauble-balance-Dc9lyukF.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();const ld="modulepreload",cd=function(i,e){return new URL(i,e).href},sl={},He=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const s=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");r=c(t.map(d=>{if(d=cd(d,n),d in sl)return;sl[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(!!n)for(let M=s.length-1;M>=0;M--){const m=s[M];if(m.href===d&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const _=document.createElement("link");if(_.rel=f?"stylesheet":ld,f||(_.as="script"),_.crossOrigin="",_.href=d,l&&_.setAttribute("nonce",l),document.head.appendChild(_),f)return new Promise((M,m)=>{_.addEventListener("load",M),_.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${d}`)))})}))}function a(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return r.then(s=>{for(const o of s||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})},ol=new WeakMap;function ud(i,e,t,n){if(n==="success"&&(t===7||t===3)||t<0||t>6)return!1;let r=ol.get(i);if(!r){r=i.createBuffer(1,i.sampleRate,i.sampleRate);let o=7211;const l=r.getChannelData(0);for(let c=0;c<l.length;c++)o=Math.imul(o,1664525)+1013904223>>>0,l[c]=o/2147483648-1;ol.set(i,r)}const a=(o,l,c,d,f=.001)=>{const u=i.createBufferSource(),p=i.createBiquadFilter(),_=i.createGain();u.buffer=r,p.type="bandpass",p.frequency.value=d,p.Q.value=.77,_.gain.setValueAtTime(1e-4,o),_.gain.exponentialRampToValueAtTime(c,o+f),_.gain.exponentialRampToValueAtTime(1e-4,o+l),u.connect(p).connect(_).connect(i.destination),u.start(o,o*.173%.25,l)},s=(o,l,c,d,f)=>{const u=i.createOscillator(),p=i.createGain();u.frequency.setValueAtTime(l,o),u.frequency.exponentialRampToValueAtTime(c,o+d),p.gain.setValueAtTime(1e-5,o),p.gain.exponentialRampToValueAtTime(f,o+.002),p.gain.exponentialRampToValueAtTime(1e-5,o+d),u.connect(p).connect(i.destination),u.start(o),u.stop(o+d)};if(t===0&&n==="crackle")a(e,.058,.24,4200),a(e+.023,.078,.33,1100),s(e+.022,337,140,.094,.16),s(e+.028,620,507,.059,.068);else if(t===1&&n==="crackle"){a(e,.52,.1,5100,.027),a(e+.05,.24,.086,1850,.011);for(let o=0;o<6;o++)a(e+o*.049,.019,.075,3250+1500*Math.sin(o+e*100))}else t>=2&&t<=5&&(t!==4||n==="crackle")?(a(e,.36,.075,t===2?2020:660,.025),s(e,t===2?405:182,t===2?730:303,.091,.046),s(e+.104,259,547,.087,.037)):(s(e,278,149,.086,.098),a(e,.059,.14,1320));return!0}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mo="186",dd=0,ll=1,hd=2,ur=1,zc=2,sr=3,hi=0,Ht=1,In=2,Fn=0,dr=1,cl=2,ul=3,dl=4,fd=5,Fi=100,pd=101,md=102,gd=103,_d=104,vd=200,xd=201,Sd=202,Md=203,Gc=204,Vc=205,yd=206,bd=207,Ed=208,Ad=209,Td=210,wd=211,Cd=212,Rd=213,Pd=214,As=0,Ts=1,ws=2,vr=3,Cs=4,Rs=5,Ps=6,Ls=7,yo=0,Ld=1,Dd=2,bn=0,Hc=1,Wc=2,Xc=3,bo=4,qc=5,Yc=6,Kc=7,Zc=300,fi=301,Vi=302,Ba=303,za=304,Ra=306,Ds=1e3,Nn=1001,Is=1002,Lt=1003,Id=1004,Lr=1005,Bt=1006,Ga=1007,ui=1008,Yt=1009,$c=1010,Jc=1011,xr=1012,Eo=1013,gn=1014,Kt=1015,En=1016,Ao=1017,To=1018,Sr=1020,Qc=35902,jc=35899,eu=1021,tu=1022,Zt=1023,kn=1026,di=1027,wo=1028,Pa=1029,pi=1030,Co=1031,Ro=1033,ha=33776,fa=33777,pa=33778,ma=33779,Ns=35840,Us=35841,Fs=35842,Os=35843,ks=36196,Bs=37492,zs=37496,Gs=37488,Vs=37489,va=37490,Hs=37491,Ws=37808,Xs=37809,qs=37810,Ys=37811,Ks=37812,Zs=37813,$s=37814,Js=37815,Qs=37816,js=37817,eo=37818,to=37819,no=37820,io=37821,ro=36492,ao=36494,so=36495,oo=36283,lo=36284,xa=36285,co=36286,Nd=3200,Sa=0,Ud=1,Kn="",Qt="srgb",Ma="srgb-linear",ya="linear",ct="srgb",Va=7680,Fd=519,Od=512,kd=513,Bd=514,Po=515,zd=516,Gd=517,Lo=518,Vd=519,Hd=35044,Ov=35048,hl="300 es",hn=2e3,Mr=2001;function Wd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){const i=yr("canvas");return i.style.display="block",i}const fl={};function pl(...i){const e="THREE."+i.shift();console.log(e,...i)}function nu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=nu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=nu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zi(...i){const e=i.join(" ");e in fl||(fl[e]=!0,ze(...i))}function qd(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Yd={[As]:Ts,[ws]:Ps,[Cs]:Ls,[vr]:Rs,[Ts]:As,[Ps]:ws,[Ls]:Cs,[Rs]:vr};class gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ml=1234567;const hr=Math.PI/180,br=180/Math.PI;function _i(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Do(i,e){return(i%e+e)%e}function Kd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Zd(i,e,t){return i!==e?(t-i)/(e-i):0}function fr(i,e,t){return(1-t)*i+t*e}function $d(i,e,t,n){return fr(i,e,1-Math.exp(-t*n))}function Jd(i,e=1){return e-Math.abs(Do(i,e*2)-e)}function Qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function eh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function th(i,e){return i+Math.random()*(e-i)}function nh(i){return i*(.5-Math.random())}function ih(i){i!==void 0&&(ml=i);let e=ml+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rh(i){return i*hr}function ah(i){return i*br}function sh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function oh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ch(i,e,t,n,r){const a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),d=s((e+n)/2),f=a((e-n)/2),u=s((e-n)/2),p=a((n-e)/2),_=s((n-e)/2);switch(r){case"XYX":i.set(o*d,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*_,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*_,o*c);break;case"ZYZ":i.set(l*_,l*p,o*d,o*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Oi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Dr={DEG2RAD:hr,RAD2DEG:br,generateUUID:_i,clamp:Qe,euclideanModulo:Do,mapLinear:Kd,inverseLerp:Zd,lerp:fr,damp:$d,pingpong:Jd,smoothstep:Qd,smootherstep:jd,randInt:eh,randFloat:th,randFloatSpread:nh,seededRandom:ih,degToRad:rh,radToDeg:ah,isPowerOfTwo:sh,ceilPowerOfTwo:oh,floorPowerOfTwo:lh,setQuaternionFromProperEuler:ch,normalize:Gt,denormalize:Oi},Xo=class Xo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xo.prototype.isVector2=!0;let ce=Xo;class qi{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],d=n[r+2],f=n[r+3],u=a[s+0],p=a[s+1],_=a[s+2],M=a[s+3];if(f!==M||l!==u||c!==p||d!==_){let m=l*u+c*p+d*_+f*M;m<0&&(u=-u,p=-p,_=-_,M=-M,m=-m);let h=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);h=Math.sin(h*S)/A,o=Math.sin(o*S)/A,l=l*h+u*o,c=c*h+p*o,d=d*h+_*o,f=f*h+M*o}else{l=l*h+u*o,c=c*h+p*o,d=d*h+_*o,f=f*h+M*o;const S=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=S,c*=S,d*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,a,s){const o=n[r],l=n[r+1],c=n[r+2],d=n[r+3],f=a[s],u=a[s+1],p=a[s+2],_=a[s+3];return e[t]=o*_+d*f+l*p-c*u,e[t+1]=l*_+d*u+c*f-o*p,e[t+2]=c*_+d*p+o*u-l*f,e[t+3]=d*_-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(r/2),f=o(a/2),u=l(n/2),p=l(r/2),_=l(a/2);switch(s){case"XYZ":this._x=u*d*f+c*p*_,this._y=c*p*f-u*d*_,this._z=c*d*_+u*p*f,this._w=c*d*f-u*p*_;break;case"YXZ":this._x=u*d*f+c*p*_,this._y=c*p*f-u*d*_,this._z=c*d*_-u*p*f,this._w=c*d*f+u*p*_;break;case"ZXY":this._x=u*d*f-c*p*_,this._y=c*p*f+u*d*_,this._z=c*d*_+u*p*f,this._w=c*d*f-u*p*_;break;case"ZYX":this._x=u*d*f-c*p*_,this._y=c*p*f+u*d*_,this._z=c*d*_-u*p*f,this._w=c*d*f+u*p*_;break;case"YZX":this._x=u*d*f+c*p*_,this._y=c*p*f+u*d*_,this._z=c*d*_-u*p*f,this._w=c*d*f-u*p*_;break;case"XZY":this._x=u*d*f-c*p*_,this._y=c*p*f-u*d*_,this._z=c*d*_+u*p*f,this._w=c*d*f+u*p*_;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=n+o+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(d-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+s*o+r*c-a*l,this._y=r*d+s*l+a*o-n*c,this._z=a*d+s*c+n*l-r*o,this._w=s*d-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qo=class qo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),d=2*(o*t-a*r),f=2*(a*n-s*t);return this.x=t+l*c+s*f-o*d,this.y=n+l*d+o*c-a*f,this.z=r+l*f+a*d-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ha.copy(this).projectOnVector(e),this.sub(Ha)}reflect(e){return this.sub(Ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qo.prototype.isVector3=!0;let L=qo;const Ha=new L,gl=new qi,Yo=class Yo{constructor(e,t,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=n,d[7]=s,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],d=n[4],f=n[7],u=n[2],p=n[5],_=n[8],M=r[0],m=r[3],h=r[6],S=r[1],A=r[4],x=r[7],E=r[2],b=r[5],C=r[8];return a[0]=s*M+o*S+l*E,a[3]=s*m+o*A+l*b,a[6]=s*h+o*x+l*C,a[1]=c*M+d*S+f*E,a[4]=c*m+d*A+f*b,a[7]=c*h+d*x+f*C,a[2]=u*M+p*S+_*E,a[5]=u*m+p*A+_*b,a[8]=u*h+p*x+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*s*d-t*o*c-n*a*d+n*o*l+r*a*c-r*s*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*s-o*c,u=o*l-d*a,p=c*a-s*l,_=t*f+n*u+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=f*M,e[1]=(r*c-d*n)*M,e[2]=(o*n-r*s)*M,e[3]=u*M,e[4]=(d*t-r*l)*M,e[5]=(r*a-o*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(s*t-n*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wa.makeScale(e,t)),this}rotate(e){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wa.makeRotation(-e)),this}translate(e,t){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yo.prototype.isMatrix3=!0;let We=Yo;const Wa=new We,_l=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uh(){const i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ct&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ct&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kn?ya:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return zi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return zi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:_l,fromXYZ:vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:_l,fromXYZ:vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}const tt=uh();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Si;class dh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Si===void 0&&(Si=yr("canvas")),Si.width=e.width,Si.height=e.height;const r=Si.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Si}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=yr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=On(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hh=0;class Io{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Xa(r[s].image)):a.push(Xa(r[s]))}else a=Xa(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}let fh=0;const qa=new L;class Dt extends gi{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=Nn,r=Nn,a=Bt,s=ui,o=Zt,l=Yt,c=Dt.DEFAULT_ANISOTROPY,d=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=_i(),this.name="",this.source=new Io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(qa).x}get height(){return this.source.getSize(qa).y}get depth(){return this.source.getSize(qa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Is:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Is:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Zc;Dt.DEFAULT_ANISOTROPY=1;const Ko=class Ko{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],p=l[5],_=l[9],M=l[2],m=l[6],h=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,x=(p+1)/2,E=(h+1)/2,b=(d+u)/4,C=(f+M)/4,v=(_+m)/4;return A>x&&A>E?A<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(A),r=b/n,a=C/n):x>E?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=b/r,a=v/r):E<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(E),n=C/a,r=v/a),this.set(n,r,a,t),this}let S=Math.sqrt((m-_)*(m-_)+(f-M)*(f-M)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(f-M)/S,this.z=(u-d)/S,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ko.prototype.isVector4=!0;let _t=Ko;class ph extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},a=new Dt(r),s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Io(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends ph{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class iu extends Dt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mh extends Dt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ca=class Ca{constructor(e,t,n,r,a,s,o,l,c,d,f,u,p,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,d,f,u,p,_,M,m)}set(e,t,n,r,a,s,o,l,c,d,f,u,p,_,M,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=a,h[5]=s,h[9]=o,h[13]=l,h[2]=c,h[6]=d,h[10]=f,h[14]=u,h[3]=p,h[7]=_,h[11]=M,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Mi.setFromMatrixColumn(e,0).length(),a=1/Mi.setFromMatrixColumn(e,1).length(),s=1/Mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const u=s*d,p=s*f,_=o*d,M=o*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=p+_*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=_+p*c,t[10]=s*l}else if(e.order==="YXZ"){const u=l*d,p=l*f,_=c*d,M=c*f;t[0]=u+M*o,t[4]=_*o-p,t[8]=s*c,t[1]=s*f,t[5]=s*d,t[9]=-o,t[2]=p*o-_,t[6]=M+u*o,t[10]=s*l}else if(e.order==="ZXY"){const u=l*d,p=l*f,_=c*d,M=c*f;t[0]=u-M*o,t[4]=-s*f,t[8]=_+p*o,t[1]=p+_*o,t[5]=s*d,t[9]=M-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const u=s*d,p=s*f,_=o*d,M=o*f;t[0]=l*d,t[4]=_*c-p,t[8]=u*c+M,t[1]=l*f,t[5]=M*c+u,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const u=s*l,p=s*c,_=o*l,M=o*c;t[0]=l*d,t[4]=M-u*f,t[8]=_*f+p,t[1]=f,t[5]=s*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*f+_,t[10]=u-M*f}else if(e.order==="XZY"){const u=s*l,p=s*c,_=o*l,M=o*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+M,t[5]=s*d,t[9]=p*f-_,t[2]=_*f-p,t[6]=o*d,t[10]=M*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gh,e,_h)}lookAt(e,t,n){const r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Hn.crossVectors(n,Xt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Hn.crossVectors(n,Xt)),Hn.normalize(),Ir.crossVectors(Xt,Hn),r[0]=Hn.x,r[4]=Ir.x,r[8]=Xt.x,r[1]=Hn.y,r[5]=Ir.y,r[9]=Xt.y,r[2]=Hn.z,r[6]=Ir.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],d=n[1],f=n[5],u=n[9],p=n[13],_=n[2],M=n[6],m=n[10],h=n[14],S=n[3],A=n[7],x=n[11],E=n[15],b=r[0],C=r[4],v=r[8],T=r[12],R=r[1],N=r[5],B=r[9],U=r[13],I=r[2],z=r[6],q=r[10],K=r[14],re=r[3],W=r[7],$=r[11],te=r[15];return a[0]=s*b+o*R+l*I+c*re,a[4]=s*C+o*N+l*z+c*W,a[8]=s*v+o*B+l*q+c*$,a[12]=s*T+o*U+l*K+c*te,a[1]=d*b+f*R+u*I+p*re,a[5]=d*C+f*N+u*z+p*W,a[9]=d*v+f*B+u*q+p*$,a[13]=d*T+f*U+u*K+p*te,a[2]=_*b+M*R+m*I+h*re,a[6]=_*C+M*N+m*z+h*W,a[10]=_*v+M*B+m*q+h*$,a[14]=_*T+M*U+m*K+h*te,a[3]=S*b+A*R+x*I+E*re,a[7]=S*C+A*N+x*z+E*W,a[11]=S*v+A*B+x*q+E*$,a[15]=S*T+A*U+x*K+E*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],p=e[14],_=e[3],M=e[7],m=e[11],h=e[15],S=l*p-c*u,A=o*p-c*f,x=o*u-l*f,E=s*p-c*d,b=s*u-l*d,C=s*f-o*d;return t*(M*S-m*A+h*x)-n*(_*S-m*E+h*b)+r*(_*A-M*E+h*C)-a*(_*x-M*b+m*C)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(s*d-o*c)-n*(a*d-o*l)+r*(a*c-s*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],p=e[11],_=e[12],M=e[13],m=e[14],h=e[15],S=t*o-n*s,A=t*l-r*s,x=t*c-a*s,E=n*l-r*o,b=n*c-a*o,C=r*c-a*l,v=d*M-f*_,T=d*m-u*_,R=d*h-p*_,N=f*m-u*M,B=f*h-p*M,U=u*h-p*m,I=S*U-A*B+x*N+E*R-b*T+C*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/I;return e[0]=(o*U-l*B+c*N)*z,e[1]=(r*B-n*U-a*N)*z,e[2]=(M*C-m*b+h*E)*z,e[3]=(u*b-f*C-p*E)*z,e[4]=(l*R-s*U-c*T)*z,e[5]=(t*U-r*R+a*T)*z,e[6]=(m*x-_*C-h*A)*z,e[7]=(d*C-u*x+p*A)*z,e[8]=(s*B-o*R+c*v)*z,e[9]=(n*R-t*B-a*v)*z,e[10]=(_*b-M*x+h*S)*z,e[11]=(f*x-d*b-p*S)*z,e[12]=(o*T-s*N-l*v)*z,e[13]=(t*N-n*T+r*v)*z,e[14]=(M*A-_*E-m*S)*z,e[15]=(d*E-f*A+u*S)*z,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,d=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+n,d*l-r*s,0,c*l-r*o,d*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,d=s+s,f=o+o,u=a*c,p=a*d,_=a*f,M=s*d,m=s*f,h=o*f,S=l*c,A=l*d,x=l*f,E=n.x,b=n.y,C=n.z;return r[0]=(1-(M+h))*E,r[1]=(p+x)*E,r[2]=(_-A)*E,r[3]=0,r[4]=(p-x)*b,r[5]=(1-(u+h))*b,r[6]=(m+S)*b,r[7]=0,r[8]=(_+A)*C,r[9]=(m-S)*C,r[10]=(1-(u+M))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=Mi.set(r[0],r[1],r[2]).length();const o=Mi.set(r[4],r[5],r[6]).length(),l=Mi.set(r[8],r[9],r[10]).length();a<0&&(s=-s),tn.copy(this);const c=1/s,d=1/o,f=1/l;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=d,tn.elements[5]*=d,tn.elements[6]*=d,tn.elements[8]*=f,tn.elements[9]*=f,tn.elements[10]*=f,t.setFromRotationMatrix(tn),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=hn,l=!1){const c=this.elements,d=2*a/(t-e),f=2*a/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r);let _,M;if(l)_=a/(s-a),M=s*a/(s-a);else if(o===hn)_=-(s+a)/(s-a),M=-2*s*a/(s-a);else if(o===Mr)_=-s/(s-a),M=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=hn,l=!1){const c=this.elements,d=2/(t-e),f=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r);let _,M;if(l)_=1/(s-a),M=s/(s-a);else if(o===hn)_=-2/(s-a),M=-(s+a)/(s-a);else if(o===Mr)_=-1/(s-a),M=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ca.prototype.isMatrix4=!0;let st=Ca;const Mi=new L,tn=new st,gh=new L(0,0,0),_h=new L(1,1,1),Hn=new L,Ir=new L,Xt=new L,xl=new st,Sl=new qi;class Bn{constructor(e=0,t=0,n=0,r=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],d=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class No{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vh=0;const Ml=new L,yi=new qi,wn=new st,Nr=new L,Zi=new L,xh=new L,Sh=new qi,yl=new L(1,0,0),bl=new L(0,1,0),El=new L(0,0,1),Al={type:"added"},Mh={type:"removed"},bi={type:"childadded",child:null},Ya={type:"childremoved",child:null};class At extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new L,t=new Bn,n=new qi,r=new L(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new We}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(yl,e)}rotateY(e){return this.rotateOnAxis(bl,e)}rotateZ(e){return this.rotateOnAxis(El,e)}translateOnAxis(e,t){return Ml.copy(e).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yl,e)}translateY(e){return this.translateOnAxis(bl,e)}translateZ(e){return this.translateOnAxis(El,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nr.copy(e):Nr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Zi,Nr,this.up):wn.lookAt(Nr,Zi,this.up),this.quaternion.setFromRotationMatrix(wn),r&&(wn.extractRotation(r.matrixWorld),yi.setFromRotationMatrix(wn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Al),bi.child=e,this.dispatchEvent(bi),bi.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mh),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Al),bi.child=e,this.dispatchEvent(bi),bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,e,xh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,Sh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),d=s(e.images),f=s(e.shapes),u=s(e.skeletons),p=s(e.animations),_=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=r,n;function s(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}At.DEFAULT_UP=new L(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ur extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yh={type:"move"};class Ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ur,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ur,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ur,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),h=this._getHandJoint(c,M);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ur;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Za(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=Do(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Za(s,a,e+1/3),this.g=Za(s,a,e),this.b=Za(s,a,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Qt){function n(a){a!==void 0&&parseFloat(a)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){const n=ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return tt.workingToColorSpace(Ut.copy(this),e),Math.round(Qe(Ut.r*255,0,255))*65536+Math.round(Qe(Ut.g*255,0,255))*256+Math.round(Qe(Ut.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ut.copy(this),t);const n=Ut.r,r=Ut.g,a=Ut.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let l,c;const d=(o+s)/2;if(o===s)l=0,c=0;else{const f=s-o;switch(c=d<=.5?f/(s+o):f/(2-s-o),s){case n:l=(r-a)/f+(r<a?6:0);break;case r:l=(a-n)/f+2;break;case a:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Qt){tt.workingToColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,r=Ut.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Fr);const n=fr(Wn.h,Fr.h,t),r=fr(Wn.s,Fr.s,t),a=fr(Wn.l,Fr.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new Xe;Xe.NAMES=ru;class au{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new au(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class su extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const nn=new L,Cn=new L,$a=new L,Rn=new L,Ei=new L,Ai=new L,Tl=new L,Ja=new L,Qa=new L,ja=new L,es=new _t,ts=new _t,ns=new _t;class dn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),nn.subVectors(e,t),r.cross(nn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){nn.subVectors(r,t),Cn.subVectors(n,t),$a.subVectors(e,t);const s=nn.dot(nn),o=nn.dot(Cn),l=nn.dot($a),c=Cn.dot(Cn),d=Cn.dot($a),f=s*c-o*o;if(f===0)return a.set(0,0,0),null;const u=1/f,p=(c*l-o*d)*u,_=(s*d-o*l)*u;return a.set(1-p-_,_,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Rn.x),l.addScaledVector(s,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return es.setScalar(0),ts.setScalar(0),ns.setScalar(0),es.fromBufferAttribute(e,t),ts.fromBufferAttribute(e,n),ns.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(es,a.x),s.addScaledVector(ts,a.y),s.addScaledVector(ns,a.z),s}static isFrontFacing(e,t,n,r){return nn.subVectors(n,t),Cn.subVectors(e,t),nn.cross(Cn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),nn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,o;Ei.subVectors(r,n),Ai.subVectors(a,n),Ja.subVectors(e,n);const l=Ei.dot(Ja),c=Ai.dot(Ja);if(l<=0&&c<=0)return t.copy(n);Qa.subVectors(e,r);const d=Ei.dot(Qa),f=Ai.dot(Qa);if(d>=0&&f<=d)return t.copy(r);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return s=l/(l-d),t.copy(n).addScaledVector(Ei,s);ja.subVectors(e,a);const p=Ei.dot(ja),_=Ai.dot(ja);if(_>=0&&p<=_)return t.copy(a);const M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ai,o);const m=d*_-p*f;if(m<=0&&f-d>=0&&p-_>=0)return Tl.subVectors(a,r),o=(f-d)/(f-d+(p-_)),t.copy(r).addScaledVector(Tl,o);const h=1/(m+M+u);return s=M*h,o=u*h,t.copy(n).addScaledVector(Ei,s).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class pn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,rn):rn.fromBufferAttribute(a,s),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($i),kr.subVectors(this.max,$i),Ti.subVectors(e.a,$i),wi.subVectors(e.b,$i),Ci.subVectors(e.c,$i),Xn.subVectors(wi,Ti),qn.subVectors(Ci,wi),ei.subVectors(Ti,Ci);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ei.z,ei.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ei.z,0,-ei.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ei.y,ei.x,0];return!is(t,Ti,wi,Ci,kr)||(t=[1,0,0,0,1,0,0,0,1],!is(t,Ti,wi,Ci,kr))?!1:(Br.crossVectors(Xn,qn),t=[Br.x,Br.y,Br.z],is(t,Ti,wi,Ci,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Pn=[new L,new L,new L,new L,new L,new L,new L,new L],rn=new L,Or=new pn,Ti=new L,wi=new L,Ci=new L,Xn=new L,qn=new L,ei=new L,$i=new L,kr=new L,Br=new L,ti=new L;function is(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){ti.fromArray(i,a);const o=r.x*Math.abs(ti.x)+r.y*Math.abs(ti.y)+r.z*Math.abs(ti.z),l=e.dot(ti),c=t.dot(ti),d=n.dot(ti);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const bt=new L,zr=new ce;let bh=0;class jt extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hd,this.updateRanges=[],this.gpuType=Kt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),r=Gt(r,this.array),a=Gt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class ou extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class lu extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class qe extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Eh=new pn,Ji=new L,rs=new L;class mn{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Eh.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ji.subVectors(e,this.center);const t=Ji.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ji,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ji.copy(e.center).add(rs)),this.expandByPoint(Ji.copy(e.center).sub(rs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ah=0;const Jt=new st,as=new At,Ri=new L,qt=new pn,Qi=new pn,Pt=new L;class gt extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wd(e)?lu:ou)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new We().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return as.lookAt(e),as.updateMatrix(),this.applyMatrix4(as.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new qe(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];qt.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Qi.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(qt.min,Qi.min),qt.expandByPoint(Pt),Pt.addVectors(qt.max,Qi.max),qt.expandByPoint(Pt)):(qt.expandByPoint(Qi.min),qt.expandByPoint(Qi.max))}qt.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Pt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Pt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Pt.fromBufferAttribute(o,c),l&&(Ri.fromBufferAttribute(e,c),Pt.add(Ri)),r=Math.max(r,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new L,l[v]=new L;const c=new L,d=new L,f=new L,u=new ce,p=new ce,_=new ce,M=new L,m=new L;function h(v,T,R){c.fromBufferAttribute(n,v),d.fromBufferAttribute(n,T),f.fromBufferAttribute(n,R),u.fromBufferAttribute(a,v),p.fromBufferAttribute(a,T),_.fromBufferAttribute(a,R),d.sub(c),f.sub(c),p.sub(u),_.sub(u);const N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(M.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(N),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(N),o[v].add(M),o[T].add(M),o[R].add(M),l[v].add(m),l[T].add(m),l[R].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let v=0,T=S.length;v<T;++v){const R=S[v],N=R.start,B=R.count;for(let U=N,I=N+B;U<I;U+=3)h(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const A=new L,x=new L,E=new L,b=new L;function C(v){E.fromBufferAttribute(r,v),b.copy(E);const T=o[v];A.copy(T),A.sub(E.multiplyScalar(E.dot(T))).normalize(),x.crossVectors(b,T);const N=x.dot(l[v])<0?-1:1;s.setXYZW(v,A.x,A.y,A.z,N)}for(let v=0,T=S.length;v<T;++v){const R=S[v],N=R.start,B=R.count;for(let U=N,I=N+B;U<I;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const r=new L,a=new L,s=new L,o=new L,l=new L,c=new L,d=new L,f=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){const _=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,M),s.fromBufferAttribute(t,m),d.subVectors(s,a),f.subVectors(r,a),d.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),d.subVectors(s,a),f.subVectors(r,a),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,f=o.normalized,u=new c.constructor(l.length*d);let p=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*d;for(let h=0;h<d;h++)u[_++]=c[p++]}return new jt(u,d,f)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,f=c.length;d<f;d++){const u=c[d],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],f=a[c];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,d=s.length;c<d;c++){const f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ss=new L,Th=new L,wh=new We;class Dn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ss.subVectors(n,t).cross(Th.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(ss),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||wh.getNormalMatrix(e),r=this.coplanarPoint(ss).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ch=0;class Qn extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=dr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Vc,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ln=new L,os=new L,Gr=new L,Vr=new L;class La{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){os.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Vr.copy(this.origin).sub(os);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Gr),o=Vr.dot(this.direction),l=-Vr.dot(Gr),c=Vr.lengthSq(),d=Math.abs(1-s*s);let f,u,p,_;if(d>0)if(f=s*l-o,u=s*o-l,_=a*d,f>=0)if(u>=-_)if(u<=_){const M=1/d;f*=M,u*=M,p=f*(f+s*u+2*o)+u*(s*f+u+2*l)+c}else u=a,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-s*a+o)),u=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(f=Math.max(0,-(s*a+o)),u=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+u*(u+2*l)+c);else u=s>0?-a:a,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(os).addScaledVector(Gr,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ln.subVectors(e.center,this.origin);const n=Ln.dot(this.direction),r=Ln.dot(Ln)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,n,r,a){const s=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=e.x-s.x,u=e.y-s.y,p=e.z-s.z,_=t.x-s.x,M=t.y-s.y,m=t.z-s.z,h=n.x-s.x,S=n.y-s.y,A=n.z-s.z,x=Math.abs(l),E=Math.abs(c),b=Math.abs(d);let C,v,T,R,N,B,U,I,z,q,K,re;if(x>=E&&x>=b?(T=l,B=f,z=_,re=h,l>=0?(C=c,v=d,R=u,N=p,U=M,I=m,q=S,K=A):(C=d,v=c,R=p,N=u,U=m,I=M,q=A,K=S)):E>=b?(T=c,B=u,z=M,re=S,c>=0?(C=d,v=l,R=p,N=f,U=m,I=_,q=A,K=h):(C=l,v=d,R=f,N=p,U=_,I=m,q=h,K=A)):(T=d,B=p,z=m,re=A,d>=0?(C=l,v=c,R=f,N=u,U=_,I=M,q=h,K=S):(C=c,v=l,R=u,N=f,U=M,I=_,q=S,K=h)),T===0)return null;const W=C/T,$=v/T,te=1/T,Te=R-W*B,de=N-$*B,Ke=U-W*z,Ge=I-$*z,je=q-W*re,Z=K-$*re,J=je*Ge-Z*Ke,pe=Te*Z-de*je,Oe=Ke*de-Ge*Te;if(r){if(J<0||pe<0||Oe<0)return null}else if((J<0||pe<0||Oe<0)&&(J>0||pe>0||Oe>0))return null;const Me=J+pe+Oe;if(Me===0)return null;const Fe=te*(J*B+pe*z+Oe*re);return(Me>0?Fe<0:Fe>0)?null:this.at(Fe/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cu extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wl=new st,ni=new La,Hr=new mn,Cl=new L,Wr=new L,Xr=new L,qr=new L,ls=new L,Yr=new L,Rl=new L,Kr=new L;class Et extends At{constructor(e=new gt,t=new cu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Yr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],f=a[l];d!==0&&(ls.fromBufferAttribute(f,e),s?Yr.addScaledVector(ls,d):Yr.addScaledVector(ls.sub(t),d))}t.add(Yr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(a),ni.copy(e.ray).recast(e.near),!(Hr.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Hr,Cl)===null||ni.origin.distanceToSquared(Cl)>(e.far-e.near)**2))&&(wl.copy(a).invert(),ni.copy(e.ray).applyMatrix4(wl),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,M=u.length;_<M;_++){const m=u[_],h=s[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,E=A;x<E;x+=3){const b=o.getX(x),C=o.getX(x+1),v=o.getX(x+2);r=Zr(this,h,e,n,c,d,f,b,C,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=_,h=M;m<h;m+=3){const S=o.getX(m),A=o.getX(m+1),x=o.getX(m+2);r=Zr(this,s,e,n,c,d,f,S,A,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,M=u.length;_<M;_++){const m=u[_],h=s[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,E=A;x<E;x+=3){const b=x,C=x+1,v=x+2;r=Zr(this,h,e,n,c,d,f,b,C,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=_,h=M;m<h;m+=3){const S=m,A=m+1,x=m+2;r=Zr(this,s,e,n,c,d,f,S,A,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Rh(i,e,t,n,r,a,s,o){let l;if(e.side===Ht?l=n.intersectTriangle(s,a,r,!0,o):l=n.intersectTriangle(r,a,s,e.side===hi,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Kr);return c<t.near||c>t.far?null:{distance:c,point:Kr.clone(),object:i}}function Zr(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,Wr),i.getVertexPosition(l,Xr),i.getVertexPosition(c,qr);const d=Rh(i,e,t,n,Wr,Xr,qr,Rl);if(d){const f=new L;dn.getBarycoord(Rl,Wr,Xr,qr,f),r&&(d.uv=dn.getInterpolatedAttribute(r,o,l,c,f,new ce)),a&&(d.uv1=dn.getInterpolatedAttribute(a,o,l,c,f,new ce)),s&&(d.normal=dn.getInterpolatedAttribute(s,o,l,c,f,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new L,materialIndex:0};dn.getNormal(Wr,Xr,qr,u.normal),d.face=u,d.barycoord=f}return d}class pr extends Dt{constructor(e=null,t=1,n=1,r,a,s,o,l,c=Lt,d=Lt,f,u){super(null,s,o,l,c,d,r,a,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pl extends jt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Pi=new st,Ll=new st,$r=[],Dl=new pn,Ph=new st,ji=new Et,er=new mn;class Lh extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ph)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pi),Dl.copy(e.boundingBox).applyMatrix4(Pi),this.boundingBox.union(Dl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pi),er.copy(e.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,s=e*a+1;for(let o=0;o<n.length;o++)n[o]=r[s+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(ji.geometry=this.geometry,ji.material=this.material,ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),e.ray.intersectsSphere(er)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Pi),Ll.multiplyMatrices(n,Pi),ji.matrixWorld=Ll,ji.raycast(e,$r);for(let s=0,o=$r.length;s<o;s++){const l=$r[s];l.instanceId=a,l.object=this,t.push(l)}$r.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(r*this.count),r,this.count,wo,Kt));const a=this.morphTexture.source.data.data;let s=0;for(let c=0;c<n.length;c++)s+=n[c];const o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ii=new mn,Dh=new ce(.5,.5),Jr=new L;class Hi{constructor(e=new Dn,t=new Dn,n=new Dn,r=new Dn,a=new Dn,s=new Dn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],d=a[4],f=a[5],u=a[6],p=a[7],_=a[8],M=a[9],m=a[10],h=a[11],S=a[12],A=a[13],x=a[14],E=a[15];if(r[0].setComponents(c-s,p-d,h-_,E-S).normalize(),r[1].setComponents(c+s,p+d,h+_,E+S).normalize(),r[2].setComponents(c+o,p+f,h+M,E+A).normalize(),r[3].setComponents(c-o,p-f,h-M,E-A).normalize(),n)r[4].setComponents(l,u,m,x).normalize(),r[5].setComponents(c-l,p-u,h-m,E-x).normalize();else if(r[4].setComponents(c-l,p-u,h-m,E-x).normalize(),t===hn)r[5].setComponents(c+l,p+u,h+m,E+x).normalize();else if(t===Mr)r[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){ii.center.set(0,0,0);const t=Dh.distanceTo(e.center);return ii.radius=.7071067811865476+t,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Jr.x=r.normal.x>0?e.max.x:e.min.x,Jr.y=r.normal.y>0?e.max.y:e.min.y,Jr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Il=new st;class Uo{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const a=t[r];Il.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Hi),n[r].setFromProjectionMatrix(Il,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Hi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Uo().copy(this)}}function cs(i,e){return i-e}function Ih(i,e){return i.z-e.z}function Nh(i,e){return e.z-i.z}class Uh{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){const a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});const o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}}const Wt=new st,Fh=new Xe(1,1,1),Oh=new Hi,kh=new Uo,Qr=new pn,ri=new mn,tr=new L,Nl=new L,Bh=new L,us=new Uh,Ft=new Et,jr=[];function zh(i,e,t=0){const n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){const r=i.count;for(let a=0;a<r;a++)for(let s=0;s<n;s++)e.setComponent(a+t,s,i.getComponent(a,s))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function ai(i,e){if(i.constructor!==e.constructor){const t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{const t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}class kv extends Et{constructor(e,t,n=t*2,r){super(new gt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new pr(t,e,e,Zt,Kt);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),n=new pr(t,e,e,Pa,gn);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),n=new pr(t,e,e,Zt,Kt);n.colorSpace=tt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(const a in e.attributes){const s=e.getAttribute(a),{array:o,itemSize:l,normalized:c}=s,d=new o.constructor(n*l),f=new jt(d,l,c);t.setAttribute(a,f)}if(e.getIndex()!==null){const a=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new jt(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const r=e.getAttribute(n),a=t.getAttribute(n);if(r.itemSize!==a.itemSize||r.normalized!==a.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;const a=t[n].geometryIndex;this.getMatrixAt(n,Wt),this.getBoundingBoxAt(a,Qr).applyMatrix4(Wt),e.union(Qr)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;const a=t[n].geometryIndex;this.getMatrixAt(n,Wt),this.getBoundingSphereAt(a,ri).applyMatrix4(Wt),e.union(ri)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(cs),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=n):(r=this._instanceInfo.length,this._instanceInfo.push(n));const a=this._matricesTexture;Wt.identity().toArray(a.image.data,r*16),a.needsUpdate=!0;const s=this._colorsTexture;return s&&(Fh.toArray(s.image.data,r*4),s.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);const r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const s=e.getIndex();if(s!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?s.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(cs),l=this._availableGeometryIds.shift(),a[l]=r):(l=this._geometryCount,this._geometryCount++,a.push(r)),this.setGeometryAt(l,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,r=n.getIndex()!==null,a=n.getIndex(),s=t.getIndex(),o=this._geometryInfo[e];if(r&&s.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(const d in n.attributes){const f=t.getAttribute(d),u=n.getAttribute(d);zh(f,u,l);const p=f.itemSize;for(let _=f.count,M=c;_<M;_++){const m=l+_;for(let h=0;h<p;h++)u.setComponent(m,h,0)}u.needsUpdate=!0,u.addUpdateRange(l*p,c*p)}if(r){const d=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<s.count;u++)a.setX(d+u,l+s.getX(u));for(let u=s.count,p=f;u<p;u++)a.setX(d+u,l);a.needsUpdate=!0,a.addUpdateRange(d,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const n=this._instanceInfo;for(let r=0,a=n.length;r<a;r++)n[r].active&&n[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const n=this._geometryInfo,r=n.map((s,o)=>o).sort((s,o)=>n[s].vertexStart-n[o].vertexStart),a=this.geometry;for(let s=0,o=n.length;s<o;s++){const l=r[s],c=n[l];if(c.active!==!1){if(a.index!==null){if(c.indexStart!==t){const{indexStart:d,vertexStart:f,reservedIndexCount:u}=c,p=a.index,_=p.array,M=e-f;for(let m=d;m<d+u;m++)_[m]=_[m]+M;p.array.copyWithin(t,d,d+u),p.addUpdateRange(t,u),p.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){const{vertexStart:d,reservedVertexCount:f}=c,u=a.attributes;for(const p in u){const _=u[p],{array:M,itemSize:m}=_;M.copyWithin(e*m,d*m,(d+f)*m),_.addUpdateRange(e*m,f*m),_.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=a.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){const a=new pn,s=n.index,o=n.attributes.position;for(let l=r.start,c=r.start+r.count;l<c;l++){let d=l;s&&(d=s.getX(d)),a.expandByPoint(tr.fromBufferAttribute(o,d))}r.boundingBox=a}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){const a=new mn;this.getBoundingBoxAt(e,Qr),Qr.getCenter(a.center);const s=n.index,o=n.attributes.position;let l=0;for(let c=r.start,d=r.start+r.count;c<d;c++){let f=c;s&&(f=s.getX(f)),tr.fromBufferAttribute(o,f),l=Math.max(l,a.center.distanceToSquared(tr))}a.radius=Math.sqrt(l),r.boundingSphere=a}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){const t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(cs);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const r=new Int32Array(e),a=new Int32Array(e);ai(this._multiDrawCounts,r),ai(this._multiDrawStarts,a),this._multiDrawCounts=r,this._multiDrawStarts=a,this._maxInstanceCount=e;const s=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;s.dispose(),this._initIndirectTexture(),ai(s.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),ai(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),ai(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){const n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const a=this.geometry;a.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new gt,this._initializeGeometry(a));const s=this.geometry;a.index&&ai(a.index.array,s.index.array);for(const o in a.attributes)ai(a.attributes[o].array,s.attributes[o].array)}raycast(e,t){const n=this._instanceInfo,r=this._geometryInfo,a=this.matrixWorld,s=this.geometry;Ft.material=this.material,Ft.geometry.index=s.index,Ft.geometry.attributes=s.attributes,Ft.geometry.boundingBox===null&&(Ft.geometry.boundingBox=new pn),Ft.geometry.boundingSphere===null&&(Ft.geometry.boundingSphere=new mn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;const c=n[o].geometryIndex,d=r[c];Ft.geometry.setDrawRange(d.start,d.count),this.getMatrixAt(o,Ft.matrixWorld).premultiply(a),this.getBoundingBoxAt(c,Ft.geometry.boundingBox),this.getBoundingSphereAt(c,Ft.geometry.boundingSphere),Ft.raycast(e,jr);for(let f=0,u=jr.length;f<u;f++){const p=jr[f];p.object=this,p.batchId=o,t.push(p)}jr.length=0}Ft.material=null,Ft.geometry.index=null,Ft.geometry.attributes={},Ft.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,r,a){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const s=r.getIndex();let o=s===null?1:s.array.BYTES_PER_ELEMENT,l=1;a.wireframe&&(l=2,o=r.attributes.position.count>65535?4:2);const c=this._instanceInfo,d=this._multiDrawStarts,f=this._multiDrawCounts,u=this._geometryInfo,p=this.perObjectFrustumCulled,_=this._indirectTexture,M=_.image.data,m=n.isArrayCamera?kh:Oh;p&&(n.isArrayCamera?m.setFromArrayCamera(n):(Wt.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),m.setFromProjectionMatrix(Wt,n.coordinateSystem,n.reversedDepth)));let h=0;if(this.sortObjects){Wt.copy(this.matrixWorld).invert(),tr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Wt),Nl.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Wt);for(let x=0,E=c.length;x<E;x++)if(c[x].visible&&c[x].active){const b=c[x].geometryIndex;this.getMatrixAt(x,Wt),this.getBoundingSphereAt(b,ri).applyMatrix4(Wt);let C=!1;if(p&&(C=!m.intersectsSphere(ri)),!C){const v=u[b],T=Bh.subVectors(ri.center,tr).dot(Nl);us.push(v.start,v.count,T,x)}}const S=us.list,A=this.customSort;A===null?S.sort(a.transparent?Nh:Ih):A.call(this,S,n);for(let x=0,E=S.length;x<E;x++){const b=S[x];d[h]=b.start*o*l,f[h]=b.count*l,M[h]=b.index,h++}us.reset()}else for(let S=0,A=c.length;S<A;S++)if(c[S].visible&&c[S].active){const x=c[S].geometryIndex;let E=!1;if(p&&(this.getMatrixAt(S,Wt),this.getBoundingSphereAt(x,ri).applyMatrix4(Wt),E=!m.intersectsSphere(ri)),!E){const b=u[x];d[h]=b.start*o*l,f[h]=b.count*l,M[h]=S,h++}}_.needsUpdate=!0,this._multiDrawCount=h,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeShadow(e,t,n,r,a,s){this.onBeforeRender(e,null,r,a,s)}}class Gh extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ba=new L,Ea=new L,Ul=new st,nr=new La,ea=new mn,ds=new L,Fl=new L;class Vh extends At{constructor(e=new gt,t=new Gh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)ba.fromBufferAttribute(t,r-1),Ea.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ba.distanceTo(Ea);e.setAttribute("lineDistance",new qe(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ea.radius+=a,e.ray.intersectsSphere(ea)===!1)return;Ul.copy(r).invert(),nr.copy(e.ray).applyMatrix4(Ul);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const p=Math.max(0,s.start),_=Math.min(d.count,s.start+s.count);for(let M=p,m=_-1;M<m;M+=c){const h=d.getX(M),S=d.getX(M+1),A=ta(this,e,nr,l,h,S,M);A&&t.push(A)}if(this.isLineLoop){const M=d.getX(_-1),m=d.getX(p),h=ta(this,e,nr,l,M,m,_-1);h&&t.push(h)}}else{const p=Math.max(0,s.start),_=Math.min(u.count,s.start+s.count);for(let M=p,m=_-1;M<m;M+=c){const h=ta(this,e,nr,l,M,M+1,M);h&&t.push(h)}if(this.isLineLoop){const M=ta(this,e,nr,l,_-1,p,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ta(i,e,t,n,r,a,s){const o=i.geometry.attributes.position;if(ba.fromBufferAttribute(o,r),Ea.fromBufferAttribute(o,a),t.distanceSqToSegment(ba,Ea,ds,Fl)>n)return;ds.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ds);if(!(c<e.near||c>e.far))return{distance:c,point:Fl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ol=new L,kl=new L;class Bv extends Vh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)Ol.fromBufferAttribute(t,r),kl.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ol.distanceTo(kl);e.setAttribute("lineDistance",new qe(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hh extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bl=new st,uo=new La,na=new mn,ia=new L;class zv extends At{constructor(e=new gt,t=new Hh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),na.radius+=a,e.ray.intersectsSphere(na)===!1)return;Bl.copy(r).invert(),uo.copy(e.ray).applyMatrix4(Bl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let _=u,M=p;_<M;_++){const m=c.getX(_);ia.fromBufferAttribute(f,m),zl(ia,m,l,r,e,t,this)}}else{const u=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let _=u,M=p;_<M;_++)ia.fromBufferAttribute(f,_),zl(ia,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function zl(i,e,t,n,r,a,s){const o=uo.distanceSqToPoint(i);if(o<t){const l=new L;uo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class uu extends Dt{constructor(e=[],t=fi,n,r,a,s,o,l,c,d){super(e,t,n,r,a,s,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gv extends Dt{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Er extends Dt{constructor(e,t,n=gn,r,a,s,o=Lt,l=Lt,c,d=kn,f=1){if(d!==kn&&d!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,r,a,s,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wh extends Er{constructor(e,t=gn,n=fi,r,a,s=Lt,o=Lt,l,c=kn){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,r,a,s,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class du extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yi extends gt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],d=[],f=[];let u=0,p=0;_("z","y","x",-1,-1,n,t,e,s,a,0),_("z","y","x",1,-1,n,t,-e,s,a,1),_("x","z","y",1,1,e,n,t,r,s,2),_("x","z","y",1,-1,e,n,-t,r,s,3),_("x","y","z",1,-1,e,t,n,r,a,4),_("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function _(M,m,h,S,A,x,E,b,C,v,T){const R=x/C,N=E/v,B=x/2,U=E/2,I=b/2,z=C+1,q=v+1;let K=0,re=0;const W=new L;for(let $=0;$<q;$++){const te=$*N-U;for(let Te=0;Te<z;Te++){const de=Te*R-B;W[M]=de*S,W[m]=te*A,W[h]=I,c.push(W.x,W.y,W.z),W[M]=0,W[m]=0,W[h]=b>0?1:-1,d.push(W.x,W.y,W.z),f.push(Te/C),f.push(1-$/v),K+=1}}for(let $=0;$<v;$++)for(let te=0;te<C;te++){const Te=u+te+z*$,de=u+te+z*($+1),Ke=u+(te+1)+z*($+1),Ge=u+(te+1)+z*$;l.push(Te,de,Ge),l.push(de,Ke,Ge),re+=6}o.addGroup(p,re,T),p+=re,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hu extends gt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));const s=[],o=[],l=[],c=[],d=t/2,f=Math.PI/2*e,u=t,p=2*f+u,_=n*2+a,M=r+1,m=new L,h=new L;for(let S=0;S<=_;S++){let A=0,x=0,E=0,b=0;if(S<=n){const T=S/n,R=T*Math.PI/2;x=-d-e*Math.cos(R),E=e*Math.sin(R),b=-e*Math.cos(R),A=T*f}else if(S<=n+a){const T=(S-n)/a;x=-d+T*t,E=e,b=0,A=f+T*u}else{const T=(S-n-a)/n,R=T*Math.PI/2;x=d+e*Math.sin(R),E=e*Math.cos(R),b=e*Math.sin(R),A=f+u+T*f}const C=Math.max(0,Math.min(1,A/p));let v=0;S===0?v=.5/r:S===_&&(v=-.5/r);for(let T=0;T<=r;T++){const R=T/r,N=R*Math.PI*2,B=Math.sin(N),U=Math.cos(N);h.x=-E*U,h.y=x,h.z=E*B,o.push(h.x,h.y,h.z),m.set(-E*U,b,E*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+v,C)}if(S>0){const T=(S-1)*M;for(let R=0;R<r;R++){const N=T+R,B=T+R+1,U=S*M+R,I=S*M+R+1;s.push(N,B,U),s.push(B,I,U)}}}this.setIndex(s),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class fu extends gt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const a=[],s=[],o=[],l=[],c=new L,d=new ce;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const p=n+f/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(s[u]/e+1)/2,d.y=(s[u+1]/e+1)/2,l.push(d.x,d.y)}for(let f=1;f<=t;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fo extends gt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),a=Math.floor(a);const d=[],f=[],u=[],p=[];let _=0;const M=[],m=n/2;let h=0;S(),s===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(p,2));function S(){const x=new L,E=new L;let b=0;const C=(t-e)/n;for(let v=0;v<=a;v++){const T=[],R=v/a,N=R*(t-e)+e;for(let B=0;B<=r;B++){const U=B/r,I=U*l+o,z=Math.sin(I),q=Math.cos(I);E.x=N*z,E.y=-R*n+m,E.z=N*q,f.push(E.x,E.y,E.z),x.set(z,C,q).normalize(),u.push(x.x,x.y,x.z),p.push(U,1-R),T.push(_++)}M.push(T)}for(let v=0;v<r;v++)for(let T=0;T<a;T++){const R=M[T][v],N=M[T+1][v],B=M[T+1][v+1],U=M[T][v+1];(e>0||T!==0)&&(d.push(R,N,U),b+=3),(t>0||T!==a-1)&&(d.push(N,B,U),b+=3)}c.addGroup(h,b,0),h+=b}function A(x){const E=_,b=new ce,C=new L;let v=0;const T=x===!0?e:t,R=x===!0?1:-1;for(let B=1;B<=r;B++)f.push(0,m*R,0),u.push(0,R,0),p.push(.5,.5),_++;const N=_;for(let B=0;B<=r;B++){const I=B/r*l+o,z=Math.cos(I),q=Math.sin(I);C.x=T*q,C.y=m*R,C.z=T*z,f.push(C.x,C.y,C.z),u.push(0,R,0),b.x=z*.5+.5,b.y=q*.5*R+.5,p.push(b.x,b.y),_++}for(let B=0;B<r;B++){const U=E+B,I=N+B;x===!0?d.push(I,I+1,U):d.push(I+1,I,U),v+=3}c.addGroup(h,v,x===!0?1:2),h+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pu extends Fo{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new pu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cr extends gt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const a=[],s=[];o(r),c(n),d(),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(a.slice(),3)),this.setAttribute("uv",new qe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const A=new L,x=new L,E=new L;for(let b=0;b<t.length;b+=3)p(t[b+0],A),p(t[b+1],x),p(t[b+2],E),l(A,x,E,S)}function l(S,A,x,E){const b=E+1,C=[];for(let v=0;v<=b;v++){C[v]=[];const T=S.clone().lerp(x,v/b),R=A.clone().lerp(x,v/b),N=b-v;for(let B=0;B<=N;B++)B===0&&v===b?C[v][B]=T:C[v][B]=T.clone().lerp(R,B/N)}for(let v=0;v<b;v++)for(let T=0;T<2*(b-v)-1;T++){const R=Math.floor(T/2);T%2===0?(u(C[v][R+1]),u(C[v+1][R]),u(C[v][R])):(u(C[v][R+1]),u(C[v+1][R+1]),u(C[v+1][R]))}}function c(S){const A=new L;for(let x=0;x<a.length;x+=3)A.x=a[x+0],A.y=a[x+1],A.z=a[x+2],A.normalize().multiplyScalar(S),a[x+0]=A.x,a[x+1]=A.y,a[x+2]=A.z}function d(){const S=new L;for(let A=0;A<a.length;A+=3){S.x=a[A+0],S.y=a[A+1],S.z=a[A+2];const x=m(S)/2/Math.PI+.5,E=h(S)/Math.PI+.5;s.push(x,1-E)}_(),f()}function f(){for(let S=0;S<s.length;S+=6){const A=s[S+0],x=s[S+2],E=s[S+4],b=Math.max(A,x,E),C=Math.min(A,x,E);b>.9&&C<.1&&(A<.2&&(s[S+0]+=1),x<.2&&(s[S+2]+=1),E<.2&&(s[S+4]+=1))}}function u(S){a.push(S.x,S.y,S.z)}function p(S,A){const x=S*3;A.x=e[x+0],A.y=e[x+1],A.z=e[x+2]}function _(){const S=new L,A=new L,x=new L,E=new L,b=new ce,C=new ce,v=new ce;for(let T=0,R=0;T<a.length;T+=9,R+=6){S.set(a[T+0],a[T+1],a[T+2]),A.set(a[T+3],a[T+4],a[T+5]),x.set(a[T+6],a[T+7],a[T+8]),b.set(s[R+0],s[R+1]),C.set(s[R+2],s[R+3]),v.set(s[R+4],s[R+5]),E.copy(S).add(A).add(x).divideScalar(3);const N=m(E);M(b,R+0,S,N),M(C,R+2,A,N),M(v,R+4,x,N)}}function M(S,A,x,E){E<0&&S.x===1&&(s[A]=S.x-1),x.x===0&&x.z===0&&(s[A]=E/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function h(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.vertices,e.indices,e.radius,e.detail)}}class mu extends Cr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mu(e.radius,e.detail)}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const a=n.length;let s;t?s=t:s=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-s,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===s)return r/(a-1);const d=n[r],u=n[r+1]-d,p=(s-d)/u;return(r+p)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);const s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ce:new L);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,r=[],a=[],s=[],o=new L,l=new st;for(let p=0;p<=e;p++){const _=p/e;r[p]=this.getTangentAt(_,new L)}a[0]=new L,s[0]=new L;let c=Number.MAX_VALUE;const d=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Qe(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,_))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(Qe(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let _=1;_<=e;_++)a[_].applyMatrix4(l.makeRotationAxis(r[_],p*_)),s[_].crossVectors(r[_],a[_])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Oo extends Tn{constructor(e=0,t=0,n=1,r=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){const n=t,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*f+this.aX,c=u*f+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xh extends Oo{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}}function ko(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,d,f){let u=(s-a)/c-(o-a)/(c+d)+(o-s)/d,p=(o-s)/d-(l-s)/(d+f)+(l-o)/f;u*=d,p*=d,r(s,o,u,p)},calc:function(a){const s=a*a,o=s*a;return i+e*a+t*s+n*o}}}const Gl=new L,Vl=new L,hs=new ko,fs=new ko,ps=new ko;class qh extends Tn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){const n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e;let o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=r[(o-1)%a]:(Vl.subVectors(r[0],r[1]).add(r[0]),c=Vl);const f=r[o%a],u=r[(o+1)%a];if(this.closed||o+2<a?d=r[(o+2)%a]:(Gl.subVectors(r[a-1],r[a-2]).add(r[a-1]),d=Gl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p);M<1e-4&&(M=1),_<1e-4&&(_=M),m<1e-4&&(m=M),hs.initNonuniformCatmullRom(c.x,f.x,u.x,d.x,_,M,m),fs.initNonuniformCatmullRom(c.y,f.y,u.y,d.y,_,M,m),ps.initNonuniformCatmullRom(c.z,f.z,u.z,d.z,_,M,m)}else this.curveType==="catmullrom"&&(hs.initCatmullRom(c.x,f.x,u.x,d.x,this.tension),fs.initCatmullRom(c.y,f.y,u.y,d.y,this.tension),ps.initCatmullRom(c.z,f.z,u.z,d.z,this.tension));return n.set(hs.calc(l),fs.calc(l),ps.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hl(i,e,t,n,r){const a=(n-e)*.5,s=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+s)*l+(-3*t+3*n-2*a-s)*o+a*i+t}function Yh(i,e){const t=1-i;return t*t*e}function Kh(i,e){return 2*(1-i)*i*e}function Zh(i,e){return i*i*e}function mr(i,e,t,n){return Yh(i,e)+Kh(i,t)+Zh(i,n)}function $h(i,e){const t=1-i;return t*t*t*e}function Jh(i,e){const t=1-i;return 3*t*t*i*e}function Qh(i,e){return 3*(1-i)*i*i*e}function jh(i,e){return i*i*i*e}function gr(i,e,t,n,r){return $h(i,e)+Jh(i,t)+Qh(i,n)+jh(i,r)}class gu extends Tn{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){const n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(gr(e,r.x,a.x,s.x,o.x),gr(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ef extends Tn{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){const n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(gr(e,r.x,a.x,s.x,o.x),gr(e,r.y,a.y,s.y,o.y),gr(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _u extends Tn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tf extends Tn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vu extends Tn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(mr(e,r.x,a.x,s.x),mr(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends Tn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(mr(e,r.x,a.x,s.x),mr(e,r.y,a.y,s.y),mr(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Su extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],d=r[s>r.length-2?r.length-1:s+1],f=r[s>r.length-3?r.length-1:s+2];return n.set(Hl(o,l.x,c.x,d.x,f.x),Hl(o,l.y,c.y,d.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var Aa=Object.freeze({__proto__:null,ArcCurve:Xh,CatmullRomCurve3:qh,CubicBezierCurve:gu,CubicBezierCurve3:ef,EllipseCurve:Oo,LineCurve:_u,LineCurve3:tf,QuadraticBezierCurve:vu,QuadraticBezierCurve3:xu,SplineCurve:Su});class nf extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=n){const s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,a=this.curves;r<a.length;r++){const s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Aa[r.type]().fromJSON(r))}return this}}class Wl extends nf{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new _u(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const a=new vu(this.currentPoint.clone(),new ce(e,t),new ce(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){const o=new gu(this.currentPoint.clone(),new ce(e,t),new ce(n,r),new ce(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Su(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){const c=new Oo(e,t,n,r,a,s,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Mu extends Wl{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Wl().fromJSON(r))}return this}}function rf(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let a=yu(i,0,r,t,!0);const s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=cf(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let d=o,f=l;for(let u=t;u<r;u+=t){const p=i[u],_=i[u+1];p<o&&(o=p),_<l&&(l=_),p>d&&(d=p),_>f&&(f=_)}c=Math.max(d-o,f-l),c=c!==0?32767/c:0}return Ar(a,s,t,o,l,c,0),s}function yu(i,e,t,n,r){let a;if(r===Sf(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Xl(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Xl(s/n|0,i[s],i[s+1],a);return a&&Wi(a,a.next)&&(wr(a),a=a.next),a}function mi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wi(t,t.next)||vt(t.prev,t,t.next)===0)){if(wr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ar(i,e,t,n,r,a,s){if(!i)return;!s&&a&&pf(i,n,r,a);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(a?sf(i,n,r,a):af(i)){e.push(l.i,i.i,c.i),wr(i),i=c.next,o=c.next;continue}if(i=c,i===o){s?s===1?(i=of(mi(i),e),Ar(i,e,t,n,r,a,2)):s===2&&lf(i,e,t,n,r,a):Ar(mi(i),e,t,n,r,a,1);break}}}function af(i){const e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;const r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(r,a,s),f=Math.min(o,l,c),u=Math.max(r,a,s),p=Math.max(o,l,c);let _=n.next;for(;_!==e;){if(_.x>=d&&_.x<=u&&_.y>=f&&_.y<=p&&or(r,o,a,l,s,c,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function sf(i,e,t,n){const r=i.prev,a=i,s=i.next;if(vt(r,a,s)>=0)return!1;const o=r.x,l=a.x,c=s.x,d=r.y,f=a.y,u=s.y,p=Math.min(o,l,c),_=Math.min(d,f,u),M=Math.max(o,l,c),m=Math.max(d,f,u),h=ho(p,_,e,t,n),S=ho(M,m,e,t,n);let A=i.prevZ,x=i.nextZ;for(;A&&A.z>=h&&x&&x.z<=S;){if(A.x>=p&&A.x<=M&&A.y>=_&&A.y<=m&&A!==r&&A!==s&&or(o,d,l,f,c,u,A.x,A.y)&&vt(A.prev,A,A.next)>=0||(A=A.prevZ,x.x>=p&&x.x<=M&&x.y>=_&&x.y<=m&&x!==r&&x!==s&&or(o,d,l,f,c,u,x.x,x.y)&&vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;A&&A.z>=h;){if(A.x>=p&&A.x<=M&&A.y>=_&&A.y<=m&&A!==r&&A!==s&&or(o,d,l,f,c,u,A.x,A.y)&&vt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;x&&x.z<=S;){if(x.x>=p&&x.x<=M&&x.y>=_&&x.y<=m&&x!==r&&x!==s&&or(o,d,l,f,c,u,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function of(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Wi(n,r)&&Eu(n,t,t.next,r)&&Tr(n,r)&&Tr(r,n)&&(e.push(n.i,t.i,r.i),wr(t),wr(t.next),t=i=r),t=t.next}while(t!==i);return mi(t)}function lf(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&_f(s,o)){let l=Au(s,o);s=mi(s,s.next),l=mi(l,l.next),Ar(s,e,t,n,r,a,0),Ar(l,e,t,n,r,a,0);return}o=o.next}s=s.next}while(s!==i)}function cf(i,e,t,n){const r=[];for(let a=0,s=e.length;a<s;a++){const o=e[a]*n,l=a<s-1?e[a+1]*n:i.length,c=yu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(gf(c))}r.sort(uf);for(let a=0;a<r.length;a++)t=df(r[a],t);return t}function uf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function df(i,e){const t=hf(i,e);if(!t)return e;const n=Au(t,i);return mi(n,n.next),mi(t,t.next)}function hf(i,e){let t=e;const n=i.x,r=i.y;let a=-1/0,s;if(Wi(i,t))return t;do{if(Wi(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>a&&(a=f,s=t.x<t.next.x?t:t.next,f===n))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let d=1/0;t=s;do{if(n>=t.x&&t.x>=l&&n!==t.x&&bu(r<c?n:a,r,l,c,r<c?a:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);Tr(t,i)&&(f<d||f===d&&(t.x>s.x||t.x===s.x&&ff(s,t)))&&(s=t,d=f)}t=t.next}while(t!==o);return s}function ff(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function pf(i,e,t,n){let r=i;do r.z===0&&(r.z=ho(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,mf(r)}function mf(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let s=n,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(r=n,n=n.nextZ,o--):(r=s,s=s.nextZ,l--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=s}a.nextZ=null,t*=2}while(e>1);return i}function ho(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bu(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function or(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&bu(i,e,t,n,r,a,s,o)}function _f(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!vf(i,e)&&(Tr(i,e)&&Tr(e,i)&&xf(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||Wi(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wi(i,e){return i.x===e.x&&i.y===e.y}function Eu(i,e,t,n){const r=aa(vt(i,e,t)),a=aa(vt(i,e,n)),s=aa(vt(t,n,i)),o=aa(vt(t,n,e));return!!(r!==a&&s!==o||r===0&&ra(i,t,e)||a===0&&ra(i,n,e)||s===0&&ra(t,i,n)||o===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function aa(i){return i>0?1:i<0?-1:0}function vf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Eu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Tr(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function xf(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Au(i,e){const t=fo(i.i,i.x,i.y),n=fo(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Xl(i,e,t,n){const r=fo(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sf(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}class Mf{static triangulate(e,t,n=2){return rf(e,t,n)}}class Un{static area(e){const t=e.length;let n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return Un.area(e)<0}static triangulateShape(e,t){const n=[],r=[],a=[];ql(e),Yl(n,e);let s=e.length;t.forEach(ql);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Yl(n,t[l]);const o=Mf.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function ql(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Tu extends gt{constructor(e=new Mu([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];s(c)}this.setAttribute("position",new qe(r,3)),this.setAttribute("uv",new qe(a,2)),this.computeVertexNormals();function s(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:yf;let A,x=!1,E,b,C,v;if(h){A=h.getSpacedPoints(d),x=!0,u=!1;const ee=h.isCatmullRomCurve3?h.closed:!1;E=h.computeFrenetFrames(d,ee),b=new L,C=new L,v=new L}u||(m=0,p=0,_=0,M=0);const T=o.extractPoints(c);let R=T.shape;const N=T.holes;if(!Un.isClockWise(R)){R=R.reverse();for(let ee=0,se=N.length;ee<se;ee++){const oe=N[ee];Un.isClockWise(oe)&&(N[ee]=oe.reverse())}}function U(ee){const oe=10000000000000001e-36;let le=ee[0];for(let ue=1;ue<=ee.length;ue++){const Re=ue%ee.length,Ne=ee[Re],ke=Ne.x-le.x,Ve=Ne.y-le.y,D=ke*ke+Ve*Ve,rt=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(le.x),Math.abs(le.y)),Ze=oe*rt*rt;if(D<=Ze){ee.splice(Re,1),ue--;continue}le=Ne}}U(R),N.forEach(U);const I=N.length,z=R;for(let ee=0;ee<I;ee++){const se=N[ee];R=R.concat(se)}function q(ee,se,oe){return se||nt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(se,oe)}const K=R.length;function re(ee,se,oe){let le,ue,Re;const Ne=ee.x-se.x,ke=ee.y-se.y,Ve=oe.x-ee.x,D=oe.y-ee.y,rt=Ne*Ne+ke*ke,Ze=Ne*D-ke*Ve;if(Math.abs(Ze)>Number.EPSILON){const w=Math.sqrt(rt),g=Math.sqrt(Ve*Ve+D*D),P=se.x-ke/w,k=se.y+Ne/w,G=oe.x-D/g,ne=oe.y+Ve/g,ie=((G-P)*D-(ne-k)*Ve)/(Ne*D-ke*Ve);le=P+Ne*ie-ee.x,ue=k+ke*ie-ee.y;const Y=le*le+ue*ue;if(Y<=2)return new ce(le,ue);Re=Math.sqrt(Y/2)}else{let w=!1;Ne>Number.EPSILON?Ve>Number.EPSILON&&(w=!0):Ne<-Number.EPSILON?Ve<-Number.EPSILON&&(w=!0):Math.sign(ke)===Math.sign(D)&&(w=!0),w?(le=-ke,ue=Ne,Re=Math.sqrt(rt)):(le=Ne,ue=ke,Re=Math.sqrt(rt/2))}return new ce(le/Re,ue/Re)}const W=[];for(let ee=0,se=z.length,oe=se-1,le=ee+1;ee<se;ee++,oe++,le++)oe===se&&(oe=0),le===se&&(le=0),W[ee]=re(z[ee],z[oe],z[le]);const $=[];let te,Te=W.concat();for(let ee=0,se=I;ee<se;ee++){const oe=N[ee];te=[];for(let le=0,ue=oe.length,Re=ue-1,Ne=le+1;le<ue;le++,Re++,Ne++)Re===ue&&(Re=0),Ne===ue&&(Ne=0),te[le]=re(oe[le],oe[Re],oe[Ne]);$.push(te),Te=Te.concat(te)}let de;if(m===0)de=Un.triangulateShape(z,N);else{const ee=[],se=[];for(let oe=0;oe<m;oe++){const le=oe/m,ue=p*Math.cos(le*Math.PI/2),Re=_*Math.sin(le*Math.PI/2)+M;for(let Ne=0,ke=z.length;Ne<ke;Ne++){const Ve=q(z[Ne],W[Ne],Re);pe(Ve.x,Ve.y,-ue),le===0&&ee.push(Ve)}for(let Ne=0,ke=I;Ne<ke;Ne++){const Ve=N[Ne];te=$[Ne];const D=[];for(let rt=0,Ze=Ve.length;rt<Ze;rt++){const w=q(Ve[rt],te[rt],Re);pe(w.x,w.y,-ue),le===0&&D.push(w)}le===0&&se.push(D)}}de=Un.triangulateShape(ee,se)}const Ke=de.length,Ge=_+M;for(let ee=0;ee<K;ee++){const se=u?q(R[ee],Te[ee],Ge):R[ee];x?(C.copy(E.normals[0]).multiplyScalar(se.x),b.copy(E.binormals[0]).multiplyScalar(se.y),v.copy(A[0]).add(C).add(b),pe(v.x,v.y,v.z)):pe(se.x,se.y,0)}for(let ee=1;ee<=d;ee++)for(let se=0;se<K;se++){const oe=u?q(R[se],Te[se],Ge):R[se];x?(C.copy(E.normals[ee]).multiplyScalar(oe.x),b.copy(E.binormals[ee]).multiplyScalar(oe.y),v.copy(A[ee]).add(C).add(b),pe(v.x,v.y,v.z)):pe(oe.x,oe.y,f/d*ee)}for(let ee=m-1;ee>=0;ee--){const se=ee/m,oe=p*Math.cos(se*Math.PI/2),le=_*Math.sin(se*Math.PI/2)+M;for(let ue=0,Re=z.length;ue<Re;ue++){const Ne=q(z[ue],W[ue],le);pe(Ne.x,Ne.y,f+oe)}for(let ue=0,Re=N.length;ue<Re;ue++){const Ne=N[ue];te=$[ue];for(let ke=0,Ve=Ne.length;ke<Ve;ke++){const D=q(Ne[ke],te[ke],le);x?pe(D.x,D.y+A[d-1].y,A[d-1].x+oe):pe(D.x,D.y,f+oe)}}}je(),Z();function je(){const ee=r.length/3;if(u){let se=0,oe=K*se;for(let le=0;le<Ke;le++){const ue=de[le];Oe(ue[2]+oe,ue[1]+oe,ue[0]+oe)}se=d+m*2,oe=K*se;for(let le=0;le<Ke;le++){const ue=de[le];Oe(ue[0]+oe,ue[1]+oe,ue[2]+oe)}}else{for(let se=0;se<Ke;se++){const oe=de[se];Oe(oe[2],oe[1],oe[0])}for(let se=0;se<Ke;se++){const oe=de[se];Oe(oe[0]+K*d,oe[1]+K*d,oe[2]+K*d)}}n.addGroup(ee,r.length/3-ee,0)}function Z(){const ee=r.length/3;let se=0;J(z,se),se+=z.length;for(let oe=0,le=N.length;oe<le;oe++){const ue=N[oe];J(ue,se),se+=ue.length}n.addGroup(ee,r.length/3-ee,1)}function J(ee,se){let oe=ee.length;for(;--oe>=0;){const le=oe;let ue=oe-1;ue<0&&(ue=ee.length-1);for(let Re=0,Ne=d+m*2;Re<Ne;Re++){const ke=K*Re,Ve=K*(Re+1),D=se+le+ke,rt=se+ue+ke,Ze=se+ue+Ve,w=se+le+Ve;Me(D,rt,Ze,w)}}}function pe(ee,se,oe){l.push(ee),l.push(se),l.push(oe)}function Oe(ee,se,oe){Fe(ee),Fe(se),Fe(oe);const le=r.length/3,ue=S.generateTopUV(n,r,le-3,le-2,le-1);it(ue[0]),it(ue[1]),it(ue[2])}function Me(ee,se,oe,le){Fe(ee),Fe(se),Fe(le),Fe(se),Fe(oe),Fe(le);const ue=r.length/3,Re=S.generateSideWallUV(n,r,ue-6,ue-3,ue-2,ue-1);it(Re[0]),it(Re[1]),it(Re[3]),it(Re[1]),it(Re[2]),it(Re[3])}function Fe(ee){r.push(l[ee*3+0]),r.push(l[ee*3+1]),r.push(l[ee*3+2])}function it(ee){a.push(ee.x),a.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bf(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,s=e.shapes.length;a<s;a++){const o=t[e.shapes[a]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Aa[r.type]().fromJSON(r)),new Tu(n,e.options)}}const yf={generateTopUV:function(i,e,t,n,r){const a=e[t*3],s=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],d=e[r*3+1];return[new ce(a,s),new ce(o,l),new ce(c,d)]},generateSideWallUV:function(i,e,t,n,r,a){const s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],f=e[n*3+2],u=e[r*3],p=e[r*3+1],_=e[r*3+2],M=e[a*3],m=e[a*3+1],h=e[a*3+2];return Math.abs(o-d)<Math.abs(s-c)?[new ce(s,1-l),new ce(c,1-f),new ce(u,1-_),new ce(M,1-h)]:[new ce(o,1-l),new ce(d,1-f),new ce(p,1-_),new ce(m,1-h)]}};function bf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class wu extends Cr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wu(e.radius,e.detail)}}class Cu extends gt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Qe(r,0,Math.PI*2);const a=[],s=[],o=[],l=[],c=[],d=1/t,f=new L,u=new ce,p=new L,_=new L,M=new L;let m=0,h=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,h=e[S+1].y-e[S].y,p.x=h*1,p.y=-m,p.z=h*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:m=e[S+1].x-e[S].x,h=e[S+1].y-e[S].y,p.x=h*1,p.y=-m,p.z=h*0,_.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(_)}for(let S=0;S<=t;S++){const A=n+S*d*r,x=Math.sin(A),E=Math.cos(A);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*x,f.y=e[b].y,f.z=e[b].x*E,s.push(f.x,f.y,f.z),u.x=S/t,u.y=b/(e.length-1),o.push(u.x,u.y);const C=l[3*b+0]*x,v=l[3*b+1],T=l[3*b+0]*E;c.push(C,v,T)}}for(let S=0;S<t;S++)for(let A=0;A<e.length-1;A++){const x=A+S*e.length,E=x,b=x+e.length,C=x+e.length+1,v=x+1;a.push(E,b,v),a.push(C,v,b)}this.setIndex(a),this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cu(e.points,e.segments,e.phiStart,e.phiLength)}}class Ru extends Cr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ru(e.radius,e.detail)}}class Da extends gt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,d=l+1,f=e/o,u=t/l,p=[],_=[],M=[],m=[];for(let h=0;h<d;h++){const S=h*u-s;for(let A=0;A<c;A++){const x=A*f-a;_.push(x,-S,0),M.push(0,0,1),m.push(A/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let S=0;S<o;S++){const A=S+c*h,x=S+c*(h+1),E=S+1+c*(h+1),b=S+1+c*h;p.push(A,x,b),p.push(x,E,b)}this.setIndex(p),this.setAttribute("position",new qe(_,3)),this.setAttribute("normal",new qe(M,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pu extends gt{constructor(e=.5,t=1,n=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],d=[];let f=e;const u=(t-e)/r,p=new L,_=new ce;for(let M=0;M<=r;M++){for(let m=0;m<=n;m++){const h=a+m/n*s;p.x=f*Math.cos(h),p.y=f*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,d.push(_.x,_.y)}f+=u}for(let M=0;M<r;M++){const m=M*(n+1);for(let h=0;h<n;h++){const S=h+m,A=S,x=S+n+1,E=S+n+2,b=S+1;o.push(A,x,b),o.push(x,E,b)}}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Lu extends gt{constructor(e=new Mu([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],a=[],s=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(s,2));function c(d){const f=r.length/3,u=d.extractPoints(t);let p=u.shape;const _=u.holes;Un.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,h=_.length;m<h;m++){const S=_[m];Un.isClockWise(S)===!0&&(_[m]=S.reverse())}const M=Un.triangulateShape(p,_);for(let m=0,h=_.length;m<h;m++){const S=_[m];p=p.concat(S)}for(let m=0,h=p.length;m<h;m++){const S=p[m];r.push(S.x,S.y,0),a.push(0,0,1),s.push(S.x,S.y)}for(let m=0,h=M.length;m<h;m++){const S=M[m],A=S[0]+f,x=S[1]+f,E=S[2]+f;n.push(A,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Ef(t,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const s=t[e.shapes[r]];n.push(s)}return new Lu(n,e.curveSegments)}}function Ef(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Du extends gt{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(s+o,Math.PI);let c=0;const d=[],f=new L,u=new L,p=[],_=[],M=[],m=[];for(let h=0;h<=n;h++){const S=[],A=h/n,x=s+A*o,E=e*Math.cos(x),b=Math.sqrt(e*e-E*E);let C=0;h===0&&s===0?C=.5/t:h===n&&l===Math.PI&&(C=-.5/t);for(let v=0;v<=t;v++){const T=v/t,R=r+T*a;f.x=-b*Math.cos(R),f.y=E,f.z=b*Math.sin(R),_.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),m.push(T+C,1-A),S.push(c++)}d.push(S)}for(let h=0;h<n;h++)for(let S=0;S<t;S++){const A=d[h][S+1],x=d[h][S],E=d[h+1][S],b=d[h+1][S+1];(h!==0||s>0)&&p.push(A,x,b),(h!==n-1||l<Math.PI)&&p.push(x,E,b)}this.setIndex(p),this.setAttribute("position",new qe(_,3)),this.setAttribute("normal",new qe(M,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Du(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Iu extends gt{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],d=[],f=[],u=new L,p=new L,_=new L;for(let M=0;M<=n;M++){const m=s+M/n*o;for(let h=0;h<=r;h++){const S=h/r*a;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),_.subVectors(p,u).normalize(),d.push(_.x,_.y,_.z),f.push(h/r),f.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=r;m++){const h=(r+1)*M+m-1,S=(r+1)*(M-1)+m-1,A=(r+1)*(M-1)+m,x=(r+1)*M+m;l.push(h,S,x),l.push(S,A,x)}this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Iu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Nu extends gt{constructor(e=new xu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};const s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const o=new L,l=new L,c=new ce;let d=new L;const f=[],u=[],p=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(p,2));function M(){for(let A=0;A<t;A++)m(A);m(a===!1?t:0),S(),h()}function m(A){d=e.getPointAt(A/t,d);const x=s.normals[A],E=s.binormals[A];for(let b=0;b<=r;b++){const C=b/r*Math.PI*2,v=Math.sin(C),T=-Math.cos(C);l.x=T*x.x+v*E.x,l.y=T*x.y+v*E.y,l.z=T*x.z+v*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,f.push(o.x,o.y,o.z)}}function h(){for(let A=1;A<=t;A++)for(let x=1;x<=r;x++){const E=(r+1)*(A-1)+(x-1),b=(r+1)*A+(x-1),C=(r+1)*A+x,v=(r+1)*(A-1)+x;_.push(E,b,v),_.push(b,C,v)}}function S(){for(let A=0;A<=t;A++)for(let x=0;x<=r;x++)c.x=A/t,c.y=x/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Nu(new Aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Xi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Kl(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Kl(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Vt(i){const e={};for(let t=0;t<i.length;t++){const n=Xi(i[t]);for(const r in n)e[r]=n[r]}return e}function Kl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Af(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Tf={clone:Xi,merge:Vt};var wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=Af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[n].value=new L().fromArray(r.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(r.value);break;case"m3":this.uniforms[n].value=new We().fromArray(r.value);break;case"m4":this.uniforms[n].value=new st().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Rf extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class po extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vv extends po{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pf extends Qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lf extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Df extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ms={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zl(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class If{constructor(e,t,n){const r=this;let a=!1,s=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,a===!1&&r.onStart!==void 0&&r.onStart(d,s,o),a=!0},this.itemEnd=function(d){s++,r.onProgress!==void 0&&r.onProgress(d,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){const f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=c.length;f<u;f+=2){const p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Nf=new If;class Bo{constructor(e){this.manager=e!==void 0?e:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Li=new WeakMap;class Uf extends Bo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,s=ms.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let f=Li.get(s);f===void 0&&(f=[],Li.set(s,f)),f.push({onLoad:t,onError:r})}return s}const o=yr("img");function l(){d(),t&&t(this);const f=Li.get(this)||[];for(let u=0;u<f.length;u++){const p=f[u];p.onLoad&&p.onLoad(this)}Li.delete(this),a.manager.itemEnd(e)}function c(f){d(),r&&r(f),ms.remove(`image:${e}`);const u=Li.get(this)||[];for(let p=0;p<u.length;p++){const _=u[p];_.onError&&_.onError(f)}Li.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ms.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}}class Hv extends Bo{constructor(e){super(e)}load(e,t,n,r){const a=new Dt,s=new Uf(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}}class zo extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ff extends zo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const gs=new st,$l=new L,Jl=new L;class Fu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Yt,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;$l.setFromMatrixPosition(e.matrixWorld),t.position.copy($l),Jl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gs,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sa=new L,oa=new qi,xn=new L;class Ou extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sa,oa,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,oa,xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sa,oa,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,oa,xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new L,Ql=new ce,jl=new ce;class kt extends Ou{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,Ql,jl),t.subVectors(jl,Ql)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Of extends Fu{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0}}class kf extends zo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ia extends Ou{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Bf extends Fu{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ec extends zo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Bf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Wv extends gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Di=-90,Ii=1;class zf extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new kt(Di,Ii,e,t);r.layers=this.layers,this.add(r);const a=new kt(Di,Ii,e,t);a.layers=this.layers,this.add(a);const s=new kt(Di,Ii,e,t);s.layers=this.layers,this.add(s);const o=new kt(Di,Ii,e,t);o.layers=this.layers,this.add(o);const l=new kt(Di,Ii,e,t);l.layers=this.layers,this.add(l);const c=new kt(Di,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,u,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Gf extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const tc=new st;class Vf{constructor(e,t,n=0,r=1/0){this.ray=new La(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new No,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tc),this}intersectObject(e,t=!0,n=[]){return mo(e,this,n,t),n.sort(nc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)mo(e[r],this,n,t);return n.sort(nc),n}}function nc(i,e){return i.distance-e.distance}function mo(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const a=i.children;for(let s=0,o=a.length;s<o;s++)mo(a[s],e,t,!0)}}const Zo=class Zo{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Zo.prototype.isMatrix2=!0;let ic=Zo;function rc(i,e,t,n){const r=Hf(n);switch(t){case eu:return i*e;case wo:return i*e/r.components*r.byteLength;case Pa:return i*e/r.components*r.byteLength;case pi:return i*e*2/r.components*r.byteLength;case Co:return i*e*2/r.components*r.byteLength;case tu:return i*e*3/r.components*r.byteLength;case Zt:return i*e*4/r.components*r.byteLength;case Ro:return i*e*4/r.components*r.byteLength;case ha:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Us:case Os:return Math.max(i,16)*Math.max(e,8)/4;case Ns:case Fs:return Math.max(i,8)*Math.max(e,8)/2;case ks:case Bs:case Gs:case Vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zs:case va:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xs:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qs:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ys:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ks:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zs:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $s:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Js:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qs:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case js:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ro:case ao:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oo:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xa:case co:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hf(i){switch(i){case Yt:case $c:return{byteLength:1,components:1};case xr:case Jc:case En:return{byteLength:2,components:1};case Ao:case To:return{byteLength:2,components:4};case gn:case Eo:case Kt:return{byteLength:4,components:1};case Qc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mo}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ku(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Wf(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const d=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,d);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){const _=f[u],M=f[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,f[u]=M)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){const M=f[p];i.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var Xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,Yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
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
#endif`,Qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Op=`#ifdef USE_ENVMAP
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Hp=`uniform sampler2D dfgLUT;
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
}`,Wp=`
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pm=`float getShadowMask() {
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
}`,Lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qm=`uniform sampler2D t2D;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,eg=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,dg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
}`,_g=`#define TOON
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
}`,vg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,bg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Xf,alphahash_pars_fragment:qf,alphamap_fragment:Yf,alphamap_pars_fragment:Kf,alphatest_fragment:Zf,alphatest_pars_fragment:$f,aomap_fragment:Jf,aomap_pars_fragment:Qf,batching_pars_vertex:jf,batching_vertex:ep,begin_vertex:tp,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:rp,bumpmap_pars_fragment:ap,clipping_planes_fragment:sp,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:up,color_pars_fragment:dp,color_pars_vertex:hp,color_vertex:fp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:_p,displacementmap_vertex:vp,emissivemap_fragment:xp,emissivemap_pars_fragment:Sp,colorspace_fragment:Mp,colorspace_pars_fragment:yp,envmap_fragment:bp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:Ap,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Op,envmap_vertex:wp,fog_vertex:Cp,fog_pars_vertex:Rp,fog_fragment:Pp,fog_pars_fragment:Lp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Up,lights_pars_begin:Fp,lights_toon_fragment:kp,lights_toon_pars_fragment:Bp,lights_phong_fragment:zp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:qp,lightprobes_pars_fragment:Yp,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Jp,map_fragment:Qp,map_pars_fragment:jp,map_particle_fragment:em,map_particle_pars_fragment:tm,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:rm,morphcolor_vertex:am,morphnormal_vertex:sm,morphtarget_pars_vertex:om,morphtarget_vertex:lm,normal_fragment_begin:cm,normal_fragment_maps:um,normal_pars_fragment:dm,normal_pars_vertex:hm,normal_vertex:fm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:vm,opaque_fragment:xm,packing:Sm,premultiplied_alpha_fragment:Mm,project_vertex:ym,dithering_fragment:bm,dithering_pars_fragment:Em,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Cm,shadowmap_vertex:Rm,shadowmask_pars_fragment:Pm,skinbase_vertex:Lm,skinning_pars_vertex:Dm,skinning_vertex:Im,skinnormal_vertex:Nm,specularmap_fragment:Um,specularmap_pars_fragment:Fm,tonemapping_fragment:Om,tonemapping_pars_fragment:km,transmission_fragment:Bm,transmission_pars_fragment:zm,uv_pars_fragment:Gm,uv_pars_vertex:Vm,uv_vertex:Hm,worldpos_vertex:Wm,background_vert:Xm,background_frag:qm,backgroundCube_vert:Ym,backgroundCube_frag:Km,cube_vert:Zm,cube_frag:$m,depth_vert:Jm,depth_frag:Qm,distance_vert:jm,distance_frag:eg,equirect_vert:tg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:rg,meshbasic_vert:ag,meshbasic_frag:sg,meshlambert_vert:og,meshlambert_frag:lg,meshmatcap_vert:cg,meshmatcap_frag:ug,meshnormal_vert:dg,meshnormal_frag:hg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:_g,meshtoon_frag:vg,points_vert:xg,points_frag:Sg,shadow_vert:Mg,shadow_frag:yg,sprite_vert:bg,sprite_frag:Eg},xe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Mn={basic:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Vt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Vt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Vt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Vt([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Vt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Vt([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Vt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Vt([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Vt([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Vt([xe.lights,xe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Mn.physical={uniforms:Vt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const la={r:0,b:0,g:0},Ag=new st,Bu=new We;Bu.set(-1,0,0,0,1,0,0,0,1);function Tg(i,e,t,n,r,a){const s=new Xe(0);let o=r===!0?0:1,l,c,d=null,f=0,u=null;function p(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){const x=S.backgroundBlurriness>0;A=e.get(A,x)}return A}function _(S){let A=!1;const x=p(S);x===null?m(s,o):x&&x.isColor&&(m(x,1),A=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,A){const x=p(A);x&&(x.isCubeTexture||x.mapping===Ra)?(c===void 0&&(c=new Et(new Yi(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Xi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bu),c.material.toneMapped=tt.getTransfer(x.colorSpace)!==ct,(d!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Et(new Da(2,2),new An({name:"BackgroundMaterial",uniforms:Xi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=tt.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,A){S.getRGB(la,Uu(i)),t.buffers.color.setClear(la.r,la.g,la.b,A,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,A=1){s.set(S),o=A,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(s,o)},render:_,addToRenderList:M,dispose:h}}function wg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let a=r,s=!1;function o(N,B,U,I,z){let q=!1;const K=f(N,I,U,B);a!==K&&(a=K,c(a.object)),q=p(N,I,U,z),q&&_(N,I,U,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(q||s)&&(s=!1,x(N,B,U,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function f(N,B,U,I){const z=I.wireframe===!0;let q=n[B.id];q===void 0&&(q={},n[B.id]=q);const K=N.isInstancedMesh===!0?N.id:0;let re=q[K];re===void 0&&(re={},q[K]=re);let W=re[U.id];W===void 0&&(W={},re[U.id]=W);let $=W[z];return $===void 0&&($=u(l()),W[z]=$),$}function u(N){const B=[],U=[],I=[];for(let z=0;z<t;z++)B[z]=0,U[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:I,object:N,attributes:{},index:null}}function p(N,B,U,I){const z=a.attributes,q=B.attributes;let K=0;const re=U.getAttributes();for(const W in re)if(re[W].location>=0){const te=z[W];let Te=q[W];if(Te===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Te=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Te=N.instanceColor)),te===void 0||te.attribute!==Te||Te&&te.data!==Te.data)return!0;K++}return a.attributesNum!==K||a.index!==I}function _(N,B,U,I){const z={},q=B.attributes;let K=0;const re=U.getAttributes();for(const W in re)if(re[W].location>=0){let te=q[W];te===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(te=N.instanceColor));const Te={};Te.attribute=te,te&&te.data&&(Te.data=te.data),z[W]=Te,K++}a.attributes=z,a.attributesNum=K,a.index=I}function M(){const N=a.newAttributes;for(let B=0,U=N.length;B<U;B++)N[B]=0}function m(N){h(N,0)}function h(N,B){const U=a.newAttributes,I=a.enabledAttributes,z=a.attributeDivisors;U[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),z[N]!==B&&(i.vertexAttribDivisor(N,B),z[N]=B)}function S(){const N=a.newAttributes,B=a.enabledAttributes;for(let U=0,I=B.length;U<I;U++)B[U]!==N[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function A(N,B,U,I,z,q,K){K===!0?i.vertexAttribIPointer(N,B,U,z,q):i.vertexAttribPointer(N,B,U,I,z,q)}function x(N,B,U,I){M();const z=I.attributes,q=U.getAttributes(),K=B.defaultAttributeValues;for(const re in q){const W=q[re];if(W.location>=0){let $=z[re];if($===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){const te=$.normalized,Te=$.itemSize,de=e.get($);if(de===void 0)continue;const Ke=de.buffer,Ge=de.type,je=de.bytesPerElement,Z=Ge===i.INT||Ge===i.UNSIGNED_INT||$.gpuType===Eo;if($.isInterleavedBufferAttribute){const J=$.data,pe=J.stride,Oe=$.offset;if(J.isInstancedInterleavedBuffer){for(let Me=0;Me<W.locationSize;Me++)h(W.location+Me,J.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Me=0;Me<W.locationSize;Me++)m(W.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let Me=0;Me<W.locationSize;Me++)A(W.location+Me,Te/W.locationSize,Ge,te,pe*je,(Oe+Te/W.locationSize*Me)*je,Z)}else{if($.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)h(W.location+J,$.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let J=0;J<W.locationSize;J++)m(W.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let J=0;J<W.locationSize;J++)A(W.location+J,Te/W.locationSize,Ge,te,Te*je,Te/W.locationSize*J*je,Z)}}else if(K!==void 0){const te=K[re];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(W.location,te);break;case 3:i.vertexAttrib3fv(W.location,te);break;case 4:i.vertexAttrib4fv(W.location,te);break;default:i.vertexAttrib1fv(W.location,te)}}}}S()}function E(){T();for(const N in n){const B=n[N];for(const U in B){const I=B[U];for(const z in I){const q=I[z];for(const K in q)d(q[K].object),delete q[K];delete I[z]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;const B=n[N.id];for(const U in B){const I=B[U];for(const z in I){const q=I[z];for(const K in q)d(q[K].object),delete q[K];delete I[z]}}delete n[N.id]}function C(N){for(const B in n){const U=n[B];for(const I in U){const z=U[I];if(z[N.id]===void 0)continue;const q=z[N.id];for(const K in q)d(q[K].object),delete q[K];delete z[N.id]}}}function v(N){for(const B in n){const U=n[B],I=N.isInstancedMesh===!0?N.id:0,z=U[I];if(z!==void 0){for(const q in z){const K=z[q];for(const re in K)d(K[re].object),delete K[re];delete z[q]}delete U[I],Object.keys(U).length===0&&delete n[B]}}}function T(){R(),s=!0,a!==r&&(a=r,c(a.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function Cg(i,e,t){let n;function r(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function s(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];t.update(u,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Rg(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(C){return!(C!==Zt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const v=C===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Yt&&C!==Kt&&!v&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(ze("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:x,maxSamples:E,samples:b}}function Pg(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new Dn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||r;return r=u,n=f.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,p){const _=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!r||_===null||_.length===0||a&&!m)a?d(null):c();else{const S=a?0:n,A=S*4;let x=h.clippingState||null;l.value=x,x=d(_,u,A,p);for(let E=0;E!==A;++E)x[E]=t[E];h.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,u,p,_){const M=f!==null?f.length:0;let m=null;if(M!==0){if(m=l.value,_!==!0||m===null){const h=p+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<h)&&(m=new Float32Array(h));for(let A=0,x=p;A!==M;++A,x+=4)s.copy(f[A]).applyMatrix4(S,o),s.normal.toArray(m,x),m[x+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}const Bi=4,Lg=6,Dg=20,Ig=256,ir=new Ia,ac=new Xe;let _s=null,vs=0,xs=0,Ss=!1;const Ng=new L,si=new L;class go{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){const{size:s=256,position:o=Ng}=a;_s=this._renderer.getRenderTarget(),vs=this._renderer.getActiveCubeFace(),xs=this._renderer.getActiveMipmapLevel(),Ss=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(_s,vs,xs),this._renderer.xr.enabled=Ss,e.scissorTest=!1,Ni(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fi||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_s=this._renderer.getRenderTarget(),vs=this._renderer.getActiveCubeFace(),xs=this._renderer.getActiveMipmapLevel(),Ss=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:En,format:Zt,colorSpace:Ma,depthBuffer:!1},r=sc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sc(e,t,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ug(a)),this._blurMaterial=Og(a,e,t),this._ggxMaterial=Fg(a,e,t)}return r}_compileMaterial(e){const t=new Et(new gt,e);this._renderer.compile(t,ir)}_sceneToCubeUV(e,t,n,r,a){const l=new kt(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(ac),f.toneMapping=bn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Et(new Yi,new cu({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,m=M.material;let h=!1;const S=e.background;S?S.isColor&&(m.color.copy(S),e.background=null,h=!0):(m.color.copy(ac),h=!0);for(let A=0;A<6;A++){const x=A%3;x===0?(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[A],a.y,a.z)):x===1?(l.up.set(0,0,c[A]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[A],a.z)):(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[A]));const E=this._cubeSize;Ni(r,x*E,A>2?E:0,E,E),f.setRenderTarget(r),h&&f.render(M,l),f.render(e,l)}f.toneMapping=p,f.autoClear=u,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===fi||e.mapping===Vi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oc());const a=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;Ni(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(s,ir)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[n];o.material=s;const l=s.uniforms,c=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-d*d),u=c*1.25,p=f*u,{_lodMax:_}=this,M=this._sizeLods[n],m=3*M*(n>_-Bi?n-_+Bi:0),h=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=_-t,Ni(a,m,h,3*M,2*M),r.setRenderTarget(a),r.render(o,ir),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=_-n,Ni(e,m,h,3*M,2*M),r.setRenderTarget(e),r.render(o,ir)}_blur(e,t,n,r){const a=this._pingPongRenderTarget,s=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,n,s),this._blurPass(a,e,n,n,s)}_blurPass(e,t,n,r,a){const s=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-n;const d=this._sizeLods[r],f=3*d*(r>this._lodMax-Bi?r-this._lodMax+Bi:0),u=4*(this._cubeSize-d);Ni(t,f,u,3*d,2*d),s.setRenderTarget(t),s.render(l,ir)}}function Ug(i){const e=[],t=[];let n=i;const r=i-Bi+1+Lg;for(let a=0;a<r;a++){const s=Math.pow(2,n);e.push(s);const o=1/(s-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,p=3,_=new Float32Array(p*u*f),M=new Float32Array(p*u*f);for(let h=0;h<f;h++){const S=h%3*2/3-1,A=h>2?0:-1,x=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];_.set(x,p*u*h);for(let E=0;E<u;E++){const b=d[E*2]*2-1,C=d[E*2+1]*2-1;h===0?si.set(1,C,b):h===1?si.set(-b,1,-C):h===2?si.set(-b,C,1):h===3?si.set(-1,C,-b):h===4?si.set(-b,-1,C):si.set(b,C,-1),si.toArray(M,(h*u+E)*p)}}const m=new gt;m.setAttribute("position",new jt(_,p)),m.setAttribute("outputDirection",new jt(M,p)),t.push(new Et(m,null)),n>Bi&&n--}return{lodMeshes:t,sizeLods:e}}function sc(i,e,t){const n=new fn(i,e,t);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ni(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Fg(i,e,t){return new An({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ig,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Na(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Og(i,e,t){return new An({name:"SphericalGaussianBlur",defines:{SAMPLES:Dg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Na(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function oc(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Na(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function lc(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Na(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class zu extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yi(5,5,5),a=new An({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Fn});a.uniforms.tEquirect.value=t;const s=new Et(r,a),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=Bt),new zf(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}function kg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,p=!1){return u==null?null:p?s(u):a(u)}function a(u){if(u&&u.isTexture){const p=u.mapping;if(p===Ba||p===za)if(e.has(u)){const _=e.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const M=new zu(_.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){const p=u.mapping,_=p===Ba||p===za,M=p===fi||p===Vi;if(_||M){let m=t.get(u);const h=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new go(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const S=u.image;return _&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new go(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,p){return p===Ba?u.mapping=fi:p===za&&(u.mapping=Vi),u}function l(u){let p=0;const _=6;for(let M=0;M<_;M++)u[M]!==void 0&&p++;return p===_}function c(u){const p=u.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function d(u){const p=u.target;p.removeEventListener("dispose",d);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function Bg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&zi("WebGLRenderer: "+n+" extension not supported."),r}}}function zg(i,e,t,n){const r={},a=new WeakMap;function s(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",s),delete r[u.id];const p=a.get(u);p&&(e.remove(p),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return r[u.id]===!0||(u.addEventListener("dispose",s),r[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(f){const u=[],p=f.index,_=f.attributes.position;let M=0;if(_===void 0)return;if(p!==null){const S=p.array;M=p.version;for(let A=0,x=S.length;A<x;A+=3){const E=S[A+0],b=S[A+1],C=S[A+2];u.push(E,b,b,C,C,E)}}else{const S=_.array;M=_.version;for(let A=0,x=S.length/3-1;A<x;A+=3){const E=A+0,b=A+1,C=A+2;u.push(E,b,b,C,C,E)}}const m=new(_.count>=65535?lu:ou)(u,1);m.version=M;const h=a.get(f);h&&e.remove(h),a.set(f,m)}function d(f){const u=a.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function Gg(i,e,t){let n;function r(f){n=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,u){i.drawElements(n,u,a,f*s),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,a,f*s,p),t.update(u,n,p))}function d(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,f,0,p);let M=0;for(let m=0;m<p;m++)M+=u[m];t.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Vg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:nt("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Hg(i,e,t){const n=new WeakMap,r=new _t;function a(s,o,l){const c=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let T=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let A=0;p===!0&&(A=1),_===!0&&(A=2),M===!0&&(A=3);let x=o.attributes.position.count*A,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*E*4*f),C=new iu(b,x,E,f);C.type=Kt,C.needsUpdate=!0;const v=A*4;for(let R=0;R<f;R++){const N=m[R],B=h[R],U=S[R],I=x*E*4*R;for(let z=0;z<N.count;z++){const q=z*v;p===!0&&(r.fromBufferAttribute(N,z),b[I+q+0]=r.x,b[I+q+1]=r.y,b[I+q+2]=r.z,b[I+q+3]=0),_===!0&&(r.fromBufferAttribute(B,z),b[I+q+4]=r.x,b[I+q+5]=r.y,b[I+q+6]=r.z,b[I+q+7]=0),M===!0&&(r.fromBufferAttribute(U,z),b[I+q+8]=r.x,b[I+q+9]=r.y,b[I+q+10]=r.z,b[I+q+11]=U.itemSize===4?r.w:1)}}u={count:f,texture:C,size:new ce(x,E)},n.set(o,u),o.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Wg(i,e,t,n,r){let a=new WeakMap;function s(c){const d=r.render.frame,f=c.geometry,u=e.get(c,f);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==d&&(p.update(),a.set(p,d))}return u}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const Xg={[Hc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[bo]:"ACES_FILMIC_TONE_MAPPING",[Yc]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function qg(i,e,t,n,r,a){const s=new fn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new gt;c.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new qe([0,2,0,0,2,0],2));const d=new Rf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Et(c,d),u=new Ia(-1,1,1,-1,0,1);let p=null,_=null,M=!1,m,h=null,S=[],A=!1;this.setSize=function(x,E){s.setSize(x,E),o!==null&&o.setSize(x,E),l!==null&&l.setSize(x,E);for(let b=0;b<S.length;b++){const C=S[b];C.setSize&&C.setSize(x,E)}},this.setEffects=function(x){S=x,A=S.length>0&&S[0].isRenderPass===!0;const E=s.width,b=s.height;S.length>0&&o===null&&(o=new fn(E,b,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new fn(E,b,{type:En,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<S.length;C++){const v=S[C];v.setSize&&v.setSize(E,b)}},this.begin=function(x,E){if(M||x.toneMapping===bn&&S.length===0)return!1;if(h=E,E!==null){const b=E.width,C=E.height;(s.width!==b||s.height!==C)&&this.setSize(b,C)}return A===!1&&x.setRenderTarget(s),m=x.toneMapping,x.toneMapping=bn,!0},this.hasRenderPass=function(){return A},this.end=function(x,E){x.toneMapping=m,M=!0;let b=s,C=o;for(let v=0;v<S.length;v++){const T=S[v];T.enabled!==!1&&(T.render(x,C,b,E),T.needsSwap!==!1&&(b=C,C=C===o?l:o))}if(p!==x.outputColorSpace||_!==x.toneMapping){p=x.outputColorSpace,_=x.toneMapping,d.defines={},tt.getTransfer(p)===ct&&(d.defines.SRGB_TRANSFER="");const v=Xg[_];v&&(d.defines[v]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,x.setRenderTarget(h),x.render(f,u),h=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const Gu=new Dt,_o=new Er(1,1),Vu=new iu,Hu=new mh,Wu=new uu,cc=[],uc=[],dc=new Float32Array(16),hc=new Float32Array(9),fc=new Float32Array(4);function Ki(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=cc[r];if(a===void 0&&(a=new Float32Array(r),cc[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ua(i,e){let t=uc[e];t===void 0&&(t=new Int32Array(e),uc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function Zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function $g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function Jg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;fc.set(n),i.uniformMatrix2fv(this.addr,!1,fc),Rt(t,n)}}function Qg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;hc.set(n),i.uniformMatrix3fv(this.addr,!1,hc),Rt(t,n)}}function jg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;dc.set(n),i.uniformMatrix4fv(this.addr,!1,dc),Rt(t,n)}}function e_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function i_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function r_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function s_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function l_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?(_o.compareFunction=t.isReversedDepthBuffer()?Lo:Po,a=_o):a=Gu,t.setTexture2D(e||a,r)}function c_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Hu,r)}function u_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Wu,r)}function d_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Vu,r)}function h_(i){switch(i){case 5126:return Yg;case 35664:return Kg;case 35665:return Zg;case 35666:return $g;case 35674:return Jg;case 35675:return Qg;case 35676:return jg;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return r_;case 36294:return a_;case 36295:return s_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}function f_(i,e){i.uniform1fv(this.addr,e)}function p_(i,e){const t=Ki(e,this.size,2);i.uniform2fv(this.addr,t)}function m_(i,e){const t=Ki(e,this.size,3);i.uniform3fv(this.addr,t)}function g_(i,e){const t=Ki(e,this.size,4);i.uniform4fv(this.addr,t)}function __(i,e){const t=Ki(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function v_(i,e){const t=Ki(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x_(i,e){const t=Ki(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S_(i,e){i.uniform1iv(this.addr,e)}function M_(i,e){i.uniform2iv(this.addr,e)}function y_(i,e){i.uniform3iv(this.addr,e)}function b_(i,e){i.uniform4iv(this.addr,e)}function E_(i,e){i.uniform1uiv(this.addr,e)}function A_(i,e){i.uniform2uiv(this.addr,e)}function T_(i,e){i.uniform3uiv(this.addr,e)}function w_(i,e){i.uniform4uiv(this.addr,e)}function C_(i,e,t){const n=this.cache,r=e.length,a=Ua(t,r);Ct(n,a)||(i.uniform1iv(this.addr,a),Rt(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=_o:s=Gu;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function R_(i,e,t){const n=this.cache,r=e.length,a=Ua(t,r);Ct(n,a)||(i.uniform1iv(this.addr,a),Rt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Hu,a[s])}function P_(i,e,t){const n=this.cache,r=e.length,a=Ua(t,r);Ct(n,a)||(i.uniform1iv(this.addr,a),Rt(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Wu,a[s])}function L_(i,e,t){const n=this.cache,r=e.length,a=Ua(t,r);Ct(n,a)||(i.uniform1iv(this.addr,a),Rt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Vu,a[s])}function D_(i){switch(i){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return __;case 35675:return v_;case 35676:return x_;case 5124:case 35670:return S_;case 35667:case 35671:return M_;case 35668:case 35672:return y_;case 35669:case 35673:return b_;case 5125:return E_;case 36294:return A_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}class I_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h_(t.type)}}class N_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D_(t.type)}}class U_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],n)}}}const Ms=/(\w+)(\])?(\[|\.)?/g;function pc(i,e){i.seq.push(e),i.map[e.id]=e}function F_(i,e,t){const n=i.name,r=n.length;for(Ms.lastIndex=0;;){const a=Ms.exec(n),s=Ms.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){pc(t,c===void 0?new I_(o,i,e):new N_(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new U_(o),pc(t,f)),t=f}}}class ga{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);F_(o,l,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function mc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const O_=37297;let k_=0;function B_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const gc=new We;function z_(i){tt._getMatrix(gc,tt.workingColorSpace,i);const e=`mat3( ${gc.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case ya:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _c(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+B_(i.getShaderSource(e),o)}else return a}function G_(i,e){const t=z_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const V_={[Hc]:"Linear",[Wc]:"Reinhard",[Xc]:"Cineon",[bo]:"ACESFilmic",[Yc]:"AgX",[Kc]:"Neutral",[qc]:"Custom"};function H_(i,e){const t=V_[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ca=new L;function W_(){tt.getLuminanceCoefficients(ca);const i=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function q_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function lr(i){return i!==""}function vc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(i){return i.replace(K_,$_)}const Z_=new Map;function $_(i,e){let t=Je[e];if(t===void 0){const n=Z_.get(e);if(n!==void 0)t=Je[n],ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return vo(t)}const J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sc(i){return i.replace(J_,Q_)}function Q_(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Mc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const j_={[ur]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function e0(i){return j_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const t0={[fi]:"ENVMAP_TYPE_CUBE",[Vi]:"ENVMAP_TYPE_CUBE",[Ra]:"ENVMAP_TYPE_CUBE_UV"};function n0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":t0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const i0={[Vi]:"ENVMAP_MODE_REFRACTION"};function r0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const a0={[yo]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};function s0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a0[i.combine]||"ENVMAP_BLENDING_NONE"}function o0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function l0(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=e0(t),c=n0(t),d=r0(t),f=s0(t),u=o0(t),p=X_(t),_=q_(a),M=r.createProgram();let m,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(lr).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(lr).join(`
`),h.length>0&&(h+=`
`)):(m=[Mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),h=[Mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bn?"#define TONE_MAPPING":"",t.toneMapping!==bn?Je.tonemapping_pars_fragment:"",t.toneMapping!==bn?H_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,G_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),s=vo(s),s=vc(s,t),s=xc(s,t),o=vo(o),o=vc(o,t),o=xc(o,t),s=Sc(s),o=Sc(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const A=S+m+s,x=S+h+o,E=mc(r,r.VERTEX_SHADER,A),b=mc(r,r.FRAGMENT_SHADER,x);r.attachShader(M,E),r.attachShader(M,b),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function C(N){if(i.debug.checkShaderErrors){const B=r.getProgramInfoLog(M)||"",U=r.getShaderInfoLog(E)||"",I=r.getShaderInfoLog(b)||"",z=B.trim(),q=U.trim(),K=I.trim();let re=!0,W=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,E,b);else{const $=_c(r,E,"vertex"),te=_c(r,b,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+$+`
`+te)}else z!==""?ze("WebGLProgram: Program Info Log:",z):(q===""||K==="")&&(W=!1);W&&(N.diagnostics={runnable:re,programLog:z,vertexShader:{log:q,prefix:m},fragmentShader:{log:K,prefix:h}})}r.deleteShader(E),r.deleteShader(b),v=new ga(r,M),T=Y_(r,M)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(M,O_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k_++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=b,this}let c0=0;class u0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new d0(e),t.set(e,n)),n}}class d0{constructor(e){this.id=c0++,this.code=e,this.usedTimes=0}}function h0(i){return i===pi||i===va||i===xa}function f0(i,e,t,n,r,a){const s=new No,o=new u0,l=new Set,c=[],d=new Map,f=n.logarithmicDepthBuffer;let u=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function M(v,T,R,N,B,U){const I=N.fog,z=B.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,re=e.get(v.envMap||q,K),W=re&&re.mapping===Ra?re.image.height:null,$=p[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&ze("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const te=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Te=te!==void 0?te.length:0;let de=0;z.morphAttributes.position!==void 0&&(de=1),z.morphAttributes.normal!==void 0&&(de=2),z.morphAttributes.color!==void 0&&(de=3);let Ke,Ge,je,Z;if($){const ft=Mn[$];Ke=ft.vertexShader,Ge=ft.fragmentShader}else{Ke=v.vertexShader,Ge=v.fragmentShader;const ft=o.getVertexShaderStage(v),ot=o.getFragmentShaderStage(v);o.update(v,ft,ot),je=ft.id,Z=ot.id}const J=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Oe=B.isInstancedMesh===!0,Me=B.isBatchedMesh===!0,Fe=!!v.map,it=!!v.matcap,ee=!!re,se=!!v.aoMap,oe=!!v.lightMap,le=!!v.bumpMap&&v.wireframe===!1,ue=!!v.normalMap,Re=!!v.displacementMap,Ne=!!v.emissiveMap,ke=!!v.metalnessMap,Ve=!!v.roughnessMap,D=v.anisotropy>0,rt=v.clearcoat>0,Ze=v.dispersion>0,w=v.retroreflectivity>0,g=v.iridescence>0,P=v.sheen>0,k=v.transmission>0,G=D&&!!v.anisotropyMap,ne=rt&&!!v.clearcoatMap,ie=rt&&!!v.clearcoatNormalMap,Y=rt&&!!v.clearcoatRoughnessMap,j=g&&!!v.iridescenceMap,fe=g&&!!v.iridescenceThicknessMap,Le=P&&!!v.sheenColorMap,me=P&&!!v.sheenRoughnessMap,ge=!!v.specularMap,Ie=!!v.specularColorMap,Be=!!v.specularIntensityMap,Ye=k&&!!v.transmissionMap,O=k&&!!v.thicknessMap,_e=!!v.gradientMap,Q=!!v.alphaMap,ve=v.alphaTest>0,be=!!v.alphaHash,ae=!!v.extensions;let Ue=bn;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ue=i.toneMapping);const Pe={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:Ke,fragmentShader:Ge,defines:v.defines,customVertexShaderID:je,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Me,batchingColor:Me&&B._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&B.instanceColor!==null,instancingMorph:Oe&&B.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:it,envMap:ee,envMapMode:ee&&re.mapping,envMapCubeUVHeight:W,aoMap:se,lightMap:oe,bumpMap:le,normalMap:ue,displacementMap:Re,emissiveMap:Ne,normalMapObjectSpace:ue&&v.normalMapType===Ud,normalMapTangentSpace:ue&&v.normalMapType===Sa,packedNormalMap:ue&&v.normalMapType===Sa&&h0(v.normalMap.format),metalnessMap:ke,roughnessMap:Ve,anisotropy:D,anisotropyMap:G,clearcoat:rt,clearcoatMap:ne,clearcoatNormalMap:ie,clearcoatRoughnessMap:Y,dispersion:Ze,retroreflection:w,iridescence:g,iridescenceMap:j,iridescenceThicknessMap:fe,sheen:P,sheenColorMap:Le,sheenRoughnessMap:me,specularMap:ge,specularColorMap:Ie,specularIntensityMap:Be,transmission:k,transmissionMap:Ye,thicknessMap:O,gradientMap:_e,opaque:v.transparent===!1&&v.blending===dr&&v.alphaToCoverage===!1,alphaMap:Q,alphaTest:ve,alphaHash:be,combine:v.combine,mapUv:Fe&&_(v.map.channel),aoMapUv:se&&_(v.aoMap.channel),lightMapUv:oe&&_(v.lightMap.channel),bumpMapUv:le&&_(v.bumpMap.channel),normalMapUv:ue&&_(v.normalMap.channel),displacementMapUv:Re&&_(v.displacementMap.channel),emissiveMapUv:Ne&&_(v.emissiveMap.channel),metalnessMapUv:ke&&_(v.metalnessMap.channel),roughnessMapUv:Ve&&_(v.roughnessMap.channel),anisotropyMapUv:G&&_(v.anisotropyMap.channel),clearcoatMapUv:ne&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ie&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:me&&_(v.sheenRoughnessMap.channel),specularMapUv:ge&&_(v.specularMap.channel),specularColorMapUv:Ie&&_(v.specularColorMap.channel),specularIntensityMapUv:Be&&_(v.specularIntensityMap.channel),transmissionMapUv:Ye&&_(v.transmissionMap.channel),thicknessMapUv:O&&_(v.thicknessMap.channel),alphaMapUv:Q&&_(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ue||D),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(Fe||Q),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:de,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:Ne&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===In,flipSided:v.side===Ht,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function m(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)T.push(R),T.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(h(T,v),S(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function h(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function S(v,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function A(v){const T=p[v.type];let R;if(T){const N=Mn[T];R=Tf.clone(N.uniforms)}else R=v.uniforms;return R}function x(v,T){let R=d.get(T);return R!==void 0?++R.usedTimes:(R=new l0(i,T,v,r),c.push(R),d.set(T,R)),R}function E(v){if(--v.usedTimes===0){const T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function C(){o.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:A,acquireProgram:x,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:C}}function p0(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,l){i.get(s)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function m0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bc(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,M,m,h){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:_,materialVariant:s(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:h},i[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=_,S.materialVariant=s(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=m,S.group=h),e++,S}function l(u,p,_,M,m,h,S){S.reversedDepth===!0&&(m=-m);const A=o(u,p,_,M,m,h);_.transmission>0?n.push(A):_.transparent===!0?r.push(A):t.push(A)}function c(u,p,_,M,m,h){const S=o(u,p,_,M,m,h);_.transmission>0?n.unshift(S):_.transparent===!0?r.unshift(S):t.unshift(S)}function d(u,p){t.length>1&&t.sort(u||m0),n.length>1&&n.sort(p||yc),r.length>1&&r.sort(p||yc)}function f(){for(let u=e,p=i.length;u<p;u++){const _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:l,unshift:c,finish:f,sort:d}}function g0(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new bc,i.set(n,[s])):r>=a.length?(s=new bc,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function _0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Xe};break;case"SpotLight":t={position:new L,direction:new L,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function v0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let x0=0;function S0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M0(i){const e=new _0,t=v0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const r=new L,a=new st,s=new st;function o(c){let d=0,f=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let p=0,_=0,M=0,m=0,h=0,S=0,A=0,x=0,E=0,b=0,C=0,v=0,T=0,R=0;c.sort(S0);for(let B=0,U=c.length;B<U;B++){const I=c[B],z=I.color,q=I.intensity,K=I.distance;let re=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===pi?re=I.shadow.map.texture:re=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=z.r*q,f+=z.g*q,u+=z.b*q;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],q);R++}else if(I.isSunLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const $=I.shadow,te=t.get(I);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[_]=te,n.sunShadowMap[_]=re;const Te=$.getViewportCount();for(let de=0;de<Te;de++)n.sunShadowMatrix[M+de]=$.getMatrix(de),n.sunShadowCascade[M+de]=$._cascadeData[de];M+=Te,_++}n.sun[p]=W,p++}else if(I.isDirectionalLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const $=I.shadow,te=t.get(I);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=W,m++}else if(I.isSpotLight){const W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(z).multiplyScalar(q),W.distance=K,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[S]=W;const $=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,$.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[S]=$.matrix,I.castShadow){const te=t.get(I);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=re,C++}S++}else if(I.isRectAreaLight){const W=e.get(I);W.color.copy(z).multiplyScalar(q),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=W,A++}else if(I.isPointLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const $=I.shadow,te=t.get(I);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,n.pointShadow[h]=te,n.pointShadowMap[h]=re,n.pointShadowMatrix[h]=I.shadow.matrix,b++}n.point[h]=W,h++}else if(I.isHemisphereLight){const W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(q),W.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[x]=W,x++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;const N=n.hash;(N.sunLength!==p||N.directionalLength!==m||N.pointLength!==h||N.spotLength!==S||N.rectAreaLength!==A||N.hemiLength!==x||N.numSunShadows!==_||N.numDirectionalShadows!==E||N.numPointShadows!==b||N.numSpotShadows!==C||N.numSpotMaps!==v||N.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=S,n.rectArea.length=A,n.point.length=h,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,N.sunLength=p,N.directionalLength=m,N.pointLength=h,N.spotLength=S,N.rectAreaLength=A,N.hemiLength=x,N.numSunShadows=_,N.numDirectionalShadows=E,N.numPointShadows=b,N.numSpotShadows=C,N.numSpotMaps=v,N.numLightProbes=R,n.version=x0++)}function l(c,d){let f=0,u=0,p=0,_=0,M=0,m=0;const h=d.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const x=c[S];if(x.isSunLight){const E=n.sun[f];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(h),f++}else if(x.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),u++}else if(x.isSpotLight){const E=n.spot[_];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),_++}else if(x.isRectAreaLight){const E=n.rectArea[M];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),s.identity(),a.copy(x.matrixWorld),a.premultiply(h),s.extractRotation(a),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),M++}else if(x.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),p++}else if(x.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(h),m++}}}return{setup:o,setupView:l,state:n}}function Ec(i){const e=new M0(i),t=[],n=[],r=[];function a(u){f.camera=u,t.length=0,n.length=0,r.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function l(u){r.push(u)}function c(){e.setup(t)}function d(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:c,setupLightsView:d,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function y0(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new Ec(i),e.set(r,[o])):a>=s.length?(o=new Ec(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E0=`uniform sampler2D shadow_pass;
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
}`,A0=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],T0=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Ac=new st,rr=new L,ys=new L;function w0(i,e,t){let n=new Hi;const r=new ce,a=new ce,s=new _t,o=new Lf,l=new Df,c={},d=t.maxTextureSize,f={[hi]:Ht,[Ht]:hi,[In]:In},u=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:b0,fragmentShader:E0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new gt;_.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Et(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let h=this.type;this.render=function(b,C,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===zc&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);const T=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Fn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const U=h!==this.type;U&&C.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=b.length;I<z;I++){const q=b[I],K=q.shadow;if(K===void 0){ze("WebGLShadowMap:",q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);const re=K.getFrameExtents();r.multiply(re),a.copy(K.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/re.x),r.x=a.x*re.x,K.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/re.y),r.y=a.y*re.y,K.mapSize.y=a.y));const W=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=W,K.map===null||U===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===sr){if(q.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new fn(r.x,r.y,{format:pi,type:En,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),K.map.texture.name=q.name+".shadowMap",K.map.depthTexture=new Er(r.x,r.y,Kt),K.map.depthTexture.name=q.name+".shadowMapDepth",K.map.depthTexture.format=kn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Lt,K.map.depthTexture.magFilter=Lt}else q.isPointLight?(K.map=new zu(r.x),K.map.depthTexture=new Wh(r.x,gn)):(K.map=new fn(r.x,r.y),K.map.depthTexture=new Er(r.x,r.y,gn)),K.map.depthTexture.name=q.name+".shadowMap",K.map.depthTexture.format=kn,this.type===ur?(K.map.depthTexture.compareFunction=W?Lo:Po,K.map.depthTexture.minFilter=Bt,K.map.depthTexture.magFilter=Bt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Lt,K.map.depthTexture.magFilter=Lt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);const $=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();q.isPointLight!==!0&&K.updateMatrices(q,v);for(let te=0;te<$;te++){const Te=K.getCamera(te);if(q.isPointLight){const de=K.camera,Ke=K.matrix,Ge=q.distance||de.far;Ge!==de.far&&(de.far=Ge,de.updateProjectionMatrix()),rr.setFromMatrixPosition(q.matrixWorld),de.position.copy(rr),ys.copy(de.position),ys.add(A0[te]),de.up.copy(T0[te]),de.lookAt(ys),de.updateMatrixWorld(),Ke.makeTranslation(-rr.x,-rr.y,-rr.z),Ac.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Ac,de.coordinateSystem,de.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,te),i.clear();else{te===0&&(i.setRenderTarget(K.map),i.clear());const de=K.getViewport(te);s.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),B.viewport(s)}n=K.getFrustum(te),x(C,v,Te,q,this.type)}K.isPointLightShadow!==!0&&this.type===sr&&S(K,v),K.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(T,R,N)};function S(b,C){const v=e.update(M);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new fn(r.x,r.y,{format:pi,type:En}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,v,u,M,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,v,p,M,null)}function A(b,C,v,T){let R=null;const N=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)R=N;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const B=R.uuid,U=C.uuid;let I=c[B];I===void 0&&(I={},c[B]=I);let z=I[U];z===void 0&&(z=R.clone(),I[U]=z,C.addEventListener("dispose",E)),R=z}if(R.visible=C.visible,R.wireframe=C.wireframe,T===sr?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:f[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const B=i.properties.get(R);B.light=v}return R}function x(b,C,v,T,R){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===sr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);const U=e.update(b),I=b.material;if(Array.isArray(I)){const z=U.groups;for(let q=0,K=z.length;q<K;q++){const re=z[q],W=I[re.materialIndex];if(W&&W.visible){const $=A(b,W,T,R);b.onBeforeShadow(i,b,C,v,U,$,re),i.renderBufferDirect(v,null,U,$,b,re),b.onAfterShadow(i,b,C,v,U,$,re)}}}else if(I.visible){const z=A(b,I,T,R);b.onBeforeShadow(i,b,C,v,U,z,null),i.renderBufferDirect(v,null,U,z,b,null),b.onAfterShadow(i,b,C,v,U,z,null)}}const B=b.children;for(let U=0,I=B.length;U<I;U++)x(B[U],C,v,T,R)}function E(b){b.target.removeEventListener("dispose",E);for(const v in c){const T=c[v],R=b.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function C0(i,e){function t(){let O=!1;const _e=new _t;let Q=null;const ve=new _t(0,0,0,0);return{setMask:function(be){Q!==be&&!O&&(i.colorMask(be,be,be,be),Q=be)},setLocked:function(be){O=be},setClear:function(be,ae,Ue,Pe,ft){ft===!0&&(be*=Pe,ae*=Pe,Ue*=Pe),_e.set(be,ae,Ue,Pe),ve.equals(_e)===!1&&(i.clearColor(be,ae,Ue,Pe),ve.copy(_e))},reset:function(){O=!1,Q=null,ve.set(-1,0,0,0)}}}function n(){let O=!1,_e=!1,Q=null,ve=null,be=null;return{setReversed:function(ae){if(_e!==ae){const Ue=e.get("EXT_clip_control");ae?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),_e=ae;const Pe=be;be=null,this.setClear(Pe)}},getReversed:function(){return _e},setTest:function(ae){ae?J(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(ae){Q!==ae&&!O&&(i.depthMask(ae),Q=ae)},setFunc:function(ae){if(_e&&(ae=Yd[ae]),ve!==ae){switch(ae){case As:i.depthFunc(i.NEVER);break;case Ts:i.depthFunc(i.ALWAYS);break;case ws:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Cs:i.depthFunc(i.EQUAL);break;case Rs:i.depthFunc(i.GEQUAL);break;case Ps:i.depthFunc(i.GREATER);break;case Ls:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=ae}},setLocked:function(ae){O=ae},setClear:function(ae){be!==ae&&(be=ae,_e&&(ae=1-ae),i.clearDepth(ae))},reset:function(){O=!1,Q=null,ve=null,be=null,_e=!1}}}function r(){let O=!1,_e=null,Q=null,ve=null,be=null,ae=null,Ue=null,Pe=null,ft=null;return{setTest:function(ot){O||(ot?J(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(ot){_e!==ot&&!O&&(i.stencilMask(ot),_e=ot)},setFunc:function(ot,en,_n){(Q!==ot||ve!==en||be!==_n)&&(i.stencilFunc(ot,en,_n),Q=ot,ve=en,be=_n)},setOp:function(ot,en,_n){(ae!==ot||Ue!==en||Pe!==_n)&&(i.stencilOp(ot,en,_n),ae=ot,Ue=en,Pe=_n)},setLocked:function(ot){O=ot},setClear:function(ot){ft!==ot&&(i.clearStencil(ot),ft=ot)},reset:function(){O=!1,_e=null,Q=null,ve=null,be=null,ae=null,Ue=null,Pe=null,ft=null}}}const a=new t,s=new n,o=new r,l=new WeakMap,c=new WeakMap;let d={},f={},u={},p=new WeakMap,_=[],M=null,m=!1,h=null,S=null,A=null,x=null,E=null,b=null,C=null,v=new Xe(0,0,0),T=0,R=!1,N=null,B=null,U=null,I=null,z=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,re=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(W)[1]),K=re>=1):W.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),K=re>=2);let $=null,te={};const Te=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Ke=new _t().fromArray(Te),Ge=new _t().fromArray(de);function je(O,_e,Q,ve){const be=new Uint8Array(4),ae=i.createTexture();i.bindTexture(O,ae),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Q;Ue++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(_e+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return ae}const Z={};Z[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),J(i.DEPTH_TEST),s.setFunc(vr),le(!1),ue(ll),J(i.CULL_FACE),se(Fn);function J(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function pe(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function Oe(O,_e){return u[O]!==_e?(i.bindFramebuffer(O,_e),u[O]=_e,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function Me(O,_e){let Q=_,ve=!1;if(O){Q=p.get(_e),Q===void 0&&(Q=[],p.set(_e,Q));const be=O.textures;if(Q.length!==be.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Ue=be.length;ae<Ue;ae++)Q[ae]=i.COLOR_ATTACHMENT0+ae;Q.length=be.length,ve=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ve=!0);ve&&i.drawBuffers(Q)}function Fe(O){return M!==O?(i.useProgram(O),M=O,!0):!1}const it={[Fi]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};it[gd]=i.MIN,it[_d]=i.MAX;const ee={[vd]:i.ZERO,[xd]:i.ONE,[Sd]:i.SRC_COLOR,[Gc]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[yd]:i.DST_ALPHA,[Md]:i.ONE_MINUS_SRC_COLOR,[Vc]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function se(O,_e,Q,ve,be,ae,Ue,Pe,ft,ot){if(O===Fn){m===!0&&(pe(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),O!==fd){if(O!==h||ot!==R){if((S!==Fi||E!==Fi)&&(i.blendEquation(i.FUNC_ADD),S=Fi,E=Fi),ot)switch(O){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.ONE,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",O);break}else switch(O){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ul:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",O);break}A=null,x=null,b=null,C=null,v.set(0,0,0),T=0,h=O,R=ot}return}be=be||_e,ae=ae||Q,Ue=Ue||ve,(_e!==S||be!==E)&&(i.blendEquationSeparate(it[_e],it[be]),S=_e,E=be),(Q!==A||ve!==x||ae!==b||Ue!==C)&&(i.blendFuncSeparate(ee[Q],ee[ve],ee[ae],ee[Ue]),A=Q,x=ve,b=ae,C=Ue),(Pe.equals(v)===!1||ft!==T)&&(i.blendColor(Pe.r,Pe.g,Pe.b,ft),v.copy(Pe),T=ft),h=O,R=!1}function oe(O,_e){O.side===In?pe(i.CULL_FACE):J(i.CULL_FACE);let Q=O.side===Ht;_e&&(Q=!Q),le(Q),O.blending===dr&&O.transparent===!1?se(Fn):se(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),a.setMask(O.colorWrite);const ve=O.stencilWrite;o.setTest(ve),ve&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ne(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(O){N!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),N=O)}function ue(O){O!==dd?(J(i.CULL_FACE),O!==B&&(O===ll?i.cullFace(i.BACK):O===hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),B=O}function Re(O){O!==U&&(K&&i.lineWidth(O),U=O)}function Ne(O,_e,Q){O?(J(i.POLYGON_OFFSET_FILL),(I!==_e||z!==Q)&&(I=_e,z=Q,s.getReversed()&&(_e=-_e),i.polygonOffset(_e,Q))):pe(i.POLYGON_OFFSET_FILL)}function ke(O){O?J(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function Ve(O){O===void 0&&(O=i.TEXTURE0+q-1),$!==O&&(i.activeTexture(O),$=O)}function D(O,_e,Q){Q===void 0&&($===null?Q=i.TEXTURE0+q-1:Q=$);let ve=te[Q];ve===void 0&&(ve={type:void 0,texture:void 0},te[Q]=ve),(ve.type!==O||ve.texture!==_e)&&($!==Q&&(i.activeTexture(Q),$=Q),i.bindTexture(O,_e||Z[O]),ve.type=O,ve.texture=_e)}function rt(){const O=te[$];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function w(){try{i.compressedTexImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function g(){try{i.texSubImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function P(){try{i.texSubImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function G(){try{i.compressedTexSubImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function ne(){try{i.texStorage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function ie(){try{i.texStorage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function Y(){try{i.texImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function j(){try{i.texImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function fe(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function Le(O,_e){f[O]!==_e&&(i.pixelStorei(O,_e),f[O]=_e)}function me(O){Ke.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ke.copy(O))}function ge(O){Ge.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Ge.copy(O))}function Ie(O,_e){let Q=c.get(_e);Q===void 0&&(Q=new WeakMap,c.set(_e,Q));let ve=Q.get(O);ve===void 0&&(ve=i.getUniformBlockIndex(_e,O.name),Q.set(O,ve))}function Be(O,_e){const ve=c.get(_e).get(O);l.get(_e)!==ve&&(i.uniformBlockBinding(_e,ve,O.__bindingPointIndex),l.set(_e,ve))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},$=null,te={},u={},p=new WeakMap,_=[],M=null,m=!1,h=null,S=null,A=null,x=null,E=null,b=null,C=null,v=new Xe(0,0,0),T=0,R=!1,N=null,B=null,U=null,I=null,z=null,Ke.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:J,disable:pe,bindFramebuffer:Oe,drawBuffers:Me,useProgram:Fe,setBlending:se,setMaterial:oe,setFlipSided:le,setCullFace:ue,setLineWidth:Re,setPolygonOffset:Ne,setScissorTest:ke,activeTexture:Ve,bindTexture:D,unbindTexture:rt,compressedTexImage2D:Ze,compressedTexImage3D:w,texImage2D:Y,texImage3D:j,pixelStorei:Le,getParameter:fe,updateUBOMapping:Ie,uniformBlockBinding:Be,texStorage2D:ne,texStorage3D:ie,texSubImage2D:g,texSubImage3D:P,compressedTexSubImage2D:k,compressedTexSubImage3D:G,scissor:me,viewport:ge,reset:Ye}}function R0(i,e,t,n,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,d=new WeakMap,f=new Set;let u;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(w,g){return _?new OffscreenCanvas(w,g):yr("canvas")}function m(w,g,P){let k=1;const G=Ze(w);if((G.width>P||G.height>P)&&(k=P/Math.max(G.width,G.height)),k<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ne=Math.floor(k*G.width),ie=Math.floor(k*G.height);u===void 0&&(u=M(ne,ie));const Y=g?M(ne,ie):u;return Y.width=ne,Y.height=ie,Y.getContext("2d").drawImage(w,0,0,ne,ie),ze("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+ne+"x"+ie+")."),Y}else return"data"in w&&ze("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),w;return w}function h(w){return w.generateMipmaps}function S(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(w,g,P,k,G,ne=!1){if(w!==null){if(i[w]!==void 0)return i[w];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ie;k&&(ie=e.get("EXT_texture_norm16"),ie||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=g;if(g===i.RED&&(P===i.FLOAT&&(Y=i.R32F),P===i.HALF_FLOAT&&(Y=i.R16F),P===i.UNSIGNED_BYTE&&(Y=i.R8),P===i.UNSIGNED_SHORT&&ie&&(Y=ie.R16_EXT),P===i.SHORT&&ie&&(Y=ie.R16_SNORM_EXT)),g===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(Y=i.R8UI),P===i.UNSIGNED_SHORT&&(Y=i.R16UI),P===i.UNSIGNED_INT&&(Y=i.R32UI),P===i.BYTE&&(Y=i.R8I),P===i.SHORT&&(Y=i.R16I),P===i.INT&&(Y=i.R32I)),g===i.RG&&(P===i.FLOAT&&(Y=i.RG32F),P===i.HALF_FLOAT&&(Y=i.RG16F),P===i.UNSIGNED_BYTE&&(Y=i.RG8),P===i.UNSIGNED_SHORT&&ie&&(Y=ie.RG16_EXT),P===i.SHORT&&ie&&(Y=ie.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(Y=i.RG8UI),P===i.UNSIGNED_SHORT&&(Y=i.RG16UI),P===i.UNSIGNED_INT&&(Y=i.RG32UI),P===i.BYTE&&(Y=i.RG8I),P===i.SHORT&&(Y=i.RG16I),P===i.INT&&(Y=i.RG32I)),g===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),P===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),P===i.UNSIGNED_INT&&(Y=i.RGB32UI),P===i.BYTE&&(Y=i.RGB8I),P===i.SHORT&&(Y=i.RGB16I),P===i.INT&&(Y=i.RGB32I)),g===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),P===i.UNSIGNED_INT&&(Y=i.RGBA32UI),P===i.BYTE&&(Y=i.RGBA8I),P===i.SHORT&&(Y=i.RGBA16I),P===i.INT&&(Y=i.RGBA32I)),g===i.RGB&&(P===i.UNSIGNED_SHORT&&ie&&(Y=ie.RGB16_EXT),P===i.SHORT&&ie&&(Y=ie.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),g===i.RGBA){const j=ne?ya:tt.getTransfer(G);P===i.FLOAT&&(Y=i.RGBA32F),P===i.HALF_FLOAT&&(Y=i.RGBA16F),P===i.UNSIGNED_BYTE&&(Y=j===ct?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&ie&&(Y=ie.RGBA16_EXT),P===i.SHORT&&ie&&(Y=ie.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function E(w,g){let P;return w?g===null||g===gn||g===Sr?P=i.DEPTH24_STENCIL8:g===Kt?P=i.DEPTH32F_STENCIL8:g===xr&&(P=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===gn||g===Sr?P=i.DEPTH_COMPONENT24:g===Kt?P=i.DEPTH_COMPONENT32F:g===xr&&(P=i.DEPTH_COMPONENT16),P}function b(w,g){return h(w)===!0||w.isFramebufferTexture&&w.minFilter!==Lt&&w.minFilter!==Bt?Math.log2(Math.max(g.width,g.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?g.mipmaps.length:1}function C(w){const g=w.target;g.removeEventListener("dispose",C),T(g),g.isVideoTexture&&d.delete(g),g.isHTMLTexture&&f.delete(g)}function v(w){const g=w.target;g.removeEventListener("dispose",v),N(g)}function T(w){const g=n.get(w);if(g.__webglInit===void 0)return;const P=w.source,k=p.get(P);if(k){const G=k[g.__cacheKey];G.usedTimes--,G.usedTimes===0&&R(w),Object.keys(k).length===0&&p.delete(P)}n.remove(w)}function R(w){const g=n.get(w);i.deleteTexture(g.__webglTexture);const P=w.source,k=p.get(P);delete k[g.__cacheKey],s.memory.textures--}function N(w){const g=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(g.__webglFramebuffer[k]))for(let G=0;G<g.__webglFramebuffer[k].length;G++)i.deleteFramebuffer(g.__webglFramebuffer[k][G]);else i.deleteFramebuffer(g.__webglFramebuffer[k]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[k])}else{if(Array.isArray(g.__webglFramebuffer))for(let k=0;k<g.__webglFramebuffer.length;k++)i.deleteFramebuffer(g.__webglFramebuffer[k]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let k=0;k<g.__webglColorRenderbuffer.length;k++)g.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[k]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const P=w.textures;for(let k=0,G=P.length;k<G;k++){const ne=n.get(P[k]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),s.memory.textures--),n.remove(P[k])}n.remove(w)}let B=0;function U(){B=0}function I(){return B}function z(w){B=w}function q(){const w=B;return w>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,w}function K(w){const g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function re(w,g){const P=n.get(w);if(w.isVideoTexture&&D(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&P.__version!==w.version){const k=w.image;if(k===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(P,w,g);return}}else w.isExternalTexture&&(P.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+g)}function W(w,g){const P=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){pe(P,w,g);return}else w.isExternalTexture&&(P.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+g)}function $(w,g){const P=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&P.__version!==w.version){pe(P,w,g);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+g)}function te(w,g){const P=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&P.__version!==w.version){Oe(P,w,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+g)}const Te={[Ds]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Is]:i.MIRRORED_REPEAT},de={[Lt]:i.NEAREST,[Id]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Ke={[Od]:i.NEVER,[Vd]:i.ALWAYS,[kd]:i.LESS,[Po]:i.LEQUAL,[Bd]:i.EQUAL,[Lo]:i.GEQUAL,[zd]:i.GREATER,[Gd]:i.NOTEQUAL};function Ge(w,g){if(g.type===Kt&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Bt||g.magFilter===Ga||g.magFilter===Lr||g.magFilter===ui||g.minFilter===Bt||g.minFilter===Ga||g.minFilter===Lr||g.minFilter===ui)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Te[g.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Te[g.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Te[g.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,de[g.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,de[g.minFilter]),g.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ke[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Lt||g.minFilter!==Lr&&g.minFilter!==ui||g.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const P=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function je(w,g){let P=!1;w.__webglInit===void 0&&(w.__webglInit=!0,g.addEventListener("dispose",C));const k=g.source;let G=p.get(k);G===void 0&&(G={},p.set(k,G));const ne=K(g);if(ne!==w.__cacheKey){G[ne]===void 0&&(G[ne]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,P=!0),G[ne].usedTimes++;const ie=G[w.__cacheKey];ie!==void 0&&(G[w.__cacheKey].usedTimes--,ie.usedTimes===0&&R(g)),w.__cacheKey=ne,w.__webglTexture=G[ne].texture}return P}function Z(w,g,P){return Math.floor(Math.floor(w/P)/g)}function J(w,g,P,k){const ne=w.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,P,k,g.data);else{ne.sort((Le,me)=>Le.start-me.start);let ie=0;for(let Le=1;Le<ne.length;Le++){const me=ne[ie],ge=ne[Le],Ie=me.start+me.count,Be=Z(ge.start,g.width,4),Ye=Z(me.start,g.width,4);ge.start<=Ie+1&&Be===Ye&&Z(ge.start+ge.count-1,g.width,4)===Be?me.count=Math.max(me.count,ge.start+ge.count-me.start):(++ie,ne[ie]=ge)}ne.length=ie+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Le=0,me=ne.length;Le<me;Le++){const ge=ne[Le],Ie=Math.floor(ge.start/4),Be=Math.ceil(ge.count/4),Ye=Ie%g.width,O=Math.floor(Ie/g.width),_e=Be,Q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ye,O,_e,Q,P,k,g.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function pe(w,g,P){let k=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(k=i.TEXTURE_3D);const G=je(w,g),ne=g.source;t.bindTexture(k,w.__webglTexture,i.TEXTURE0+P);const ie=n.get(ne);if(ne.version!==ie.__version||G===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const Q=tt.getPrimaries(tt.workingColorSpace),ve=g.colorSpace===Kn?null:tt.getPrimaries(g.colorSpace),be=g.colorSpace===Kn||Q===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let j=m(g.image,!1,r.maxTextureSize);j=rt(g,j);const fe=a.convert(g.format,g.colorSpace),Le=a.convert(g.type);let me=x(g.internalFormat,fe,Le,g.normalized,g.colorSpace,g.isVideoTexture);Ge(k,g);let ge;const Ie=g.mipmaps,Be=g.isVideoTexture!==!0,Ye=ie.__version===void 0||G===!0,O=ne.dataReady,_e=b(g,j);if(g.isDepthTexture)me=E(g.format===di,g.type),Ye&&(Be?t.texStorage2D(i.TEXTURE_2D,1,me,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,me,j.width,j.height,0,fe,Le,null));else if(g.isDataTexture)if(Ie.length>0){Be&&Ye&&t.texStorage2D(i.TEXTURE_2D,_e,me,Ie[0].width,Ie[0].height);for(let Q=0,ve=Ie.length;Q<ve;Q++)ge=Ie[Q],Be?O&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ge.width,ge.height,fe,Le,ge.data):t.texImage2D(i.TEXTURE_2D,Q,me,ge.width,ge.height,0,fe,Le,ge.data);g.generateMipmaps=!1}else Be?(Ye&&t.texStorage2D(i.TEXTURE_2D,_e,me,j.width,j.height),O&&J(g,j,fe,Le)):t.texImage2D(i.TEXTURE_2D,0,me,j.width,j.height,0,fe,Le,j.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Be&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,me,Ie[0].width,Ie[0].height,j.depth);for(let Q=0,ve=Ie.length;Q<ve;Q++)if(ge=Ie[Q],g.format!==Zt)if(fe!==null)if(Be){if(O)if(g.layerUpdates.size>0){const be=rc(ge.width,ge.height,g.format,g.type);for(const ae of g.layerUpdates){const Ue=ge.data.subarray(ae*be/ge.data.BYTES_PER_ELEMENT,(ae+1)*be/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ae,ge.width,ge.height,1,fe,Ue)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ge.width,ge.height,j.depth,fe,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,me,ge.width,ge.height,j.depth,0,ge.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ge.width,ge.height,j.depth,fe,Le,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,me,ge.width,ge.height,j.depth,0,fe,Le,ge.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Be&&Ye&&t.texStorage2D(i.TEXTURE_2D,_e,me,Ie[0].width,Ie[0].height);for(let Q=0,ve=Ie.length;Q<ve;Q++)ge=Ie[Q],g.format!==Zt?fe!==null?Be?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ge.width,ge.height,fe,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,me,ge.width,ge.height,0,ge.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?O&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ge.width,ge.height,fe,Le,ge.data):t.texImage2D(i.TEXTURE_2D,Q,me,ge.width,ge.height,0,fe,Le,ge.data)}else if(g.isDataArrayTexture)if(Be){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,me,j.width,j.height,j.depth),O)if(g.layerUpdates.size>0){const Q=rc(j.width,j.height,g.format,g.type);for(const ve of g.layerUpdates){const be=j.data.subarray(ve*Q/j.data.BYTES_PER_ELEMENT,(ve+1)*Q/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,j.width,j.height,1,fe,Le,be)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,Le,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,j.width,j.height,j.depth,0,fe,Le,j.data);else if(g.isData3DTexture)Be?(Ye&&t.texStorage3D(i.TEXTURE_3D,_e,me,j.width,j.height,j.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,Le,j.data)):t.texImage3D(i.TEXTURE_3D,0,me,j.width,j.height,j.depth,0,fe,Le,j.data);else if(g.isFramebufferTexture){if(Ye)if(Be)t.texStorage2D(i.TEXTURE_2D,_e,me,j.width,j.height);else{let Q=j.width,ve=j.height;for(let be=0;be<_e;be++)t.texImage2D(i.TEXTURE_2D,be,me,Q,ve,0,fe,Le,null),Q>>=1,ve>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){const Q=i.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),j.parentNode!==Q){Q.appendChild(j),f.add(g),Q.onpaint=ve=>{const be=ve.changedElements;for(const ae of f)be.includes(ae.image)&&(ae.needsUpdate=!0)},Q.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const be=i.RGBA,ae=i.RGBA,Ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,be,ae,Ue,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Be&&Ye){const Q=Ze(Ie[0]);t.texStorage2D(i.TEXTURE_2D,_e,me,Q.width,Q.height)}for(let Q=0,ve=Ie.length;Q<ve;Q++)ge=Ie[Q],Be?O&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,fe,Le,ge):t.texImage2D(i.TEXTURE_2D,Q,me,fe,Le,ge);g.generateMipmaps=!1}else if(Be){if(Ye){const Q=Ze(j);t.texStorage2D(i.TEXTURE_2D,_e,me,Q.width,Q.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Le,j)}else t.texImage2D(i.TEXTURE_2D,0,me,fe,Le,j);h(g)&&S(k),ie.__version=ne.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function Oe(w,g,P){if(g.image.length!==6)return;const k=je(w,g),G=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+P);const ne=n.get(G);if(G.version!==ne.__version||k===!0){t.activeTexture(i.TEXTURE0+P);const ie=tt.getPrimaries(tt.workingColorSpace),Y=g.colorSpace===Kn?null:tt.getPrimaries(g.colorSpace),j=g.colorSpace===Kn||ie===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const fe=g.isCompressedTexture||g.image[0].isCompressedTexture,Le=g.image[0]&&g.image[0].isDataTexture,me=[];for(let ae=0;ae<6;ae++)!fe&&!Le?me[ae]=m(g.image[ae],!0,r.maxCubemapSize):me[ae]=Le?g.image[ae].image:g.image[ae],me[ae]=rt(g,me[ae]);const ge=me[0],Ie=a.convert(g.format,g.colorSpace),Be=a.convert(g.type),Ye=x(g.internalFormat,Ie,Be,g.normalized,g.colorSpace),O=g.isVideoTexture!==!0,_e=ne.__version===void 0||k===!0,Q=G.dataReady;let ve=b(g,ge);Ge(i.TEXTURE_CUBE_MAP,g);let be;if(fe){O&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ye,ge.width,ge.height);for(let ae=0;ae<6;ae++){be=me[ae].mipmaps;for(let Ue=0;Ue<be.length;Ue++){const Pe=be[Ue];g.format!==Zt?Ie!==null?O?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,0,0,Pe.width,Pe.height,Ie,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,Ye,Pe.width,Pe.height,0,Pe.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,0,0,Pe.width,Pe.height,Ie,Be,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,Ye,Pe.width,Pe.height,0,Ie,Be,Pe.data)}}}else{if(be=g.mipmaps,O&&_e){be.length>0&&ve++;const ae=Ze(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ye,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Le){O?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,me[ae].width,me[ae].height,Ie,Be,me[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ye,me[ae].width,me[ae].height,0,Ie,Be,me[ae].data);for(let Ue=0;Ue<be.length;Ue++){const ft=be[Ue].image[ae].image;O?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,0,0,ft.width,ft.height,Ie,Be,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,Ye,ft.width,ft.height,0,Ie,Be,ft.data)}}else{O?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ie,Be,me[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ye,Ie,Be,me[ae]);for(let Ue=0;Ue<be.length;Ue++){const Pe=be[Ue];O?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,0,0,Ie,Be,Pe.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,Ye,Ie,Be,Pe.image[ae])}}}h(g)&&S(i.TEXTURE_CUBE_MAP),ne.__version=G.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function Me(w,g,P,k,G,ne){const ie=a.convert(P.format,P.colorSpace),Y=a.convert(P.type),j=x(P.internalFormat,ie,Y,P.normalized,P.colorSpace),fe=n.get(g),Le=n.get(P);if(Le.__renderTarget=g,!fe.__hasExternalTextures){const me=Math.max(1,g.width>>ne),ge=Math.max(1,g.height>>ne);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,ne,j,me,ge,g.depth,0,ie,Y,null):t.texImage2D(G,ne,j,me,ge,0,ie,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,G,Le.__webglTexture,0,ke(g)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,G,Le.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(w,g,P){if(i.bindRenderbuffer(i.RENDERBUFFER,w),g.depthBuffer){const k=g.depthTexture,G=k&&k.isDepthTexture?k.type:null,ne=E(g.stencilBuffer,G),ie=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(g),ne,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(g),ne,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ne,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,w)}else{const k=g.textures;for(let G=0;G<k.length;G++){const ne=k[G],ie=a.convert(ne.format,ne.colorSpace),Y=a.convert(ne.type),j=x(ne.internalFormat,ie,Y,ne.normalized,ne.colorSpace);Ve(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(g),j,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(g),j,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,j,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(w,g,P){const k=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const G=n.get(g.depthTexture);if(G.__renderTarget=g,(!G.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),k){if(G.__webglInit===void 0&&(G.__webglInit=!0,g.depthTexture.addEventListener("dispose",C)),G.__webglTexture===void 0){G.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,g.depthTexture);const fe=a.convert(g.depthTexture.format),Le=a.convert(g.depthTexture.type);let me;g.depthTexture.format===kn?me=i.DEPTH_COMPONENT24:g.depthTexture.format===di&&(me=i.DEPTH24_STENCIL8);for(let ge=0;ge<6;ge++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,g.width,g.height,0,fe,Le,null)}}else re(g.depthTexture,0);const ne=G.__webglTexture,ie=ke(g),Y=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,j=g.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===kn)Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Y,ne,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,j,Y,ne,0);else if(g.depthTexture.format===di)Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Y,ne,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,j,Y,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(w){const g=n.get(w),P=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){const k=w.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),k){const G=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,k.removeEventListener("dispose",G)};k.addEventListener("dispose",G),g.__depthDisposeCallback=G}g.__boundDepthTexture=k}if(w.depthTexture&&!g.__autoAllocateDepthBuffer)if(P)for(let k=0;k<6;k++)it(g.__webglFramebuffer[k],w,k);else{const k=w.texture.mipmaps;k&&k.length>0?it(g.__webglFramebuffer[0],w,0):it(g.__webglFramebuffer,w,0)}else if(P){g.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[k]),g.__webglDepthbuffer[k]===void 0)g.__webglDepthbuffer[k]=i.createRenderbuffer(),Fe(g.__webglDepthbuffer[k],w,!1);else{const G=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=g.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,ne)}}else{const k=w.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Fe(g.__webglDepthbuffer,w,!1);else{const G=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(w,g,P){const k=n.get(w);g!==void 0&&Me(k.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&ee(w)}function oe(w){const g=w.texture,P=n.get(w),k=n.get(g);w.addEventListener("dispose",v);const G=w.textures,ne=w.isWebGLCubeRenderTarget===!0,ie=G.length>1;if(ie||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=g.version,s.memory.textures++),ne){P.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(g.mipmaps&&g.mipmaps.length>0){P.__webglFramebuffer[Y]=[];for(let j=0;j<g.mipmaps.length;j++)P.__webglFramebuffer[Y][j]=i.createFramebuffer()}else P.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){P.__webglFramebuffer=[];for(let Y=0;Y<g.mipmaps.length;Y++)P.__webglFramebuffer[Y]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(ie)for(let Y=0,j=G.length;Y<j;Y++){const fe=n.get(G[Y]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),s.memory.textures++)}if(w.samples>0&&Ve(w)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Y=0;Y<G.length;Y++){const j=G[Y];P.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[Y]);const fe=a.convert(j.format,j.colorSpace),Le=a.convert(j.type),me=x(j.internalFormat,fe,Le,j.normalized,j.colorSpace,w.isXRRenderTarget===!0),ge=ke(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,P.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(P.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,g);for(let Y=0;Y<6;Y++)if(g.mipmaps&&g.mipmaps.length>0)for(let j=0;j<g.mipmaps.length;j++)Me(P.__webglFramebuffer[Y][j],w,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,j);else Me(P.__webglFramebuffer[Y],w,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);h(g)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){for(let Y=0,j=G.length;Y<j;Y++){const fe=G[Y],Le=n.get(fe);let me=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(me=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Le.__webglTexture),Ge(me,fe),Me(P.__webglFramebuffer,w,fe,i.COLOR_ATTACHMENT0+Y,me,0),h(fe)&&S(me)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,k.__webglTexture),Ge(Y,g),g.mipmaps&&g.mipmaps.length>0)for(let j=0;j<g.mipmaps.length;j++)Me(P.__webglFramebuffer[j],w,g,i.COLOR_ATTACHMENT0,Y,j);else Me(P.__webglFramebuffer,w,g,i.COLOR_ATTACHMENT0,Y,0);h(g)&&S(Y),t.unbindTexture()}w.depthBuffer&&ee(w)}function le(w){const g=w.textures;for(let P=0,k=g.length;P<k;P++){const G=g[P];if(h(G)){const ne=A(w),ie=n.get(G).__webglTexture;t.bindTexture(ne,ie),S(ne),t.unbindTexture()}}}const ue=[],Re=[];function Ne(w){if(w.samples>0){if(Ve(w)===!1){const g=w.textures,P=w.width,k=w.height;let G=i.COLOR_BUFFER_BIT;const ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(w),Y=g.length>1;if(Y)for(let fe=0;fe<g.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer);const j=w.texture.mipmaps;j&&j.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let fe=0;fe<g.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[fe]);const Le=n.get(g[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,P,k,0,0,P,k,G,i.NEAREST),l===!0&&(ue.length=0,Re.length=0,ue.push(i.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(ue.push(ne),Re.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let fe=0;fe<g.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ie.__webglColorRenderbuffer[fe]);const Le=n.get(g[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const g=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ke(w){return Math.min(r.maxSamples,w.samples)}function Ve(w){const g=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function D(w){const g=s.render.frame;d.get(w)!==g&&(d.set(w,g),w.update())}function rt(w,g){const P=w.colorSpace,k=w.format,G=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||P!==Ma&&P!==Kn&&(tt.getTransfer(P)===ct?(k!==Zt||G!==Yt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",P)),g}function Ze(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=U,this.getTextureUnits=I,this.setTextureUnits=z,this.setTexture2D=re,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=te,this.rebindTextures=se,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function P0(i,e){function t(n,r=Kn){let a;const s=tt.getTransfer(r);if(n===Yt)return i.UNSIGNED_BYTE;if(n===Ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===To)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===Jc)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===Eo)return i.INT;if(n===gn)return i.UNSIGNED_INT;if(n===Kt)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===tu)return i.RGB;if(n===Zt)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===pi)return i.RG;if(n===Co)return i.RG_INTEGER;if(n===Ro)return i.RGBA_INTEGER;if(n===ha||n===fa||n===pa||n===ma)if(s===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ha)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ha)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ns||n===Us||n===Fs||n===Os)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ns)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Us)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fs)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Os)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ks||n===Bs||n===zs||n===Gs||n===Vs||n===va||n===Hs)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ks||n===Bs)return s===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===zs)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gs)return a.COMPRESSED_R11_EAC;if(n===Vs)return a.COMPRESSED_SIGNED_R11_EAC;if(n===va)return a.COMPRESSED_RG11_EAC;if(n===Hs)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ws||n===Xs||n===qs||n===Ys||n===Ks||n===Zs||n===$s||n===Js||n===Qs||n===js||n===eo||n===to||n===no||n===io)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ws)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xs)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qs)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ys)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ks)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zs)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$s)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Js)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qs)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===js)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===to)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===no)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===io)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===ao||n===so)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===ro)return s===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ao)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===so)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oo||n===lo||n===xa||n===co)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===oo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===co)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const L0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D0=`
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

}`;class I0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new du(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new An({vertexShader:L0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Da(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N0 extends gi{constructor(e,t){super();const n=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",m=new I0,h={},S=t.getContextAttributes();let A=null,x=null;const E=[],b=[],C=new ce;let v=null,T=null;const R=new kt;R.viewport=new _t;const N=new kt;N.viewport=new _t;const B=[R,N],U=new Gf;let I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let J=E[Z];return J===void 0&&(J=new Ka,E[Z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Z){let J=E[Z];return J===void 0&&(J=new Ka,E[Z]=J),J.getGripSpace()},this.getHand=function(Z){let J=E[Z];return J===void 0&&(J=new Ka,E[Z]=J),J.getHandSpace()};function q(Z){const J=b.indexOf(Z.inputSource);if(J===-1)return;const pe=E[J];pe!==void 0&&(pe.update(Z.inputSource,Z.frame,c||s),pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function K(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",re);for(let Z=0;Z<E.length;Z++){const J=b[Z];J!==null&&(b[Z]=null,E[Z].disconnect(J))}I=null,z=null,m.reset();for(const Z in h)delete h[Z];if(e.setRenderTarget(A),p=null,u=null,f=null,r=null,x=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(C.width,C.height,!1),T!==null){const Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",K),r.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(C),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Oe=null,Me=null;S.depth&&(Me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=S.stencil?di:kn,Oe=S.stencil?Sr:gn);const Fe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};f=this.getBinding(),u=f.createProjectionLayer(Fe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new fn(u.textureWidth,u.textureHeight,{format:Zt,type:Yt,depthTexture:new Er(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new fn(p.framebufferWidth,p.framebufferHeight,{format:Zt,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),je.setContext(r),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(Z){for(let J=0;J<Z.removed.length;J++){const pe=Z.removed[J],Oe=b.indexOf(pe);Oe>=0&&(b[Oe]=null,E[Oe].disconnect(pe))}for(let J=0;J<Z.added.length;J++){const pe=Z.added[J];let Oe=b.indexOf(pe);if(Oe===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=b.length){b.push(pe),Oe=Fe;break}else if(b[Fe]===null){b[Fe]=pe,Oe=Fe;break}if(Oe===-1)break}const Me=E[Oe];Me&&Me.connect(pe)}}const W=new L,$=new L;function te(Z,J,pe){W.setFromMatrixPosition(J.matrixWorld),$.setFromMatrixPosition(pe.matrixWorld);const Oe=W.distanceTo($),Me=J.projectionMatrix.elements,Fe=pe.projectionMatrix.elements,it=Me[14]/(Me[10]-1),ee=Me[14]/(Me[10]+1),se=(Me[9]+1)/Me[5],oe=(Me[9]-1)/Me[5],le=(Me[8]-1)/Me[0],ue=(Fe[8]+1)/Fe[0],Re=it*le,Ne=it*ue,ke=Oe/(-le+ue),Ve=ke*-le;if(J.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ve),Z.translateZ(ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Me[10]===-1)Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const D=it+ke,rt=ee+ke,Ze=Re-Ve,w=Ne+(Oe-Ve),g=se*ee/rt*D,P=oe*ee/rt*D;Z.projectionMatrix.makePerspective(Ze,w,g,P,D,rt),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Te(Z,J){J===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(J.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let J=Z.near,pe=Z.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),U.near=N.near=R.near=J,U.far=N.far=R.far=pe,(I!==U.near||z!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,z=U.far),U.layers.mask=Z.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;const Oe=Z.parent,Me=U.cameras;Te(U,Oe);for(let Fe=0;Fe<Me.length;Fe++)Te(Me[Fe],Oe);Me.length===2?te(U,R,N):U.projectionMatrix.copy(R.projectionMatrix),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),de(Z,U,Oe)};function de(Z,J,pe){pe===null?Z.matrix.copy(J.matrixWorld):(Z.matrix.copy(pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(J.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=br*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return h[Z]};let Ke=null;function Ge(Z,J){if(d=J.getViewerPose(c||s),_=J,d!==null){const pe=d.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Oe=!1;pe.length!==U.cameras.length&&(U.cameras.length=0,Oe=!0);for(let ee=0;ee<pe.length;ee++){const se=pe[ee];let oe=null;if(p!==null)oe=p.getViewport(se);else{const ue=f.getViewSubImage(u,se);oe=ue.viewport,ee===0&&(e.setRenderTargetTextures(x,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(x))}let le=B[ee];le===void 0&&(le=new kt,le.layers.enable(ee),le.viewport=new _t,B[ee]=le),le.matrix.fromArray(se.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(se.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(oe.x,oe.y,oe.width,oe.height),ee===0&&(U.matrix.copy(le.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Oe===!0&&U.cameras.push(le)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=n.getBinding();const ee=f.getDepthInformation(pe[0]);ee&&ee.isValid&&ee.texture&&m.init(ee,r.renderState)}if(Me&&Me.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let ee=0;ee<pe.length;ee++){const se=pe[ee].camera;if(se){let oe=h[se];oe||(oe=new du,h[se]=oe);const le=f.getCameraImage(se);oe.sourceTexture=le}}}}for(let pe=0;pe<E.length;pe++){const Oe=b[pe],Me=E[pe];Oe!==null&&Me!==void 0&&Me.update(Oe,J,c||s)}Ke&&Ke(Z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),_=null}const je=new ku;je.setAnimationLoop(Ge),this.setAnimationLoop=function(Z){Ke=Z},this.dispose=function(){}}}const U0=new st,Xu=new We;Xu.set(-1,0,0,0,1,0,0,0,1);function F0(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Uu(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,S,A,x){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(m,h):h.isMeshLambertMaterial?(a(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(m,h),f(m,h)):h.isMeshPhongMaterial?(a(m,h),d(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(m,h),u(m,h),h.isMeshPhysicalMaterial&&p(m,h,x)):h.isMeshMatcapMaterial?(a(m,h),_(m,h)):h.isMeshDepthMaterial?a(m,h):h.isMeshDistanceMaterial?(a(m,h),M(m,h)):h.isMeshNormalMaterial?a(m,h):h.isLineBasicMaterial?(s(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,S,A):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Ht&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Ht&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const S=e.get(h),A=S.envMap,x=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(x)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xu),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function s(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,S,A){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*S,m.scale.value=A*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,S){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ht&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function M(m,h){const S=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function O0(i,e,t,n){let r={},a={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,E){const b=E.program;n.uniformBlockBinding(x,b)}function c(x,E){let b=r[x.id];b===void 0&&(m(x),b=d(x),r[x.id]=b,x.addEventListener("dispose",S));const C=E.program;n.updateUBOMapping(x,C);const v=e.render.frame;a[x.id]!==v&&(u(x),a[x.id]=v)}function d(x){const E=f();x.__bindingPointIndex=E;const b=i.createBuffer(),C=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function f(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const E=r[x.id],b=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,T=b.length;v<T;v++){const R=b[v];if(Array.isArray(R))for(let N=0,B=R.length;N<B;N++)p(R[N],v,N,C);else p(R,v,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,E,b,C){if(M(x,E,b,C)===!0){const v=x.__offset,T=x.value;if(Array.isArray(T)){let R=0;for(let N=0;N<T.length;N++){const B=T[N],U=h(B);_(B,x.__data,R),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(R+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(T,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function _(x,E,b){typeof x=="number"||typeof x=="boolean"?E[0]=x:x.isMatrix3?(E[0]=x.elements[0],E[1]=x.elements[1],E[2]=x.elements[2],E[3]=0,E[4]=x.elements[3],E[5]=x.elements[4],E[6]=x.elements[5],E[7]=0,E[8]=x.elements[6],E[9]=x.elements[7],E[10]=x.elements[8],E[11]=0):ArrayBuffer.isView(x)?E.set(new x.constructor(x.buffer,x.byteOffset,E.length)):x.toArray(E,b)}function M(x,E,b,C){const v=x.value,T=E+"_"+b;if(C[T]===void 0)return typeof v=="number"||typeof v=="boolean"?C[T]=v:ArrayBuffer.isView(v)?C[T]=v.slice():C[T]=v.clone(),!0;{const R=C[T];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return C[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(x){const E=x.uniforms;let b=0;const C=16;for(let T=0,R=E.length;T<R;T++){const N=Array.isArray(E[T])?E[T]:[E[T]];for(let B=0,U=N.length;B<U;B++){const I=N[B],z=Array.isArray(I.value)?I.value:[I.value];for(let q=0,K=z.length;q<K;q++){const re=z[q],W=h(re),$=b%C,te=$%W.boundary,Te=$+te;b+=te,Te!==0&&C-Te<W.storage&&(b+=C-Te),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=W.storage}}}const v=b%C;return v>0&&(b+=C-v),x.__size=b,x.__cache={},this}function h(x){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",x),E}function S(x){const E=x.target;E.removeEventListener("dispose",S);const b=s.indexOf(E.__bindingPointIndex);s.splice(b,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete a[E.id]}function A(){for(const x in r)i.deleteBuffer(r[x]);s=[],r={},a={}}return{bind:l,update:c,dispose:A}}const k0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Sn=null;function B0(){return Sn===null&&(Sn=new pr(k0,16,16,pi,En),Sn.name="DFG_LUT",Sn.minFilter=Bt,Sn.magFilter=Bt,Sn.wrapS=Nn,Sn.wrapT=Nn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}class z0{constructor(e={}){const{canvas:t=Xd(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Yt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=s;const M=p,m=new Set([Ro,Co,Pa]),h=new Set([Yt,gn,xr,Sr,Ao,To]),S=new Uint32Array(4),A=new Int32Array(4),x=new L;let E=null,b=null;const C=[],v=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,B=null,U=null,I=null,z=null;this._outputColorSpace=Qt;let q=0,K=0,re=null,W=-1,$=null;const te=new _t,Te=new _t;let de=null;const Ke=new Xe(0);let Ge=0,je=t.width,Z=t.height,J=1,pe=null,Oe=null;const Me=new _t(0,0,je,Z),Fe=new _t(0,0,je,Z);let it=!1;const ee=new Hi;let se=!1,oe=!1;const le=new st,ue=new L,Re=new _t,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ke=!1;function Ve(){return re===null?J:1}let D=n;function rt(y,F){return t.getContext(y,F)}let Ze,w,g,P,k,G,ne,ie,Y,j,fe,Le,me,ge,Ie,Be,Ye,O,_e,Q,ve,be,ae;try{const y={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mo}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",en,!1),D===null){const F="webgl2";if(D=rt(F,y),D===null)throw rt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(y){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",en,!1),nt("WebGLRenderer: "+y.message),y}function Ue(){Ze=new Bg(D),Ze.init(),ve=new P0(D,Ze),w=new Rg(D,Ze,e,ve),g=new C0(D,Ze),w.reversedDepthBuffer&&u&&g.buffers.depth.setReversed(!0),U=D.createFramebuffer(),I=D.createFramebuffer(),z=D.createFramebuffer(),P=new Vg(D),k=new p0,G=new R0(D,Ze,g,k,w,ve,P),ne=new kg(R),ie=new Wf(D),be=new wg(D,ie),Y=new zg(D,ie,P,be),j=new Wg(D,Y,ie,be,P),O=new Hg(D,w,G),Ie=new Pg(k),fe=new f0(R,ne,Ze,w,be,Ie),Le=new F0(R,k),me=new g0,ge=new y0(Ze),Ye=new Tg(R,ne,g,j,_,l),Be=new w0(R,j,w),ae=new O0(D,P,w,g),_e=new Cg(D,Ze,P),Q=new Gg(D,Ze,P),P.programs=fe.programs,R.capabilities=w,R.extensions=Ze,R.properties=k,R.renderLists=me,R.shadowMap=Be,R.state=g,R.info=P}M!==Yt&&(T=new qg(M,t.width,t.height,o,r,a));const Pe=new N0(R,D);this.xr=Pe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const y=Ze.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ze.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(y){y!==void 0&&(J=y,this.setSize(je,Z,!1))},this.getSize=function(y){return y.set(je,Z)},this.setSize=function(y,F,X=!0){if(Pe.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}je=y,Z=F,t.width=Math.floor(y*J),t.height=Math.floor(F*J),X===!0&&(t.style.width=y+"px",t.style.height=F+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(je*J,Z*J).floor()},this.setDrawingBufferSize=function(y,F,X){je=y,Z=F,J=X,t.width=Math.floor(y*X),t.height=Math.floor(F*X),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(M===Yt){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(te)},this.getViewport=function(y){return y.copy(Me)},this.setViewport=function(y,F,X,V){y.isVector4?Me.set(y.x,y.y,y.z,y.w):Me.set(y,F,X,V),g.viewport(te.copy(Me).multiplyScalar(J).round())},this.getScissor=function(y){return y.copy(Fe)},this.setScissor=function(y,F,X,V){y.isVector4?Fe.set(y.x,y.y,y.z,y.w):Fe.set(y,F,X,V),g.scissor(Te.copy(Fe).multiplyScalar(J).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(y){g.setScissorTest(it=y)},this.setOpaqueSort=function(y){pe=y},this.setTransparentSort=function(y){Oe=y},this.getClearColor=function(y){return y.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,X=!0){let V=0;if(y){let H=!1;if(re!==null){const ye=re.texture.format;H=m.has(ye)}if(H){const ye=re.texture.type,Ae=h.has(ye),Se=Ye.getClearColor(),we=Ye.getClearAlpha(),De=Se.r,$e=Se.g,et=Se.b;Ae?(S[0]=De,S[1]=$e,S[2]=et,S[3]=we,D.clearBufferuiv(D.COLOR,0,S)):(A[0]=De,A[1]=$e,A[2]=et,A[3]=we,D.clearBufferiv(D.COLOR,0,A))}else V|=D.COLOR_BUFFER_BIT}F&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",en,!1),Ye.dispose(),me.dispose(),ge.dispose(),k.dispose(),ne.dispose(),j.dispose(),be.dispose(),ae.dispose(),fe.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Jo),Pe.removeEventListener("sessionend",Qo),jn.stop()};function ft(y){y.preventDefault(),pl("WebGLRenderer: Context Lost."),N=!0}function ot(){pl("WebGLRenderer: Context Restored."),N=!1;const y=P.autoReset,F=Be.enabled,X=Be.autoUpdate,V=Be.needsUpdate,H=Be.type;Ue(),P.autoReset=y,Be.enabled=F,Be.autoUpdate=X,Be.needsUpdate=V,Be.type=H}function en(y){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function _n(y){const F=y.target;F.removeEventListener("dispose",_n),td(F)}function td(y){nd(y),k.remove(y)}function nd(y){const F=k.get(y).programs;F!==void 0&&(F.forEach(function(X){fe.releaseProgram(X)}),y.isShaderMaterial&&fe.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,X,V,H,ye){F===null&&(F=Ne);const Ae=H.isMesh&&H.matrixWorld.determinantAffine()<0,Se=ad(y,F,X,V,H);g.setMaterial(V,Ae);let we=X.index,De=1;if(V.wireframe===!0){if(we=Y.getWireframeAttribute(X),we===void 0)return;De=2}const $e=X.drawRange,et=X.attributes.position;let Ce=$e.start*De,lt=($e.start+$e.count)*De;ye!==null&&(Ce=Math.max(Ce,ye.start*De),lt=Math.min(lt,(ye.start+ye.count)*De)),we!==null?(Ce=Math.max(Ce,0),lt=Math.min(lt,we.count)):et!=null&&(Ce=Math.max(Ce,0),lt=Math.min(lt,et.count));const yt=lt-Ce;if(yt<0||yt===1/0)return;be.setup(H,V,Se,X,we);let mt,ht=_e;if(we!==null&&(mt=ie.get(we),ht=Q,ht.setIndex(mt)),H.isMesh)V.wireframe===!0?(g.setLineWidth(V.wireframeLinewidth*Ve()),ht.setMode(D.LINES)):ht.setMode(D.TRIANGLES);else if(H.isLine){let It=V.linewidth;It===void 0&&(It=1),g.setLineWidth(It*Ve()),H.isLineSegments?ht.setMode(D.LINES):H.isLineLoop?ht.setMode(D.LINE_LOOP):ht.setMode(D.LINE_STRIP)}else H.isPoints?ht.setMode(D.POINTS):H.isSprite&&ht.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))ht.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const It=H._multiDrawStarts,Ee=H._multiDrawCounts,zt=H._multiDrawCount,at=we?ie.get(we).bytesPerElement:1,$t=k.get(V).currentProgram.getUniforms();for(let vn=0;vn<zt;vn++)$t.setValue(D,"_gl_DrawID",vn),ht.render(It[vn]/at,Ee[vn])}else if(H.isInstancedMesh)ht.renderInstances(Ce,yt,H.count);else if(X.isInstancedBufferGeometry){const It=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,It);ht.renderInstances(Ce,yt,Ee)}else ht.render(Ce,yt)};function $o(y,F,X,V){B!==null&&y.isNodeMaterial&&B.setObject(V,y),se===!0&&Ie.setState(y,X,!1),y.transparent===!0&&y.side===In&&y.forceSinglePass===!1?(y.side=Ht,y.needsUpdate=!0,Pr(y,F,V),y.side=hi,y.needsUpdate=!0,Pr(y,F,V),y.side=In):Pr(y,F,V)}this.compile=function(y,F,X=null){X===null&&(X=y),B!==null&&B.renderStart(y,F,X),b=ge.get(X),b.init(F),v.push(b),X.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),y!==X&&y.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),oe=this.localClippingEnabled,se=Ie.init(this.clippingPlanes,oe),se===!0&&Ie.setGlobalState(this.clippingPlanes,F),B!==null&&Be.render(b.state.shadowsArray,X,F);const V=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ye=H.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){const Se=ye[Ae];$o(Se,X,F,H),V.add(Se)}else $o(ye,X,F,H),V.add(ye)}),b=v.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(y,F,X=null){const V=this.compile(y,F,X);return new Promise(H=>{function ye(){if(V.forEach(function(Ae){const we=k.get(Ae).currentProgram;(we===void 0||we.isReady())&&V.delete(Ae)}),V.size===0){H(y);return}setTimeout(ye,10)}Ze.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Oa=null;function id(y){Oa&&Oa(y)}function Jo(){jn.stop()}function Qo(){jn.start()}const jn=new ku;jn.setAnimationLoop(id),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(y){Oa=y,Pe.setAnimationLoop(y),y===null?jn.stop():jn.start()},Pe.addEventListener("sessionstart",Jo),Pe.addEventListener("sessionend",Qo),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(y,F);const X=Pe.enabled===!0&&Pe.isPresenting===!0,V=T!==null&&(re===null||X)&&T.begin(R,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(F),F=Pe.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,F,re),b=ge.get(y,v.length),b.init(F),b.state.textureUnits=G.getTextureUnits(),v.push(b),le.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ee.setFromProjectionMatrix(le,hn,F.reversedDepth),oe=this.localClippingEnabled,se=Ie.init(this.clippingPlanes,oe),E=me.get(y,C.length),E.init(),C.push(E),Pe.enabled===!0&&Pe.isPresenting===!0){const Ae=R.xr.getDepthSensingMesh();Ae!==null&&ka(Ae,F,-1/0,R.sortObjects)}ka(y,F,0,R.sortObjects),E.finish(),B!==null&&B.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(pe,Oe),ke=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,ke&&Ye.addToRenderList(E,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),se===!0&&Ie.beginShadows();const H=b.state.shadowsArray;if(Be.render(H,y,F),se===!0&&Ie.endShadows(),(V&&T.hasRenderPass())===!1){const Ae=E.opaque,Se=E.transmissive;if(b.setupLights(),F.isArrayCamera){const we=F.cameras;if(Se.length>0)for(let De=0,$e=we.length;De<$e;De++){const et=we[De];el(Ae,Se,y,et)}ke&&Ye.render(y);for(let De=0,$e=we.length;De<$e;De++){const et=we[De];jo(E,y,et,et.viewport)}}else Se.length>0&&el(Ae,Se,y,F),ke&&Ye.render(y),jo(E,y,F)}re!==null&&K===0&&(G.updateMultisampleRenderTarget(re),G.updateRenderTargetMipmap(re)),V&&T.end(R),y.isScene===!0&&y.onAfterRender(R,y,F),be.resetDefaultState(),W=-1,$=null,v.pop(),v.length>0?(b=v[v.length-1],G.setTextureUnits(b.state.textureUnits),se===!0&&Ie.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,C.pop(),C.length>0?E=C[C.length-1]:E=null,B!==null&&B.renderEnd()};function ka(y,F,X,V){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLightProbeGrid)b.pushLightProbeGrid(y);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(ee)){V&&Re.setFromMatrixPosition(y.matrixWorld).applyMatrix4(le);const Ae=j.update(y),Se=y.material;Se.visible&&E.push(y,Ae,Se,X,Re.z,null,F)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(ee))){const Ae=j.update(y),Se=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Re.copy(y.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Re.copy(Ae.boundingSphere.center)),Re.applyMatrix4(y.matrixWorld).applyMatrix4(le)),Array.isArray(Se)){const we=Ae.groups;for(let De=0,$e=we.length;De<$e;De++){const et=we[De],Ce=Se[et.materialIndex];Ce&&Ce.visible&&E.push(y,Ae,Ce,X,Re.z,et,F)}}else Se.visible&&E.push(y,Ae,Se,X,Re.z,null,F)}}const ye=y.children;for(let Ae=0,Se=ye.length;Ae<Se;Ae++)ka(ye[Ae],F,X,V)}function jo(y,F,X,V){const{opaque:H,transmissive:ye,transparent:Ae}=y;b.setupLightsView(X),se===!0&&Ie.setGlobalState(R.clippingPlanes,X),V&&g.viewport(te.copy(V)),H.length>0&&Rr(H,F,X),ye.length>0&&Rr(ye,F,X),Ae.length>0&&Rr(Ae,F,X),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function el(y,F,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){const Ce=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new fn(1,1,{generateMipmaps:!0,type:Ce?En:Yt,minFilter:ui,samples:Math.max(4,w.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const ye=b.state.transmissionRenderTarget[V.id],Ae=V.viewport||te;ye.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);const Se=R.getRenderTarget(),we=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(Ke),Ge=R.getClearAlpha(),Ge<1&&R.setClearColor(16777215,.5),R.clear(),ke&&Ye.render(X);const $e=R.toneMapping;R.toneMapping=bn;const et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),se===!0&&Ie.setGlobalState(R.clippingPlanes,V),Rr(y,X,V),G.updateMultisampleRenderTarget(ye),G.updateRenderTargetMipmap(ye),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let lt=0,yt=F.length;lt<yt;lt++){const mt=F[lt],{object:ht,geometry:It,material:Ee,group:zt}=mt;if(Ee.side===In&&ht.layers.test(V.layers)){const at=Ee.side;Ee.side=Ht,Ee.needsUpdate=!0,tl(ht,X,V,It,Ee,zt),Ee.side=at,Ee.needsUpdate=!0,Ce=!0}}Ce===!0&&(G.updateMultisampleRenderTarget(ye),G.updateRenderTargetMipmap(ye))}R.setRenderTarget(Se,we,De),R.setClearColor(Ke,Ge),et!==void 0&&(V.viewport=et),R.toneMapping=$e}function Rr(y,F,X){const V=F.isScene===!0?F.overrideMaterial:null;for(let H=0,ye=y.length;H<ye;H++){const Ae=y[H],{object:Se,geometry:we,group:De}=Ae;let $e=Ae.material;$e.allowOverride===!0&&V!==null&&($e=V),Se.layers.test(X.layers)&&tl(Se,F,X,we,$e,De)}}function tl(y,F,X,V,H,ye){B!==null&&H.isNodeMaterial&&B.setObject(y,H),y.onBeforeRender(R,F,X,V,H,ye),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(R,F,X,V,y,ye),H.transparent===!0&&H.side===In&&H.forceSinglePass===!1?(H.side=Ht,H.needsUpdate=!0,R.renderBufferDirect(X,F,V,H,y,ye),H.side=hi,H.needsUpdate=!0,R.renderBufferDirect(X,F,V,H,y,ye),H.side=In):R.renderBufferDirect(X,F,V,H,y,ye),y.onAfterRender(R,F,X,V,H,ye)}function Pr(y,F,X){F.isScene!==!0&&(F=Ne);const V=k.get(y),H=b.state.lights,ye=b.state.shadowsArray,Ae=H.state.version,Se=fe.getParameters(y,H.state,ye,F,X,b.state.lightProbeGridArray),we=fe.getProgramCacheKey(Se);let De=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const $e=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=ne.get(y.envMap||V.environment,$e),V.envMapRotation=V.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",_n),De=new Map,V.programs=De);let et=De.get(we);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===Ae)return il(y,Se),et}else Se.uniforms=fe.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,X,Se),y.onBeforeCompile(Se,R),et=fe.acquireProgram(Se,we),De.set(we,et),V.uniforms=Se.uniforms;const Ce=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ce.clippingPlanes=Ie.uniform),il(y,Se),V.needsLights=od(y),V.lightsStateVersion=Ae,V.needsLights&&(Ce.ambientLightColor.value=H.state.ambient,Ce.lightProbe.value=H.state.probe,Ce.sunLights.value=H.state.sun,Ce.sunLightShadows.value=H.state.sunShadow,Ce.directionalLights.value=H.state.directional,Ce.directionalLightShadows.value=H.state.directionalShadow,Ce.spotLights.value=H.state.spot,Ce.spotLightShadows.value=H.state.spotShadow,Ce.rectAreaLights.value=H.state.rectArea,Ce.ltc_1.value=H.state.rectAreaLTC1,Ce.ltc_2.value=H.state.rectAreaLTC2,Ce.pointLights.value=H.state.point,Ce.pointLightShadows.value=H.state.pointShadow,Ce.hemisphereLights.value=H.state.hemi,Ce.sunShadowMatrix.value=H.state.sunShadowMatrix,Ce.sunShadowCascade.value=H.state.sunShadowCascade,Ce.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ce.spotLightMatrix.value=H.state.spotLightMatrix,Ce.spotLightMap.value=H.state.spotLightMap,Ce.pointShadowMatrix.value=H.state.pointShadowMatrix),V.lightProbeGrid=b.state.lightProbeGridArray.length>0,V.currentProgram=et,V.uniformsList=null,et}function nl(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=ga.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function il(y,F){const X=k.get(y);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function rd(y,F){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;x.setFromMatrixPosition(F.matrixWorld);for(let X=0,V=y.length;X<V;X++){const H=y[X];if(H.texture!==null&&H.boundingBox.containsPoint(x))return H}return null}function ad(y,F,X,V,H){F.isScene!==!0&&(F=Ne),G.resetTextureUnits();const ye=F.fog,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Se=re===null?R.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:tt.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,De=ne.get(V.envMap||Ae,we),$e=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,et=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ce=!!X.morphAttributes.position,lt=!!X.morphAttributes.normal,yt=!!X.morphAttributes.color;let mt=bn;V.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(mt=R.toneMapping);const ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,It=ht!==void 0?ht.length:0,Ee=k.get(V),zt=b.state.lights;if(se===!0&&(oe===!0||y!==$)){const pt=y===$&&V.id===W;Ie.setState(V,y,pt)}let at=!1;V.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==zt.state.version||Ee.outputColorSpace!==Se||H.isBatchedMesh&&Ee.batching===!1||!H.isBatchedMesh&&Ee.batching===!0||H.isBatchedMesh&&Ee.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ee.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ee.instancing===!1||!H.isInstancedMesh&&Ee.instancing===!0||H.isSkinnedMesh&&Ee.skinning===!1||!H.isSkinnedMesh&&Ee.skinning===!0||H.isInstancedMesh&&Ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ee.instancingMorph===!1&&H.morphTexture!==null||Ee.envMap!==De||V.fog===!0&&Ee.fog!==ye||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Ie.numPlanes||Ee.numIntersection!==Ie.numIntersection)||Ee.vertexAlphas!==$e||Ee.vertexTangents!==et||Ee.morphTargets!==Ce||Ee.morphNormals!==lt||Ee.morphColors!==yt||Ee.toneMapping!==mt||Ee.morphTargetsCount!==It||!!Ee.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(at=!0):(at=!0,Ee.__version=V.version);let $t=Ee.currentProgram;at===!0&&($t=Pr(V,F,H),B&&V.isNodeMaterial&&B.onUpdateProgram(V,$t,Ee));let vn=!1,zn=!1,vi=!1;const ut=$t.getUniforms(),Mt=Ee.uniforms;if(g.useProgram($t.program)&&(vn=!0,zn=!0,vi=!0),V.id!==W&&(W=V.id,zn=!0),Ee.needsLights){const pt=rd(b.state.lightProbeGridArray,H);Ee.lightProbeGrid!==pt&&(Ee.lightProbeGrid=pt,zn=!0)}if(vn||$!==y){g.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ut.setValue(D,"projectionMatrix",y.projectionMatrix),ut.setValue(D,"viewMatrix",y.matrixWorldInverse);const Vn=ut.map.cameraPosition;Vn!==void 0&&Vn.setValue(D,ue.setFromMatrixPosition(y.matrixWorld)),w.logarithmicDepthBuffer&&ut.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ut.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),$!==y&&($=y,zn=!0,vi=!0)}if(Ee.needsLights&&(zt.state.sunShadowMap.length>0&&ut.setValue(D,"sunShadowMap",zt.state.sunShadowMap,G),zt.state.directionalShadowMap.length>0&&ut.setValue(D,"directionalShadowMap",zt.state.directionalShadowMap,G),zt.state.spotShadowMap.length>0&&ut.setValue(D,"spotShadowMap",zt.state.spotShadowMap,G),zt.state.pointShadowMap.length>0&&ut.setValue(D,"pointShadowMap",zt.state.pointShadowMap,G)),H.isSkinnedMesh){ut.setOptional(D,H,"bindMatrix"),ut.setOptional(D,H,"bindMatrixInverse");const pt=H.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),ut.setValue(D,"boneTexture",pt.boneTexture,G))}H.isBatchedMesh&&(ut.setOptional(D,H,"batchingTexture"),ut.setValue(D,"batchingTexture",H._matricesTexture,G),ut.setOptional(D,H,"batchingIdTexture"),ut.setValue(D,"batchingIdTexture",H._indirectTexture,G),ut.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&ut.setValue(D,"batchingColorTexture",H._colorsTexture,G));const Gn=X.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&O.update(H,X,$t),(zn||Ee.receiveShadow!==H.receiveShadow)&&(Ee.receiveShadow=H.receiveShadow,ut.setValue(D,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Mt.envMapIntensity.value=F.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=B0()),zn){if(ut.setValue(D,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&sd(Mt,vi),ye&&V.fog===!0&&Le.refreshFogUniforms(Mt,ye),Le.refreshMaterialUniforms(Mt,V,J,Z,b.state.transmissionRenderTarget[y.id]),Ee.needsLights&&Ee.lightProbeGrid){const pt=Ee.lightProbeGrid;Mt.probesSH.value=pt.texture,Mt.probesMin.value.copy(pt.boundingBox.min),Mt.probesMax.value.copy(pt.boundingBox.max),Mt.probesResolution.value.copy(pt.resolution)}ga.upload(D,nl(Ee),Mt,G)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ga.upload(D,nl(Ee),Mt,G),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ut.setValue(D,"center",H.center),ut.setValue(D,"modelViewMatrix",H.modelViewMatrix),ut.setValue(D,"normalMatrix",H.normalMatrix),ut.setValue(D,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){const pt=V.uniformsGroups;for(let Vn=0,xi=pt.length;Vn<xi;Vn++){const al=pt[Vn];ae.update(al,$t),ae.bind(al,$t)}}return $t}function sd(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function od(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,F,X){const V=k.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),k.get(y.texture).__webglTexture=F,k.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const X=k.get(y);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,X=0){re=y,q=F,K=X;let V=null,H=!1,ye=!1;if(y){const Se=k.get(y);if(Se.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(D.FRAMEBUFFER,Se.__webglFramebuffer),te.copy(y.viewport),Te.copy(y.scissor),de=y.scissorTest,g.viewport(te),g.scissor(Te),g.setScissorTest(de),W=-1;return}else if(Se.__webglFramebuffer===void 0)G.setupRenderTarget(y);else if(Se.__hasExternalTextures)G.rebindTextures(y,k.get(y.texture).__webglTexture,k.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const $e=y.depthTexture;if(Se.__boundDepthTexture!==$e){if($e!==null&&k.has($e)&&(y.width!==$e.image.width||y.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(y)}}const we=y.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ye=!0);const De=k.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[F])?V=De[F][X]:V=De[F],H=!0):y.samples>0&&G.useMultisampledRTT(y)===!1?V=k.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?V=De[X]:V=De,te.copy(y.viewport),Te.copy(y.scissor),de=y.scissorTest}else te.copy(Me).multiplyScalar(J).floor(),Te.copy(Fe).multiplyScalar(J).floor(),de=it;if(X!==0&&(V=U),g.bindFramebuffer(D.FRAMEBUFFER,V)&&g.drawBuffers(y,V),g.viewport(te),g.scissor(Te),g.setScissorTest(de),H){const Se=k.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,X)}else if(ye){const Se=F;for(let we=0;we<y.textures.length;we++){const De=k.get(y.textures[we]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+we,De.__webglTexture,X,Se)}}else if(y!==null&&X!==0){const Se=k.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,X)}W=-1};function rl(y){const F=k.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=w.textureFormatReadable(y.format),F.__typeReadable=w.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,X,V,H,ye,Ae,Se=0){if(!(y&&y.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=k.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(we=we[Ae]),we){g.bindFramebuffer(D.FRAMEBUFFER,we);try{const De=y.textures[Se],$e=De.format,et=De.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se);const Ce=rl(De);if(Ce.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-V&&X>=0&&X<=y.height-H&&D.readPixels(F,X,V,H,ve.convert($e),ve.convert(et),ye)}finally{const De=re!==null?k.get(re).__webglFramebuffer:null;g.bindFramebuffer(D.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,F,X,V,H,ye,Ae,Se=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=k.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(we=we[Ae]),we)if(F>=0&&F<=y.width-V&&X>=0&&X<=y.height-H){g.bindFramebuffer(D.FRAMEBUFFER,we);const De=y.textures[Se],$e=De.format,et=De.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se);const Ce=rl(De);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.bufferData(D.PIXEL_PACK_BUFFER,ye.byteLength,D.STREAM_READ),D.readPixels(F,X,V,H,ve.convert($e),ve.convert(et),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const yt=re!==null?k.get(re).__webglFramebuffer:null;g.bindFramebuffer(D.FRAMEBUFFER,yt);const mt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await qd(D,mt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ye),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(lt),D.deleteSync(mt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,X=0){const V=Math.pow(2,-X),H=Math.floor(y.image.width*V),ye=Math.floor(y.image.height*V),Ae=F!==null?F.x:0,Se=F!==null?F.y:0;G.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Ae,Se,H,ye),g.unbindTexture()},this.copyTextureToTexture=function(y,F,X=null,V=null,H=0,ye=0){let Ae,Se,we,De,$e,et,Ce,lt,yt;const mt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if(X!==null)Ae=X.max.x-X.min.x,Se=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,$e=X.min.y,et=X.isBox3?X.min.z:0;else{const Mt=Math.pow(2,-H);Ae=Math.floor(mt.width*Mt),Se=Math.floor(mt.height*Mt),y.isDataArrayTexture?we=mt.depth:y.isData3DTexture?we=Math.floor(mt.depth*Mt):we=1,De=0,$e=0,et=0}V!==null?(Ce=V.x,lt=V.y,yt=V.z):(Ce=0,lt=0,yt=0);const ht=ve.convert(F.format),It=ve.convert(F.type);let Ee;F.isData3DTexture?(G.setTexture3D(F,0),Ee=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(G.setTexture2DArray(F,0),Ee=D.TEXTURE_2D_ARRAY):(G.setTexture2D(F,0),Ee=D.TEXTURE_2D),g.activeTexture(D.TEXTURE0),g.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),g.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),g.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const zt=g.getParameter(D.UNPACK_ROW_LENGTH),at=g.getParameter(D.UNPACK_IMAGE_HEIGHT),$t=g.getParameter(D.UNPACK_SKIP_PIXELS),vn=g.getParameter(D.UNPACK_SKIP_ROWS),zn=g.getParameter(D.UNPACK_SKIP_IMAGES);g.pixelStorei(D.UNPACK_ROW_LENGTH,mt.width),g.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt.height),g.pixelStorei(D.UNPACK_SKIP_PIXELS,De),g.pixelStorei(D.UNPACK_SKIP_ROWS,$e),g.pixelStorei(D.UNPACK_SKIP_IMAGES,et);const vi=y.isDataArrayTexture||y.isData3DTexture,ut=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const Mt=k.get(y),Gn=k.get(F),pt=k.get(Mt.__renderTarget),Vn=k.get(Gn.__renderTarget);g.bindFramebuffer(D.READ_FRAMEBUFFER,pt.__webglFramebuffer),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let xi=0;xi<we;xi++)vi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,k.get(y).__webglTexture,H,et+xi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,k.get(F).__webglTexture,ye,yt+xi)),D.blitFramebuffer(De,$e,Ae,Se,Ce,lt,Ae,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);g.bindFramebuffer(D.READ_FRAMEBUFFER,null),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||k.has(y)){const Mt=k.get(y),Gn=k.get(F);g.bindFramebuffer(D.READ_FRAMEBUFFER,I),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,z);for(let pt=0;pt<we;pt++)vi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.__webglTexture,H,et+pt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,H),ut?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Gn.__webglTexture,ye,yt+pt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Gn.__webglTexture,ye),H!==0?D.blitFramebuffer(De,$e,Ae,Se,Ce,lt,Ae,Se,D.COLOR_BUFFER_BIT,D.NEAREST):ut?D.copyTexSubImage3D(Ee,ye,Ce,lt,yt+pt,De,$e,Ae,Se):D.copyTexSubImage2D(Ee,ye,Ce,lt,De,$e,Ae,Se);g.bindFramebuffer(D.READ_FRAMEBUFFER,null),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ut?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Ee,ye,Ce,lt,yt,Ae,Se,we,ht,It,mt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,ye,Ce,lt,yt,Ae,Se,we,ht,mt.data):D.texSubImage3D(Ee,ye,Ce,lt,yt,Ae,Se,we,ht,It,mt):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ye,Ce,lt,Ae,Se,ht,It,mt.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ye,Ce,lt,mt.width,mt.height,ht,mt.data):D.texSubImage2D(D.TEXTURE_2D,ye,Ce,lt,Ae,Se,ht,It,mt);g.pixelStorei(D.UNPACK_ROW_LENGTH,zt),g.pixelStorei(D.UNPACK_IMAGE_HEIGHT,at),g.pixelStorei(D.UNPACK_SKIP_PIXELS,$t),g.pixelStorei(D.UNPACK_SKIP_ROWS,vn),g.pixelStorei(D.UNPACK_SKIP_IMAGES,zn),ye===0&&F.generateMipmaps&&D.generateMipmap(Ee),g.unbindTexture()},this.initRenderTarget=function(y){k.get(y).__webglFramebuffer===void 0&&G.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?G.setTextureCube(y,0):y.isData3DTexture?G.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?G.setTexture2DArray(y,0):G.setTexture2D(y,0),g.unbindTexture()},this.resetState=function(){q=0,K=0,re=null,g.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class G0 extends su{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Yi;e.deleteAttribute("uv");const t=new po({side:Ht}),n=new po,r=new kf(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const a=new Et(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const s=new Lh(e,n,6),o=new At;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),s.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),s.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),s.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),s.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),s.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),s.setMatrixAt(5,o.matrix),this.add(s);const l=new Et(e,Ui(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Et(e,Ui(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new Et(e,Ui(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const f=new Et(e,Ui(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const u=new Et(e,Ui(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const p=new Et(e,Ui(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ui(i){return new Pf({color:0,emissive:16777215,emissiveIntensity:i})}const Fa=["ja","en","fr","it","de","es","tr","zh-CN","ko","pt-BR","ru"],V0=["studio","finish","color","size","again","save","share","score","back","sound","music","saved","shareText","hint","result","resume","credits","choose","developing"],H0={ja:["手しごと研究室","できあがり","色","大きさ","もう一つ作る","写真を保存","Xで見せる","点","戻る","効果音","音楽","保存しました","「{game}」で作りました。{title} / {score}点","触って作ろう","あなたの作品","続きから","音源クレジット","遊ぶ作品を選ぶ","試作版"],en:["Odd Craft Studio","Finish","Color","Size","Make another","Save photo","Share on X","pts","Back","Sounds","Music","Saved","Made in {game}: {title} / {score} pts","Make it your own","Your creation","Continue","Audio credits","Choose a craft","Prototype"],fr:["Atelier insolite","Terminer","Couleur","Taille","Créer encore","Enregistrer","Partager sur X","pts","Retour","Sons","Musique","Enregistré","Créé dans {game} : {title} / {score} pts","À toi de créer","Ta création","Continuer","Crédits audio","Choisir un atelier","Prototype"],it:["Bottega insolita","Finito","Colore","Misura","Crea ancora","Salva foto","Condividi su X","pt","Indietro","Suoni","Musica","Salvato","Creato in {game}: {title} / {score} pt","Crea a modo tuo","La tua creazione","Continua","Crediti audio","Scegli una creazione","Prototipo"],de:["Kuriose Werkstatt","Fertig","Farbe","Größe","Noch eins","Foto speichern","Auf X teilen","Pkt","Zurück","Klänge","Musik","Gespeichert","Erstellt in {game}: {title} / {score} Pkt","Gestalte selbst","Dein Werk","Weiter","Audio-Credits","Handwerk wählen","Prototyp"],es:["Taller curioso","Terminar","Color","Tamaño","Crear otro","Guardar foto","Compartir en X","pts","Volver","Sonidos","Música","Guardado","Hecho en {game}: {title} / {score} pts","Crea a tu manera","Tu creación","Continuar","Créditos de audio","Elige un taller","Prototipo"],tr:["Tuhaf Atölye","Bitir","Renk","Boyut","Yeniden yap","Fotoğrafı kaydet","X’te paylaş","puan","Geri","Sesler","Müzik","Kaydedildi","{game} eserim: {title} / {score} puan","Kendin tasarla","Eserin","Devam et","Ses kaynakları","Bir el işi seç","Prototip"],"zh-CN":["奇妙手作室","完成","颜色","大小","再做一个","保存照片","分享到X","分","返回","音效","音乐","已保存","在《{game}》制作：{title} / {score}分","动手创造","你的作品","继续","音源信息","选择手作","试玩版"],ko:["별난 공방","완성","색상","크기","하나 더 만들기","사진 저장","X에 공유","점","뒤로","효과음","음악","저장했어요","{game} 작품: {title} / {score}점","직접 만들어 봐요","나의 작품","계속하기","음원 출처","작품 선택","시제품"],"pt-BR":["Ateliê curioso","Finalizar","Cor","Tamanho","Criar outro","Salvar foto","Compartilhar no X","pts","Voltar","Sons","Música","Salvo","Feito em {game}: {title} / {score} pts","Crie do seu jeito","Sua criação","Continuar","Créditos de áudio","Escolha uma arte","Protótipo"],ru:["Странная мастерская","Готово","Цвет","Размер","Создать ещё","Сохранить фото","В X","балл.","Назад","Звуки","Музыка","Сохранено","Моя работа в {game}: {title} / {score} балл.","Твори по-своему","Твоя работа","Продолжить","Источники звука","Выбери мастерскую","Прототип"]},xo=Object.fromEntries(Fa.map(i=>[i,Object.fromEntries(V0.map((e,t)=>[e,H0[i][t]]))])),Tc={ja:["もう一度","前回 {before} → 今回 {after}"],en:["Try again","Previous {before} → Now {after}"],fr:["Réessayer","Avant {before} → Maintenant {after}"],it:["Riprova","Prima {before} → Ora {after}"],de:["Erneut versuchen","Vorher {before} → Jetzt {after}"],es:["Reintentar","Antes {before} → Ahora {after}"],tr:["Tekrar dene","Önce {before} → Şimdi {after}"],"zh-CN":["再试一次","上次 {before} → 本次 {after}"],ko:["다시 도전","이전 {before} → 이번 {after}"],"pt-BR":["Tentar de novo","Antes {before} → Agora {after}"],ru:["Попробовать ещё","Было {before} → Сейчас {after}"]};for(const i of Fa)xo[i].again=Tc[i][0],xo[i].comparison=Tc[i][1];function W0(){const i=new URLSearchParams(location.search).get("lang"),e=n=>n.toLowerCase().startsWith("zh")?"zh-CN":n.toLowerCase().startsWith("pt")?"pt-BR":n.split("-")[0];let t="";try{t=localStorage.getItem("odd-crafts-lang")??""}catch{}for(const n of[i,t,...navigator.languages,document.documentElement.lang,"en"]){if(!n)continue;const r=e(n);if(Fa.includes(r))return document.documentElement.lang=r,r}return"en"}const X0={ja:"日本語",en:"EN",fr:"FR",it:"IT",de:"DE",es:"ES",tr:"TR","zh-CN":"简体中文",ko:"한국어","pt-BR":"PT",ru:"RU"},qu={ja:{title:"きょうのカレー、どんな切り方？",photoLabel:"きょうのカレー",ranks:["伝説のカレー職人","街のカレー名人","見習いカレー職人"],burnt:"おこげの魔術師",watery:"スープカレーの達人",hint:["4つの食材を指でなぞって切ろう","鍋の中をドラッグして炒めよう","長押しで水を注いで煮込もう","タップでルーを入れ、ドラッグで溶かそう","ドラッグでごはんを盛ろう","長押しでカレーをかけて、離すと止まるよ","タップかドラッグで具をのせよう"],next:["炒める","煮込む","ルーへ","ごはんへ","カレーへ","盛り付けへ","完成・撮影"],cutMore:"まだ切っていない食材をなぞろう",melt:"鍋をぐるぐるなぞってルーを溶かそう",brush:["細め","太め","削る"],foods:["半熟卵","ブロッコリー","トマト","ビーフ","ポテト","エビフライ","タコさん","星にんじん"],edit:"手直しする",undo:"ひとつ戻す",resetSauce:"ごはんだけに戻す",pourMore:"カレーを足す"},en:{title:"Cut Your Own Curry",photoLabel:"MY CURRY",ranks:["Curry Legend","Curry Chef","Curry Apprentice"],burnt:"Master of Char",watery:"Soup Curry Chef",hint:["Swipe to slice all four ingredients","Drag to stir-fry in the pot","Hold to add water and simmer","Tap to add curry roux, then stir by dragging","Drag to serve rice","Hold to pour curry, release to stop","Pick a topping and tap or drag to place it"],next:["Stir-fry","Simmer","Curry roux","Rice","Curry","Toppings","Take photo"],cutMore:"Swipe across the uncut ingredients",melt:"Stir in circles to dissolve the roux",brush:["Thin","Thick","Trim"],foods:["Egg","Broccoli","Tomato","Beef","Potato","Fried shrimp","Octo dog","Carrot star"],edit:"Keep editing",undo:"Undo",resetSauce:"Keep only rice",pourMore:"Add curry"},ko:{title:"카레 재료, 어떻게 썰까?",photoLabel:"오늘의 카레",ranks:["전설의 카레 장인","동네 카레 고수","카레 꿈나무"],burnt:"불맛의 달인",watery:"수프 카레 장인",hint:["도마 위 재료 네 가지를 쓱 그어서 썰어요","냄비 안을 드래그해서 볶아요","꾹 눌러 물을 붓고 끓여요","톡 눌러 카레를 넣고 저어서 녹여요","드래그해서 밥을 담아요","꾹 눌러 카레를 붓고 손을 떼면 멈춰요","토핑을 골라 원하는 곳에 끌어다 놓아요"],next:["볶기","끓이기","카레 넣기","밥 담기","카레 붓기","꾸미기","완성 · 촬영"],cutMore:"아직 안 썬 재료를 쓱 그어 주세요",melt:"냄비 안을 빙글빙글 저어 카레를 녹여요",brush:["얇게","두껍게","깎기"],foods:["반숙란","브로콜리","토마토","소고기","감자","새우튀김","문어 소시지","별 당근"],edit:"더 꾸미기",undo:"되돌리기",resetSauce:"밥만 남기기",pourMore:"카레 추가"},fr:{title:"Un curry à ta façon",photoLabel:"MON CURRY",ranks:["Légende du curry","Chef du curry","Apprenti curry"],burnt:"As du grillé",watery:"As du curry en soupe",hint:["Glisse pour couper les 4 ingrédients","Glisse pour faire revenir les morceaux","Maintiens pour verser l’eau et laisse mijoter","Touche pour ajouter le roux, puis remue","Glisse pour servir le riz","Maintiens pour verser le curry, lâche pour arrêter","Choisis une garniture et glisse-la"],next:["Faire sauter","Mijoter","Roux","Riz","Curry","Garnir","Photo"],cutMore:"Glisse sur les ingrédients encore entiers",melt:"Fais des cercles pour délayer le roux",brush:["Fin","Épais","Ôter"],foods:["Œuf","Brocoli","Tomate","Bœuf","Patate","Crevette","Poulpe","Étoile"],edit:"Retoucher",undo:"Annuler",resetSauce:"Garder le riz seul",pourMore:"Plus de curry"},it:{title:"Il curry a modo tuo",photoLabel:"IL MIO CURRY",ranks:["Leggenda del curry","Chef del curry","Apprendista"],burnt:"Asso della brace",watery:"Re della zuppa",hint:["Scorri per tagliare i 4 ingredienti","Trascina per rosolare i pezzi in pentola","Tieni premuto per versare l’acqua e cuoci","Tocca per aggiungere il roux, poi mescola","Trascina per servire il riso","Tieni premuto per versare il curry, poi rilascia","Scegli una guarnizione e trascinala"],next:["Rosola","Cuoci","Roux","Riso","Curry","Guarnisci","Foto"],cutMore:"Scorri sugli ingredienti ancora interi",melt:"Mescola in cerchio per sciogliere il roux",brush:["Fine","Largo","Togli"],foods:["Uovo","Broccoli","Pomodoro","Manzo","Patata","Gambero","Polpo","Stella"],edit:"Ritocca",undo:"Annulla",resetSauce:"Lascia solo il riso",pourMore:"Altro curry"},es:{title:"Curry a tu manera",photoLabel:"MI CURRY",ranks:["Leyenda del curry","Chef del curry","Aprendiz"],burnt:"As de las brasas",watery:"Chef de sopa de curry",hint:["Desliza para cortar los 4 ingredientes","Arrastra para saltear los trozos en la olla","Mantén pulsado para añadir agua y deja cocer","Toca para añadir el curry y desliza para mezclar","Arrastra para servir el arroz","Mantén pulsado para verter el curry y suelta para parar","Elige un ingrediente, arrastra y suelta"],next:["Saltear","Cocer","Curry","Arroz","Verter","Decorar","Foto"],cutMore:"Desliza sobre los ingredientes sin cortar",melt:"Haz círculos para disolver el curry",brush:["Fino","Ancho","Quitar"],foods:["Huevo","Brócoli","Tomate","Carne","Papa","Camarón","Pulpo","Estrella"],edit:"Retocar",undo:"Deshacer",resetSauce:"Dejar solo el arroz",pourMore:"Más curry"},de:{title:"Curry nach deinem Geschmack",photoLabel:"MEIN CURRY",ranks:["Curry-Legende","Curry-Profi","Curry-Lehrling"],burnt:"Grillmeister",watery:"Suppenprofi",hint:["Wische über alle 4 Zutaten, um sie zu schneiden","Zum Anbraten im Topf wischen","Gedrückt halten, Wasser zugießen und köcheln","Antippen für Currywürfel, dann umrühren","Wischen, um Reis anzurichten","Zum Gießen gedrückt halten, zum Stoppen loslassen","Belag wählen, ziehen und loslassen"],next:["Anbraten","Köcheln","Würfel","Reis","Curry","Belegen","Foto"],cutMore:"Wische über die noch ganzen Zutaten",melt:"Im Kreis rühren, bis die Würfel aufgelöst sind",brush:["Fein","Breit","Weg"],foods:["Ei","Brokkoli","Tomate","Rind","Kartoffel","Garnele","Krake","Stern"],edit:"Bearbeiten",undo:"Rückgängig",resetSauce:"Nur Reis behalten",pourMore:"Mehr Curry"},tr:{title:"Köriyi kendi tarzında yap",photoLabel:"KÖRİM",ranks:["Köri efsanesi","Köri ustası","Köri çırağı"],burnt:"Köz ustası",watery:"Çorba ustası",hint:["Dört malzemeyi de kaydırarak kes","Tencerede sürükleyerek kavur","Basılı tutup su ekle ve kaynat","Köri eklemek için dokun, sonra karıştır","Pilavı sürükleyerek tabağa koy","Köri dökmek için basılı tut, durmak için bırak","Malzemeyi seç, sürükle ve bırak"],next:["Kavur","Kaynat","Köri ekle","Pilav","Köri dök","Süsle","Fotoğraf"],cutMore:"Kesmediğin malzemelerin üstünde kaydır",melt:"Köriyi eritmek için daireler çiz",brush:["İnce","Kalın","Sil"],foods:["Yumurta","Brokoli","Domates","Et","Patates","Karides","Ahtapot","Yıldız"],edit:"Düzenle",undo:"Geri al",resetSauce:"Sadece pirinç kalsın",pourMore:"Köri ekle"},"zh-CN":{title:"今天的咖喱，食材怎么切？",photoLabel:"今日咖喱",ranks:["传奇咖喱大师","咖喱高手","咖喱学徒"],burnt:"焦香大师",watery:"汤咖喱达人",hint:["滑动切开砧板上的四种食材","在锅里滑动翻炒食材","长按加水，慢慢炖煮","轻点加入咖喱块，滑动搅拌至融化","拖动盛米饭","长按浇咖喱，松手停止","选好配料，轻点或拖到盘子里"],next:["翻炒","炖煮","加咖喱块","盛饭","浇咖喱","摆盘","完成拍照"],cutMore:"滑过还没切开的食材",melt:"在锅里画圈，搅拌至咖喱块融化",brush:["细","粗","削掉"],foods:["溏心蛋","西兰花","番茄","牛肉","土豆","炸虾","章鱼肠","星星胡萝卜"],edit:"继续装饰",undo:"撤销",resetSauce:"只保留米饭",pourMore:"再加咖喱"},"pt-BR":{title:"Curry do seu jeito",photoLabel:"MEU CURRY",ranks:["Lenda do curry","Chef de curry","Aprendiz"],burnt:"Mestre da brasa",watery:"Mestre da sopa",hint:["Deslize para cortar os 4 ingredientes","Arraste para refogar na panela","Segure para pôr água e deixe cozinhar","Toque para pôr o curry e arraste para mexer","Arraste para servir o arroz","Segure para servir o curry e solte para parar","Escolha um ingrediente, arraste e solte"],next:["Refogar","Cozinhar","Curry","Arroz","Servir","Enfeitar","Foto"],cutMore:"Deslize sobre os ingredientes inteiros",melt:"Mexa em círculos para dissolver o curry",brush:["Fino","Largo","Tirar"],foods:["Ovo","Brócolis","Tomate","Carne","Batata","Camarão","Polvo","Estrela"],edit:"Retocar",undo:"Desfazer",resetSauce:"Deixar só o arroz",pourMore:"Mais curry"},ru:{title:"Карри на твой вкус",photoLabel:"МОЁ КАРРИ",ranks:["Легенда карри","Мастер карри","Подмастерье"],burnt:"Мастер углей",watery:"Мастер супа",hint:["Проведи по всем 4 продуктам, чтобы нарезать их","Обжаривай, водя пальцем по кастрюле","Зажми, чтобы налить воду, и дай закипеть","Коснись, чтобы добавить карри, и размешай","Выложи рис движением пальца","Зажми, чтобы налить карри, и отпусти","Выбери начинку и перетащи на тарелку"],next:["Обжарить","Варить","Карри","Рис","Полить","Украсить","Фото"],cutMore:"Проведи по целым продуктам",melt:"Мешай по кругу, чтобы растворить карри",brush:["Узко","Шире","Снять"],foods:["Яйцо","Брокколи","Томат","Мясо","Картофель","Креветка","Осьминог","Звезда"],edit:"Изменить",undo:"Отменить",resetSauce:"Оставить только рис",pourMore:"Ещё карри"}},q0={ja:["香ばしいおこげ","ルーがごろり","かなり濃いめ","さらさら仕立て","具が大きめ","炒めは軽め","とろとろ仕立て","こぼれカレー"],en:["Charred edges","Roux chunks","Extra thick","Light broth","Big bites","Lightly fried","Silky curry","Overflowing"],ko:["바삭한 누룽지","덜 녹은 카레","아주 진하게","묽은 카레","큼직한 재료","살짝 볶은 맛","부드러운 카레","넘치는 카레"],fr:["Bien grillé","Des grumeaux","Très épais","Très fluide","Gros morceaux","Peu doré","Onctueux","Ça déborde"],it:["Tostato","Con grumi","Molto denso","Brodo leggero","Pezzi grandi","Poco dorato","Cremoso","Trabocca"],es:["Tostado","Con grumos","Muy espeso","Muy ligero","Trozos XL","Poco dorado","Cremoso","Se desborda"],de:["Geröstet","Mit Klumpen","Sehr dick","Dünne Soße","Große Stücke","Kurz gebraten","Cremig","Übergelaufen"],tr:["Yanık tat","Topaklı","Çok koyu","Sulu","İri parçalı","Az kavrulmuş","Kıvamlı","Taştı"],"zh-CN":["焦香味","还有咖喱块","浓郁厚重","清爽汤咖喱","大块食材","轻炒口味","丝滑浓稠","满溢咖喱"],"pt-BR":["Tostado","Com grumos","Bem espesso","Caldo leve","Pedaços GG","Pouco dourado","Cremoso","Transbordou"],ru:["С корочкой","С комочками","Очень густое","Жидкий соус","Крупно","Лёгкая жарка","Нежный соус","Через край"]};function Xv(i,e){return q0[i][e]??qu[i].photoLabel}function an(i){const[e,t,n,r,a,s,o,l,c,d,f,u,p,_,M,m,h,S]=i.split("|");return{title:e,ranks:[t,n,r],hint:[a,s,o],next:[l,c,d],edit:f,undo:u,guide:p,wipe:_,back:M,shade:m,turn:h,size:S}}const Y0={ja:an("年賀状、ねこだらけ。|伝説のねこ版画師|ねこのはんこ職人|はんこ見習い|ドラッグで猫の顔を彫ろう|色を選んで、ドラッグで塗ろう|ドラッグして、離すとペタン！|インクへ|紙に押す|完成・撮影|手直しする|戻す|下絵|消す|彫り直す|色を変える|回転|大きさ"),en:an("Cat Stamp Studio|Legendary Printmaker|Cat Stamp Artist|Stamp Apprentice|Drag to carve a face|Pick a color and drag to ink|Drag to aim, release to stamp|Ink it|To paper|Finish|Keep editing|Undo|Guide|Clear|Carve|Re-ink|Rotate|Size"),ko:an("고양이 연하장|전설의 고양이 판화가|고양이 도장 장인|도장 수습생|드래그해서 고양이 얼굴을 새겨요|색을 고르고 드래그해 칠해요|드래그하다 손을 떼면 꾹!|잉크 칠하기|찍으러 가기|완성 · 촬영|더 꾸미기|되돌리기|밑그림|지우기|새기기|색 바꾸기|회전|크기"),fr:an("Tampons chats|Maître graveur|Artiste félin|Apprenti|Glisse pour graver un chat|Glisse pour colorer|Glisse puis lâche pour imprimer|Encrer|Imprimer|Photo|Retoucher|Annuler|Guide|Effacer|Graver|Encrer|Pivoter|Taille"),it:an("Timbri felini|Incisore maestro|Artista felino|Apprendista|Trascina per incidere il muso|Trascina per colorare|Trascina e rilascia per stampare|Colora|Stampa|Foto|Modifica|Annulla|Guida|Pulisci|Incidi|Colora|Ruota|Misura"),es:an("Sellos de gatos|Artista legendario|Grabador felino|Aprendiz|Arrastra para tallar la cara|Arrastra para pintar|Suelta para estampar|Pintar|Sellar|Foto|Editar|Deshacer|Guía|Borrar|Tallar|Pintar|Girar|Tamaño"),de:an("Katzenstempel|Stempellegende|Katzenkünstler|Lehrling|Ziehe, um das Gesicht zu schnitzen|Ziehe zum Färben|Zum Stempeln loslassen|Färben|Papier|Foto|Bearbeiten|Zurück|Skizze|Leeren|Gravur|Färben|Drehen|Größe"),tr:an("Kedi damgası|Efsane usta|Kedi ustası|Çırak|Yüzü oymak için sürükle|Boyamak için sürükle|Damga için bırak|Boya|Bas|Fotoğraf|Düzenle|Geri|Kılavuz|Sil|Oy|Boya|Döndür|Boyut"),"pt-BR":an("Carimbo de gato|Mestre lendário|Artista felino|Aprendiz|Arraste para esculpir o rosto|Arraste para pintar|Solte para carimbar|Pintar|Papel|Foto|Editar|Voltar|Guia|Limpar|Gravar|Pintar|Girar|Tamanho"),"zh-CN":an("猫咪贺卡|传说中的版画大师|猫咪印章匠|印章学徒|拖动刻出猫脸|选择颜色，拖动上色|拖动瞄准，松手盖章|上色|盖章|完成拍照|继续修改|撤销|底稿|清除|继续刻|换颜色|旋转|大小"),ru:an("Котоштамп|Легенда гравюры|Мастер котов|Новичок|Проведи, чтобы вырезать мордочку|Проведи, чтобы раскрасить|Отпусти, чтобы поставить штамп|Краска|Бумага|Фото|Править|Назад|Эскиз|Стереть|Резать|Краска|Поворот|Размер")};function K0(){return{ja:{title:"切るまで内緒。",ranks:["伝説の飾り巻き職人","飾り巻き職人","巻き寿司見習い"]},en:{title:"Secret Sushi Roll",ranks:["Legendary Maki Artist","Maki Chef","Maki Apprentice"]},ko:{title:"자르면 보여요",ranks:["전설의 꽃초밥 장인","꽃초밥 요리사","초밥 견습생"]},fr:{title:"Maki surprise",ranks:["Légende du maki","Artiste du maki","Apprenti du maki"]},it:{title:"Maki a sorpresa",ranks:["Leggenda dei maki","Artista dei maki","Apprendista di sushi"]},de:{title:"Geheime Sushirolle",ranks:["Legendärer Maki-Künstler","Maki-Profi","Maki-Lehrling"]},es:{title:"Maki sorpresa",ranks:["Leyenda del maki","Artista del maki","Aprendiz de sushi"]},tr:{title:"Sürpriz Suşi",ranks:["Efsane maki sanatçısı","Maki ustası","Maki çırağı"]},"zh-CN":{title:"切开才知道！",ranks:["传说中的花式寿司大师","花式寿司师傅","寿司学徒"]},"pt-BR":{title:"Maki surpresa",ranks:["Lenda da arte do maki","Mestre do maki","Aprendiz de sushi"]},ru:{title:"Ролл с секретом",ranks:["Легенда фигурных роллов","Мастер роллов","Ученик сушиста"]}}}const Z0=new Intl.PluralRules("ru");function wc(i,e,t,n){switch(Z0.select(i)){case"one":return e;case"few":return t;default:return n}}const $0={ja:{rice:"しゃもじをドラッグ",spread:"のり全体にごはんを広げよう",fill:"お皿から具をドラッグ。のりで目も作れるよ",placed:"端を引いて長さ調整、中央で移動",roll:"下から巻く。逆に引くと具に戻る",slice:"切りたい所で包丁を上から下へ",more:"場所を変えてもうひと切り",plate:"ドラッグで並べて、タップで回転",buttons:["具をのせる","巻く","切る","盛りつけ","完成"],detail:(i,e)=>`${i}切れ・${e}種類`},en:{rice:"Drag the rice paddle",spread:"Cover the nori with rice",fill:"Drag toppings. Try nori for eyes.",placed:"Drag ends to resize, center to move",roll:"Roll up. Pull back to edit.",slice:"Pick a spot. Drag the knife down",more:"Cut again in a new spot",plate:"Drag to arrange, tap to rotate",buttons:["Add fillings","Roll","Slice","Plate","Done"],detail:(i,e)=>`${i} ${i===1?"piece":"pieces"} · ${e} ${e===1?"kind":"kinds"}`},ko:{rice:"주걱을 드래그해요",spread:"김 위에 밥을 골고루 펴요",fill:"재료를 끌어와요. 김으로 눈을 만들어 볼까요?",placed:"끝을 당겨 길이 조절, 가운데를 끌어 이동",roll:"위로 밀어 말아요. 아래로 당겨 풀어요",slice:"자를 곳에서 칼을 아래로 그어요",more:"다른 곳도 잘라 봐요",plate:"끌어서 놓고 톡 눌러 돌려요",buttons:["재료 올리기","말기","썰기","담기","완성"],detail:(i,e)=>`${i}조각 · ${e}종류`},fr:{rice:"Fais glisser la spatule",spread:"Couvre toute l’algue de riz",fill:"Glisse la garniture depuis l’assiette",placed:"Étire par le bout, déplace par le milieu",roll:"Glisse la natte de bas en haut",slice:"Baisse le couteau là où tu veux couper",more:"Coupe à un autre endroit",plate:"Glisse pour placer, touche pour tourner",buttons:["Garnir","Rouler","Couper","Dresser","Terminer"],detail:(i,e)=>`${i} ${i>1?"tranches":"tranche"} · ${e} ${e>1?"sortes":"sorte"}`},it:{rice:"Trascina la spatola",spread:"Copri tutta l’alga con il riso",fill:"Trascina gli ingredienti dal piatto",placed:"Allunga dai lati, sposta dal centro",roll:"Trascina la stuoia dal basso in su",slice:"Abbassa il coltello dove vuoi tagliare",more:"Taglia ancora in un altro punto",plate:"Trascina per disporre, tocca per ruotare",buttons:["Farcisci","Arrotola","Taglia","Impiatta","Finito"],detail:(i,e)=>`${i} ${i===1?"fetta":"fette"} · ${e} ${e===1?"tipo":"tipi"}`},de:{rice:"Zieh den Reislöffel",spread:"Bedecke das ganze Noriblatt mit Reis",fill:"Zieh Zutaten vom Teller",placed:"Am Ende strecken, mittig bewegen",roll:"Zieh die Matte von unten hoch",slice:"Setz an und zieh das Messer runter",more:"Schneide an einer anderen Stelle",plate:"Ziehen zum Ordnen, Tippen zum Drehen",buttons:["Belegen","Rollen","Schneiden","Anrichten","Fertig"],detail:(i,e)=>`${i} ${i===1?"Stück":"Stücke"} · ${e} ${e===1?"Sorte":"Sorten"}`},es:{rice:"Arrastra la paleta",spread:"Cubre toda el alga con arroz",fill:"Arrastra el relleno desde el plato",placed:"Estira por la punta, mueve por el centro",roll:"Desliza la esterilla de abajo arriba",slice:"Baja el cuchillo donde quieras cortar",more:"Corta en otro sitio",plate:"Arrastra para colocar, toca para girar",buttons:["Rellenar","Enrollar","Cortar","Emplatar","Listo"],detail:(i,e)=>`${i} ${i===1?"pieza":"piezas"} · ${e} ${e===1?"tipo":"tipos"}`},tr:{rice:"Pirinç kaşığını sürükle",spread:"Pirinci tüm yosuna yay",fill:"Tabaktan malzeme sürükle",placed:"Ucundan çekip uzat, ortasından taşı",roll:"Hasırı aşağıdan yukarı sürükle",slice:"Keseceğin yerde bıçağı aşağı çek",more:"Başka bir yerden tekrar kes",plate:"Sürükleyip diz, dokunup döndür",buttons:["Malzeme ekle","Sar","Kes","Tabağa diz","Bitti"],detail:(i,e)=>`${i} dilim · ${e} çeşit`},"zh-CN":{rice:"拖动饭勺",spread:"把米饭铺满整张海苔",fill:"从盘子里拖出喜欢的配料",placed:"拖两端调长度，拖中间移动",roll:"从下往上拖动竹帘",slice:"在想切的位置从上往下拖刀",more:"换个位置再切一刀",plate:"拖动摆盘，轻点旋转",buttons:["加配料","卷起","切片","摆盘","完成"],detail:(i,e)=>`${i}片 · ${e}种`},"pt-BR":{rice:"Arraste a espátula",spread:"Cubra toda a alga com arroz",fill:"Arraste o recheio do prato",placed:"Estique pela ponta, mova pelo meio",roll:"Arraste a esteira de baixo para cima",slice:"Abaixe a faca onde quiser cortar",more:"Corte em outro ponto",plate:"Arraste para arrumar, toque para girar",buttons:["Rechear","Enrolar","Cortar","Empratar","Pronto"],detail:(i,e)=>`${i} ${i>1?"fatias":"fatia"} · ${e} ${e>1?"tipos":"tipo"}`},ru:{rice:"Потяни за лопатку",spread:"Покрой весь лист нори рисом",fill:"Перетащи начинку с тарелки",placed:"Тяни за край, двигай за середину",roll:"Потяни коврик снизу вверх",slice:"Проведи ножом вниз в месте разреза",more:"Разрежь ещё в другом месте",plate:"Тяни для сдвига, тапни для поворота",buttons:["Начинка","Свернуть","Нарезать","Разложить","Готово"],detail:(i,e)=>`${i} ${wc(i,"кусочек","кусочка","кусочков")} · ${e} ${wc(e,"вид","вида","видов")}`}};function qv(i){return $0[i]}const Yu={ja:{title:"もこもこラテアート",ranks:["伝説の泡アーティスト","ラテの絵描きさん","泡の見習い"],hint:["コーヒーを長押し。もこもこの泡で耳を作ろう","ピンで泡をドラッグして、耳を伸ばそう","ペンの色を選んで、好きなところに顔を描こう","もこもこラテアート"],next:["耳をのばす","顔を描く","完成・撮影"],again:"手直しする",retouch:["顔を残したままピンで泡を整えよう","描き足す"]},en:{title:"Fluffy Latte Art",ranks:["Legendary Foam Artist","Latte Illustrator","Foam Apprentice"],hint:["Press and hold on the coffee to make ears out of foam.","Drag the foam with the pin to stretch the ears.","Pick a pen color and draw a face wherever you like.","Fluffy Latte Art"],next:["Stretch ears","Draw a face","Take photo"],again:"Touch up",retouch:["Reshape the foam. Your drawing stays.","Add details"]},ko:{title:"몽글몽글 라테아트",ranks:["전설의 거품 예술가","라테 화가","새내기 바리스타"],hint:["커피를 꾹 눌러 폭신한 거품으로 귀를 만들어요","핀으로 거품을 끌어 귀를 길게 늘려요","펜 색을 고르고 원하는 곳에 얼굴을 그려요","몽글몽글 라테아트"],next:["귀 늘리기","얼굴 그리기","완성하고 촬영"],again:"수정하기",retouch:["그림은 그대로 두고 핀으로 거품을 다듬어요","더 그리기"]},fr:{title:"Latte tout en mousse",ranks:["Légende de la mousse","Artiste du latte","Apprenti barista"],hint:["Garde le doigt sur le café pour faire des oreilles en mousse.","Tire la mousse avec le pic pour allonger les oreilles.","Choisis la couleur du stylo et dessine un visage où tu veux.","Latte tout en mousse"],next:["Étirer les oreilles","Dessiner le visage","Prendre la photo"],again:"Retoucher",retouch:["Ajuste la mousse sans effacer le dessin.","Dessiner"]},it:{title:"Latte art soffice",ranks:["Leggenda della schiuma","Artista del latte","Barista in erba"],hint:["Tieni premuto sul caffè per creare orecchie di schiuma.","Trascina la schiuma con lo spillo per allungare le orecchie.","Scegli il colore della penna e disegna il viso dove vuoi.","Latte art soffice"],next:["Allunga le orecchie","Disegna il viso","Scatta foto"],again:"Ritocca",retouch:["Modella la schiuma senza perdere il disegno.","Disegna"]},de:{title:"Fluffige Latte Art",ranks:["Milchschaumlegende","Latte-Künstler","Barista-Lehrling"],hint:["Drück länger auf den Kaffee, um Ohren aus Schaum zu formen.","Zieh den Schaum mit der Nadel zu langen Ohren.","Wähl eine Stiftfarbe und mal ein Gesicht, wo du magst.","Fluffige Latte Art"],next:["Ohren verlängern","Gesicht malen","Foto machen"],again:"Weiterzeichnen",retouch:["Forme den Schaum. Die Zeichnung bleibt.","Malen"]},es:{title:"Arte en espuma",ranks:["Leyenda de la espuma","Artista del café","Aprendiz de barista"],hint:["Mantén pulsado el café para hacer orejas de espuma.","Arrastra la espuma con la aguja para alargar las orejas.","Elige el color del lápiz y dibuja la cara donde quieras.","Arte en espuma"],next:["Estirar orejas","Dibujar la cara","Tomar foto"],again:"Retocar",retouch:["Ajusta la espuma sin borrar el dibujo.","Dibujar"]},tr:{title:"Köpük sanatı",ranks:["Efsanevi köpük ustası","Latte sanatçısı","Barista çırağı"],hint:["Kahveye basılı tutup köpükten kulaklar yap.","İğneyle köpüğü sürükleyip kulakları uzat.","Kalemin rengini seçip istediğin yere bir yüz çiz.","Köpük sanatı"],next:["Kulakları uzat","Yüz çiz","Fotoğraf çek"],again:"Düzenle",retouch:["Köpüğü düzelt. Çizimin kalır.","Çiz"]},"zh-CN":{title:"绵绵拿铁拉花",ranks:["传说中的奶泡艺术家","拿铁画师","奶泡学徒"],hint:["长按咖啡表面，先用蓬松的奶泡堆出耳朵","用拉花针拖动奶泡，把耳朵拉长","选好画笔颜色，想在哪儿画张脸都行","绵绵拿铁拉花"],next:["拉长耳朵","画张脸","完成并拍照"],again:"继续画",retouch:["用拉花针调整奶泡，保留画好的图案","继续画"]},"pt-BR":{title:"Arte na espuma",ranks:["Lenda da espuma","Artista do café","Aprendiz de barista"],hint:["Toque e segure no café para fazer orelhas de espuma.","Arraste a espuma com a agulha para esticar as orelhas.","Escolha a cor da caneta e desenhe a carinha onde quiser.","Arte na espuma"],next:["Esticar orelhas","Desenhar o rosto","Tirar foto"],again:"Retocar",retouch:["Modele a espuma sem apagar o desenho.","Desenhar"]},ru:{title:"Пенный латте-арт",ranks:["Легенда латте-арта","Художник на пенке","Начинающий бариста"],hint:["Нажми на кофе и удерживай, чтобы сделать ушки из пенки.","Потяни пенку иголкой, чтобы вытянуть ушки.","Выбери цвет ручки и нарисуй мордочку, где хочешь.","Пенный латте-арт"],next:["Вытянуть ушки","Нарисовать мордочку","Снять фото"],again:"Дорисовать",retouch:["Исправь пенку, сохранив рисунок.","Рисовать"]}};function J0(){return Yu}function Yv(i){return Yu[i]}function Q0(){return{ja:{title:"お持ち帰りで。",ranks:["伝説のわたあめ職人","雲を包む職人","縁日の見習い"]},ko:{title:"포장해 주세요!",ranks:["전설의 솜사탕 장인","구름 포장 달인","솜사탕 견습생"]},en:{title:"Cotton Candy to Go",ranks:["Cotton candy legend","Cloud wrapper","Fairground rookie"]},fr:{title:"Barbe à papa à emporter",ranks:["Légende de la barbe à papa","Maître des nuages","Apprenti confiseur"]},it:{title:"Zucchero filato da asporto",ranks:["Leggenda dello zucchero filato","Artista delle nuvole","Apprendista"]},es:{title:"Algodón para llevar",ranks:["Leyenda del algodón","Artista de las nubes","Aprendiz de feria"]},de:{title:"Zuckerwatte zum Mitnehmen",ranks:["Zuckerwatte-Legende","Wolkenkünstler","Jahrmarkt-Lehrling"]},tr:{title:"Pamuk şeker paket olsun",ranks:["Pamuk şeker efsanesi","Bulut ustası","Lunapark çırağı"]},"zh-CN":{title:"棉花糖，打包！",ranks:["传奇棉花糖大师","云朵包装师","夜市小徒弟"]},"pt-BR":{title:"Algodão-doce para levar",ranks:["Lenda do algodão-doce","Artista das nuvens","Aprendiz da feira"]},ru:{title:"Вату с собой!",ranks:["Легенда сладкой ваты","Ловец облаков","Ученик кондитера"]}}}const Go={ja:{scoop:"下の瓶から色ザラメを釜の中央へドラッグ",pour:"光る穴の上で指を離そう",miss:"こぼれた！もう一度、釜の真ん中へ",catch:"釜のふちの色糸をぐるっとなぞろう",roll:"巻きたい高さで棒を左右にこすろう",switch:"次の色を釜へ。高さをずらすと虹色に",fast:"速すぎて糸が切れた！ゆっくり横になぞろう",decorate:"耳を上に引くと伸びるよ。目や口もつけよう",bag:"上へドラッグして袋へ。横にひねると耳が通るよ",tie:"袋の口を横になぞって結ぼう",done:"袋の中までふわふわ？",buttons:["飾る","袋へ","口を結ぶ","撮影"],width:"横幅"},ko:{scoop:"아래 병에서 색설탕을 솥 한가운데로 끌어요",pour:"빛나는 구멍 위에서 손을 떼요",miss:"쏟았어요! 다시 솥 한가운데로 끌어요",catch:"솥 가장자리의 색실을 따라 원을 그려요",roll:"막대를 좌우로 쓸면 손가락 높이에 감겨요",switch:"다음 색을 넣고 높이를 바꿔 무지개를 만들어요",fast:"너무 빨라서 실이 끊겼어요! 천천히 좌우로 쓸어요",decorate:"귀를 위로 길게 당겨요. 눈과 입도 붙여요",bag:"위로 밀어 넣어요. 옆으로 돌리면 귀가 쏙!",tie:"봉투 입구를 옆으로 쓸어 묶어요",done:"봉투에 잘 들어갔나요?",buttons:["꾸미기","포장","묶기","촬영"],width:"가로 폭"},en:{scoop:"Drag sugar from a jar below to the bowl’s center",pour:"Lift your finger over the glowing hole",miss:"Spilled it! Aim for the center again",catch:"Trace the colored threads around the rim",roll:"Swipe across the stick to wrap at that height",switch:"Add a color and shift height for a rainbow",fast:"Too fast! The thread snapped. Swipe slowly sideways",decorate:"Pull up for long ears. Add eyes and a mouth.",bag:"Slide up to bag it. Turn sideways to fit the ears.",tie:"Swipe across the opening to tie it",done:"Still fluffy?",buttons:["Decorate","Bag it","Tie it","Photo"],width:"Width"},fr:{scoop:"Glisse le sucre d’un pot du bas au centre de la cuve",pour:"Lève le doigt au-dessus du trou lumineux",miss:"À côté ! Vise à nouveau le centre",catch:"Suis les fils colorés tout autour du bord",roll:"Frotte le bâton de côté pour enrouler à ce niveau",switch:"Encore ? Glisse la couleur de ton choix au centre",fast:"Trop vite ! Fil cassé. Glisse doucement de côté",decorate:"Ajoute des oreilles et des yeux. Appuie pour sculpter.",bag:"Glisse de côté pour tourner, puis vers le haut",tie:"Glisse sur l’ouverture pour la fermer",done:"Toujours aussi moelleuse ?",buttons:["Décorer","Emballer","Nouer","Photo"],width:"Largeur initiale"},it:{scoop:"Trascina lo zucchero dai vasetti in basso al centro",pour:"Alza il dito sopra il foro luminoso",miss:"È caduto! Riprova mirando al centro",catch:"Segui i fili colorati lungo tutto il bordo",roll:"Scorri di lato sul bastoncino per avvolgere lì",switch:"Ancora? Trascina al centro il colore che vuoi",fast:"Troppo veloce! Filo rotto. Scorri piano di lato",decorate:"Aggiungi occhi e orecchie. Premi per modellare.",bag:"Scorri di lato per girare, poi verso l’alto",tie:"Scorri lungo l’apertura per legare",done:"È ancora soffice?",buttons:["Decora","Imbusta","Lega","Foto"],width:"Larghezza iniziale"},es:{scoop:"Arrastra azúcar de un frasco de abajo al centro del bol",pour:"Levanta el dedo sobre el agujero iluminado",miss:"¡Se derramó! Apunta otra vez al centro",catch:"Sigue los hilos de colores por todo el borde",roll:"Desliza de lado sobre el palo para enrollar a esa altura",switch:"¿Más? Arrastra el color que quieras al centro",fast:"¡Se rompió el hilo! Desliza más despacio de lado",decorate:"Pon ojos y orejas. Presiona para moldear.",bag:"Desliza a los lados para girar y luego hacia arriba",tie:"Desliza por la abertura para atar",done:"¿Sigue esponjoso?",buttons:["Decorar","Guardar","Atar","Foto"],width:"Ancho original"},de:{scoop:"Zieh Zucker aus einem Glas unten in die Schalenmitte",pour:"Lass über dem leuchtenden Loch los",miss:"Verschüttet! Ziele noch mal auf die Mitte",catch:"Folge den bunten Fäden rund um den Rand",roll:"Wisch quer über den Stab, um auf der Höhe zu wickeln",switch:"Noch mehr? Zieh eine Farbe deiner Wahl in die Mitte",fast:"Zu schnell! Faden gerissen. Wisch langsam seitwärts",decorate:"Ohren und Augen setzen. Drücke zum Formen.",bag:"Seitwärts drehen, dann nach oben in den Beutel",tie:"Zum Binden über die Öffnung wischen",done:"Noch fluffig?",buttons:["Verzieren","Einpacken","Binden","Foto"],width:"Vor dem Verpacken"},tr:{scoop:"Alttaki kavanozdan şekeri kabın ortasına sürükle",pour:"Parlayan deliğin üstünde parmağını kaldır",miss:"Döküldü! Tekrar ortayı hedefle",catch:"Kenardaki renkli iplikleri takip ederek daire çiz",roll:"Çubuğu sağa sola ov, şeker o hizaya sarılsın",switch:"Biraz daha mı? İstediğin rengi ortaya sürükle",fast:"Çok hızlı! İplik koptu. Yavaşça sağa sola kaydır",decorate:"Göz ve kulak ekle. Bastırıp şekil ver.",bag:"Çevirmek için yana, sonra yukarı kaydır.",tie:"Bağlamak için ağzını yana sürükle",done:"Hâlâ yumuşak mı?",buttons:["Süsle","Paketle","Bağla","Fotoğraf"],width:"İlk genişlik"},"zh-CN":{scoop:"把下方瓶里的彩色砂糖拖到锅中央",pour:"在发光的小孔上方松开手指",miss:"洒了！再试一次，对准锅中央",catch:"沿着锅边的彩色糖丝画个圈",roll:"在棒子上左右滑，糖丝就缠在手指的高度",switch:"还想加？把喜欢的颜色拖到锅中央",fast:"太快啦，糖丝断了！慢慢左右滑",decorate:"放上耳朵和眼睛，按压塑形",bag:"左右滑动旋转，再向上滑进袋子",tie:"横向划过袋口，系好丝带",done:"还是软绵绵的吗？",buttons:["装饰","装袋","封口","拍照"],width:"装袋前宽度"},"pt-BR":{scoop:"Arraste o açúcar de um pote abaixo até o centro da tigela",pour:"Solte o dedo sobre o furo iluminado",miss:"Derramou! Tente de novo mirando no centro",catch:"Siga os fios coloridos em volta da borda",roll:"Deslize de lado no palito para enrolar nessa altura",switch:"Quer mais? Arraste a cor que quiser para o centro",fast:"O fio arrebentou! Deslize mais devagar para os lados",decorate:"Coloque olhos e orelhas. Aperte para moldar.",bag:"Deslize para os lados para girar e depois para cima",tie:"Deslize pela abertura para amarrar",done:"Ainda está fofinho?",buttons:["Decorar","Embalar","Amarrar","Foto"],width:"Largura inicial"},ru:{scoop:"Перетащи сахар из баночки внизу в центр чаши",pour:"Отпусти над светящимся отверстием",miss:"Сахар просыпался! Попробуй снова попасть в центр",catch:"Обведи цветные нити по кругу вдоль края чаши",roll:"Води поперёк палочки, чтобы намотать на этой высоте",switch:"Ещё? Перетащи любой цвет в центр чаши",fast:"Слишком быстро! Нить порвалась. Веди вбок медленнее",decorate:"Добавь глаза и ушки. Нажми для вмятины.",bag:"Поверни движением вбок, затем веди вверх",tie:"Завяжи, проведя вдоль края",done:"Всё ещё пушистая?",buttons:["Украсить","В пакет","Завязать","Фото"],width:"Ширина до упаковки"}};function Kv(i,e){const t=Go[e];return i.phase===0?t[i.cue]:i.phase===1?t.decorate:i.phase===2&&i.lift<=.98?t.bag:i.phase===3&&i.twine<1?t.tie:t.done}function Zv(i,e){return Go[e].buttons[Math.min(3,i.phase)]}const $v={ja:"このわたあめを包み直す",en:"Bag this candy again",ko:"이 솜사탕 다시 포장하기",fr:"Remballer cette barbe à papa",it:"Imbusta di nuovo",es:"Volver a embolsar",de:"Noch mal einpacken",tr:"Tekrar paketle","zh-CN":"重新装袋","pt-BR":"Embalar de novo",ru:"Упаковать заново"};function Jv(i,e){return Go[e].width+" "+i.silhouette(!1)+" cm → "+i.silhouette(!0)+" cm"}function xt(i,e,t,n){return{title:i,ranks:[e,t,n]}}const j0={ja:xt("パンダ弁当","伝説のキャラ弁職人","おかずの建築家","駆け出しの弁当職人"),en:xt("Panda Bento","Legendary Bento Artist","Lunchbox Architect","Picnic Picasso"),ko:xt("판다 도시락","전설의 도시락 장인","반찬 건축가","점심의 추상화가"),fr:xt("Bento panda","Légende du bento","Architecte du déjeuner","Artiste abstrait"),it:xt("Bento panda","Leggenda del bento","Architetto del pranzo","Artista astratto"),de:xt("Panda-Bento","Bento-Legende","Pausenbrot-Profi","Abstrakte Kunst"),es:xt("Bento panda","Leyenda del bento","Arquitecto del almuerzo","Artista abstracto"),tr:xt("Panda Bento","Efsane bento ustası","Yemek mimarı","Soyut ressam"),"zh-CN":xt("熊猫便当","传说中的便当大师","配菜建筑师","午餐抽象画家"),"pt-BR":xt("Bentô panda","Lenda do bentô","Arquiteto do almoço","Artista abstrato"),ru:xt("Бэнто с пандой","Легенда бэнто","Архитектор обеда","Абстракционист")},ev={ja:xt("もう一匹、入るよね？","伝説のちぎりパン職人","ふわもちパン職人","ぎゅうぎゅう動物園の園長"),en:xt("Room for One More?","Legendary Bun Baker","Pillow-Soft Baker","Keeper of the Bun Zoo"),ko:xt("한 마리 더 들어가겠지?","전설의 모닝빵 장인","폭신폭신 제빵사","빵 동물원 원장"),fr:xt("Encore une petite place ?","Légende de la brioche","Boulanger duveteux","Gardien du zoo"),it:xt("Ce ne sta un altro?","Leggenda del forno","Re dei panini","Custode dello zoo"),de:xt("Eins passt noch, oder?","Brötchenlegende","Meisterbäcker","Zoo-Leitung"),es:xt("¿Cabe uno más?","Leyenda de la panadería","Panadero de nubes","Guardián del zoo"),tr:xt("Bir tane daha sığar mı?","Efsane fırıncı","Pamuk ekmek ustası","Hayvanat bahçesi müdürü"),"zh-CN":xt("还能再挤一只吧？","传说中的面包大师","松软面包师","面包动物园园长"),"pt-BR":xt("Cabe mais um?","Lenda do pãozinho","Padeiro das nuvens","Diretor do zoológico"),ru:xt("Ещё один поместится?","Легенда выпечки","Мастер булочек","Директор зоопарка")},Cc={ja:["8切れ、ちゃんとあるよ。","伝説のピザ泥棒","つまみ食いの名人","バレバレのつまみ食い犯","こっそり食べて8切れに。端から端へドラッグ","タップで食べる。ドラッグで寄せる","耳から切る。サラミは長押しで動く","端まで引くと切れるよ","ここに置く？","箱を閉じる","切れ","つまみ食い"],en:["Still Eight Slices!","Legendary Pizza Thief","Smooth Snacker","Caught Red-Handed","Sneak a bite. Keep 8 slices. Drag edge to edge","Tap to eat. Drag to hide the gap","Cut from crust. Hold to move toppings","Slice all the way across","Drop it here?","Close box"," slices","Eaten"],ko:["분명 여덟 조각인데?","전설의 피자 도둑","몰래 먹기 달인","딱 걸린 피자 도둑","몰래 먹고 8조각으로! 끝에서 끝까지 드래그","톡 눌러 먹고 드래그해서 붙여요","테두리에서 자르고 토핑은 꾹 눌러요","반대편 끝까지 그어 보세요","여기 둘까요?","상자 닫기","조각","몰래 먹은 양"],fr:["Encore huit parts !","As du chapardage","Petit malin","Pris la main dans le sac","Grignote en douce. Garde 8 parts. Glisse d’un bord à l’autre","Touche pour manger, glisse pour déplacer","Coupe du bord. Appui long sur le salami","Glisse jusqu’au bord","Poser ici ?","Fermer"," parts","Mangé"],it:["Sempre otto fette!","Ladro leggendario","Furbo","Beccato!","Ruba un morso ma lascia 8 fette. Taglia da bordo a bordo","Tocca per mangiare, trascina per spostare","Taglia dal bordo. Tieni il salame","Arriva fino al bordo","Qui?","Chiudi"," fette","Mangiato"],de:["Immer noch acht!","Legendärer Pizzadieb","Profi","Erwischt!","Nasche, aber lass 8 Stücke übrig. Von Rand zu Rand ziehen","Antippen zum Essen, ziehen zum Schieben","Vom Rand schneiden. Salami halten","Bis zum Rand ziehen","Hier?","Zu"," Stücke","Gegessen"],es:["¡Aún hay ocho!","Ladrón de leyenda","Ladrón experto","¡Te pillaron!","Roba un bocado y deja 8 trozos. Desliza de lado a lado","Toca para comer, arrastra para mover","Corta desde el borde. Mantén el salami","Llega hasta el borde","¿Aquí?","Cerrar"," trozos","Comido"],tr:["Hâlâ sekiz dilim!","Pizza efsanesi","Usta","Yakalandın","Gizlice ye ve 8 dilim bırak. Kenardan kenara sürükle","Yemek için dokun, taşımak için sürükle","Kenardan kes. Salamı basılı tut","Kenara kadar kes","Buraya mı?","Kapat"," dilim","Yenen"],"zh-CN":["明明还有八块！","传说中的披萨大盗","偷吃高手","当场被抓","偷吃后还要剩8块。从一边拖到另一边切开","点击偷吃，拖动拼好","从饼边切，长按挪动配料","拖到另一端","放这里？","盖盒","块","偷吃了"],"pt-BR":["Ainda tem oito!","Lenda da pizza","Mestre do furto","Flagra!","Belisque e deixe 8 fatias. Arraste de borda a borda","Toque para comer, arraste para mover","Corte da borda. Segure o salame","Corte até a borda","Aqui?","Fechar"," fatias","Comeu"],ru:["Всё ещё восемь!","Легенда пиццы","Умелец","Попался!","Поешьте тайком, оставьте 8 кусков. Режьте от края до края","Нажмите, чтобы съесть. Тяните кусок","Режьте с края. Зажмите колбасу","Режьте до края","Сюда?","Закрыть"," шт.","Съедено"]},Qv={ja:["なぞって切る","タップで食べる","端から端まで切って、タップでつまみ食い","好きな一切れをタップでつまみ食い","残りを8切れに。端から端までなぞって切る","残りを8切れに。ドラッグで寄せる"],en:["Swipe to cut","Tap to eat","Cut across the pizza, then tap a slice to eat it.","Tap any slice to sneak a bite.","Cut across the last piece to make 8 slices.","Drag the pieces together. Leave 8 slices."],ko:["그어서 자르기","톡 눌러 먹기","피자를 가로질러 자른 뒤 한 조각을 톡 눌러요.","먹고 싶은 조각을 톡 눌러요.","남은 피자를 끝에서 끝까지 그어 8조각으로!","드래그해서 붙이고 8조각을 남겨요."],fr:["Glisse pour couper","Touche pour manger","Coupe de bord à bord, puis touche une part pour la manger.","Touche la part que tu veux manger.","Recoupe la dernière part pour en faire 8.","Rapproche les morceaux. Laisse 8 parts."],it:["Scorri per tagliare","Tocca per mangiare","Taglia da bordo a bordo e tocca una fetta per mangiarla.","Tocca la fetta che vuoi mangiare.","Taglia la fetta rimasta per farne 8.","Avvicina le fette e lasciane 8."],de:["Zum Schneiden ziehen","Antippen zum Essen","Zieh von Rand zu Rand. Tippe dann ein Stück zum Essen an.","Tippe das Stück an, das du essen willst.","Schneide das letzte Stück in 8 Teile.","Schieb die Stücke zusammen. Lass 8 übrig."],es:["Desliza para cortar","Toca para comer","Corta de borde a borde y toca una porción para comerla.","Toca la porción que quieras comer.","Corta lo que queda en 8 porciones.","Junta las porciones y deja 8."],tr:["Kaydırıp kes","Dokun ve ye","Uçtan uca kes. Yemek için bir dilime dokun.","Yemek istediğin dilime dokun.","Son dilimi uçtan uca kesip 8 dilime böl.","Dilimleri birleştir ve 8 dilim bırak."],"zh-CN":["划一下切开","点一下偷吃","从饼边划到另一边，再点一块偷吃。","想吃哪块就点哪块。","把剩下的披萨切成8块。","拖动拼好，留下8块。"],"pt-BR":["Arraste para cortar","Toque para comer","Corte de ponta a ponta e toque numa fatia para comer.","Toque na fatia que quiser comer.","Corte a última fatia para ficar com 8.","Junte as fatias e deixe 8."],ru:["Проведи и разрежь","Нажми, чтобы съесть","Проведи от края до края и нажми на кусок, чтобы съесть.","Нажми на кусок, который хочешь съесть.","Разрежь остаток на 8 кусков.","Сдвинь куски. Оставь 8 штук."]};function tv(){const i={};for(const e of Object.keys(Cc)){const[t,n,r,a]=Cc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Rc={ja:["無加工です。","伝説の釣果盛り師","港の大物ハンター","小アジの名人","頭や尾を外にドラッグして大物に","親指や背景もドラッグで戻せるよ","撮影","一番あやしい所をタップ！","答え合わせ","親指","灯台","手すり","左手","お見通し！","ここが怪しい"],en:["No Filter.","Legendary Fish Faker","Big Catch Artist","Minnow Angler","Drag the head or tail out to grow it","Drag the thumb or scenery back","Snap","Tap the most suspicious spot!","Reveal","Thumb","Lighthouse","Railing","Left hand","Caught!","Giveaway"],ko:["무보정입니다.","전설의 월척 조작가","월척 사냥꾼","전갱이 낚시꾼","머리나 꼬리를 밖으로 당겨 보세요","엄지나 배경도 끌어서 되돌려 보세요","찰칵","가장 수상한 곳을 톡!","정답 보기","엄지","등대","난간","왼손","딱 걸렸다!","수상한 곳"],fr:["Sans retouche.","Pro du trucage","Belle prise","Petit pêcheur","Étire la tête ou la queue","Redresse le pouce ou le décor","Photo","Touche la zone la plus suspecte","Révéler","Pouce","Phare","Rampe","Main","Trouvé !","Indice"],it:["Senza ritocchi.","Re del ritocco","Preda gigante","Pescatore","Trascina il muso o la coda","Sistema il pollice o lo sfondo","Scatta","Tocca il punto più sospetto","Svela","Pollice","Faro","Barra","Mano","Beccato!","Indizio"],de:["Ohne Filter.","Meister der Tricks","Großer Fang","Angler","Ziehe an Kopf oder Schwanz","Zieh Daumen oder Kulisse zurück","Foto","Tippe auf die auffälligste Stelle","Zeigen","Daumen","Turm","Geländer","Hand","Erwischt!","Indiz"],es:["Sin retoques.","Leyenda del retoque","Gran captura","Pescador","Estira la cabeza o la cola","Arrastra el pulgar o el fondo","Foto","Toca lo más sospechoso","Revelar","Pulgar","Faro","Baranda","Mano","¡Bien!","Pista"],tr:["Filtresiz.","Efsane Düzenleyici","Büyük Balık","Balıkçı","Başı veya kuyruğu çek","Başparmağı veya arka planı düzelt","Çek","En şüpheli yere dokun","Göster","Parmak","Fener","Korkuluk","El","Bildin!","İpucu"],"zh-CN":["真的没修图。","传说中的钓鱼大师","巨物猎手","小鱼钓手","向外拖鱼头或鱼尾，把鱼变大","拖动拇指或背景也可以修复","拍照","点一下最可疑的地方！","看答案","拇指","灯塔","栏杆","左手","答对了！","破绽"],"pt-BR":["Sem filtro.","Lenda da Edição","Grande Pesca","Pescador","Puxe a cabeça ou a cauda","Ajuste o polegar ou o fundo","Foto","Toque no ponto mais suspeito","Revelar","Polegar","Farol","Grade","Mão","Acertou!","Pista"],ru:["Без фильтров.","Легенда ретуши","Крупный улов","Рыболов","Тяни рыбу за голову или хвост","Поправь палец или фон","Снять","Где подвох? Коснись экрана","Ответ","Палец","Маяк","Перила","Рука","Верно!","Улика"]};function nv(){const i={};for(const e of Object.keys(Rc)){const[t,n,r,a]=Rc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Pc={ja:["月、もうちょい右。","伝説の月撮り師","波待ちの写真家","浜辺の見習い","月をドラッグして、ハートの中へ","海までついてきた！","撮影","ハートに満月","主役は漁船でした","波ごと一枚","海辺の記念写真","海をなぞると、船も動くよ"],en:["Moon, a Little Right!","Legendary Moon Catcher","Tide Photographer","Beach Rookie","Drag the moon into the heart","Here comes the sea!","Snap","A moon full of love","Photobombed by a boat!","Caught a wave","A night by the sea","Swipe the sea to move the boat"],ko:["달아, 조금만 오른쪽으로!","전설의 달빛 사진사","파도 사진가","바닷가 초보","달을 드래그해 하트 안에 넣어 봐요","바다까지 따라오네!","촬영","하트 속 보름달","주인공은 어선이었다","파도까지 한 컷","바닷가 기념사진","바다를 쓸면 배도 움직여요"],fr:["Lune, un peu à droite !","Légende lunaire","Photographe des marées","Débutant","Glisse la lune dans le cœur","La mer suit !","Photo","Pleine lune au cœur","La vedette, un bateau !","Sur la vague","Nuit en mer","Fais glisser la mer pour bouger le bateau"],it:["Luna, più a destra!","Leggenda lunare","Fotografo di mare","Principiante","Trascina la luna nel cuore","Arriva il mare!","Foto","Luna nel cuore","Una barca in foto!","Sulla cresta","Notte al mare","Scorri sul mare per muovere la barca"],de:["Mond, weiter rechts!","Mondlegende","Wellenfotograf","Strandneuling","Zieh den Mond ins Herz","Das Meer kommt!","Foto","Mond im Herzen","Das Boot im Bild!","Auf der Welle","Nacht am Meer","Wisch übers Meer, um das Boot zu bewegen"],es:["Luna, ¡a la derecha!","Leyenda lunar","Fotógrafo de mareas","Novato","Arrastra la luna al corazón","¡Viene el mar!","Foto","Luna en el corazón","¡Se coló un barco!","Sobre la ola","Noche en el mar","Desliza el mar para mover el barco"],tr:["Ay, biraz sağa!","Ay efsanesi","Dalga fotoğrafçısı","Acemi","Ayı kalbe sürükle","Deniz de geliyor!","Fotoğraf","Kalpteki ay","Tekne de karede!","Dalga anı","Deniz kıyısı","Tekne için denizi kaydır"],"zh-CN":["月亮，再往右一点！","传说中的拍月大师","追浪摄影师","海边学徒","拖动月亮，放进爱心里","海水也跟来了！","拍照","爱心里的满月","渔船抢镜！","抓拍浪花","海滨留念","划动海面，船也会跟着动"],"pt-BR":["Lua, mais à direita!","Lenda lunar","Fotógrafo de marés","Novato","Arraste a lua para o coração","Lá vem o mar!","Foto","Lua no coração","Um barco roubou a cena!","Na onda","Noite à beira-mar","Deslize no mar para mover o barco"],ru:["Луна, чуть правее!","Легенда Луны","Фотограф приливов","Новичок","Перетащите луну в сердце","А вот и волна!","Снять","Луна в сердце","Лодка попала в кадр!","На гребне","Ночь у моря","Проведи по морю, чтобы сдвинуть лодку"]};function iv(){const i={};for(const e of Object.keys(Pc)){const[t,n,r,a]=Pc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Ku={ja:{title:"マシュマロ、うまくやける？",ranks:["伝説のマシュマロ焼き師","こんがり職人","焚き火の見習い"],finish:"焼き上がり",turn:"串を回す",hint:"ドラッグで移動",shake:"左右にサッと振って火を消そう",extinguished:"消えた！",split:"割って中を見てみよう"},en:{title:"Can You Toast It Golden All Over?",ranks:["Legendary Marshmallow Roaster","Golden Toast Artisan","Campfire Apprentice"],finish:"Done toasting",turn:"Turn skewer",hint:"Drag to move the skewer.",shake:"Shake side to side to put it out!",extinguished:"Flame’s out!",split:"Let’s see the middle."},fr:{title:"Une guimauve dorée de tous les côtés ?",ranks:["Légende de la guimauve grillée","Artisan du doré","Apprenti du feu de camp"],finish:"C’est grillé",turn:"Tourner",hint:"Glisse pour déplacer la brochette.",shake:"Secoue de gauche à droite !",extinguished:"Flamme éteinte !",split:"Voyons l’intérieur."},it:{title:"Un marshmallow dorato da ogni lato?",ranks:["Maestro dei marshmallow","Artigiano della doratura","Apprendista del falò"],finish:"È pronto",turn:"Gira",hint:"Trascina per muovere lo spiedo.",shake:"Scuoti da un lato all’altro!",extinguished:"Fiamma spenta!",split:"Vediamo com’è dentro."},de:{title:"Wird dein Marshmallow rundum goldbraun?",ranks:["Marshmallow-Meister","Goldbraun-Profi","Lagerfeuer-Lehrling"],finish:"Fertig geröstet",turn:"Spieß drehen",hint:"Ziehe, um den Spieß zu bewegen.",shake:"Zum Löschen hin und her schütteln!",extinguished:"Flamme aus!",split:"Schauen wir hinein."},es:{title:"¿Puedes dorar una nube por todos lados?",ranks:["Leyenda de las nubes tostadas","Maestro del dorado","Aprendiz de fogata"],finish:"Ya está tostada",turn:"Girar",hint:"Arrastra para mover el pincho.",shake:"¡Sacude de lado a lado para apagarla!",extinguished:"¡Se apagó!",split:"Veamos el interior."},tr:{title:"Marshmallow’un her yanı kızaracak mı?",ranks:["Efsane Marshmallow Ustası","Altın Kızartma Ustası","Kamp Ateşi Çırağı"],finish:"Kızartmayı bitir",turn:"Şişi çevir",hint:"Şişi sürükleyerek hareket ettir.",shake:"Söndürmek için sağa sola salla!",extinguished:"Alev söndü!",split:"İçine bakalım."},"zh-CN":{title:"棉花糖能烤得四面金黄吗？",ranks:["传奇棉花糖烤手","金黄烤制师","篝火学徒"],finish:"烤好了",turn:"转动竹签",hint:"拖动竹签调整位置",shake:"左右快速晃动，把火甩灭！",extinguished:"火灭了！",split:"掰开看看里面"},ko:{title:"마시멜로를 골고루 노릇하게 구울 수 있을까?",ranks:["전설의 마시멜로 장인","노릇노릇 굽기 달인","모닥불 수습생"],finish:"다 구웠어요",turn:"꼬치 돌리기",hint:"드래그해서 꼬치를 옮겨요.",shake:"좌우로 재빨리 흔들어 불을 꺼요!",extinguished:"불이 꺼졌어요!",split:"반으로 갈라 속을 봐요."},"pt-BR":{title:"Dá para dourar todo o marshmallow?",ranks:["Lenda do Marshmallow","Mestre do Dourado","Aprendiz de Fogueira"],finish:"Está pronto",turn:"Girar espeto",hint:"Arraste para mover o espeto.",shake:"Sacuda de um lado para o outro!",extinguished:"Apagou!",split:"Vamos ver por dentro."},ru:{title:"Сможешь подрумянить маршмеллоу со всех сторон?",ranks:["Легендарный мастер маршмеллоу","Мастер золотистой корочки","Ученик у костра"],finish:"Готово",turn:"Повернуть",hint:"Перетаскивайте шпажку пальцем.",shake:"Быстро качните шпажку из стороны в сторону!",extinguished:"Огонь погас!",split:"Посмотрим, что внутри."}},rv={ja:{title:"お好み焼き、でかくしすぎた。",ranks:["伝説の大返し職人","鉄板の名人","屋台の見習い"],hints:["おたまを外に滑らせて、生地を好きな形に","両側のヘラを片方ずつ、生地の下に差し込もう","軽く持ち上げて、奥にシュッと払う","着地は……？","ソースの刷毛で好きなところを塗ろう","指でマヨを描いて仕上げよう"],buttons:["ヘラを差す","持ち上げる","差し直す","マヨをかける","いただきます"],shapes:["丸ごと一枚","二つ折り","まっぷたつ"]},en:{title:"I Made It Too Big to Flip",ranks:["Legendary Griddle Flipper","Griddle Ace","Food Stall Rookie"],hints:["Sweep the ladle outward to shape your pancake.","Slide each spatula under the pancake, one at a time.","Lift gently, then flick toward the far edge.","Will it land?","Brush the pancake with brown sauce.","Draw your own mayonnaise pattern."],buttons:["Get the spatulas","Lift it","Adjust spatulas","Add mayo","Serve it"],shapes:["One piece","Folded over","Split in two"]},fr:{title:"Trop grande pour la retourner ?",ranks:["Légende de la spatule","As de la plaque","Apprenti du stand"],hints:["Étale la pâte vers les bords avec la louche.","Glisse les spatules sous la galette, une à une.","Soulève puis donne un coup vers le fond.","Va-t-elle bien retomber ?","Badigeonne la galette de sauce.","Dessine avec la mayonnaise."],buttons:["Prendre les spatules","Soulever","Replacer","Ajouter la mayo","Servir"],shapes:["D’un seul morceau","Pliée en deux","En deux morceaux"]},it:{title:"Troppo grande da girare?",ranks:["Leggenda della piastra","Asso della spatola","Apprendista al chiosco"],hints:["Stendi la pastella verso i bordi con il mestolo.","Infila le spatole sotto la frittella, una alla volta.","Solleva, poi dai un colpo verso il fondo.","Come atterrerà?","Spennella la salsa sulla frittella.","Disegna con la maionese."],buttons:["Prendi le spatole","Solleva","Ripiazza","Aggiungi maionese","Servi"],shapes:["Tutta intera","Piegata in due","In due pezzi"]},de:{title:"Zu groß zum Wenden?",ranks:["Legende am Teppan","Wendeprofi","Imbisslehrling"],hints:["Streiche den Teig mit der Kelle nach außen.","Schiebe beide Wender einzeln unter den Fladen.","Hebe ihn an und schnippe ihn nach hinten.","Wie landet er wohl?","Bestreiche den Fladen mit Sauce.","Male mit Mayonnaise."],buttons:["Wender nehmen","Anheben","Neu ansetzen","Mayo dazu","Servieren"],shapes:["Am Stück","Zusammengeklappt","Zweigeteilt"]},es:{title:"¿Demasiado grande para voltearla?",ranks:["Leyenda de la plancha","As de la espátula","Aprendiz del puesto"],hints:["Extiende la masa hacia fuera con el cucharón.","Mete las dos espátulas debajo, una a una.","Levanta y desliza rápido hacia el fondo.","¿Cómo caerá?","Pinta la tortita con salsa.","Dibuja con la mayonesa."],buttons:["Tomar espátulas","Levantar","Recolocar","Añadir mayonesa","Servir"],shapes:["De una pieza","Doblada","Partida en dos"]},tr:{title:"Çevirmek için fazla mı büyük?",ranks:["Efsane Izgara Ustası","Spatula Ustası","Tezgâh Çırağı"],hints:["Hamuru kepçeyle dışa doğru yay.","Spatulaları birer birer altına kaydır.","Hafifçe kaldırıp ileri doğru savur.","Nasıl düşecek?","Üzerine sos sür.","Mayonezle desen çiz."],buttons:["Spatulaları al","Kaldır","Yeniden yerleştir","Mayonez ekle","Servis et"],shapes:["Tek parça","Katlandı","İkiye ayrıldı"]},"zh-CN":{title:"大阪烧，摊得太大了。",ranks:["传说中的翻饼大师","铁板高手","小摊学徒"],hints:["用勺子向外推，摊出喜欢的形状","把两把铲子从两侧分别插进饼底","轻轻抬起，再向前快速一甩","能稳稳落下吗？","用刷子在饼上涂酱汁","用蛋黄酱画出喜欢的花纹"],buttons:["拿起铲子","抬起来","调整铲子","挤蛋黄酱","上菜"],shapes:["完整一张","对折了","裂成两半"]},ko:{title:"오코노미야키를 너무 크게 부쳤다",ranks:["전설의 뒤집기 장인","철판의 달인","포장마차 견습생"],hints:["국자로 반죽을 바깥쪽으로 펴 보세요.","뒤집개를 하나씩 양옆에서 밀어 넣으세요.","살짝 들어 올렸다가 앞으로 휙 밀어 보세요.","잘 착지할까요?","솔로 소스를 발라 보세요.","마요네즈로 그림을 그려 보세요."],buttons:["뒤집개 잡기","들어 올리기","다시 끼우기","마요네즈 뿌리기","완성"],shapes:["통째로 한 장","반으로 접힘","두 동강"]},"pt-BR":{title:"Grande demais para virar?",ranks:["Lenda da Chapa","Mestre da Espátula","Aprendiz da Barraca"],hints:["Espalhe a massa para fora com a concha.","Encaixe uma espátula de cada lado, uma por vez.","Levante e dê um toque rápido para a frente.","Como vai cair?","Pincele o molho na panqueca.","Desenhe com maionese."],buttons:["Pegar espátulas","Levantar","Reposicionar","Colocar maionese","Servir"],shapes:["Inteira","Dobrada","Em dois pedaços"]},ru:{title:"Слишком большой, чтобы перевернуть?",ranks:["Легенда гриля","Мастер лопатки","Ученик повара"],hints:["Распредели тесто половником от центра к краям.","Подведи лопатки под блин по очереди.","Приподними и резко толкни к дальнему краю.","Как он приземлится?","Смажь блин соусом.","Нарисуй узор майонезом."],buttons:["Взять лопатки","Приподнять","Поправить","Добавить майонез","Подать"],shapes:["Целый","Сложился пополам","В двух частях"]}},jv={ja:["割れた！ ヘラでそれぞれのかけらを寄せよう","ソースを塗る"],en:["It split! Slide the pieces together with the spatula.","Brush on sauce"],fr:["Elle s’est cassée ! Rapproche les morceaux à la spatule.","Passer la sauce"],it:["Si è rotta! Riavvicina i pezzi con la spatola.","Spennella la salsa"],de:["Zerbrochen! Schiebe die Stücke mit dem Wender zusammen.","Sauce auftragen"],es:["¡Se partió! Acerca las piezas con la espátula.","Poner salsa"],tr:["Bölündü! Parçaları spatulayla birbirine yaklaştır.","Sos sür"],"zh-CN":["裂开了！用铲子把两块饼推到一起","刷酱汁"],ko:["갈라졌어요! 뒤집개로 조각을 모아 보세요.","소스 바르기"],"pt-BR":["Partiu! Junte os pedaços com a espátula.","Pincelar o molho"],ru:["Разломился! Сдвинь кусочки лопаткой.","Смазать соусом"]},av={ja:{title:"テーブルクロス、抜けるよね？",ranks:["伝説のクロス引き師","食卓の手品師","見習いウェイター"],arrange:"棚から食器を並べよう。お皿の上にも重ねられるよ",arm:"布を引く",pull:"手前の布をつかんで、サッと引いて離そう",watch:"グラスが止まるまで……",saved:"残った食器"},en:{title:"Can You Pull the Tablecloth?",ranks:["Legendary Tablecloth Magician","Tableside Illusionist","Apprentice Waiter"],arrange:"Set the table from the shelf. Try stacking the dishes.",arm:"Pull the cloth",pull:"Grab the front hem, swipe out and release.",watch:"Wait for the last glass…",saved:"Still standing"},fr:{title:"Tu retires la nappe ?",ranks:["Légende du tour de nappe","Magicien de la table","Apprenti serveur"],arrange:"Prends la vaisselle sur l’étagère. Tu peux l’empiler.",arm:"Tirer la nappe",pull:"Saisis le bord, tire vers toi et lâche.",watch:"Le dernier verre oscille…",saved:"Encore debout"},it:{title:"Riesci a sfilare la tovaglia?",ranks:["Leggenda della tovaglia","Prestigiatore a tavola","Cameriere apprendista"],arrange:"Apparecchia dallo scaffale. Puoi impilare le stoviglie.",arm:"Sfila la tovaglia",pull:"Afferra il bordo, tira verso di te e lascia.",watch:"Occhio all’ultimo bicchiere…",saved:"Ancora in piedi"},de:{title:"Kriegst du die Tischdecke raus?",ranks:["Legende des Tischdeckentricks","Tischzauberer","Kellnerlehrling"],arrange:"Deck den Tisch vom Regal aus. Du kannst Geschirr stapeln.",arm:"Tuch ziehen",pull:"Greif den vorderen Saum, zieh und lass los.",watch:"Das letzte Glas wackelt noch…",saved:"Stehen geblieben"},es:{title:"¿Puedes sacar el mantel?",ranks:["Leyenda del mantel","Ilusionista de mesa","Aprendiz de camarero"],arrange:"Pon la mesa desde el estante. Puedes apilar la vajilla.",arm:"Tirar del mantel",pull:"Agarra el borde, tira hacia ti y suelta.",watch:"Esa última copa…",saved:"Siguen en pie"},tr:{title:"Masa örtüsünü çekebilir misin?",ranks:["Efsane Örtü Sihirbazı","Masa Sihirbazı","Çırak Garson"],arrange:"Raftan eşya alıp masayı kur. Tabakları üst üste koyabilirsin.",arm:"Örtüyü çek",pull:"Ön kenarı tut, kendine doğru çek ve bırak.",watch:"Son bardak hâlâ sallanıyor…",saved:"Ayakta kalan"},"zh-CN":{title:"能把桌布抽出来吗？",ranks:["传说中的抽桌布大师","餐桌魔术师","见习服务员"],arrange:"从架子上取餐具摆桌，也可以叠在盘子上。",arm:"抽桌布",pull:"抓住前面的布边，向外一抽再松手。",watch:"最后一个杯子还在晃……",saved:"站稳的餐具"},ko:{title:"식탁보, 뺄 수 있지?",ranks:["전설의 식탁보 마술사","식탁의 마술사","견습 웨이터"],arrange:"선반의 식기를 놓아 보세요. 접시 위에 쌓을 수도 있어요.",arm:"식탁보 당기기",pull:"앞쪽 끝을 잡고 몸 쪽으로 휙 당겨 놓으세요.",watch:"마지막 잔이 멈출 때까지…",saved:"남은 식기"},"pt-BR":{title:"Consegue puxar a toalha?",ranks:["Lenda do Truque da Toalha","Ilusionista da Mesa","Aprendiz de Garçom"],arrange:"Ponha a mesa com a louça da prateleira. Dá para empilhar.",arm:"Puxar a toalha",pull:"Segure a borda, puxe para você e solte.",watch:"O último copo ainda balança…",saved:"Ainda de pé"},ru:{title:"Сможешь выдернуть скатерть?",ranks:["Легенда трюка со скатертью","Застольный фокусник","Официант-ученик"],arrange:"Накрой стол посудой с полки. Её можно ставить друг на друга.",arm:"Потянуть скатерть",pull:"Схвати ближний край, потяни к себе и отпусти.",watch:"Последний бокал ещё качается…",saved:"Осталось стоять"}},ex={ja:{awards:["うさぎをゲット！","くまをゲット！","アザラシをゲット！"],progress:["全3種類コンプリート！","残り1体","残り2体"],continueLabel:"続ける"},en:{awards:["Got the rabbit!","Got the bear!","Got the seal!"],progress:["Collected all 3 plushies!","1 plushie left","2 plushies left"],continueLabel:"Continue"},fr:{awards:["Le lapin est à toi !","L’ours est à toi !","Le phoque est à toi !"],progress:["Les 3 peluches sont à toi !","Encore 1 peluche","Encore 2 peluches"],continueLabel:"Continuer"},it:{awards:["Hai preso il coniglio!","Hai preso l’orso!","Hai preso la foca!"],progress:["Hai tutti e 3 i peluche!","Resta 1 peluche","Restano 2 peluche"],continueLabel:"Continua"},de:{awards:["Hase geangelt!","Bär geangelt!","Robbe geangelt!"],progress:["Alle 3 Kuscheltiere gesammelt!","Noch 1 Kuscheltier","Noch 2 Kuscheltiere"],continueLabel:"Weiter"},es:{awards:["¡Atrapaste al conejo!","¡Atrapaste al oso!","¡Atrapaste a la foca!"],progress:["¡Ya tienes los 3 peluches!","Queda 1 peluche","Quedan 2 peluches"],continueLabel:"Continuar"},tr:{awards:["Tavşanı kaptın!","Ayıyı kaptın!","Foku kaptın!"],progress:["Üç peluşu da topladın!","1 peluş kaldı","2 peluş kaldı"],continueLabel:"Devam et"},"zh-CN":{awards:["抓到兔子啦！","抓到小熊啦！","抓到海豹啦！"],progress:["3种玩偶集齐啦！","还剩1只","还剩2只"],continueLabel:"继续"},ko:{awards:["토끼를 뽑았어요!","곰을 뽑았어요!","물범을 뽑았어요!"],progress:["인형 3종을 모두 모았어요!","1개 남았어요","2개 남았어요"],continueLabel:"계속하기"},"pt-BR":{awards:["Pegou o coelho!","Pegou o urso!","Pegou a foca!"],progress:["Conseguiu os 3 bichinhos!","Falta 1 bichinho","Faltam 2 bichinhos"],continueLabel:"Continuar"},ru:{awards:["Зайчик твой!","Мишка твой!","Тюлень твой!"],progress:["Все 3 игрушки собраны!","Осталась 1 игрушка","Осталось 2 игрушки"],continueLabel:"Продолжить"}},sv={ja:{title:"そのぬいぐるみ、タグで取れる？",ranks:["伝説のタグ取り師","ぬいぐるみ救出職人","クレーン見習い"],aim:"ドラッグで爪を金色の輪に合わせ、離して下ろす",carry:"アームが落とし口へ戻っています",missed:"空振り！ 次はどの爪を通す？",slipped:"すべった！ 動いたぬいぐるみをもう一度",won:"景品ゲット！",hooked:"タグに爪が通った",gripped:"ボディをつかんだ",finish:"ここで終了",empty:"空振り"},en:{title:"Can You Hook the Plush Tag?",ranks:["Legendary Loop Catcher","Plush Wrangler","Claw Apprentice"],aim:"Drag a claw tip over a gold loop. Release to lower.",carry:"The claw is returning to the chute.",missed:"Missed! Which tip will you line up next?",slipped:"It slipped! Try its new position.",won:"Prize won!",hooked:"Hooked the tag",gripped:"Body grip",finish:"Finish here",empty:"Empty claw"},fr:{title:"Peux-tu attraper la boucle ?",ranks:["Légende du grappin","As des peluches","Apprenti du grappin"],aim:"Glisse une griffe sur un anneau doré, puis relâche.",carry:"La pince revient vers la trappe.",missed:"Raté ! Essaie avec une autre griffe.",slipped:"Elle a glissé ! Retente ta chance.",won:"Peluche gagnée !",hooked:"Boucle accrochée",gripped:"Corps saisi",finish:"Terminer ici",empty:"Pince vide"},it:{title:"Riesci ad agganciare il peluche?",ranks:["Leggenda del gancio","Asso dei peluche","Apprendista della gru"],aim:"Porta un artiglio su un anello dorato e rilascia.",carry:"La pinza sta tornando allo scivolo.",missed:"Mancato! Prova con un altro artiglio.",slipped:"È scivolato! Riprova nella nuova posizione.",won:"Premio vinto!",hooked:"Anello agganciato",gripped:"Presa sul corpo",finish:"Termina qui",empty:"Pinza vuota"},de:{title:"Angelst du das Plüschtier an der Schlaufe?",ranks:["Legende am Greifer","Plüschtier-Profi","Greiferlehrling"],aim:"Zieh eine Greiferspitze über eine goldene Schlaufe. Loslassen!",carry:"Der Greifer fährt zurück zum Ausgabeschacht.",missed:"Daneben! Versuch eine andere Spitze.",slipped:"Abgerutscht! Versuch es an der neuen Stelle.",won:"Preis gewonnen!",hooked:"Schlaufe erwischt",gripped:"Am Körper gepackt",finish:"Beenden",empty:"Leerer Greifer"},es:{title:"¿Puedes enganchar el peluche?",ranks:["Leyenda del gancho","As de los peluches","Aprendiz de grúa"],aim:"Arrastra una punta sobre un aro dorado y suelta.",carry:"La garra vuelve a la salida.",missed:"¡Fallaste! Prueba con otra punta.",slipped:"¡Se resbaló! Prueba donde ha caído.",won:"¡Premio conseguido!",hooked:"Aro enganchado",gripped:"Agarre del cuerpo",finish:"Terminar aquí",empty:"Garra vacía"},tr:{title:"Peluşu halkasından yakalar mısın?",ranks:["Efsane Halka Avcısı","Peluş Ustası","Pençe Çırağı"],aim:"Bir pençe ucunu altın halkanın üstüne sürükleyip bırak.",carry:"Pençe çıkışa dönüyor.",missed:"Iskaladın! Başka bir uçla dene.",slipped:"Kaydı! Yeni konumunda tekrar dene.",won:"Ödülü kazandın!",hooked:"Halka yakalandı",gripped:"Gövdeden tutuldu",finish:"Burada bitir",empty:"Boş pençe"},"zh-CN":{title:"能勾住玩偶的吊环吗？",ranks:["传说中的勾环大师","抓娃娃高手","抓娃娃学徒"],aim:"拖动爪尖对准金色吊环，松手下爪。",carry:"机械爪正在返回出口。",missed:"抓空了！换个爪尖试试？",slipped:"滑掉了！换个角度再来。",won:"抓到玩偶啦！",hooked:"勾住吊环",gripped:"抓住身体",finish:"结束挑战",empty:"抓空了"},ko:{title:"인형을 고리로 뽑을 수 있을까?",ranks:["전설의 고리 낚시꾼","인형뽑기 달인","집게 견습생"],aim:"집게 끝을 금색 고리에 맞추고 손을 떼세요.",carry:"집게가 배출구로 돌아가고 있어요.",missed:"빗나갔어! 다른 집게 끝을 노려볼까요?",slipped:"미끄러졌어! 옮겨 간 자리에서 다시 도전해요.",won:"인형 획득!",hooked:"고리를 걸었어요",gripped:"몸통을 잡았어요",finish:"여기서 마치기",empty:"빈 집게"},"pt-BR":{title:"Pega o bichinho pela alça?",ranks:["Lenda da Garra","Mestre dos Bichinhos","Aprendiz da Garra"],aim:"Arraste uma ponta até a argola dourada e solte.",carry:"A garra está voltando para a saída.",missed:"Errou! Tente outra ponta.",slipped:"Escapou! Tente na nova posição.",won:"Prêmio conquistado!",hooked:"Alça fisgada",gripped:"Pegou pelo corpo",finish:"Terminar aqui",empty:"Garra vazia"},ru:{title:"Подцепишь игрушку за петельку?",ranks:["Легенда ловли за петлю","Мастер мягких игрушек","Ученик крановщика"],aim:"Наведи зубец на золотую петлю и отпусти.",carry:"Клешня возвращается к лотку.",missed:"Мимо! Попробуй другим зубцом.",slipped:"Выскользнула! Попробуй ещё раз.",won:"Приз твой!",hooked:"Зацеп за петлю",gripped:"Захват за туловище",finish:"Закончить",empty:"Пустая клешня"}},sn=(i,e,t,n,r,a,s)=>({title:i,ranks:e,hint:t,shallow:n,deep:r,finish:a,longest:s}),ov={ja:sn("りんごの皮、どこまでつながる？",["伝説のりんご皮むき師","ひと巻きの達人","果物屋の見習い"],"横になぞってりんごを回す。指を上下すると刃の深さが変わるよ","刃が浮いてる。指を少し手前に","深く入った！　少し奥に戻そう","皮を並べる","最長"),en:sn("How Long Can You Peel an Apple?",["Legendary Apple Peeler","Ribbon Artist","Fruit Stand Rookie"],"Swipe sideways to turn the apple. Move up or down to set the blade depth.","The blade is skimming. Pull down a little.","Cutting deep! Ease the blade back up.","Lay out the peel","Longest"),fr:sn("Quelle longueur de pelure ?",["Légende de la pelure","Artiste du ruban","Apprenti fruitier"],"Glisse de côté pour tourner. Monte ou descends pour régler la lame.","La lame effleure la peau. Descends un peu.","Trop profond ! Remonte un peu.","Étaler la pelure","Record"),it:sn("Quanto è lunga la tua buccia?",["Leggenda delle mele","Artista del nastro","Apprendista fruttivendolo"],"Scorri di lato per girare. Muovi il dito in verticale per regolare la lama.","La lama sfiora la buccia. Scendi un po’.","Troppo a fondo! Risali un po’.","Stendi la buccia","Più lunga"),de:sn("Wie lang wird deine Apfelschale?",["Apfelschällegende","Schalenkünstler","Obststandlehrling"],"Wische seitlich zum Drehen. Hoch und runter ändert die Schnitttiefe.","Die Klinge streift die Schale. Zieh etwas nach unten.","Zu tief! Geh etwas nach oben.","Schale auslegen","Längste"),es:sn("¿Cuánto mide tu tira de manzana?",["Leyenda de la manzana","Artista de la espiral","Aprendiz de frutero"],"Desliza de lado para girar. Sube o baja el dedo para ajustar la cuchilla.","La hoja roza la piel. Baja un poco.","¡Muy profundo! Sube un poco.","Extender la piel","Más larga"),tr:sn("Elma kabuğun ne kadar uzun?",["Efsane Elma Soyucu","Şerit Ustası","Manav Çırağı"],"Elmayı çevirmek için yana kaydır. Bıçak derinliği için yukarı ya da aşağı kaydır.","Bıçak yüzeyde. Biraz aşağı çek.","Çok derin! Biraz yukarı çek.","Kabuğu ser","En uzun"),"zh-CN":sn("苹果皮能削多长？",["传说中的削皮大师","果皮艺术家","水果摊学徒"],"左右滑动转苹果，上下滑动调刀深。","刀刃擦过果皮，往下滑一点。","削深了！往上退一点。","摊开果皮","最长"),ko:sn("사과 껍질, 얼마나 길게 깎을까?",["전설의 사과 깎기 장인","껍질 리본 장인","과일 가게 견습생"],"옆으로 밀어 사과를 돌리고 위아래로 칼 깊이를 조절해요.","칼이 떠 있어요. 조금 아래로.","너무 깊어요! 조금 위로.","껍질 펼치기","최장"),"pt-BR":sn("Até onde vai a casca da maçã?",["Lenda da Maçã","Artista da Espiral","Aprendiz de Feira"],"Deslize de lado para girar. Suba ou desça o dedo para ajustar a lâmina.","A lâmina só roçou. Desça um pouco.","Fundo demais! Suba um pouco.","Estender a casca","Mais longa"),ru:sn("Какой длины получится кожура?",["Легенда яблочной кожуры","Мастер спирали","Ученик лавочника"],"Веди вбок, чтобы крутить яблоко. Вверх и вниз — глубина лезвия.","Лезвие скользит сверху. Потяни вниз.","Слишком глубоко! Подними лезвие.","Разложить кожуру","Длина")},on=(i,e,t,n,r,a,s)=>({title:i,ranks:e,hint:t,wet:n,broken:r,finish:a,caught:s}),lv={ja:on("金魚すくい、何匹いける？",["伝説の金魚すくい師","縁日の金魚名人","屋台の見習い"],"水を押してポイを沈め、金魚の下で指を離そう","紙がふやけてきた。そっと離そう","ポイが破れた！　お椀に何匹いるかな","お椀を見る","すくった金魚"),en:on("How Many Goldfish Can You Scoop?",["Legendary Goldfish Scooper","Festival Net Ace","Festival Stall Rookie"],"Press to dip the paper net. Slide under a fish and let go to lift.","The paper is soaking through. Lift gently.","The paper tore! Check your bowl.","See my bowl","Goldfish caught"),fr:on("Combien de poissons peux-tu attraper ?",["Légende du filet","As de la kermesse","Apprenti du stand"],"Appuie pour plonger le filet. Glisse sous un poisson et relâche.","Le papier se détrempe. Soulève doucement.","Le papier a craqué ! Regarde le bol.","Voir le bol","Poissons pris"),it:on("Quanti pesci rossi riesci a prendere?",["Leggenda del retino","Asso della sagra","Apprendista dello stand"],"Premi per immergere il retino. Scorri sotto un pesce e rilascia.","La carta è fradicia. Solleva piano.","La carta si è rotta! Guarda nella ciotola.","Guarda la ciotola","Pesci presi"),de:on("Wie viele Goldfische fängst du?",["Goldfischlegende","Jahrmarktsprofi","Standneuling"],"Drücke, um das Papiernetz einzutauchen. Unter einen Fisch schieben und loslassen.","Das Papier weicht durch. Hebe vorsichtig an.","Das Papier ist gerissen! Schau in die Schale.","Schale ansehen","Gefangene Fische"),es:on("¿Cuántos peces puedes pescar?",["Leyenda de los peces","As de la feria","Aprendiz de puesto"],"Presiona para hundir la red. Deslízala bajo un pez y suelta.","El papel se está empapando. Levanta con cuidado.","¡Se rompió el papel! Mira el cuenco.","Ver mi cuenco","Peces atrapados"),tr:on("Kaç Japon balığı yakalarsın?",["Efsane Balık Ustası","Panayır Ustası","Tezgâh Çırağı"],"Ağı batırmak için bas. Balığın altına kaydır ve kaldırmak için bırak.","Kâğıt su çekiyor. Yavaşça kaldır.","Kâğıt yırtıldı! Kâseye bak.","Kâseye bak","Yakalanan balık"),"zh-CN":on("捞金鱼，能捞几条？",["传说中的捞鱼大师","庙会捞鱼高手","摊位学徒"],"按住让纸网下沉，滑到鱼身下再松手。","纸网湿透了，轻轻提起来。","纸网破了！看看碗里有几条。","看鱼碗","捞到的金鱼"),ko:on("금붕어 몇 마리나 뜰 수 있을까?",["전설의 금붕어 장인","축제의 뜰채 달인","노점 견습생"],"눌러서 종이 뜰채를 담그고 물고기 밑에서 손을 떼세요.","종이가 젖었어요. 살짝 들어 올려요.","종이가 찢어졌어요! 그릇을 보세요.","그릇 보기","잡은 금붕어"),"pt-BR":on("Quantos peixinhos você consegue pegar?",["Lenda dos Peixinhos","Ás da Festa","Aprendiz da Barraca"],"Pressione para mergulhar a rede. Deslize sob um peixe e solte.","O papel está encharcando. Levante devagar.","O papel rasgou! Confira a tigela.","Ver minha tigela","Peixes pegos"),ru:on("Сколько золотых рыбок поймаешь?",["Легенда золотых рыбок","Мастер сачка","Новичок ярмарки"],"Нажми, чтобы опустить сачок. Подведи под рыбку и отпусти.","Бумага размокает. Поднимай осторожно.","Бумага порвалась! Загляни в миску.","Посмотреть улов","Поймано рыбок")};function ln(i,e,t,n,r){return{title:i,ranks:e,hints:t,buttons:n,finishes:r}}const cv={ja:ln("いちごに、チョコを落としてく。",["伝説のいちご職人","いちごのショコラティエ","見習いショコラティエ"],["いちごをチョコにくぐらせて、くるっとひと回し","手前の色を選んで、いちごに線やナッツをのせよう"],["お皿にのせる","できあがり"],["白チョコ","ルビーチョコ","ピスタチオ"]),en:ln("A Strawberry in a Chocolate Bath",["Legendary Berry Dipper","Berry Chocolatier","Apprentice Dipper"],["Dip the berry in the bowl and swirl it through the chocolate.","Pick a topping along the front, then draw on the berry."],["Plate it","Serve"],["White chocolate","Ruby chocolate","Pistachio"]),fr:ln("Une fraise au chocolat",["Légende de la fraise","Chocolatier des fraises","Apprenti chocolatier"],["Trempe la fraise et fais-la tourner dans le chocolat.","Choisis un nappage devant toi et décore la fraise."],["Dresser","Servir"],["Chocolat blanc","Chocolat rubis","Pistache"]),it:ln("Una fragola nel cioccolato",["Leggenda delle fragole","Cioccolatiere delle fragole","Apprendista cioccolatiere"],["Immergi la fragola e falla girare nel cioccolato.","Scegli un ingrediente in basso e decora la fragola."],["Impiatta","Servi"],["Cioccolato bianco","Cioccolato ruby","Pistacchio"]),de:ln("Erdbeere im Schokobad",["Legendäre Erdbeerkunst","Erdbeer-Chocolatier","Pralinenlehrling"],["Tauche die Erdbeere ein und ziehe Kreise in der Schokolade.","Wähle vorne eine Zutat und verziere die Erdbeere."],["Anrichten","Servieren"],["Weiße Schokolade","Rubinschokolade","Pistazie"]),es:ln("Una fresa bañada en chocolate",["Leyenda de las fresas","Chocolatero de fresas","Aprendiz de chocolatero"],["Sumerge la fresa y gírala dentro del chocolate.","Elige un adorno de la fila inferior y decora la fresa."],["Emplatar","Servir"],["Chocolate blanco","Chocolate rubí","Pistacho"]),tr:ln("Çikolataya Batırılmış Çilek",["Efsane Çilek Ustası","Çilek Çikolatacısı","Çikolatacı Çırağı"],["Çileği kaseye batırıp çikolatada döndür.","Önden bir süs seçip çileğin üzerine çiz."],["Tabağa al","Servis et"],["Beyaz çikolata","Yakut çikolata","Antep fıstığı"]),"zh-CN":ln("给草莓淋上巧克力",["传奇草莓巧匠","草莓巧克力师","巧克力学徒"],["把草莓浸进巧克力里，轻轻打个圈。","选下方的配料，在草莓上画出花纹。"],["装盘","完成"],["白巧克力","红宝石巧克力","开心果"]),ko:ln("딸기에 초콜릿을 입혀요",["전설의 딸기 장인","딸기 쇼콜라티에","견습 쇼콜라티에"],["딸기를 초콜릿에 담그고 빙글 돌려 보세요.","아래에서 토핑을 골라 딸기를 꾸며 보세요."],["접시에 담기","완성"],["화이트초콜릿","루비초콜릿","피스타치오"]),"pt-BR":ln("Um morango no banho de chocolate",["Lenda dos morangos","Chocolatier de morangos","Aprendiz de chocolatier"],["Mergulhe o morango e gire no chocolate.","Escolha uma cobertura na frente e decore o morango."],["Empratar","Servir"],["Chocolate branco","Chocolate rubi","Pistache"]),ru:ln("Клубника в шоколадной ванне",["Легендарный мастер клубники","Клубничный шоколатье","Ученик шоколатье"],["Окуни ягоду и покружи её в шоколаде.","Выбери посыпку в нижнем ряду и укрась ягоду."],["На тарелку","Подать"],["Белый шоколад","Рубиновый шоколад","Фисташки"])},tx={ja:"お皿のふちを横になぞると、いちごの裏にも描けるよ",en:"Drag across the plate rim to roll the berry and decorate the other side.",fr:"Fais glisser le bord de l’assiette pour rouler la fraise et décorer l’autre côté.",it:"Trascina il bordo del piatto per girare la fragola e decorare l’altro lato.",de:"Streiche über den Tellerrand, um die Erdbeere zu rollen und die Rückseite zu verzieren.",es:"Desliza el dedo por el borde del plato para girar la fresa y decorar el otro lado.",tr:"Çileği döndürüp öbür tarafını süslemek için tabağın kenarını yana kaydır.","zh-CN":"横向拖动盘边，翻动草莓就能装饰背面。",ko:"접시 가장자리를 옆으로 밀면 딸기를 굴려 뒷면도 꾸밀 수 있어요.","pt-BR":"Arraste a borda do prato para rolar o morango e decorar o outro lado.",ru:"Проведи по краю тарелки, чтобы повернуть ягоду и украсить другую сторону."};function cn(i,e,t,n,r){return{title:i,ranks:e,hints:t,buttons:n,shapes:r}}const uv={ja:cn("砂のプリン、きれいに抜ける？",["伝説の砂プリン職人","浜辺の造形師","砂遊び見習い"],["左右の砂をすくって、バケツに落とそう","スコップの背で砂をまんべんなくポンポン","バケツをつかんで、画面の上へそっと引いて","手前の貝や旗を選んで、好きなところに飾ろう"],["砂をならす","ひっくり返す","飾る","できあがり"],["きれいに抜けた","波打つお城","ころんと砂山"]),en:cn("Can You Unmold the Sandcastle?",["Legendary Sand Sculptor","Shoreline Architect","Beach Apprentice"],["Scoop sand from either side and drop it into the pail.","Pat the sand all around with the back of the shovel.","Grab the bucket and slide slowly up the screen.","Choose a shell or flag in front and plant it on the beach."],["Pack the sand","Turn it over","Decorate","Finish"],["Clean mold","Wavy castle","Tumbled dune"]),fr:cn("Le château va-t-il tenir ?",["Légende du sable","Architecte de plage","Apprenti des dunes"],["Prends du sable de chaque côté et verse-le dans le seau.","Tasse partout avec le dos de la pelle.","Attrape le seau et glisse doucement vers le haut.","Choisis devant toi un coquillage ou un drapeau à planter."],["Tasser","Retourner","Décorer","Terminer"],["Moulage net","Château ondulé","Petite dune"]),it:cn("Il castello resterà in piedi?",["Leggenda della sabbia","Architetto di spiaggia","Apprendista delle dune"],["Raccogli la sabbia ai lati e versala nel secchiello.","Compatta tutta la sabbia col dorso della pala.","Afferra il secchio e fallo scorrere lentamente verso l’alto.","Scegli davanti una conchiglia o una bandiera e posizionala."],["Compatta","Capovolgi","Decora","Fine"],["Stampo perfetto","Castello ondulato","Duna crollata"]),de:cn("Hält die Sandburg?",["Sandburgenlegende","Strandbaumeister","Sandburgenlehrling"],["Schaufle Sand von den Seiten in den Eimer.","Klopfe den Sand rundherum mit dem Schaufelrücken fest.","Ziehe den Eimer langsam zum oberen Bildschirmrand.","Wähle vorne eine Muschel oder Fahne und platziere sie."],["Sand festklopfen","Umdrehen","Verzieren","Fertig"],["Saubere Form","Wellige Burg","Kleine Düne"]),es:cn("¿Aguantará el castillo de arena?",["Leyenda de la arena","Arquitecto de playa","Aprendiz de las dunas"],["Recoge arena de los lados y échala en el cubo.","Compacta toda la arena con el dorso de la pala.","Agarra el cubo y deslízalo despacio hacia arriba.","Elige una concha o bandera delante y colócala."],["Compactar","Voltear","Decorar","Terminar"],["Molde limpio","Castillo ondulado","Duna desmoronada"]),tr:cn("Kum Kalesi Ayakta Kalacak mı?",["Efsane Kum Heykeltıraşı","Kumsal Mimarı","Kum Çırağı"],["İki yandan kum alıp kovaya bırak.","Küreğin arkasıyla her tarafı bastır.","Kovayı tut ve ekranda yavaşça yukarı çek.","Önden bir kabuk veya bayrak seçip kuma yerleştir."],["Kumu sıkıştır","Ters çevir","Süsle","Bitir"],["Düzgün kalıp","Dalgalı kale","Küçük kumul"]),"zh-CN":cn("沙堡能完整脱模吗？",["传奇沙雕大师","海滩建筑师","沙雕学徒"],["从两边铲起沙子，放进桶里。","用铲背把每一处都拍实。","抓住桶，慢慢向屏幕上方提。","选前面的贝壳或小旗，放到喜欢的位置。"],["拍实沙子","翻转","装饰","完成"],["完整脱模","波浪沙堡","小小沙丘"]),ko:cn("모래성, 예쁘게 나올까?",["전설의 모래 조각가","해변의 건축가","모래성 견습생"],["양쪽에서 모래를 떠서 양동이에 넣으세요.","삽 뒷면으로 모래를 골고루 두드리세요.","양동이를 잡고 화면 위쪽으로 천천히 끌어 주세요.","앞쪽의 조개나 깃발을 골라 원하는 자리에 놓으세요."],["모래 다지기","뒤집기","꾸미기","완성"],["깔끔한 모래성","물결 모래성","작은 모래 언덕"]),"pt-BR":cn("O castelo de areia vai ficar em pé?",["Lenda da escultura em areia","Arquiteto da praia","Aprendiz das dunas"],["Pegue areia dos lados e despeje no balde.","Bata por toda parte com as costas da pá.","Segure o balde e arraste devagar para cima.","Escolha uma concha ou bandeira na frente e enfeite."],["Compactar","Virar","Decorar","Concluir"],["Molde perfeito","Castelo ondulado","Duna caída"]),ru:cn("Получится ли вынуть замок?",["Легенда песчаных замков","Пляжный архитектор","Ученик скульптора"],["Зачерпни песок по бокам и высыпь в ведро.","Утрамбуй весь песок тыльной стороной лопатки.","Возьми ведро и медленно потяни вверх по экрану.","Выбери внизу ракушку или флаг и укрась замок."],["Утрамбовать","Перевернуть","Украсить","Готово"],["Чёткая форма","Волнистый замок","Песчаная горка"])};function un(i,e,t,n,r,a,s,o,l,c){return{title:i,ranks:e,pull:t,catch:n,turn:r,spike:a,big:s,small:o,base:l,missed:c}}const Zu={ja:un("けん玉",["伝説のけん玉師","受け技の名手","けん玉見習い"],"押したまま振り上げる","指を滑らせて、皿かけん先で受ける","回す","けん先に刺さった！","大皿に乗った！","小皿に乗った！","中皿に乗った！","玉が落ちた"),en:un("Kendama",["Kendama Legend","Kendama Ace","Kendama Rookie"],"Hold and flick up","Keep dragging to catch on a cup or spike","Turn","On the spike!","Big cup!","Small cup!","Base cup!","Dropped it"),fr:un("Kendama",["Légende du kendama","As du kendama","Novice du kendama"],"Maintiens et donne un coup vers le haut","Continue à glisser pour rattraper la boule","Tourner","Sur la pointe !","Grande coupe !","Petite coupe !","Coupe du bas !","Boule tombée"),it:un("Kendama",["Leggenda del kendama","Asso del kendama","Principiante del kendama"],"Tieni premuto e scatta verso l’alto","Continua a trascinare per prendere la sfera","Ruota","Sulla punta!","Coppa grande!","Coppa piccola!","Coppa di base!","Sfera caduta"),de:un("Kendama",["Kendama-Legende","Kendama-Ass","Kendama-Neuling"],"Halten und nach oben schnellen","Ziehe weiter, um den Ball zu fangen","Drehen","Auf der Spitze!","Große Schale!","Kleine Schale!","Bodenschale!","Ball gefallen"),es:un("Kendama",["Leyenda del kendama","As del kendama","Aprendiz de kendama"],"Mantén pulsado y desliza rápido hacia arriba","Sigue arrastrando para atrapar la bola","Girar","¡En la punta!","¡Copa grande!","¡Copa pequeña!","¡Copa inferior!","Se cayó la bola"),tr:un("Kendama",["Efsane Kendama Ustası","Kendama Ustası","Kendama Çırağı"],"Basılı tut ve hızla yukarı kaydır","Topu yakalamak için sürüklemeye devam et","Döndür","Sivri uca oturdu!","Büyük kupa!","Küçük kupa!","Alt kupa!","Top düştü"),"zh-CN":un("剑玉",["传奇剑玉师","剑玉高手","剑玉新手"],"按住并快速向上滑动","继续滑动，用皿或剑尖接球","旋转","刺中了剑尖！","接入大皿！","接入小皿！","接入中皿！","球掉了"),ko:un("켄다마",["전설의 켄다마 장인","켄다마 달인","켄다마 초보"],"누른 채 위로 빠르게 밀기","계속 밀어서 접시나 검끝으로 받기","회전","검끝에 꽂혔다!","큰 접시!","작은 접시!","바닥 접시!","공을 놓쳤다"),"pt-BR":un("Kendama",["Lenda do kendama","Craque do kendama","Aprendiz do kendama"],"Segure e deslize rápido para cima","Continue arrastando para pegar a bola","Girar","Na ponta!","Copo grande!","Copo pequeno!","Copo da base!","A bola caiu"),ru:un("Кендама",["Легенда кендамы","Ас кендамы","Новичок кендамы"],"Держи и резко веди вверх","Продолжай вести, чтобы поймать шар","Вращать","На шипе!","Большая чаша!","Малая чаша!","Нижняя чаша!","Шар упал")},$u={ja:{title:"ドミノ、最後まで倒れる？",ranks:["伝説のドミノ設計師","連鎖の名人","ドミノ見習い"],draw:"赤いドミノからドラッグ。障害物をよけてベルまで",push:"最初の1枚を倒す",watch:"最後のベルまで届くかな……",fallen:"倒れたドミノ"},en:{title:"Will Every Domino Fall?",ranks:["Legendary Domino Architect","Chain Reaction Ace","Domino Apprentice"],draw:"Drag from red and go around the walls to the bell",push:"Tip the first tile",watch:"Will it reach the bell?",fallen:"Dominoes toppled"},fr:{title:"Tous les dominos tomberont-ils ?",ranks:["Architecte légendaire des dominos","As des cascades","Apprenti des dominos"],draw:"Pars du domino rouge et contourne les murs jusqu’à la cloche",push:"Pousser le premier domino",watch:"La cloche va-t-elle sonner ?",fallen:"Dominos tombés"},it:{title:"Cadrà anche l’ultimo domino?",ranks:["Architetto leggendario del domino","Asso delle reazioni a catena","Apprendista del domino"],draw:"Trascina dal domino rosso e aggira i muri fino alla campanella",push:"Spingi la prima tessera",watch:"Suonerà la campanella?",fallen:"Tessere cadute"},de:{title:"Fällt auch der letzte Domino?",ranks:["Legendärer Domino-Baumeister","Kettenreaktionsprofi","Domino-Lehrling"],draw:"Zieh vom roten Stein aus um die Wände bis zur Glocke",push:"Ersten Stein anstoßen",watch:"Klingelt die Glocke?",fallen:"Gefallene Steine"},es:{title:"¿Caerá hasta la última ficha?",ranks:["Leyenda del dominó","As de las reacciones en cadena","Aprendiz de dominó"],draw:"Arrastra desde la ficha roja y esquiva los muros hasta la campana",push:"Empujar la primera ficha",watch:"¿Sonará la campana?",fallen:"Fichas caídas"},tr:{title:"Son Domino da Devrilir mi?",ranks:["Efsane Domino Mimarı","Zincirleme Tepki Ustası","Domino Çırağı"],draw:"Kırmızı taştan sürükle, engelleri aşarak zile ulaş",push:"İlk taşı devir",watch:"Zile ulaşacak mı?",fallen:"Devrilen taşlar"},"zh-CN":{title:"多米诺，能倒到最后吗？",ranks:["传奇多米诺设计师","连锁高手","多米诺学徒"],draw:"从红色骨牌开始拖动，绕过挡板排到铃铛",push:"推倒第一张",watch:"能碰响铃铛吗？",fallen:"倒下的骨牌"},ko:{title:"도미노, 끝까지 쓰러질까?",ranks:["전설의 도미노 설계자","연쇄 반응의 달인","도미노 견습생"],draw:"빨간 도미노에서 시작해 벽을 피해 종까지 이어 보세요",push:"첫 도미노 밀기",watch:"마지막 종이 울릴까요?",fallen:"쓰러진 도미노"},"pt-BR":{title:"Até a última peça vai cair?",ranks:["Lenda do dominó","Mestre das reações em cadeia","Aprendiz de dominó"],draw:"Arraste da peça vermelha e contorne as paredes até o sino",push:"Derrubar a primeira peça",watch:"Será que o sino vai tocar?",fallen:"Peças derrubadas"},ru:{title:"Упадёт ли последнее домино?",ranks:["Легендарный архитектор домино","Мастер цепной реакции","Ученик домино"],draw:"Веди от красной костяшки в обход стенок до колокольчика",push:"Толкнуть первую",watch:"Зазвенит ли колокольчик?",fallen:"Упало костяшек"}},dv={ja:["段差ドミノ","赤からドラッグ。坂をつないで金の印とベルへ","金の印"],en:["Downhill Dominoes","Drag from red down the ramps. Hit the gold marks and the bell","Gold marks"],fr:["Dominos en descente","Pars du domino rouge. Suis les rampes vers les marques dorées et la cloche","Marques dorées"],it:["Domino in discesa","Parti dal domino rosso e segui le rampe verso i dischi dorati e la campanella","Dischi dorati"],de:["Domino bergab","Zieh vom roten Stein aus über die Rampen zu den Goldmarken und zur Glocke","Goldmarken"],es:["Dominó cuesta abajo","Arrastra desde la ficha roja por las rampas hasta las marcas doradas y la campana","Marcas doradas"],tr:["Yokuş aşağı domino","Kırmızı taştan başlayıp rampalardan altın işaretlere ve zile uzan","Altın işaretler"],"zh-CN":["下坡骨牌","从红色骨牌开始，沿斜坡连接金色圆标和铃铛","金色圆标"],ko:["계단 도미노","빨간 도미노에서 시작해 경사로를 따라 금색 표식과 종까지 이어 보세요","금색 표식"],"pt-BR":["Dominó ladeira abaixo","Arraste da peça vermelha pelas rampas até as marcas douradas e o sino","Marcas douradas"],ru:["Домино с горки","Веди от красной костяшки по спускам к золотым меткам и колокольчику","Золотые метки"]},hv=Object.fromEntries(Object.entries(dv).map(([i,[e,t,n]])=>[i,{...$u[i],title:e,draw:t,medals:n}])),Ju=["tako-turn","cookie-cut","popcorn-catch","paper-glider","shaved-ice","eraser-sumo","sparkler-drop"],Lc={ja:["たこ焼き、まん丸に返せる？","クッキー、何枚抜ける？","ポップコーン、全部キャッチできる？","紙飛行機、輪をくぐれる？","かき氷、どこまで盛れる？","消しゴム相撲","線香花火、火玉を落とさずに"],en:["Takoyaki Turn","Cookie Cutter","Catch Every Popcorn?","Paper Plane Through the Hoops?","How High Can You Pile Shaved Ice?","Eraser Sumo","Keep the Sparkler Glowing"],fr:["Retourne les takoyaki","Emporte-pièces","Attrape tout le popcorn","Avion en papier","Glace pilée","Sumo des gommes","Fleur de feu"],it:["Gira i takoyaki","Formine per biscotti","Prendi tutti i popcorn","Aereo di carta","Montagna di ghiaccio","Sumo delle gomme","Scintilla estiva"],de:["Takoyaki wenden","Plätzchen ausstechen","Fang das Popcorn","Papierflieger durch die Ringe","Berg aus Schabeis","Radiergummi-Sumo","Eine Sommerwunderkerze"],es:["Voltea los takoyaki","Corta las galletas","Atrapa las palomitas","Avión de papel","Montaña de hielo raspado","Sumo de gomas","Enciende el verano"],tr:["Takoyakiyi çevir","Kurabiye kalıbı","Patlamış mısırı yakala","Kâğıt uçak","Buz dağı","Silgi sumosu","Yaz kıvılcımı"],"zh-CN":["章鱼烧翻面","饼干模具","接住爆米花","纸飞机穿圆环","刨冰能堆多高？","橡皮相扑","线香花火"],ko:["타코야키 뒤집기","쿠키 모양 찍기","팝콘을 받아라","종이비행기 고리 통과","빙수 쌓기","지우개 스모","여름의 선향불꽃"],"pt-BR":["Vire os takoyakis","Corte os biscoitos","Pegue a pipoca","Avião de papel","Montanha de gelo raspado","Sumô de borrachas","Faísca de verão"],ru:["Переверни такояки","Формочки для печенья","Поймай попкорн","Бумажный самолётик","Гора ледяной стружки","Сумо ластиков","Летняя искра"]},fv={ja:[["伝説のたこ焼き職人","屋台の名人","たこ焼き見習い"],["伝説の型抜き職人","生地のやりくり上手","クッキー見習い"],["伝説のポップコーン受け師","ボウルの名人","ポップコーン見習い"],["伝説の紙飛行士","輪くぐりの名人","紙飛行機見習い"],["伝説のかき氷職人","山盛りの名人","かき氷見習い"],["消しゴム相撲の横綱","机上の勝負師","消しゴム新弟子"],["伝説の花火守り","火玉の名手","花火見習い"]],en:[["Takoyaki Legend","Street Stall Ace","Takoyaki Rookie"],["Cookie Cutter Legend","Dough Packing Pro","Baking Rookie"],["Popcorn Legend","Bowl Catch Ace","Popcorn Rookie"],["Paper Flight Legend","Hoop Flying Ace","Glider Rookie"],["Shaved Ice Legend","Mountain Maker","Shaved Ice Rookie"],["Eraser Sumo Champion","Desk Duelist","Eraser Rookie"],["Sparkler Legend","Keeper of the Ember","Sparkler Rookie"]]},pv={fr:["Légende","Virtuose","En apprentissage"],it:["Leggenda","Asso","Apprendista"],de:["Legende","Ass","Neuling"],es:["Leyenda","As","Aprendiz"],tr:["Efsane","Usta","Çaylak"],"zh-CN":["传奇","高手","新手"],ko:["전설","달인","초보"],"pt-BR":["Lenda","Craque","Aprendiz"],ru:["Легенда","Мастер","Новичок"]};function oi(i){const e=Ju.indexOf(i);function t(n){const r=n==="ja"||n==="en"?fv[n][e]:pv[n];return{title:Lc[n][e],ranks:r}}return Object.fromEntries(Object.keys(Lc).map(n=>[n,t(n)]))}const Qu=["snowball-run","cake-thirds","chimney-toss"],Dc={ja:[["雪玉、どこまで大きくなる？","伝説の雪だるまさらい","雪山の転がし屋","雪玉見習い"],["ケーキ、ぴったり3等分？","伝説の三等分職人","おやつの分配係","大きいのは僕の分"],["煙突にプレゼント、入る？","伝説の配達サンタ","屋根の上の名投手","サンタ見習い"]],en:[["How Big Can You Roll It?","Snowball Legend","Snow Roller","First Snow"],["Three Equal Slices?","Master of Thirds","Cake Carver","Big Slice for Me"],["Down the Chimney!","Legendary Santa","Rooftop Ace","Santa in Training"]],ko:[["눈덩이, 어디까지 커질까?","전설의 눈사람 수집가","눈 굴리기 고수","첫눈 새내기"],["케이크, 딱 3등분 가능?","전설의 3등분 장인","케이크 나누기 고수","큰 조각은 내 거"],["굴뚝에 선물 넣기","전설의 산타","지붕 위의 명사수","산타 수습생"]],fr:[["Boule de neige géante","Légende des neiges","As de la glisse","Premiers flocons"],["Trois parts égales ?","Maître des tiers","As du gâteau","La grosse part pour moi"],["Cadeaux dans la cheminée","Père Noël légendaire","As des toits","Apprenti du Père Noël"]],it:[["Palla di neve gigante","Leggenda della neve","Asso della neve","Prima neve"],["Tre fette uguali?","Maestro dei terzi","Asso della torta","La più grande è mia"],["Regali nel camino","Babbo Natale leggendario","Asso dei tetti","Babbo Natale alle prime armi"]],de:[["Riesenschneeball","Schneelegende","Schneeprofi","Erster Schnee"],["Drei gleiche Stücke?","Drittelmeister","Tortenprofi","Das größte für mich"],["Ab in den Kamin","Weihnachtslegende","Dachprofi","Weihnachtslehrling"]],es:[["Bola de nieve gigante","Leyenda de la nieve","As de la nieve","Primera nevada"],["¿Tres porciones iguales?","Leyenda de los tercios","As del pastel","La grande para mí"],["Regalos por la chimenea","Papá Noel legendario","As de los tejados","Aprendiz de Papá Noel"]],tr:[["Dev kartopu","Kar efsanesi","Kar ustası","İlk kar"],["Üç eşit dilim mi?","Dilim efsanesi","Pasta ustası","Büyüğü benim"],["Bacaya hediye at","Efsane Noel Baba","Çatı ustası","Acemi Noel Baba"]],"zh-CN":[["雪球能滚多大？","传说中的雪人收藏家","滚球高手","雪球新手"],["蛋糕能平分三份吗？","传说中的三等分大师","切蛋糕高手","大块归我"],["把礼物投进烟囱","传说中的圣诞老人","屋顶神投手","实习圣诞老人"]],"pt-BR":[["Bola de neve gigante","Lenda da neve","Craque da neve","Primeira neve"],["Três fatias iguais?","Mestre das fatias","Craque do bolo","A maior é minha"],["Presentes na chaminé","Papai Noel lendário","Craque dos telhados","Papai Noel aprendiz"]],ru:[["Огромный снежный ком","Снежная легенда","Мастер снега","Первый снег"],["Три равных куска?","Мастер равных долей","Знаток тортов","Большой кусок мне"],["Подарок в дымоход","Легендарный Санта","Снайпер крыш","Санта-стажёр"]]};function bs(i){const e=Qu.indexOf(i),t={};for(const n of Object.keys(Dc)){const[r,...a]=Dc[n][e];t[n]={title:r,ranks:a}}return t}const Ic={ja:["前髪、ちょっとだけね","伝説の犬の美容師","街の人気トリマー","見習いトリマー","前髪をドラッグして切ろう","鼻で角度調整。飾りもドラッグ","撮影","前髪のすき間から","切りすぎちゃった","ななめバング","視界良好！"],en:["Just a Little Trim","Legendary Dog Stylist","Top Dog Groomer","Groomer in Training","Drag across the bangs to trim","Drag the nose to tilt, or add clips","Photo","Still hiding","A little too short","Side swept","I can see!"],ko:["앞머리만 살짝!","전설의 애견 미용사","인기 만점 미용사","초보 미용사","앞머리를 드래그해서 잘라 주세요","코를 끌어 각도를 바꾸거나 핀을 꽂아 봐요","사진 찍기","앞머리 사이로 빼꼼","너무 짧아졌어요","사선 앞머리","잘 보여요!"],fr:["Juste la frange","As du toilettage","Pro du toilettage","Apprenti toiletteur","Glisse pour couper la frange","Glisse la truffe pour incliner la tête","Photo","Yeux cachés","Trop court !","En biais","Je vois !"],it:["Solo la frangia","Toelettatore mitico","Maestro di stile","Apprendista","Trascina per tagliare la frangia","Trascina il naso per inclinare la testa","Foto","Occhi nascosti","Troppo corto","Di lato","Ci vedo!"],de:["Nur die Spitzen","Legende im Hundesalon","Hundefrisör-Profi","Azubi im Hundesalon","Zum Schneiden über den Pony ziehen","Zieh an der Nase, um den Kopf zu neigen","Foto","Augen versteckt","Zu kurz!","Schräger Pony","Ich sehe!"],es:["Solo las puntas","Leyenda del peinado","Estilista canino","Aprendiz","Desliza para cortar el flequillo","Arrastra la nariz para ladear la cabeza","Foto","Ojos ocultos","¡Muy corto!","De lado","¡Ya veo!"],tr:["Sadece perçem","Efsane kuaför","Usta kuaför","Çırak","Perçemi kesmek için sürükle","Başı eğmek için burnu sürükle","Fotoğraf","Gözler kapalı","Çok kısa","Yana taralı","Görüyorum!"],"zh-CN":["刘海只剪一点点","传说中的宠物美容师","人气美容师","实习美容师","在刘海上拖动剪发","拖动鼻子让小狗歪头","拍照","还是看不见","剪太短啦","斜刘海","看清啦！"],"pt-BR":["Só as pontinhas","Lenda da tosa","Mestre da tosa","Aprendiz","Arraste para cortar a franja","Arraste o focinho para inclinar a cabeça","Foto","Olhos cobertos","Curto demais","De lado","Já vejo!"],ru:["Только чёлку","Легенда груминга","Мастер груминга","Ученик","Проведи по чёлке, чтобы подстричь","Потяни за нос, чтобы наклонить голову","Фото","Глаза скрыты","Коротковато","Набок","Я вижу!"]};function mv(){const i={};for(const e of Object.keys(Ic)){const[t,n,r,a]=Ic[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Nc={ja:["ケチャップ、出ないんだけど。","伝説のオムライス絵師","洋食屋の画伯","見習い絵師","ドラッグで描こう。野菜も動くよ","詰まったら、指を離す？","撮影","できあがり！","今、出るんかい","お皿もキャンバス","ケチャップたっぷり"],en:["Ketchup, Please Come Out!","Legendary Omelet Artist","Diner Artist","Sauce Rookie","Drag to draw or move the veggies","Stuck. Let go or squeeze?","Photo","Served!","Now it comes out!","Painted the plate, too","Extra ketchup"],ko:["케첩이 안 나오는데?","전설의 오므라이스 화가","경양식집 화가","초보 화가","드래그해서 그리고 채소도 옮겨 봐요","막혔다! 손을 뗄까?","사진 찍기","완성!","왜 지금 나와!","접시까지 캔버스","케첩 듬뿍"],fr:["Le ketchup est coincé !","Artiste de légende","Artiste du bistrot","Apprenti","Glisse pour dessiner ou déplacer les légumes","Ça coince. Lâcher ?","Photo","À table !","Tout d’un coup !","Même sur l’assiette","Extra ketchup"],it:["Il ketchup non esce!","Artista leggendario","Artista del bistrot","Apprendista","Trascina per disegnare o spostare le verdure","Si è bloccato. Lasci?","Foto","A tavola!","Tutto insieme!","Anche sul piatto","Tanto ketchup"],de:["Der Ketchup klemmt!","Legendärer Koch","Küchenkünstler","Lehrling","Zum Malen oder Verschieben ziehen","Verstopft. Loslassen?","Foto","Fertig!","Jetzt kommt alles!","Auch auf dem Teller","Extra Ketchup"],es:["¡No sale el kétchup!","Artista legendario","Artista del café","Aprendiz","Arrastra para dibujar o mover verduras","Se atascó. ¿Sueltas?","Foto","¡Listo!","¡Ahora sí sale!","Hasta en el plato","Mucho kétchup"],tr:["Ketçap akmıyor!","Efsane ressam","Mutfak sanatçısı","Çırak","Çizmek veya sebzeleri taşımak için sürükle","Tıkandı. Bıraksak mı?","Fotoğraf","Hazır!","Şimdi mi aktı!","Tabakta da sanat","Bol ketçap"],"zh-CN":["番茄酱挤不出来！","传说中的蛋包饭画师","餐厅画家","见习画师","拖动画画，也能移动蔬菜","堵住了！要松手吗？","拍照","完成！","偏偏这时喷出来","盘子也是画布","满满番茄酱"],"pt-BR":["O ketchup não sai!","Artista lendário","Artista do café","Aprendiz","Arraste para desenhar ou mover os legumes","Entupiu. Vai soltar?","Foto","Pronto!","Justo agora!","Até no prato","Muito ketchup"],ru:["Кетчуп не идёт!","Легенда кухни","Художник в кафе","Новичок","Рисуйте или двигайте овощи пальцем","Застряло. Отпустить?","Фото","Готово!","Вот и брызнуло!","Даже на тарелке","Много кетчупа"]};function gv(){const i={};for(const e of Object.keys(Nc)){const[t,n,r,a]=Nc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const nx={ja:"パンでぬぐえるよ。野菜もドラッグ",en:"Drag bread to wipe, veggies to decorate",ko:"빵으로 닦거나 채소를 옮겨 봐요",fr:"Essuie avec le pain",it:"Pulisci con il pane",es:"Limpia con el pan",de:"Mit dem Brot wischen",tr:"Ekmekle sil","zh-CN":"用面包擦一擦，也能移动蔬菜","pt-BR":"Limpe com o pão",ru:"Вытри хлебом"},Uc={ja:["ねこ鍋、何匹入る？","伝説のねこ鍋師","すきまの達人","ねこのお布団係","下の猫を鍋にドラッグして離そう","寝てる子もドラッグで動かせるよ","ここで撮る","鍋の中に @ 匹"],en:["How Many Cats Fit?","Cat Cuddling Legend","Master of Snug Fits","Cat Bed Maker","Drag the cat into the pot and let go","You can move sleeping cats too","Take photo","Cats in the pot · @"],ko:["냄비에 고양이 몇 마리?","전설의 고양이 집사","빈틈의 달인","고양이 이불 담당","아래 고양이를 냄비로 끌어다 놓으세요","자는 고양이도 옮길 수 있어요","사진 찍기","냄비 안에 @마리"],fr:["Ça rentre, les chats ?","Légende des câlins","As du rangement","Gardien des chats","Glisse le chat dans le plat et lâche","Tu peux déplacer les chats endormis","Photo","Chats dans le plat · @"],it:["Quanti gatti ci stanno?","Leggenda delle fusa","Asso degli incastri","Gattaro","Trascina il gatto nella pentola e lascia","Puoi spostare anche chi dorme","Scatta","Gatti nella pentola · @"],de:["Wie viele Katzen passen?","Kuschellegende","Platzwunder","Katzenhüter","Zieh die Katze in den Topf und lass los","Du kannst schlafende Katzen bewegen","Foto","Katzen im Topf · @"],es:["¿Cuántos gatos caben?","Leyenda de los mimos","As del espacio","Cuidador de gatos","Arrastra el gato a la olla y suéltalo","Puedes mover a los que duermen","Foto","Gatos en la olla · @"],tr:["Kaç kedi sığar?","Mırıltı efsanesi","Yer açma ustası","Kedi bakıcısı","Kediyi tencereye sürükleyip bırak","Uyuyanları da taşıyabilirsin","Fotoğraf","Tencerede @ kedi"],"zh-CN":["猫锅能装几只？","传说中的猫锅大师","空间达人","猫咪饲养员","把下方的猫咪拖到锅里松手","睡着的小猫也能移动哦","拍照","锅里有 @ 只猫"],"pt-BR":["Quantos gatos cabem?","Lenda do ronrom","Mestre do espaço","Babá de gatos","Arraste o gato até a panela e solte","Pode mover os que estão dormindo","Tirar foto","Gatos na panela · @"],ru:["Сколько котов влезет?","Легенда мурчания","Мастер уюта","Няня котов","Перетащи котика в горшок и отпусти","Спящих тоже можно двигать","Снять","Котов в горшке · @"]};function _v(){const i={};for(const e of Object.keys(Uc)){const[t,n,r,a]=Uc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Fc={ja:["ペンギンカーリング","伝説の氷上滑走師","氷の読み手","ひよっこスイーパー","赤い子を的へドラッグして離そう","左右にこすると、もっと滑るよ","的の中に赤い子 @ 羽","次の赤い子も的の中へ"],en:["Penguin Curling","Ice Rink Legend","Master Sweeper","Rookie on Ice","Drag the red penguin toward the rings and release","Rub side to side to slide farther","@ reds in the rings","Slide the next red into the rings"],ko:["펭귄 컬링","전설의 빙판술사","얼음판의 달인","초보 스위퍼","빨간 펭귄을 표적 쪽으로 밀고 놓으세요","좌우로 문지르면 더 멀리 가요","표적 안의 빨간 펭귄 @마리","다음 빨간 펭귄도 원 안으로 밀어 보세요"],fr:["Curling des manchots","Légende de la glace","As du balayage","Petit manchot","Glisse le rouge vers la cible et lâche","Frotte de gauche à droite pour aller plus loin","@ rouges dans la cible","Fais glisser le rouge suivant dans la cible"],de:["Pinguin-Curling","Eislegende","Wischprofi","Küken auf Eis","Zieh den Roten zum Ziel und lass los","Wische hin und her für mehr Schwung","Rot im Ziel · @","Schieb den nächsten Roten ins Ziel"],it:["Curling dei pinguini","Leggenda del ghiaccio","Asso della scopa","Principiante","Trascina il rosso verso il centro e lascia","Strofina a destra e sinistra per andare oltre","Rossi a bersaglio · @","Spingi il prossimo rosso nei cerchi"],es:["Curling de pingüinos","Leyenda del hielo","As de la escoba","Polluelo","Arrastra el rojo hacia el blanco y suelta","Frota de lado a lado para llegar más lejos","Rojos en la diana · @","Lanza otro rojo a los círculos"],tr:["Penguen Körlingi","Buz Efsanesi","Süpürge Ustası","Acemi Penguen","Kırmızı pengueni hedefe sürükle ve bırak","Daha uzağa kaymak için sağa sola sürt","Hedefte @ kırmızı","Sıradaki kırmızıyı halkaya kaydır"],"zh-CN":["企鹅冰壶","传说中的冰上大师","扫冰高手","冰上新手","向靶心拖动红企鹅，松手发射","左右擦冰，滑得更远","圈内有 @ 只红企鹅","把下一只红企鹅也送进圈里"],"pt-BR":["Curling de pinguins","Lenda do gelo","Mestre da vassoura","Novato no gelo","Arraste o vermelho até o alvo e solte","Esfregue de lado a lado para ir mais longe","Vermelhos no alvo · @","Deslize o próximo vermelho até o alvo"],ru:["Кёрлинг пингвинов","Легенда льда","Мастер щётки","Птенец","Тяни красного к мишени и отпусти","Три лёд из стороны в сторону для разгона","Красных в круге · @","Отправь следующего красного в круг"]};function vv(){const i={};for(const e of Object.keys(Fc)){const[t,n,r,a]=Fc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const Oc={ja:["だるま、上だけ残せる？","伝説のだるま落とし師","木槌の達人","だるま転がし師","抜きたい段を横にドラッグして離そう","上下で高さを調整。離すと打つよ","抜いた段"],en:["Keep Daruma Standing","Daruma Legend","Mallet Maestro","Daruma Tumbler","Drag a block sideways and let go","Aim up or down. Release to strike.","Blocks out"],ko:["다루마만 남길 수 있어?","전설의 다루마 장인","나무망치의 달인","다루마 굴리기 선수","뺄 블록을 옆으로 드래그하고 놓으세요","높이를 맞추고 놓으면 쳐요","빼낸 블록"],fr:["Debout, Daruma !","As du Daruma","Maître du maillet","Roi des roulades","Tire un bloc sur le côté et lâche","Ajuste la hauteur et lâche pour frapper","Blocs retirés"],it:["Daruma in piedi","Leggenda Daruma","Maestro del martello","Acrobata","Trascina un blocco di lato e lascia","Regola l’altezza e lascia per colpire","Blocchi tolti"],de:["Bleib stehen, Daruma!","Daruma-Legende","Hammerprofi","Purzelmeister","Zieh einen Block zur Seite und lass los","Höhe wählen, zum Schlagen loslassen","Entfernt"],es:["¡De pie, Daruma!","Leyenda del Daruma","As del mazo","Acróbata","Arrastra un bloque de lado y suelta","Ajusta la altura y suelta para golpear","Bloques fuera"],tr:["Düşme Daruma!","Daruma efsanesi","Tokmak ustası","Yuvarlanma ustası","Bir bloğu yana sürükle ve bırak","Yüksekliği ayarla ve vurmak için bırak","Çıkan bloklar"],"zh-CN":["只留下达摩？","传说中的达摩大师","木槌高手","达摩翻滚家","横向拖动想打出的木块再松手","上下调整高度，松手敲击","击出的木块"],"pt-BR":["Fique de pé, Daruma!","Lenda do Daruma","Mestre da marreta","Acrobata","Arraste o bloco para o lado e solte","Ajuste a altura e solte para bater","Blocos retirados"],ru:["Устой, Дарума!","Легенда Дарумы","Мастер молотка","Акробат","Потяни блок вбок и отпусти","Выбери высоту и отпусти, чтобы ударить","Выбито"]};function xv(){const i={};for(const e of Object.keys(Oc)){const[t,n,r,a]=Oc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const kc={ja:["ツリー、倒さず飾れる？","伝説のツリー職人","飾り付けの達人","うっかりサンタ","下の飾りを枝の金の輪までドラッグ","掛けた飾りも動かせるよ","ここで撮る","残った飾り"],en:["Can You Balance the Tree?","Tree Whisperer","Holiday Stylist","Oops, Santa!","Drag an ornament to a gold ring","You can move ornaments you hung, too","Take photo","Still hanging"],ko:["트리, 안 넘어지게 꾸밀 수 있어?","전설의 트리 장인","장식의 달인","덜렁이 산타","아래 장식을 금색 고리까지 드래그하세요","걸어 둔 장식도 옮길 수 있어요","사진 찍기","남은 장식"],fr:["Le sapin tiendra ?","As du sapin","Artiste de Noël","Père Noël distrait","Glisse une déco sur un anneau doré","Tu peux déplacer les décorations","Photo","Décos en place"],it:["L’albero reggerà?","Mago dell’albero","Asso delle feste","Babbo distratto","Trascina un addobbo su un anello dorato","Puoi spostare gli addobbi appesi","Scatta","Addobbi rimasti"],de:["Kippt der Baum?","Baumlegende","Schmuckprofi","Tollpatsch","Zieh den Schmuck an einen goldenen Ring","Du kannst Schmuck auch umhängen","Foto","Am Baum"],es:["¿Se caerá el árbol?","Leyenda del abeto","Artista navideño","Papá Noel torpe","Arrastra un adorno a una anilla dorada","Puedes mover los adornos colgados","Foto","Adornos colgados"],tr:["Ağaç devrilir mi?","Ağaç efsanesi","Süsleme ustası","Sakar Noel Baba","Süsü altın halkaya sürükle","Astığın süsleri de taşıyabilirsin","Fotoğraf","Kalan süsler"],"zh-CN":["圣诞树会倒吗？","传说中的圣诞树大师","装饰达人","迷糊圣诞老人","把下方的挂饰拖到金色圆环上","挂上去的装饰也能移动","拍照","剩余挂饰"],"pt-BR":["A árvore vai cair?","Lenda do Natal","Mestre dos enfeites","Papai Noel distraído","Arraste um enfeite até a argola dourada","Você pode mover os enfeites pendurados","Foto","Enfeites na árvore"],ru:["Ёлка устоит?","Легенда ёлки","Мастер украшений","Рассеянный Дед Мороз","Перетащи игрушку на золотое кольцо","Игрушки можно перевесить","Снимок","Осталось"]};function Sv(){const i={};for(const e of Object.keys(kc)){const[t,n,r,a]=kc[e];i[e]={title:t,ranks:[n,r,a]}}return i}const ju={"cheese-pull":{names:["チーズ、どこまで伸ばせる？","How Far Can Cheese Stretch?"],ranks:["伝説のチーズ伸ばし師","とろけるチーズ職人","チーズ見習い","Legendary Cheese Puller","Melted Cheese Artisan","Cheese Apprentice"],color:"#e8ae4f"},"pudding-stack":{names:["プリン、何段のせられる？","How High Can You Stack Puddings?"],ranks:["伝説のプリン積み師","ぷるぷるタワー職人","プリン見習い","Legendary Pudding Stacker","Wobble Tower Builder","Pudding Apprentice"],color:"#f4bd70"},"watermelon-bands":{names:["スイカ、輪ゴムで割れる？","Can Rubber Bands Burst a Watermelon?"],ranks:["伝説のスイカ割り師","輪ゴム職人","スイカ見習い","Legendary Melon Burster","Rubber Band Specialist","Melon Apprentice"],color:"#fba583"},"bubble-inside":{names:["シャボン玉の中に、何個つくれる？","How Many Bubbles Fit Inside a Bubble?"],ranks:["伝説のシャボン玉師","虹色の息吹職人","シャボン玉見習い","Legendary Bubble Blower","Soap Film Artist","Bubble Apprentice"],color:"#d0adf3"},"tape-peel":{names:["梱包テープ、一本ではがせる？","Peel It in One Piece"],ranks:["伝説のテープ剥がし師","梱包の達人","開封見習い","Legendary Tape Peeler","Packing Pro","Peeling Apprentice"],color:"#b58348"},"egg-shell":{names:["卵に落ちた殻、取れる？","Get the Shell Out"],ranks:["伝説の卵殻すくい師","台所の殻取り職人","卵の見習い","Legendary Shell Scooper","Shell-Scooping Pro","Egg Apprentice"],color:"#d48d4c"},"fridge-fit":{names:["満員冷蔵庫","Will It Fit? Fridge"],ranks:["伝説の冷蔵庫詰め師","冷蔵庫の整理職人","棚の見習い","Legendary Fridge Packer","Shelf Organizer","Fridge Apprentice"],color:"#679898"},"needle-thread":{names:["針に糸、通せる？","Thread the Needle"],ranks:["伝説の糸通し師","糸通しの達人","裁縫見習い","Legendary Needle Threader","Threading Pro","Sewing Apprentice"],color:"#c28075"},"tea-tray":{names:["一滴もこぼさず運べる？","Can You Carry the Tea?"],ranks:["伝説のお盆運び師","喫茶の運び職人","給仕見習い","Legendary Tea Carrier","Café Tray Pro","Tea Apprentice"],color:"#b29655"},"marshmallow-roast":{localized:Ku,color:"#f6bd73"},"griddle-flip":{localized:rv,color:"#e8a759"},"cloth-pull":{localized:av,color:"#f1bcaa"},"tag-crane":{localized:sv,color:"#e4c197"},"apple-ribbon":{localized:ov,color:"#f2ab8b"},"festival-scoop":{localized:lv,color:"#87dcdd"},"choco-dip":{localized:cv,color:"#f0b9ae"},"tower-sand":{localized:uv,color:"#f1cc92"},"kendama-cup":{localized:Zu,color:"#efbc87"},"domino-path":{localized:$u,color:"#93e0bf"},"domino-terraces":{localized:hv,color:"#f1c478"},"tako-turn":{localized:oi("tako-turn"),color:"#b4503d"},"cookie-cut":{localized:oi("cookie-cut"),color:"#92623b"},"popcorn-catch":{localized:oi("popcorn-catch"),color:"#a75237"},"paper-glider":{localized:oi("paper-glider"),color:"#356e63"},"shaved-ice":{localized:oi("shaved-ice"),color:"#a43859"},"eraser-sumo":{localized:oi("eraser-sumo"),color:"#405e88"},"sparkler-drop":{localized:oi("sparkler-drop"),color:"#9a5126"},"snowball-run":{localized:bs("snowball-run"),color:"#295274"},"cake-thirds":{localized:bs("cake-thirds"),color:"#8d323a"},"chimney-toss":{localized:bs("chimney-toss"),color:"#8d2d31"},"pup-fringe":{localized:mv(),color:"#126363"},"maki-faces":{localized:K0(),color:"#225236"},"panda-commute":{localized:j0,color:"#ae361d"},"floss-bag":{localized:Q0(),color:"#a43560"},"curry-dam":{localized:qu,color:"#075955"},"neko-print":{localized:Y0,color:"#16442f"},"foam-sip":{localized:J0(),color:"#18513e"},"bun-buddies":{localized:ev,color:"#943d1a"},"pizza-alibi":{localized:tv(),color:"#98291c"},"fish-fib":{localized:nv(),color:"#085669"},"moon-snap":{localized:iv(),color:"#33386b"},"ketchup-heart":{localized:gv(),color:"#a42b1c"},"cat-nest":{localized:_v(),color:"#186269"},"penguin-curling":{localized:vv(),color:"#165376"},"daruma-strike":{localized:xv(),color:"#9a251c"},"bauble-balance":{localized:Sv(),color:"#8c2630"}},Mv=Object.keys(ju);function yv(i){return Mv.find(e=>e===i)??"tape-peel"}function bv(i,e){const t=ju[i],n=s=>s>=95?0:s>=69?1:2;if("localized"in t){const s=t.localized[e];return{title:s.title,rank:o=>s.ranks[n(o)],color:t.color}}return{title:t.names[e==="ja"?0:1],rank:s=>t.ranks[n(s)+(e==="ja"?0:3)],color:t.color}}const Vo={ja:["結果をシェア","画像付きで共有","画像を保存","Xの投稿を開く","共有先でXを選んでください","保存した画像をXの投稿画面で添付できます","画像を準備しています","プレイはこちらから","閉じる"],en:["Share your result","Share with image","Save image","Open X composer","Choose X in the share menu","Attach the saved image in X","Preparing your image","Play here","Close"],fr:["Partager le résultat","Partager avec l’image","Enregistrer l’image","Ouvrir X","Choisis X dans le menu de partage","Ajoute l’image enregistrée dans X","Préparation de l’image","Joue ici","Fermer"],it:["Condividi il risultato","Condividi con immagine","Salva immagine","Apri X","Scegli X nel menu di condivisione","Allega l’immagine salvata su X","Preparazione dell’immagine","Gioca qui","Chiudi"],de:["Ergebnis teilen","Mit Bild teilen","Bild speichern","X öffnen","Wähle X im Teilen-Menü","Hänge das gespeicherte Bild in X an","Bild wird vorbereitet","Hier spielen","Schließen"],es:["Comparte tu resultado","Compartir con imagen","Guardar imagen","Abrir X","Elige X en el menú de compartir","Adjunta la imagen guardada en X","Preparando la imagen","Juega aquí","Cerrar"],tr:["Sonucu paylaş","Görselle paylaş","Görseli kaydet","X’i aç","Paylaşım menüsünde X’i seç","Kaydettiğin görseli X’te ekle","Görsel hazırlanıyor","Buradan oyna","Kapat"],"zh-CN":["分享结果","分享图片和文字","保存图片","打开 X 发帖页","在分享菜单中选择 X","在 X 发帖时添加已保存的图片","正在准备图片","点击这里游玩","关闭"],ko:["결과 공유","이미지와 함께 공유","이미지 저장","X 작성 화면 열기","공유 메뉴에서 X를 선택하세요","저장한 이미지를 X 게시물에 첨부하세요","이미지를 준비하고 있어요","여기서 플레이","닫기"],"pt-BR":["Compartilhe o resultado","Compartilhar com imagem","Salvar imagem","Abrir X","Escolha X no menu de compartilhamento","Anexe a imagem salva no X","Preparando a imagem","Jogue aqui","Fechar"],ru:["Поделиться результатом","Поделиться с картинкой","Сохранить картинку","Открыть X","Выберите X в меню «Поделиться»","Прикрепите сохранённую картинку в X","Готовим картинку","Играть здесь","Закрыть"]},Ev={ja:["Xの投稿欄でペーストすると写真が付きます","写真をコピーしました。Xの投稿欄でペーストしてください","結果画像を作成できませんでした"],en:["Paste in X to attach your photo.","Photo copied. Paste it into your X post.","Couldn’t create the result image."],fr:["Colle la photo dans ta publication sur X.","Photo copiée. Colle-la sur X.","Impossible de créer l’image."],it:["Incolla la foto nel post su X.","Foto copiata. Incollala su X.","Impossibile creare l’immagine."],de:["Füge dein Foto in den X-Post ein.","Foto kopiert. Füge es auf X ein.","Das Bild konnte nicht erstellt werden."],es:["Pega la foto en tu publicación de X.","Foto copiada. Pégala en X.","No se pudo crear la imagen."],tr:["Fotoğrafı X gönderine yapıştır.","Fotoğraf kopyalandı. X gönderine yapıştır.","Sonuç görseli oluşturulamadı."],"zh-CN":["在 X 发帖框粘贴照片。","照片已复制，请在 X 发帖框粘贴。","无法生成成绩图片。"],ko:["X 게시물에 사진을 붙여넣으세요.","사진을 복사했어요. X 게시물에 붙여넣으세요.","결과 이미지를 만들 수 없어요."],"pt-BR":["Cole a foto no post do X.","Foto copiada. Cole no X.","Não foi possível criar a imagem."],ru:["Вставь фото в пост в X.","Фото скопировано. Вставь его в X.","Не удалось создать изображение."]};function ed(i,e,t,n,r,a){const s="#"+t.normalize("NFKC").replace(/[^\p{L}\p{N}\p{M}]/gu,""),o=new URL(`/browser_play/${i}/`,"https://koyotap.com");o.searchParams.set("lang",e),i==="fish-fib"&&typeof location<"u"&&/^#fib=[a-zA-Z0-9_-]{12}$/.test(location.hash)&&(o.hash=location.hash);const c=`${[t,n,r,a].filter(Boolean).join(" · ")}
${s}
${Vo[e][7]} → ${o.href}`,d=new URL("https://x.com/intent/tweet");return d.searchParams.set("text",c),{caption:c,hashtag:s,href:d.href}}function Av(i,e,t){const[,n,r,,,a]=Vo[t],[s,o,l]=Ev[t],c=document.createElement("div");c.className="result-image-help",c.hidden=!0;const d=document.createElement("span");d.id="result-image-hint",d.setAttribute("role","status");const f=document.createElement("a");f.textContent=r,f.download=`${e}-result.png`;const u=document.createElement("button");u.type="button",u.textContent=n,u.hidden=!0,c.append(d,f,u),i.closest(".actions").after(c),i.setAttribute("aria-describedby",d.id);const p=typeof ClipboardItem<"u"&&typeof navigator.clipboard?.write=="function";let _="",M,m,h;return i.addEventListener("click",async()=>{const S=m;if(!(!S||!p))try{const A=S.then(x=>{if(!x)throw new Error("No result image");return x});await navigator.clipboard.write([new ClipboardItem({"image/png":A})]),m===S&&(d.textContent=o)}catch{m===S&&M&&(d.textContent=a)}}),u.onclick=async()=>{const S=M;if(!(!S||u.disabled)){u.disabled=!0;try{await navigator.share({files:[S],text:_})}catch(A){M===S&&!(A instanceof DOMException&&A.name==="AbortError")&&(d.textContent=a)}finally{M===S&&(u.disabled=!1)}}},{setResult(S,A,x,E){const b=ed(e,t,S,A,x,E);_=b.caption,i.href=b.href,m=new Promise(C=>{h=C})},setImage(S,A){h?.(S),h=void 0,M=S&&new File([S],f.download,{type:"image/png"}),u.hidden=!(M&&typeof navigator.share=="function"&&navigator.canShare?.({files:[M],text:_})),c.hidden=!1,f.hidden=!A,A?f.href=A:f.removeAttribute("href"),d.textContent=S?p?s:a:l},reset(){h?.(),h=void 0,m=void 0,M=void 0,_="",u.hidden=!0,u.disabled=!1,i.removeAttribute("href"),f.removeAttribute("href"),d.textContent="",c.hidden=!0}}}function Tv(i,e,t,n){if(e instanceof HTMLAnchorElement)return Av(e,t,n);const[r,a,s,o,l,c,d,,f]=Vo[n],u=document.createElement("dialog");u.className="share-sheet",u.setAttribute("aria-labelledby","share-heading"),u.innerHTML=`
    <h2 id="share-heading">${r}</h2>
    <button type="button" class="share-close" aria-label="${f}" autofocus>×</button>
    <p class="share-tag"></p>
    <p class="share-hint" role="status"></p>
    <button type="button" class="share-native" hidden>${a}</button>
    <div class="share-actions">
      <a class="share-save" download="${t}-result.png" hidden>${s}</a>
      <a class="share-x" target="_blank" rel="noopener noreferrer">${o}</a>
    </div>`,i.append(u);const p=u.querySelector(".share-close"),_=u.querySelector(".share-tag"),M=u.querySelector(".share-hint"),m=u.querySelector(".share-native"),h=u.querySelector(".share-save"),S=u.querySelector(".share-x");let A="",x;return e.setAttribute("aria-haspopup","dialog"),e.onclick=()=>u.showModal(),p.onclick=()=>u.close(),m.onclick=async()=>{const E=x;if(E){m.disabled=!0;try{await navigator.share({files:[E],text:A})}catch(b){x===E&&!(b instanceof DOMException&&b.name==="AbortError")&&(m.hidden=!0,M.textContent=c,u.open&&h.focus())}finally{x===E&&(m.disabled=!1)}}},{setResult(E,b,C,v){const T=ed(t,n,E,b,C,v);A=T.caption,S.href=T.href,_.textContent=T.hashtag,M.textContent=d,M.hidden=!1},setImage(E,b){x=E?new File([E],h.download,{type:"image/png"}):void 0,h.hidden=!b,b?h.href=b:h.removeAttribute("href");const C=!!(x&&typeof navigator.share=="function"&&navigator.canShare?.({files:[x]})&&navigator.canShare({text:A}));m.hidden=!C,m.disabled=!1,M.textContent=C?l:c,M.hidden=!x},reset(){u.open&&u.close(),x=void 0,h.hidden=!0,h.removeAttribute("href"),m.hidden=!0,m.disabled=!1}}}function wv(i,e){return Math.min(34,i*.085,e*.085)}function ix(i){return i.fingerX!==void 0&&i.fingerZ!==void 0?{x:i.fingerX,z:i.fingerZ}:i}function Cv(i,e,t){const n=new kt(45,1,.1,45);return n.position.set(0,6.45,4.96),t.set(0,.17,.08),n.lookAt(t),i.toneMappingExposure=.94,i.shadowMap.enabled=!0,i.shadowMap.type=ur,e.position.set(-3.7,7,2.6),e.color.set("#ffe1ae"),e.intensity=3.35,e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:14}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-45e-5,e.shadow.normalBias=.008,e.shadow.radius=2,n}const Rv=3.96,Pv=6;function Lv(i){const e=i.getWorldPosition(new L),t=new kt(25,800/862,.1,35);return t.position.copy(e).add(new L(e.x>0?-2.15:2.15,4.7,-4.05)),e.z+=.48,t.lookAt(e),t}const Dv={"cheese-pull":()=>He(()=>import("./cheese-Bw9HHWz9.js"),__vite__mapDeps([0,1]),import.meta.url).then(i=>i.createCheese),"pudding-stack":()=>He(()=>import("./pudding-DCmPYLJv.js"),[],import.meta.url).then(i=>i.createPudding),"watermelon-bands":()=>He(()=>import("./watermelon-mnVPY24r.js"),__vite__mapDeps([2,1]),import.meta.url).then(i=>i.createWatermelon),"bubble-inside":()=>He(()=>import("./bubble-41lWaDP3.js"),[],import.meta.url).then(i=>i.createBubble),"tape-peel":()=>He(()=>import("./tape-D1cLWEQ7.js"),[],import.meta.url).then(i=>i.createTape),"egg-shell":()=>He(()=>import("./egg-C0ecZnH2.js"),[],import.meta.url).then(i=>i.createEgg),"fridge-fit":()=>He(()=>import("./fridge-Dfgq3bPF.js"),__vite__mapDeps([3,4]),import.meta.url).then(i=>i.createFridge),"needle-thread":()=>He(()=>import("./needle-xEdI3Uxg.js"),[],import.meta.url).then(i=>i.createNeedle),"tea-tray":()=>He(()=>import("./tray-DtaisUx3.js"),[],import.meta.url).then(i=>i.createTray),"marshmallow-roast":()=>He(()=>import("./marshmallow-Clppo5aN.js"),[],import.meta.url).then(i=>i.createMarshmallow),"griddle-flip":()=>He(()=>import("./griddle-BN9KLH9f.js"),__vite__mapDeps([5,4]),import.meta.url).then(i=>i.createGriddle),"cloth-pull":()=>He(()=>import("./cloth-TlytQX55.js"),__vite__mapDeps([6,7]),import.meta.url).then(i=>i.createCloth),"tag-crane":()=>He(()=>import("./crane-DbGvPMqq.js"),__vite__mapDeps([8,4,9,10]),import.meta.url).then(async i=>(await i.initCranePhysics(),i.createCrane)),"apple-ribbon":()=>He(()=>import("./apple-ribbon-BuP6Q8xA.js"),__vite__mapDeps([11,4,7]),import.meta.url).then(i=>i.createAppleRibbon),"festival-scoop":()=>He(()=>import("./festival-scoop-CyltjX2T.js"),__vite__mapDeps([12,4]),import.meta.url).then(i=>i.createFestivalScoop),"choco-dip":()=>He(()=>import("./choco-dip-bbLlbg1o.js"),[],import.meta.url).then(i=>i.createChocoDip),"tower-sand":()=>He(()=>import("./tower-sand-E-6qf3V-.js"),[],import.meta.url).then(i=>i.createTowerSand),"kendama-cup":()=>He(()=>import("./kendama-cup-KWG56OUZ.js"),[],import.meta.url).then(i=>i.createKendamaCup),"domino-path":()=>He(()=>import("./domino-path-CgSPydXr.js"),__vite__mapDeps([13,4]),import.meta.url).then(i=>i.createDominoPath),"domino-terraces":()=>He(()=>import("./domino-terraces-DfsLiagr.js"),__vite__mapDeps([14,13,4]),import.meta.url).then(i=>i.createDominoTerraces),"tako-turn":()=>He(()=>import("./tako-turn-B8bVyIHh.js"),__vite__mapDeps([15,4]),import.meta.url).then(i=>i.createTakoTurn),"cookie-cut":()=>He(()=>import("./cookie-cut-CZoWQ4s0.js"),__vite__mapDeps([16,4]),import.meta.url).then(i=>i.createCookieCut),"popcorn-catch":()=>He(()=>import("./popcorn-catch-YtySA6z2.js"),__vite__mapDeps([17,4]),import.meta.url).then(i=>i.createPopcornCatch),"paper-glider":()=>He(()=>import("./paper-glider-CRrdtFGF.js"),__vite__mapDeps([18,4]),import.meta.url).then(i=>i.createPaperGlider),"shaved-ice":()=>He(()=>import("./shaved-ice-AICm8yao.js"),[],import.meta.url).then(i=>i.createShavedIce),"eraser-sumo":()=>He(()=>import("./eraser-sumo-CLJlUso3.js"),__vite__mapDeps([19,4]),import.meta.url).then(i=>i.createEraserSumo),"sparkler-drop":()=>He(()=>import("./sparkler-drop-C246IXAp.js"),__vite__mapDeps([20,4]),import.meta.url).then(i=>i.createSparklerDrop),"snowball-run":()=>He(()=>import("./snowball-run-CnwWriRz.js"),__vite__mapDeps([21,9]),import.meta.url).then(i=>i.createSnowballRun),"cake-thirds":()=>He(()=>import("./cake-thirds-Bd_ZYfP9.js"),__vite__mapDeps([22,4]),import.meta.url).then(i=>i.createCakeThirds),"chimney-toss":()=>He(()=>import("./chimney-toss-DhyJguHq.js"),__vite__mapDeps([23,4]),import.meta.url).then(i=>i.createChimneyToss),"pup-fringe":()=>He(()=>import("./pup-fringe-jDXlljRG.js"),__vite__mapDeps([24,9,4]),import.meta.url).then(i=>i.createPup),"maki-faces":()=>He(()=>import("./maki-faces-Dmo1HPSR.js"),__vite__mapDeps([25,4,9,26]),import.meta.url).then(i=>i.createMaki),"panda-commute":()=>He(()=>import("./panda-commute-BUpyoi9s.js"),__vite__mapDeps([27,28,29,30,4,26]),import.meta.url).then(i=>i.createPanda),"floss-bag":()=>He(()=>import("./floss-bag-Dz5J025g.js"),__vite__mapDeps([31,28,29,30,4]),import.meta.url).then(i=>i.createFloss),"curry-dam":()=>He(()=>import("./curry-dam-CIxpPIEB.js"),__vite__mapDeps([32,4,28,29,30,33]),import.meta.url).then(i=>i.createCurry),"neko-print":()=>He(()=>import("./neko-print-D5NBxs-O.js"),__vite__mapDeps([34,28,29,30,35]),import.meta.url).then(i=>i.createNeko),"foam-sip":()=>He(()=>import("./foam-sip-ChtE5YH-.js"),__vite__mapDeps([36,28,29,30]),import.meta.url).then(i=>i.createLatte),"bun-buddies":()=>He(()=>import("./bun-buddies-DoO1nq_a.js"),__vite__mapDeps([37,4,28,29,30,26]),import.meta.url).then(i=>i.createBuns),"pizza-alibi":()=>He(()=>import("./pizza-alibi-CBqLYe0c.js"),__vite__mapDeps([38,29,4,39]),import.meta.url).then(i=>i.createPizza),"fish-fib":()=>He(()=>import("./fish-fib-Cz-hjSBR.js"),__vite__mapDeps([40,9,41]),import.meta.url).then(i=>i.createFish),"moon-snap":()=>He(()=>import("./moon-snap-jhHIMlGG.js"),__vite__mapDeps([42,43]),import.meta.url).then(i=>i.createMoon),"ketchup-heart":()=>He(()=>import("./ketchup-heart-CCQrTPGt.js"),[],import.meta.url).then(i=>i.createOme),"cat-nest":()=>He(()=>import("./cat-nest-CsXN5KAh.js"),__vite__mapDeps([44,9]),import.meta.url).then(i=>i.createNest),"penguin-curling":()=>He(()=>import("./penguin-curling-CgmkRzE6.js"),__vite__mapDeps([45,9,4]),import.meta.url).then(i=>i.createCurling),"daruma-strike":()=>He(()=>import("./daruma-strike-DswJDiZu.js"),__vite__mapDeps([46,10,4,9]),import.meta.url).then(async i=>(await i.initDaruma(),i.createDaruma)),"bauble-balance":()=>He(()=>import("./bauble-balance-Dc9lyukF.js"),__vite__mapDeps([47,9,4]),import.meta.url).then(i=>i.createBaubleBalance)},Iv=new URLSearchParams(location.search),Nv=location.hostname==="127.0.0.1"||location.hostname==="localhost",he=yv((Nv?Iv.get("game"):null)??document.documentElement.dataset.game??""),dt=W0(),yn=xo[dt],$n=bv(he,dt),_r=he==="panda-commute"||he==="floss-bag"||he==="bun-buddies"||he==="foam-sip"||he==="neko-print"||he==="curry-dam",ci=_r||he==="maki-faces"||he==="pizza-alibi"||he==="fish-fib"||he==="moon-snap",Ta=ci||he==="ketchup-heart"||he==="pup-fringe"||he==="penguin-curling"||he==="cat-nest"||he==="daruma-strike"||he==="bauble-balance"||Qu.includes(he),Ho=Ta||Ju.includes(he),Wo=["griddle-flip","cloth-pull","tag-crane","apple-ribbon","festival-scoop","choco-dip","tower-sand","kendama-cup","domino-path","domino-terraces"].includes(he)||Ho,St=document.querySelector("#game");St.dataset.game=he;St.toggleAttribute("data-trio",ci);St.toggleAttribute("data-handmade",_r);St.toggleAttribute("data-table-series",Wo);St.toggleAttribute("data-december-week",Ho);St.toggleAttribute("data-winter-game",Ta);St.dataset.phase="play";St.style.setProperty("--accent",$n.color);document.title=$n.title;document.documentElement.lang=dt;St.innerHTML=`
<header>
  <select id="language" aria-label="Language"></select>
  <h1>${$n.title}</h1>
  <button id="sound" type="button" aria-pressed="true" aria-label="${yn.sound}">♫</button>
</header>
<section class="stage" aria-label="${$n.title}">
  <div class="board" tabindex="0" aria-describedby="hint"></div>
  <time id="countdown" role="timer" hidden></time>
  <figure class="photo" hidden><img id="photo" alt="${yn.result}"></figure>
</section>
<section class="panel">
  <div class="play">
    <p id="hint" aria-live="polite"></p>
    <button id="advance" class="primary" type="button" hidden>${yn.finish}</button>
  </div>
  <div class="result" hidden>
    <div class="result-copy"><h2 id="score"></h2><p id="rank"></p><p id="detail" hidden></p></div>
    <div class="actions">
      ${he==="marshmallow-roast"||Wo?`<a class="primary" id="share" target="_blank" rel="noopener noreferrer">${yn.share}</a>`:`<button class="primary" id="share" type="button">${yn.share}</button>`}
      <button id="retry" type="button">${yn.again}</button>
    </div>
  </div>
</section>`;const wt=i=>St.querySelector(i),Tt=wt(".board"),Ot=wt("#advance"),So=wt("#hint"),ua=wt("#countdown"),wa=wt("#language"),ar=wt("#photo"),cr=wt("#share"),li=Tv(St,cr,he,dt);for(const i of Fa){const e=new Option(X0[i],i);wa.append(e)}wa.value=dt;wa.onchange=()=>{const i=new URL(location.href);i.searchParams.set("lang",wa.value),location.assign(i)};let Jn,da,Zn=!1;function ki(){Zn||typeof AudioContext>"u"||(Jn??(Jn=new AudioContext),Jn.state==="suspended"&&Jn.resume().catch(()=>{}))}const _a=i=>{if(!Jn||Zn)return;const e=Jn;if(he==="curry-dam"&&!document.hidden&&ud(e,e.currentTime,St.dataset.phase==="result"?7:Number(St.querySelector(".play")?.dataset.dam??0),i))return;if(i==="crackle"||i==="flare"||i==="extinguish"){if(e.state!=="running"||document.hidden)return;if(!da){da=e.createBuffer(1,Math.ceil(e.sampleRate*.75),e.sampleRate);const f=da.getChannelData(0);for(let u=0;u<f.length;u++)f[u]=Math.random()*2-1}const n=i==="flare",r=i==="extinguish",a=r?.17:n?.48:.027+Math.random()*.05,s=r?.2:n?.31:.036+Math.random()*.052,o=e.currentTime,l=e.createBufferSource(),c=e.createBiquadFilter(),d=e.createGain();l.buffer=da,c.type=n?"lowpass":"bandpass",c.Q.value=n?.77:1.15,c.frequency.setValueAtTime(r?2600:n?430:900+Math.random()*2450,o),r&&c.frequency.exponentialRampToValueAtTime(430,o+a),n&&c.frequency.exponentialRampToValueAtTime(1740,o+.085),d.gain.setValueAtTime(.001,o),d.gain.exponentialRampToValueAtTime(s,o+(n?.06:.003)),d.gain.exponentialRampToValueAtTime(.001,o+a),l.connect(c).connect(d).connect(e.destination),l.start(o,Math.random()*(.75-a),a);return}({touch:[390],success:[510,680,830],fail:[180,116]})[i].forEach((n,r)=>{const a=e.createOscillator(),s=e.createGain(),o=e.currentTime+r*.036;a.type=i==="fail"?"triangle":"sine",a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(n*.72,o+.11),s.gain.setValueAtTime(.001,o),s.gain.exponentialRampToValueAtTime(.095,o+.008),s.gain.exponentialRampToValueAtTime(.001,o+.12),a.connect(s).connect(e.destination),a.start(o),a.stop(o+.125)})},Es=wt("#sound");Es.onclick=()=>{Zn=!Zn,Es.setAttribute("aria-pressed",String(!Zn)),Es.textContent=Zn?"×":"♫",Zn||(ki(),_a("touch"))};function Uv(){try{return new z0({antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{So.textContent=dt==="ja"?"この端末で3D表示を開始できませんでした。":"3D rendering is unavailable on this device.",Ot.hidden=!0;return}}const Bc=Uv();Bc&&Fv(Bc);async function Fv(i){const e=new su;e.background=new Xe(3491131);const t=he==="tag-crane",n=he==="kendama-cup";e.add(new Ff(16773078,t?6050119:5400415,t?.86:2));const r=new ec(t?16774110:16771797,t?2.3:3.1);t?r.position.set(-3.2,7,2.2):r.position.set(-4,8,-4),t&&(i.shadowMap.enabled=!0,i.shadowMap.type=zc,r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.intensity=.44,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:15}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.012,r.shadow.bias=-25e-5),e.add(r);const a=new ec(t?14738910:14087663,t?.68:2.15);a.position.set(4,4,3),e.add(a);const s=new G0,o=new go(i);e.environment=o.fromScene(s,.032).texture,e.environmentIntensity=t?.35:.52,s.dispose(),o.dispose(),i.setPixelRatio(Math.min(devicePixelRatio,1.5)),i.toneMapping=bo,i.toneMappingExposure=n||t?.91:1.02,Tt.append(i.domElement);const l=he==="cheese-pull",c=he==="pudding-stack",d=he==="watermelon-bands",f=he==="marshmallow-roast",u=he==="tako-turn",p=he==="cookie-cut",_=he==="domino-terraces",M=he==="paper-glider",m=new L(0,f?1.05:c||d?.48:0,f?.18:0),h=M?Cv(i,r,m):f?new kt(45,1,.1,45):new Ia(-2.5,2.5,4.175,-4.175,.1,45);M||h.position.set(0,l?7.6:c?8.3:d?7.45:f?3.35:9.6,l?6.4:c?6.5:d?6.55:f?6.5:4.2),he==="tag-crane"&&(h.position.set(0,7.7,5.72),m.set(0,.4,.32)),n&&(h.position.set(2.1,4.32,9),m.set(0,2.2,0)),he==="shaved-ice"&&(h.position.set(0,5.6,7.8),m.set(0,.36,-.2)),p&&h.position.set(0,7.7,6.2),he==="chimney-toss"&&h.position.set(0,7.8,7.8),he==="snowball-run"&&h.position.set(0,7.45,6.6),(ci||he==="pup-fringe"||he==="ketchup-heart")&&h.position.set(0,0,11),he==="cat-nest"&&h.position.set(0,9.6,3.2),he==="penguin-curling"&&h.position.set(0,8.6,6.35),he==="daruma-strike"&&h.position.set(0,1.68,14),he==="bauble-balance"&&h.position.set(0,2.5,10),_&&(h.position.set(0,7.4,-8.1),m.set(0,.65,0)),h.lookAt(m),h.updateMatrixWorld();const S=new Vf,A=new ce,x=new L,E=new Dn(n?new L(0,0,1):new L(0,1,0),0);let b=[1,1];const C=_r?6.7:he==="maki-faces"?6.46:he==="moon-snap"?6.8:M?Pv:he==="tag-crane"?7.35:Wo?6:l?7.65:d?7.35:f?6.7:8.35;let v=C;function T(g,P,k=_r||he==="maki-faces"?5:M?Rv:n?3.85:l?4.24:f?4.55:4.7){const G=g/P,ne=Math.max(v,k/G);if(h instanceof kt)h.aspect=G,h.fov=Dr.radToDeg(2*Math.atan(ne/(2*h.position.distanceTo(m))));else{const ie=ne*G;h.left=-ie/2,h.right=ie/2,h.top=ne/2,h.bottom=-ne/2}h.updateProjectionMatrix()}function R(g,P,k){T(g,P,k),i.setSize(g,P,!1)}function N(){const g=Tt.clientWidth,P=Tt.clientHeight;!g||!P||g===b[0]&&P===b[1]||(b=[g,P],R(g,P),i.render(e,h))}new ResizeObserver(N).observe(Tt),N();const U=(await Dv[he]())(e,_a);ci&&await e.userData.ready;const I=wt("#retry");"collection"in U&&(cr.before(I),I.classList.add("primary"),cr.classList.remove("primary"));const z=U.turn?document.createElement("button"):void 0;if(z){z.id="turn",z.type="button",z.className="primary",z.textContent=n?Zu[dt].turn:Ku[dt].turn;const g=document.createElement("span");g.className="turn-arrow",g.setAttribute("aria-hidden","true"),n||z.prepend(g);const P=matchMedia("(prefers-reduced-motion: reduce)");z.onclick=()=>{le()&&(ki(),_a("touch"),U.turn?.(),P.matches||g.animate([{transform:"rotate(-90deg)"},{transform:"rotate(0)"}],{duration:190,easing:"ease-out"}))},Ot.classList.remove("primary"),Ot.before(z)}const q=U.timed,K=!q&&(!!U.finish||!U.singleAttemptFinished);Ot.textContent=U.finishLabel?.(dt)??yn.finish;const re=q?new Intl.NumberFormat(dt,{style:"unit",unit:"second",unitDisplay:dt==="ja"?"short":"narrow"}):void 0;let W=!1,$,te=-1,Te,de,Ke=!1,Ge={x:0,z:0},je=performance.now(),Z=0,J=0;function pe(){Tt.tabIndex=W?-1:0,wt(".play").hidden=W,wt(".result").hidden=!W,St.dataset.phase=W?"result":"play",Ot.hidden=!K,ua.hidden=!q||W,Oe(performance.now()),Me()}function Oe(g){if(!q||!re)return;const P=$===void 0?q.seconds:Math.max(0,Math.ceil(($-g)/1e3));P!==te&&(te=P,ua.textContent=re.format(P),ua.dateTime="PT"+P+"S",ua.toggleAttribute("data-ending",P<=10))}function Me(){const g=U.hint(dt);if(So.textContent!==g&&(So.textContent=g),U.canAdvance){Ot.disabled=!U.canAdvance();const P=U.finishLabel?.(dt)??yn.finish;(he==="bun-buddies"||he==="foam-sip"||he==="neko-print"||he==="curry-dam")&&(Ot.hidden=!P),Ot.textContent!==P&&(Ot.textContent=P)}}let Fe=!1,it=!1;U.installReward?.(wt(".panel"),dt,g=>{Fe!==g&&(Fe=g,je=performance.now(),g?(Re(),it=Jn?.state==="running",it&&Jn?.suspend().catch(()=>{})):it&&!Zn&&Jn?.resume().catch(()=>{}))}),U.reset(0),pe();function ee(){S.setFromCamera(A,h),U.projectSurface?U.projectSurface(S.ray,x):S.ray.intersectPlane(E,x)}function se(g){const P=Tt.getBoundingClientRect();if(f){const k=(g.clientX-P.left-P.width/2)/Math.min(P.width,P.height*.9)*4.3,G=((g.clientY-P.top)/P.height-.5)*10.5;return{x:k,z:G}}if(A.set((g.clientX-P.left)/P.width*2-1,1-(g.clientY-P.top)/P.height*2),ee(),n)return{x:x.x,z:-x.y};if((Ho||_)&&g.pointerType==="touch"){const k=x.x,G=x.z;return A.y+=2*wv(P.width,P.height)/P.height,ee(),{x:x.x,z:x.z,fingerX:k,fingerZ:G}}if(he==="festival-scoop"&&g.pointerType==="touch"){const k=x.z,G=Math.min(56,P.height*.14);return A.y+=2*G/P.height,S.setFromCamera(A,h),S.ray.intersectPlane(E,x),{x:x.x,z:x.z,fingerZ:k}}return{x:x.x,z:x.z}}function oe(g,P){const k=performance.now();if(g!=="cancel"&&$!==void 0&&k>=$){U.input("cancel",Ge);return}Ge=P,(he==="neko-print"||he==="curry-dam")&&(Ze=k),U.input(g,P),q&&$===void 0&&q.started()&&($=k+q.seconds*1e3),Me()}function le(){return!Fe&&!W&&(!!U.canAdvance||!Ot.disabled)&&($===void 0||performance.now()<$)}if(he==="curry-dam")for(const g of St.querySelectorAll(".dam-toppings button"))g.onpointerdown=P=>{if(!le()||de!==void 0||Ke||P.button!==0||g.disabled)return;P.preventDefault(),g.click(),ki(),de=P.pointerId,Tt.setPointerCapture(de),St.setAttribute("data-grab","");const k={...se(P),fromTray:!0};oe("down",k)};Tt.onpointerdown=g=>{!le()||de!==void 0||Ke||g.button!==0||(g.preventDefault(),ki(),de=g.pointerId,Tt.setPointerCapture(de),St.setAttribute("data-grab",""),oe("down",se(g)))},Tt.onpointermove=g=>{g.pointerId===de&&oe("move",se(g))};function ue(){const g=de;de=void 0,Ke=!1,St.removeAttribute("data-grab"),g!==void 0&&Tt.hasPointerCapture(g)&&Tt.releasePointerCapture(g)}function Re(){de===void 0&&!Ke||(ue(),oe("cancel",Ge))}Tt.onpointerup=g=>{g.pointerId===de&&(de=void 0,St.removeAttribute("data-grab"),oe("up",se(g)))},Tt.onpointercancel=g=>{g.pointerId===de&&Re()},Tt.onlostpointercapture=g=>{g.pointerId===de&&Re()},Tt.onkeydown=g=>{if(!le()||de!==void 0)return;const P=g.shiftKey?.26:.098,k={ArrowLeft:[-P,0],ArrowRight:[P,0],ArrowUp:[0,-P],ArrowDown:[0,P]}[g.key];k?(g.preventDefault(),Ge={x:Dr.clamp(Ge.x+k[0],-2.6,2.6),z:Dr.clamp(Ge.z+k[1],-3.6,3.6)},Ke&&oe("move",Ge)):(g.key===" "||g.key==="Enter")&&!g.repeat?(g.preventDefault(),ki(),Ke=!Ke,oe(Ke?"down":"up",Ge)):g.key==="Escape"&&Re()},window.addEventListener("blur",Re),document.addEventListener("visibilitychange",()=>{je=performance.now(),document.hidden&&Re()});function Ne(g,P,k){const G=document.createElement("canvas"),ne=he==="foam-sip"||he==="neko-print"||he==="curry-dam";G.width=ne?960:872,G.height=ne?1200:1104;const ie=G.getContext("2d");if(!ie)return;const Y=ci?getComputedStyle(St):null;ie.fillStyle=Y?Y.getPropertyValue("--chrome").trim():n?"#f4f0e7":"#faedd0",ie.fillRect(0,0,872,1104);const j=i.getPixelRatio(),fe=v,Le=m.clone();try{he==="penguin-curling"&&(v=5.58,m.set(0,0,-1.04),h.position.z-=1.04,h.lookAt(m),h.updateMatrixWorld()),(he==="pup-fringe"||he==="ketchup-heart")&&(v=5.1),ci&&(v=he==="pizza-alibi"?5.1:he==="fish-fib"?6:6.6),ne&&(v=6.25),he==="panda-commute"&&(v=5.39),he==="bun-buddies"&&(v=6.4),he==="floss-bag"&&(v=5.6),he==="cat-nest"&&(v=6.79,m.set(0,0,-.18),h.lookAt(m),h.updateMatrixWorld()),f&&(v=5.45,m.set(0,1.23,.35),h.lookAt(m),h.updateMatrixWorld()),(u||p)&&(v=4.15,m.set(0,u?.28:.21,u?.34:-.24),h.lookAt(m),h.updateMatrixWorld()),i.setPixelRatio(1),ne?R(G.width,G.height):R(800,862,f?3.05:u||p?4.2:void 0);const me=M&&e.getObjectByName("Folded ivory dart");if(i.render(e,me?Lv(me):h),ne)return ie.drawImage(i.domElement,0,0),G;ie.drawImage(i.domElement,36,35,800,862),U.captureOriginal?.(()=>(i.render(e,h),i.domElement))}finally{(ci||f||u||p||he==="pup-fringe"||he==="ketchup-heart"||he==="cat-nest"||he==="penguin-curling")&&(he==="penguin-curling"&&(h.position.z=6.35),v=fe,m.copy(Le),h.lookAt(m),h.updateMatrixWorld()),i.setPixelRatio(j),R(...b),i.render(e,h)}return ie.fillStyle=Y?Y.getPropertyValue("--ink").trim():n?"#28231e":"#243d31",ie.textAlign="center",ie.textBaseline="middle",ie.font="700 39px system-ui,sans-serif",ie.fillText($n.title,436,k?924:934,764),k&&(ie.font="600 34px system-ui,sans-serif",ie.fillText(k,436,966,764)),Y&&(ie.fillStyle=Y.getPropertyValue("--button").trim()),ie.font="700 67px Georgia,serif",ie.fillText(g,436,k?1017:999,764),ie.font="650 43px system-ui,sans-serif",ie.fillText(P,436,k?1070:1059,764),G}let ke;function Ve(){ke?.(),ke=void 0,Te&&URL.revokeObjectURL(Te),Te=void 0,ar.onload=null,ar.removeAttribute("src"),wt(".photo").hidden=!0,St.removeAttribute("data-photo")}Ot.onclick=()=>{if(!(Fe||W||!K||Ot.disabled)){if(ki(),Re(),U.finish){if(document.activeElement===Ot&&Tt.focus({preventScroll:!0}),U.canAdvance||(Ot.disabled=!0),z&&(z.disabled=!0),U.finish(),he==="snowball-run"){D();return}Me();return}D()}};function D(){W=!0,ue();const g=++J,P=U.detail?.(dt)??"";let k,G;if("collection"in U){const ne=U.collection.result(dt);k=ne.title,G=ne.progress,I.textContent=ne.continueLabel??yn.again,li.setResult($n.title,k,G,"")}else{const ne=Math.round(Dr.clamp(U.score(),0,100));k=ne+" / 100",G=U.resultRank?.(dt)??$n.rank(ne),li.setResult($n.title,G,k,P)}wt("#score").textContent=k,wt("#rank").textContent=G,wt("#detail").textContent=U.localDetail?.(dt)??P,wt("#detail").hidden=!P,pe(),(document.activeElement===Tt||document.activeElement===Ot)&&("collection"in U?I:cr).focus({preventScroll:!0}),_a("success");try{const ne=Ne(k,G,P);if(!ne){li.setImage();return}ne.toBlob(ie=>{if(g!==J)return;if(!ie){li.setImage();return}const Y=URL.createObjectURL(ie);Te=Y,li.setImage(ie,Y),ar.onload=()=>{g===J&&(St.setAttribute("data-photo",""),wt(".photo").hidden=!1,U.presentPhoto&&(ke=U.presentPhoto(ar,dt,G,Number.parseInt(k,10))))},ar.src=Y},"image/png")}catch{li.setImage()}}function rt(g){!W||Fe||(W=!1,Ot.disabled=!1,z&&(z.disabled=!1),J++,li.reset(),Ve(),$=void 0,te=-1,v=C,T(...b),g&&U.rework?U.rework.resume():"collection"in U&&U.collection.result(dt).continueLabel?U.collection.resume():U.reset(0),pe(),Tt.focus({preventScroll:!0}))}if(I.onclick=()=>rt(!1),U.rework){const g=document.createElement("button");if(g.type="button",g.className="repack",g.textContent=U.rework.label(dt),g.onclick=()=>rt(!0),he==="foam-sip"||he==="neko-print"||he==="curry-dam"){const P=wt(".result-image-help");I.before(g),P.after(I),dt==="ja"&&(cr.textContent="Xでシェア",I.textContent="もう一杯"),dt==="ko"&&(I.textContent="한 잔 더"),dt==="en"&&(I.textContent="Another cup"),he==="curry-dam"&&(I.textContent=dt==="ja"?"もう一皿":dt==="ko"?"새 접시":yn.again),he==="neko-print"&&(I.textContent=dt==="ja"?"新しい紙":dt==="ko"?"새 엽서":"New card")}else I.closest(".actions").before(g)}let Ze=0;function w(g){const P=Math.max(0,Math.min(Ta?.18:.045,(g-je)/1e3));if(je=g,!document.hidden&&!W&&!Fe){const k=$===void 0?-1:g-$,G=q&&k>=0;if(G&&Re(),Ta){const ne=Math.max(1,Math.ceil(P/.025));for(let ie=0;ie<ne;ie++)U.tick(P/ne,_r&&ie+1<ne)}else U.tick(P);if(U.cameraSpan&&de===void 0&&!Ke){const ne=Math.max(C,U.cameraSpan());Math.abs(ne-v)>.015&&(v+=(ne-v)*Math.min(1,P*5),T(...b))}Oe(g),U.singleAttemptFinished?.()||G&&(q.settled()||k>=1100)?D():g-Z>=((he==="neko-print"||he==="curry-dam")&&de===void 0&&g-Ze>650?82:25)&&(Z=g,Me(),i.render(e,h))}requestAnimationFrame(w)}i.render(e,h),requestAnimationFrame(w)}export{Zt as $,Ku as A,Yi as B,Xe as C,Ov as D,Tu as E,qe as F,Ur as G,Vf as H,wu as I,rv as J,jv as K,Cu as L,Vv as M,av as N,At as O,Da as P,xu as Q,Ds as R,Qt as S,Hv as T,st as U,L as V,qi as W,hu as X,ex as Y,sv as Z,pr as _,po as a,Bt as a0,hi as a1,Lu as a2,ov as a3,lv as a4,mu as a5,cv as a6,tx as a7,uv as a8,Vh as a9,wo as aA,Wv as aB,Pl as aC,Kn as aD,cl as aE,Qv as aF,Cc as aG,Rc as aH,_t as aI,Pc as aJ,Nc as aK,nx as aL,Uc as aM,Fc as aN,Oc as aO,kc as aP,Zu as aa,Hh as ab,hv as ac,$u as ad,ix as ae,Ff as af,ec as ag,Dn as ah,Bn as ai,Ic as aj,qv as ak,Ru as al,$v as am,Jv as an,Zv as ao,Kv as ap,kv as aq,ui as ar,We as as,Ia as at,qu as au,Xv as av,Gv as aw,Y0 as ax,Yv as ay,mn as az,Fo as b,Iu as c,Du as d,Et as e,Lh as f,gt as g,Mu as h,Dr as i,fu as j,cu as k,ce as l,In as m,qh as n,Nu as o,Pu as p,An as q,jt as r,Bv as s,Gh as t,Wl as u,pu as v,Ht as w,zv as x,au as y,kf as z};
