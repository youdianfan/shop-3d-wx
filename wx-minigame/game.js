var Sy=Object.defineProperty;var wy=(Di,An,fe)=>An in Di?Sy(Di,An,{enumerable:!0,configurable:!0,writable:!0,value:fe}):Di[An]=fe;var Z=(Di,An,fe)=>wy(Di,typeof An!="symbol"?An+"":An,fe);(function(){"use strict";function Di(){const r=globalThis,t=r.wx,e=t.getSystemInfoSync(),n=e.windowWidth,i=e.windowHeight,s=Math.min(e.pixelRatio||2,2),o=e.safeArea?Math.max(0,e.safeArea.top):24,a=e.safeArea?Math.max(0,i-e.safeArea.bottom):16;let l=o+40,c=n-96;try{const d=t.getMenuButtonBoundingClientRect?.();d&&d.bottom>0&&(l=d.bottom,c=d.left)}catch{}const h=t.createCanvas();An(h,n,i),r.window||(r.window=r),r.self||(r.self=r);const u=r.window;return u.innerWidth=n,u.innerHeight=i,u.devicePixelRatio=s,u.addEventListener||(u.addEventListener=()=>{}),u.removeEventListener||(u.removeEventListener=()=>{}),u.performance||(u.performance={now:()=>Date.now()}),r.performance||(r.performance=u.performance),r.HTMLCanvasElement||(r.HTMLCanvasElement=h.constructor),r.Image||(r.Image=function(){return t.createImage()}),r.document||(r.document={createElement:d=>{if(d==="canvas"){const f=t.createCanvas();return An(f,256,256),f}return d==="img"||d==="image"?t.createImage():{style:{},addEventListener:()=>{},removeEventListener:()=>{}}},createElementNS:(d,f)=>{if(f==="canvas"){const _=t.createCanvas();return An(_,256,256),_}return{style:{}}},documentElement:{style:{}},body:{appendChild:()=>{},removeChild:()=>{}},addEventListener:()=>{},removeEventListener:()=>{},getElementById:()=>null}),{mainCanvas:h,width:n,height:i,dpr:s,safeTop:o,safeBottom:a,menuBottom:l,menuLeft:c,wx:t}}function An(r,t,e){const n=r;n.style||(n.style={}),n.addEventListener||(n.addEventListener=()=>{}),n.removeEventListener||(n.removeEventListener=()=>{}),n.getBoundingClientRect||(n.getBoundingClientRect=()=>({left:0,top:0,width:t,height:e}))}const fe=Di();class nf{constructor(){Z(this,"ctx",null);Z(this,"enabled",!0)}setEnabled(t){this.enabled=t}isEnabled(){return this.enabled}suspend(){this.ctx&&typeof this.ctx.suspend=="function"&&this.ctx.suspend().catch(()=>{})}resume(){this.enabled&&this.ctx&&typeof this.ctx.resume=="function"&&this.ctx.resume().catch(()=>{})}ensureContext(){if(!this.enabled)return null;if(!this.ctx){const t=globalThis;if(t.wx&&typeof t.wx.createWebAudioContext=="function")try{this.ctx=t.wx.createWebAudioContext()}catch{this.ctx=null}else{const e=t.AudioContext||t.webkitAudioContext;e&&(this.ctx=new e)}}return this.ctx&&this.ctx.state==="suspended"&&typeof this.ctx.resume=="function"&&this.ctx.resume().catch(()=>{}),this.ctx}playPickup(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(340,e),n.frequency.exponentialRampToValueAtTime(680,e+.065),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.18,e+.01),i.gain.exponentialRampToValueAtTime(.001,e+.085),n.connect(i).connect(t.destination),n.start(e),n.stop(e+.09)}playPlace(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(280,e),n.frequency.exponentialRampToValueAtTime(160,e+.06),i.gain.setValueAtTime(.16,e),i.gain.exponentialRampToValueAtTime(.001,e+.075),n.connect(i).connect(t.destination),n.start(e),n.stop(e+.08)}playBounceBack(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(220,e),n.frequency.exponentialRampToValueAtTime(150,e+.11),i.gain.setValueAtTime(.1,e),i.gain.exponentialRampToValueAtTime(.001,e+.12),n.connect(i).connect(t.destination),n.start(e),n.stop(e+.125)}playMatch(t){const e=this.ensureContext();if(!e)return;const n=e.currentTime,i=Math.min(t-1,10),s=523.25*Math.pow(2,i/12);[s,s*1.25,s*1.5].forEach((a,l)=>{const c=e.createOscillator(),h=e.createGain();c.type="triangle";const u=n+l*.045;c.frequency.setValueAtTime(a,u),h.gain.setValueAtTime(.001,u),h.gain.linearRampToValueAtTime(.16,u+.012),h.gain.exponentialRampToValueAtTime(.001,u+.24),c.connect(h).connect(e.destination),c.start(u),c.stop(u+.26)})}playShelfSlide(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(180,e),n.frequency.exponentialRampToValueAtTime(310,e+.12),i.gain.setValueAtTime(.06,e),i.gain.exponentialRampToValueAtTime(.001,e+.14),n.connect(i).connect(t.destination),n.start(e),n.stop(e+.15)}playIceBreak(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[1320,1760,2240].forEach((n,i)=>{const s=t.createOscillator(),o=t.createGain();s.type="sine";const a=e+i*.025;s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(n*.7,a+.09),o.gain.setValueAtTime(.11,a),o.gain.exponentialRampToValueAtTime(.001,a+.1),s.connect(o).connect(t.destination),s.start(a),s.stop(a+.11)})}playUnlock(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[440,659.25,880].forEach((n,i)=>{const s=t.createOscillator(),o=t.createGain();s.type="sine";const a=e+i*.05;s.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.14,a),o.gain.exponentialRampToValueAtTime(.001,a+.18),s.connect(o).connect(t.destination),s.start(a),s.stop(a+.2)})}playVictory(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[523.25,659.25,783.99,1046.5].forEach((i,s)=>{const o=t.createOscillator(),a=t.createGain();o.type="triangle";const l=e+s*.09;o.frequency.setValueAtTime(i,l),a.gain.setValueAtTime(.001,l),a.gain.linearRampToValueAtTime(.18,l+.02),a.gain.exponentialRampToValueAtTime(.001,l+.35),o.connect(a).connect(t.destination),o.start(l),o.stop(l+.38)})}playFail(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[330,293.66,246.94].forEach((n,i)=>{const s=t.createOscillator(),o=t.createGain();s.type="sawtooth";const a=e+i*.12;s.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.08,a),o.gain.exponentialRampToValueAtTime(.001,a+.22),s.connect(o).connect(t.destination),s.start(a),s.stop(a+.24)})}playClick(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(580,e),n.frequency.exponentialRampToValueAtTime(420,e+.04),i.gain.setValueAtTime(.09,e),i.gain.exponentialRampToValueAtTime(.001,e+.05),n.connect(i).connect(t.destination),n.start(e),n.stop(e+.055)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ko="172",sf=0,Ic=1,rf=2,Dc=1,Fc=2,Zn=3,ui=0,He=1,_n=2,di=0,os=1,Uc=2,Nc=3,Oc=4,of=5,Fi=100,af=101,lf=102,cf=103,hf=104,uf=200,df=201,ff=202,pf=203,Jo=204,jo=205,mf=206,gf=207,_f=208,vf=209,xf=210,yf=211,Mf=212,Sf=213,wf=214,Qo=0,ta=1,ea=2,as=3,na=4,ia=5,sa=6,ra=7,Bc=0,Tf=1,Ef=2,fi=0,bf=1,Af=2,Cf=3,kc=4,Rf=5,Pf=6,Lf=7,zc=300,ls=301,cs=302,oa=303,aa=304,Ur=306,Js=1e3,Ui=1001,la=1002,Cn=1003,If=1004,Nr=1005,vn=1006,ca=1007,Ni=1008,Kn=1009,Vc=1010,Gc=1011,js=1012,ha=1013,Oi=1014,Jn=1015,Qs=1016,ua=1017,da=1018,hs=1020,Hc=35902,Wc=1021,Xc=1022,Rn=1023,Yc=1024,qc=1025,us=1026,ds=1027,$c=1028,fa=1029,Zc=1030,pa=1031,ma=1033,Or=33776,Br=33777,kr=33778,zr=33779,ga=35840,_a=35841,va=35842,xa=35843,ya=36196,Ma=37492,Sa=37496,wa=37808,Ta=37809,Ea=37810,ba=37811,Aa=37812,Ca=37813,Ra=37814,Pa=37815,La=37816,Ia=37817,Da=37818,Fa=37819,Ua=37820,Na=37821,Vr=36492,Oa=36494,Ba=36495,Kc=36283,ka=36284,za=36285,Va=36286,Df=3200,Ff=3201,Jc=0,Uf=1,pi="",Me="srgb",fs="srgb-linear",Gr="linear",re="srgb",ps=7680,jc=519,Nf=512,Of=513,Bf=514,Qc=515,kf=516,zf=517,Vf=518,Gf=519,th=35044,eh="300 es",jn=2e3,Hr=2001;class ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nh=1234567;const gs=Math.PI/180,tr=180/Math.PI;function Bi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[r&255]+Oe[r>>8&255]+Oe[r>>16&255]+Oe[r>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Gt(r,t,e){return Math.max(t,Math.min(e,r))}function Ga(r,t){return(r%t+t)%t}function Hf(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Wf(r,t,e){return r!==t?(e-r)/(t-r):0}function er(r,t,e){return(1-e)*r+e*t}function Xf(r,t,e,n){return er(r,t,1-Math.exp(-e*n))}function Yf(r,t=1){return t-Math.abs(Ga(r,t*2)-t)}function qf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function $f(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Zf(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Kf(r,t){return r+Math.random()*(t-r)}function Jf(r){return r*(.5-Math.random())}function jf(r){r!==void 0&&(nh=r);let t=nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qf(r){return r*gs}function tp(r){return r*tr}function ep(r){return(r&r-1)===0&&r!==0}function np(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function ip(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function sp(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),_=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*_,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*_,a*c);break;case"ZYZ":r.set(l*_,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _s(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function We(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const rp={DEG2RAD:gs,RAD2DEG:tr,generateUUID:Bi,clamp:Gt,euclideanModulo:Ga,mapLinear:Hf,inverseLerp:Wf,lerp:er,damp:Xf,pingpong:Yf,smoothstep:qf,smootherstep:$f,randInt:Zf,randFloat:Kf,randFloatSpread:Jf,seededRandom:jf,degToRad:Qf,radToDeg:tp,isPowerOfTwo:ep,ceilPowerOfTwo:np,floorPowerOfTwo:ip,setQuaternionFromProperEuler:sp,normalize:We,denormalize:_s};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,i,s,o,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],x=i[1],y=i[4],v=i[7],b=i[2],T=i[5],A=i[8];return s[0]=o*g+a*x+l*b,s[3]=o*m+a*y+l*T,s[6]=o*p+a*v+l*A,s[1]=c*g+h*x+u*b,s[4]=c*m+h*y+u*T,s[7]=c*p+h*v+u*A,s[2]=d*g+f*x+_*b,s[5]=d*m+f*y+_*T,s[8]=d*p+f*v+_*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,_=e*u+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ha=new kt;function ih(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Wr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function op(){const r=Wr("canvas");return r.style.display="block",r}const sh={};function vs(r){r in sh||(sh[r]=!0,console.warn(r))}function ap(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function lp(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cp(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const rh=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){const r={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===re&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Gr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[fs]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:re,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),r}const Qt=hp();function Qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ys;class up{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ys===void 0&&(ys=Wr("canvas")),ys.width=t.width,ys.height=t.height;const n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Qn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dp=0;class ah{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Wa(i[o].image)):s.push(Wa(i[o]))}else s=Wa(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Wa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?up.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fp=0;class Xe extends ms{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=Ui,i=Ui,s=vn,o=Ni,a=Rn,l=Kn,c=Xe.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Bi(),this.name="",this.source=new ah(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Js:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Js:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null,Xe.DEFAULT_MAPPING=zc,Xe.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,i=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(f+1)/2,b=(p+1)/2,T=(h+d)/4,A=(u+g)/4,C=(_+m)/4;return y>v&&y>b?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=A/n):v>b?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=C/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=A/s,i=C/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pp extends ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Xe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new ah(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends pp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lh extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mp extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nr{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],_=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=_,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==_){let m=1-a;const p=l*d+c*f+h*_+u*g,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const b=Math.sqrt(y),T=Math.atan2(b,p*x);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}const v=a*x;if(l=l*m+d*v,c=c*m+f*v,h=h*m+_*v,u=u*m+g*v,m===1-a){const b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],_=s[o+3];return t[e]=a*_+h*u+l*f-c*d,t[e+1]=l*_+h*d+c*u-a*f,t[e+2]=c*_+h*f+a*d-l*u,t[e+3]=h*_-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),_=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xa=new I,ch=new nr;class ir{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(s,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Yr.subVectors(this.max,sr),Ms.subVectors(t.a,sr),Ss.subVectors(t.b,sr),ws.subVectors(t.c,sr),mi.subVectors(Ss,Ms),gi.subVectors(ws,Ss),zi.subVectors(Ms,ws);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-zi.z,zi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,zi.z,0,-zi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-zi.y,zi.x,0];return!Ya(e,Ms,Ss,ws,Yr)||(e=[1,0,0,0,1,0,0,0,1],!Ya(e,Ms,Ss,ws,Yr))?!1:(qr.crossVectors(mi,gi),e=[qr.x,qr.y,qr.z],Ya(e,Ms,Ss,ws,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ti=[new I,new I,new I,new I,new I,new I,new I,new I],Pn=new I,Xr=new ir,Ms=new I,Ss=new I,ws=new I,mi=new I,gi=new I,zi=new I,sr=new I,Yr=new I,qr=new I,Vi=new I;function Ya(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Vi.fromArray(r,s);const a=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const gp=new ir,rr=new I,qa=new I;class $r{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):gp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);const e=rr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(qa)),this.expandByPoint(rr.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ei=new I,$a=new I,Zr=new I,_i=new I,Za=new I,Kr=new I,Ka=new I;class Ja{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){$a.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),_i.copy(this.origin).sub($a);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Zr),a=_i.dot(this.direction),l=-_i.dot(Zr),c=_i.lengthSq(),h=Math.abs(1-o*o);let u,d,f,_;if(h>0)if(u=o*l-a,d=o*a-l,_=s*h,u>=0)if(d>=-_)if(d<=_){const g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($a).addScaledVector(Zr,d),f}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const n=ei.dot(this.direction),i=ei.dot(ei)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,i,s){Za.subVectors(e,t),Kr.subVectors(n,t),Ka.crossVectors(Za,Kr);let o=this.direction.dot(Ka),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);const l=a*this.direction.dot(Kr.crossVectors(_i,Kr));if(l<0)return null;const c=a*this.direction.dot(Za.cross(_i));if(c<0||l+c>o)return null;const h=-a*_i.dot(Ka);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,_,g,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,_,g,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,_,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ts.setFromMatrixColumn(t,0).length(),s=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=_+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d+g*a,e[4]=_*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-_,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=_+f*a,e[1]=f+_*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=_*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+_,e[10]=d-g*u}else if(t.order==="XZY"){const d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_p,t,vp)}lookAt(t,e,n){const i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),vi.crossVectors(n,on),vi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),vi.crossVectors(n,on)),vi.normalize(),Jr.crossVectors(on,vi),i[0]=vi.x,i[4]=Jr.x,i[8]=on.x,i[1]=vi.y,i[5]=Jr.y,i[9]=on.y,i[2]=vi.z,i[6]=Jr.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],x=n[3],y=n[7],v=n[11],b=n[15],T=i[0],A=i[4],C=i[8],M=i[12],S=i[1],L=i[5],k=i[9],O=i[13],z=i[2],F=i[6],D=i[10],W=i[14],G=i[3],st=i[7],ht=i[11],vt=i[15];return s[0]=o*T+a*S+l*z+c*G,s[4]=o*A+a*L+l*F+c*st,s[8]=o*C+a*k+l*D+c*ht,s[12]=o*M+a*O+l*W+c*vt,s[1]=h*T+u*S+d*z+f*G,s[5]=h*A+u*L+d*F+f*st,s[9]=h*C+u*k+d*D+f*ht,s[13]=h*M+u*O+d*W+f*vt,s[2]=_*T+g*S+m*z+p*G,s[6]=_*A+g*L+m*F+p*st,s[10]=_*C+g*k+m*D+p*ht,s[14]=_*M+g*O+m*W+p*vt,s[3]=x*T+y*S+v*z+b*G,s[7]=x*A+y*L+v*F+b*st,s[11]=x*C+y*k+v*D+b*ht,s[15]=x*M+y*O+v*W+b*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+g*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],g=t[13],m=t[14],p=t[15],x=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,y=_*d*c-h*m*c-_*l*f+o*m*f+h*l*p-o*d*p,v=h*g*c-_*u*c+_*a*f-o*g*f-h*a*p+o*u*p,b=_*u*l-h*g*l-_*a*d+o*g*d+h*a*m-o*u*m,T=e*x+n*y+i*v+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(g*d*s-u*m*s-g*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(a*m*s-g*l*s+g*i*c-n*m*c-a*i*p+n*l*p)*A,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*A,t[4]=y*A,t[5]=(h*m*s-_*d*s+_*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(_*l*s-o*m*s-_*i*c+e*m*c+o*i*p-e*l*p)*A,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*A,t[8]=v*A,t[9]=(_*u*s-h*g*s-_*n*f+e*g*f+h*n*p-e*u*p)*A,t[10]=(o*g*s-_*a*s+_*n*c-e*g*c-o*n*p+e*a*p)*A,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=b*A,t[13]=(h*g*i-_*u*i+_*n*d-e*g*d-h*n*m+e*u*m)*A,t[14]=(_*a*i-o*g*i-_*n*l+e*g*l+o*n*m-e*a*m)*A,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,_=s*u,g=o*h,m=o*u,p=a*u,x=l*c,y=l*h,v=l*u,b=n.x,T=n.y,A=n.z;return i[0]=(1-(g+p))*b,i[1]=(f+v)*b,i[2]=(_-y)*b,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(d+p))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(_+y)*A,i[9]=(m-x)*A,i[10]=(1-(d+g))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ts.set(i[0],i[1],i[2]).length();const o=Ts.set(i[4],i[5],i[6]).length(),a=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ln.copy(this);const c=1/s,h=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=jn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,_;if(a===jn)f=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Hr)f=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=jn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h;let _,g;if(a===jn)_=(o+s)*u,g=-2*u;else if(a===Hr)_=s*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ts=new I,Ln=new ce,_p=new I(0,0,0),vp=new I(1,1,1),vi=new I,Jr=new I,on=new I,hh=new ce,uh=new nr;class Un{constructor(t=0,e=0,n=0,i=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class ja{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xp=0;const dh=new I,Es=new nr,ni=new ce,jr=new I,or=new I,yp=new I,Mp=new nr,fh=new I(1,0,0),ph=new I(0,1,0),mh=new I(0,0,1),gh={type:"added"},Sp={type:"removed"},bs={type:"childadded",child:null},Qa={type:"childremoved",child:null};class Pe extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new I,e=new Un,n=new nr,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new kt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(or,jr,this.up):ni.lookAt(jr,or,this.up),this.quaternion.setFromRotationMatrix(ni),i&&(ni.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(ni),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sp),Qa.child=t,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Pe.DEFAULT_UP=new I(0,1,0),Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new I,ii=new I,tl=new I,si=new I,As=new I,Cs=new I,_h=new I,el=new I,nl=new I,il=new I,sl=new oe,rl=new oe,ol=new oe;class xn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){In.subVectors(i,e),ii.subVectors(n,e),tl.subVectors(t,e);const o=In.dot(In),a=In.dot(ii),l=In.dot(tl),c=ii.dot(ii),h=ii.dot(tl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,_=(o*h-a*l)*d;return s.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return sl.setScalar(0),rl.setScalar(0),ol.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),ol.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(sl,s.x),o.addScaledVector(rl,s.y),o.addScaledVector(ol,s.z),o}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),ii.subVectors(t,e),In.cross(ii).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),In.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;As.subVectors(i,n),Cs.subVectors(s,n),el.subVectors(t,n);const l=As.dot(el),c=Cs.dot(el);if(l<=0&&c<=0)return e.copy(n);nl.subVectors(t,i);const h=As.dot(nl),u=Cs.dot(nl);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(As,o);il.subVectors(t,s);const f=As.dot(il),_=Cs.dot(il);if(_>=0&&f<=_)return e.copy(s);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Cs,a);const m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return _h.subVectors(s,i),a=(u-h)/(u-h+(f-_)),e.copy(i).addScaledVector(_h,a);const p=1/(m+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(As,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function al(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=Ga(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=al(o,s,t+1/3),this.g=al(o,s,t),this.b=al(o,s,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=Me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Qt.fromWorkingColorSpace(Be.copy(this),t),Math.round(Gt(Be.r*255,0,255))*65536+Math.round(Gt(Be.g*255,0,255))*256+Math.round(Gt(Be.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,i=Be.g,s=Be.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Me){Qt.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,i=Be.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Qr);const n=er(xi.h,Qr.h,e),i=er(xi.s,Qr.s,e),s=er(xi.l,Qr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Xt;Xt.NAMES=vh;let wp=0;class Rs extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=os,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=jo,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class De extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new I,to=new et;class Nn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_s(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_s(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_s(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_s(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),i=We(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),i=We(i,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==th&&(t.usage=this.usage),t}}class xh extends Nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yh extends Nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends Nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Tp=0;const yn=new ce,ll=new Pe,Ps=new I,an=new ir,ar=new ir,Le=new I;class ke extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?yh:xh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(an.min,ar.min),an.expandByPoint(Le),Le.addVectors(an.max,ar.max),an.expandByPoint(Le)):(an.expandByPoint(ar.min),an.expandByPoint(ar.max))}an.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Le.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),Le.add(Ps)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new I,l[C]=new I;const c=new I,h=new I,u=new I,d=new et,f=new et,_=new et,g=new I,m=new I;function p(C,M,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,M),_.fromBufferAttribute(s,S),h.sub(c),u.sub(c),f.sub(d),_.sub(d);const L=1/(f.x*_.y-_.x*f.y);isFinite(L)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(L),a[C].add(g),a[M].add(g),a[S].add(g),l[C].add(m),l[M].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,M=x.length;C<M;++C){const S=x[C],L=S.start,k=S.count;for(let O=L,z=L+k;O<z;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new I,v=new I,b=new I,T=new I;function A(C){b.fromBufferAttribute(i,C),T.copy(b);const M=a[C];y.copy(M),y.sub(b.multiplyScalar(b.dot(M))).normalize(),v.crossVectors(T,M);const L=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,M=x.length;C<M;++C){const S=x[C],L=S.start,k=S.count;for(let O=L,z=L+k;O<z;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new I,s=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new Nn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mh=new ce,Gi=new Ja,eo=new $r,Sh=new I,no=new I,io=new I,so=new I,cl=new I,ro=new I,wh=new I,oo=new I;class X extends Pe{constructor(t=new ke,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){ro.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(cl.fromBufferAttribute(u,t),o?ro.addScaledVector(cl,h):ro.addScaledVector(cl.sub(e),h))}e.add(ro)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),Gi.copy(t.ray).recast(t.near),!(eo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(eo,Sh)===null||Gi.origin.distanceToSquared(Sh)>(t.far-t.near)**2))&&(Mh.copy(s).invert(),Gi.copy(t.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,b=y;v<b;v+=3){const T=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);i=ao(this,p,t,n,c,h,u,T,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const x=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);i=ao(this,o,t,n,c,h,u,x,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,b=y;v<b;v+=3){const T=v,A=v+1,C=v+2;i=ao(this,p,t,n,c,h,u,T,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const x=m,y=m+1,v=m+2;i=ao(this,o,t,n,c,h,u,x,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Ep(r,t,e,n,i,s,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ui,a),l===null)return null;oo.copy(a),oo.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:r}}function ao(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,no),r.getVertexPosition(l,io),r.getVertexPosition(c,so);const h=Ep(r,t,e,n,no,io,so,wh);if(h){const u=new I;xn.getBarycoord(wh,no,io,so,u),i&&(h.uv=xn.getInterpolatedAttribute(i,a,l,c,u,new et)),s&&(h.uv1=xn.getInterpolatedAttribute(s,a,l,c,u,new et)),o&&(h.normal=xn.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};xn.getNormal(no,io,so,d.normal),h.face=d,h.barycoord=u}return h}class zt extends ke{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,i,o,2),_("x","z","y",1,-1,t,n,-e,i,o,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function _(g,m,p,x,y,v,b,T,A,C,M){const S=v/A,L=b/C,k=v/2,O=b/2,z=T/2,F=A+1,D=C+1;let W=0,G=0;const st=new I;for(let ht=0;ht<D;ht++){const vt=ht*L-O;for(let Lt=0;Lt<F;Lt++){const Kt=Lt*S-k;st[g]=Kt*x,st[m]=vt*y,st[p]=z,c.push(st.x,st.y,st.z),st[g]=0,st[m]=0,st[p]=T>0?1:-1,h.push(st.x,st.y,st.z),u.push(Lt/A),u.push(1-ht/C),W+=1}}for(let ht=0;ht<C;ht++)for(let vt=0;vt<A;vt++){const Lt=d+vt+F*ht,Kt=d+vt+F*(ht+1),$=d+(vt+1)+F*(ht+1),rt=d+(vt+1)+F*ht;l.push(Lt,Kt,rt),l.push(Kt,$,rt),G+=6}a.addGroup(f,G,M),f+=G,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(r){const t={};for(let e=0;e<r.length;e++){const n=Ls(r[e]);for(const i in n)t[i]=n[i]}return t}function bp(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Th(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Ap={clone:Ls,merge:Ye};var Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yi extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Eh extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new I,bh=new et,Ah=new et;class ln extends Eh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,bh,Ah),e.subVectors(Ah,bh)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Is=-90,Ds=1;class Pp extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ln(Is,Ds,t,e);i.layers=this.layers,this.add(i);const s=new ln(Is,Ds,t,e);s.layers=this.layers,this.add(s);const o=new ln(Is,Ds,t,e);o.layers=this.layers,this.add(o);const a=new ln(Is,Ds,t,e);a.layers=this.layers,this.add(a);const l=new ln(Is,Ds,t,e);l.layers=this.layers,this.add(l);const c=new ln(Is,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Ch extends Xe{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ls,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lp extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ch(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zt(5,5,5),s=new yi({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:di});s.uniforms.tEquirect.value=e;const o=new X(i,s),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=vn),new Pp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class hl extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ul=new I,Ip=new I,Dp=new kt;class Si{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ul.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ul),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Dp.getNormalMatrix(t),i=this.coplanarPoint(ul).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new $r,lo=new I;class dl{constructor(t=new Si,e=new Si,n=new Si,i=new Si,s=new Si,o=new Si){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],_=i[9],g=i[10],m=i[11],p=i[12],x=i[13],y=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,m-f,v-p).normalize(),n[1].setComponents(l+s,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+h,m+_,v+x).normalize(),n[3].setComponents(l-o,d-h,m-_,v-x).normalize(),n[4].setComponents(l-a,d-u,m-g,v-y).normalize(),e===jn)n[5].setComponents(l+a,d+u,m+g,v+y).normalize();else if(e===Hr)n[5].setComponents(a,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(lo.x=i.normal.x>0?t.max.x:t.min.x,lo.y=i.normal.y>0?t.max.y:t.min.y,lo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rh extends Rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const co=new I,ho=new I,Ph=new ce,lr=new Ja,uo=new $r,fl=new I,Lh=new I;class Fp extends Pe{constructor(t=new ke,e=new Rh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)co.fromBufferAttribute(e,i-1),ho.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=co.distanceTo(ho);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(i),uo.radius+=s,t.ray.intersectsSphere(uo)===!1)return;Ph.copy(i).invert(),lr.copy(t.ray).applyMatrix4(Ph);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=h.getX(g),x=h.getX(g+1),y=fo(this,t,lr,l,p,x);y&&e.push(y)}if(this.isLineLoop){const g=h.getX(_-1),m=h.getX(f),p=fo(this,t,lr,l,g,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=fo(this,t,lr,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){const g=fo(this,t,lr,l,_-1,f);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function fo(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(co.fromBufferAttribute(o,i),ho.fromBufferAttribute(o,s),e.distanceSqToSegment(co,ho,fl,Lh)>n)return;fl.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(fl);if(!(l<t.near||l>t.far))return{distance:l,point:Lh.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Ih=new I,Dh=new I;class Up extends Fp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Ih.fromBufferAttribute(e,i),Dh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ih.distanceTo(Dh);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fe extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class On extends Xe{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fh extends Xe{constructor(t,e,n,i,s,o,a,l,c,h=us){if(h!==us&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=Oi),n===void 0&&h===ds&&(n=hs),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Cn,this.minFilter=l!==void 0?l:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new et:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],s=[],o=[],a=new I,l=new ce;for(let f=0;f<=t;f++){const _=f/t;i[f]=this.getTangentAt(_,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Gt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Gt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let _=1;_<=t;_++)s[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),o[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class pl extends Bn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new et){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Np extends pl{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ml(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const po=new I,gl=new ml,_l=new ml,vl=new ml;class Op extends Bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(po.subVectors(i[0],i[1]).add(i[0]),c=po);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(po.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=po),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),gl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,g,m),_l.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,g,m),vl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),_l.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),vl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(gl.calc(l),_l.calc(l),vl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uh(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Bp(r,t){const e=1-r;return e*e*t}function kp(r,t){return 2*(1-r)*r*t}function zp(r,t){return r*r*t}function cr(r,t,e,n){return Bp(r,t)+kp(r,e)+zp(r,n)}function Vp(r,t){const e=1-r;return e*e*e*t}function Gp(r,t){const e=1-r;return 3*e*e*r*t}function Hp(r,t){return 3*(1-r)*r*r*t}function Wp(r,t){return r*r*r*t}function hr(r,t,e,n,i){return Vp(r,t)+Gp(r,e)+Hp(r,n)+Wp(r,i)}class Nh extends Bn{constructor(t=new et,e=new et,n=new et,i=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new et){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(hr(t,i.x,s.x,o.x,a.x),hr(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xp extends Bn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(hr(t,i.x,s.x,o.x,a.x),hr(t,i.y,s.y,o.y,a.y),hr(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Oh extends Bn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yp extends Bn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bh extends Bn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(cr(t,i.x,s.x,o.x),cr(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qp extends Bn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(cr(t,i.x,s.x,o.x),cr(t,i.y,s.y,o.y),cr(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kh extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Uh(a,l.x,c.x,h.x,u.x),Uh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new et().fromArray(i))}return this}}var xl=Object.freeze({__proto__:null,ArcCurve:Np,CatmullRomCurve3:Op,CubicBezierCurve:Nh,CubicBezierCurve3:Xp,EllipseCurve:pl,LineCurve:Oh,LineCurve3:Yp,QuadraticBezierCurve:Bh,QuadraticBezierCurve3:qp,SplineCurve:kh});class $p extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new xl[i.type]().fromJSON(i))}return this}}class yl extends $p{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Oh(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Bh(this.currentPoint.clone(),new et(t,e),new et(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Nh(this.currentPoint.clone(),new et(t,e),new et(n,i),new et(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new kh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new pl(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class mo extends ke{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Gt(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new et,f=new I,_=new I,g=new I;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let x=0;x<=e;x++){const y=n+x*h*i,v=Math.sin(y),b=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*b,o.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),a.push(d.x,d.y);const A=l[3*T+0]*v,C=l[3*T+1],M=l[3*T+0]*b;c.push(A,C,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const v=y+x*t.length,b=v,T=v+t.length,A=v+t.length+1,C=v+1;s.push(b,T,C),s.push(A,C,T)}this.setIndex(s),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.points,t.segments,t.phiStart,t.phiLength)}}class go extends mo{constructor(t=1,e=1,n=4,i=8){const s=new yl;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new go(t.radius,t.length,t.capSegments,t.radialSegments)}}class Zt extends ke{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let _=0;const g=[],m=n/2;let p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function x(){const v=new I,b=new I;let T=0;const A=(e-t)/n;for(let C=0;C<=s;C++){const M=[],S=C/s,L=S*(e-t)+t;for(let k=0;k<=i;k++){const O=k/i,z=O*l+a,F=Math.sin(z),D=Math.cos(z);b.x=L*F,b.y=-S*n+m,b.z=L*D,u.push(b.x,b.y,b.z),v.set(F,A,D).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-S),M.push(_++)}g.push(M)}for(let C=0;C<i;C++)for(let M=0;M<s;M++){const S=g[M][C],L=g[M+1][C],k=g[M+1][C+1],O=g[M][C+1];(t>0||M!==0)&&(h.push(S,L,O),T+=3),(e>0||M!==s-1)&&(h.push(L,k,O),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){const b=_,T=new et,A=new I;let C=0;const M=v===!0?t:e,S=v===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),_++;const L=_;for(let k=0;k<=i;k++){const z=k/i*l+a,F=Math.cos(z),D=Math.sin(z);A.x=M*D,A.y=m*S,A.z=M*F,u.push(A.x,A.y,A.z),d.push(0,S,0),T.x=F*.5+.5,T.y=D*.5*S+.5,f.push(T.x,T.y),_++}for(let k=0;k<i;k++){const O=b+k,z=L+k;v===!0?h.push(z,z+1,O):h.push(z+1,z,O),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kn extends Zt{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new kn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ml extends ke{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(s.slice(),3)),this.setAttribute("uv",new ee(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new I,v=new I,b=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],v),f(e[T+2],b),l(y,v,b,x)}function l(x,y,v,b){const T=b+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const M=x.clone().lerp(v,C/T),S=y.clone().lerp(v,C/T),L=T-C;for(let k=0;k<=L;k++)k===0&&C===T?A[C][k]=M:A[C][k]=M.clone().lerp(S,k/L)}for(let C=0;C<T;C++)for(let M=0;M<2*(T-C)-1;M++){const S=Math.floor(M/2);M%2===0?(d(A[C][S+1]),d(A[C+1][S]),d(A[C][S])):(d(A[C][S+1]),d(A[C+1][S+1]),d(A[C+1][S]))}}function c(x){const y=new I;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(x),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){const x=new I;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const v=m(x)/2/Math.PI+.5,b=p(x)/Math.PI+.5;o.push(v,1-b)}_(),u()}function u(){for(let x=0;x<o.length;x+=6){const y=o[x+0],v=o[x+2],b=o[x+4],T=Math.max(y,v,b),A=Math.min(y,v,b);T>.9&&A<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,y){const v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function _(){const x=new I,y=new I,v=new I,b=new I,T=new et,A=new et,C=new et;for(let M=0,S=0;M<s.length;M+=9,S+=6){x.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),T.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),b.copy(x).add(y).add(v).divideScalar(3);const L=m(b);g(T,S+0,x,L),g(A,S+2,y,L),g(C,S+4,v,L)}}function g(x,y,v,b){b<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.vertices,t.indices,t.radius,t.details)}}const _o=new I,vo=new I,Sl=new I,xo=new xn;class Zp extends ke{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),s=Math.cos(gs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:g,b:m,c:p}=xo;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),xo.getNormal(Sl),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){const y=(x+1)%3,v=u[x],b=u[y],T=xo[h[x]],A=xo[h[y]],C=`${v}_${b}`,M=`${b}_${v}`;M in d&&d[M]?(Sl.dot(d[M].normal)<=s&&(f.push(T.x,T.y,T.z),f.push(A.x,A.y,A.z)),d[M]=null):C in d||(d[C]={index0:c[x],index1:c[y],normal:Sl.clone()})}}for(const _ in d)if(d[_]){const{index0:g,index1:m}=d[_];_o.fromBufferAttribute(a,g),vo.fromBufferAttribute(a,m),f.push(_o.x,_o.y,_o.z),f.push(vo.x,vo.y,vo.z)}this.setAttribute("position",new ee(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class zh extends yl{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new yl().fromJSON(i))}return this}}const Kp={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Vh(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(n&&(s=em(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let _=e;_<i;_+=e)u=r[_],d=r[_+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return ur(s,o,e,a,l,f,0),o}};function Vh(r,t,e,n,i){let s,o;if(i===dm(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Wh(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Wh(s,r[s],r[s+1],o);return o&&yo(o,o.next)&&(fr(o),o=o.next),o}function Wi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(yo(e,e.next)||pe(e.prev,e,e.next)===0)){if(fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ur(r,t,e,n,i,s,o){if(!r)return;!o&&s&&om(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?jp(r,n,i,s):Jp(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),fr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Qp(Wi(r),t,e),ur(r,t,e,n,i,s,2)):o===2&&tm(r,t,e,n,i,s):ur(Wi(r),t,e,n,i,s,1);break}}}function Jp(r){const t=r.prev,e=r,n=r.next;if(pe(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c;let _=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&Fs(i,a,s,l,o,c,_.x,_.y)&&pe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function jp(r,t,e,n){const i=r.prev,s=r,o=r.next;if(pe(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,_=h<u?h<d?h:d:u<d?u:d,g=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=wl(f,_,t,e,n),x=wl(g,m,t,e,n);let y=r.prevZ,v=r.nextZ;for(;y&&y.z>=p&&v&&v.z<=x;){if(y.x>=f&&y.x<=g&&y.y>=_&&y.y<=m&&y!==i&&y!==o&&Fs(a,h,l,u,c,d,y.x,y.y)&&pe(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=g&&v.y>=_&&v.y<=m&&v!==i&&v!==o&&Fs(a,h,l,u,c,d,v.x,v.y)&&pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=g&&y.y>=_&&y.y<=m&&y!==i&&y!==o&&Fs(a,h,l,u,c,d,y.x,y.y)&&pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=g&&v.y>=_&&v.y<=m&&v!==i&&v!==o&&Fs(a,h,l,u,c,d,v.x,v.y)&&pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Qp(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!yo(i,s)&&Gh(i,n,n.next,s)&&dr(i,s)&&dr(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),fr(n),fr(n.next),n=r=s),n=n.next}while(n!==r);return Wi(n)}function tm(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cm(o,a)){let l=Hh(o,a);o=Wi(o,o.next),l=Wi(l,l.next),ur(o,t,e,n,i,s,0),ur(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function em(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Vh(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(lm(c));for(i.sort(nm),s=0;s<i.length;s++)e=im(i[s],e);return e}function nm(r,t){return r.x-t.x}function im(r,t){const e=sm(r,t);if(!e)return t;const n=Hh(e,r);return Wi(n,n.next),Wi(e,e.next)}function sm(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Fs(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),dr(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&rm(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function rm(r,t){return pe(r.prev,r,t.prev)<0&&pe(t.next,r,r.next)<0}function om(r,t,e,n){let i=r;do i.z===0&&(i.z=wl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,am(i)}function am(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function wl(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function lm(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Fs(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function cm(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!hm(r,t)&&(dr(r,t)&&dr(t,r)&&um(r,t)&&(pe(r.prev,r,t.prev)||pe(r,t.prev,t))||yo(r,t)&&pe(r.prev,r,r.next)>0&&pe(t.prev,t,t.next)>0)}function pe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function yo(r,t){return r.x===t.x&&r.y===t.y}function Gh(r,t,e,n){const i=So(pe(r,t,e)),s=So(pe(r,t,n)),o=So(pe(e,n,r)),a=So(pe(e,n,t));return!!(i!==s&&o!==a||i===0&&Mo(r,e,t)||s===0&&Mo(r,n,t)||o===0&&Mo(e,r,n)||a===0&&Mo(e,t,n))}function Mo(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function So(r){return r>0?1:r<0?-1:0}function hm(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Gh(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function dr(r,t){return pe(r.prev,r,r.next)<0?pe(r,t,r.next)>=0&&pe(r,r.prev,t)>=0:pe(r,t,r.prev)<0||pe(r,r.next,t)<0}function um(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Hh(r,t){const e=new Tl(r.i,r.x,r.y),n=new Tl(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Wh(r,t,e,n){const i=new Tl(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Tl(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dm(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class pr{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return pr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Xh(t),Yh(n,t);let o=t.length;e.forEach(Xh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Yh(n,e[l]);const a=Kp.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Xh(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Yh(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class El extends ke{constructor(t=new zh([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ee(i,3)),this.setAttribute("uv",new ee(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:fm;let y,v=!1,b,T,A,C;p&&(y=p.getSpacedPoints(h),v=!0,d=!1,b=p.computeFrenetFrames(h,!1),T=new I,A=new I,C=new I),d||(m=0,f=0,_=0,g=0);const M=a.extractPoints(c);let S=M.shape;const L=M.holes;if(!pr.isClockWise(S)){S=S.reverse();for(let Q=0,at=L.length;Q<at;Q++){const P=L[Q];pr.isClockWise(P)&&(L[Q]=P.reverse())}}const O=pr.triangulateShape(S,L),z=S;for(let Q=0,at=L.length;Q<at;Q++){const P=L[Q];S=S.concat(P)}function F(Q,at,P){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(at,P)}const D=S.length,W=O.length;function G(Q,at,P){let At,nt,yt;const lt=Q.x-at.x,Dt=Q.y-at.y,mt=P.x-Q.x,R=P.y-Q.y,w=lt*lt+Dt*Dt,V=lt*R-Dt*mt;if(Math.abs(V)>Number.EPSILON){const K=Math.sqrt(w),tt=Math.sqrt(mt*mt+R*R),J=at.x-Dt/K,bt=at.y+lt/K,dt=P.x-R/tt,xt=P.y+mt/tt,Yt=((dt-J)*R-(xt-bt)*mt)/(lt*R-Dt*mt);At=J+lt*Yt-Q.x,nt=bt+Dt*Yt-Q.y;const ot=At*At+nt*nt;if(ot<=2)return new et(At,nt);yt=Math.sqrt(ot/2)}else{let K=!1;lt>Number.EPSILON?mt>Number.EPSILON&&(K=!0):lt<-Number.EPSILON?mt<-Number.EPSILON&&(K=!0):Math.sign(Dt)===Math.sign(R)&&(K=!0),K?(At=-Dt,nt=lt,yt=Math.sqrt(w)):(At=lt,nt=Dt,yt=Math.sqrt(w/2))}return new et(At/yt,nt/yt)}const st=[];for(let Q=0,at=z.length,P=at-1,At=Q+1;Q<at;Q++,P++,At++)P===at&&(P=0),At===at&&(At=0),st[Q]=G(z[Q],z[P],z[At]);const ht=[];let vt,Lt=st.concat();for(let Q=0,at=L.length;Q<at;Q++){const P=L[Q];vt=[];for(let At=0,nt=P.length,yt=nt-1,lt=At+1;At<nt;At++,yt++,lt++)yt===nt&&(yt=0),lt===nt&&(lt=0),vt[At]=G(P[At],P[yt],P[lt]);ht.push(vt),Lt=Lt.concat(vt)}for(let Q=0;Q<m;Q++){const at=Q/m,P=f*Math.cos(at*Math.PI/2),At=_*Math.sin(at*Math.PI/2)+g;for(let nt=0,yt=z.length;nt<yt;nt++){const lt=F(z[nt],st[nt],At);ct(lt.x,lt.y,-P)}for(let nt=0,yt=L.length;nt<yt;nt++){const lt=L[nt];vt=ht[nt];for(let Dt=0,mt=lt.length;Dt<mt;Dt++){const R=F(lt[Dt],vt[Dt],At);ct(R.x,R.y,-P)}}}const Kt=_+g;for(let Q=0;Q<D;Q++){const at=d?F(S[Q],Lt[Q],Kt):S[Q];v?(A.copy(b.normals[0]).multiplyScalar(at.x),T.copy(b.binormals[0]).multiplyScalar(at.y),C.copy(y[0]).add(A).add(T),ct(C.x,C.y,C.z)):ct(at.x,at.y,0)}for(let Q=1;Q<=h;Q++)for(let at=0;at<D;at++){const P=d?F(S[at],Lt[at],Kt):S[at];v?(A.copy(b.normals[Q]).multiplyScalar(P.x),T.copy(b.binormals[Q]).multiplyScalar(P.y),C.copy(y[Q]).add(A).add(T),ct(C.x,C.y,C.z)):ct(P.x,P.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){const at=Q/m,P=f*Math.cos(at*Math.PI/2),At=_*Math.sin(at*Math.PI/2)+g;for(let nt=0,yt=z.length;nt<yt;nt++){const lt=F(z[nt],st[nt],At);ct(lt.x,lt.y,u+P)}for(let nt=0,yt=L.length;nt<yt;nt++){const lt=L[nt];vt=ht[nt];for(let Dt=0,mt=lt.length;Dt<mt;Dt++){const R=F(lt[Dt],vt[Dt],At);v?ct(R.x,R.y+y[h-1].y,y[h-1].x+P):ct(R.x,R.y,u+P)}}}$(),rt();function $(){const Q=i.length/3;if(d){let at=0,P=D*at;for(let At=0;At<W;At++){const nt=O[At];Ct(nt[2]+P,nt[1]+P,nt[0]+P)}at=h+m*2,P=D*at;for(let At=0;At<W;At++){const nt=O[At];Ct(nt[0]+P,nt[1]+P,nt[2]+P)}}else{for(let at=0;at<W;at++){const P=O[at];Ct(P[2],P[1],P[0])}for(let at=0;at<W;at++){const P=O[at];Ct(P[0]+D*h,P[1]+D*h,P[2]+D*h)}}n.addGroup(Q,i.length/3-Q,0)}function rt(){const Q=i.length/3;let at=0;Et(z,at),at+=z.length;for(let P=0,At=L.length;P<At;P++){const nt=L[P];Et(nt,at),at+=nt.length}n.addGroup(Q,i.length/3-Q,1)}function Et(Q,at){let P=Q.length;for(;--P>=0;){const At=P;let nt=P-1;nt<0&&(nt=Q.length-1);for(let yt=0,lt=h+m*2;yt<lt;yt++){const Dt=D*yt,mt=D*(yt+1),R=at+At+Dt,w=at+nt+Dt,V=at+nt+mt,K=at+At+mt;Ut(R,w,V,K)}}}function ct(Q,at,P){l.push(Q),l.push(at),l.push(P)}function Ct(Q,at,P){Ft(Q),Ft(at),Ft(P);const At=i.length/3,nt=x.generateTopUV(n,i,At-3,At-2,At-1);Jt(nt[0]),Jt(nt[1]),Jt(nt[2])}function Ut(Q,at,P,At){Ft(Q),Ft(at),Ft(At),Ft(at),Ft(P),Ft(At);const nt=i.length/3,yt=x.generateSideWallUV(n,i,nt-6,nt-3,nt-2,nt-1);Jt(yt[0]),Jt(yt[1]),Jt(yt[3]),Jt(yt[1]),Jt(yt[2]),Jt(yt[3])}function Ft(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function Jt(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pm(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xl[i.type]().fromJSON(i)),new El(n,t.options)}}const fm={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new et(s,o),new et(a,l),new et(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],_=t[i*3+2],g=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new et(o,1-l),new et(c,1-u),new et(d,1-_),new et(g,1-p)]:[new et(a,1-l),new et(h,1-u),new et(f,1-_),new et(m,1-p)]}};function pm(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class bl extends Ml{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bl(t.radius,t.detail)}}class zn extends ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){const x=p*d-o;for(let y=0;y<c;y++){const v=y*u-s;_.push(v,-x,0),g.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const y=x+c*p,v=x+c*(p+1),b=x+1+c*(p+1),T=x+1+c*p;f.push(y,v,T),f.push(v,b,T)}this.setIndex(f),this.setAttribute("position",new ee(_,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.width,t.height,t.widthSegments,t.heightSegments)}}class mr extends ke{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new I,_=new et;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}u+=d}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const x=p+m,y=x,v=x+n+1,b=x+n+2,T=x+1;a.push(y,v,T),a.push(v,b,T)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Se extends ke{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){const T=b/e;u.x=-t*Math.cos(i+T*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+T*s)*Math.sin(o+y*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+v,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=h[p][x+1],v=h[p][x],b=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&f.push(y,v,T),(p!==n-1||l<Math.PI)&&f.push(v,b,T)}this.setIndex(f),this.setAttribute("position",new ee(_,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vn extends ke{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let _=0;_<=i;_++){const g=_/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=i;_++){const g=(i+1)*f+_-1,m=(i+1)*(f-1)+_-1,p=(i+1)*(f-1)+_,x=(i+1)*f+_;o.push(g,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ze extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mn extends Ze{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class mm extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gm extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Al extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _m extends Al{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Cl=new ce,qh=new I,$h=new I;class Zh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Kh=new ce,gr=new I,Rl=new I;class vm extends Zh{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(gr),Rl.copy(n.position),Rl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Rl),n.updateMatrixWorld(),i.makeTranslation(-gr.x,-gr.y,-gr.z),Kh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh)}}class xm extends Al{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Pl extends Eh{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ym extends Zh{constructor(){super(new Pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jh extends Al{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new ym}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Mm extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}const jh=new ce;class Sm{constructor(t,e,n=0,i=1/0){this.ray=new Ja(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jh),this}intersectObject(t,e=!0,n=[]){return Ll(t,this,n,e),n.sort(Qh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Ll(t[i],this,n,e);return n.sort(Qh),n}}function Qh(r,t){return r.distance-t.distance}function Ll(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)Ll(s[o],t,e,!0)}}function tu(r,t,e,n){const i=wm(n);switch(e){case Wc:return r*t;case Yc:return r*t;case qc:return r*t*2;case $c:return r*t/i.components*i.byteLength;case fa:return r*t/i.components*i.byteLength;case Zc:return r*t*2/i.components*i.byteLength;case pa:return r*t*2/i.components*i.byteLength;case Xc:return r*t*3/i.components*i.byteLength;case Rn:return r*t*4/i.components*i.byteLength;case ma:return r*t*4/i.components*i.byteLength;case Or:case Br:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case kr:case zr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case _a:case xa:return Math.max(r,16)*Math.max(t,8)/4;case ga:case va:return Math.max(r,8)*Math.max(t,8)/2;case ya:case Ma:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Sa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case La:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Vr:case Oa:case Ba:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Kc:case ka:return Math.ceil(r/4)*Math.ceil(t/4)*8;case za:case Va:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wm(r){switch(r){case Kn:case Vc:return{byteLength:1,components:1};case js:case Gc:case Qs:return{byteLength:2,components:1};case ua:case da:return{byteLength:2,components:4};case Oi:case ha:case Jn:return{byteLength:4,components:1};case Hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ko}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ko);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function eu(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Tm(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){const _=u[d],g=u[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){const g=u[f];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$m=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Km=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,_0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,w0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,T0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,cg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ht={alphahash_fragment:Em,alphahash_pars_fragment:bm,alphamap_fragment:Am,alphamap_pars_fragment:Cm,alphatest_fragment:Rm,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Im,batching_pars_vertex:Dm,batching_vertex:Fm,begin_vertex:Um,beginnormal_vertex:Nm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:km,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Hm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:Ym,color_vertex:qm,common:$m,cube_uv_reflection_fragment:Zm,defaultnormal_vertex:Km,displacementmap_pars_vertex:Jm,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:_0,envmap_vertex:a0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:v0,lights_toon_pars_fragment:x0,lights_phong_fragment:y0,lights_phong_pars_fragment:M0,lights_physical_fragment:S0,lights_physical_pars_fragment:w0,lights_fragment_begin:T0,lights_fragment_maps:E0,lights_fragment_end:b0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:P0,map_fragment:L0,map_pars_fragment:I0,map_particle_fragment:D0,map_particle_pars_fragment:F0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:N0,morphinstance_vertex:O0,morphcolor_vertex:B0,morphnormal_vertex:k0,morphtarget_pars_vertex:z0,morphtarget_vertex:V0,normal_fragment_begin:G0,normal_fragment_maps:H0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:Y0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:J0,opaque_fragment:j0,packing:Q0,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:dg,skinnormal_vertex:fg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:xg,uv_pars_fragment:yg,uv_pars_vertex:Mg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ut={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Gn={basic:{uniforms:Ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ye([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ye([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ye([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ye([ut.points,ut.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ye([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ye([ut.common,ut.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ye([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ye([ut.sprite,ut.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ye([ut.common,ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ye([ut.lights,ut.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Gn.physical={uniforms:Ye([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const wo={r:0,b:0,g:0},Xi=new Un,Tg=new ce;function Eg(r,t,e,n,i,s,o){const a=new Xt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function _(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function g(y){let v=!1;const b=_(y);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,v){const b=_(v);b&&(b.isCubeTexture||b.mapping===Ur)?(h===void 0&&(h=new X(new zt(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Ls(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Xi.copy(v.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(Xi)),h.material.toneMapped=Qt.getTransfer(b.colorSpace)!==re,(u!==b||d!==b.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new X(new zn(2,2),new yi({name:"BackgroundMaterial",uniforms:Ls(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(b.colorSpace)!==re,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(wo,Th(r)),n.buffers.color.setClear(wo.r,wo.g,wo.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:m,dispose:x}}function bg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(S,L,k,O,z){let F=!1;const D=u(O,k,L);s!==D&&(s=D,c(s.object)),F=f(S,O,k,z),F&&_(S,O,k,z),z!==null&&t.update(z,r.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(S,L,k,O),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,L,k){const O=k.wireframe===!0;let z=n[S.id];z===void 0&&(z={},n[S.id]=z);let F=z[L.id];F===void 0&&(F={},z[L.id]=F);let D=F[O];return D===void 0&&(D=d(l()),F[O]=D),D}function d(S){const L=[],k=[],O=[];for(let z=0;z<e;z++)L[z]=0,k[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:O,object:S,attributes:{},index:null}}function f(S,L,k,O){const z=s.attributes,F=L.attributes;let D=0;const W=k.getAttributes();for(const G in W)if(W[G].location>=0){const ht=z[G];let vt=F[G];if(vt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),ht===void 0||ht.attribute!==vt||vt&&ht.data!==vt.data)return!0;D++}return s.attributesNum!==D||s.index!==O}function _(S,L,k,O){const z={},F=L.attributes;let D=0;const W=k.getAttributes();for(const G in W)if(W[G].location>=0){let ht=F[G];ht===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor));const vt={};vt.attribute=ht,ht&&ht.data&&(vt.data=ht.data),z[G]=vt,D++}s.attributes=z,s.attributesNum=D,s.index=O}function g(){const S=s.newAttributes;for(let L=0,k=S.length;L<k;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const k=s.newAttributes,O=s.enabledAttributes,z=s.attributeDivisors;k[S]=1,O[S]===0&&(r.enableVertexAttribArray(S),O[S]=1),z[S]!==L&&(r.vertexAttribDivisor(S,L),z[S]=L)}function x(){const S=s.newAttributes,L=s.enabledAttributes;for(let k=0,O=L.length;k<O;k++)L[k]!==S[k]&&(r.disableVertexAttribArray(k),L[k]=0)}function y(S,L,k,O,z,F,D){D===!0?r.vertexAttribIPointer(S,L,k,z,F):r.vertexAttribPointer(S,L,k,O,z,F)}function v(S,L,k,O){g();const z=O.attributes,F=k.getAttributes(),D=L.defaultAttributeValues;for(const W in F){const G=F[W];if(G.location>=0){let st=z[W];if(st===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){const ht=st.normalized,vt=st.itemSize,Lt=t.get(st);if(Lt===void 0)continue;const Kt=Lt.buffer,$=Lt.type,rt=Lt.bytesPerElement,Et=$===r.INT||$===r.UNSIGNED_INT||st.gpuType===ha;if(st.isInterleavedBufferAttribute){const ct=st.data,Ct=ct.stride,Ut=st.offset;if(ct.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)p(G.location+Ft,ct.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft);r.bindBuffer(r.ARRAY_BUFFER,Kt);for(let Ft=0;Ft<G.locationSize;Ft++)y(G.location+Ft,vt/G.locationSize,$,ht,Ct*rt,(Ut+vt/G.locationSize*Ft)*rt,Et)}else{if(st.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct,st.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct);r.bindBuffer(r.ARRAY_BUFFER,Kt);for(let ct=0;ct<G.locationSize;ct++)y(G.location+ct,vt/G.locationSize,$,ht,vt*rt,vt/G.locationSize*ct*rt,Et)}}else if(D!==void 0){const ht=D[W];if(ht!==void 0)switch(ht.length){case 2:r.vertexAttrib2fv(G.location,ht);break;case 3:r.vertexAttrib3fv(G.location,ht);break;case 4:r.vertexAttrib4fv(G.location,ht);break;default:r.vertexAttrib1fv(G.location,ht)}}}}x()}function b(){C();for(const S in n){const L=n[S];for(const k in L){const O=L[k];for(const z in O)h(O[z].object),delete O[z];delete L[k]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const k in L){const O=L[k];for(const z in O)h(O[z].object),delete O[z];delete L[k]}delete n[S.id]}function A(S){for(const L in n){const k=n[L];if(k[S.id]===void 0)continue;const O=k[S.id];for(const z in O)h(O[z].object),delete O[z];delete k[S.id]}}function C(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function Ag(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let _=0;_<u;_++)f+=h[_];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*d[g];e.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Rn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Kn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Jn&&!C)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:T}}function Rg(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Si,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||_===null||_.length===0||s&&!m)s?h(null):c();else{const x=s?0:n,y=x*4;let v=p.clippingState||null;l.value=v,v=h(_,d,y,f);for(let b=0;b!==y;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,_){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==g;++y,v+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Pg(r){let t=new WeakMap;function e(o,a){return a===oa?o.mapping=ls:a===aa&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===oa||a===aa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Lp(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Us=4,nu=[.125,.215,.35,.446,.526,.582],Yi=20,Il=new Pl,iu=new Xt;let Dl=null,Fl=0,Ul=0,Nl=!1;const qi=(1+Math.sqrt(5))/2,Ns=1/qi,su=[new I(-qi,Ns,0),new I(qi,Ns,0),new I(-Ns,0,qi),new I(Ns,0,qi),new I(0,qi,-Ns),new I(0,qi,Ns),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Ol{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Dl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dl,Fl,Ul),this._renderer.xr.enabled=Nl,t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Qs,format:Rn,colorSpace:fs,depthBuffer:!1},i=ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lg(s)),this._blurMaterial=Ig(s,t,e)}return i}_compileMaterial(t){const e=new X(this._lodPlanes[0],t);this._renderer.compile(e,Il)}_sceneToCubeUV(t,e,n,i){const a=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(iu),h.toneMapping=fi,h.autoClear=!1;const f=new De({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),_=new X(new zt,f);let g=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(iu),g=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;To(i,x*y,p>2?y:0,y,y),h.setRenderTarget(i),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ls||t.mapping===cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new X(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;To(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Il)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=su[(i-s-1)%su.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new X(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),g=s/_,m=isFinite(s)?1+Math.floor(h*g):Yi;m>Yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const p=[];let x=0;for(let A=0;A<Yi;++A){const C=A/g,M=Math.exp(-C*C/2);p.push(M),A===0?x+=M:A<m&&(x+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-n;const v=this._sizeLods[i],b=3*v*(i>y-Us?i-y+Us:0),T=4*(this._cubeSize-v);To(e,b,T,3*v,2*v),l.setRenderTarget(e),l.render(u,Il)}}function Lg(r){const t=[],e=[],n=[];let i=r;const s=r-Us+1+nu.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Us?l=nu[o-r+Us-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,g=3,m=2,p=1,x=new Float32Array(g*_*f),y=new Float32Array(m*_*f),v=new Float32Array(p*_*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,C=T>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(M,g*_*T),y.set(d,m*_*T);const S=[T,T,T,T,T,T];v.set(S,p*_*T)}const b=new ke;b.setAttribute("position",new Nn(x,g)),b.setAttribute("uv",new Nn(y,m)),b.setAttribute("faceIndex",new Nn(v,p)),t.push(b),i>Us&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ru(r,t,e){const n=new ki(r,t,e);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function To(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Ig(r,t,e){const n=new Float32Array(Yi),i=new I(0,1,0);return new yi({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function ou(){return new yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function au(){return new yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Bl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===oa||l===aa,h=l===ls||l===cs;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ol(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ol(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Fg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ug(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,_=u.attributes.position;let g=0;if(f!==null){const x=f.array;g=f.version;for(let y=0,v=x.length;y<v;y+=3){const b=x[y+0],T=x[y+1],A=x[y+2];d.push(b,T,T,A,A,b)}}else if(_!==void 0){const x=_.array;g=_.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const b=y+0,T=y+1,A=y+2;d.push(b,T,T,A,A,b)}}else return;const m=new(ih(d)?yh:xh)(d,1);m.version=g;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ng(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,_){_!==0&&(r.drawElementsInstanced(n,f,s,d*o,_),e.update(f,n,_))}function h(d,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];e.update(m,n,1)}function u(d,f,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,_);let p=0;for(let x=0;x<_;x++)p+=f[x]*g[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Og(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Bg(r,t,e){const n=new WeakMap,i=new oe;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const T=new Float32Array(v*b*4*u),A=new lh(T,v,b,u);A.type=Jn,A.needsUpdate=!0;const C=y*4;for(let S=0;S<u;S++){const L=m[S],k=p[S],O=x[S],z=v*b*4*S;for(let F=0;F<L.count;F++){const D=F*C;f===!0&&(i.fromBufferAttribute(L,F),T[z+D+0]=i.x,T[z+D+1]=i.y,T[z+D+2]=i.z,T[z+D+3]=0),_===!0&&(i.fromBufferAttribute(k,F),T[z+D+4]=i.x,T[z+D+5]=i.y,T[z+D+6]=i.z,T[z+D+7]=0),g===!0&&(i.fromBufferAttribute(O,F),T[z+D+8]=i.x,T[z+D+9]=i.y,T[z+D+10]=i.z,T[z+D+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new et(v,b)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function kg(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const lu=new Xe,cu=new Fh(1,1),hu=new lh,uu=new mp,du=new Ch,fu=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),_u=new Float32Array(4);function Os(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=fu[i];if(s===void 0&&(s=new Float32Array(i),fu[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ce(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Re(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Eo(r,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function zg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Vg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2fv(this.addr,t),Re(e,t)}}function Gg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;r.uniform3fv(this.addr,t),Re(e,t)}}function Hg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4fv(this.addr,t),Re(e,t)}}function Wg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;_u.set(n),r.uniformMatrix2fv(this.addr,!1,_u),Re(e,n)}}function Xg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;gu.set(n),r.uniformMatrix3fv(this.addr,!1,gu),Re(e,n)}}function Yg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;mu.set(n),r.uniformMatrix4fv(this.addr,!1,mu),Re(e,n)}}function qg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function $g(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2iv(this.addr,t),Re(e,t)}}function Zg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;r.uniform3iv(this.addr,t),Re(e,t)}}function Kg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4iv(this.addr,t),Re(e,t)}}function Jg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function jg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2uiv(this.addr,t),Re(e,t)}}function Qg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;r.uniform3uiv(this.addr,t),Re(e,t)}}function t_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4uiv(this.addr,t),Re(e,t)}}function e_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(cu.compareFunction=Qc,s=cu):s=lu,e.setTexture2D(t||s,i)}function n_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||uu,i)}function i_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||du,i)}function s_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||hu,i)}function r_(r){switch(r){case 5126:return zg;case 35664:return Vg;case 35665:return Gg;case 35666:return Hg;case 35674:return Wg;case 35675:return Xg;case 35676:return Yg;case 5124:case 35670:return qg;case 35667:case 35671:return $g;case 35668:case 35672:return Zg;case 35669:case 35673:return Kg;case 5125:return Jg;case 36294:return jg;case 36295:return Qg;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function o_(r,t){r.uniform1fv(this.addr,t)}function a_(r,t){const e=Os(t,this.size,2);r.uniform2fv(this.addr,e)}function l_(r,t){const e=Os(t,this.size,3);r.uniform3fv(this.addr,e)}function c_(r,t){const e=Os(t,this.size,4);r.uniform4fv(this.addr,e)}function h_(r,t){const e=Os(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function u_(r,t){const e=Os(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function d_(r,t){const e=Os(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function f_(r,t){r.uniform1iv(this.addr,t)}function p_(r,t){r.uniform2iv(this.addr,t)}function m_(r,t){r.uniform3iv(this.addr,t)}function g_(r,t){r.uniform4iv(this.addr,t)}function __(r,t){r.uniform1uiv(this.addr,t)}function v_(r,t){r.uniform2uiv(this.addr,t)}function x_(r,t){r.uniform3uiv(this.addr,t)}function y_(r,t){r.uniform4uiv(this.addr,t)}function M_(r,t,e){const n=this.cache,i=t.length,s=Eo(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||lu,s[o])}function S_(r,t,e){const n=this.cache,i=t.length,s=Eo(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||uu,s[o])}function w_(r,t,e){const n=this.cache,i=t.length,s=Eo(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||du,s[o])}function T_(r,t,e){const n=this.cache,i=t.length,s=Eo(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||hu,s[o])}function E_(r){switch(r){case 5126:return o_;case 35664:return a_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return v_;case 36295:return x_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}class b_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r_(e.type)}}class A_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E_(e.type)}}class C_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const kl=/(\w+)(\])?(\[|\.)?/g;function vu(r,t){r.seq.push(t),r.map[t.id]=t}function R_(r,t,e){const n=r.name,i=n.length;for(kl.lastIndex=0;;){const s=kl.exec(n),o=kl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){vu(e,c===void 0?new b_(a,r,t):new A_(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new C_(a),vu(e,u)),e=u}}}class bo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);R_(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function xu(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const P_=37297;let L_=0;function I_(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const yu=new kt;function D_(r){Qt._getMatrix(yu,Qt.workingColorSpace,r);const t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(r)){case Gr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Mu(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+I_(r.getShaderSource(t),o)}else return i}function F_(r,t){const e=D_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U_(r,t){let e;switch(t){case bf:e="Linear";break;case Af:e="Reinhard";break;case Cf:e="Cineon";break;case kc:e="ACESFilmic";break;case Pf:e="AgX";break;case Lf:e="Neutral";break;case Rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ao=new I;function N_(){Qt.getLuminanceCoefficients(Ao);const r=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function B_(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k_(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function _r(r){return r!==""}function Su(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(r){return r.replace(z_,G_)}const V_=new Map;function G_(r,t){let e=Ht[t];if(e===void 0){const n=V_.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zl(e)}const H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(r){return r.replace(H_,W_)}function W_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Eu(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function X_(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Dc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Fc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Y_(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case Ur:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q_(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function $_(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Bc:t="ENVMAP_BLENDING_MULTIPLY";break;case Tf:t="ENVMAP_BLENDING_MIX";break;case Ef:t="ENVMAP_BLENDING_ADD";break}return t}function Z_(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function K_(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=X_(e),c=Y_(e),h=q_(e),u=$_(e),d=Z_(e),f=O_(e),_=B_(s),g=i.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(_r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(m=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==fi?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),N_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),o=zl(o),o=Su(o,e),o=wu(o,e),a=zl(a),a=Su(a,e),a=wu(a,e),o=Tu(o),a=Tu(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+o,v=x+p+a,b=xu(i,i.VERTEX_SHADER,y),T=xu(i,i.FRAGMENT_SHADER,v);i.attachShader(g,b),i.attachShader(g,T),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function A(L){if(r.debug.checkShaderErrors){const k=i.getProgramInfoLog(g).trim(),O=i.getShaderInfoLog(b).trim(),z=i.getShaderInfoLog(T).trim();let F=!0,D=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,b,T);else{const W=Mu(i,b,"vertex"),G=Mu(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+W+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||z==="")&&(D=!1);D&&(L.diagnostics={runnable:F,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(b),i.deleteShader(T),C=new bo(i,g),M=k_(i,g)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,P_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}let J_=0;class j_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Q_(t),e.set(t,n)),n}}class Q_{constructor(t){this.id=J_++,this.code=t,this.usedTimes=0}}function tv(r,t,e,n,i,s,o){const a=new ja,l=new j_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,L,k,O){const z=k.fog,F=O.geometry,D=M.isMeshStandardMaterial?k.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||D),G=W&&W.mapping===Ur?W.image.height:null,st=_[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ht=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,vt=ht!==void 0?ht.length:0;let Lt=0;F.morphAttributes.position!==void 0&&(Lt=1),F.morphAttributes.normal!==void 0&&(Lt=2),F.morphAttributes.color!==void 0&&(Lt=3);let Kt,$,rt,Et;if(st){const se=Gn[st];Kt=se.vertexShader,$=se.fragmentShader}else Kt=M.vertexShader,$=M.fragmentShader,l.update(M),rt=l.getVertexShaderID(M),Et=l.getFragmentShaderID(M);const ct=r.getRenderTarget(),Ct=r.state.buffers.depth.getReversed(),Ut=O.isInstancedMesh===!0,Ft=O.isBatchedMesh===!0,Jt=!!M.map,Q=!!M.matcap,at=!!W,P=!!M.aoMap,At=!!M.lightMap,nt=!!M.bumpMap,yt=!!M.normalMap,lt=!!M.displacementMap,Dt=!!M.emissiveMap,mt=!!M.metalnessMap,R=!!M.roughnessMap,w=M.anisotropy>0,V=M.clearcoat>0,K=M.dispersion>0,tt=M.iridescence>0,J=M.sheen>0,bt=M.transmission>0,dt=w&&!!M.anisotropyMap,xt=V&&!!M.clearcoatMap,Yt=V&&!!M.clearcoatNormalMap,ot=V&&!!M.clearcoatRoughnessMap,St=tt&&!!M.iridescenceMap,It=tt&&!!M.iridescenceThicknessMap,Nt=J&&!!M.sheenColorMap,wt=J&&!!M.sheenRoughnessMap,$t=!!M.specularMap,Wt=!!M.specularColorMap,he=!!M.specularIntensityMap,U=bt&&!!M.transmissionMap,ft=bt&&!!M.thicknessMap,q=!!M.gradientMap,j=!!M.alphaMap,_t=M.alphaTest>0,gt=!!M.alphaHash,Vt=!!M.extensions;let xe=fi;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(xe=r.toneMapping);const Ge={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:Kt,fragmentShader:$,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&O._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&O.instanceColor!==null,instancingMorph:Ut&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:fs,alphaToCoverage:!!M.alphaToCoverage,map:Jt,matcap:Q,envMap:at,envMapMode:at&&W.mapping,envMapCubeUVHeight:G,aoMap:P,lightMap:At,bumpMap:nt,normalMap:yt,displacementMap:d&&lt,emissiveMap:Dt,normalMapObjectSpace:yt&&M.normalMapType===Uf,normalMapTangentSpace:yt&&M.normalMapType===Jc,metalnessMap:mt,roughnessMap:R,anisotropy:w,anisotropyMap:dt,clearcoat:V,clearcoatMap:xt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:ot,dispersion:K,iridescence:tt,iridescenceMap:St,iridescenceThicknessMap:It,sheen:J,sheenColorMap:Nt,sheenRoughnessMap:wt,specularMap:$t,specularColorMap:Wt,specularIntensityMap:he,transmission:bt,transmissionMap:U,thicknessMap:ft,gradientMap:q,opaque:M.transparent===!1&&M.blending===os&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:_t,alphaHash:gt,combine:M.combine,mapUv:Jt&&g(M.map.channel),aoMapUv:P&&g(M.aoMap.channel),lightMapUv:At&&g(M.lightMap.channel),bumpMapUv:nt&&g(M.bumpMap.channel),normalMapUv:yt&&g(M.normalMap.channel),displacementMapUv:lt&&g(M.displacementMap.channel),emissiveMapUv:Dt&&g(M.emissiveMap.channel),metalnessMapUv:mt&&g(M.metalnessMap.channel),roughnessMapUv:R&&g(M.roughnessMap.channel),anisotropyMapUv:dt&&g(M.anisotropyMap.channel),clearcoatMapUv:xt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:It&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:wt&&g(M.sheenRoughnessMap.channel),specularMapUv:$t&&g(M.specularMap.channel),specularColorMapUv:Wt&&g(M.specularColorMap.channel),specularIntensityMapUv:he&&g(M.specularIntensityMap.channel),transmissionMapUv:U&&g(M.transmissionMap.channel),thicknessMapUv:ft&&g(M.thicknessMap.channel),alphaMapUv:j&&g(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(yt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Jt||j),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:xe,decodeVideoTexture:Jt&&M.map.isVideoTexture===!0&&Qt.getTransfer(M.map.colorSpace)===re,decodeVideoTextureEmissive:Dt&&M.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(M.emissiveMap.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_n,flipSided:M.side===He,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Vt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&M.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(x(S,M),y(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function x(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const S=_[M.type];let L;if(S){const k=Gn[S];L=Ap.clone(k.uniforms)}else L=M.uniforms;return L}function b(M,S){let L;for(let k=0,O=h.length;k<O;k++){const z=h[k];if(z.cacheKey===S){L=z,++L.usedTimes;break}}return L===void 0&&(L=new K_(r,S,M,s),h.push(L)),L}function T(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function ev(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function nv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function bu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Au(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,_,g,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,_,g,m){const p=o(u,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,_,g,m){const p=o(u,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||nv),n.length>1&&n.sort(d||bu),i.length>1&&i.sort(d||bu)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function iv(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Au,r.set(n,[o])):i>=s.length?(o=new Au,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function sv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Xt};break;case"SpotLight":e={position:new I,direction:new I,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function rv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let ov=0;function av(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function lv(r){const t=new sv,e=rv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,s=new ce,o=new ce;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,x=0,y=0,v=0,b=0,T=0,A=0;c.sort(av);for(let M=0,S=c.length;M<S;M++){const L=c[M],k=L.color,O=L.intensity,z=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*O,u+=k.g*O,d+=k.b*O;else if(L.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(L.sh.coefficients[D],O);A++}else if(L.isDirectionalLight){const D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=D,f++}else if(L.isSpotLight){const D=t.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(k).multiplyScalar(O),D.distance=z,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,n.spot[g]=D;const W=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,W.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[g]=W.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=F,v++}g++}else if(L.isRectAreaLight){const D=t.get(L);D.color.copy(k).multiplyScalar(O),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=D,m++}else if(L.isPointLight){const D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){const W=L.shadow,G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=L.shadow.matrix,y++}n.point[_]=D,_++}else if(L.isHemisphereLight){const D=t.get(L);D.skyColor.copy(L.color).multiplyScalar(O),D.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[p]=D,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==b||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=f,C.pointLength=_,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=b,C.numLightProbes=A,n.version=ov++)}function l(c,h){let u=0,d=0,f=0,_=0,g=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Cu(r){const t=new lv(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function cv(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Cu(r),t.set(i,[a])):s>=o.length?(a=new Cu(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dv(r,t,e){let n=new dl;const i=new et,s=new et,o=new oe,a=new mm({depthPacking:Ff}),l=new gm,c={},h=e.maxTextureSize,u={[ui]:He,[He]:ui,[_n]:_n},d=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new ke;_.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new X(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let p=this.type;this.render=function(T,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=r.getRenderTarget(),S=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),k=r.state;k.setBlending(di),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=p!==Zn&&this.type===Zn,z=p===Zn&&this.type!==Zn;for(let F=0,D=T.length;F<D;F++){const W=T[F],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const st=G.getFrameExtents();if(i.multiply(st),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/st.x),i.x=s.x*st.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/st.y),i.y=s.y*st.y,G.mapSize.y=s.y)),G.map===null||O===!0||z===!0){const vt=this.type!==Zn?{minFilter:Cn,magFilter:Cn}:{};G.map!==null&&G.map.dispose(),G.map=new ki(i.x,i.y,vt),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const ht=G.getViewportCount();for(let vt=0;vt<ht;vt++){const Lt=G.getViewport(vt);o.set(s.x*Lt.x,s.y*Lt.y,s.x*Lt.z,s.y*Lt.w),k.viewport(o),G.updateMatrices(W,vt),n=G.getFrustum(),v(A,C,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===Zn&&x(G,C),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,S,L)};function x(T,A){const C=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ki(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,C,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,C,f,g,null)}function y(T,A,C,M){let S=null;const L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=C.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=S.uuid,O=A.uuid;let z=c[k];z===void 0&&(z={},c[k]=z);let F=z[O];F===void 0&&(F=S.clone(),z[O]=F,A.addEventListener("dispose",b)),S=F}if(S.visible=A.visible,S.wireframe=A.wireframe,M===Zn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=r.properties.get(S);k.light=C}return S}function v(T,A,C,M,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const O=t.update(T),z=T.material;if(Array.isArray(z)){const F=O.groups;for(let D=0,W=F.length;D<W;D++){const G=F[D],st=z[G.materialIndex];if(st&&st.visible){const ht=y(T,st,M,S);T.onBeforeShadow(r,T,A,C,O,ht,G),r.renderBufferDirect(C,null,O,ht,T,G),T.onAfterShadow(r,T,A,C,O,ht,G)}}}else if(z.visible){const F=y(T,z,M,S);T.onBeforeShadow(r,T,A,C,O,F,null),r.renderBufferDirect(C,null,O,F,T,null),T.onAfterShadow(r,T,A,C,O,F,null)}}const k=T.children;for(let O=0,z=k.length;O<z;O++)v(k[O],A,C,M,S)}function b(T){T.target.removeEventListener("dispose",b);for(const C in c){const M=c[C],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const fv={[Qo]:ta,[ea]:sa,[na]:ra,[as]:ia,[ta]:Qo,[sa]:ea,[ra]:na,[ia]:as};function pv(r,t){function e(){let U=!1;const ft=new oe;let q=null;const j=new oe(0,0,0,0);return{setMask:function(_t){q!==_t&&!U&&(r.colorMask(_t,_t,_t,_t),q=_t)},setLocked:function(_t){U=_t},setClear:function(_t,gt,Vt,xe,Ge){Ge===!0&&(_t*=xe,gt*=xe,Vt*=xe),ft.set(_t,gt,Vt,xe),j.equals(ft)===!1&&(r.clearColor(_t,gt,Vt,xe),j.copy(ft))},reset:function(){U=!1,q=null,j.set(-1,0,0,0)}}}function n(){let U=!1,ft=!1,q=null,j=null,_t=null;return{setReversed:function(gt){if(ft!==gt){const Vt=t.get("EXT_clip_control");ft?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const xe=_t;_t=null,this.setClear(xe)}ft=gt},getReversed:function(){return ft},setTest:function(gt){gt?ct(r.DEPTH_TEST):Ct(r.DEPTH_TEST)},setMask:function(gt){q!==gt&&!U&&(r.depthMask(gt),q=gt)},setFunc:function(gt){if(ft&&(gt=fv[gt]),j!==gt){switch(gt){case Qo:r.depthFunc(r.NEVER);break;case ta:r.depthFunc(r.ALWAYS);break;case ea:r.depthFunc(r.LESS);break;case as:r.depthFunc(r.LEQUAL);break;case na:r.depthFunc(r.EQUAL);break;case ia:r.depthFunc(r.GEQUAL);break;case sa:r.depthFunc(r.GREATER);break;case ra:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}j=gt}},setLocked:function(gt){U=gt},setClear:function(gt){_t!==gt&&(ft&&(gt=1-gt),r.clearDepth(gt),_t=gt)},reset:function(){U=!1,q=null,j=null,_t=null,ft=!1}}}function i(){let U=!1,ft=null,q=null,j=null,_t=null,gt=null,Vt=null,xe=null,Ge=null;return{setTest:function(se){U||(se?ct(r.STENCIL_TEST):Ct(r.STENCIL_TEST))},setMask:function(se){ft!==se&&!U&&(r.stencilMask(se),ft=se)},setFunc:function(se,Dn,hi){(q!==se||j!==Dn||_t!==hi)&&(r.stencilFunc(se,Dn,hi),q=se,j=Dn,_t=hi)},setOp:function(se,Dn,hi){(gt!==se||Vt!==Dn||xe!==hi)&&(r.stencilOp(se,Dn,hi),gt=se,Vt=Dn,xe=hi)},setLocked:function(se){U=se},setClear:function(se){Ge!==se&&(r.clearStencil(se),Ge=se)},reset:function(){U=!1,ft=null,q=null,j=null,_t=null,gt=null,Vt=null,xe=null,Ge=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,x=null,y=null,v=null,b=null,T=null,A=new Xt(0,0,0),C=0,M=!1,S=null,L=null,k=null,O=null,z=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,W=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=W>=2);let st=null,ht={};const vt=r.getParameter(r.SCISSOR_BOX),Lt=r.getParameter(r.VIEWPORT),Kt=new oe().fromArray(vt),$=new oe().fromArray(Lt);function rt(U,ft,q,j){const _t=new Uint8Array(4),gt=r.createTexture();r.bindTexture(U,gt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<q;Vt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ft,0,r.RGBA,1,1,j,0,r.RGBA,r.UNSIGNED_BYTE,_t):r.texImage2D(ft+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_t);return gt}const Et={};Et[r.TEXTURE_2D]=rt(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(r.DEPTH_TEST),o.setFunc(as),nt(!1),yt(Ic),ct(r.CULL_FACE),P(di);function ct(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Ct(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Ut(U,ft){return u[U]!==ft?(r.bindFramebuffer(U,ft),u[U]=ft,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ft),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ft(U,ft){let q=f,j=!1;if(U){q=d.get(ft),q===void 0&&(q=[],d.set(ft,q));const _t=U.textures;if(q.length!==_t.length||q[0]!==r.COLOR_ATTACHMENT0){for(let gt=0,Vt=_t.length;gt<Vt;gt++)q[gt]=r.COLOR_ATTACHMENT0+gt;q.length=_t.length,j=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,j=!0);j&&r.drawBuffers(q)}function Jt(U){return _!==U?(r.useProgram(U),_=U,!0):!1}const Q={[Fi]:r.FUNC_ADD,[af]:r.FUNC_SUBTRACT,[lf]:r.FUNC_REVERSE_SUBTRACT};Q[cf]=r.MIN,Q[hf]=r.MAX;const at={[uf]:r.ZERO,[df]:r.ONE,[ff]:r.SRC_COLOR,[Jo]:r.SRC_ALPHA,[xf]:r.SRC_ALPHA_SATURATE,[_f]:r.DST_COLOR,[mf]:r.DST_ALPHA,[pf]:r.ONE_MINUS_SRC_COLOR,[jo]:r.ONE_MINUS_SRC_ALPHA,[vf]:r.ONE_MINUS_DST_COLOR,[gf]:r.ONE_MINUS_DST_ALPHA,[yf]:r.CONSTANT_COLOR,[Mf]:r.ONE_MINUS_CONSTANT_COLOR,[Sf]:r.CONSTANT_ALPHA,[wf]:r.ONE_MINUS_CONSTANT_ALPHA};function P(U,ft,q,j,_t,gt,Vt,xe,Ge,se){if(U===di){g===!0&&(Ct(r.BLEND),g=!1);return}if(g===!1&&(ct(r.BLEND),g=!0),U!==of){if(U!==m||se!==M){if((p!==Fi||v!==Fi)&&(r.blendEquation(r.FUNC_ADD),p=Fi,v=Fi),se)switch(U){case os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Uc:r.blendFunc(r.ONE,r.ONE);break;case Nc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Oc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Uc:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Nc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Oc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,b=null,T=null,A.set(0,0,0),C=0,m=U,M=se}return}_t=_t||ft,gt=gt||q,Vt=Vt||j,(ft!==p||_t!==v)&&(r.blendEquationSeparate(Q[ft],Q[_t]),p=ft,v=_t),(q!==x||j!==y||gt!==b||Vt!==T)&&(r.blendFuncSeparate(at[q],at[j],at[gt],at[Vt]),x=q,y=j,b=gt,T=Vt),(xe.equals(A)===!1||Ge!==C)&&(r.blendColor(xe.r,xe.g,xe.b,Ge),A.copy(xe),C=Ge),m=U,M=!1}function At(U,ft){U.side===_n?Ct(r.CULL_FACE):ct(r.CULL_FACE);let q=U.side===He;ft&&(q=!q),nt(q),U.blending===os&&U.transparent===!1?P(di):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const j=U.stencilWrite;a.setTest(j),j&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Dt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):Ct(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(U){S!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),S=U)}function yt(U){U!==sf?(ct(r.CULL_FACE),U!==L&&(U===Ic?r.cullFace(r.BACK):U===rf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ct(r.CULL_FACE),L=U}function lt(U){U!==k&&(D&&r.lineWidth(U),k=U)}function Dt(U,ft,q){U?(ct(r.POLYGON_OFFSET_FILL),(O!==ft||z!==q)&&(r.polygonOffset(ft,q),O=ft,z=q)):Ct(r.POLYGON_OFFSET_FILL)}function mt(U){U?ct(r.SCISSOR_TEST):Ct(r.SCISSOR_TEST)}function R(U){U===void 0&&(U=r.TEXTURE0+F-1),st!==U&&(r.activeTexture(U),st=U)}function w(U,ft,q){q===void 0&&(st===null?q=r.TEXTURE0+F-1:q=st);let j=ht[q];j===void 0&&(j={type:void 0,texture:void 0},ht[q]=j),(j.type!==U||j.texture!==ft)&&(st!==q&&(r.activeTexture(q),st=q),r.bindTexture(U,ft||Et[U]),j.type=U,j.texture=ft)}function V(){const U=ht[st];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(U){Kt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Kt.copy(U))}function wt(U){$.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function $t(U,ft){let q=c.get(ft);q===void 0&&(q=new WeakMap,c.set(ft,q));let j=q.get(U);j===void 0&&(j=r.getUniformBlockIndex(ft,U.name),q.set(U,j))}function Wt(U,ft){const j=c.get(ft).get(U);l.get(ft)!==j&&(r.uniformBlockBinding(ft,j,U.__bindingPointIndex),l.set(ft,j))}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},st=null,ht={},u={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,x=null,y=null,v=null,b=null,T=null,A=new Xt(0,0,0),C=0,M=!1,S=null,L=null,k=null,O=null,z=null,Kt.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:Ct,bindFramebuffer:Ut,drawBuffers:Ft,useProgram:Jt,setBlending:P,setMaterial:At,setFlipSided:nt,setCullFace:yt,setLineWidth:lt,setPolygonOffset:Dt,setScissorTest:mt,activeTexture:R,bindTexture:w,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:St,texImage3D:It,updateUBOMapping:$t,uniformBlockBinding:Wt,texStorage2D:Yt,texStorage3D:ot,texSubImage2D:J,texSubImage3D:bt,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:Nt,viewport:wt,reset:he}}function mv(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,w){return f?new OffscreenCanvas(R,w):Wr("canvas")}function g(R,w,V){let K=1;const tt=mt(R);if((tt.width>V||tt.height>V)&&(K=V/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const J=Math.floor(K*tt.width),bt=Math.floor(K*tt.height);u===void 0&&(u=_(J,bt));const dt=w?_(J,bt):u;return dt.width=J,dt.height=bt,dt.getContext("2d").drawImage(R,0,0,J,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+J+"x"+bt+")."),dt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(R,w,V,K,tt=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=w;if(w===r.RED&&(V===r.FLOAT&&(J=r.R32F),V===r.HALF_FLOAT&&(J=r.R16F),V===r.UNSIGNED_BYTE&&(J=r.R8)),w===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.R8UI),V===r.UNSIGNED_SHORT&&(J=r.R16UI),V===r.UNSIGNED_INT&&(J=r.R32UI),V===r.BYTE&&(J=r.R8I),V===r.SHORT&&(J=r.R16I),V===r.INT&&(J=r.R32I)),w===r.RG&&(V===r.FLOAT&&(J=r.RG32F),V===r.HALF_FLOAT&&(J=r.RG16F),V===r.UNSIGNED_BYTE&&(J=r.RG8)),w===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RG8UI),V===r.UNSIGNED_SHORT&&(J=r.RG16UI),V===r.UNSIGNED_INT&&(J=r.RG32UI),V===r.BYTE&&(J=r.RG8I),V===r.SHORT&&(J=r.RG16I),V===r.INT&&(J=r.RG32I)),w===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGB8UI),V===r.UNSIGNED_SHORT&&(J=r.RGB16UI),V===r.UNSIGNED_INT&&(J=r.RGB32UI),V===r.BYTE&&(J=r.RGB8I),V===r.SHORT&&(J=r.RGB16I),V===r.INT&&(J=r.RGB32I)),w===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),V===r.UNSIGNED_INT&&(J=r.RGBA32UI),V===r.BYTE&&(J=r.RGBA8I),V===r.SHORT&&(J=r.RGBA16I),V===r.INT&&(J=r.RGBA32I)),w===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),w===r.RGBA){const bt=tt?Gr:Qt.getTransfer(K);V===r.FLOAT&&(J=r.RGBA32F),V===r.HALF_FLOAT&&(J=r.RGBA16F),V===r.UNSIGNED_BYTE&&(J=bt===re?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(R,w){let V;return R?w===null||w===Oi||w===hs?V=r.DEPTH24_STENCIL8:w===Jn?V=r.DEPTH32F_STENCIL8:w===js&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Oi||w===hs?V=r.DEPTH_COMPONENT24:w===Jn?V=r.DEPTH_COMPONENT32F:w===js&&(V=r.DEPTH_COMPONENT16),V}function b(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Cn&&R.minFilter!==vn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function T(R){const w=R.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&h.delete(w)}function A(R){const w=R.target;w.removeEventListener("dispose",A),S(w)}function C(R){const w=n.get(R);if(w.__webglInit===void 0)return;const V=R.source,K=d.get(V);if(K){const tt=K[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(R),Object.keys(K).length===0&&d.delete(V)}n.remove(R)}function M(R){const w=n.get(R);r.deleteTexture(w.__webglTexture);const V=R.source,K=d.get(V);delete K[w.__cacheKey],o.memory.textures--}function S(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let tt=0;tt<w.__webglFramebuffer[K].length;tt++)r.deleteFramebuffer(w.__webglFramebuffer[K][tt]);else r.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)r.deleteFramebuffer(w.__webglFramebuffer[K]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=R.textures;for(let K=0,tt=V.length;K<tt;K++){const J=n.get(V[K]);J.__webglTexture&&(r.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(R)}let L=0;function k(){L=0}function O(){const R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function z(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function F(R,w){const V=n.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,R,w);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+w)}function D(R,w){const V=n.get(R);if(R.version>0&&V.__version!==R.version){$(V,R,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+w)}function W(R,w){const V=n.get(R);if(R.version>0&&V.__version!==R.version){$(V,R,w);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+w)}function G(R,w){const V=n.get(R);if(R.version>0&&V.__version!==R.version){rt(V,R,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+w)}const st={[Js]:r.REPEAT,[Ui]:r.CLAMP_TO_EDGE,[la]:r.MIRRORED_REPEAT},ht={[Cn]:r.NEAREST,[If]:r.NEAREST_MIPMAP_NEAREST,[Nr]:r.NEAREST_MIPMAP_LINEAR,[vn]:r.LINEAR,[ca]:r.LINEAR_MIPMAP_NEAREST,[Ni]:r.LINEAR_MIPMAP_LINEAR},vt={[Nf]:r.NEVER,[Gf]:r.ALWAYS,[Of]:r.LESS,[Qc]:r.LEQUAL,[Bf]:r.EQUAL,[Vf]:r.GEQUAL,[kf]:r.GREATER,[zf]:r.NOTEQUAL};function Lt(R,w){if(w.type===Jn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===vn||w.magFilter===ca||w.magFilter===Nr||w.magFilter===Ni||w.minFilter===vn||w.minFilter===ca||w.minFilter===Nr||w.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,st[w.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,st[w.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,st[w.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,ht[w.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,ht[w.minFilter]),w.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Cn||w.minFilter!==Nr&&w.minFilter!==Ni||w.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Kt(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));const K=w.source;let tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));const J=z(w);if(J!==R.__cacheKey){tt[J]===void 0&&(tt[J]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[J].usedTimes++;const bt=tt[R.__cacheKey];bt!==void 0&&(tt[R.__cacheKey].usedTimes--,bt.usedTimes===0&&M(w)),R.__cacheKey=J,R.__webglTexture=tt[J].texture}return V}function $(R,w,V){let K=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=r.TEXTURE_3D);const tt=Kt(R,w),J=w.source;e.bindTexture(K,R.__webglTexture,r.TEXTURE0+V);const bt=n.get(J);if(J.version!==bt.__version||tt===!0){e.activeTexture(r.TEXTURE0+V);const dt=Qt.getPrimaries(Qt.workingColorSpace),xt=w.colorSpace===pi?null:Qt.getPrimaries(w.colorSpace),Yt=w.colorSpace===pi||dt===xt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ot=g(w.image,!1,i.maxTextureSize);ot=Dt(w,ot);const St=s.convert(w.format,w.colorSpace),It=s.convert(w.type);let Nt=y(w.internalFormat,St,It,w.colorSpace,w.isVideoTexture);Lt(K,w);let wt;const $t=w.mipmaps,Wt=w.isVideoTexture!==!0,he=bt.__version===void 0||tt===!0,U=J.dataReady,ft=b(w,ot);if(w.isDepthTexture)Nt=v(w.format===ds,w.type),he&&(Wt?e.texStorage2D(r.TEXTURE_2D,1,Nt,ot.width,ot.height):e.texImage2D(r.TEXTURE_2D,0,Nt,ot.width,ot.height,0,St,It,null));else if(w.isDataTexture)if($t.length>0){Wt&&he&&e.texStorage2D(r.TEXTURE_2D,ft,Nt,$t[0].width,$t[0].height);for(let q=0,j=$t.length;q<j;q++)wt=$t[q],Wt?U&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,wt.width,wt.height,St,It,wt.data):e.texImage2D(r.TEXTURE_2D,q,Nt,wt.width,wt.height,0,St,It,wt.data);w.generateMipmaps=!1}else Wt?(he&&e.texStorage2D(r.TEXTURE_2D,ft,Nt,ot.width,ot.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ot.width,ot.height,St,It,ot.data)):e.texImage2D(r.TEXTURE_2D,0,Nt,ot.width,ot.height,0,St,It,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Wt&&he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,Nt,$t[0].width,$t[0].height,ot.depth);for(let q=0,j=$t.length;q<j;q++)if(wt=$t[q],w.format!==Rn)if(St!==null)if(Wt){if(U)if(w.layerUpdates.size>0){const _t=tu(wt.width,wt.height,w.format,w.type);for(const gt of w.layerUpdates){const Vt=wt.data.subarray(gt*_t/wt.data.BYTES_PER_ELEMENT,(gt+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,gt,wt.width,wt.height,1,St,Vt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,ot.depth,St,wt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,Nt,wt.width,wt.height,ot.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,ot.depth,St,It,wt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,q,Nt,wt.width,wt.height,ot.depth,0,St,It,wt.data)}else{Wt&&he&&e.texStorage2D(r.TEXTURE_2D,ft,Nt,$t[0].width,$t[0].height);for(let q=0,j=$t.length;q<j;q++)wt=$t[q],w.format!==Rn?St!==null?Wt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,wt.width,wt.height,St,wt.data):e.compressedTexImage2D(r.TEXTURE_2D,q,Nt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?U&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,wt.width,wt.height,St,It,wt.data):e.texImage2D(r.TEXTURE_2D,q,Nt,wt.width,wt.height,0,St,It,wt.data)}else if(w.isDataArrayTexture)if(Wt){if(he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,Nt,ot.width,ot.height,ot.depth),U)if(w.layerUpdates.size>0){const q=tu(ot.width,ot.height,w.format,w.type);for(const j of w.layerUpdates){const _t=ot.data.subarray(j*q/ot.data.BYTES_PER_ELEMENT,(j+1)*q/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,ot.width,ot.height,1,St,It,_t)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,St,It,ot.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Nt,ot.width,ot.height,ot.depth,0,St,It,ot.data);else if(w.isData3DTexture)Wt?(he&&e.texStorage3D(r.TEXTURE_3D,ft,Nt,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,St,It,ot.data)):e.texImage3D(r.TEXTURE_3D,0,Nt,ot.width,ot.height,ot.depth,0,St,It,ot.data);else if(w.isFramebufferTexture){if(he)if(Wt)e.texStorage2D(r.TEXTURE_2D,ft,Nt,ot.width,ot.height);else{let q=ot.width,j=ot.height;for(let _t=0;_t<ft;_t++)e.texImage2D(r.TEXTURE_2D,_t,Nt,q,j,0,St,It,null),q>>=1,j>>=1}}else if($t.length>0){if(Wt&&he){const q=mt($t[0]);e.texStorage2D(r.TEXTURE_2D,ft,Nt,q.width,q.height)}for(let q=0,j=$t.length;q<j;q++)wt=$t[q],Wt?U&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,St,It,wt):e.texImage2D(r.TEXTURE_2D,q,Nt,St,It,wt);w.generateMipmaps=!1}else if(Wt){if(he){const q=mt(ot);e.texStorage2D(r.TEXTURE_2D,ft,Nt,q.width,q.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,St,It,ot)}else e.texImage2D(r.TEXTURE_2D,0,Nt,St,It,ot);m(w)&&p(K),bt.__version=J.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function rt(R,w,V){if(w.image.length!==6)return;const K=Kt(R,w),tt=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+V);const J=n.get(tt);if(tt.version!==J.__version||K===!0){e.activeTexture(r.TEXTURE0+V);const bt=Qt.getPrimaries(Qt.workingColorSpace),dt=w.colorSpace===pi?null:Qt.getPrimaries(w.colorSpace),xt=w.colorSpace===pi||bt===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Yt=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,St=[];for(let j=0;j<6;j++)!Yt&&!ot?St[j]=g(w.image[j],!0,i.maxCubemapSize):St[j]=ot?w.image[j].image:w.image[j],St[j]=Dt(w,St[j]);const It=St[0],Nt=s.convert(w.format,w.colorSpace),wt=s.convert(w.type),$t=y(w.internalFormat,Nt,wt,w.colorSpace),Wt=w.isVideoTexture!==!0,he=J.__version===void 0||K===!0,U=tt.dataReady;let ft=b(w,It);Lt(r.TEXTURE_CUBE_MAP,w);let q;if(Yt){Wt&&he&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ft,$t,It.width,It.height);for(let j=0;j<6;j++){q=St[j].mipmaps;for(let _t=0;_t<q.length;_t++){const gt=q[_t];w.format!==Rn?Nt!==null?Wt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,gt.width,gt.height,Nt,gt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,$t,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,gt.width,gt.height,Nt,wt,gt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,$t,gt.width,gt.height,0,Nt,wt,gt.data)}}}else{if(q=w.mipmaps,Wt&&he){q.length>0&&ft++;const j=mt(St[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ft,$t,j.width,j.height)}for(let j=0;j<6;j++)if(ot){Wt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,St[j].width,St[j].height,Nt,wt,St[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,$t,St[j].width,St[j].height,0,Nt,wt,St[j].data);for(let _t=0;_t<q.length;_t++){const Vt=q[_t].image[j].image;Wt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,Vt.width,Vt.height,Nt,wt,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,$t,Vt.width,Vt.height,0,Nt,wt,Vt.data)}}else{Wt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Nt,wt,St[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,$t,Nt,wt,St[j]);for(let _t=0;_t<q.length;_t++){const gt=q[_t];Wt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,Nt,wt,gt.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,$t,Nt,wt,gt.image[j])}}}m(w)&&p(r.TEXTURE_CUBE_MAP),J.__version=tt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Et(R,w,V,K,tt,J){const bt=s.convert(V.format,V.colorSpace),dt=s.convert(V.type),xt=y(V.internalFormat,bt,dt,V.colorSpace),Yt=n.get(w),ot=n.get(V);if(ot.__renderTarget=w,!Yt.__hasExternalTextures){const St=Math.max(1,w.width>>J),It=Math.max(1,w.height>>J);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,J,xt,St,It,w.depth,0,bt,dt,null):e.texImage2D(tt,J,xt,St,It,0,bt,dt,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),yt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,tt,ot.__webglTexture,0,nt(w)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,tt,ot.__webglTexture,J),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(R,w,V){if(r.bindRenderbuffer(r.RENDERBUFFER,R),w.depthBuffer){const K=w.depthTexture,tt=K&&K.isDepthTexture?K.type:null,J=v(w.stencilBuffer,tt),bt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=nt(w);yt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,dt,J,w.width,w.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,dt,J,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,J,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,R)}else{const K=w.textures;for(let tt=0;tt<K.length;tt++){const J=K[tt],bt=s.convert(J.format,J.colorSpace),dt=s.convert(J.type),xt=y(J.internalFormat,bt,dt,J.colorSpace),Yt=nt(w);V&&yt(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,xt,w.width,w.height):yt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,xt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,xt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ct(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),F(w.depthTexture,0);const tt=K.__webglTexture,J=nt(w);if(w.depthTexture.format===us)yt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(w.depthTexture.format===ds)yt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ut(R){const w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=K}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ct(w.__webglFramebuffer,R)}else if(V){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=r.createRenderbuffer(),ct(w.__webglDepthbuffer[K],R,!1);else{const tt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,J)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ct(w.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ft(R,w,V){const K=n.get(R);w!==void 0&&Et(K.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Ut(R)}function Jt(R){const w=R.texture,V=n.get(R),K=n.get(w);R.addEventListener("dispose",A);const tt=R.textures,J=R.isWebGLCubeRenderTarget===!0,bt=tt.length>1;if(bt||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=w.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let xt=0;xt<w.mipmaps.length;xt++)V.__webglFramebuffer[dt][xt]=r.createFramebuffer()}else V.__webglFramebuffer[dt]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)V.__webglFramebuffer[dt]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(bt)for(let dt=0,xt=tt.length;dt<xt;dt++){const Yt=n.get(tt[dt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&yt(R)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){const xt=tt[dt];V.__webglColorRenderbuffer[dt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);const Yt=s.convert(xt.format,xt.colorSpace),ot=s.convert(xt.type),St=y(xt.internalFormat,Yt,ot,xt.colorSpace,R.isXRRenderTarget===!0),It=nt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,It,St,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Lt(r.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)Et(V.__webglFramebuffer[dt][xt],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else Et(V.__webglFramebuffer[dt],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(w)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let dt=0,xt=tt.length;dt<xt;dt++){const Yt=tt[dt],ot=n.get(Yt);e.bindTexture(r.TEXTURE_2D,ot.__webglTexture),Lt(r.TEXTURE_2D,Yt),Et(V.__webglFramebuffer,R,Yt,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,0),m(Yt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let dt=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,K.__webglTexture),Lt(dt,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)Et(V.__webglFramebuffer[xt],R,w,r.COLOR_ATTACHMENT0,dt,xt);else Et(V.__webglFramebuffer,R,w,r.COLOR_ATTACHMENT0,dt,0);m(w)&&p(dt),e.unbindTexture()}R.depthBuffer&&Ut(R)}function Q(R){const w=R.textures;for(let V=0,K=w.length;V<K;V++){const tt=w[V];if(m(tt)){const J=x(R),bt=n.get(tt).__webglTexture;e.bindTexture(J,bt),p(J),e.unbindTexture()}}}const at=[],P=[];function At(R){if(R.samples>0){if(yt(R)===!1){const w=R.textures,V=R.width,K=R.height;let tt=r.COLOR_BUFFER_BIT;const J=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,bt=n.get(R),dt=w.length>1;if(dt)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),dt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);const Yt=n.get(w[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,V,K,0,0,V,K,tt,r.NEAREST),l===!0&&(at.length=0,P.length=0,at.push(r.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(at.push(J),P.push(J),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,P)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);const Yt=n.get(w[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function nt(R){return Math.min(i.maxSamples,R.samples)}function yt(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(R){const w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Dt(R,w){const V=R.colorSpace,K=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==fs&&V!==pi&&(Qt.getTransfer(V)===re?(K!==Rn||tt!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function mt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=F,this.setTexture2DArray=D,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=yt}function gv(r,t){function e(n,i=pi){let s;const o=Qt.getTransfer(i);if(n===Kn)return r.UNSIGNED_BYTE;if(n===ua)return r.UNSIGNED_SHORT_4_4_4_4;if(n===da)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return r.BYTE;if(n===Gc)return r.SHORT;if(n===js)return r.UNSIGNED_SHORT;if(n===ha)return r.INT;if(n===Oi)return r.UNSIGNED_INT;if(n===Jn)return r.FLOAT;if(n===Qs)return r.HALF_FLOAT;if(n===Wc)return r.ALPHA;if(n===Xc)return r.RGB;if(n===Rn)return r.RGBA;if(n===Yc)return r.LUMINANCE;if(n===qc)return r.LUMINANCE_ALPHA;if(n===us)return r.DEPTH_COMPONENT;if(n===ds)return r.DEPTH_STENCIL;if(n===$c)return r.RED;if(n===fa)return r.RED_INTEGER;if(n===Zc)return r.RG;if(n===pa)return r.RG_INTEGER;if(n===ma)return r.RGBA_INTEGER;if(n===Or||n===Br||n===kr||n===zr)if(o===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Or)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Or)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===_a||n===va||n===xa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ga)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===va)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ya||n===Ma||n===Sa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ya||n===Ma)return o===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wa||n===Ta||n===Ea||n===ba||n===Aa||n===Ca||n===Ra||n===Pa||n===La||n===Ia||n===Da||n===Fa||n===Ua||n===Na)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===La)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vr||n===Oa||n===Ba)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Vr)return o===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===ka||n===za||n===Va)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Vr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ka)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const _v={type:"move"};class Vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_v)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`;class yv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Xe,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new yi({vertexShader:vv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new X(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mv extends ms{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null;const g=new yv,m=e.getContextAttributes();let p=null,x=null;const y=[],v=[],b=new et;let T=null;const A=new ln;A.viewport=new oe;const C=new ln;C.viewport=new oe;const M=[A,C],S=new Mm;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=y[$];return rt===void 0&&(rt=new Vl,y[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=y[$];return rt===void 0&&(rt=new Vl,y[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=y[$];return rt===void 0&&(rt=new Vl,y[$]=rt),rt.getHandSpace()};function O($){const rt=v.indexOf($.inputSource);if(rt===-1)return;const Et=y[rt];Et!==void 0&&(Et.update($.inputSource,$.frame,c||o),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",F);for(let $=0;$<y.length;$++){const rt=v[$];rt!==null&&(v[$]=null,y[$].disconnect(rt))}L=null,k=null,g.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,x=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(b),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Et=null,ct=null,Ct=null;m.depth&&(Ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=m.stencil?ds:us,ct=m.stencil?hs:Oi);const Ut={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Ut),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new ki(d.textureWidth,d.textureHeight,{format:Rn,type:Kn,depthTexture:new Fh(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ki(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F($){for(let rt=0;rt<$.removed.length;rt++){const Et=$.removed[rt],ct=v.indexOf(Et);ct>=0&&(v[ct]=null,y[ct].disconnect(Et))}for(let rt=0;rt<$.added.length;rt++){const Et=$.added[rt];let ct=v.indexOf(Et);if(ct===-1){for(let Ut=0;Ut<y.length;Ut++)if(Ut>=v.length){v.push(Et),ct=Ut;break}else if(v[Ut]===null){v[Ut]=Et,ct=Ut;break}if(ct===-1)break}const Ct=y[ct];Ct&&Ct.connect(Et)}}const D=new I,W=new I;function G($,rt,Et){D.setFromMatrixPosition(rt.matrixWorld),W.setFromMatrixPosition(Et.matrixWorld);const ct=D.distanceTo(W),Ct=rt.projectionMatrix.elements,Ut=Et.projectionMatrix.elements,Ft=Ct[14]/(Ct[10]-1),Jt=Ct[14]/(Ct[10]+1),Q=(Ct[9]+1)/Ct[5],at=(Ct[9]-1)/Ct[5],P=(Ct[8]-1)/Ct[0],At=(Ut[8]+1)/Ut[0],nt=Ft*P,yt=Ft*At,lt=ct/(-P+At),Dt=lt*-P;if(rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Dt),$.translateZ(lt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const mt=Ft+lt,R=Jt+lt,w=nt-Dt,V=yt+(ct-Dt),K=Q*Jt/R*mt,tt=at*Jt/R*mt;$.projectionMatrix.makePerspective(w,V,K,tt,mt,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function st($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let rt=$.near,Et=$.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),S.near=C.near=A.near=rt,S.far=C.far=A.far=Et,(L!==S.near||k!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,k=S.far),A.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;const ct=$.parent,Ct=S.cameras;st(S,ct);for(let Ut=0;Ut<Ct.length;Ut++)st(Ct[Ut],ct);Ct.length===2?G(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),ht($,S,ct)};function ht($,rt,Et){Et===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=tr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let vt=null;function Lt($,rt){if(h=rt.getViewerPose(c||o),_=rt,h!==null){const Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;Et.length!==S.cameras.length&&(S.cameras.length=0,ct=!0);for(let Ut=0;Ut<Et.length;Ut++){const Ft=Et[Ut];let Jt=null;if(f!==null)Jt=f.getViewport(Ft);else{const at=u.getViewSubImage(d,Ft);Jt=at.viewport,Ut===0&&(t.setRenderTargetTextures(x,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(x))}let Q=M[Ut];Q===void 0&&(Q=new ln,Q.layers.enable(Ut),Q.viewport=new oe,M[Ut]=Q),Q.matrix.fromArray(Ft.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ft.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Ut===0&&(S.matrix.copy(Q.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ct===!0&&S.cameras.push(Q)}const Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Ut=u.getDepthInformation(Et[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(t,Ut,i.renderState)}}for(let Et=0;Et<y.length;Et++){const ct=v[Et],Ct=y[Et];ct!==null&&Ct!==void 0&&Ct.update(ct,rt,c||o)}vt&&vt($,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),_=null}const Kt=new eu;Kt.setAnimationLoop(Lt),this.setAnimationLoop=function($){vt=$},this.dispose=function(){}}}const $i=new Un,Sv=new ce;function wv(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Th(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,v=x.envMapRotation;y&&(m.envMap.value=y,$i.copy(v),$i.x*=-1,$i.y*=-1,$i.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler($i)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Tv(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const v=y.program;n.uniformBlockBinding(x,v)}function c(x,y){let v=i[x.id];v===void 0&&(_(x),v=h(x),i[x.id]=v,x.addEventListener("dispose",m));const b=y.program;n.updateUBOMapping(x,b);const T=t.render.frame;s[x.id]!==T&&(d(x),s[x.id]=T)}function h(x){const y=u();x.__bindingPointIndex=y;const v=r.createBuffer(),b=x.__size,T=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,b,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=i[x.id],v=x.uniforms,b=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,A=v.length;T<A;T++){const C=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,S=C.length;M<S;M++){const L=C[M];if(f(L,T,M,b)===!0){const k=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let z=0;for(let F=0;F<O.length;F++){const D=O[F],W=g(D);typeof D=="number"||typeof D=="boolean"?(L.__data[0]=D,r.bufferSubData(r.UNIFORM_BUFFER,k+z,L.__data)):D.isMatrix3?(L.__data[0]=D.elements[0],L.__data[1]=D.elements[1],L.__data[2]=D.elements[2],L.__data[3]=0,L.__data[4]=D.elements[3],L.__data[5]=D.elements[4],L.__data[6]=D.elements[5],L.__data[7]=0,L.__data[8]=D.elements[6],L.__data[9]=D.elements[7],L.__data[10]=D.elements[8],L.__data[11]=0):(D.toArray(L.__data,z),z+=W.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,y,v,b){const T=x.value,A=y+"_"+v;if(b[A]===void 0)return typeof T=="number"||typeof T=="boolean"?b[A]=T:b[A]=T.clone(),!0;{const C=b[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return b[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function _(x){const y=x.uniforms;let v=0;const b=16;for(let A=0,C=y.length;A<C;A++){const M=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,L=M.length;S<L;S++){const k=M[S],O=Array.isArray(k.value)?k.value:[k.value];for(let z=0,F=O.length;z<F;z++){const D=O[z],W=g(D),G=v%b,st=G%W.boundary,ht=G+st;v+=st,ht!==0&&b-ht<W.storage&&(v+=b-ht),k.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=W.storage}}}const T=v%b;return T>0&&(v+=b-T),x.__size=v,x.__cache={},this}function g(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Ev{constructor(t={}){const{canvas:e=op(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=fi,this.toneMappingExposure=1;const v=this;let b=!1,T=0,A=0,C=null,M=-1,S=null;const L=new oe,k=new oe;let O=null;const z=new Xt(0);let F=0,D=e.width,W=e.height,G=1,st=null,ht=null;const vt=new oe(0,0,D,W),Lt=new oe(0,0,D,W);let Kt=!1;const $=new dl;let rt=!1,Et=!1;this.transmissionResolutionScale=1;const ct=new ce,Ct=new ce,Ut=new I,Ft=new oe,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function at(){return C===null?G:1}let P=n;function At(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ko}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),P===null){const N="webgl2";if(P=At(N,E),P===null)throw At(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let nt,yt,lt,Dt,mt,R,w,V,K,tt,J,bt,dt,xt,Yt,ot,St,It,Nt,wt,$t,Wt,he,U;function ft(){nt=new Fg(P),nt.init(),Wt=new gv(P,nt),yt=new Cg(P,nt,t,Wt),lt=new pv(P,nt),yt.reverseDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),Dt=new Og(P),mt=new ev,R=new mv(P,nt,lt,mt,yt,Wt,Dt),w=new Pg(v),V=new Dg(v),K=new Tm(P),he=new bg(P,K),tt=new Ug(P,K,Dt,he),J=new kg(P,tt,K,Dt),Nt=new Bg(P,yt,R),ot=new Rg(mt),bt=new tv(v,w,V,nt,yt,he,ot),dt=new wv(v,mt),xt=new iv,Yt=new cv(nt),It=new Eg(v,w,V,lt,J,f,l),St=new dv(v,J,yt),U=new Tv(P,Dt,yt,lt),wt=new Ag(P,nt,Dt),$t=new Ng(P,nt,Dt),Dt.programs=bt.programs,v.capabilities=yt,v.extensions=nt,v.properties=mt,v.renderLists=xt,v.shadowMap=St,v.state=lt,v.info=Dt}ft();const q=new Mv(v,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(D,W,!1))},this.getSize=function(E){return E.set(D,W)},this.setSize=function(E,N,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,W=N,e.width=Math.floor(E*G),e.height=Math.floor(N*G),H===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(D*G,W*G).floor()},this.setDrawingBufferSize=function(E,N,H){D=E,W=N,G=H,e.width=Math.floor(E*H),e.height=Math.floor(N*H),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(vt)},this.setViewport=function(E,N,H,Y){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,N,H,Y),lt.viewport(L.copy(vt).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Lt)},this.setScissor=function(E,N,H,Y){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,N,H,Y),lt.scissor(k.copy(Lt).multiplyScalar(G).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(E){lt.setScissorTest(Kt=E)},this.setOpaqueSort=function(E){st=E},this.setTransparentSort=function(E){ht=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(E=!0,N=!0,H=!0){let Y=0;if(E){let B=!1;if(C!==null){const it=C.texture.format;B=it===ma||it===pa||it===fa}if(B){const it=C.texture.type,pt=it===Kn||it===Oi||it===js||it===hs||it===ua||it===da,Mt=It.getClearColor(),Tt=It.getClearAlpha(),Ot=Mt.r,Bt=Mt.g,Rt=Mt.b;pt?(_[0]=Ot,_[1]=Bt,_[2]=Rt,_[3]=Tt,P.clearBufferuiv(P.COLOR,0,_)):(g[0]=Ot,g[1]=Bt,g[2]=Rt,g[3]=Tt,P.clearBufferiv(P.COLOR,0,g))}else Y|=P.COLOR_BUFFER_BIT}N&&(Y|=P.DEPTH_BUFFER_BIT),H&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),It.dispose(),xt.dispose(),Yt.dispose(),mt.dispose(),w.dispose(),V.dispose(),J.dispose(),he.dispose(),U.dispose(),bt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Zd),q.removeEventListener("sessionend",Kd),ss.stop()};function j(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const E=Dt.autoReset,N=St.enabled,H=St.autoUpdate,Y=St.needsUpdate,B=St.type;ft(),Dt.autoReset=E,St.enabled=N,St.autoUpdate=H,St.needsUpdate=Y,St.type=B}function gt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){const N=E.target;N.removeEventListener("dispose",Vt),xe(N)}function xe(E){Ge(E),mt.remove(E)}function Ge(E){const N=mt.get(E).programs;N!==void 0&&(N.forEach(function(H){bt.releaseProgram(H)}),E.isShaderMaterial&&bt.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,H,Y,B,it){N===null&&(N=Jt);const pt=B.isMesh&&B.matrixWorld.determinant()<0,Mt=gy(E,N,H,Y,B);lt.setMaterial(Y,pt);let Tt=H.index,Ot=1;if(Y.wireframe===!0){if(Tt=tt.getWireframeAttribute(H),Tt===void 0)return;Ot=2}const Bt=H.drawRange,Rt=H.attributes.position;let jt=Bt.start*Ot,ne=(Bt.start+Bt.count)*Ot;it!==null&&(jt=Math.max(jt,it.start*Ot),ne=Math.min(ne,(it.start+it.count)*Ot)),Tt!==null?(jt=Math.max(jt,0),ne=Math.min(ne,Tt.count)):Rt!=null&&(jt=Math.max(jt,0),ne=Math.min(ne,Rt.count));const Ae=ne-jt;if(Ae<0||Ae===1/0)return;he.setup(B,Y,Mt,H,Tt);let ye,te=wt;if(Tt!==null&&(ye=K.get(Tt),te=$t,te.setIndex(ye)),B.isMesh)Y.wireframe===!0?(lt.setLineWidth(Y.wireframeLinewidth*at()),te.setMode(P.LINES)):te.setMode(P.TRIANGLES);else if(B.isLine){let Pt=Y.linewidth;Pt===void 0&&(Pt=1),lt.setLineWidth(Pt*at()),B.isLineSegments?te.setMode(P.LINES):B.isLineLoop?te.setMode(P.LINE_LOOP):te.setMode(P.LINE_STRIP)}else B.isPoints?te.setMode(P.POINTS):B.isSprite&&te.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Pt=B._multiDrawStarts,Ne=B._multiDrawCounts,ie=B._multiDrawCount,Fn=Tt?K.get(Tt).bytesPerElement:1,Ks=mt.get(Y).currentProgram.getUniforms();for(let gn=0;gn<ie;gn++)Ks.setValue(P,"_gl_DrawID",gn),te.render(Pt[gn]/Fn,Ne[gn])}else if(B.isInstancedMesh)te.renderInstances(jt,Ae,B.count);else if(H.isInstancedBufferGeometry){const Pt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ne=Math.min(H.instanceCount,Pt);te.renderInstances(jt,Ae,Ne)}else te.render(jt,Ae)};function se(E,N,H){E.transparent===!0&&E.side===_n&&E.forceSinglePass===!1?(E.side=He,E.needsUpdate=!0,Zo(E,N,H),E.side=ui,E.needsUpdate=!0,Zo(E,N,H),E.side=_n):Zo(E,N,H)}this.compile=function(E,N,H=null){H===null&&(H=E),p=Yt.get(H),p.init(N),y.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const Y=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const it=B.material;if(it)if(Array.isArray(it))for(let pt=0;pt<it.length;pt++){const Mt=it[pt];se(Mt,H,B),Y.add(Mt)}else se(it,H,B),Y.add(it)}),y.pop(),p=null,Y},this.compileAsync=function(E,N,H=null){const Y=this.compile(E,N,H);return new Promise(B=>{function it(){if(Y.forEach(function(pt){mt.get(pt).currentProgram.isReady()&&Y.delete(pt)}),Y.size===0){B(E);return}setTimeout(it,10)}nt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Dn=null;function hi(E){Dn&&Dn(E)}function Zd(){ss.stop()}function Kd(){ss.start()}const ss=new eu;ss.setAnimationLoop(hi),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(E){Dn=E,q.setAnimationLoop(E),E===null?ss.stop():ss.start()},q.addEventListener("sessionstart",Zd),q.addEventListener("sessionend",Kd),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,C),p=Yt.get(E,y.length),p.init(N),y.push(p),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Ct),Et=this.localClippingEnabled,rt=ot.init(this.clippingPlanes,Et),m=xt.get(E,x.length),m.init(),x.push(m),q.enabled===!0&&q.isPresenting===!0){const it=v.xr.getDepthSensingMesh();it!==null&&Pc(it,N,-1/0,v.sortObjects)}Pc(E,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(st,ht),Q=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Q&&It.addToRenderList(m,E),this.info.render.frame++,rt===!0&&ot.beginShadows();const H=p.state.shadowsArray;St.render(H,E,N),rt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,B=m.transmissive;if(p.setupLights(),N.isArrayCamera){const it=N.cameras;if(B.length>0)for(let pt=0,Mt=it.length;pt<Mt;pt++){const Tt=it[pt];jd(Y,B,E,Tt)}Q&&It.render(E);for(let pt=0,Mt=it.length;pt<Mt;pt++){const Tt=it[pt];Jd(m,E,Tt,Tt.viewport)}}else B.length>0&&jd(Y,B,E,N),Q&&It.render(E),Jd(m,E,N);C!==null&&A===0&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,N),he.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],rt===!0&&ot.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Pc(E,N,H,Y){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){Y&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);const pt=J.update(E),Mt=E.material;Mt.visible&&m.push(E,pt,Mt,H,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const pt=J.update(E),Mt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ft.copy(pt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(Mt)){const Tt=pt.groups;for(let Ot=0,Bt=Tt.length;Ot<Bt;Ot++){const Rt=Tt[Ot],jt=Mt[Rt.materialIndex];jt&&jt.visible&&m.push(E,pt,jt,H,Ft.z,Rt)}}else Mt.visible&&m.push(E,pt,Mt,H,Ft.z,null)}}const it=E.children;for(let pt=0,Mt=it.length;pt<Mt;pt++)Pc(it[pt],N,H,Y)}function Jd(E,N,H,Y){const B=E.opaque,it=E.transmissive,pt=E.transparent;p.setupLightsView(H),rt===!0&&ot.setGlobalState(v.clippingPlanes,H),Y&&lt.viewport(L.copy(Y)),B.length>0&&$o(B,N,H),it.length>0&&$o(it,N,H),pt.length>0&&$o(pt,N,H),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function jd(E,N,H,Y){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new ki(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Qs:Kn,minFilter:Ni,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const it=p.state.transmissionRenderTarget[Y.id],pt=Y.viewport||L;it.setSize(pt.z*v.transmissionResolutionScale,pt.w*v.transmissionResolutionScale);const Mt=v.getRenderTarget();v.setRenderTarget(it),v.getClearColor(z),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),Q&&It.render(H);const Tt=v.toneMapping;v.toneMapping=fi;const Ot=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),rt===!0&&ot.setGlobalState(v.clippingPlanes,Y),$o(E,H,Y),R.updateMultisampleRenderTarget(it),R.updateRenderTargetMipmap(it),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Rt=0,jt=N.length;Rt<jt;Rt++){const ne=N[Rt],Ae=ne.object,ye=ne.geometry,te=ne.material,Pt=ne.group;if(te.side===_n&&Ae.layers.test(Y.layers)){const Ne=te.side;te.side=He,te.needsUpdate=!0,Qd(Ae,H,Y,ye,te,Pt),te.side=Ne,te.needsUpdate=!0,Bt=!0}}Bt===!0&&(R.updateMultisampleRenderTarget(it),R.updateRenderTargetMipmap(it))}v.setRenderTarget(Mt),v.setClearColor(z,F),Ot!==void 0&&(Y.viewport=Ot),v.toneMapping=Tt}function $o(E,N,H){const Y=N.isScene===!0?N.overrideMaterial:null;for(let B=0,it=E.length;B<it;B++){const pt=E[B],Mt=pt.object,Tt=pt.geometry,Ot=Y===null?pt.material:Y,Bt=pt.group;Mt.layers.test(H.layers)&&Qd(Mt,N,H,Tt,Ot,Bt)}}function Qd(E,N,H,Y,B,it){E.onBeforeRender(v,N,H,Y,B,it),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,N,H,Y,E,it),B.transparent===!0&&B.side===_n&&B.forceSinglePass===!1?(B.side=He,B.needsUpdate=!0,v.renderBufferDirect(H,N,Y,B,E,it),B.side=ui,B.needsUpdate=!0,v.renderBufferDirect(H,N,Y,B,E,it),B.side=_n):v.renderBufferDirect(H,N,Y,B,E,it),E.onAfterRender(v,N,H,Y,B,it)}function Zo(E,N,H){N.isScene!==!0&&(N=Jt);const Y=mt.get(E),B=p.state.lights,it=p.state.shadowsArray,pt=B.state.version,Mt=bt.getParameters(E,B.state,it,N,H),Tt=bt.getProgramCacheKey(Mt);let Ot=Y.programs;Y.environment=E.isMeshStandardMaterial?N.environment:null,Y.fog=N.fog,Y.envMap=(E.isMeshStandardMaterial?V:w).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",Vt),Ot=new Map,Y.programs=Ot);let Bt=Ot.get(Tt);if(Bt!==void 0){if(Y.currentProgram===Bt&&Y.lightsStateVersion===pt)return ef(E,Mt),Bt}else Mt.uniforms=bt.getUniforms(E),E.onBeforeCompile(Mt,v),Bt=bt.acquireProgram(Mt,Tt),Ot.set(Tt,Bt),Y.uniforms=Mt.uniforms;const Rt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Rt.clippingPlanes=ot.uniform),ef(E,Mt),Y.needsLights=vy(E),Y.lightsStateVersion=pt,Y.needsLights&&(Rt.ambientLightColor.value=B.state.ambient,Rt.lightProbe.value=B.state.probe,Rt.directionalLights.value=B.state.directional,Rt.directionalLightShadows.value=B.state.directionalShadow,Rt.spotLights.value=B.state.spot,Rt.spotLightShadows.value=B.state.spotShadow,Rt.rectAreaLights.value=B.state.rectArea,Rt.ltc_1.value=B.state.rectAreaLTC1,Rt.ltc_2.value=B.state.rectAreaLTC2,Rt.pointLights.value=B.state.point,Rt.pointLightShadows.value=B.state.pointShadow,Rt.hemisphereLights.value=B.state.hemi,Rt.directionalShadowMap.value=B.state.directionalShadowMap,Rt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Rt.spotShadowMap.value=B.state.spotShadowMap,Rt.spotLightMatrix.value=B.state.spotLightMatrix,Rt.spotLightMap.value=B.state.spotLightMap,Rt.pointShadowMap.value=B.state.pointShadowMap,Rt.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Bt,Y.uniformsList=null,Bt}function tf(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=bo.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function ef(E,N){const H=mt.get(E);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function gy(E,N,H,Y,B){N.isScene!==!0&&(N=Jt),R.resetTextureUnits();const it=N.fog,pt=Y.isMeshStandardMaterial?N.environment:null,Mt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:fs,Tt=(Y.isMeshStandardMaterial?V:w).get(Y.envMap||pt),Ot=Y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Bt=!!H.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!H.morphAttributes.position,jt=!!H.morphAttributes.normal,ne=!!H.morphAttributes.color;let Ae=fi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ae=v.toneMapping);const ye=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,te=ye!==void 0?ye.length:0,Pt=mt.get(Y),Ne=p.state.lights;if(rt===!0&&(Et===!0||E!==S)){const $e=E===S&&Y.id===M;ot.setState(Y,E,$e)}let ie=!1;Y.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Ne.state.version||Pt.outputColorSpace!==Mt||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==Tt||Y.fog===!0&&Pt.fog!==it||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ot.numPlanes||Pt.numIntersection!==ot.numIntersection)||Pt.vertexAlphas!==Ot||Pt.vertexTangents!==Bt||Pt.morphTargets!==Rt||Pt.morphNormals!==jt||Pt.morphColors!==ne||Pt.toneMapping!==Ae||Pt.morphTargetsCount!==te)&&(ie=!0):(ie=!0,Pt.__version=Y.version);let Fn=Pt.currentProgram;ie===!0&&(Fn=Zo(Y,N,B));let Ks=!1,gn=!1,Fr=!1;const de=Fn.getUniforms(),En=Pt.uniforms;if(lt.useProgram(Fn.program)&&(Ks=!0,gn=!0,Fr=!0),Y.id!==M&&(M=Y.id,gn=!0),Ks||S!==E){lt.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),lp(ct),cp(ct),de.setValue(P,"projectionMatrix",ct)):de.setValue(P,"projectionMatrix",E.projectionMatrix),de.setValue(P,"viewMatrix",E.matrixWorldInverse);const rn=de.map.cameraPosition;rn!==void 0&&rn.setValue(P,Ut.setFromMatrixPosition(E.matrixWorld)),yt.logarithmicDepthBuffer&&de.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&de.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,gn=!0,Fr=!0)}if(B.isSkinnedMesh){de.setOptional(P,B,"bindMatrix"),de.setOptional(P,B,"bindMatrixInverse");const $e=B.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),de.setValue(P,"boneTexture",$e.boneTexture,R))}B.isBatchedMesh&&(de.setOptional(P,B,"batchingTexture"),de.setValue(P,"batchingTexture",B._matricesTexture,R),de.setOptional(P,B,"batchingIdTexture"),de.setValue(P,"batchingIdTexture",B._indirectTexture,R),de.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&de.setValue(P,"batchingColorTexture",B._colorsTexture,R));const bn=H.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Nt.update(B,H,Fn),(gn||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,de.setValue(P,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(En.envMap.value=Tt,En.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&N.environment!==null&&(En.envMapIntensity.value=N.environmentIntensity),gn&&(de.setValue(P,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&_y(En,Fr),it&&Y.fog===!0&&dt.refreshFogUniforms(En,it),dt.refreshMaterialUniforms(En,Y,G,W,p.state.transmissionRenderTarget[E.id]),bo.upload(P,tf(Pt),En,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(bo.upload(P,tf(Pt),En,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&de.setValue(P,"center",B.center),de.setValue(P,"modelViewMatrix",B.modelViewMatrix),de.setValue(P,"normalMatrix",B.normalMatrix),de.setValue(P,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const $e=Y.uniformsGroups;for(let rn=0,Lc=$e.length;rn<Lc;rn++){const rs=$e[rn];U.update(rs,Fn),U.bind(rs,Fn)}}return Fn}function _y(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function vy(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,N,H){mt.get(E.texture).__webglTexture=N,mt.get(E.depthTexture).__webglTexture=H;const Y=mt.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=H===void 0,Y.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){const H=mt.get(E);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const xy=P.createFramebuffer();this.setRenderTarget=function(E,N=0,H=0){C=E,T=N,A=H;let Y=!0,B=null,it=!1,pt=!1;if(E){const Tt=mt.get(E);if(Tt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(Tt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Tt.__hasExternalTextures)R.rebindTextures(E,mt.get(E.texture).__webglTexture,mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Rt=E.depthTexture;if(Tt.__boundDepthTexture!==Rt){if(Rt!==null&&mt.has(Rt)&&(E.width!==Rt.image.width||E.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(pt=!0);const Bt=mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[N])?B=Bt[N][H]:B=Bt[N],it=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?B=mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?B=Bt[H]:B=Bt,L.copy(E.viewport),k.copy(E.scissor),O=E.scissorTest}else L.copy(vt).multiplyScalar(G).floor(),k.copy(Lt).multiplyScalar(G).floor(),O=Kt;if(H!==0&&(B=xy),lt.bindFramebuffer(P.FRAMEBUFFER,B)&&Y&&lt.drawBuffers(E,B),lt.viewport(L),lt.scissor(k),lt.setScissorTest(O),it){const Tt=mt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Tt.__webglTexture,H)}else if(pt){const Tt=mt.get(E.texture),Ot=N;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tt.__webglTexture,H,Ot)}else if(E!==null&&H!==0){const Tt=mt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Tt.__webglTexture,H)}M=-1},this.readRenderTargetPixels=function(E,N,H,Y,B,it,pt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){lt.bindFramebuffer(P.FRAMEBUFFER,Mt);try{const Tt=E.texture,Ot=Tt.format,Bt=Tt.type;if(!yt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-Y&&H>=0&&H<=E.height-B&&P.readPixels(N,H,Y,B,Wt.convert(Ot),Wt.convert(Bt),it)}finally{const Tt=C!==null?mt.get(C).__webglFramebuffer:null;lt.bindFramebuffer(P.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,N,H,Y,B,it,pt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){const Tt=E.texture,Ot=Tt.format,Bt=Tt.type;if(!yt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-Y&&H>=0&&H<=E.height-B){lt.bindFramebuffer(P.FRAMEBUFFER,Mt);const Rt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Rt),P.bufferData(P.PIXEL_PACK_BUFFER,it.byteLength,P.STREAM_READ),P.readPixels(N,H,Y,B,Wt.convert(Ot),Wt.convert(Bt),0);const jt=C!==null?mt.get(C).__webglFramebuffer:null;lt.bindFramebuffer(P.FRAMEBUFFER,jt);const ne=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ap(P,ne,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Rt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,it),P.deleteBuffer(Rt),P.deleteSync(ne),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,H=0){E.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);const Y=Math.pow(2,-H),B=Math.floor(E.image.width*Y),it=Math.floor(E.image.height*Y),pt=N!==null?N.x:0,Mt=N!==null?N.y:0;R.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,pt,Mt,B,it),lt.unbindTexture()};const yy=P.createFramebuffer(),My=P.createFramebuffer();this.copyTextureToTexture=function(E,N,H=null,Y=null,B=0,it=null){E.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],N=arguments[2],it=arguments[3]||0,H=null),it===null&&(B!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=B,B=0):it=0);let pt,Mt,Tt,Ot,Bt,Rt,jt,ne,Ae;const ye=E.isCompressedTexture?E.mipmaps[it]:E.image;if(H!==null)pt=H.max.x-H.min.x,Mt=H.max.y-H.min.y,Tt=H.isBox3?H.max.z-H.min.z:1,Ot=H.min.x,Bt=H.min.y,Rt=H.isBox3?H.min.z:0;else{const bn=Math.pow(2,-B);pt=Math.floor(ye.width*bn),Mt=Math.floor(ye.height*bn),E.isDataArrayTexture?Tt=ye.depth:E.isData3DTexture?Tt=Math.floor(ye.depth*bn):Tt=1,Ot=0,Bt=0,Rt=0}Y!==null?(jt=Y.x,ne=Y.y,Ae=Y.z):(jt=0,ne=0,Ae=0);const te=Wt.convert(N.format),Pt=Wt.convert(N.type);let Ne;N.isData3DTexture?(R.setTexture3D(N,0),Ne=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Ne=P.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Ne=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const ie=P.getParameter(P.UNPACK_ROW_LENGTH),Fn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ks=P.getParameter(P.UNPACK_SKIP_PIXELS),gn=P.getParameter(P.UNPACK_SKIP_ROWS),Fr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ye.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ye.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ot),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rt);const de=E.isDataArrayTexture||E.isData3DTexture,En=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const bn=mt.get(E),$e=mt.get(N),rn=mt.get(bn.__renderTarget),Lc=mt.get($e.__renderTarget);lt.bindFramebuffer(P.READ_FRAMEBUFFER,rn.__webglFramebuffer),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Lc.__webglFramebuffer);for(let rs=0;rs<Tt;rs++)de&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.get(E).__webglTexture,B,Rt+rs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.get(N).__webglTexture,it,Ae+rs)),P.blitFramebuffer(Ot,Bt,pt,Mt,jt,ne,pt,Mt,P.DEPTH_BUFFER_BIT,P.NEAREST);lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||mt.has(E)){const bn=mt.get(E),$e=mt.get(N);lt.bindFramebuffer(P.READ_FRAMEBUFFER,yy),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,My);for(let rn=0;rn<Tt;rn++)de?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bn.__webglTexture,B,Rt+rn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bn.__webglTexture,B),En?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$e.__webglTexture,it,Ae+rn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$e.__webglTexture,it),B!==0?P.blitFramebuffer(Ot,Bt,pt,Mt,jt,ne,pt,Mt,P.COLOR_BUFFER_BIT,P.NEAREST):En?P.copyTexSubImage3D(Ne,it,jt,ne,Ae+rn,Ot,Bt,pt,Mt):P.copyTexSubImage2D(Ne,it,jt,ne,Ot,Bt,pt,Mt);lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else En?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ne,it,jt,ne,Ae,pt,Mt,Tt,te,Pt,ye.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Ne,it,jt,ne,Ae,pt,Mt,Tt,te,ye.data):P.texSubImage3D(Ne,it,jt,ne,Ae,pt,Mt,Tt,te,Pt,ye):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,it,jt,ne,pt,Mt,te,Pt,ye.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,it,jt,ne,ye.width,ye.height,te,ye.data):P.texSubImage2D(P.TEXTURE_2D,it,jt,ne,pt,Mt,te,Pt,ye);P.pixelStorei(P.UNPACK_ROW_LENGTH,ie),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Fn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ks),P.pixelStorei(P.UNPACK_SKIP_ROWS,gn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Fr),it===0&&N.generateMipmaps&&P.generateMipmap(Ne),lt.unbindTexture()},this.copyTextureToTexture3D=function(E,N,H=null,Y=null,B=0){return E.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],N=arguments[3],B=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,H,Y,B)},this.initRenderTarget=function(E){mt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,lt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}class bv extends hl{constructor(){super();const t=new zt;t.deleteAttribute("uv");const e=new Ze({side:He}),n=new Ze,i=new xm(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new X(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new X(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new X(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new X(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new X(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new X(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new X(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new X(t,Bs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new X(t,Bs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const _=new X(t,Bs(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);const g=new X(t,Bs(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const m=new X(t,Bs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new X(t,Bs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Bs(r){const t=new De;return t.color.setScalar(r),t}function ri(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Ru(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var cn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},vr={duration:.5,overwrite:!1,delay:0},Gl,Ue,ue,Sn=1e8,ae=1/Sn,Hl=Math.PI*2,Av=Hl/4,Cv=0,Pu=Math.sqrt,Rv=Math.cos,Pv=Math.sin,Ie=function(t){return typeof t=="string"},ve=function(t){return typeof t=="function"},oi=function(t){return typeof t=="number"},Wl=function(t){return typeof t>"u"},Hn=function(t){return typeof t=="object"},Ke=function(t){return t!==!1},Xl=function(){return typeof window<"u"},Co=function(t){return ve(t)||Ie(t)},Lu=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ze=Array.isArray,Lv=/random\([^)]+\)/g,Iv=/,\s*/g,Iu=/(?:-?\.?\d|\.)+/gi,Du=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ks=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Yl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Fu=/[+-]=-?[.\d]+/,Dv=/[^,'"\[\]\s]+/gi,Fv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,me,Wn,ql,$l,hn={},Ro={},Uu,Nu=function(t){return(Ro=Vs(t,hn))&&tn},Zl=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},xr=function(t,e){return!e&&console.warn(t)},Ou=function(t,e){return t&&(hn[t]=e)&&Ro&&(Ro[t]=e)||hn},yr=function(){return 0},Uv={suppressEvents:!0,isStart:!0,kill:!1},Po={suppressEvents:!0,kill:!1},Nv={suppressEvents:!0},Kl={},wi=[],Jl={},Bu,un={},jl={},ku=30,Lo=[],Ql="",tc=function(t){var e=t[0],n,i;if(Hn(e)||ve(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Lo.length;i--&&!Lo[i].targetTest(e););n=Lo[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new dd(t[i],n)))||t.splice(i,1);return t},Zi=function(t){return t._gsap||tc(Tn(t))[0]._gsap},zu=function(t,e,n){return(n=t[e])&&ve(n)?t[e]():Wl(n)&&t.getAttribute&&t.getAttribute(e)||n},Je=function(t,e){return(t=t.split(",")).forEach(e)||t},we=function(t){return Math.round(t*1e5)/1e5||0},ge=function(t){return Math.round(t*1e7)/1e7||0},zs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Ov=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Io=function(){var t=wi.length,e=wi.slice(0),n,i;for(Jl={},wi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},ec=function(t){return!!(t._initted||t._startAt||t.add)},Vu=function(t,e,n,i){wi.length&&!Ue&&Io(),t.render(e,n,!!(Ue&&e<0&&ec(t))),wi.length&&!Ue&&Io()},Gu=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Dv).length<2?e:Ie(t)?t.trim():t},Hu=function(t){return t},dn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Bv=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Vs=function(t,e){for(var n in e)t[n]=e[n];return t},Wu=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Hn(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Do=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Mr=function(t){var e=t.parent||me,n=t.keyframes?Bv(ze(t.keyframes)):dn;if(Ke(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},kv=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Xu=function(t,e,n,i,s){var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Fo=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Ti=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Ki=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},zv=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},nc=function(t,e,n,i){return t._startAt&&(Ue?t._startAt.revert(Po):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Vv=function r(t){return!t||t._ts&&r(t.parent)},Yu=function(t){return t._repeat?Gs(t._tTime,t=t.duration()+t._rDelay)*t:0},Gs=function(t,e){var n=Math.floor(t=ge(t/e));return t&&n===t?n-1:n},Uo=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},No=function(t){return t._end=ge(t._start+(t._tDur/Math.abs(t._ts||t._rts||ae)||0))},Oo=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=ge(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),No(t),n._dirty||Ki(n,t)),t},qu=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Uo(t.rawTime(),e),(!e._dur||wr(0,e.totalDuration(),n)-e._tTime>ae)&&e.render(n,!0)),Ki(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ae}},Xn=function(t,e,n,i){return e.parent&&Ti(e),e._start=ge((oi(n)?n:!n&&Bo(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==me?wn(t,n,e):t._time)+e._delay),e._end=ge(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Xu(t,e,"_first","_last",t._sort?"_start":0),Bo(e)||(t._recent=e),i||qu(t,e),t._ts<0&&Oo(t,t._tTime),t},$u=function(t,e){return(hn.ScrollTrigger||Zl("scrollTrigger",e))&&hn.ScrollTrigger.create(e,t)},Zu=function(t,e,n,i,s){if(uc(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Ue&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Bu!==pn.frame)return wi.push(t),t._lazy=[s,i],1},Gv=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Bo=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Hv=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Gv(t)&&!(!t._initted&&Bo(t))||(t._ts<0||t._dp._ts<0)&&!Bo(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=wr(0,t._tDur,e),h=Gs(l,a),t._yoyo&&h&1&&(o=1-o),h!==Gs(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||Ue||i||t._zTime===ae||!e&&t._zTime){if(!t._initted&&Zu(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?ae:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&nc(t,e,n,!0),t._onUpdate&&!n&&fn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&fn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Ti(t,1),!n&&!Ue&&(fn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Wv=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Hs=function(t,e,n,i){var s=t._repeat,o=ge(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:ge(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Oo(t,t._tTime=t._tDur*a),t.parent&&No(t),n||Ki(t.parent,t),t},Ku=function(t){return t instanceof je?Ki(t):Hs(t,t._dur)},Xv={_start:0,endTime:yr,totalDuration:yr},wn=function r(t,e,n){var i=t.labels,s=t._recent||Xv,o=t.duration()>=Sn?s.endTime(!1):t._dur,a,l,c;return Ie(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(ze(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Sr=function(t,e,n){var i=oi(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ke(l.vars.inherit)&&l.parent;o.immediateRender=Ke(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new be(e[0],o,e[s+1])},Ei=function(t,e){return t||t===0?e(t):e},wr=function(t,e,n){return n<t?t:n>e?e:n},Ve=function(t,e){return!Ie(t)||!(e=Fv.exec(t))?"":e[1]},Yv=function(t,e,n){return Ei(n,function(i){return wr(t,e,i)})},ic=[].slice,Ju=function(t,e){return t&&Hn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Hn(t[0]))&&!t.nodeType&&t!==Wn},qv=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return Ie(i)&&!e||Ju(i,1)?(s=n).push.apply(s,Tn(i)):n.push(i)})||n},Tn=function(t,e,n){return ue&&!e&&ue.selector?ue.selector(t):Ie(t)&&!n&&(ql||!Xs())?ic.call((e||$l).querySelectorAll(t),0):ze(t)?qv(t,n):Ju(t)?ic.call(t,0):t?[t]:[]},sc=function(t){return t=Tn(t)[0]||xr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Tn(e,n.querySelectorAll?n:n===t?xr("Invalid scope")||$l.createElement("div"):t)}},ju=function(t){return t.sort(function(){return .5-Math.random()})},Qu=function(t){if(ve(t))return t;var e=Hn(t)?t:{each:t},n=Ji(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return Ie(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(d,f,_){var g=(_||e).length,m=o[g],p,x,y,v,b,T,A,C,M;if(!m){if(M=e.grid==="auto"?0:(e.grid||[1,Sn])[1],!M){for(A=-Sn;A<(A=_[M++].getBoundingClientRect().left)&&M<g;);M<g&&M--}for(m=o[g]=[],p=l?Math.min(M,g)*h-.5:i%M,x=M===Sn?0:l?g*u/M-.5:i/M|0,A=0,C=Sn,T=0;T<g;T++)y=T%M-p,v=x-(T/M|0),m[T]=b=c?Math.abs(c==="y"?v:y):Pu(y*y+v*v),b>A&&(A=b),b<C&&(C=b);i==="random"&&ju(m),m.max=A-C,m.min=C,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(M>g?g-1:c?c==="y"?g/M:M:Math.max(M,g/M))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Ve(e.amount||e.each)||0,n=n&&g<0?ox(n):n}return g=(m[d]-m.min)/m.max||0,ge(m.b+(n?n(g):g)*m.v)+m.u}},rc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=ge(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(oi(n)?0:Ve(n))}},td=function(t,e){var n=ze(t),i,s;return!n&&Hn(t)&&(i=n=t.radius||Sn,t.values?(t=Tn(t.values),(s=!oi(t[0]))&&(i*=i)):t=rc(t.increment)),Ei(e,n?ve(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Sn,h=0,u=t.length,d,f;u--;)s?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!i||c<=i?t[h]:o,s||h===o||oi(o)?h:h+Ve(o)}:rc(t))},ed=function(t,e,n,i){return Ei(ze(t)?!e:n===!0?!!(n=0):!i,function(){return ze(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},$v=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},Zv=function(t,e){return function(n){return t(parseFloat(n))+(e||Ve(n))}},Kv=function(t,e,n){return id(t,e,0,1,n)},nd=function(t,e,n){return Ei(n,function(i){return t[~~e(i)]})},Jv=function r(t,e,n){var i=e-t;return ze(t)?nd(t,r(0,t.length),e):Ei(n,function(s){return(i+(s-t)%i)%i+t})},jv=function r(t,e,n){var i=e-t,s=i*2;return ze(t)?nd(t,r(0,t.length-1),e):Ei(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},Tr=function(t){return t.replace(Lv,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Iv);return ed(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},id=function(t,e,n,i,s){var o=e-t,a=i-n;return Ei(s,function(l){return n+((l-t)/o*a||0)})},Qv=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=Ie(t),a={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(ze(t)&&!ze(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(r(t[c-1],t[c]));u--,s=function(_){_*=u;var g=Math.min(d,~~_);return h[g](_-g)},n=e}else i||(t=Vs(ze(t)?[]:{},t));if(!h){for(l in e)cc.call(a,t,l,"get",e[l]);s=function(_){return pc(_,a)||(o?t.p:t)}}}return Ei(n,s)},sd=function(t,e,n){var i=t.labels,s=Sn,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},fn=function(t,e,n){var i=t.vars,s=i[e],o=ue,a=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&wi.length&&Io(),a&&(ue=a),h=l?s.apply(c,l):s.call(c),ue=o,h},Er=function(t){return Ti(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Ue),t.progress()<1&&fn(t,"onInterrupt"),t},Ws,rd=[],od=function(t){if(t)if(t=!t.name&&t.default||t,Xl()||t.headless){var e=t.name,n=ve(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:yr,render:pc,add:cc,kill:gx,modifier:mx,rawVars:0},o={targetTest:0,get:0,getSetter:fc,aliases:{},register:0};if(Xs(),t!==i){if(un[e])return;dn(i,dn(Do(t,s),o)),Vs(i.prototype,Vs(s,Do(t,o))),un[i.prop=e]=i,t.targetTest&&(Lo.push(i),Kl[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Ou(e,i),t.register&&t.register(tn,i,Qe)}else rd.push(t)},le=255,br={aqua:[0,le,le],lime:[0,le,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,le],navy:[0,0,128],white:[le,le,le],olive:[128,128,0],yellow:[le,le,0],orange:[le,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[le,0,0],pink:[le,192,203],cyan:[0,le,le],transparent:[le,le,le,0]},oc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*le+.5|0},ad=function(t,e,n){var i=t?oi(t)?[t>>16,t>>8&le,t&le]:0:br.black,s,o,a,l,c,h,u,d,f,_;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),br[t])i=br[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&le,i&le,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&le,t&le]}else if(t.substr(0,3)==="hsl"){if(i=_=t.match(Iu),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=oc(l+1/3,s,o),i[1]=oc(l,s,o),i[2]=oc(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(Du),n&&i.length<4&&(i[3]=1),i}else i=t.match(Iu)||br.transparent;i=i.map(Number)}return e&&!_&&(s=i[0]/le,o=i[1]/le,a=i[2]/le,u=Math.max(s,o,a),d=Math.min(s,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===s?(o-a)/f+(o<a?6:0):u===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},ld=function(t){var e=[],n=[],i=-1;return t.split(bi).forEach(function(s){var o=s.match(ks)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},cd=function(t,e,n){var i="",s=(t+i).match(bi),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!s)return t;if(s=s.map(function(d){return(d=ad(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=ld(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(bi,"1").split(ks),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(bi),u=c.length-1;a<u;a++)i+=c[a]+s[a];return i+c[u]},bi=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in br)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),tx=/hsl[a]?\(/,hd=function(t){var e=t.join(" "),n;if(bi.lastIndex=0,bi.test(e))return n=tx.test(e),t[1]=cd(t[1],n),t[0]=cd(t[0],n,ld(t[1])),!0},Ar,pn=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,u,d,f,_=function g(m){var p=r()-i,x=m===!0,y,v,b,T;if((p>t||p<0)&&(n+=p-e),i+=p,b=i-n,y=b-o,(y>0||x)&&(T=++u.frame,d=b-u.time*1e3,u.time=b=b/1e3,o+=y+(y>=s?0:s-y),v=1),x||(l=c(g)),v)for(f=0;f<a.length;f++)a[f](b,d,T,m)};return u={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Uu&&(!ql&&Xl()&&(Wn=ql=window,$l=Wn.document||{},hn.gsap=tn,(Wn.gsapVersions||(Wn.gsapVersions=[])).push(tn.version),Nu(Ro||Wn.GreenSockGlobals||!Wn.gsap&&Wn||{}),rd.forEach(od)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},Ar=1,_(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Ar=0,c=yr},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),o=u.time*1e3+s},add:function(m,p,x){var y=p?function(v,b,T,A){m(v,b,T,A),u.remove(y)}:m;return u.remove(m),a[x?"unshift":"push"](y),Xs(),y},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},u})(),Xs=function(){return!Ar&&pn.wake()},qt={},ex=/^[\d.\-M][\d.\-,\s]/,nx=/["']/g,ix=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(nx,"").trim():+c,i=l.substr(a+1).trim();return e},sx=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},rx=function(t){var e=(t+"").split("("),n=qt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[ix(e[1])]:sx(t).split(",").map(Gu)):qt._CE&&ex.test(t)?qt._CE("",t):n},ox=function(t){return function(e){return 1-t(1-e)}},Ji=function(t,e){return t&&(ve(t)?t:qt[t]||rx(t))||e},ji=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Je(t,function(a){qt[a]=hn[a]=s,qt[o=a.toLowerCase()]=n;for(var l in s)qt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=qt[a+"."+l]=s[l]}),s},ud=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},ac=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Hl*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Pv((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:ud(a);return s=Hl/s,l.config=function(c,h){return r(t,c,h)},l},lc=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:ud(n);return i.config=function(s){return r(t,s)},i};Je("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;ji(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})}),qt.Linear.easeNone=qt.none=qt.Linear.easeIn,ji("Elastic",ac("in"),ac("out"),ac()),(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};ji("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75),ji("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)}),ji("Circ",function(r){return-(Pu(1-r*r)-1)}),ji("Sine",function(r){return r===1?1:-Rv(r*Av)+1}),ji("Back",lc("in"),lc("out"),lc()),qt.SteppedEase=qt.steps=hn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-ae;return function(a){return((i*wr(0,o,a)|0)+s)*n}}},vr.ease=qt["quad.out"],Je("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Ql+=r+","+r+"Params,"});var dd=function(t,e){this.id=Cv++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:zu,this.set=e?e.getSetter:fc},Cr=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Hs(this,+e.duration,1,1),this.data=e.data,ue&&(this._ctx=ue,ue.data.push(this)),Ar||pn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Hs(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Xs(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Oo(this,n),!s._dp||s.parent||qu(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Xn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ae||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Vu(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Yu(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Yu(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Gs(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-ae?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Uo(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-ae?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(wr(-Math.abs(this._delay),a,s),i!==!1),No(this),zv(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Xs(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==ae,o;if(s)for(this._tTime-=ae,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+ae){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=ge(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Xn(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Ke(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Uo(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Nv);var i=Ue;return Ue=n,ec(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Ue=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ku(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Ku(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(wn(this,n),Ke(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ke(i)),this._dur||(this._zTime=-ae),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ae:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ae,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-ae)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=ve(n)?n:Hu,l=function(){var h=i.then;i.then=null,s&&s(),ve(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Er(this)},r})();dn(Cr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ae,_prom:0,_ps:!1,_rts:1});var je=(function(r){Ru(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Ke(n.sortChildren),me&&Xn(n.parent||me,ri(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&$u(ri(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Sr(0,arguments,this),this},e.from=function(i,s,o){return Sr(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Sr(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,Mr(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new be(i,s,wn(this,o),1),this},e.call=function(i,s,o){return Xn(this,be.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new be(i,o,wn(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,Mr(o).immediateRender=Ke(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},e.staggerFromTo=function(i,s,o,a,l,c,h,u){return a.startAt=o,Mr(a).immediateRender=Ke(a.immediateRender),this.staggerTo(i,s,a,l,c,h,u)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:ge(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,_,g,m,p,x,y,v,b,T,A;if(this!==me&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,v=this._start,y=this._ts,p=!y,u&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=ge(h%m),h===l?(g=this._repeat,d=c):(b=ge(h/m),g=~~b,g&&g===b&&(d=c,g--),d>c&&(d=c)),b=Gs(this._tTime,m),!a&&this._tTime&&b!==g&&this._tTime-b*m-this._dur<=0&&(b=g),T&&g&1&&(d=c-d,A=1),g!==b&&!this._lock){var C=T&&b&1,M=C===(T&&g&1);if(g<b&&(C=!C),a=C?0:h%c?c:h,this._lock=1,this.render(a||(A?0:ge(g*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&fn(this,"onRepeat"),this.vars.repeatRefresh&&!A&&(this.invalidate()._lock=1,b=g),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!A&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=Wv(this,ge(a),ge(d)),x&&(h-=d-(d=x._start))),this._tTime=h,this._time=d,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!s&&!b&&(fn(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||d>=f._start)&&f._ts&&x!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!p){x=0,_&&(h+=this._zTime=-ae);break}}f=_}else{f=this._last;for(var S=i<0?i:d;f;){if(_=f._prev,(f._act||S<=f._end)&&f._ts&&x!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(S-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(S-f._start)*f._ts,s,o||Ue&&ec(f)),d!==this._time||!this._ts&&!p){x=0,_&&(h+=this._zTime=S?-ae:ae);break}}f=_}}if(x&&!s&&(this.pause(),x.render(d>=a?0:-ae)._zTime=d>=a?1:-1,this._ts))return this._start=v,No(this),this.render(i,s,o);this._onUpdate&&!s&&fn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Ti(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(fn(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(oi(s)||(s=wn(this,s,i)),!(i instanceof Cr)){if(ze(i))return i.forEach(function(a){return o.add(a,s)}),this;if(Ie(i))return this.addLabel(i,s);if(ve(i))i=be.delayedCall(0,i);else return this}return this!==i?Xn(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Sn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof be?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return Ie(i)?this.removeLabel(i):ve(i)?this.killTweensOf(i):(i.parent===this&&Fo(this,i),i===this._recent&&(this._recent=this._last),Ki(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ge(pn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=wn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=be.delayedCall(0,s||yr,o);return a.data="isPause",this._hasPause=1,Xn(this,a,wn(this,i))},e.removePause=function(i){var s=this._first;for(i=wn(this,i);s;)s._start===i&&s.data==="isPause"&&Ti(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Ai!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Tn(i),l=this._first,c=oi(s),h;l;)l instanceof be?Ov(l._targets,a)&&(c?(!Ai||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=wn(o,i),l=s,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,_=be.to(o,dn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||ae,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&Hs(_,m,0,1).render(_._time,!0,!0),f=1}h&&h.apply(_,u||[])}},s));return d?_.render(0):_},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,dn({startAt:{time:wn(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),sd(this,wn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),sd(this,wn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ae)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=ge(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Ki(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Ki(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Sn,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Xn(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=ge(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Hs(o,o===me&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(me._ts&&(Vu(me,Uo(i,me)),Bu=pn.frame),pn.frame>=ku){ku+=cn.autoSleep||120;var s=me._first;if((!s||!s._ts)&&cn.autoSleep&&pn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||pn.sleep()}}},t})(Cr);dn(je.prototype,{_lock:0,_hasPause:0,_forcing:0});var ax=function(t,e,n,i,s,o,a){var l=new Qe(this._pt,t,e,0,1,_d,null,s),c=0,h=0,u,d,f,_,g,m,p,x;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=Tr(i)),o&&(x=[n,i],o(x,t,e),n=x[0],i=x[1]),d=n.match(Yl)||[];u=Yl.exec(i);)_=u[0],g=i.substring(c,u.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:_.charAt(1)==="="?zs(m,_)-m:parseFloat(_)-m,m:f&&f<4?Math.round:0},c=Yl.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Fu.test(i)||p)&&(l.e=0),this._pt=l,l},cc=function(t,e,n,i,s,o,a,l,c,h){ve(i)&&(i=i(s||0,t,o));var u=t[e],d=n!=="get"?n:ve(u)?c?t[e.indexOf("set")||!ve(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=ve(u)?c?dx:md:dc,_;if(Ie(i)&&(~i.indexOf("random(")&&(i=Tr(i)),i.charAt(1)==="="&&(_=zs(d,i)+(Ve(d)||0),(_||_===0)&&(i=_))),!h||d!==i||hc)return!isNaN(d*i)&&i!==""?(_=new Qe(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?px:gd,0,f),c&&(_.fp=c),a&&_.modifier(a,this,t),this._pt=_):(!u&&!(e in t)&&Zl(e,i),ax.call(this,t,e,d,i,f,l||cn.stringFilter,c))},lx=function(t,e,n,i,s){if(ve(t)&&(t=Rr(t,s,e,n,i)),!Hn(t)||t.style&&t.nodeType||ze(t)||Lu(t))return Ie(t)?Rr(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Rr(t[a],s,e,n,i);return o},fd=function(t,e,n,i,s,o){var a,l,c,h;if(un[t]&&(a=new un[t]).init(s,a.rawVars?e[t]:lx(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Qe(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Ws))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Ai,hc,uc=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,_=t._dur,g=t._startAt,m=t._targets,p=t.parent,x=p&&p.data==="nested"?p.vars.targets:m,y=t._overwrite==="auto"&&!Gl,v=t.timeline,b=i.easeReverse||u,T,A,C,M,S,L,k,O,z,F,D,W,G;if(v&&(!d||!s)&&(s="none"),t._ease=Ji(s,vr.ease),t._rEase=b&&(Ji(b)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||d&&!i.stagger){if(O=m[0]?Zi(m[0]).harness:0,W=O&&i[O.prop],T=Do(i,Kl),g&&(g._zTime<0&&g.progress(1),e<0&&h&&a&&!f?g.render(-1,!0):g.revert(h&&_?Po:Uv),g._lazy=0),o){if(Ti(t._startAt=be.set(m,dn({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&Ke(l),startAt:null,delay:0,onUpdate:c&&function(){return fn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ue||!a&&!f)&&t._startAt.revert(Po),a&&_&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&_&&!g){if(e&&(a=!1),C=dn({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Ke(l),immediateRender:a,stagger:0,parent:p},T),W&&(C[O.prop]=W),Ti(t._startAt=be.set(m,C)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ue?t._startAt.revert(Po):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,ae,ae);else if(!e)return}for(t._pt=t._ptCache=0,l=_&&Ke(l)||l&&!_,A=0;A<m.length;A++){if(S=m[A],k=S._gsap||tc(m)[A]._gsap,t._ptLookup[A]=F={},Jl[k.id]&&wi.length&&Io(),D=x===m?A:x.indexOf(S),O&&(z=new O).init(S,W||T,t,D,x)!==!1&&(t._pt=M=new Qe(t._pt,S,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(st){F[st]=M}),z.priority&&(L=1)),!O||W)for(C in T)un[C]&&(z=fd(C,T,t,D,S,x))?z.priority&&(L=1):F[C]=M=cc.call(t,S,C,"get",T[C],D,x,0,i.stringFilter);t._op&&t._op[A]&&t.kill(S,t._op[A]),y&&t._pt&&(Ai=t,me.killTweensOf(S,F,t.globalTime(e)),G=!t.parent,Ai=0),t._pt&&l&&(Jl[k.id]=1)}L&&vd(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!G,d&&e<=0&&v.render(Sn,!0,!0)},cx=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return hc=1,t.vars[e]="+=0",uc(t,a),hc=0,l?xr(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=we(n)+Ve(u.e)),u.b&&(u.b=h.s+Ve(u.b))},hx=function(t,e){var n=t[0]?Zi(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Vs({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},ux=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(ze(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Rr=function(t,e,n,i,s){return ve(t)?t.call(e,n,i,s):Ie(t)&&~t.indexOf("random(")?Tr(t):t},ko=Ql+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",pd={};Je(ko+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return pd[r]=1}),ko=ko.split(",");var be=(function(r){Ru(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Mr(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=i.parent||me,x=(ze(n)||Lu(n)?oi(n[0]):"length"in i)?[n]:Tn(n),y,v,b,T,A,C,M,S;if(a._targets=x.length?tc(x):xr("GSAP target "+n+" not found. https://gsap.com",!cn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,_||d||Co(c)||Co(h)){i=a.vars;var L=i.easeReverse||i.yoyoEase;if(y=a.timeline=new je({data:"nested",defaults:g||{},targets:p&&p.data==="nested"?p.vars.targets:x}),y.kill(),y.parent=y._dp=ri(a),y._start=0,d||Co(c)||Co(h)){if(T=x.length,M=d&&Qu(d),Hn(d))for(A in d)~ko.indexOf(A)&&(S||(S={}),S[A]=d[A]);for(v=0;v<T;v++)b=Do(i,pd),b.stagger=0,L&&(b.easeReverse=L),S&&Vs(b,S),C=x[v],b.duration=+Rr(c,ri(a),v,C,x),b.delay=(+Rr(h,ri(a),v,C,x)||0)-a._delay,!d&&T===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),y.to(C,b,M?M(v,C,x):0),y._ease=qt.none;y.duration()?c=h=0:a.timeline=0}else if(_){Mr(dn(y.vars.defaults,{ease:"none"})),y._ease=Ji(_.ease||i.ease||"none");var k=0,O,z,F;if(ze(_))_.forEach(function(D){return y.to(x,D,">")}),y.duration();else{b={};for(A in _)A==="ease"||A==="easeEach"||ux(A,_[A],b,_.easeEach);for(A in b)for(O=b[A].sort(function(D,W){return D.t-W.t}),k=0,v=0;v<O.length;v++)z=O[v],F={ease:z.e,duration:(z.t-(v?O[v-1].t:0))/100*c},F[A]=z.v,y.to(x,F,k),k+=F.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return f===!0&&!Gl&&(Ai=ri(a),me.killTweensOf(x),Ai=0),Xn(p,ri(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!_&&a._start===ge(p._time)&&Ke(u)&&Vv(ri(a))&&p.data!=="nested")&&(a._tTime=-ae,a.render(Math.max(0,-h)||0)),m&&$u(ri(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-ae&&!h?l:i<ae?0:i,d,f,_,g,m,p,x,y;if(!c)Hv(this,i,s,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,s,o);if(d=ge(u%g),u===l?(_=this._repeat,d=c):(m=ge(u/g),_=~~m,_&&_===m?(d=c,_--):d>c&&(d=c)),p=this._yoyo&&_&1,p&&(d=c-d),m=Gs(this._tTime,g),d===a&&!o&&this._initted&&_===m)return this._tTime=u,this;_!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(ge(g*_),!0).invalidate()._lock=0)}if(!this._initted){if(Zu(this,h?i:d,o,s,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var v=d<a;if(v!==this._inv){var b=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(v?-1:1)/b:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(d/c);if(this._from&&(this.ratio=x=1-x),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!s&&!m&&(fn(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(x,f.d),f=f._next;y&&y.render(i<0?i:y._dur*y._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&nc(this,i,s,o),fn(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&fn(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&nc(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Ti(this,1),!s&&!(h&&!a)&&(u||a||p)&&(fn(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){Ar||pn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||uc(this,c),h=this._ease(c/this._dur),cx(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(Oo(this,0),this.parent||Xu(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Er(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ue),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Ai&&Ai.vars.overwrite!==!0)._first||Er(this),this.parent&&o!==this.timeline.totalDuration()&&Hs(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Tn(i):a,c=this._ptLookup,h=this._pt,u,d,f,_,g,m,p;if((!s||s==="all")&&kv(a,l))return s==="all"&&(this._pt=0),Er(this);for(u=this._op=this._op||[],s!=="all"&&(Ie(s)&&(g={},Je(s,function(x){return g[x]=1}),s=g),s=hx(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(u[p]=s,_=d,f={}):(f=u[p]=u[p]||{},_=s);for(g in _)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Fo(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&Er(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Sr(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Sr(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return me.killTweensOf(i,s,o)},t})(Cr);dn(be.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),Je("staggerTo,staggerFrom,staggerFromTo",function(r){be[r]=function(){var t=new je,e=ic.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var dc=function(t,e,n){return t[e]=n},md=function(t,e,n){return t[e](n)},dx=function(t,e,n,i){return t[e](i.fp,n)},fx=function(t,e,n){return t.setAttribute(e,n)},fc=function(t,e){return ve(t[e])?md:Wl(t[e])&&t.setAttribute?fx:dc},gd=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},px=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},_d=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},pc=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},mx=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},gx=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Fo(this,e,"_pt"):e.dep||(n=1),e=i;return!n},_x=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},vd=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Qe=(function(){function r(e,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||gd,this.d=l||this,this.set=c||dc,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=_x,this.m=n,this.mt=s,this.tween=i},r})();Je(Ql+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Kl[r]=1}),hn.TweenMax=hn.TweenLite=be,hn.TimelineLite=hn.TimelineMax=je,me=new je({sortChildren:!1,defaults:vr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),cn.stringFilter=hd;var Qi=[],zo={},vx=[],xd=0,xx=0,mc=function(t){return(zo[t]||vx).map(function(e){return e()})},Pr=function(){var t=Date.now(),e=[];t-xd>2&&(mc("matchMediaInit"),Qi.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Wn.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),mc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),xd=t,mc("matchMedia"))},yd=(function(){function r(e,n){this.selector=n&&sc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=xx++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){ve(n)&&(s=i,i=n,n=ve);var o=this,a=function(){var c=ue,h=o.selector,u;return c&&c!==o&&c.data.push(o),s&&(o.selector=sc(s)),ue=o,u=i.apply(o,arguments),ve(u)&&o._r.push(u),ue=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===ve?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=ue;ue=null,n(this),ue=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof be&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof je?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof be)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Qi.length;o--;)Qi[o].id===this.id&&Qi.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Pr):a.removeEventListener("change",Pr)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),yx=(function(){function r(e){this.contexts=[],this.scope=e,ue&&ue.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Hn(n)||(n={matches:n});var o=new yd(0,s||this.scope),a=o.conditions={},l,c,h;ue&&!o.selector&&(o.selector=ue.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Wn.matchMedia(n[c]),l&&(Qi.indexOf(o)<0&&Qi.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Pr):l.addEventListener("change",Pr),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Vo={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return od(i)})},timeline:function(t){return new je(t)},getTweensOf:function(t,e){return me.getTweensOf(t,e)},getProperty:function(t,e,n,i){Ie(t)&&(t=Tn(t)[0]);var s=Zi(t||{}).get,o=n?Hu:Gu;return n==="native"&&(n=""),t&&(e?o((un[e]&&un[e].get||s)(t,e,n,i)):function(a,l,c){return o((un[a]&&un[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Tn(t),t.length>1){var i=t.map(function(h){return tn.quickSetter(h,e,n)}),s=i.length;return function(h){for(var u=s;u--;)i[u](h)}}t=t[0]||{};var o=un[e],a=Zi(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Ws._pt=0,u.init(t,n?h+n:h,Ws,0,[t]),u.render(1,u),Ws._pt&&pc(1,Ws)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,s=tn.to(t,dn((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return me.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Ji(t.ease,vr.ease)),Wu(vr,t||{})},config:function(t){return Wu(cn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!un[a]&&!hn[a]&&xr(e+" effect requires "+a+" plugin.")}),jl[e]=function(a,l,c){return n(Tn(a),dn(l||{},s),c)},o&&(je.prototype[e]=function(a,l,c){return this.add(jl[e](a,Hn(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){qt[t]=Ji(e)},parseEase:function(t,e){return arguments.length?Ji(t,e):qt},getById:function(t){return me.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new je(t),i,s;for(n.smoothChildTiming=Ke(t.smoothChildTiming),me.remove(n),n._dp=0,n._time=n._tTime=me._time,i=me._first;i;)s=i._next,(e||!(!i._dur&&i instanceof be&&i.vars.onComplete===i._targets[0]))&&Xn(n,i,i._start-i._delay),i=s;return Xn(me,n,0),n},context:function(t,e){return t?new yd(t,e):ue},matchMedia:function(t){return new yx(t)},matchMediaRefresh:function(){return Qi.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Pr()},addEventListener:function(t,e){var n=zo[t]||(zo[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=zo[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Jv,wrapYoyo:jv,distribute:Qu,random:ed,snap:td,normalize:Kv,getUnit:Ve,clamp:Yv,splitColor:ad,toArray:Tn,selector:sc,mapRange:id,pipe:$v,unitize:Zv,interpolate:Qv,shuffle:ju},install:Nu,effects:jl,ticker:pn,updateRoot:je.updateRoot,plugins:un,globalTimeline:me,core:{PropTween:Qe,globals:Ou,Tween:be,Timeline:je,Animation:Cr,getCache:Zi,_removeLinkedListItem:Fo,reverting:function(){return Ue},context:function(t){return t&&ue&&(ue.data.push(t),t._ctx=ue),ue},suppressOverwrites:function(t){return Gl=t}}};Je("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Vo[r]=be[r]}),pn.add(je.updateRoot),Ws=Vo.to({},{duration:0});var Mx=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Sx=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Mx(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},gc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(Ie(s)&&(l={},Je(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}Sx(a,s)}}}},tn=Vo.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Ue?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},gc("roundProps",rc),gc("modifiers"),gc("snap",td))||Vo;be.version=je.version=tn.version="3.15.1",Uu=1,Xl()&&Xs(),qt.Power0,qt.Power1,qt.Power2,qt.Power3,qt.Power4,qt.Linear,qt.Quad,qt.Cubic,qt.Quart,qt.Quint,qt.Strong,qt.Elastic,qt.Back,qt.SteppedEase,qt.Bounce,qt.Sine,qt.Expo,qt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Md,Ci,Ys,_c,ts,Sd,vc,Tx=function(){return typeof window<"u"},ai={},es=180/Math.PI,qs=Math.PI/180,$s=Math.atan2,wd=1e8,xc=/([A-Z])/g,Ex=/(left|right|width|margin|padding|x)/i,bx=/[\s,\(]\S/,Yn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},yc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Ax=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Cx=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Rx=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Px=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Td=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Ed=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Lx=function(t,e,n){return t.style[e]=n},Ix=function(t,e,n){return t.style.setProperty(e,n)},Dx=function(t,e,n){return t._gsap[e]=n},Fx=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Ux=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},Nx=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},_e="transform",en=_e+"Origin",Ox=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in ai&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Yn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=li(i,a)}):this.tfm[t]=o.x?o[t]:li(i,t),t===en&&(this.tfm.zOrigin=o.zOrigin);else return Yn.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(_e)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(en,e,"")),t=_e}(s||e)&&this.props.push(t,e,s[t])},bd=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Bx=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(xc,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=vc(),(!s||!s.isStart)&&!n[_e]&&(bd(n),i.zOrigin&&n[en]&&(n[en]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Ad=function(t,e){var n={target:t,props:[],revert:Bx,save:Ox};return t._gsap||tn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Cd,Mc=function(t,e){var n=Ci.createElementNS?Ci.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Ci.createElement(t);return n&&n.style?n:Ci.createElement(t)},mn=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(xc,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,Zs(e)||e,1)||""},Rd="O,Moz,ms,Ms,Webkit".split(","),Zs=function(t,e,n){var i=e||ts,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Rd[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Rd[o]:"")+t},Sc=function(){Tx()&&window.document&&(Md=window,Ci=Md.document,Ys=Ci.documentElement,ts=Mc("div")||{style:{}},Mc("div"),_e=Zs(_e),en=_e+"Origin",ts.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Cd=!!Zs("perspective"),vc=tn.core.reverting,_c=1)},Pd=function(t){var e=t.ownerSVGElement,n=Mc("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Ys.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Ys.removeChild(n),s},Ld=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Id=function(t){var e,n;try{e=t.getBBox()}catch{e=Pd(t),n=1}return e&&(e.width||e.height)||n||(e=Pd(t)),e&&!e.width&&!e.x&&!e.y?{x:+Ld(t,["x","cx","x1"])||0,y:+Ld(t,["y","cy","y1"])||0,width:0,height:0}:e},Dd=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Id(t))},Ri=function(t,e){if(e){var n=t.style,i;e in ai&&e!==en&&(e=_e),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(xc,"-$1").toLowerCase())):n.removeAttribute(e)}},Pi=function(t,e,n,i,s,o){var a=new Qe(t._pt,e,n,0,1,o?Ed:Td);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},Fd={deg:1,rad:1,turn:1},kx={grid:1,flex:1},Li=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=ts.style,l=Ex.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=i==="px",f=i==="%",_,g,m,p;if(i===o||!s||Fd[i]||Fd[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),p=t.getCTM&&Dd(t),(f||o==="%")&&(ai[e]||~e.indexOf("adius")))return _=p?t.getBBox()[l?"width":"height"]:t[h],we(f?s/_*u:s/100*_);if(a[l?"width":"height"]=u+(d?o:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===Ci||!g.appendChild)&&(g=Ci.body),m=g._gsap,m&&f&&m.width&&l&&m.time===pn.time&&!m.uncache)return we(s/m.width*u);if(f&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=u+i,_=t[h],x?t.style[e]=x:Ri(t,e)}else(f||o==="%")&&!kx[mn(g,"display")]&&(a.position=mn(t,"position")),g===t&&(a.position="static"),g.appendChild(ts),_=ts[h],g.removeChild(ts),a.position="absolute";return l&&f&&(m=Zi(g),m.time=pn.time,m.width=g[h]),we(d?_*s/u:_&&s?u/_*s:0)},li=function(t,e,n,i){var s;return _c||Sc(),e in Yn&&e!=="transform"&&(e=Yn[e],~e.indexOf(",")&&(e=e.split(",")[0])),ai[e]&&e!=="transform"?(s=Ir(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Ho(mn(t,en))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Go[e]&&Go[e](t,e,n)||mn(t,e)||zu(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Li(t,e,s,n)+n:s},zx=function(t,e,n,i){if(!n||n==="none"){var s=Zs(e,t,1),o=s&&mn(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=mn(t,"borderTopColor"))}var a=new Qe(this._pt,t.style,e,0,1,_d),l=0,c=0,h,u,d,f,_,g,m,p,x,y,v,b;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=mn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=mn(t,e)||i,g?t.style[e]=g:Ri(t,e)),h=[n,i],hd(h),n=h[0],i=h[1],d=n.match(ks)||[],b=i.match(ks)||[],b.length){for(;u=ks.exec(i);)m=u[0],x=i.substring(l,u.index),_?_=(_+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(_=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,v=g.substr((f+"").length),m.charAt(1)==="="&&(m=zs(f,m)+v),p=parseFloat(m),y=m.substr((p+"").length),l=ks.lastIndex-y.length,y||(y=y||cn.units[e]||v,l===i.length&&(i+=y,a.e+=y)),v!==y&&(f=Li(t,e,g,y)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:f,c:p-f,m:_&&_<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Ed:Td;return Fu.test(i)&&(a.e=0),this._pt=a,a},Ud={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Vx=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Ud[n]||n,e[1]=Ud[i]||i,e.join(" ")},Gx=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],ai[a]&&(l=1,a=a==="transformOrigin"?en:_e),Ri(n,a);l&&(Ri(n,_e),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ir(n,1),o.uncache=1,bd(i)))}},Go={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Qe(t._pt,e,n,0,0,Gx);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Lr=[1,0,0,1,0,0],Nd={},Od=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Bd=function(t){var e=mn(t,_e);return Od(e)?Lr:e.substr(7).match(Du).map(we)},wc=function(t,e){var n=t._gsap||Zi(t),i=t.style,s=Bd(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Lr:s):(s===Lr&&!t.offsetParent&&t!==Ys&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Ys.appendChild(t)),s=Bd(t),l?i.display=l:Ri(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Ys.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Tc=function(t,e,n,i,s,o){var a=t._gsap,l=s||wc(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],_=l[1],g=l[2],m=l[3],p=l[4],x=l[5],y=e.split(" "),v=parseFloat(y[0])||0,b=parseFloat(y[1])||0,T,A,C,M;n?l!==Lr&&(A=f*m-_*g)&&(C=v*(m/A)+b*(-g/A)+(g*x-m*p)/A,M=v*(-_/A)+b*(f/A)-(f*x-_*p)/A,v=C,b=M):(T=Id(t),v=T.x+(~y[0].indexOf("%")?v/100*T.width:v),b=T.y+(~(y[1]||y[0]).indexOf("%")?b/100*T.height:b)),i||i!==!1&&a.smooth?(p=v-c,x=b-h,a.xOffset=u+(p*f+x*g)-p,a.yOffset=d+(p*_+x*m)-x):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=b,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[en]="0px 0px",o&&(Pi(o,a,"xOrigin",c,v),Pi(o,a,"yOrigin",h,b),Pi(o,a,"xOffset",u,a.xOffset),Pi(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+b)},Ir=function(t,e){var n=t._gsap||new dd(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=mn(t,en)||"0",h,u,d,f,_,g,m,p,x,y,v,b,T,A,C,M,S,L,k,O,z,F,D,W,G,st,ht,vt,Lt,Kt,$,rt;return h=u=d=g=m=p=x=y=v=0,f=_=1,n.svg=!!(t.getCTM&&Dd(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[_e]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[_e]!=="none"?l[_e]:"")),i.scale=i.rotate=i.translate="none"),A=wc(t,n.svg),n.svg&&(n.uncache?(G=t.getBBox(),c=n.xOrigin-G.x+"px "+(n.yOrigin-G.y)+"px",W=""):W=!e&&t.getAttribute("data-svg-origin"),Tc(t,W||c,!!W||n.originIsAbsolute,n.smooth!==!1,A)),b=n.xOrigin||0,T=n.yOrigin||0,A!==Lr&&(L=A[0],k=A[1],O=A[2],z=A[3],h=F=A[4],u=D=A[5],A.length===6?(f=Math.sqrt(L*L+k*k),_=Math.sqrt(z*z+O*O),g=L||k?$s(k,L)*es:0,x=O||z?$s(O,z)*es+g:0,x&&(_*=Math.abs(Math.cos(x*qs))),n.svg&&(h-=b-(b*L+T*O),u-=T-(b*k+T*z))):(rt=A[6],Kt=A[7],ht=A[8],vt=A[9],Lt=A[10],$=A[11],h=A[12],u=A[13],d=A[14],C=$s(rt,Lt),m=C*es,C&&(M=Math.cos(-C),S=Math.sin(-C),W=F*M+ht*S,G=D*M+vt*S,st=rt*M+Lt*S,ht=F*-S+ht*M,vt=D*-S+vt*M,Lt=rt*-S+Lt*M,$=Kt*-S+$*M,F=W,D=G,rt=st),C=$s(-O,Lt),p=C*es,C&&(M=Math.cos(-C),S=Math.sin(-C),W=L*M-ht*S,G=k*M-vt*S,st=O*M-Lt*S,$=z*S+$*M,L=W,k=G,O=st),C=$s(k,L),g=C*es,C&&(M=Math.cos(C),S=Math.sin(C),W=L*M+k*S,G=F*M+D*S,k=k*M-L*S,D=D*M-F*S,L=W,F=G),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=we(Math.sqrt(L*L+k*k+O*O)),_=we(Math.sqrt(D*D+rt*rt)),C=$s(F,D),x=Math.abs(C)>2e-4?C*es:0,v=$?1/($<0?-$:$):0),n.svg&&(W=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Od(mn(t,_e)),W&&t.setAttribute("transform",W))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(f*=-1,x+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=we(f),n.scaleY=we(_),n.rotation=we(g)+a,n.rotationX=we(m)+a,n.rotationY=we(p)+a,n.skewX=x+a,n.skewY=y+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[en]=Ho(c)),n.xOffset=n.yOffset=0,n.force3D=cn.force3D,n.renderTransform=n.svg?Wx:Cd?kd:Hx,n.uncache=0,n},Ho=function(t){return(t=t.split(" "))[0]+" "+t[1]},Ec=function(t,e,n){var i=Ve(e);return we(parseFloat(e)+parseFloat(Li(t,"x",n+"px",i)))+i},Hx=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,kd(t,e)},ns="0deg",Dr="0px",is=") ",kd=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,x=n.target,y=n.zOrigin,v="",b=p==="auto"&&t&&t!==1||p===!0;if(y&&(u!==ns||h!==ns)){var T=parseFloat(h)*qs,A=Math.sin(T),C=Math.cos(T),M;T=parseFloat(u)*qs,M=Math.cos(T),o=Ec(x,o,A*M*-y),a=Ec(x,a,-Math.sin(T)*-y),l=Ec(x,l,C*M*-y+y)}m!==Dr&&(v+="perspective("+m+is),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(b||o!==Dr||a!==Dr||l!==Dr)&&(v+=l!==Dr||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+is),c!==ns&&(v+="rotate("+c+is),h!==ns&&(v+="rotateY("+h+is),u!==ns&&(v+="rotateX("+u+is),(d!==ns||f!==ns)&&(v+="skew("+d+", "+f+is),(_!==1||g!==1)&&(v+="scale("+_+", "+g+is),x.style[_e]=v||"translate(0, 0)"},Wx=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,x=n.forceCSS,y=parseFloat(o),v=parseFloat(a),b,T,A,C,M;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=qs,c*=qs,b=Math.cos(l)*u,T=Math.sin(l)*u,A=Math.sin(l-c)*-d,C=Math.cos(l-c)*d,c&&(h*=qs,M=Math.tan(c-h),M=Math.sqrt(1+M*M),A*=M,C*=M,h&&(M=Math.tan(h),M=Math.sqrt(1+M*M),b*=M,T*=M)),b=we(b),T=we(T),A=we(A),C=we(C)):(b=u,C=d,T=A=0),(y&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(y=Li(f,"x",o,"px"),v=Li(f,"y",a,"px")),(_||g||m||p)&&(y=we(y+_-(_*b+g*A)+m),v=we(v+g-(_*T+g*C)+p)),(i||s)&&(M=f.getBBox(),y=we(y+i/100*M.width),v=we(v+s/100*M.height)),M="matrix("+b+","+T+","+A+","+C+","+y+","+v+")",f.setAttribute("transform",M),x&&(f.style[_e]=M)},Xx=function(t,e,n,i,s){var o=360,a=Ie(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?es:1),c=l-i,h=i+c+"deg",u,d;return a&&(u=s.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*wd)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*wd)%o-~~(c/o)*o)),t._pt=d=new Qe(t._pt,e,n,i,c,Ax),d.e=h,d.u="deg",t._props.push(n),d},zd=function(t,e){for(var n in e)t[n]=e[n];return t},Yx=function(t,e,n){var i=zd({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[_e]=e,a=Ir(n,1),Ri(n,_e),n.setAttribute("transform",c)):(c=getComputedStyle(n)[_e],o[_e]=e,a=Ir(n,1),o[_e]=c);for(l in ai)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(f=Ve(c),_=Ve(h),u=f!==_?Li(n,l,c,_):parseFloat(c),d=parseFloat(h),t._pt=new Qe(t._pt,a,l,u,d-u,yc),t._pt.u=_||0,t._props.push(l));zd(a,i)};Je("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});Go[t>1?"border"+r:r]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(_){return li(a,_,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(_,g){return f[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,u)}});var Vd={name:"css",register:Sc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,_,g,m,p,x,y,v,b,T,A,C,M;_c||Sc(),this.styles=this.styles||Ad(t),C=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(un[g]&&fd(g,e,n,i,t,s)))){if(f=typeof h,_=Go[g],f==="function"&&(h=h.call(n,i,t,s),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=Tr(h)),_)_(this,t,g,h,n)&&(A=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",bi.lastIndex=0,bi.test(c)||(m=Ve(c),p=Ve(h),p?m!==p&&(c=Li(t,g,c,p)+p):m&&(h+=m)),this.add(a,"setProperty",c,h,i,s,0,0,g),o.push(g),C.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],Ie(c)&&~c.indexOf("random(")&&(c=Tr(c)),Ve(c+"")||c==="auto"||(c+=cn.units[g]||Ve(li(t,g))||""),(c+"").charAt(1)==="="&&(c=li(t,g))):c=li(t,g),d=parseFloat(c),x=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),u=parseFloat(h),g in Yn&&(g==="autoAlpha"&&(d===1&&li(t,"visibility")==="hidden"&&u&&(d=0),C.push("visibility",0,a.visibility),Pi(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=Yn[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in ai,y){if(this.styles.save(g),M=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=mn(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var S=t.style.perspective;t.style.perspective=h,h=mn(t,"perspective"),S?t.style.perspective=S:Ri(t,"perspective")}u=parseFloat(h)}if(v||(b=t._gsap,b.renderTransform&&!e.parseTransform||Ir(t,e.parseTransform),T=e.smoothOrigin!==!1&&b.smooth,v=this._pt=new Qe(this._pt,a,_e,0,1,b.renderTransform,b,0,-1),v.dep=1),g==="scale")this._pt=new Qe(this._pt,b,"scaleY",b.scaleY,(x?zs(b.scaleY,x+u):u)-b.scaleY||0,yc),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){C.push(en,0,a[en]),h=Vx(h),b.svg?Tc(t,h,0,T,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==b.zOrigin&&Pi(this,b,"zOrigin",b.zOrigin,p),Pi(this,a,g,Ho(c),Ho(h)));continue}else if(g==="svgOrigin"){Tc(t,h,1,T,0,this);continue}else if(g in Nd){Xx(this,b,g,d,x?zs(d,x+h):h);continue}else if(g==="smoothOrigin"){Pi(this,b,"smooth",b.smooth,h);continue}else if(g==="force3D"){b[g]=h;continue}else if(g==="transform"){Yx(this,h,t);continue}}else g in a||(g=Zs(g)||g);if(y||(u||u===0)&&(d||d===0)&&!bx.test(h)&&g in a)m=(c+"").substr((d+"").length),u||(u=0),p=Ve(h)||(g in cn.units?cn.units[g]:m),m!==p&&(d=Li(t,g,c,p)),this._pt=new Qe(this._pt,y?b:a,g,d,(x?zs(d,x+u):u)-d,!y&&(p==="px"||g==="zIndex")&&e.autoRound!==!1?Px:yc),this._pt.u=p||0,y&&M!==h?(this._pt.b=c,this._pt.e=M,this._pt.r=Rx):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=Cx);else if(g in a)zx.call(this,t,g,c,x?x+h:h);else if(g in t)this.add(t,g,c||t[g],x?x+h:h,i,s);else if(g!=="parseTransform"){Zl(g,h);continue}y||(g in a?C.push(g,0,a[g]):typeof t[g]=="function"?C.push(g,2,t[g]()):C.push(g,1,c||t[g])),o.push(g)}}A&&vd(this)},render:function(t,e){if(e.tween._time||!vc())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:li,aliases:Yn,getSetter:function(t,e,n){var i=Yn[e];return i&&i.indexOf(",")<0&&(e=i),e in ai&&e!==en&&(t._gsap.x||li(t,"x"))?n&&Sd===n?e==="scale"?Fx:Dx:(Sd=n||{})&&(e==="scale"?Ux:Nx):t.style&&!Wl(t.style[e])?Lx:~e.indexOf("-")?Ix:fc(t,e)},core:{_removeProperty:Ri,_getMatrix:wc}};tn.utils.checkPrefix=Zs,tn.core.getStyleSaver=Ad,(function(r,t,e,n){var i=Je(r+","+t+","+e,function(s){ai[s]=1});Je(t,function(s){cn.units[s]="deg",Nd[s]=1}),Yn[i[13]]=r+","+t,Je(n,function(s){var o=s.split(":");Yn[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY"),Je("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){cn.units[r]="px"}),tn.registerPlugin(Vd);var Te=tn.registerPlugin(Vd)||tn;Te.core.Tween;const ci=[{id:"cola_can",name:"冰爽可乐",category:"drink",shape:"can",primaryColor:"#E53935",secondaryColor:"#FFFFFF",accentColor:"#B71C1C",labelText:"COLA",unlockZone:0},{id:"lemon_soda",name:"青柠汽水",category:"drink",shape:"can",primaryColor:"#2EBD59",secondaryColor:"#FFF59D",accentColor:"#1B5E20",labelText:"LIME",unlockZone:0},{id:"mineral_water",name:"冰川矿泉水",category:"drink",shape:"bottle",primaryColor:"#29B6F6",secondaryColor:"#E1F5FE",accentColor:"#0277BD",labelText:"AQUA",unlockZone:0},{id:"orange_juice",name:"鲜榨橙汁",category:"drink",shape:"bottle",primaryColor:"#FF9800",secondaryColor:"#FFF3E0",accentColor:"#E65100",labelText:"JUICE",unlockZone:0},{id:"fresh_milk",name:"醇香鲜奶",category:"drink",shape:"carton",primaryColor:"#1E88E5",secondaryColor:"#FFFFFF",accentColor:"#90CAF9",labelText:"MILK",unlockZone:0},{id:"strawberry_milk",name:"草莓牛奶",category:"drink",shape:"carton",primaryColor:"#F06292",secondaryColor:"#FFF0F5",accentColor:"#AD1457",labelText:"BERRY",unlockZone:0},{id:"boba_tea",name:"黑糖珍珠奶茶",category:"drink",shape:"bobaCup",primaryColor:"#D7A86E",secondaryColor:"#4E342E",accentColor:"#FFAB91",labelText:"BOBA",unlockZone:0},{id:"energy_drink",name:"元气能量饮",category:"drink",shape:"energyCan",primaryColor:"#7B1FA2",secondaryColor:"#E040FB",accentColor:"#FFD600",labelText:"VOLT",unlockZone:0},{id:"potato_chips",name:"番茄薯片筒",category:"snack",shape:"chipTube",primaryColor:"#F4511E",secondaryColor:"#FFE082",accentColor:"#BF360C",labelText:"CHIPS",unlockZone:0},{id:"seaweed_chips",name:"海苔脆片袋",category:"snack",shape:"bag",primaryColor:"#00897B",secondaryColor:"#B2DFDB",accentColor:"#004D40",labelText:"CRISPY",unlockZone:0},{id:"butter_cookies",name:"黄油曲奇盒",category:"snack",shape:"cookieBox",primaryColor:"#1565C0",secondaryColor:"#FFD54F",accentColor:"#0D47A1",labelText:"COOKIE",unlockZone:0},{id:"cup_noodle",name:"豚骨拉面杯",category:"snack",shape:"cupNoodle",primaryColor:"#FFCA28",secondaryColor:"#D84315",accentColor:"#FFFFFF",labelText:"RAMEN",unlockZone:0},{id:"croissant",name:"法式牛角包",category:"bakery",shape:"croissant",primaryColor:"#E09F3E",secondaryColor:"#F6D08A",accentColor:"#9E5A14",labelText:"BREAD",unlockZone:1},{id:"pink_donut",name:"草莓甜甜圈",category:"bakery",shape:"donut",primaryColor:"#EC407A",secondaryColor:"#F2C185",accentColor:"#FFF176",labelText:"DONUT",unlockZone:1},{id:"choco_cupcake",name:"奶油纸杯蛋糕",category:"bakery",shape:"cupcake",primaryColor:"#8D6E63",secondaryColor:"#FFF8E1",accentColor:"#E53935",labelText:"CAKE",unlockZone:1},{id:"french_baguette",name:"香脆法棍",category:"bakery",shape:"baguette",primaryColor:"#D48C38",secondaryColor:"#FBE3B5",accentColor:"#8C4E12",labelText:"LOAF",unlockZone:1},{id:"berry_cake",name:"草莓千层切件",category:"bakery",shape:"cakeSlice",primaryColor:"#FFF3E0",secondaryColor:"#FF5252",accentColor:"#F48FB1",labelText:"SLICE",unlockZone:1},{id:"latte_coffee",name:"现磨拿铁",category:"bakery",shape:"coffeeCup",primaryColor:"#6D4C41",secondaryColor:"#D7CCC8",accentColor:"#FFFFFF",labelText:"CAFE",unlockZone:1},{id:"watermelon",name:"冰镇西瓜块",category:"fruit",shape:"watermelon",primaryColor:"#FF4757",secondaryColor:"#2ED573",accentColor:"#1E272E",labelText:"MELON",unlockZone:2},{id:"red_apple",name:"红富士苹果",category:"fruit",shape:"apple",primaryColor:"#E53935",secondaryColor:"#66BB6A",accentColor:"#6D4C41",labelText:"APPLE",unlockZone:2},{id:"sweet_banana",name:"帝王香蕉",category:"fruit",shape:"banana",primaryColor:"#FFD600",secondaryColor:"#FFF59D",accentColor:"#795548",labelText:"BANANA",unlockZone:2},{id:"navel_orange",name:"赣南脐橙",category:"fruit",shape:"orange",primaryColor:"#FB8C00",secondaryColor:"#43A047",accentColor:"#FFE0B2",labelText:"ORANGE",unlockZone:2},{id:"golden_pineapple",name:"金钻凤梨",category:"fruit",shape:"pineapple",primaryColor:"#FBC02D",secondaryColor:"#2E7D32",accentColor:"#E65100",labelText:"PINE",unlockZone:2},{id:"kyoho_grape",name:"巨峰葡萄",category:"fruit",shape:"grape",primaryColor:"#7E57C2",secondaryColor:"#43A047",accentColor:"#B39DDB",labelText:"GRAPE",unlockZone:2},{id:"cheddar_cheese",name:"车达芝士块",category:"daily",shape:"cheese",primaryColor:"#FFB300",secondaryColor:"#FFE082",accentColor:"#FF6F00",labelText:"CHEESE",unlockZone:3},{id:"vanilla_cone",name:"香草甜筒",category:"daily",shape:"iceCream",primaryColor:"#F48FB1",secondaryColor:"#D7A86E",accentColor:"#FFFDE7",labelText:"ICE",unlockZone:3},{id:"berry_jam",name:"蓝莓果酱罐",category:"daily",shape:"jamJar",primaryColor:"#5C6BC0",secondaryColor:"#E53935",accentColor:"#FFFFFF",labelText:"JAM",unlockZone:3},{id:"mint_shampoo",name:"清凉洗发露",category:"daily",shape:"shampoo",primaryColor:"#26C6DA",secondaryColor:"#FFFFFF",accentColor:"#00838F",labelText:"WASH",unlockZone:3},{id:"laundry_detergent",name:"薰衣草洗衣液",category:"daily",shape:"detergent",primaryColor:"#AB47BC",secondaryColor:"#F3E5F5",accentColor:"#FFCA28",labelText:"CLEAN",unlockZone:3},{id:"soft_tissue",name:"柔润抽纸盒",category:"daily",shape:"tissueBox",primaryColor:"#42A5F5",secondaryColor:"#FFFFFF",accentColor:"#1565C0",labelText:"SOFT",unlockZone:3}],qx=new Map(ci.map(r=>[r.id,r]));function $x(r){return qx.get(r)??ci[0]}function Zx(r,t=30){const e=new Set(r),n=ci.filter(s=>e.has(s.unlockZone));if(n.length>=t)return n;const i=ci.filter(s=>!e.has(s.unlockZone));return[...n,...i.slice(0,Math.max(0,t-n.length))]}function qn(r,t){const e=globalThis;let n;return e.wx&&typeof e.wx.createCanvas=="function"?n=e.wx.createCanvas():n=document.createElement("canvas"),n.width=r,n.height=t,n}class Kx{constructor(){Z(this,"textureCache",new Map);Z(this,"materialCache",new Map);Z(this,"gltfCache",new Map);Z(this,"bottleLatheGeo");Z(this,"metalMat",new Mn({color:14476524,metalness:.92,roughness:.16,clearcoat:.5,envMapIntensity:1.4}));Z(this,"whiteGlossMat",new Mn({color:16710388,roughness:.22,metalness:.02,clearcoat:.55,clearcoatRoughness:.16}));Z(this,"darkMat",new Mn({color:2365974,roughness:.35,clearcoat:.3}));Z(this,"iceMaterial");Z(this,"mysteryBoxMat");Z(this,"contactShadowMat");Z(this,"contactShadowGeo",new zn(.56,.48));const t=[new et(0,0),new et(.16,0),new et(.175,.05),new et(.16,.21),new et(.174,.37),new et(.15,.47),new et(.072,.56),new et(.068,.62),new et(0,.62)];this.bottleLatheGeo=new mo(t,28),this.iceMaterial=new Mn({color:5227511,map:this.createIceTexture(),transparent:!0,opacity:.72,roughness:.08,metalness:.08,clearcoat:1,clearcoatRoughness:.05,emissive:new Xt(166097),emissiveIntensity:.28,envMapIntensity:1.6}),this.mysteryBoxMat=new Mn({map:this.createMysteryTexture(),roughness:.22,metalness:.14,clearcoat:.7}),this.contactShadowMat=new De({map:this.createContactShadowTexture(),transparent:!0,opacity:.55,depthWrite:!1})}registerExternalModel(t,e){this.gltfCache.set(t,e)}createContactShadow(){const t=new X(this.contactShadowGeo,this.contactShadowMat);return t.rotation.x=-Math.PI/2,t.position.y=.006,t.name="contact_shadow",t}createItemMesh(t,e=!1){const n=$x(t),i=new Fe;i.name=`item_${n.id}`;const s=this.gltfCache.get(n.id);return s?i.add(s.clone(!0)):this.buildProceduralShape(i,n),i.scale.setScalar(1.16),i.traverse(o=>{o instanceof X&&(o.castShadow=!e,o.receiveShadow=!0)}),e?this.applyDimmedTint(i,!0):i.add(this.createContactShadow()),i}createMysteryMesh(t=!1){const e=new Fe,n=new X(new zt(.48,.54,.48),this.mysteryBoxMat);n.position.y=.27,e.add(n);const i=this.getPBRMat("#FFCA28",.2,.45,.7),s=new X(new zt(.51,.56,.09),i);s.position.y=.27;const o=new X(new zt(.09,.56,.51),i);o.position.y=.27,e.add(s,o);const a=new X(new Vn(.088,.032,10,18),i);a.position.set(-.075,.58,0),a.rotation.z=.42;const l=a.clone();return l.position.x=.075,l.rotation.z=-.42,e.add(a,l),e.scale.setScalar(1.12),t?this.applyDimmedTint(e,!0):e.add(this.createContactShadow()),e}createIceOverlay(){const t=new Fe;t.name="ice_overlay";const e=new X(new zt(.56,.72,.52),this.iceMaterial);e.position.y=.36;const n=new Up(new Zp(new zt(.565,.725,.525)),new Rh({color:14808574,transparent:!0,opacity:.9}));return n.position.y=.36,t.add(e,n),t}applyDimmedTint(t,e){t.traverse(n=>{if(n instanceof X&&n.name!=="ice_overlay"&&n.name!=="contact_shadow"){const i=n.material;if(i instanceof Ze)if(n.userData.baseMat||(n.userData.baseMat=i),e){if(!n.userData.dimMat){const s=n.userData.baseMat.clone();s.color.multiplyScalar(.16),s.emissive.setHex(328456),s.roughness=.98,s.envMapIntensity=.04,n.userData.dimMat=s}n.material=n.userData.dimMat}else n.material=n.userData.baseMat}})}getPBRMat(t,e=.28,n=.06,i=.35,s=1){const o=`pbr_${t}_${e}_${n}_${i}_${s}`;let a=this.materialCache.get(o);return a||(a=new Mn({color:new Xt(t),roughness:e,metalness:n,clearcoat:i,clearcoatRoughness:Math.min(.35,e*.55),transparent:s<.99,opacity:s,envMapIntensity:1.1}),this.materialCache.set(o,a)),a}getLabelMat(t,e="can",n=.15,i=.22,s=.65){const o=`lbl_${t.id}_${e}_${n}`;let a=this.materialCache.get(o);if(!a){const l=this.createIllustratedLabel(t,e);a=new Mn({map:l,roughness:i,metalness:n,clearcoat:s,clearcoatRoughness:.14,envMapIntensity:1.15}),this.materialCache.set(o,a)}return a}createContactShadowTexture(){const t=qn(128,128),e=t.getContext("2d"),n=e.createRadialGradient(64,64,10,64,64,58);return n.addColorStop(0,"rgba(28, 14, 6, 0.85)"),n.addColorStop(.55,"rgba(28, 14, 6, 0.35)"),n.addColorStop(1,"rgba(28, 14, 6, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new On(t)}createIceTexture(){const t=qn(256,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#B3E5FC"),n.addColorStop(.5,"#4FC3F7"),n.addColorStop(1,"#0288D1"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=6,e.beginPath(),e.moveTo(20,70),e.lineTo(110,20),e.moveTo(140,230),e.lineTo(235,130),e.moveTo(35,195),e.lineTo(185,55),e.stroke(),e.fillStyle="rgba(255,255,255,0.88)",e.font="bold 84px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("❄",128,128);const i=new On(t);return i.colorSpace=Me,i}createIllustratedLabel(t,e){const n=`${t.id}_${e}`,i=this.textureCache.get(n);if(i)return i;const s=qn(512,512),o=s.getContext("2d"),a=o.createLinearGradient(0,0,0,512);a.addColorStop(0,t.primaryColor),a.addColorStop(1,t.accentColor),o.fillStyle=a,o.fillRect(0,0,512,512),o.save(),o.translate(256,256),o.fillStyle="rgba(255,255,255,0.12)";for(let c=0;c<12;c++)o.rotate(Math.PI*2/12),o.beginPath(),o.moveTo(0,0),o.lineTo(-26,-340),o.lineTo(26,-340),o.closePath(),o.fill();o.restore(),e==="can"?(o.fillStyle=t.secondaryColor,o.beginPath(),o.moveTo(0,175),o.bezierCurveTo(160,105,352,245,512,165),o.lineTo(512,338),o.bezierCurveTo(352,415,160,275,0,345),o.closePath(),o.fill(),o.strokeStyle="#FFFFFF",o.lineWidth=10,o.stroke()):e==="band"?(o.fillStyle=t.secondaryColor,o.fillRect(0,118,512,276),o.fillStyle=t.accentColor,o.fillRect(0,108,512,18),o.fillRect(0,386,512,18)):(o.fillStyle=t.secondaryColor,this.roundRect(o,36,56,440,400,52),o.fill(),o.lineWidth=16,o.strokeStyle="#FFFFFF",o.stroke(),o.lineWidth=8,o.strokeStyle=t.accentColor,this.roundRect(o,54,74,404,364,40),o.stroke()),this.drawProductEmblem(o,t),o.save(),o.font='900 72px "Segoe UI", Arial, sans-serif',o.textAlign="center",o.textBaseline="middle",o.lineWidth=14,o.strokeStyle="#FFFFFF",o.strokeText(t.labelText,256,336),o.fillStyle=t.accentColor,o.fillText(t.labelText,256,336),o.restore();const l=new On(s);return l.colorSpace=Me,l.anisotropy=4,this.textureCache.set(n,l),l}drawProductEmblem(t,e){if(t.save(),t.translate(256,198),e.id==="cola_can"||e.id==="lemon_soda")t.fillStyle=e.primaryColor,t.beginPath(),t.arc(0,0,68,0,Math.PI*2),t.fill(),t.lineWidth=10,t.strokeStyle="#FFFFFF",t.stroke(),t.fillStyle="#FFFFFF",[-24,18,-6].forEach((n,i)=>{t.beginPath(),t.arc(n,-16+i*18,12+i*3,0,Math.PI*2),t.fill()});else if(e.id==="energy_drink")t.fillStyle="#FFD600",t.strokeStyle="#4A148C",t.lineWidth=10,t.beginPath(),t.moveTo(14,-74),t.lineTo(-42,8),t.lineTo(2,8),t.lineTo(-18,76),t.lineTo(44,-12),t.lineTo(0,-12),t.closePath(),t.fill(),t.stroke();else if(e.category==="drink")t.fillStyle=e.primaryColor,t.strokeStyle="#FFFFFF",t.lineWidth=10,t.beginPath(),t.moveTo(0,-68),t.bezierCurveTo(60,-4,62,62,0,64),t.bezierCurveTo(-62,62,-60,-4,0,-68),t.closePath(),t.fill(),t.stroke();else{t.fillStyle=e.primaryColor,t.strokeStyle="#FFFFFF",t.lineWidth=10,t.beginPath();for(let n=0;n<10;n++){const i=n%2===0?68:34,s=n*Math.PI/5-Math.PI/2;n===0?t.moveTo(Math.cos(s)*i,Math.sin(s)*i):t.lineTo(Math.cos(s)*i,Math.sin(s)*i)}t.closePath(),t.fill(),t.stroke()}t.restore()}createMysteryTexture(){const t=qn(512,512),e=t.getContext("2d"),n=e.createLinearGradient(0,0,512,512);n.addColorStop(0,"#7C4DFF"),n.addColorStop(1,"#3D5AFE"),e.fillStyle=n,e.fillRect(0,0,512,512),e.font='900 270px "Segoe UI", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.lineWidth=22,e.strokeStyle="#FFFFFF",e.strokeText("?",256,270),e.fillStyle="#FFD54F",e.fillText("?",256,270);const i=new On(t);return i.colorSpace=Me,i}roundRect(t,e,n,i,s,o){t.beginPath(),t.moveTo(e+o,n),t.arcTo(e+i,n,e+i,n+s,o),t.arcTo(e+i,n+s,e,n+s,o),t.arcTo(e,n+s,e,n,o),t.arcTo(e,n,e+i,n,o),t.closePath()}buildProceduralShape(t,e){const n=this.getPBRMat(e.primaryColor,.22,.06,.72),i=this.getPBRMat(e.primaryColor,.62,.02,.06),s=this.getPBRMat(e.secondaryColor,.34,.04,.28),o=this.getPBRMat(e.accentColor,.26,.12,.5);switch(e.shape){case"can":case"energyCan":{const a=e.shape==="energyCan"?.66:.54,l=e.shape==="energyCan"?.148:.178,c=new X(new Zt(l,l,a-.09,28),this.getLabelMat(e,"can",.45,.2,.7));c.position.y=a/2,c.rotation.y=-Math.PI/2;const h=new X(new Zt(l*.84,l,.052,28),this.metalMat);h.position.y=a-.026;const u=new X(new Vn(l*.84,.015,10,28),this.metalMat);u.rotation.x=Math.PI/2,u.position.y=a-.002;const d=new X(new Vn(.038,.009,6,12),this.metalMat);d.rotation.x=Math.PI/2,d.position.set(.022,a+.005,0);const f=new X(new Zt(l,l*.86,.044,28),this.metalMat);f.position.y=.022,t.add(c,h,u,d,f);break}case"bottle":{const a=this.getPBRMat(e.primaryColor,.1,.05,1,.9),l=new X(this.bottleLatheGeo,a),c=new X(new Zt(.174,.174,.2,28,1,!0),this.getLabelMat(e,"band",.06,.22,.55));c.position.y=.28,c.rotation.y=-Math.PI/2;const h=new X(new Zt(.078,.078,.076,20),o);h.position.y=.65,t.add(l,c,h);break}case"carton":{const a=new X(new zt(.34,.5,.28),this.getLabelMat(e,"front",.04,.34,.3));a.position.y=.25;const l=new X(new Zt(.02,.21,.14,4),n);l.rotation.y=Math.PI/4,l.scale.set(1.14,1,.98),l.position.y=.565;const c=new X(new zt(.33,.048,.034),o);c.position.y=.64;const h=new X(new Zt(.045,.045,.04,14),this.whiteGlossMat);h.position.set(.065,.585,.085),h.rotation.x=.5,t.add(a,l,c,h);break}case"chipTube":{const a=new X(new Zt(.16,.16,.64,26),this.getLabelMat(e,"can",.14,.24,.5));a.position.y=.32,a.rotation.y=-Math.PI/2;const l=new X(new Zt(.17,.17,.06,26),s);l.position.y=.66,t.add(a,l);break}case"bag":{const a=new X(new zt(.42,.5,.16),this.getLabelMat(e,"front",.16,.26,.55));a.position.y=.29;const l=new X(new zt(.45,.06,.04),this.metalMat);l.position.y=.565;const c=l.clone();c.position.y=.03,t.add(a,l,c);break}case"cookieBox":{const a=new X(new zt(.45,.46,.24),this.getLabelMat(e,"front",.12,.26,.48));a.position.y=.23;const l=new X(new zt(.465,.065,.255),s);l.position.y=.45,t.add(a,l);break}case"cupNoodle":{const a=new X(new Zt(.22,.15,.48,26),this.getLabelMat(e,"band",.05,.32,.28));a.position.y=.24,a.rotation.y=-Math.PI/2;const l=new X(new Zt(.235,.225,.045,26),o);l.position.y=.5,t.add(a,l);break}case"bobaCup":{const a=new X(new Zt(.195,.14,.48,26),this.getLabelMat(e,"band",.05,.18,.75));a.position.y=.24,a.rotation.y=-Math.PI/2;const l=new X(new Se(.195,20,12,0,Math.PI*2,0,Math.PI/2),this.getPBRMat("#FFF8F0",.08,.04,.95,.7));l.position.y=.48;const c=new X(new Zt(.032,.032,.28,12),o);c.position.set(.035,.64,0),c.rotation.z=-.14;for(let h=0;h<7;h++){const u=h/7*Math.PI*2,d=new X(new Se(.036,10,10),this.darkMat);d.position.set(Math.cos(u)*.115,.065,Math.sin(u)*.115),t.add(d)}t.add(a,l,c);break}case"coffeeCup":{const a=new X(new Zt(.19,.132,.48,26),this.whiteGlossMat);a.position.y=.24;const l=new X(new Zt(.178,.15,.22,26),this.getLabelMat(e,"band",.02,.64,.08));l.position.y=.25,l.rotation.y=-Math.PI/2;const c=new X(new Zt(.205,.205,.062,26),n);c.position.y=.505,t.add(a,l,c);break}case"croissant":{const a=new X(new Se(.175,18,14),i);a.scale.set(1.28,.92,.92),a.position.set(0,.22,0);const l=new X(new kn(.125,.3,14),s);l.rotation.set(0,.35,1.15),l.position.set(-.19,.16,.06);const c=new X(new kn(.125,.3,14),s);c.rotation.set(0,-.35,-1.15),c.position.set(.19,.16,.06),t.add(a,l,c);break}case"donut":{const a=new X(new Vn(.17,.082,16,28),this.getPBRMat("#D99B52",.62,.02,.06));a.position.y=.25;const l=new X(new Vn(.172,.068,16,28),this.getPBRMat(e.primaryColor,.12,.05,.95));l.position.set(0,.25,.026),t.add(a,l);const c=["#FFE066","#29B6F6","#FFFFFF","#76FF03"];for(let h=0;h<10;h++){const u=h/10*Math.PI*2,d=new X(new go(.012,.032,4,6),this.getPBRMat(c[h%c.length],.2,.05,.7));d.position.set(Math.cos(u)*.17,.25+Math.sin(u)*.17,.09),d.rotation.z=u+.6,t.add(d)}break}case"cupcake":{const a=new X(new Zt(.19,.135,.24,18),i);a.position.y=.12;const l=this.getPBRMat("#FFF3D6",.26,.02,.5),c=new X(new Se(.2,18,14),l);c.scale.set(1,.74,1),c.position.y=.28;const h=new X(new kn(.15,.2,18),l);h.position.y=.42;const u=new X(new Se(.062,14,14),this.getPBRMat("#E53935",.1,.05,.95));u.position.y=.54,t.add(a,c,h,u);break}case"baguette":{const a=new X(new go(.118,.36,10,16),i);a.rotation.z=.42,a.position.y=.3,t.add(a);for(let l=-1;l<=1;l++){const c=new X(new zt(.16,.028,.2),s);c.position.set(l*-.04,.3+l*.12,.02),c.rotation.z=-.3,t.add(c)}break}case"cakeSlice":{const a=new X(new Zt(.25,.25,.32,3),this.getPBRMat("#FFE0B2",.55,.02,.1));a.position.y=.17;const l=new X(new Zt(.258,.258,.055,3),s);l.position.y=.17;const c=new X(new Se(.08,14,12),this.getPBRMat("#FF1744",.12,.04,.95));c.position.y=.38,t.add(a,l,c);break}case"watermelon":{const a=new X(new kn(.24,.44,3),n);a.position.y=.28;const l=new X(new Zt(.25,.25,.075,3),s);l.position.y=.05,t.add(a,l);for(let c=0;c<4;c++){const h=new X(new Se(.024,8,8),this.darkMat);h.position.set((c-1.5)*.062,.2+c%2*.08,.125),t.add(h)}break}case"apple":{const a=new X(new Se(.22,22,18),this.getPBRMat(e.primaryColor,.12,.05,.95));a.scale.set(1.04,.94,1),a.position.y=.22;const l=new X(new Zt(.02,.024,.12,10),o);l.position.y=.46;const c=new X(new Se(.082,12,10),s);c.scale.set(1.3,.35,.6),c.position.set(.085,.47,0),c.rotation.z=.35,t.add(a,l,c);break}case"banana":{const a=new X(new Vn(.21,.072,14,24,Math.PI*.85),n);a.position.set(.02,.24,0),a.rotation.z=-.35;const l=a.clone();l.position.set(-.04,.26,-.07);const c=new X(new Zt(.032,.038,.085,10),o);c.position.set(.19,.36,-.03),t.add(a,l,c);break}case"orange":{const a=new X(new Se(.22,22,18),n);a.position.y=.22;const l=new X(new Se(.084,12,10),s);l.scale.set(1.2,.3,.7),l.position.set(.075,.44,0),l.rotation.z=.3,t.add(a,l);break}case"pineapple":{const a=new X(new Se(.19,18,14),n);a.scale.set(.95,1.32,.95),a.position.y=.24,t.add(a);for(let l=0;l<5;l++){const c=l/5*Math.PI*2,h=new X(new kn(.065,.24,8),s);h.position.set(Math.cos(c)*.055,.54,Math.sin(c)*.055),h.rotation.z=-Math.cos(c)*.35,h.rotation.x=Math.sin(c)*.35,t.add(h)}break}case"grape":{const a=this.getPBRMat(e.primaryColor,.12,.06,.95),l=[[0,.11,0],[-.085,.21,.05],[.085,.21,.05],[0,.21,-.075],[-.125,.33,0],[.125,.33,0],[0,.33,.095],[0,.33,-.095],[0,.44,0]];for(const[h,u,d]of l){const f=new X(new Se(.09,12,12),a);f.position.set(h,u,d),t.add(f)}const c=new X(new Zt(.022,.026,.13,8),s);c.position.y=.54,t.add(c);break}case"cheese":{const a=new X(new Zt(.25,.25,.3,3),i);a.position.y=.17,a.rotation.y=Math.PI/6;const l=new X(new Se(.048,10,10),o);l.position.set(.055,.19,.125);const c=new X(new Se(.038,10,10),o);c.position.set(-.065,.13,.115),t.add(a,l,c);break}case"iceCream":{const a=new X(new kn(.15,.36,16),s);a.rotation.x=Math.PI,a.position.y=.18;const l=new X(new Se(.155,16,14),n);l.position.y=.4;const c=new X(new Se(.118,16,14),o);c.position.y=.54,t.add(a,l,c);break}case"jamJar":{const a=new X(new Zt(.18,.18,.4,24),this.getLabelMat(e,"band",.08,.14,.9));a.position.y=.2,a.rotation.y=-Math.PI/2;const l=new X(new Zt(.192,.192,.095,24),s);l.position.y=.445,t.add(a,l);break}case"shampoo":{const a=new X(new zt(.3,.48,.2),this.getLabelMat(e,"front",.08,.2,.7));a.position.y=.24;const l=new X(new Zt(.058,.068,.085,14),o);l.position.y=.52;const c=new X(new zt(.17,.044,.054),this.whiteGlossMat);c.position.set(.055,.58,0),t.add(a,l,c);break}case"detergent":{const a=new X(new zt(.36,.5,.24),this.getLabelMat(e,"front",.06,.22,.65));a.position.y=.25;const l=new X(new Vn(.095,.03,10,18,Math.PI),n);l.rotation.z=-Math.PI/2,l.position.set(.18,.31,0);const c=new X(new Zt(.07,.08,.105,16),o);c.position.set(-.065,.55,0),t.add(a,l,c);break}case"tissueBox":{const a=new X(new zt(.48,.28,.28),this.getLabelMat(e,"front",.02,.42,.24));a.position.y=.14;const l=new X(new kn(.13,.24,8),this.whiteGlossMat);l.scale.set(1.2,1,.35),l.position.y=.36,t.add(a,l);break}default:{const a=new X(new zt(.38,.46,.28),this.getLabelMat(e,"front",.08,.28,.4));a.position.y=.23,t.add(a);break}}}}const bc="supermarket_sort_3d_save_v1",Ac=[{index:0,id:"snack-drink",name:"零食饮料区",subtitle:"冰爽饮品与人气脆片",costStars:0,themeColor:"#FF6B4A",accentColor:"#FFE082",categories:["drink","snack"]},{index:1,id:"bakery",name:"现烤烘焙区",subtitle:"牛角包、甜甜圈与法棍",costStars:10,themeColor:"#D9822B",accentColor:"#FFE8C2",categories:["bakery"]},{index:2,id:"fresh-fruit",name:"生鲜水果区",subtitle:"鲜甜果切与当季鲜果",costStars:25,themeColor:"#34A853",accentColor:"#C8F7D6",categories:["fruit"]},{index:3,id:"cold-daily",name:"冷链日用区",subtitle:"冷链轻食与品质日化",costStars:45,themeColor:"#2B8BE6",accentColor:"#CBE7FF",categories:["daily"]}];function Wo(){return{version:1,currentLevel:1,highestLevel:1,stars:0,totalStarsEarned:0,coins:100,unlockedZones:[0],discoveredItems:[],powerUps:{magnet:1,freeze:1,shuffle:1,tray:0},lastShareRewardDate:null,soundEnabled:!0,hapticsEnabled:!0,consecutiveWinsSinceInterstitial:0}}function Gd(){const r=new Date,t=r.getFullYear(),e=String(r.getMonth()+1).padStart(2,"0"),n=String(r.getDate()).padStart(2,"0");return`${t}-${e}-${n}`}class Jx{constructor(t){Z(this,"data");this.platform=t,this.data=this.load()}load(){const t=this.platform.getStorage(bc);if(!t)return Wo();try{const e=JSON.parse(t),n=Wo();return{...n,...e,powerUps:{...n.powerUps,...e.powerUps??{}},unlockedZones:Array.isArray(e.unlockedZones)&&e.unlockedZones.length>0?Array.from(new Set([0,...e.unlockedZones])):[0],discoveredItems:Array.isArray(e.discoveredItems)?e.discoveredItems:[]}}catch{return Wo()}}save(){this.platform.setStorage(bc,JSON.stringify(this.data))}getState(){return this.data}reset(){this.data=Wo(),this.platform.removeStorage(bc),this.save()}setCurrentLevel(t){this.data.currentLevel=Math.max(1,Math.floor(t)),this.data.currentLevel>this.data.highestLevel&&(this.data.highestLevel=this.data.currentLevel),this.save()}recordLevelWin(t,e,n){this.data.stars+=e,this.data.totalStarsEarned+=e,this.data.coins+=n,t>=this.data.currentLevel&&(this.data.currentLevel=t+1),this.data.currentLevel>this.data.highestLevel&&(this.data.highestLevel=this.data.currentLevel),this.data.consecutiveWinsSinceInterstitial+=1,this.save(),this.platform.submitScore(this.data.highestLevel,this.data.totalStarsEarned)}addBonusReward(t,e){this.data.stars+=t,this.data.totalStarsEarned+=t,this.data.coins+=e,this.save(),this.platform.submitScore(this.data.highestLevel,this.data.totalStarsEarned)}resetConsecutiveWins(){this.data.consecutiveWinsSinceInterstitial=0,this.save()}addStarsDebug(t){this.data.stars+=t,this.data.totalStarsEarned+=t,this.save()}unlockZone(t){const e=Ac.find(n=>n.index===t);return!e||this.data.unlockedZones.includes(t)||this.data.stars<e.costStars?!1:(this.data.stars-=e.costStars,this.data.unlockedZones.push(t),this.data.unlockedZones.sort((n,i)=>n-i),this.save(),!0)}isZoneUnlocked(t){return this.data.unlockedZones.includes(t)}discoverItems(t){let e=!1;for(const n of t)this.data.discoveredItems.includes(n)||(this.data.discoveredItems.push(n),e=!0);e&&this.save()}getPowerUpCount(t){return this.data.powerUps[t]??0}consumePowerUp(t){return(this.data.powerUps[t]??0)<=0?!1:(this.data.powerUps[t]-=1,this.save(),!0)}addPowerUp(t,e=1){this.data.powerUps[t]=(this.data.powerUps[t]??0)+e,this.save()}canClaimDailyShareReward(){return this.data.lastShareRewardDate!==Gd()}claimDailyShareReward(){return this.canClaimDailyShareReward()?(this.data.lastShareRewardDate=Gd(),this.data.powerUps.magnet+=1,this.save(),!0):!1}setSoundEnabled(t){this.data.soundEnabled=t,this.save()}setHapticsEnabled(t){this.data.hapticsEnabled=t,this.save()}}const nn=2.04,qe=1.38,Ii=.98,Xo=.12,Yo=.12,qo=[-.62,0,.62];class jx{constructor(t,e,n,i,s={}){Z(this,"renderer");Z(this,"scene",new hl);Z(this,"camera");Z(this,"factory",new Kx);Z(this,"envRoot",new Fe);Z(this,"boardRoot",new Fe);Z(this,"lobbyRoot",new Fe);Z(this,"fxRoot",new Fe);Z(this,"shelfVisuals",new Map);Z(this,"frontItemMeshes",new Map);Z(this,"blockedMeshes",[]);Z(this,"emptySlotPads",new Map);Z(this,"particles",[]);Z(this,"motes",[]);Z(this,"highlightGroup",new Fe);Z(this,"hoverRing");Z(this,"raycaster",new Sm);Z(this,"dragPlane",new Si(new I(0,0,1),-.45));Z(this,"pointerNdc",new et);Z(this,"tempVec",new I);Z(this,"engine",null);Z(this,"dragState",null);Z(this,"selectedState",null);Z(this,"hoveredKey",null);Z(this,"mode","lobby");Z(this,"rafId",0);Z(this,"lastTime",performance.now());Z(this,"lobbyAngle",0);Z(this,"baseCamPos",new I(0,.2,8.5));Z(this,"baseCamTarget",new I(0,.1,0));Z(this,"oakDeckMat");Z(this,"walnutFrameMat");Z(this,"darkCubbyBackMat");Z(this,"depthScrimMat",new De({color:1707014,transparent:!0,opacity:.42,depthWrite:!1}));Z(this,"ledStripMat",new De({color:16774084}));Z(this,"priceRailMat");Z(this,"emptyPadIdleMat");Z(this,"emptyPadActiveMat");Z(this,"awningRedMat",new Mn({color:15751760,roughness:.34,clearcoat:.38}));Z(this,"awningCreamMat",new Mn({color:16775406,roughness:.38,clearcoat:.3}));Z(this,"goldTrimMat",new Mn({color:16761095,metalness:.72,roughness:.22,clearcoat:.6}));Z(this,"conveyorMat",new Ze({color:2899536,roughness:.26,metalness:.65}));Z(this,"trayMat",new Mn({color:44225,roughness:.2,metalness:.16,clearcoat:.75}));Z(this,"chainMat",new Ze({color:3622735,roughness:.24,metalness:.88}));Z(this,"particleGeo",new bl(.095,0));Z(this,"hitBoxGeo",new zt(.64,.84,.52));Z(this,"hitBoxMat",new De({transparent:!0,opacity:0,depthWrite:!1}));Z(this,"emptyPadGeo",new zn(.46,.46));Z(this,"viewportW",375);Z(this,"viewportH",667);Z(this,"externalInput");Z(this,"handleResize",()=>{const t=this.canvas.parentElement,e=t?t.clientWidth:window.innerWidth,n=t?t.clientHeight:window.innerHeight;this.resize(e,n)});Z(this,"onPointerDown",t=>{this.updatePointerNdc(t),this.beginInteractionFromNdc(t.clientX,t.clientY)});Z(this,"onPointerMove",t=>{if(!(this.mode!=="playing"||!this.engine||this.engine.paused||this.engine.finished)){if(this.updatePointerNdc(t),this.dragState){this.moveDragFromNdc(t.clientX,t.clientY);return}this.updateHoverHighlight()}});Z(this,"onPointerUp",()=>{if(!this.dragState||!this.engine)return;const t=this.dragState;if(this.dragState=null,this.highlightGroup.visible=!1,this.canvas.style.cursor="default",!t.movedEnough){const n=t.mesh.userData.baseScale||1.16;Te.to(t.mesh.position,{x:t.originPos.x,y:t.originPos.y+.14,z:t.originPos.z+.22,duration:.16,ease:"back.out(2)"}),Te.to(t.mesh.scale,{x:n*1.12,y:n*1.12,z:n*1.12,duration:.16}),this.selectedState={from:t.from,itemId:t.itemId,mesh:t.mesh},this.setEmptyPadsActive(!0),this.hooks.onToast?.("✨ 已选中！直接点击任意发光的绿色「+」空位即可放入");return}this.setEmptyPadsActive(!1);const e=t.targetSlot;if(e&&!(e.shelfId===t.from.shelfId&&e.slotIndex===t.from.slotIndex)&&this.engine.canDropAt(e.shelfId,e.slotIndex)){const n=this.getSlotWorldPosition(e.shelfId,e.slotIndex);if(n){const i=Math.max(t.mesh.position.y,n.y)+.28,s=Te.timeline({onComplete:()=>{this.fxRoot.remove(t.mesh);const o=this.engine?.moveItem(t.from,e);if(o?.moved&&!o.matched){this.audio.playPlace(),this.platform.vibrateShort("light");const a=this.frontItemMeshes.get(`${e.shelfId}_${e.slotIndex}`);if(a){const l=a.scale.x;Te.fromTo(a.scale,{x:l*1.2,y:l*.82,z:l*1.2},{x:l,y:l,z:l,duration:.3,ease:"elastic.out(1.2, 0.42)"})}}}});s.to(t.mesh.position,{x:(t.mesh.position.x+n.x)/2,y:i,z:n.z+.25,duration:.07,ease:"power1.out"}),s.to(t.mesh.position,{x:n.x,y:n.y,z:n.z,duration:.09,ease:"power2.in"});return}}this.audio.playBounceBack(),Te.to(t.mesh.position,{x:t.originPos.x,y:t.originPos.y,z:t.originPos.z,duration:.22,ease:"back.out(1.6)",onComplete:()=>{this.fxRoot.remove(t.mesh),this.syncItemsFromEngine(!1)}})});this.canvas=t,this.audio=e,this.platform=n,this.hooks=i,this.externalInput=!!s.externalInput,s.backgroundColor!==void 0&&(this.scene.background=new Xt(s.backgroundColor)),this.renderer=new Ev({canvas:t,antialias:!0,alpha:s.backgroundColor===void 0,powerPreference:"high-performance"});const o=s.pixelRatio??Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(o),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Fc,this.renderer.toneMapping=kc,this.renderer.toneMappingExposure=.9,i.onPostRender&&(this.renderer.autoClear=!1);const a=new Ol(this.renderer),l=a.fromScene(new bv,.04).texture;this.scene.environment=l,this.scene.environmentIntensity=.48,a.dispose(),this.oakDeckMat=new Ze({map:this.createWoodGrainTexture("#ECC291","#CFA06B"),roughness:.46,metalness:.04}),this.walnutFrameMat=new Ze({map:this.createWoodGrainTexture("#BA7C4E","#965E35"),roughness:.44,metalness:.05}),this.darkCubbyBackMat=new Ze({map:this.createRichCubbyBackTexture(),roughness:.72}),this.priceRailMat=new Ze({map:this.createPriceRailTexture(),roughness:.28,metalness:.14}),this.emptyPadIdleMat=new De({map:this.createEmptySlotTexture(!1),transparent:!0,opacity:.88,depthWrite:!1}),this.emptyPadActiveMat=new De({map:this.createEmptySlotTexture(!0),transparent:!0,opacity:1,depthWrite:!1}),this.hoverRing=new X(new mr(.22,.3,28),new De({color:16769126,side:_n,transparent:!0,opacity:.92})),this.hoverRing.rotation.x=-Math.PI/2,this.hoverRing.visible=!1,this.camera=new ln(38,9/16,.1,90),this.camera.position.set(0,.3,9.5),this.setupLights(),this.buildCozyStoreBackdrop(),this.buildHighlightIndicator(),this.scene.add(this.envRoot,this.boardRoot,this.lobbyRoot,this.fxRoot,this.highlightGroup,this.hoverRing),s.viewportWidth&&s.viewportHeight?this.resize(s.viewportWidth,s.viewportHeight):this.handleResize(),this.externalInput||(window.addEventListener("resize",this.handleResize),this.bindPointerEvents()),this.startLoop()}setupLights(){const t=new _m(16773596,4860186,.78);this.scene.add(t);const e=new Jh(16774628,1.45);e.position.set(4.5,9,10),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=2,e.shadow.camera.far=28;const n=7;e.shadow.camera.left=-n,e.shadow.camera.right=n,e.shadow.camera.top=n,e.shadow.camera.bottom=-n,e.shadow.bias=-8e-4,this.scene.add(e);const i=new Jh(12901631,.52);i.position.set(-6,3.5,5.5),this.scene.add(i)}buildCozyStoreBackdrop(){const t=new Se(.055,8,8),e=new De({color:16771235,transparent:!0,opacity:.45});for(let n=0;n<18;n++){const i=new X(t,e);i.position.set((Math.random()-.5)*14,(Math.random()-.5)*9,-2.2-Math.random()*2.5),i.userData.phase=Math.random()*Math.PI*2,i.userData.baseY=i.position.y,this.envRoot.add(i),this.motes.push(i)}}buildHighlightIndicator(){const t=new X(new mr(.2,.31,28),new De({color:6942894,side:_n,transparent:!0,opacity:.96}));t.rotation.x=-Math.PI/2;const e=new X(new kn(.12,.24,4),new De({color:6942894}));e.rotation.x=Math.PI,e.position.y=.72,e.name="drop_arrow",this.highlightGroup.add(t,e),this.highlightGroup.visible=!1}createEmptySlotTexture(t){const e=qn(192,192),n=e.getContext("2d");n.clearRect(0,0,192,192);const i=96,s=96,o=68;n.fillStyle=t?"rgba(0, 230, 118, 0.36)":"rgba(105, 240, 174, 0.18)",n.beginPath(),n.arc(i,s,o,0,Math.PI*2),n.fill(),n.strokeStyle=t?"#69F0AE":"#A5F8CE",n.lineWidth=t?9:7,n.setLineDash([18,12]),n.beginPath(),n.arc(i,s,o-4,0,Math.PI*2),n.stroke(),n.setLineDash([]),n.strokeStyle="#FFFFFF",n.lineWidth=t?13:10,n.lineCap="round",n.beginPath(),n.moveTo(i-26,s),n.lineTo(i+26,s),n.moveTo(i,s-26),n.lineTo(i,s+26),n.stroke();const a=new On(e);return a.colorSpace=Me,a}resize(t,e){t<=0||e<=0||(this.viewportW=t,this.viewportH=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.mode==="playing"&&this.engine?this.fitBoardCamera():this.fitLobbyCamera())}showLobby(t){this.mode="lobby",this.engine=null,this.dragState=null,this.selectedState=null,this.hoveredKey=null,this.highlightGroup.visible=!1,this.hoverRing.visible=!1,this.boardRoot.visible=!1,this.lobbyRoot.visible=!0,this.canvas.style.cursor="default",this.clearGroup(this.lobbyRoot);const e=new X(new Zt(3.75,3.95,.34,40),this.oakDeckMat);e.position.y=-.22,e.receiveShadow=!0,this.lobbyRoot.add(e);const n=new X(new Vn(3.78,.06,12,48),this.goldTrimMat);n.rotation.x=Math.PI/2,n.position.y=-.05,this.lobbyRoot.add(n);const i=new X(new Zt(.12,.16,1.85,16),this.walnutFrameMat);i.position.y=.85;const s=new X(new Se(.24,18,14),new De({color:16769154}));s.position.y=1.82,this.lobbyRoot.add(i,s);const o=[[-1.4,-1.1],[1.4,-1.1],[-1.4,1.1],[1.4,1.1]],a=new Set(t);Ac.forEach((l,c)=>{const[h,u]=o[c],d=a.has(l.index),f=new Fe;f.position.set(h,0,u);const _=new X(new zt(2.25,.14,1.6),new Ze({color:d?l.accentColor:11576216,roughness:.55}));_.position.y=.04,_.receiveShadow=!0,f.add(_);const g=new X(new zt(1.9,1.05,.62),d?this.walnutFrameMat:new Ze({color:9274234,roughness:.8}));g.position.set(0,.62,-.32),g.castShadow=!0,g.receiveShadow=!0,f.add(g);for(let m=0;m<5;m++){const p=new X(new zt(.38,.14,.86),d?m%2===0?new Mn({color:l.themeColor,roughness:.3,clearcoat:.4}):this.awningCreamMat:new Ze({color:8025198,roughness:.8}));p.position.set((m-2)*.39,1.32,-.18),p.rotation.x=.22,p.castShadow=!0,f.add(p)}d&&ci.filter(p=>p.unlockZone===l.index).slice(0,3).forEach((p,x)=>{const y=this.factory.createItemMesh(p.id,!1);y.scale.setScalar(.95),y.position.set((x-1)*.54,.58,-.04),f.add(y)}),this.lobbyRoot.add(f)}),this.fitLobbyCamera()}fitLobbyCamera(){const e=Math.max(.45,this.camera.aspect)<.75?9.8:7.8;this.baseCamPos.set(0,4.9,e),this.baseCamTarget.set(0,.2,0),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamTarget)}bindEngine(t){this.mode="playing",this.engine=t,this.dragState=null,this.selectedState=null,this.hoveredKey=null,this.highlightGroup.visible=!1,this.hoverRing.visible=!1,this.lobbyRoot.visible=!1,this.boardRoot.visible=!0,this.rebuildBoard(),this.fitBoardCamera()}fitBoardCamera(){if(!this.engine)return;const t=this.engine.config.rows+(this.engine.hasTempTray?1:0),n=this.engine.config.cols*(nn+Xo)+.4,i=t*(qe+Yo)+1.1,s=rp.degToRad(this.camera.fov),o=Math.max(.42,this.camera.aspect),a=i/.78/(2*Math.tan(s/2)),l=2*Math.atan(Math.tan(s/2)*o),c=n/.95/(2*Math.tan(l/2)),h=Math.max(a,c,5.4),u=this.engine.hasTempTray?-.2:.18;this.baseCamPos.set(0,u+.14,h),this.baseCamTarget.set(0,u,0),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamTarget)}rebuildBoard(){if(!this.engine)return;this.clearGroup(this.boardRoot),this.shelfVisuals.clear(),this.frontItemMeshes.clear(),this.emptySlotPads.clear();const t=this.engine.config.rows,e=this.engine.config.cols,n=e*nn+(e-1)*Xo,i=t*qe+(t-1)*Yo,s=.15,o=s+i/2,a=s-i/2,l=new X(new zt(n+.46,i+.44,.22),this.walnutFrameMat);l.position.set(0,s,-.64),l.receiveShadow=!0,this.boardRoot.add(l);const c=new zt(.22,i+.56,Ii+.14),h=new X(c,this.walnutFrameMat);h.position.set(-n/2-.14,s,-.02);const u=new X(c,this.walnutFrameMat);u.position.set(n/2+.14,s,-.02),this.boardRoot.add(h,u);const d=new Fe;d.position.set(0,o+.34,.18);const f=Math.max(9,e*3+2),_=(n+.62)/f;for(let x=0;x<f;x++){const y=x%2===0?this.awningRedMat:this.awningCreamMat,v=-((f-1)/2)*_+x*_,b=new X(new zt(_-.008,.14,.96),y);b.position.set(v,.14,.02),b.rotation.x=.42,b.castShadow=!0;const T=new X(new zt(_-.008,.12,.07),y);T.position.set(v,-.05,.45);const A=new zh;A.moveTo(-_*.48,0),A.absarc(0,0,_*.48,Math.PI,Math.PI*2,!1),A.closePath();const C=new X(new El(A,{depth:.07,bevelEnabled:!1}),y);C.scale.set(1,.55,1),C.position.set(v,-.11,.415),d.add(b,T,C)}const g=new X(new zt(n+.64,.09,.14),this.goldTrimMat);g.position.set(0,.36,-.34),d.add(g),this.boardRoot.add(d);const m=new X(new zt(n+.58,1.4,Ii+.2),this.walnutFrameMat);m.position.set(0,a-.82,-.04),m.receiveShadow=!0;const p=new X(new zt(n+.6,.07,.08),this.goldTrimMat);p.position.set(0,a-.16,Ii/2+.08),this.boardRoot.add(m,p);for(const x of this.engine.shelves){const y=this.createShelfVisual(x,t,e);this.shelfVisuals.set(x.id,y),this.boardRoot.add(y.group)}this.syncItemsFromEngine(!1)}createWoodGrainTexture(t,e){const n=qn(256,128),i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,128),i.strokeStyle=e,i.globalAlpha=.36;for(let o=3;o<128;o+=6)i.lineWidth=1.8+o%3,i.beginPath(),i.moveTo(0,o),i.bezierCurveTo(85,o+Math.sin(o)*3.5,170,o-Math.cos(o)*3.5,256,o),i.stroke();const s=new On(n);return s.colorSpace=Me,s.wrapS=Js,s.wrapT=Js,s}createRichCubbyBackTexture(){const t=qn(256,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#B57F58"),n.addColorStop(.32,"#8F5B3C"),n.addColorStop(.76,"#71432A"),n.addColorStop(1,"#58311D"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle="rgba(60, 28, 12, 0.16)",e.lineWidth=3;for(let s=42;s<256;s+=42)e.beginPath(),e.moveTo(s,0),e.lineTo(s,256),e.stroke();const i=new On(t);return i.colorSpace=Me,i}createPriceRailTexture(){const t=qn(512,52),e=t.getContext("2d");e.fillStyle="#B71C1C",e.fillRect(0,0,512,52),e.fillStyle="#FF8A65",e.fillRect(0,0,512,5),["¥3.9","爆款","¥6.5"].forEach((s,o)=>{const a=54+o*172;e.fillStyle=o===1?"#FFD54F":"#FFFDF5",e.fillRect(a,8,80,36),e.fillStyle=o===1?"#B71C1C":"#3E2723",e.font='900 22px "Segoe UI", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(s,a+40,27)});const i=new On(t);return i.colorSpace=Me,i}createShelfVisual(t,e,n){const i=new Fe,s=t.isTempTray?0:(t.col-(n-1)/2)*(nn+Xo),o=t.isTempTray?-(e/2*(qe+Yo)+.56):((e-1)/2-t.row)*(qe+Yo)+.15;i.position.set(s,o,0);const a=t.isTempTray?this.trayMat:t.isConveyor?this.conveyorMat:this.oakDeckMat,l=new X(new zt(nn,.12,Ii),a);if(l.position.set(0,-qe/2+.06,0),l.receiveShadow=!0,i.add(l),!t.isTempTray){const h=new X(new zt(nn-.04,.075,.04),this.priceRailMat);h.position.set(0,-qe/2+.06,Ii/2+.015),i.add(h);const u=new X(new zt(nn-.06,qe-.08,.05),this.darkCubbyBackMat);u.position.set(0,0,-Ii/2+.04),u.receiveShadow=!0,i.add(u);const d=new X(new zn(nn-.16,qe-.2),this.depthScrimMat);d.position.set(0,.02,-.05),i.add(d);const f=new zt(.09,qe,Ii),_=new X(f,this.walnutFrameMat);_.position.set(-nn/2+.045,0,0);const g=new X(f,this.walnutFrameMat);g.position.set(nn/2-.045,0,0);const m=new X(new zt(nn,.085,Ii),this.walnutFrameMat);m.position.set(0,qe/2-.042,0);const p=new X(new zt(nn-.24,.028,.08),this.ledStripMat);p.position.set(0,qe/2-.092,.34),i.add(_,g,m,p)}const c={shelfId:t.id,group:i,baseX:s,baseY:o};if(t.isLocked){const h=this.createLockOverlay(t.unlockRequirement??2);i.add(h),c.lockOverlay=h}return c}createLockOverlay(t){const e=new Fe;e.position.set(0,0,.5);const n=new zt(nn*.94,.095,.07),i=new X(n,this.chainMat);i.rotation.z=.42;const s=new X(n,this.chainMat);s.rotation.z=-.42,e.add(i,s);const o=this.createLockBadgeTexture(t),a=new X(new zn(.62,.62),new De({map:o,transparent:!0}));a.position.z=.06,a.name="lock_badge",e.add(a);const l=new X(new zn(nn,qe),this.hitBoxMat);return l.position.z=.08,l.userData.blockedReason="locked",e.add(l),e}createLockBadgeTexture(t){const e=qn(128,128),n=e.getContext("2d");n.fillStyle="#FFD54F",n.beginPath(),n.arc(64,64,54,0,Math.PI*2),n.fill(),n.lineWidth=9,n.strokeStyle="#5D4037",n.stroke(),n.fillStyle="#3E2723",n.font='900 48px "Segoe UI", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(`🔒${t}`,64,66);const i=new On(e);return i.colorSpace=Me,i}syncItemsFromEngine(t=!1,e){if(this.engine){this.frontItemMeshes.clear(),this.blockedMeshes.length=0,this.emptySlotPads.clear(),this.selectedState=null;for(const n of this.engine.shelves){let i=this.shelfVisuals.get(n.id);i||(i=this.createShelfVisual(n,this.engine.config.rows,this.engine.config.cols),this.shelfVisuals.set(n.id,i),this.boardRoot.add(i.group),this.fitBoardCamera());const s=i.group.getObjectByName("items_container");if(s&&i.group.remove(s),i.lockOverlay)if(!n.isLocked)i.group.remove(i.lockOverlay),i.lockOverlay=void 0;else{const l=i.lockOverlay.getObjectByName("lock_badge");if(l){const c=l.material;c.map?.dispose(),c.map=this.createLockBadgeTexture(n.unlockRequirement??0),c.needsUpdate=!0}i.lockOverlay.userData.unlockRequirement=n.unlockRequirement??0,this.blockedMeshes.push(i.lockOverlay)}const o=new Fe;if(o.name="items_container",i.group.add(o),!n.isLocked&&n.layers.length>0){for(let l=0;l<3;l++)if(n.layers[0][l].itemId===null){const c=new X(this.emptyPadGeo,this.emptyPadIdleMat);c.position.set(qo[l],-qe/2+.44,.32),c.userData.emptyShelfId=n.id,c.userData.emptySlotIndex=l,o.add(c),this.emptySlotPads.set(`${n.id}_${l}`,c)}}const a=Math.min(n.layers.length,3);for(let l=a-1;l>=0;l--){const c=n.layers[l],h=l===0,u=h?.26:l===1?-.3:-.48,d=h?1:l===1?.78:.66;for(let f=0;f<3;f++){const _=c[f];if(!_.itemId)continue;const g=_.isMystery?this.factory.createMysteryMesh(!h):this.factory.createItemMesh(_.itemId,!h),m=-qe/2+.125;if(g.position.set(qo[f],m,u),g.scale.multiplyScalar(d),_.isFrozen&&h&&g.add(this.factory.createIceOverlay()),h&&!n.isLocked){const p=new X(this.hitBoxGeo,this.hitBoxMat);if(p.position.y=.36,g.add(p),g.userData.shelfId=n.id,g.userData.slotIndex=f,g.userData.itemId=_.itemId,g.userData.baseY=m,g.userData.baseScale=g.scale.x,_.isFrozen?(g.userData.blockedReason="frozen",this.blockedMeshes.push(g)):this.frontItemMeshes.set(`${n.id}_${f}`,g),t&&e===n.id){const x=g.scale.x;g.position.z=-.3,g.scale.setScalar(x*.78),Te.to(g.position,{z:u,duration:.36,ease:"back.out(1.7)"}),Te.to(g.scale,{x,y:x,z:x,duration:.36,ease:"back.out(1.7)"})}}else if(!h&&!n.isLocked&&n.layers[0][f].itemId===null){const p=new X(this.hitBoxGeo,this.hitBoxMat);p.position.y=.36,g.add(p),g.userData.blockedReason="backRow",this.blockedMeshes.push(g)}o.add(g)}}}this.setEmptyPadsActive(!1)}}setEmptyPadsActive(t){const e=t?this.emptyPadActiveMat:this.emptyPadIdleMat;for(const n of this.emptySlotPads.values())n.material=e}getSuggestedMoveScreen(){if(!this.engine||this.engine.finished)return null;const t=this.engine.shelves.filter(i=>!i.isLocked&&i.layers.length>0),e=[],n=new Map;for(const i of t)i.layers[0].forEach((s,o)=>{if(s.itemId===null)e.push({shelf:i,slotIdx:o});else if(!s.isFrozen&&!s.isMystery){const a=n.get(s.itemId)??[];a.push({shelf:i,slotIdx:o}),n.set(s.itemId,a)}});if(e.length===0)return null;for(const i of t){const s=i.layers[0],o=s.findIndex(l=>l.itemId===null);if(o===-1)continue;const a=new Map;s.forEach(l=>{l.itemId&&!l.isFrozen&&!l.isMystery&&a.set(l.itemId,(a.get(l.itemId)??0)+1)});for(const[l,c]of a.entries())if(c===2){const h=(n.get(l)??[]).filter(u=>u.shelf.id!==i.id);if(h.length>0)return this.buildGuidedMove(h[0].shelf.id,h[0].slotIdx,i.id,o,l)}}for(const i of t){const s=i.layers[0],o=s.findIndex(a=>a.itemId===null);if(o!==-1){for(const a of s)if(a.itemId&&!a.isFrozen&&!a.isMystery){const l=(n.get(a.itemId)??[]).filter(c=>c.shelf.id!==i.id);if(l.length>0)return this.buildGuidedMove(l[0].shelf.id,l[0].slotIdx,i.id,o,a.itemId)}}}for(const[i,s]of n.entries()){const o=e.find(a=>a.shelf.id!==s[0].shelf.id)??e[0];return this.buildGuidedMove(s[0].shelf.id,s[0].slotIdx,o.shelf.id,o.slotIdx,i)}return null}buildGuidedMove(t,e,n,i,s){const o=this.getSlotWorldPosition(t,e),a=this.getSlotWorldPosition(n,i);if(!o||!a)return null;o.y+=.28,a.y+=.22;const l=this.worldToScreen(o),c=this.worldToScreen(a),h=ci.find(u=>u.id===s);return{fromX:l.x,fromY:l.y,toX:c.x,toY:c.y,itemName:h?.name??"同款商品"}}playMatchEffect(t,e,n){const i=this.shelfVisuals.get(t);if(!i)return;const s=new I;i.group.getWorldPosition(s),s.z+=.42,this.spawnStarBurst(s,e>=3?28:18),this.spawnShockwaveRing(s),this.punchCamera(e>=3?.14:.08);const o=this.worldToScreen(s),a=e>1?`🔥 COMBO x${e}! +${n}`:`✨ +${n}`,l=e>=4?"#FF3D00":e>=2?"#FFAB00":"#00E676";this.hooks.onFloatingText(o.x,o.y,a,l)}spawnShockwaveRing(t){const e=new De({color:16769126,side:_n,transparent:!0,opacity:.9}),n=new X(new mr(.18,.32,32),e);n.position.copy(t),this.fxRoot.add(n),Te.to(n.scale,{x:4.2,y:4.2,z:1,duration:.38,ease:"power2.out"}),Te.to(e,{opacity:0,duration:.38,onComplete:()=>{this.fxRoot.remove(n),n.geometry.dispose(),e.dispose()}})}punchCamera(t){Te.killTweensOf(this.camera.position),Te.fromTo(this.camera.position,{z:this.baseCamPos.z-t*1.4,y:this.baseCamPos.y+t*.4},{z:this.baseCamPos.z,y:this.baseCamPos.y,duration:.28,ease:"elastic.out(1.2, 0.5)"})}playIceBreakEffect(t){for(const e of t){const n=this.shelfVisuals.get(e.shelfId);if(!n)continue;const i=new I(qo[e.slotIndex],0,.36);n.group.localToWorld(i),this.spawnStarBurst(i,14,[11789820,5227511,16777215])}}playShelfUnlockEffect(t){const e=this.shelfVisuals.get(t);if(!e)return;const n=new I;e.group.getWorldPosition(n),n.z+=.48,this.spawnStarBurst(n,22,[16766287,16755456,16777215]),this.spawnShockwaveRing(n);const i=this.worldToScreen(n);this.hooks.onFloatingText(i.x,i.y,"🔓 货架解锁!","#FFD54F")}spawnStarBurst(t,e,n=[16769126,16739904,6942894,4244735,16728193]){for(let i=0;i<e;i++){const s=n[i%n.length],o=new Ze({color:s,emissive:s,emissiveIntensity:.55,roughness:.2}),a=new X(this.particleGeo,o);a.position.copy(t);const l=i/e*Math.PI*2+Math.random()*.4,c=1.9+Math.random()*2.8;this.fxRoot.add(a),this.particles.push({mesh:a,vel:new I(Math.cos(l)*c,Math.sin(l)*c+1.4,(Math.random()-.15)*2.2),rotVel:new I(Math.random()*9,Math.random()*9,Math.random()*9),life:0,maxLife:.58+Math.random()*.25})}}worldToScreen(t){const e=t.clone().project(this.camera);if(this.externalInput)return{x:(e.x*.5+.5)*this.viewportW,y:(-e.y*.5+.5)*this.viewportH};const n=this.canvas.getBoundingClientRect();return{x:(e.x*.5+.5)*n.width,y:(-e.y*.5+.5)*n.height}}bindPointerEvents(){this.canvas.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}updatePointerNdcFromXY(t,e,n,i){this.pointerNdc.x=t/Math.max(1,n)*2-1,this.pointerNdc.y=-(e/Math.max(1,i))*2+1}updatePointerNdc(t){const e=this.canvas.getBoundingClientRect();this.updatePointerNdcFromXY(t.clientX-e.left,t.clientY-e.top,e.width,e.height)}handlePointerDownXY(t,e){this.updatePointerNdcFromXY(t,e,this.viewportW,this.viewportH),this.beginInteractionFromNdc(t,e)}handlePointerMoveXY(t,e){this.updatePointerNdcFromXY(t,e,this.viewportW,this.viewportH),this.dragState&&this.moveDragFromNdc(t,e)}handlePointerUp(){this.onPointerUp()}beginInteractionFromNdc(t,e){if(this.mode!=="playing"||!this.engine||this.engine.paused||this.engine.finished)return;if(this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.selectedState){const o=this.raycaster.intersectObjects(Array.from(this.emptySlotPads.values()),!1);if(o.length>0){const a=o[0].object,l={shelfId:a.userData.emptyShelfId,slotIndex:a.userData.emptySlotIndex},c=this.selectedState;this.selectedState=null,this.setEmptyPadsActive(!1),this.flySelectedToSlot(c,l);return}}const n=Array.from(this.frontItemMeshes.values()),i=this.raycaster.intersectObjects(n,!0);if(i.length>0){let o=i[0].object;for(;o&&o.userData.shelfId===void 0;)o=o.parent;if(o){const a=o.userData.shelfId,l=o.userData.slotIndex;if(this.engine.canPickUp(a,l)){this.selectedState&&this.clearSelection();const c=o,h=new I;c.getWorldPosition(h);const u=c.getObjectByName("contact_shadow");u&&(u.visible=!1),this.fxRoot.attach(c),this.dragState={from:{shelfId:a,slotIndex:l},itemId:c.userData.itemId||"",mesh:c,originPos:h.clone(),targetSlot:null,pointerStartX:t,pointerStartY:e,movedEnough:!1};const d=c.userData.baseScale||c.scale.x;Te.killTweensOf(c.scale),Te.killTweensOf(c.position),Te.to(c.scale,{x:d*1.16,y:d*1.16,z:d*1.16,duration:.14,ease:"back.out(2.2)"}),Te.to(c.position,{z:h.z+.46,y:h.y+.16,duration:.12}),this.setEmptyPadsActive(!0),this.hoverRing.visible=!1,this.canvas.style.cursor="grabbing",this.audio.playPickup(),this.platform.vibrateShort("light"),this.hooks.onUserAction();return}}}const s=this.raycaster.intersectObjects(this.blockedMeshes,!0);if(s.length>0){let o=s[0].object;for(;o&&!o.userData.blockedReason;)o=o.parent;if(o){const a=o.userData.blockedReason;this.audio.playBounceBack(),this.platform.vibrateShort("light");const l=o.position.x;if(Te.killTweensOf(o.position),Te.timeline().to(o.position,{x:l-.08,duration:.05}).to(o.position,{x:l+.08,duration:.06}).to(o.position,{x:l,duration:.06}),a==="frozen")this.hooks.onToast?.("❄️ 已被冰冻，暂不可拖动！消除相邻货架即可破冰");else if(a==="locked"){const c=o.userData.unlockRequirement||1;this.hooks.onToast?.(`🔒 铁链锁定中！再消除 ${c} 组商品即可解锁`)}else a==="backRow"&&this.hooks.onToast?.("🌑 这是暗色后排商品！清空本格前排 3 个位置后会自动滑出");return}}this.selectedState&&this.clearSelection()}clearSelection(){this.selectedState&&(this.selectedState=null,this.setEmptyPadsActive(!1),this.syncItemsFromEngine(!1))}flySelectedToSlot(t,e){if(!this.engine||!this.engine.canDropAt(e.shelfId,e.slotIndex)){this.syncItemsFromEngine(!1);return}const n=new I;t.mesh.getWorldPosition(n),this.fxRoot.attach(t.mesh);const i=this.getSlotWorldPosition(e.shelfId,e.slotIndex);if(!i){this.fxRoot.remove(t.mesh),this.syncItemsFromEngine(!1);return}const s=Math.max(n.y,i.y)+.32,o=Te.timeline({onComplete:()=>{this.fxRoot.remove(t.mesh);const a=this.engine?.moveItem(t.from,e);a?.moved&&!a.matched&&(this.audio.playPlace(),this.platform.vibrateShort("light"))}});o.to(t.mesh.position,{x:(n.x+i.x)/2,y:s,z:i.z+.28,duration:.09,ease:"power1.out"}),o.to(t.mesh.position,{x:i.x,y:i.y,z:i.z,duration:.1,ease:"power2.in"}),this.hooks.onUserAction()}updateHoverHighlight(){if(this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.selectedState&&this.raycaster.intersectObjects(Array.from(this.emptySlotPads.values()),!1).length>0){this.canvas.style.cursor="pointer";return}const t=Array.from(this.frontItemMeshes.values()),e=this.raycaster.intersectObjects(t,!0);let n=null,i=null;if(e.length>0){let s=e[0].object;for(;s&&s.userData.shelfId===void 0;)s=s.parent;s&&(n=`${s.userData.shelfId}_${s.userData.slotIndex}`,i=s)}if(n!==this.hoveredKey){if(this.hoveredKey){const s=this.frontItemMeshes.get(this.hoveredKey);s&&s!==this.selectedState?.mesh&&Te.to(s.position,{y:s.userData.baseY??s.position.y,duration:.15})}if(this.hoveredKey=n,i){this.canvas.style.cursor="grab";const s=i.userData.baseY??i.position.y;Te.to(i.position,{y:s+.08,duration:.15,ease:"back.out(2)"});const o=new I;i.getWorldPosition(o),this.hoverRing.position.set(o.x,o.y-.06,o.z),this.hoverRing.visible=!0}else{this.hoverRing.visible=!1;const s=this.raycaster.intersectObjects(this.blockedMeshes,!0);this.canvas.style.cursor=s.length>0?"not-allowed":"default"}}}moveDragFromNdc(t,e){if(!this.dragState||!this.engine)return;Math.hypot(t-this.dragState.pointerStartX,e-this.dragState.pointerStartY)>10&&(this.dragState.movedEnough=!0),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.ray.intersectPlane(this.dragPlane,this.tempVec)&&(this.dragState.mesh.position.x=this.tempVec.x,this.dragState.mesh.position.y=this.tempVec.y-.14,this.dragState.mesh.position.z=.72);const n=this.findNearestEmptySlot(this.dragState.mesh.position);this.dragState.targetSlot=n?n.addr:null,n?(this.highlightGroup.visible=!0,this.highlightGroup.position.copy(n.worldPos),this.highlightGroup.position.y+=.02):this.highlightGroup.visible=!1}getSlotWorldPosition(t,e){const n=this.shelfVisuals.get(t);if(!n)return null;const i=new I(qo[e],-qe/2+.125,.26);return n.group.localToWorld(i)}findNearestEmptySlot(t){if(!this.engine)return null;let e=1.32,n=null;for(const i of this.engine.shelves)if(!(i.isLocked||i.layers.length===0))for(let s=0;s<3;s++){if(i.layers[0][s].itemId!==null)continue;const o=this.getSlotWorldPosition(i.id,s);if(!o)continue;const a=Math.hypot(t.x-o.x,t.y-o.y);a<e&&(e=a,n={addr:{shelfId:i.id,slotIndex:s},worldPos:o})}return n}startLoop(){const t=e=>{this.rafId=requestAnimationFrame(t);const n=Math.min(.05,(e-this.lastTime)/1e3);this.lastTime=e;const i=e*.001;for(const s of this.motes)s.position.y=s.userData.baseY+Math.sin(i+s.userData.phase)*.28;if(this.mode==="lobby")this.lobbyAngle+=n*.26,this.lobbyRoot.rotation.y=Math.sin(this.lobbyAngle)*.45;else if(this.engine){this.engine.tick(n),this.updateConveyorShelves(n);const s=this.dragState?.itemId||this.selectedState?.itemId||null,o=1+Math.sin(e*.007)*(s?.1:.04);for(const a of this.emptySlotPads.values())a.scale.set(o,o,1);if(s){const a=Math.abs(Math.sin(e*.01))*.07;for(const l of this.frontItemMeshes.values())l===this.dragState?.mesh||l===this.selectedState?.mesh||l.userData.itemId===s&&(l.position.y=(l.userData.baseY??0)+a)}if(this.highlightGroup.visible){const a=1+Math.sin(e*.012)*.1;this.highlightGroup.scale.set(a,1,a);const l=this.highlightGroup.getObjectByName("drop_arrow");l&&(l.position.y=.72+Math.sin(e*.012)*.09)}}this.updateParticles(n),this.hooks.onPostRender?(this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.clearDepth(),this.hooks.onPostRender(this.renderer)):this.renderer.render(this.scene,this.camera)};this.rafId=requestAnimationFrame(t)}updateConveyorShelves(t){if(!this.engine||this.engine.paused||this.engine.finished)return;const n=this.engine.config.cols*(nn+Xo),i=n/2;for(const s of this.engine.shelves){if(!s.isConveyor)continue;const o=this.shelfVisuals.get(s.id);if(!o)continue;const a=s.conveyorDir??1;o.group.position.x+=a*.42*t,o.group.position.x>i?o.group.position.x-=n:o.group.position.x<-i&&(o.group.position.x+=n)}}updateParticles(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life+=t,n.life>=n.maxLife){this.fxRoot.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}n.vel.y-=6.8*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=n.rotVel.x*t,n.mesh.rotation.y+=n.rotVel.y*t;const i=1-n.life/n.maxLife;n.mesh.scale.setScalar(Math.max(.01,i))}}clearGroup(t){for(;t.children.length>0;)t.remove(t.children[0])}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.canvas.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),this.renderer.dispose()}}const Cc=3;class Qx{constructor(t,e,n){Z(this,"config");Z(this,"shelves");Z(this,"timeLeft");Z(this,"freezeTimeLeft",0);Z(this,"combo",0);Z(this,"maxCombo",0);Z(this,"comboTimer",0);Z(this,"score",0);Z(this,"coinsEarned",0);Z(this,"matchesCleared",0);Z(this,"paused",!1);Z(this,"finished",!1);Z(this,"hasTempTray",!1);Z(this,"idleSeconds",0);Z(this,"callbacks");this.config=t,this.shelves=e,this.timeLeft=t.timeLimitSec,this.callbacks=n}getShelf(t){return this.shelves.find(e=>e.id===t)}canPickUp(t,e){if(this.paused||this.finished)return!1;const n=this.getShelf(t);if(!n||n.isLocked||n.layers.length===0)return!1;const i=n.layers[0][e];return!(!i||!i.itemId||i.isFrozen)}canDropAt(t,e){if(this.paused||this.finished)return!1;const n=this.getShelf(t);if(!n||n.isLocked||n.layers.length===0)return!1;const i=n.layers[0][e];return!!(i&&i.itemId===null)}moveItem(t,e){if(t.shelfId===e.shelfId&&t.slotIndex===e.slotIndex)return{moved:!1,matched:!1,revealedMystery:!1};if(!this.canPickUp(t.shelfId,t.slotIndex)||!this.canDropAt(e.shelfId,e.slotIndex))return{moved:!1,matched:!1,revealedMystery:!1};const n=this.getShelf(t.shelfId),i=this.getShelf(e.shelfId),s=n.layers[0][t.slotIndex],o=i.layers[0][e.slotIndex],a=!!s.isMystery;o.itemId=s.itemId,o.isFrozen=!1,o.isMystery=!1,s.itemId=null,s.isFrozen=!1,s.isMystery=!1,this.idleSeconds=0,a&&this.callbacks.onMysteryRevealed([{shelfId:e.shelfId,slotIndex:e.slotIndex}]),this.checkAndAdvanceShelf(n);const l=this.checkShelfMatch(i);return this.callbacks.onStateChanged(),this.checkEndConditions(),{moved:!0,matched:l,revealedMystery:a}}checkShelfMatch(t){if(t.layers.length===0)return!1;const e=t.layers[0],n=e[0].itemId;if(!n||e[1].itemId!==n||e[2].itemId!==n||e.some(o=>o.isFrozen||o.isMystery))return!1;e[0].itemId=null,e[1].itemId=null,e[2].itemId=null,this.combo=this.comboTimer>0?this.combo+1:1,this.comboTimer=Cc,this.combo>this.maxCombo&&(this.maxCombo=this.combo);const i=100*this.combo,s=5*this.combo;return this.score+=i,this.coinsEarned+=s,this.matchesCleared+=1,this.callbacks.onMatch({shelfId:t.id,itemId:n,combo:this.combo,pointsEarned:i,coinsEarned:s,slotIndices:[0,1,2]}),this.callbacks.onComboChanged(this.combo,1),this.triggerNeighborEffects(t),this.checkLockedShelves(),this.checkAndAdvanceShelf(t),!0}triggerNeighborEffects(t){const e=[],n=[];for(const i of this.shelves){if(i.isTempTray||i.id===t.id||i.layers.length===0)continue;Math.abs(i.row-t.row)+Math.abs(i.col-t.col)<=1&&i.layers[0].forEach((o,a)=>{o.isFrozen&&(o.isFrozen=!1,e.push({shelfId:i.id,slotIndex:a})),o.isMystery&&(o.isMystery=!1,n.push({shelfId:i.id,slotIndex:a}))})}e.length>0&&this.callbacks.onIceBroken(e),n.length>0&&this.callbacks.onMysteryRevealed(n)}checkLockedShelves(){for(const t of this.shelves)t.isLocked&&t.unlockRequirement!==void 0&&(t.unlockRequirement=Math.max(0,t.unlockRequirement-1),t.unlockRequirement===0&&(t.isLocked=!1,this.callbacks.onShelfUnlocked(t.id)))}checkAndAdvanceShelf(t){if(t.layers.length<=1)return;t.layers[0].every(n=>n.itemId===null)&&(t.layers.shift(),this.callbacks.onLayerAdvanced(t.id))}tick(t){this.paused||this.finished||(this.idleSeconds+=t,this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer===0&&this.combo>0?(this.combo=0,this.callbacks.onComboChanged(0,0)):this.combo>0&&this.callbacks.onComboChanged(this.combo,this.comboTimer/Cc)),this.freezeTimeLeft>0?this.freezeTimeLeft=Math.max(0,this.freezeTimeLeft-t):this.timeLeft=Math.max(0,this.timeLeft-t),this.callbacks.onTimerTick(this.timeLeft,this.config.timeLimitSec,this.freezeTimeLeft),this.timeLeft<=0&&(this.finished=!0,this.callbacks.onFail("timeout")))}getRemainingItemCount(){let t=0;for(const e of this.shelves)for(const n of e.layers)for(const i of n)i.itemId!==null&&(t+=1);return t}checkEndConditions(){if(this.finished)return;if(this.getRemainingItemCount()===0){this.finished=!0;const e=this.timeLeft/Math.max(1,this.config.timeLimitSec),n=e>=.45?3:e>=.2?2:1,i=Math.max(20,this.coinsEarned+n*15);this.callbacks.onVictory({levelId:this.config.levelId,stars:n,coins:i,score:this.score,maxCombo:this.maxCombo,timeRemaining:Math.ceil(this.timeLeft)});return}this.countUnlockedEmptyFrontSlots()===0&&(this.finished=!0,this.callbacks.onFail("deadlock"))}countUnlockedEmptyFrontSlots(){let t=0;for(const e of this.shelves)if(!(e.isLocked||e.layers.length===0))for(const n of e.layers[0])n.itemId===null&&(t+=1);return t}applyMagnet(){if(this.finished)return null;const t=new Map;for(const o of this.shelves)o.layers.forEach((a,l)=>{a.forEach((c,h)=>{if(!c.itemId)return;let u=0;c.isFrozen&&(u+=5),c.isMystery&&(u+=4),o.isLocked&&(u+=3),l>0&&(u+=2);const d=t.get(c.itemId)??[];d.push({shelf:o,layerIdx:l,slotIdx:h,slot:c,priority:u}),t.set(c.itemId,d)})});let e=null,n=-1;for(const[o,a]of t.entries()){if(a.length<3)continue;const c=[...a].sort((h,u)=>u.priority-h.priority).slice(0,3).reduce((h,u)=>h+u.priority,0);c>n&&(n=c,e=o)}if(!e)return null;const i=t.get(e).sort((o,a)=>a.priority-o.priority).slice(0,3),s=[];for(const o of i)o.slot.itemId=null,o.slot.isFrozen=!1,o.slot.isMystery=!1,s.push({shelfId:o.shelf.id,slotIndex:o.slotIdx});this.combo=this.comboTimer>0?this.combo+1:1,this.comboTimer=Cc,this.combo>this.maxCombo&&(this.maxCombo=this.combo),this.score+=100*this.combo,this.coinsEarned+=5*this.combo,this.matchesCleared+=1,this.idleSeconds=0,this.checkLockedShelves();for(const o of this.shelves)this.checkAndAdvanceShelf(o);return this.callbacks.onMatch({shelfId:i[0].shelf.id,itemId:e,combo:this.combo,pointsEarned:100*this.combo,coinsEarned:5*this.combo,slotIndices:[0,1,2]}),this.callbacks.onComboChanged(this.combo,1),this.callbacks.onStateChanged(),this.checkEndConditions(),{clearedItemId:e,clearedCoords:s}}applyFreeze(){this.freezeTimeLeft=30,this.idleSeconds=0,this.callbacks.onTimerTick(this.timeLeft,this.config.timeLimitSec,this.freezeTimeLeft)}applyShuffle(){const t=[],e=[];for(const n of this.shelves)if(!(n.isLocked||n.layers.length===0))for(const i of n.layers[0])i.itemId&&!i.isFrozen&&(t.push(i),e.push(i.itemId));if(e.length<2)return!1;for(let n=e.length-1;n>0;n--){const i=Math.floor(Math.random()*(n+1));[e[n],e[i]]=[e[i],e[n]]}t.forEach((n,i)=>{n.itemId=e[i],n.isMystery=!1});for(const n of this.shelves){if(n.isLocked||n.layers.length===0)continue;const i=n.layers[0];if(i[0].itemId&&i[0].itemId===i[1].itemId&&i[1].itemId===i[2].itemId){const s=t.find(o=>o.itemId!==i[0].itemId);if(s&&s.itemId){const o=i[2].itemId;i[2].itemId=s.itemId,s.itemId=o}}}return this.idleSeconds=0,this.callbacks.onStateChanged(),!0}applyTempTray(){if(this.hasTempTray)return!1;this.hasTempTray=!0;const t={id:"shelf_temp_tray",row:this.config.rows,col:1,isTempTray:!0,layers:[[{itemId:null},{itemId:null},{itemId:null}]]};return this.shelves.push(t),this.finished=!1,this.paused=!1,this.idleSeconds=0,this.callbacks.onTrayAdded(t),this.callbacks.onStateChanged(),!0}applyRevive(){this.finished=!1,this.paused=!1,this.timeLeft=Math.max(this.timeLeft,0)+60,this.idleSeconds=0,this.applyMagnet(),this.callbacks.onTimerTick(this.timeLeft,this.config.timeLimitSec,this.freezeTimeLeft),this.callbacks.onStateChanged()}debugForceDeadlock(){this.finished=!0,this.callbacks.onFail("deadlock")}debugForceWin(){for(const t of this.shelves)for(const e of t.layers)for(const n of e)n.itemId=null;this.callbacks.onStateChanged(),this.checkEndConditions()}}function Hd(r,t){const e=[];return r>=5&&(r===5||t==="hard"||r%2===1)&&e.push("frozen"),r>=12&&(r===12||t==="hard"||r%3===0)&&e.push("locked"),r>=20&&(r===20||t==="hard"||r%4===0)&&e.push("conveyor"),r>=30&&(r===30||t==="hard"||r%3===1)&&e.push("mystery"),t==="bonus"?r>=20?["conveyor"]:[]:e}function Wd(r){if(r===1)return{levelId:1,timeLimitSec:120,rows:3,cols:2,skuCount:4,totalGroups:4,maxLayers:1,initialEmptySlots:5,mechanics:[],difficultyTag:"tutorial"};if(r===2)return{levelId:2,timeLimitSec:150,rows:4,cols:3,skuCount:7,totalGroups:11,maxLayers:2,initialEmptySlots:5,mechanics:[],difficultyTag:"normal"};if(r===3)return{levelId:3,timeLimitSec:180,rows:5,cols:3,skuCount:10,totalGroups:18,maxLayers:3,initialEmptySlots:5,mechanics:[],difficultyTag:"hard"};if(r===4)return{levelId:4,timeLimitSec:180,rows:5,cols:3,skuCount:12,totalGroups:20,maxLayers:3,initialEmptySlots:4,mechanics:[],difficultyTag:"normal"};if(r>=5&&r<=15){const u=(r-5)/10,d=r%3===0,f=d?"hard":"normal",_=5,g=3,m=r>=10?4:3,p=Math.min(18,Math.round(14+u*4)+(d?1:0)),x=Math.min(_*g*m-3,Math.round(22+u*10)+(d?2:0));return{levelId:r,timeLimitSec:Math.round(180+u*30),rows:_,cols:g,skuCount:p,totalGroups:x,maxLayers:m,initialEmptySlots:3,mechanics:Hd(r,f),difficultyTag:f}}const t=(r-16)%4,e=t===2?"hard":t===3?"bonus":"normal",n=Math.min(1,(r-16)/34),i=5,s=3,o=e==="bonus"?3:r>=28?5:4,a=Math.round(18+n*7),l=e==="bonus"?Math.max(12,a-5):Math.min(25,a+(e==="hard"?2:0)),c=Math.floor((i*s*o*3-6)/3),h=e==="bonus"?24:Math.round(28+n*14)+(e==="hard"?3:0);return{levelId:r,timeLimitSec:e==="bonus"?210:Math.round(210+n*30),rows:i,cols:s,skuCount:l,totalGroups:Math.min(c,h),maxLayers:o,initialEmptySlots:e==="hard"?2:3,mechanics:Hd(r,e),difficultyTag:e}}const Xd=Array.from({length:50},(r,t)=>Wd(t+1));function ty(r){const t=Math.max(1,Math.floor(r));return t<=Xd.length?Xd[t-1]:Wd(t)}function Yd(r){const t=r.replace("#",""),e=parseInt(t,16);return[e>>16&255,e>>8&255,e&255]}function ey(r,t){const[e,n,i]=Yd(r),[s,o,a]=Yd(t);return Math.hypot(e-s,n-o,i-a)}function $n(r,t){for(let e=r.length-1;e>0;e--){const n=Math.floor(t()*(e+1));[r[e],r[n]]=[r[n],r[e]]}return r}function ny(r){let t=r>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function iy(r,t,e){const n=Math.min(t,r.length),i=$n([...r],e),s=[];if(i.length===0)return s;for(s.push(i.shift());s.length<n&&i.length>0;){let o=0,a=-1;for(let l=0;l<i.length;l++){let c=1/0;for(const h of s){const u=ey(i[l].primaryColor,h.primaryColor);u<c&&(c=u)}c>a&&(a=c,o=l)}s.push(i.splice(o,1)[0])}return s}function qd(r){const t=r[0].itemId;return t!==null&&t===r[1].itemId&&t===r[2].itemId}function sy(r,t,e=Date.now()){const n=ny(e^r.levelId*2654435761),i=Zx(t,r.skuCount),s=iy(i,r.skuCount,n),o=s.map(F=>F.id),a=[];for(let F=0;F<r.totalGroups;F++){const D=s[F%s.length];a.push(D.id)}$n(a,n);const l=[],c=r.rows*r.cols;for(let F=0;F<r.rows;F++)for(let D=0;D<r.cols;D++){const W=r.mechanics.includes("conveyor")&&F===0;l.push({id:`shelf_${F}_${D}`,row:F,col:D,isConveyor:W,conveyorDir:W?1:void 0,layers:[]})}const h=new Set;if(r.mechanics.includes("locked")&&c>=6){const F=r.difficultyTag==="hard"&&c>=9?2:1,D=Array.from({length:c},(W,G)=>G).filter(W=>!l[W].isConveyor);$n(D,n);for(let W=0;W<Math.min(F,D.length);W++){const G=D[W];h.add(G),l[G].isLocked=!0,l[G].unlockRequirement=r.difficultyTag==="hard"?3:2}}const u=r.totalGroups*3,d=c*3,f=l.map((F,D)=>({s:F,idx:D})).filter(({idx:F})=>!h.has(F)),_=Math.min(Math.max(1,r.initialEmptySlots),Math.max(1,f.length*3-6)),g=u+_,m=Math.max(1,Math.min(r.maxLayers,Math.ceil(g/d)));for(const F of l)for(let D=0;D<m;D++)F.layers.push([{itemId:null},{itemId:null},{itemId:null}]);const p=[],x=[];for(const{idx:F}of f)for(let D=0;D<3;D++)x.push({shelfIdx:F,slotIdx:D});$n(x,n);const y=new Set;for(const F of x){if(p.length>=_)break;(!y.has(F.shelfIdx)||y.size>=f.length)&&(p.push(F),y.add(F.shelfIdx))}const v=new Set(p.map(F=>`${F.shelfIdx}_${F.slotIdx}`)),b=[],T=[],A=[];for(let F=0;F<l.length;F++)for(let D=0;D<l[F].layers.length;D++)for(let W=0;W<3;W++)if(D===0){if(v.has(`${F}_${W}`))continue;h.has(F)?T.push({shelfIdx:F,layerIdx:D,slotIdx:W}):b.push({shelfIdx:F,layerIdx:D,slotIdx:W})}else A.push({shelfIdx:F,layerIdx:D,slotIdx:W});$n(b,n),$n(T,n),$n(A,n);const C=Math.min(2,a.length,Math.floor(b.length/3)),M=[];for(let F=0;F<C;F++){const D=a.shift();M.push(D,D,D)}const S=[];for(const F of a)S.push(F,F,F);$n(S,n);const L=[...b,...T,...A],k=[...M,...S],O=new Set,z=Math.min(L.length,k.length);for(let F=0;F<z;F++){const D=L[F],W=k[F];l[D.shelfIdx].layers[D.layerIdx][D.slotIdx].itemId=W,F<M.length&&O.add(`${D.shelfIdx}_${D.layerIdx}_${D.slotIdx}`)}for(const F of l)for(;F.layers.length>1&&F.layers[F.layers.length-1].every(D=>D.itemId===null);)F.layers.pop();if(ry(l),r.mechanics.includes("frozen")){const F=r.difficultyTag==="hard"?4:2,D=[];l.forEach((W,G)=>{W.isLocked||W.layers[0].forEach((st,ht)=>{st.itemId&&!O.has(`${G}_0_${ht}`)&&D.push(st)})}),$n(D,n);for(let W=0;W<Math.min(F,D.length);W++)D[W].isFrozen=!0}if(r.mechanics.includes("mystery")){const F=r.difficultyTag==="hard"?5:3,D=[];l.forEach((W,G)=>{W.isLocked||W.layers[0].forEach((st,ht)=>{st.itemId&&!st.isFrozen&&!O.has(`${G}_0_${ht}`)&&D.push(st)})}),$n(D,n);for(let W=0;W<Math.min(F,D.length);W++)D[W].isMystery=!0}return{shelves:l,usedItemIds:o}}function ry(r){for(let t=0;t<4;t++){let e=!1;for(let n=0;n<r.length;n++){const i=r[n];for(let s=0;s<i.layers.length;s++){const o=i.layers[s];if(!qd(o))continue;e=!0;const a=o[0].itemId;let l=!1;for(let c=0;c<r.length&&!l;c++){if(c===n)continue;const h=r[c];for(let u=0;u<h.layers.length&&!l;u++){const d=h.layers[u];for(let f=0;f<3;f++){const _=d[f].itemId;if(_&&_!==a)if(d[f].itemId=a,qd(d))d[f].itemId=_;else{o[2].itemId=_,l=!0;break}}}}}}if(!e)break}}const oy=9e4;class ay{constructor(){Z(this,"platformName","web-mock");Z(this,"lastInterstitialAt",0);Z(this,"bannerVisible",!1)}getStorage(t){try{return window.localStorage.getItem(t)}catch{return null}}setStorage(t,e){try{window.localStorage.setItem(t,e)}catch{}}removeStorage(t){try{window.localStorage.removeItem(t)}catch{}}vibrateShort(t="light"){if(typeof navigator<"u"&&"vibrate"in navigator){const e=t==="heavy"?28:t==="medium"?16:9;try{navigator.vibrate(e)}catch{}}}showRewardedVideo(t,e="激励视频广告"){return new Promise(n=>{const i=document.getElementById("modal-layer")||document.body,s=document.createElement("div");s.className="mock-ad-overlay";let o=3,a=!1;const l=f=>{a||(a=!0,window.clearInterval(d),s.remove(),n({completed:f,placement:t}))};s.innerHTML=`
        <div class="mock-ad-card">
          <div class="mock-ad-badge">模拟激励视频 · Web Mock</div>
          <div class="mock-ad-title">${e}</div>
          <div class="mock-ad-screen">
            <div class="mock-ad-promo">🛒 爆款超市大促销</div>
            <div class="mock-ad-countdown" data-role="countdown">${o}s</div>
            <div class="mock-ad-sub">完整观看 3 秒后即可领取奖励</div>
          </div>
          <div class="mock-ad-actions">
            <button class="btn-secondary" data-role="close-early">中途关闭（不发奖）</button>
            <button class="btn-primary" data-role="claim" disabled>观看中 (3s)</button>
          </div>
        </div>
      `;const c=s.querySelector('[data-role="countdown"]'),h=s.querySelector('[data-role="close-early"]'),u=s.querySelector('[data-role="claim"]');h.addEventListener("click",()=>l(!1)),u.addEventListener("click",()=>{u.disabled||l(!0)});const d=window.setInterval(()=>{o-=1,o<=0?(window.clearInterval(d),c.textContent="✓ 已看完",u.disabled=!1,u.textContent="领取奖励"):(c.textContent=`${o}s`,u.textContent=`观看中 (${o}s)`)},1e3);i.appendChild(s)})}async showInterstitial(t){if(t<=3)return!1;const e=Date.now();return e-this.lastInterstitialAt<oy?!1:(this.lastInterstitialAt=e,new Promise(n=>{const i=document.getElementById("modal-layer")||document.body,s=document.createElement("div");s.className="mock-ad-overlay",s.innerHTML=`
        <div class="mock-ad-card mock-interstitial">
          <div class="mock-ad-badge">模拟插屏广告（90s 冷却）</div>
          <div class="mock-ad-title">稍作休息，精彩继续</div>
          <div class="mock-ad-screen compact">
            <div class="mock-ad-promo">✨ 微信流量主插屏位预览</div>
          </div>
          <button class="btn-primary" data-role="dismiss">关闭广告</button>
        </div>
      `,s.querySelector('[data-role="dismiss"]')?.addEventListener("click",()=>{s.remove(),n(!0)}),i.appendChild(s)}))}showBanner(t){this.bannerVisible=t;const e=document.getElementById("banner-slot");e&&(this.bannerVisible?(e.classList.remove("hidden"),e.innerHTML=`
        <div class="mock-banner-inner">
          <span class="mock-banner-tag">广告</span>
          <span>微信流量主 Banner 预览（局内自动隐藏防误触）</span>
        </div>
      `):(e.classList.add("hidden"),e.innerHTML=""))}submitScore(t,e){console.info(`[PlatformMock] submitScore: level=${t}, stars=${e}`)}async shareToFriend(t="我整理货架强迫症治好了！快来挑战 3D 超市三消！"){return console.info(`[PlatformMock] shareToFriend: "${t}"`),!0}getQueryParam(t){try{return new URLSearchParams(window.location.search).get(t)}catch{return null}}}const sn={appName:"爆款理货员：3D超市三消",adEnabled:!1,freeDailyBoostQuota:5,adUnits:{rewardedVideoId:"adunit-rewarded-placeholder",interstitialId:"adunit-interstitial-placeholder",bannerId:"adunit-banner-placeholder"},share:{title:"整理货架太解压了！快来试试这款 3D 超市三消",imageUrl:"assets/share-cover.jpg"},compliance:{ageRating:"8+",ageTitle:"CADPA 适龄提示（8+）",ageDetails:["1. 本游戏是一款休闲益智类 3D 货架整理三消游戏，适用于年满 8 周岁及以上的用户，建议未成年人在家长监护下使用游戏产品。","2. 本游戏以超市货架整理为背景，画面明亮温馨，无暴力、恐怖、血腥等不良内容，锻炼观察力与空间规划能力。","3. 本游戏为单机休闲体验，无用户间陌生人语音/文字社交系统，无内购充值消费功能。"],healthAdviceLines:["抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。","适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。"]}},ly=9e4,$d="wx_free_boost_quota_v1";function cy(){const r=new Date;return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}class hy{constructor(t={}){Z(this,"platformName","wechat-minigame");Z(this,"adUnits");Z(this,"rewardedAd",null);Z(this,"interstitialAd",null);Z(this,"bannerAd",null);Z(this,"lastInterstitialAt",0);this.adUnits={...sn.adUnits,...t},this.initWeChatRuntimeFeatures()}initWeChatRuntimeFeatures(){if(wx){try{wx.showShareMenu?.({withShareTicket:!0,menus:["shareAppMessage","shareTimeline"]}),wx.onShareAppMessage?.(()=>({title:sn.share.title,imageUrl:sn.share.imageUrl})),wx.onShareTimeline?.(()=>({title:sn.share.title,imageUrl:sn.share.imageUrl}))}catch{}try{const t=wx.getUpdateManager?.();t?.onUpdateReady(()=>{wx.showModal?.({title:"版本更新提示",content:"新版本已准备就绪，重启小游戏体验最新关卡与优化？",showCancel:!1,success:e=>{e.confirm&&t.applyUpdate()}})})}catch{}try{wx.onMemoryWarning?.(t=>{console.warn("[WeChat] Memory warning level:",t.level)})}catch{}}}hasValidAdId(t){return sn.adEnabled}tryConsumeFreeBoostQuota(){const t=cy();let e=0;try{const n=this.getStorage($d);if(n){const i=JSON.parse(n);i.date===t&&(e=i.used??0)}}catch{e=0}return e>=sn.freeDailyBoostQuota?!1:(this.setStorage($d,JSON.stringify({date:t,used:e+1})),!0)}getStorage(t){try{const e=wx?.getStorageSync(t);return e?String(e):null}catch{return null}}setStorage(t,e){try{wx?.setStorageSync(t,e)}catch{}}removeStorage(t){try{wx?.removeStorageSync(t)}catch{}}vibrateShort(t="light"){try{wx?.vibrateShort({type:t})}catch{}}showRewardedVideo(t){if(!this.hasValidAdId(this.adUnits.rewardedVideoId)||!wx?.createRewardedVideoAd){const n=this.tryConsumeFreeBoostQuota();return Promise.resolve({completed:n,placement:t})}this.rewardedAd||(this.rewardedAd=wx.createRewardedVideoAd({adUnitId:this.adUnits.rewardedVideoId}));const e=this.rewardedAd;return new Promise(n=>{let i=!1;const s=()=>{e.offClose(o),e.offError(a)},o=l=>{if(i)return;i=!0,s();const c=l===void 0||!!l.isEnded;n({completed:c,placement:t})},a=()=>{i||(i=!0,s(),n({completed:!1,placement:t}))};e.onClose(o),e.onError(a),e.show().catch(()=>{e.load().then(()=>e.show()).catch(()=>a())})})}async showInterstitial(t){if(t<=3||!this.hasValidAdId(this.adUnits.interstitialId)||!wx?.createInterstitialAd)return!1;const e=Date.now();if(e-this.lastInterstitialAt<ly)return!1;this.lastInterstitialAt=e,this.interstitialAd||(this.interstitialAd=wx.createInterstitialAd({adUnitId:this.adUnits.interstitialId}),this.interstitialAd.onError(()=>{}));try{return await this.interstitialAd.show(),!0}catch{return!1}}showBanner(t){if(!(!this.hasValidAdId(this.adUnits.bannerId)||!wx?.createBannerAd))if(t){if(!this.bannerAd){const e=wx.getSystemInfoSync(),n=Math.min(320,e.windowWidth),i=wx.createBannerAd({adUnitId:this.adUnits.bannerId,style:{left:(e.windowWidth-n)/2,top:e.windowHeight-80,width:n}});i.onResize?.(s=>{i.style.top=Math.max(0,e.windowHeight-s.height),i.style.left=Math.max(0,(e.windowWidth-s.width)/2)}),i.onError(()=>{}),this.bannerAd=i}this.bannerAd.show().catch(()=>{})}else this.bannerAd?.hide()}submitScore(t,e){try{wx?.setUserCloudStorage?.({KVDataList:[{key:"level",value:String(t)},{key:"stars",value:String(e)}]})}catch{}}async shareToFriend(t=sn.share.title){try{return wx?.shareAppMessage({title:t,imageUrl:sn.share.imageUrl}),!0}catch{return!1}}getQueryParam(t){try{return wx?.getLaunchOptionsSync?.()?.query?.[t]??null}catch{return null}}}let Rc=null;function uy(){const r=globalThis;return typeof r.wx<"u"&&typeof r.wx.getSystemInfoSync=="function"}function dy(){return Rc||(Rc=uy()?new hy:new ay),Rc}const fy=[{type:"magnet",icon:"🧲",label:"强力磁铁",bg:"#EF5350"},{type:"freeze",icon:"❄️",label:"时间冻结",bg:"#29B6F6"},{type:"shuffle",icon:"🔀",label:"全部打乱",bg:"#AB47BC"},{type:"tray",icon:"🧺",label:"暂存台",bg:"#26A69A"}];class py{constructor(t,e,n,i,s,o,a,l){Z(this,"uiCanvas");Z(this,"ctx");Z(this,"uiTexture");Z(this,"uiScene",new hl);Z(this,"uiCamera",new Pl(-1,1,1,-1,0,1));Z(this,"screen","lobby");Z(this,"modal",null);Z(this,"levelConfig",null);Z(this,"timeLeft",120);Z(this,"timeLimit",120);Z(this,"frozenLeft",0);Z(this,"combo",0);Z(this,"hasTempTray",!1);Z(this,"guidedMove",null);Z(this,"toastText",null);Z(this,"toastExpireAt",0);Z(this,"floatings",[]);Z(this,"hitRects",[]);Z(this,"dirty",!0);Z(this,"lastDrawMs",0);this.width=t,this.height=e,this.safeTop=i,this.safeBottom=s,this.menuBottom=o,this.save=a,this.actions=l,this.uiCanvas=qn(Math.round(t*n),Math.round(e*n)),this.ctx=this.uiCanvas.getContext("2d"),this.ctx.scale(n,n),this.uiTexture=new On(this.uiCanvas),this.uiTexture.minFilter=vn,this.uiTexture.magFilter=vn,this.uiTexture.colorSpace=Me;const c=new X(new zn(2,2),new De({map:this.uiTexture,transparent:!0,depthTest:!1,depthWrite:!1}));this.uiScene.add(c)}get topBarY(){return Math.max(this.safeTop+8,this.menuBottom+8)}showLobby(){this.screen="lobby",this.modal=null,this.guidedMove=null,this.dirty=!0}showGameHud(t){this.screen="playing",this.levelConfig=t,this.timeLeft=t.timeLimitSec,this.timeLimit=t.timeLimitSec,this.frozenLeft=0,this.combo=0,this.hasTempTray=!1,this.modal=null,this.dirty=!0}showHandGuide(t){this.guidedMove=t,this.dirty=!0}hideHandGuide(){this.guidedMove&&(this.guidedMove=null,this.dirty=!0)}setTempTrayActive(t){this.hasTempTray=t,this.dirty=!0}updateTimer(t,e,n){const i=Math.ceil(this.timeLeft),s=Math.ceil(t),o=Math.ceil(this.frozenLeft),a=Math.ceil(n);this.timeLeft=t,this.timeLimit=e,this.frozenLeft=n,(i!==s||o!==a)&&(this.dirty=!0)}updateCombo(t){this.combo!==t&&(this.combo=t,this.dirty=!0)}openPause(){this.modal={kind:"pause"},this.dirty=!0}openVictory(t){this.guidedMove=null,this.modal={kind:"victory",ev:t,doubled:!1},this.dirty=!0}openFail(t,e){this.guidedMove=null,this.modal={kind:"fail",reason:t,canOfferTray:e},this.dirty=!0}closeModal(){this.modal=null,this.dirty=!0}showToast(t){this.toastText=t,this.toastExpireAt=Date.now()+2200,this.dirty=!0}spawnFloatingText(t,e,n,i="#FF9800"){this.floatings.push({x:t,y:e,text:n,color:i,age:0}),this.dirty=!0}markDirty(){this.dirty=!0}handleTap(t,e){for(let n=this.hitRects.length-1;n>=0;n--){const i=this.hitRects[n];if(t>=i.x&&t<=i.x+i.w&&e>=i.y&&e<=i.y+i.h)return i.onClick(),!0}return this.modal!==null||this.screen==="lobby"}renderOverlay(t){const e=Date.now(),n=Math.min(.05,(e-(this.lastDrawMs||e))/1e3);if(this.lastDrawMs=e,this.floatings.length>0){for(let i=this.floatings.length-1;i>=0;i--)this.floatings[i].age+=n,this.floatings[i].age>.95&&this.floatings.splice(i,1);this.dirty=!0}this.toastText&&e>this.toastExpireAt&&(this.toastText=null,this.dirty=!0),this.dirty&&(this.redraw(),this.uiTexture.needsUpdate=!0,this.dirty=!1),t.render(this.uiScene,this.uiCamera)}redraw(){const t=this.ctx,e=this.width,n=this.height;t.clearRect(0,0,e,n),this.hitRects=[],this.screen==="lobby"?this.drawLobby(t,e,n):(this.drawHud(t,e,n),this.guidedMove&&!this.modal&&this.drawGuidedMove(t,e,n,this.guidedMove));for(const i of this.floatings){const s=i.age/.95;t.save(),t.globalAlpha=Math.max(0,1-s),t.font="bold 20px sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=4,t.strokeStyle="#FFFFFF";const o=i.y-s*55;t.strokeText(i.text,i.x,o),t.fillStyle=i.color,t.fillText(i.text,i.x,o),t.restore()}this.modal&&this.drawModal(t,e,n),this.toastText&&this.drawToast(t,e)}drawLobby(t,e,n){const i=this.save.getState(),s=this.topBarY;this.drawPill(t,14,s,80,34,"rgba(255,255,255,0.92)"),this.drawText(t,`⭐ ${i.stars}`,54,s+17,"#4A2311",14,!0),this.drawPill(t,102,s,88,34,"rgba(255,255,255,0.92)"),this.drawText(t,`🪙 ${i.coins}`,146,s+17,"#4A2311",14,!0),this.drawButton(t,e-142,s,38,34,sn.compliance.ageRating,"#2ECC71","#FFFFFF",13,()=>{this.modal={kind:"ageRating"},this.dirty=!0}),this.drawButton(t,e-96,s,38,34,"📖","rgba(255,255,255,0.92)","#4A2311",16,()=>{this.modal={kind:"codex",page:0},this.dirty=!0}),this.drawButton(t,e-50,s,38,34,i.soundEnabled?"🔊":"🔇","rgba(255,255,255,0.92)","#4A2311",16,()=>this.actions.onToggleSound());const o=Math.min(276,e-40);this.drawRoundRect(t,(e-o)/2,s+46,o,56,18,"#FF7043","#FFE082"),this.drawText(t,"爆款理货员 3D",e/2,s+66,"#FFFFFF",22,!0),this.drawText(t,"温馨 3D 超市货架三消",e/2,s+89,"#FFE082",11,!0);const c=n-this.safeBottom-8-34;this.drawText(t,sn.compliance.healthAdviceLines[0],e/2,c+8,"#7D4C32",9,!1),this.drawText(t,sn.compliance.healthAdviceLines[1],e/2,c+22,"#7D4C32",9,!1);const h=50,u=c-10-h,d=108,f=e-28-d-8;this.drawButton(t,14,u,f,h,`▶ 开始第 ${i.currentLevel} 关`,"#00C853","#FFFFFF",17,()=>{this.actions.onStartLevel(i.currentLevel)});const _=this.save.canClaimDailyShareReward();this.drawButton(t,14+f+8,u,d,h,_?"🎁 推荐好友":"✓ 已推荐",_?"#FFB300":"#D7CCC8","#4E2A00",13,()=>{_&&this.actions.onShareForMagnet()});const g=(e-36)/2,m=62,p=u-10-m*2-8;Ac.forEach((x,y)=>{const v=y%2,b=Math.floor(y/2),T=14+v*(g+8),A=p+b*(m+8),C=i.unlockedZones.includes(x.index),M=i.stars>=x.costStars;this.drawRoundRect(t,T,A,g,m,14,"rgba(255,252,245,0.92)",C?"#4CAF50":"#FFFFFF"),this.drawText(t,x.name,T+10,A+16,"#4A2311",13,!0,"left"),this.drawText(t,x.subtitle,T+10,A+33,"#7D4C32",10,!1,"left"),C?this.drawText(t,"✓ 已开业",T+g-10,A+16,"#2E7D32",11,!0,"right"):(this.drawText(t,`⭐${x.costStars}`,T+g-10,A+16,"#E65100",11,!0,"right"),this.drawButton(t,T+8,A+41,g-16,17,M?"一键翻新开业":`还差 ${x.costStars-i.stars} 颗星`,M?"#FFD54F":"#E0E0E0",M?"#4E2A00":"#757575",10,()=>{M&&this.actions.onUnlockZone(x.index)}))})}drawHud(t,e,n){const i=this.topBarY;this.frozenLeft>0&&(t.save(),t.strokeStyle="rgba(79, 195, 247, 0.72)",t.lineWidth=12,t.strokeRect(0,0,e,n),t.restore());const s=this.levelConfig?.levelId??1;this.drawPill(t,10,i,68,34,"rgba(255,255,255,0.92)"),this.drawText(t,`第${s}关`,44,i+17,"#4A2311",13,!0);const o=122,a=84,l=Math.max(96,e-a-o-12);this.drawPill(t,a,i,l,34,"rgba(255,255,255,0.92)");const c=this.frozenLeft>0,h=!c&&this.timeLeft<=30,u=c?`❄️ ${Math.ceil(this.frozenLeft)}s`:`⏱ ${this.formatTime(this.timeLeft)}`;this.drawText(t,u,a+l/2,i+12,c?"#0277BD":h?"#D32F2F":"#4A2311",12,!0);const d=Math.max(0,Math.min(1,this.timeLeft/Math.max(1,this.timeLimit)));this.drawRoundRect(t,a+10,i+23,l-20,6,3,"rgba(93,46,20,0.16)"),this.drawRoundRect(t,a+10,i+23,(l-20)*d,6,3,c?"#29B6F6":h?"#EF5350":"#00C853");const f=i;if(this.drawButton(t,e-124,f,34,34,"💡","rgba(255,255,255,0.94)","#4A2311",15,()=>{this.actions.onRequestHint()}),this.drawButton(t,e-85,f,34,34,"?","rgba(255,255,255,0.94)","#4A2311",16,()=>{this.actions.onPauseToggle(!0),this.modal={kind:"howto"},this.dirty=!0}),this.drawButton(t,e-46,f,36,34,"⏸","rgba(255,255,255,0.94)","#4A2311",15,()=>{this.actions.onPauseToggle(!0),this.modal={kind:"pause"},this.dirty=!0}),this.combo>=2)this.drawPill(t,e/2-64,i+40,128,24,"#FF6B35"),this.drawText(t,`🔥 COMBO x${this.combo}`,e/2,i+52,"#FFFFFF",12,!0);else{const x=Math.min(e-24,290);this.drawPill(t,(e-x)/2,i+40,x,24,"rgba(94,52,26,0.82)"),this.drawText(t,"亮色前排可拖/点选 · 绿色「+」空位可放",e/2,i+52,"#FFF8E7",11,!0)}const _=66,g=n-this.safeBottom-_-12;this.drawRoundRect(t,8,g-8,e-16,_+16,22,"rgba(255,250,242,0.92)","#FFFFFF");const m=(e-28-24)/4,p="免费";fy.forEach((x,y)=>{const v=14+y*(m+8),b=this.save.getPowerUpCount(x.type),T=x.type==="tray"&&this.hasTempTray;this.drawButton(t,v,g,m,_,"",T?"#CFD8DC":x.bg,"#FFFFFF",12,()=>{T||this.actions.onUsePowerUp(x.type)}),this.drawText(t,x.icon,v+m/2,g+25,"#FFFFFF",22,!1),this.drawText(t,x.label,v+m/2,g+50,"#FFFFFF",10,!0);const A=T?"已开":b>0?`${b}`:p,C=T?"#78909C":b>0?"#2ECC71":"#FF8F00",M=b>0?22:34;this.drawPill(t,v+m-M+2,g-6,M,18,C),this.drawText(t,A,v+m-M/2+2,g+3,"#FFFFFF",10,!0)})}drawGuidedMove(t,e,n,i){t.save(),t.strokeStyle="#69F0AE",t.lineWidth=4,t.setLineDash([8,6]),t.beginPath(),t.moveTo(i.fromX,i.fromY),t.lineTo(i.toX,i.toY),t.stroke(),t.setLineDash([]),t.fillStyle="rgba(255, 224, 102, 0.32)",t.strokeStyle="#FFE066",t.lineWidth=3,t.beginPath(),t.arc(i.fromX,i.fromY,20,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle="rgba(105, 240, 174, 0.32)",t.strokeStyle="#69F0AE",t.beginPath(),t.arc(i.toX,i.toY,20,0,Math.PI*2),t.fill(),t.stroke(),this.drawText(t,"👆",(i.fromX+i.toX)/2,(i.fromY+i.toY)/2,"#FFFFFF",26,!1);const s=Math.min(e-24,320),o=n-this.safeBottom-122;this.drawPill(t,(e-s)/2,o,s,28,"rgba(74,38,18,0.92)"),this.drawText(t,`💡 把【${i.itemName}】拖到绿色「+」空位`,e/2,o+14,"#FFFFFF",11,!0),t.restore()}drawModal(t,e,n){t.fillStyle="rgba(24, 16, 12, 0.65)",t.fillRect(0,0,e,n);const i=Math.min(330,e-32),s=(e-i)/2,o="✨ 免费";if(this.modal?.kind==="pause"){const l=(n-260)/2;this.drawRoundRect(t,s,l,i,260,22,"#FFFDF9","#E8C59E"),this.drawText(t,"游戏暂停",e/2,l+34,"#4A2311",20,!0),this.drawButton(t,s+20,l+68,i-40,44,"▶ 继续理货","#00C853","#FFFFFF",15,()=>{this.modal=null,this.actions.onPauseToggle(!1),this.dirty=!0}),this.drawButton(t,s+20,l+124,i-40,42,"重新挑战本关","#FFE082","#4A2311",14,()=>{this.modal=null,this.actions.onRestartLevel()}),this.drawButton(t,s+20,l+178,i-40,42,"返回超市大厅","#EFEBE9","#4A2311",14,()=>{this.modal=null,this.actions.onReturnLobby()})}else if(this.modal?.kind==="howto"){const l=(n-340)/2;this.drawRoundRect(t,s,l,i,340,22,"#FFFDF9","#E8C59E"),this.drawText(t,"📖 3 秒学会怎么玩",e/2,l+32,"#4A2311",19,!0),this.drawRoundRect(t,s+16,l+58,i-32,68,12,"#E8F5E9"),this.drawText(t,"✅ 可以移动：最前排亮色商品",s+26,l+78,"#2E7D32",13,!0,"left"),this.drawText(t,"按住拖到绿色「+」空位，或先点商品再点空位",s+26,l+104,"#4A2311",11,!1,"left"),this.drawRoundRect(t,s+16,l+136,i-32,68,12,"#FFEBEE"),this.drawText(t,"⛔ 暂不可动：暗色后排 / 冰块 / 铁链",s+26,l+156,"#C62828",13,!0,"left"),this.drawText(t,"清空本格前排自动滑出后排，消除相邻即可破冰",s+26,l+182,"#4A2311",11,!1,"left"),this.drawRoundRect(t,s+16,l+214,i-32,52,12,"#FFF3E0"),this.drawText(t,"🎉 同格凑齐 3 个相同商品立刻消除！",e/2,l+240,"#E65100",13,!0),this.drawButton(t,s+24,l+280,i-48,44,"明白啦，马上试一手！","#00C853","#FFFFFF",15,()=>{this.modal=null,this.actions.onPauseToggle(!1),this.actions.onRequestHint(),this.dirty=!0})}else if(this.modal?.kind==="ageRating"){const l=(n-310)/2;this.drawRoundRect(t,s,l,i,310,22,"#FFFDF9","#2ECC71"),this.drawText(t,sn.compliance.ageTitle,e/2,l+32,"#2E7D32",17,!0);let c=l+68;for(const h of sn.compliance.ageDetails)c=this.drawWrappedText(t,h,s+18,c,i-36,17,"#4A2311",12)+8;this.drawButton(t,s+40,l+310-56,i-80,40,"我知道了","#2ECC71","#FFFFFF",14,()=>{this.modal=null,this.dirty=!0})}else if(this.modal?.kind==="victory"){const a=this.modal,l=310,c=(n-l)/2;this.drawRoundRect(t,s,c,i,l,22,"#FFFDF9","#E8C59E"),this.drawText(t,`🎉 第 ${a.ev.levelId} 关理货完成！`,e/2,c+34,"#4A2311",18,!0),this.drawText(t,"⭐".repeat(a.ev.stars)+"☆".repeat(3-a.ev.stars),e/2,c+74,"#FFB300",28,!1);const h=a.doubled?2:1;this.drawRoundRect(t,s+20,c+102,i-40,40,12,"#FFF3E0"),this.drawText(t,`⭐ +${a.ev.stars*h}   🪙 +${a.ev.coins*h}`,e/2,c+122,"#4A2311",15,!0),this.drawButton(t,s+20,c+156,i-40,42,a.doubled?"✓ 已领取双倍奖励":`${o}双倍领取奖励`,a.doubled?"#CFD8DC":"#FFB300","#4E2A00",14,async()=>{if(a.doubled)return;await this.actions.onDoubleRewardAd(a.ev)&&this.modal?.kind==="victory"&&(this.modal.doubled=!0,this.dirty=!0)}),this.drawButton(t,s+20,c+208,i-40,44,"下一关 →","#00C853","#FFFFFF",15,()=>{this.modal=null,this.actions.onNextLevel()}),this.drawButton(t,s+20,c+260,i-40,36,"返回大厅装修超市","#EFEBE9","#4A2311",13,()=>{this.modal=null,this.actions.onReturnLobby()})}else if(this.modal?.kind==="fail"){const a=this.modal,l=a.reason==="deadlock",c=l&&a.canOfferTray?290:240,h=(n-c)/2;this.drawRoundRect(t,s,h,i,c,22,"#FFFDF9","#E8C59E"),this.drawText(t,l?"📦 货架已摆满！":"⏰ 时间到啦！",e/2,h+36,"#4A2311",20,!0),this.drawText(t,"续命 60 秒并自动清走 1 组商品继续挑战！",e/2,h+68,"#7D4C32",12,!1);let u=h+96;l&&a.canOfferTray&&(this.drawButton(t,s+20,u,i-40,44,`${o}解锁 3 格临时暂存台`,"#FFB300","#4E2A00",14,()=>this.actions.onUnlockTrayFromFail()),u+=54),this.drawButton(t,s+20,u,i-40,44,`${o}续命 60 秒`,"#FF7043","#FFFFFF",15,()=>this.actions.onReviveAd()),this.drawButton(t,s+20,u+54,i-40,40,"放弃并返回大厅","#EFEBE9","#4A2311",14,()=>{this.modal=null,this.actions.onReturnLobby()})}else if(this.modal?.kind==="codex"){const a=this.modal.page,l=15,c=Math.ceil(ci.length/l),h=new Set(this.save.getState().discoveredItems),u=420,d=(n-u)/2;this.drawRoundRect(t,s,d,i,u,22,"#FFFDF9","#E8C59E"),this.drawText(t,`📖 商品图鉴 (${h.size}/${ci.length})`,s+18,d+28,"#4A2311",16,!0,"left"),this.drawButton(t,s+i-46,d+12,32,32,"✕","#EFEBE9","#4A2311",15,()=>{this.modal=null,this.dirty=!0});const f=3,_=(i-44)/f,g=54;ci.slice(a*l,(a+1)*l).forEach((x,y)=>{const v=y%f,b=Math.floor(y/f),T=s+14+v*(_+8),A=d+56+b*(g+7),C=h.has(x.id);this.drawRoundRect(t,T,A,_,g,10,C?"#FFF3E0":"#EEEEEE"),t.fillStyle=C?x.primaryColor:"#BDBDBD",t.beginPath(),t.arc(T+16,A+27,9,0,Math.PI*2),t.fill(),this.drawText(t,C?x.name.slice(0,4):"???",T+30,A+27,"#4A2311",10,!0,"left")});const p=d+u-46;this.drawButton(t,s+16,p,84,32,"← 上一页",a>0?"#FFE082":"#EEEEEE","#4A2311",12,()=>{a>0&&(this.modal={kind:"codex",page:a-1},this.dirty=!0)}),this.drawText(t,`${a+1} / ${c}`,e/2,p+16,"#7D4C32",13,!0),this.drawButton(t,s+i-100,p,84,32,"下一页 →",a<c-1?"#FFE082":"#EEEEEE","#4A2311",12,()=>{a<c-1&&(this.modal={kind:"codex",page:a+1},this.dirty=!0)})}}drawWrappedText(t,e,n,i,s,o,a,l){t.fillStyle=a,t.font=`${l}px sans-serif`,t.textAlign="left",t.textBaseline="top";let c="",h=i;for(const u of e)t.measureText(c+u).width>s?(t.fillText(c,n,h),c=u,h+=o):c+=u;return c&&(t.fillText(c,n,h),h+=o),h}drawToast(t,e){const n=this.toastText,i=Math.min(e-30,n.length*13+34),s=this.topBarY+72;this.drawPill(t,(e-i)/2,s,i,32,"rgba(62,32,16,0.92)"),this.drawText(t,n,e/2,s+16,"#FFFFFF",12,!0)}drawButton(t,e,n,i,s,o,a,l,c,h){this.drawRoundRect(t,e,n,i,s,Math.min(16,s/2),a),o&&this.drawText(t,o,e+i/2,n+s/2,l,c,!0),this.hitRects.push({x:e,y:n,w:i,h:s,onClick:h})}drawPill(t,e,n,i,s,o){this.drawRoundRect(t,e,n,i,s,s/2,o)}drawRoundRect(t,e,n,i,s,o,a,l){t.beginPath(),t.moveTo(e+o,n),t.arcTo(e+i,n,e+i,n+s,o),t.arcTo(e+i,n+s,e,n+s,o),t.arcTo(e,n+s,e,n,o),t.arcTo(e,n,e+i,n,o),t.closePath(),t.fillStyle=a,t.fill(),l&&(t.strokeStyle=l,t.lineWidth=1.5,t.stroke())}drawText(t,e,n,i,s,o,a=!1,l="center"){t.fillStyle=s,t.font=`${a?"bold ":""}${o}px sans-serif`,t.textAlign=l,t.textBaseline="middle",t.fillText(e,n,i)}formatTime(t){const e=Math.max(0,Math.ceil(t));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}}class my{constructor(){Z(this,"platform",dy());Z(this,"save",new Jx(this.platform));Z(this,"audio",new nf);Z(this,"ui");Z(this,"scene");Z(this,"engine",null);Z(this,"activeLevelId",1);Z(this,"giftedLevel3FreeProp",!1);Z(this,"dragging3D",!1);this.audio.setEnabled(this.save.getState().soundEnabled),this.ui=new py(fe.width,fe.height,fe.dpr,fe.safeTop,fe.safeBottom,fe.menuBottom,this.save,{onStartLevel:t=>this.startLevel(t),onUnlockZone:t=>this.handleUnlockZone(t),onShareForMagnet:()=>this.handleDailyShare(),onToggleSound:()=>this.toggleSound(),onUsePowerUp:t=>this.handlePowerUp(t),onPauseToggle:t=>{this.engine&&(this.engine.paused=t)},onRequestHint:()=>this.showSmartHint(),onReturnLobby:()=>this.handleGiveUpToLobby(),onRestartLevel:()=>this.startLevel(this.activeLevelId),onReviveAd:()=>this.handleReviveAd(),onUnlockTrayFromFail:()=>this.handleTempTrayFromFail(),onDoubleRewardAd:t=>this.handleDoubleReward(t),onNextLevel:()=>this.handleNextLevel()}),this.scene=new jx(fe.mainCanvas,this.audio,this.platform,{onFloatingText:(t,e,n,i)=>this.ui.spawnFloatingText(t,e,n,i),onToast:t=>this.ui.showToast(t),onUserAction:()=>{this.engine&&(this.engine.idleSeconds=0),this.ui.hideHandGuide()},onPostRender:t=>{this.ui.renderOverlay(t)}},{externalInput:!0,backgroundColor:16574159,viewportWidth:fe.width,viewportHeight:fe.height,pixelRatio:fe.dpr}),this.bindWeChatTouch(),this.bindWeChatLifecycle(),this.enterLobby()}bindWeChatLifecycle(){fe.wx.onHide?.(()=>{this.audio.suspend(),this.engine&&!this.engine.finished&&!this.engine.paused&&(this.engine.paused=!0,this.ui.openPause())}),fe.wx.onShow?.(()=>{this.audio.resume()}),fe.wx.onAudioInterruptionBegin?.(()=>{this.audio.suspend()}),fe.wx.onAudioInterruptionEnd?.(()=>{this.audio.resume()})}bindWeChatTouch(){fe.wx.onTouchStart(e=>{const n=e.touches?.[0];if(!n)return;if(this.ui.handleTap(n.clientX,n.clientY)){this.dragging3D=!1;return}this.dragging3D=!0,this.scene.handlePointerDownXY(n.clientX,n.clientY)}),fe.wx.onTouchMove(e=>{if(!this.dragging3D)return;const n=e.touches?.[0];n&&this.scene.handlePointerMoveXY(n.clientX,n.clientY)});const t=()=>{this.dragging3D&&(this.dragging3D=!1,this.scene.handlePointerUp())};fe.wx.onTouchEnd(t),fe.wx.onTouchCancel(t)}enterLobby(){this.engine=null,this.ui.showLobby(),this.scene.showLobby(this.save.getState().unlockedZones),this.platform.showBanner(!0)}startLevel(t){this.audio.playClick(),this.activeLevelId=Math.max(1,t);const e=ty(this.activeLevelId);this.platform.showBanner(!1),this.activeLevelId===3&&!this.giftedLevel3FreeProp&&(this.giftedLevel3FreeProp=!0,this.save.addPowerUp("magnet",1),this.ui.showToast("🎁 挑战升级！赠送 1 个免费强力磁铁"));const{shelves:n,usedItemIds:i}=sy(e,this.save.getState().unlockedZones);this.save.discoverItems(i),this.engine=new Qx(e,n,{onStateChanged:()=>this.scene.syncItemsFromEngine(!1),onMatch:s=>{this.audio.playMatch(s.combo),this.save.getState().hapticsEnabled&&this.platform.vibrateShort(s.combo>=3?"medium":"light"),this.scene.playMatchEffect(s.shelfId,s.combo,s.pointsEarned)},onLayerAdvanced:s=>{this.audio.playShelfSlide(),this.scene.syncItemsFromEngine(!0,s)},onIceBroken:s=>{this.audio.playIceBreak(),this.scene.playIceBreakEffect(s)},onShelfUnlocked:s=>{this.audio.playUnlock(),this.scene.playShelfUnlockEffect(s)},onMysteryRevealed:()=>this.audio.playUnlock(),onTimerTick:(s,o,a)=>{this.ui.updateTimer(s,o,a)},onComboChanged:s=>this.ui.updateCombo(s),onTrayAdded:()=>{this.audio.playUnlock(),this.scene.syncItemsFromEngine(!1),this.ui.setTempTrayActive(!0)},onVictory:s=>{this.audio.playVictory(),this.save.recordLevelWin(s.levelId,s.stars,s.coins),this.platform.showBanner(!0),this.ui.openVictory(s)},onFail:s=>{this.audio.playFail(),this.ui.openFail(s,!this.engine?.hasTempTray)}}),this.scene.bindEngine(this.engine),this.ui.showGameHud(e),setTimeout(()=>{this.engine&&!this.engine.finished&&!this.engine.paused&&this.showSmartHint()},350)}showSmartHint(){const t=this.scene.getSuggestedMoveScreen();t?this.ui.showHandGuide(t):this.ui.showToast("当前暂无空位，可使用底部道具或暂存台")}async handlePowerUp(t){if(!this.engine||this.engine.finished)return;if(this.audio.playClick(),this.save.getPowerUpCount(t)>0){this.save.consumePowerUp(t),this.executePowerUp(t);return}this.engine.paused=!0;const e=await this.platform.showRewardedVideo(t);this.engine&&(this.engine.paused=!1),e.completed?this.executePowerUp(t):this.ui.showToast("今日免费体验次数已用完，明天再来哦")}executePowerUp(t){this.engine&&(t==="magnet"?this.engine.applyMagnet()||this.ui.showToast("当前没有可吸走的组合"):t==="freeze"?(this.engine.applyFreeze(),this.audio.playIceBreak(),this.ui.showToast("❄️ 时间已冻结 30 秒！")):t==="shuffle"?(this.engine.applyShuffle(),this.audio.playShelfSlide(),this.ui.showToast("🔀 前排商品已重新排列！")):t==="tray"&&(this.engine.applyTempTray(),this.ui.showToast("🧺 临时暂存台已解锁！")),this.ui.markDirty())}async handleReviveAd(){if(!this.engine)return;(await this.platform.showRewardedVideo("revive")).completed&&this.engine?(this.ui.closeModal(),this.platform.showBanner(!1),this.engine.applyRevive(),this.ui.showToast("🔥 续命成功！+60 秒并已清理 1 组")):this.ui.showToast("今日免费续命次数已用完")}async handleTempTrayFromFail(){if(!this.engine)return;(await this.platform.showRewardedVideo("tray")).completed&&this.engine&&(this.ui.closeModal(),this.platform.showBanner(!1),this.engine.applyTempTray(),this.ui.showToast("🧺 临时暂存台已解锁，继续理货！"))}async handleDoubleReward(t){return(await this.platform.showRewardedVideo("doubleReward")).completed?(this.save.addBonusReward(t.stars,t.coins),this.audio.playVictory(),this.ui.showToast(`🎉 额外领取 ⭐+${t.stars} 🪙+${t.coins}`),!0):!1}async handleNextLevel(){this.save.getState().consecutiveWinsSinceInterstitial>=2&&await this.platform.showInterstitial(this.activeLevelId)&&this.save.resetConsecutiveWins(),this.startLevel(this.activeLevelId+1)}async handleGiveUpToLobby(){this.engine&&await this.platform.showInterstitial(this.activeLevelId),this.enterLobby()}handleUnlockZone(t){this.save.unlockZone(t)&&(this.audio.playVictory(),this.ui.showToast("🎉 新区域已开业！"),this.enterLobby())}async handleDailyShare(){if(!this.save.canClaimDailyShareReward())return;await this.platform.shareToFriend()&&this.save.claimDailyShareReward()&&(this.audio.playUnlock(),this.ui.showToast("🎁 推荐成功！获赠 1 个强力磁铁"),this.ui.markDirty())}toggleSound(){const t=!this.save.getState().soundEnabled;this.save.setSoundEnabled(t),this.audio.setEnabled(t),this.ui.markDirty()}}new my})();
