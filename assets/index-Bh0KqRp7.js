(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,te=1031,ne=1033,A=33776,j=33777,M=33778,N=33779,re=35840,P=35841,ie=35842,ae=35843,F=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,I=36284,Ae=36285,je=36286,Me=2300,L=2301,Ne=2302,Pe=2303,Fe=2400,Ie=2401,Le=2402,Re=2500,ze=3200,Be=`srgb`,Ve=`srgb-linear`,He=`linear`,Ue=`srgb`,We=7680,Ge=35044,Ke=35048,qe=35040,Je=2e3;function Ye(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ze(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Qe(){let e=Ze(`canvas`);return e.style.display=`block`,e}var $e={},et=null;function tt(...e){let t=`THREE.`+e.shift();et?et(`log`,t,...e):console.log(t,...e)}function nt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=nt(e);let t=`THREE.`+e.shift();if(et)et(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=nt(e);let t=`THREE.`+e.shift();if(et)et(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rt(...e){let t=e.join(` `);t in $e||($e[t]=!0,R(...e))}function it(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var at={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},ot=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},st=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ct=1234567,lt=Math.PI/180,ut=180/Math.PI;function dt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(st[e&255]+st[e>>8&255]+st[e>>16&255]+st[e>>24&255]+`-`+st[t&255]+st[t>>8&255]+`-`+st[t>>16&15|64]+st[t>>24&255]+`-`+st[n&63|128]+st[n>>8&255]+`-`+st[n>>16&255]+st[n>>24&255]+st[r&255]+st[r>>8&255]+st[r>>16&255]+st[r>>24&255]).toLowerCase()}function ft(e,t,n){return Math.max(t,Math.min(n,e))}function pt(e,t){return(e%t+t)%t}function mt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ht(e,t,n){return e===t?0:(n-e)/(t-e)}function gt(e,t,n){return(1-n)*e+n*t}function _t(e,t,n,r){return gt(e,t,1-Math.exp(-n*r))}function vt(e,t=1){return t-Math.abs(pt(e,t*2)-t)}function yt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function bt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function xt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function St(e,t){return e+Math.random()*(t-e)}function Ct(e){return e*(.5-Math.random())}function wt(e){e!==void 0&&(ct=e);let t=ct+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tt(e){return e*lt}function Et(e){return e*ut}function Dt(e){return(e&e-1)==0&&e!==0}function Ot(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function kt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function At(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function jt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Mt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var Nt={DEG2RAD:lt,RAD2DEG:ut,generateUUID:dt,clamp:ft,euclideanModulo:pt,mapLinear:mt,inverseLerp:ht,lerp:gt,damp:_t,pingpong:vt,smoothstep:yt,smootherstep:bt,randInt:xt,randFloat:St,randFloatSpread:Ct,seededRandom:wt,degToRad:Tt,radToDeg:Et,isPowerOfTwo:Dt,ceilPowerOfTwo:Ot,floorPowerOfTwo:kt,setQuaternionFromProperEuler:At,normalize:Mt,denormalize:jt},B=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(It.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(It.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ft.copy(this).projectOnVector(e),this.sub(Ft)}reflect(e){return this.sub(Ft.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ft=new V,It=new Pt,Lt=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rt.makeScale(e,t)),this}rotate(e){return this.premultiply(Rt.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rt=new Lt,zt=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bt=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vt(){let e={enabled:!0,workingColorSpace:Ve,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Ut(e.r),e.g=Ut(e.g),e.b=Ut(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Wt(e.r),e.g=Wt(e.g),e.b=Wt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?He:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return rt(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return rt(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ve]:{primaries:t,whitePoint:r,transfer:He,toXYZ:zt,fromXYZ:Bt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:r,transfer:Ue,toXYZ:zt,fromXYZ:Bt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),e}var Ht=Vt();function Ut(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Wt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Gt,Kt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gt===void 0&&(Gt=Ze(`canvas`)),Gt.width=e.width,Gt.height=e.height;let t=Gt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Gt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ze(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ut(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ut(t[e]/255)*255):t[e]=Ut(t[e]);return{data:t,width:e.width,height:e.height}}else return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},qt=0,Jt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=dt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Yt(r[t].image)):e.push(Yt(r[t]))}else e=Yt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Yt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Kt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Xt=0,Zt=new V,Qt=class e extends ot{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xt++}),this.uuid=dt(),this.name=``,this.source=new Jt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Zt).x}get height(){return this.source.getSize(Zt).y}get depth(){return this.source.getSize(Zt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){R(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null,Qt.DEFAULT_MAPPING=300,Qt.DEFAULT_ANISOTROPY=1;var $t=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},en=class extends ot{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let r=new Qt({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Jt(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:`dispose`})}},tn=class extends en{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nn=class extends Qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rn=class extends Qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},an=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/on.setFromMatrixColumn(e,0).length(),i=1/on.setFromMatrixColumn(e,1).length(),a=1/on.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cn,e,ln)}lookAt(e,t,n){let r=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),un.crossVectors(n,fn),un.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),un.crossVectors(n,fn)),un.normalize(),dn.crossVectors(fn,un),r[0]=un.x,r[4]=dn.x,r[8]=fn.x,r[1]=un.y,r[5]=dn.y,r[9]=fn.y,r[2]=un.z,r[6]=dn.z,r[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],M=r[11],N=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*M,i[12]=a*w+o*O+s*ne+c*N,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*M,i[13]=l*w+u*O+d*ne+f*N,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*M,i[14]=p*w+m*O+h*ne+g*N,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*M,i[15]=_*w+v*O+y*ne+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=on.set(r[0],r[1],r[2]).length(),o=on.set(r[4],r[5],r[6]).length(),s=on.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sn.copy(this);let c=1/a,l=1/o,u=1/s;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=l,sn.elements[5]*=l,sn.elements[6]*=l,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,t.setFromRotationMatrix(sn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Je,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Je,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},on=new V,sn=new an,cn=new V(0,0,0),ln=new V(1,1,1),un=new V,dn=new V,fn=new V,pn=new an,mn=new Pt,hn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ft(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mn.setFromEuler(this),this.setFromQuaternion(mn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER=`XYZ`;var gn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},_n=0,vn=new V,yn=new Pt,bn=new an,xn=new V,Sn=new V,Cn=new V,wn=new Pt,Tn=new V(1,0,0),En=new V(0,1,0),Dn=new V(0,0,1),On={type:`added`},kn={type:`removed`},An={type:`childadded`,child:null},jn={type:`childremoved`,child:null},Mn=class e extends ot{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_n++}),this.uuid=dt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new hn,r=new Pt,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new an},normalMatrix:{value:new Lt}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yn.setFromAxisAngle(e,t),this.quaternion.multiply(yn),this}rotateOnWorldAxis(e,t){return yn.setFromAxisAngle(e,t),this.quaternion.premultiply(yn),this}rotateX(e){return this.rotateOnAxis(Tn,e)}rotateY(e){return this.rotateOnAxis(En,e)}rotateZ(e){return this.rotateOnAxis(Dn,e)}translateOnAxis(e,t){return vn.copy(e).applyQuaternion(this.quaternion),this.position.add(vn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tn,e)}translateY(e){return this.translateOnAxis(En,e)}translateZ(e){return this.translateOnAxis(Dn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xn.copy(e):xn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Sn,xn,this.up):bn.lookAt(xn,Sn,this.up),this.quaternion.setFromRotationMatrix(bn),r&&(bn.extractRotation(r.matrixWorld),yn.setFromRotationMatrix(bn),this.quaternion.premultiply(yn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(On),An.child=e,this.dispatchEvent(An),An.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kn),jn.child=e,this.dispatchEvent(jn),jn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(On),An.child=e,this.dispatchEvent(An),An.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sn,e,Cn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sn,wn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Mn.DEFAULT_UP=new V(0,1,0),Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Pn={type:`move`},Fn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},In={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Rn={h:0,s:0,l:0};function zn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Be){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ht.workingColorSpace){if(e=pt(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=zn(i,r,e+1/3),this.g=zn(i,r,e),this.b=zn(i,r,e-1/3)}return Ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Be){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Be){let n=In[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ut(e.r),this.g=Ut(e.g),this.b=Ut(e.b),this}copyLinearToSRGB(e){return this.r=Wt(e.r),this.g=Wt(e.g),this.b=Wt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Be){return Ht.workingToColorSpace(Bn.copy(this),e),Math.round(ft(Bn.r*255,0,255))*65536+Math.round(ft(Bn.g*255,0,255))*256+Math.round(ft(Bn.b*255,0,255))}getHexString(e=Be){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,r=Bn.g,i=Bn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Be){Ht.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,r=Bn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Rn);let n=gt(Ln.h,Rn.h,t),r=gt(Ln.s,Rn.s,t),i=gt(Ln.l,Rn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new H;H.NAMES=In;var Vn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new H(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Hn=class extends Mn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new V,Wn=new V,Gn=new V,Kn=new V,qn=new V,Jn=new V,Yn=new V,Xn=new V,Zn=new V,Qn=new V,$n=new $t,er=new $t,tr=new $t,nr=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Un.subVectors(e,t),r.cross(Un);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Un.subVectors(r,t),Wn.subVectors(n,t),Gn.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(Wn),s=Un.dot(Gn),c=Wn.dot(Wn),l=Wn.dot(Gn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Kn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Kn.x),s.addScaledVector(a,Kn.y),s.addScaledVector(o,Kn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return $n.setScalar(0),er.setScalar(0),tr.setScalar(0),$n.fromBufferAttribute(e,t),er.fromBufferAttribute(e,n),tr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($n,i.x),a.addScaledVector(er,i.y),a.addScaledVector(tr,i.z),a}static isFrontFacing(e,t,n,r){return Un.subVectors(n,t),Wn.subVectors(e,t),Un.cross(Wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Un.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;qn.subVectors(r,n),Jn.subVectors(i,n),Xn.subVectors(e,n);let s=qn.dot(Xn),c=Jn.dot(Xn);if(s<=0&&c<=0)return t.copy(n);Zn.subVectors(e,r);let l=qn.dot(Zn),u=Jn.dot(Zn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(qn,a);Qn.subVectors(e,i);let f=qn.dot(Qn),p=Jn.dot(Qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Jn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Yn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Yn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(qn,a).addScaledVector(Jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ar.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ar.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ar.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ar):ar.fromBufferAttribute(r,t),ar.applyMatrix4(e.matrixWorld),this.expandByPoint(ar);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ar),ar.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),mr.subVectors(this.max,pr),sr.subVectors(e.a,pr),cr.subVectors(e.b,pr),lr.subVectors(e.c,pr),ur.subVectors(cr,sr),dr.subVectors(lr,cr),fr.subVectors(sr,lr);let t=[0,-ur.z,ur.y,0,-dr.z,dr.y,0,-fr.z,fr.y,ur.z,0,-ur.x,dr.z,0,-dr.x,fr.z,0,-fr.x,-ur.y,ur.x,0,-dr.y,dr.x,0,-fr.y,fr.x,0];return!_r(t,sr,cr,lr,mr)||(t=[1,0,0,0,1,0,0,0,1],!_r(t,sr,cr,lr,mr))?!1:(hr.crossVectors(ur,dr),t=[hr.x,hr.y,hr.z],_r(t,sr,cr,lr,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ar).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ar).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ir=[new V,new V,new V,new V,new V,new V,new V,new V],ar=new V,or=new rr,sr=new V,cr=new V,lr=new V,ur=new V,dr=new V,fr=new V,pr=new V,mr=new V,hr=new V,gr=new V;function _r(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){gr.fromArray(e,a);let o=i.x*Math.abs(gr.x)+i.y*Math.abs(gr.y)+i.z*Math.abs(gr.z),s=t.dot(gr),c=n.dot(gr),l=r.dot(gr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var vr=new V,yr=new B,br=0,xr=class extends ot{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:br++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ge,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix4(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyNormalMatrix(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.transformDirection(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},Sr=class extends xr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Cr=class extends xr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},U=class extends xr{constructor(e,t,n){super(new Float32Array(e),t,n)}},wr=new rr,Tr=new V,Er=new V,Dr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Tr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Er)),this.expandByPoint(Tr.copy(e.center).sub(Er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Or=0,kr=new an,Ar=new Mn,jr=new V,Mr=new rr,Nr=new rr,Pr=new V,Fr=class e extends ot{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Or++}),this.uuid=dt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ye(e)?Cr:Sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Lt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kr.makeRotationFromQuaternion(e),this.applyMatrix4(kr),this}rotateX(e){return kr.makeRotationX(e),this.applyMatrix4(kr),this}rotateY(e){return kr.makeRotationY(e),this.applyMatrix4(kr),this}rotateZ(e){return kr.makeRotationZ(e),this.applyMatrix4(kr),this}translate(e,t,n){return kr.makeTranslation(e,t,n),this.applyMatrix4(kr),this}scale(e,t,n){return kr.makeScale(e,t,n),this.applyMatrix4(kr),this}lookAt(e){return Ar.lookAt(e),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new U(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(this.boundingBox.min,Mr.min),this.boundingBox.expandByPoint(Pr),Pr.addVectors(this.boundingBox.max,Mr.max),this.boundingBox.expandByPoint(Pr)):(this.boundingBox.expandByPoint(Mr.min),this.boundingBox.expandByPoint(Mr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Mr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Nr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(Mr.min,Nr.min),Mr.expandByPoint(Pr),Pr.addVectors(Mr.max,Nr.max),Mr.expandByPoint(Pr)):(Mr.expandByPoint(Nr.min),Mr.expandByPoint(Nr.max))}Mr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Pr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Pr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Pr.fromBufferAttribute(a,t),o&&(jr.fromBufferAttribute(e,t),Pr.add(jr)),r=Math.max(r,n.distanceToSquared(Pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new xr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let c=new V,l=new V,u=new V,d=new B,f=new B,p=new B,m=new V,h=new V;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new V,y=new V,b=new V,x=new V;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new xr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pr.fromBufferAttribute(e,t),Pr.normalize(),e.setXYZ(t,Pr.x,Pr.y,Pr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new xr(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ge,this.updateRanges=[],this.version=0,this.uuid=dt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Lr=new V,Rr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix4(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyNormalMatrix(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.transformDirection(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new xr(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zr=0,Br=class extends ot{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zr++}),this.uuid=dt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=We,this.stencilZFail=We,this.stencilZPass=We,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){R(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Vr=new V,Hr=new V,Ur=new V,Wr=new V,Gr=new V,Kr=new V,qr=new V,Jr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vr.copy(this.origin).addScaledVector(this.direction,t),Vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Hr.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Wr.copy(this.origin).sub(Hr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ur),o=Wr.dot(this.direction),s=-Wr.dot(Ur),c=Wr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Hr).addScaledVector(Ur,d),f}intersectSphere(e,t){Vr.subVectors(e.center,this.origin);let n=Vr.dot(this.direction),r=Vr.dot(Vr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Vr)!==null}intersectTriangle(e,t,n,r,i){Gr.subVectors(t,e),Kr.subVectors(n,e),qr.crossVectors(Gr,Kr);let a=this.direction.dot(qr),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wr.subVectors(this.origin,e);let s=o*this.direction.dot(Kr.crossVectors(Wr,Kr));if(s<0)return null;let c=o*this.direction.dot(Gr.cross(Wr));if(c<0||s+c>a)return null;let l=-o*Wr.dot(qr);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yr=class extends Br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xr=new an,Zr=new Jr,Qr=new Dr,$r=new V,ei=new V,ti=new V,ni=new V,ri=new V,ii=new V,ai=new V,oi=new V,W=class extends Mn{constructor(e=new Fr,t=new Yr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ii.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ri.fromBufferAttribute(s,e),a?ii.addScaledVector(ri,r):ii.addScaledVector(ri.sub(t),r))}t.add(ii)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(i),Zr.copy(e.ray).recast(e.near),!(Qr.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Qr,$r)===null||Zr.origin.distanceToSquared($r)>(e.far-e.near)**2))&&(Xr.copy(i).invert(),Zr.copy(e.ray).applyMatrix4(Xr),!(n.boundingBox!==null&&Zr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ci(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ci(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ci(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ci(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function si(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;oi.copy(s),oi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(oi);return l<n.near||l>n.far?null:{distance:l,point:oi.clone(),object:e}}function ci(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ei),e.getVertexPosition(c,ti),e.getVertexPosition(l,ni);let u=si(e,t,n,r,ei,ti,ni,ai);if(u){let e=new V;nr.getBarycoord(ai,ei,ti,ni,e),i&&(u.uv=nr.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=nr.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=nr.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};nr.getNormal(ei,ti,ni,t.normal),u.face=t,u.barycoord=e}return u}var li=new $t,ui=new $t,di=new $t,fi=new $t,pi=new an,mi=new V,hi=new Dr,gi=new an,_i=new Jr,vi=class extends W{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new an,this.bindMatrixInverse=new an,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mi),this.boundingBox.expandByPoint(mi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mi),this.boundingSphere.expandByPoint(mi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hi.copy(this.boundingSphere),hi.applyMatrix4(r),e.ray.intersectsSphere(hi)!==!1&&(gi.copy(r).invert(),_i.copy(e.ray).applyMatrix4(gi),!(this.boundingBox!==null&&_i.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ui.fromBufferAttribute(r.attributes.skinIndex,e),di.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(li.copy(t),t.set(0,0,0,0)):(li.set(...t,1),t.set(0,0,0)),li.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=di.getComponent(e);if(r!==0){let i=ui.getComponent(e);pi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(fi.copy(li).applyMatrix4(pi),r)}}return t.isVector4&&(t.w=li.w),t.applyMatrix4(this.bindMatrixInverse)}},yi=class extends Mn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},bi=class extends Qt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xi=new an,Si=new an,Ci=class e{constructor(e=[],t=[]){this.uuid=dt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new an)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new an;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Si;xi.multiplyMatrices(i,t[r]),xi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bi(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new yi),this.bones.push(i),this.boneInverses.push(new an().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},wi=class extends xr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ti=new an,Ei=new an,Di=[],Oi=new rr,ki=new an,Ai=new W,ji=new Dr,Mi=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ki)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ti),Oi.copy(e.boundingBox).applyMatrix4(Ti),this.boundingBox.union(Oi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ti),ji.copy(e.boundingSphere).applyMatrix4(Ti),this.boundingSphere.union(ji)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ai.geometry=this.geometry,Ai.material=this.material,Ai.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ji.copy(this.boundingSphere),ji.applyMatrix4(n),e.ray.intersectsSphere(ji)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ti),Ei.multiplyMatrices(n,Ti),Ai.matrixWorld=Ei,Ai.raycast(e,Di);for(let e=0,n=Di.length;e<n;e++){let n=Di[e];n.instanceId=i,n.object=this,t.push(n)}Di.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ni=new V,Pi=new V,Fi=new Lt,Ii=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ni.subVectors(n,t).cross(Pi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ni),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fi.getNormalMatrix(e),r=this.coplanarPoint(Ni).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Dr,Ri=new B(.5,.5),zi=new V,Bi=class{constructor(e=new Ii,t=new Ii,n=new Ii,r=new Ii,i=new Ii,a=new Ii){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Je,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476+Ri.distanceTo(e.center),Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(zi.x=r.normal.x>0?e.max.x:e.min.x,zi.y=r.normal.y>0?e.max.y:e.min.y,zi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vi=class extends Br{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hi=new V,Ui=new V,Wi=new an,Gi=new Jr,Ki=new Dr,qi=new V,Ji=new V,Yi=class extends Mn{constructor(e=new Fr,t=new Vi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Hi.fromBufferAttribute(t,e-1),Ui.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Hi.distanceTo(Ui);e.setAttribute(`lineDistance`,new U(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ki.copy(n.boundingSphere),Ki.applyMatrix4(r),Ki.radius+=i,e.ray.intersectsSphere(Ki)===!1)return;Wi.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(Wi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Xi(this,e,Gi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Xi(this,e,Gi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Xi(this,e,Gi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Xi(this,e,Gi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Xi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Hi.fromBufferAttribute(s,i),Ui.fromBufferAttribute(s,a),n.distanceSqToSegment(Hi,Ui,qi,Ji)>r)return;qi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(qi);if(!(c<t.near||c>t.far))return{distance:c,point:Ji.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Zi=new V,Qi=new V,$i=class extends Yi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Zi.fromBufferAttribute(t,e),Qi.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Zi.distanceTo(Qi);e.setAttribute(`lineDistance`,new U(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ea=class extends Yi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ta=class extends Br{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},na=new an,ra=new Jr,ia=new Dr,aa=new V,oa=class extends Mn{constructor(e=new Fr,t=new ta){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),ia.radius+=i,e.ray.intersectsSphere(ia)===!1)return;na.copy(r).invert(),ra.copy(e.ray).applyMatrix4(na);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);aa.fromBufferAttribute(l,n),sa(aa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)aa.fromBufferAttribute(l,a),sa(aa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function sa(e,t,n,r,i,a,o){let s=ra.distanceSqToPoint(e);if(s<n){let n=new V;ra.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ca=class extends Qt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=i,this.minFilter=i,this.generateMipmaps=!1,this.needsUpdate=!0}},la=class extends Qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ua=class extends Qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},da=class extends Qt{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fa=class extends da{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ma=class e extends Fr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ha=class e extends Fr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new U(o,3)),this.setAttribute(`normal`,new U(s,3)),this.setAttribute(`uv`,new U(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ga=class e extends Fr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`normal`,new U(o,3)),this.setAttribute(`uv`,new U(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_a=class e extends Fr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class e extends Fr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new U(i,3)),this.setAttribute(`normal`,new U(i.slice(),3)),this.setAttribute(`uv`,new U(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ya=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new an;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ft(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ft(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ba=class extends ya{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xa=class extends ba{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Sa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ca=new V,wa=new V,Ta=new Sa,Ea=new Sa,Da=new Sa,Oa=class extends ya{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(wa.subVectors(r[0],r[1]).add(r[0]),c=wa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ca.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ca),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ta.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ea.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Da.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ta.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ea.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Da.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ta.calc(s),Ea.calc(s),Da.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ka(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Aa(e,t){let n=1-e;return n*n*t}function ja(e,t){return 2*(1-e)*e*t}function Ma(e,t){return e*e*t}function Na(e,t,n,r){return Aa(e,t)+ja(e,n)+Ma(e,r)}function Pa(e,t){let n=1-e;return n*n*n*t}function Fa(e,t){let n=1-e;return 3*n*n*e*t}function Ia(e,t){return 3*(1-e)*e*e*t}function La(e,t){return e*e*e*t}function Ra(e,t,n,r,i){return Pa(e,t)+Fa(e,n)+Ia(e,r)+La(e,i)}var za=class extends ya{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ra(e,r.x,i.x,a.x,o.x),Ra(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends ya{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ra(e,r.x,i.x,a.x,o.x),Ra(e,r.y,i.y,a.y,o.y),Ra(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends ya{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends ya{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends ya{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Na(e,r.x,i.x,a.x),Na(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends ya{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Na(e,r.x,i.x,a.x),Na(e,r.y,i.y,a.y),Na(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends ya{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ka(o,s.x,c.x,l.x,u.x),ka(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:Oa,CubicBezierCurve:za,CubicBezierCurve3:Ba,EllipseCurve:ba,LineCurve:Va,LineCurve3:Ha,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Wa,SplineCurve:Ga}),qa=class extends ya{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ka[n.type]().fromJSON(n))}return this}},Ja=class extends qa{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Va(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ua(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new za(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ga([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ba(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ya=class extends Ja{constructor(e){super(e),this.uuid=dt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ja().fromJSON(n))}return this}};function Xa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Za(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=io(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return $a(a,o,n,s,c,l,0),o}function Za(e,t,n,r,i){let a;if(i===ko(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Eo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Eo(i/r|0,e[i],e[i+1],a);return a&&vo(a,a.next)&&(Do(a),a=a.next),a}function Qa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(vo(n,n.next)||_o(n.prev,n,n.next)===0)){if(Do(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function $a(e,t,n,r,i,a,o){if(!e)return;!o&&a&&lo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?to(e,r,i,a):eo(e)){t.push(c.i,e.i,l.i),Do(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=no(Qa(e),t),$a(e,t,n,r,i,a,2)):o===2&&ro(e,t,n,r,i,a):$a(Qa(e),t,n,r,i,a,1);break}}}function eo(e){let t=e.prev,n=e,r=e.next;if(_o(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ho(i,s,a,c,o,l,m.x,m.y)&&_o(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function to(e,t,n,r){let i=e.prev,a=e,o=e.next;if(_o(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=fo(p,m,t,n,r),v=fo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ho(s,u,c,d,l,f,y.x,y.y)&&_o(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ho(s,u,c,d,l,f,b.x,b.y)&&_o(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ho(s,u,c,d,l,f,y.x,y.y)&&_o(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ho(s,u,c,d,l,f,b.x,b.y)&&_o(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function no(e,t){let n=e;do{let r=n.prev,i=n.next.next;!vo(r,i)&&yo(r,n,n.next,i)&&Co(r,i)&&Co(i,r)&&(t.push(r.i,n.i,i.i),Do(n),Do(n.next),n=e=i),n=n.next}while(n!==e);return Qa(n)}function ro(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&go(o,e)){let s=To(o,e);o=Qa(o,o.next),s=Qa(s,s.next),$a(o,t,n,r,i,a,0),$a(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function io(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Za(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(po(o))}i.sort(ao);for(let e=0;e<i.length;e++)n=oo(i[e],n);return n}function ao(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function oo(e,t){let n=so(e,t);if(!n)return t;let r=To(n,e);return Qa(r,r.next),Qa(n,n.next)}function so(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(vo(e,n))return n;do{if(vo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&mo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Co(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&co(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function co(e,t){return _o(e.prev,e,t.prev)<0&&_o(t.next,e,e.next)<0}function lo(e,t,n,r){let i=e;do i.z===0&&(i.z=fo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,uo(i)}function uo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function fo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function po(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function mo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ho(e,t,n,r,i,a,o,s){return!(e===o&&t===s)&&mo(e,t,n,r,i,a,o,s)}function go(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!So(e,t)&&(Co(e,t)&&Co(t,e)&&wo(e,t)&&(_o(e.prev,e,t.prev)||_o(e,t.prev,t))||vo(e,t)&&_o(e.prev,e,e.next)>0&&_o(t.prev,t,t.next)>0)}function _o(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vo(e,t){return e.x===t.x&&e.y===t.y}function yo(e,t,n,r){let i=xo(_o(e,t,n)),a=xo(_o(e,t,r)),o=xo(_o(n,r,e)),s=xo(_o(n,r,t));return!!(i!==a&&o!==s||i===0&&bo(e,n,t)||a===0&&bo(e,r,t)||o===0&&bo(n,e,r)||s===0&&bo(n,t,r))}function bo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function xo(e){return e>0?1:e<0?-1:0}function So(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&yo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Co(e,t){return _o(e.prev,e,e.next)<0?_o(e,t,e.next)>=0&&_o(e,e.prev,t)>=0:_o(e,t,e.prev)<0||_o(e,e.next,t)<0}function wo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function To(e,t){let n=Oo(e.i,e.x,e.y),r=Oo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Eo(e,t,n,r){let i=Oo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Do(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Oo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ko(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ao=class{static triangulate(e,t,n=2){return Xa(e,t,n)}},jo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Mo(e),No(n,e);let a=e.length;t.forEach(Mo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,No(n,t[e]);let o=Ao.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Mo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function No(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Po=class e extends Fr{constructor(e=new Ya([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new U(r,3)),this.setAttribute(`uv`,new U(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0?!0:t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Fo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!jo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];jo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));if(s<=10000000000000001e-36*c*c){e.splice(r,1),n--;continue}t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let ne=[],A,j=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];A=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),A[e]=k(t[e],t[r],t[i]);ne.push(A),j=j.concat(A)}let M;if(p===0)M=jo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],te[t],a);F(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];A=ne[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],A[e],a);F(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}M=jo.triangulateShape(e,t)}let N=M.length,re=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],j[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),F(x.x,x.y,x.z)):F(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],j[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),F(x.x,x.y,x.z)):F(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],te[e],r);F(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];A=ne[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],A[e],r);_?F(i.x,i.y+g[s-1].y,g[s-1].x+n):F(i.x,i.y,c+n)}}}P(),ie();function P(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<N;e++){let n=M[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<N;e++){let n=M[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=M[e];oe(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=M[e];oe(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function F(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Io(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ka[i.type]().fromJSON(i)),new e(r,t.options)}},Fo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function Io(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Lo=class e extends va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ro=class e extends Fr{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`uv`,new U(o,2)),this.setAttribute(`normal`,new U(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},zo=class e extends Fr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Bo=class e extends Fr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new U(s,3)),this.setAttribute(`normal`,new U(c,3)),this.setAttribute(`uv`,new U(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vo=class e extends Fr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ho=class e extends Fr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Uo=class e extends Fr{constructor(e=new Wa(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Wo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ko(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(Ko(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function Go(e){let t={};for(let n=0;n<e.length;n++){let r=Wo(e[n]);for(let e in r)t[e]=r[e]}return t}function Ko(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function qo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Jo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var Yo={clone:Wo,merge:Go},Xo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qo=class extends Br{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xo,this.fragmentShader=Zo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wo(e.uniforms),this.uniformsGroups=qo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$o=class extends Qo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},es=class extends Br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ts=class extends es{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ns=class extends Br{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new H(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rs=class extends Br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ze,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},is=class extends Br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function as(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function os(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function ss(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function cs(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0)if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}var ls=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},us=class extends ls{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fe,endingEnd:Fe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ie:i=e,o=2*t-n;break;case Le:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ie:a=e,s=2*n-t;break;case Le:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ds=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},fs=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ps=class extends ls{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},ms=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ds(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new us(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ps(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Me:t=this.InterpolantFactoryMethodDiscrete;break;case L:t=this.InterpolantFactoryMethodLinear;break;case Ne:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Me;case this.InterpolantFactoryMethodLinear:return L;case this.InterpolantFactoryMethodSmooth:return Ne;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Xe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ne,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ms.prototype.ValueTypeName=``,ms.prototype.TimeBufferType=Float32Array,ms.prototype.ValueBufferType=Float32Array,ms.prototype.DefaultInterpolation=L;var hs=class extends ms{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName=`bool`,hs.prototype.ValueBufferType=Array,hs.prototype.DefaultInterpolation=Me,hs.prototype.InterpolantFactoryMethodLinear=void 0,hs.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}};gs.prototype.ValueTypeName=`color`;var _s=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}};_s.prototype.ValueTypeName=`number`;var vs=class extends ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Pt.slerpFlat(i,0,a,c-o,a,c,s);return i}},ys=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vs(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName=`quaternion`,ys.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends ms{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName=`string`,bs.prototype.ValueBufferType=Array,bs.prototype.DefaultInterpolation=Me,bs.prototype.InterpolantFactoryMethodLinear=void 0,bs.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}};xs.prototype.ValueTypeName=`vector`;var Ss=class{constructor(e=``,t=-1,n=[],r=Re){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=dt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(ws(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(ms.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=os(o);o=ss(o,1,c),s=ss(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new _s(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}static parseAnimation(e,t){if(R(`AnimationClip: parseAnimation() is deprecated and will be removed with r185`),!e)return z(`AnimationClip: No animation in JSONLoader data.`),null;let n=function(e,t,n,r,i){if(n.length!==0){let a=[],o=[];cs(n,a,o,r),a.length!==0&&i.push(new e(t,a,o))}},r=[],i=e.name||`default`,a=e.fps||30,o=e.blendMode,s=e.length||-1,c=e.hierarchy||[];for(let e=0;e<c.length;e++){let i=c[e].keys;if(!(!i||i.length===0))if(i[0].morphTargets){let e={},t;for(t=0;t<i.length;t++)if(i[t].morphTargets)for(let n=0;n<i[t].morphTargets.length;n++)e[i[t].morphTargets[n]]=-1;for(let n in e){let e=[],a=[];for(let r=0;r!==i[t].morphTargets.length;++r){let r=i[t];e.push(r.time),a.push(+(r.morphTarget===n))}r.push(new _s(`.morphTargetInfluence[`+n+`]`,e,a))}s=e.length*a}else{let a=`.bones[`+t[e].name+`]`;n(xs,a+`.position`,i,`pos`,r),n(ys,a+`.quaternion`,i,`rot`,r),n(xs,a+`.scale`,i,`scl`,r)}}return r.length===0?null:new this(i,s,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cs(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return _s;case`vector`:case`vector2`:case`vector3`:case`vector4`:return xs;case`color`:return gs;case`quaternion`:return ys;case`bool`:case`boolean`:return hs;case`string`:return bs}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function ws(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Cs(e.type);if(e.times===void 0){let t=[],n=[];cs(e.keys,t,n,`value`),e.times=t,e.values=n}return t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e)}var Ts={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Es(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Es(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Es(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ds=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Os=new Ds,ks=class{constructor(e){this.manager=e===void 0?Os:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ks.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var As={},js=class extends Error{constructor(e,t){super(e),this.response=t}},Ms=class extends ks{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Ts.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(As[e]!==void 0){As[e].push({onLoad:t,onProgress:n,onError:r});return}As[e]=[],As[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&R(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=As[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}else throw new js(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Ts.add(`file:${e}`,t);let n=As[e];delete As[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=As[e];if(n===void 0)throw this.manager.itemError(e),t;delete As[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ns=new WeakMap,Ps=class extends ks{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ts.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ns.get(a);e===void 0&&(e=[],Ns.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Ze(`img`);function s(){l(),t&&t(this);let n=Ns.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ns.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ts.remove(`image:${e}`);let n=Ns.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ns.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ts.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},Fs=class extends ks{constructor(e){super(e)}load(e,t,n,r){let i=new Qt,a=new Ps(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Is=class extends Mn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ls=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rs=new an,zs=new V,Bs=new V,Vs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new an,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zs.setFromMatrixPosition(e.matrixWorld),t.position.copy(zs),Bs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bs),t.updateMatrixWorld(),Rs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rs,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hs=new V,Us=new Pt,Ws=new V,Gs=class extends Mn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=Je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hs,Us,Ws),Ws.x===1&&Ws.y===1&&Ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hs,Us,Ws.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Hs,Us,Ws),Ws.x===1&&Ws.y===1&&Ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hs,Us,Ws.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ks=new V,qs=new B,Js=new B,Ys=class extends Gs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ut*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ut*2*Math.atan(Math.tan(lt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,qs,Js),t.subVectors(Js,qs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=class extends Vs{constructor(){super(new Ys(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ut*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zs=class extends Is{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Xs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qs=class extends Vs{constructor(){super(new Ys(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends Is{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Qs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ec=class extends Gs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tc=class extends Vs{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nc=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new tc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rc=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ic=new WeakMap,ac=class extends ks{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&R(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&R(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ts.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{ic.has(a)===!0?(r&&r(ic.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign(i.options,{colorSpaceConversion:`none`}))}).then(function(n){Ts.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e)}).catch(function(t){r&&r(t),ic.set(s,t),Ts.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Ts.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},oc=-90,sc=1,cc=class extends Mn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ys(oc,sc,e,t);r.layers=this.layers,this.add(r);let i=new Ys(oc,sc,e,t);i.layers=this.layers,this.add(i);let a=new Ys(oc,sc,e,t);a.layers=this.layers,this.add(a);let o=new Ys(oc,sc,e,t);o.layers=this.layers,this.add(o);let s=new Ys(oc,sc,e,t);s.layers=this.layers,this.add(s);let c=new Ys(oc,sc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lc=class extends Ys{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},uc=`\\[\\]\\.:\\/`,dc=RegExp(`[\\[\\]\\.:\\/]`,`g`),fc=`[^\\[\\]\\.:\\/]`,pc=`[^`+uc.replace(`\\.`,``)+`]`,mc=`((?:WC+[\\/:])*)`.replace(`WC`,fc),hc=`(WCOD+)?`.replace(`WCOD`,pc),gc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fc),_c=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fc),vc=RegExp(`^`+mc+hc+gc+_c+`$`),yc=[`material`,`materials`,`bones`,`map`],bc=class{constructor(e,t,n){let r=n||xc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dc,``)}static parseTrackName(e){let t=vc.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;z(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xc.Composite=bc,xc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xc.prototype.GetterByBindingType=[xc.prototype._getValue_direct,xc.prototype._getValue_array,xc.prototype._getValue_arrayElement,xc.prototype._getValue_toArray],xc.prototype.SetterByBindingTypeAndVersioning=[[xc.prototype._setValue_direct,xc.prototype._setValue_direct_setNeedsUpdate,xc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xc.prototype._setValue_array,xc.prototype._setValue_array_setNeedsUpdate,xc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xc.prototype._setValue_arrayElement,xc.prototype._setValue_arrayElement_setNeedsUpdate,xc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xc.prototype._setValue_fromArray,xc.prototype._setValue_fromArray_setNeedsUpdate,xc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Sc(e,t,n,r){let i=Cc(r);switch(n){case C:return e*t;case O:return e*t/i.components*i.byteLength;case ee:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:return e*t*4/i.components*i.byteLength;case ne:return e*t*4/i.components*i.byteLength;case A:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case ae:return Math.max(e,16)*Math.max(t,8)/4;case re:case ie:return Math.max(e,8)*Math.max(t,8)/2;case F:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case I:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Cc(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`184`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`184`);function wc(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Tc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ec={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
}`,lights_fragment_begin:`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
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
}`},G={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Dc={basic:{uniforms:Go([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Ec.meshbasic_vert,fragmentShader:Ec.meshbasic_frag},lambert:{uniforms:Go([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:Ec.meshlambert_vert,fragmentShader:Ec.meshlambert_frag},phong:{uniforms:Go([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ec.meshphong_vert,fragmentShader:Ec.meshphong_frag},standard:{uniforms:Go([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ec.meshphysical_vert,fragmentShader:Ec.meshphysical_frag},toon:{uniforms:Go([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new H(0)}}]),vertexShader:Ec.meshtoon_vert,fragmentShader:Ec.meshtoon_frag},matcap:{uniforms:Go([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Ec.meshmatcap_vert,fragmentShader:Ec.meshmatcap_frag},points:{uniforms:Go([G.points,G.fog]),vertexShader:Ec.points_vert,fragmentShader:Ec.points_frag},dashed:{uniforms:Go([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ec.linedashed_vert,fragmentShader:Ec.linedashed_frag},depth:{uniforms:Go([G.common,G.displacementmap]),vertexShader:Ec.depth_vert,fragmentShader:Ec.depth_frag},normal:{uniforms:Go([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Ec.meshnormal_vert,fragmentShader:Ec.meshnormal_frag},sprite:{uniforms:Go([G.sprite,G.fog]),vertexShader:Ec.sprite_vert,fragmentShader:Ec.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ec.background_vert,fragmentShader:Ec.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Ec.backgroundCube_vert,fragmentShader:Ec.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ec.cube_vert,fragmentShader:Ec.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ec.equirect_vert,fragmentShader:Ec.equirect_frag},distance:{uniforms:Go([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ec.distance_vert,fragmentShader:Ec.distance_frag},shadow:{uniforms:Go([G.lights,G.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:Ec.shadow_vert,fragmentShader:Ec.shadow_frag}};Dc.physical={uniforms:Go([Dc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Ec.meshphysical_vert,fragmentShader:Ec.meshphysical_frag};var Oc={r:0,b:0,g:0},kc=new an,Ac=new Lt;Ac.set(-1,0,0,0,1,0,0,0,1);function jc(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new W(new ma(1,1,1),new Qo({name:`BackgroundCubeMaterial`,uniforms:Wo(Dc.backgroundCube.uniforms),vertexShader:Dc.backgroundCube.vertexShader,fragmentShader:Dc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(kc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ac),l.material.toneMapped=Ht.getTransfer(i.colorSpace)!==Ue,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new zo(2,2),new Qo({name:`BackgroundMaterial`,uniforms:Wo(Dc.background.uniforms),vertexShader:Dc.background.vertexShader,fragmentShader:Dc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(i.colorSpace)!==Ue,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Oc,Jo(e)),n.buffers.color.setClear(Oc.r,Oc.g,Oc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Mc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Nc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Pc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Fc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ii,s=new Lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ic=4,Lc=[.125,.215,.35,.446,.526,.582],Rc=20,zc=256,Bc=new ec,Vc=new H,Hc=null,Uc=0,Wc=0,Gc=!1,Kc=new V,qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Kc}=i;Hc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=el(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Hc,Uc,Wc),this._renderer.xr.enabled=Gc,e.scissorTest=!1,Xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:s,minFilter:s,generateMipmaps:!1,type:_,format:T,colorSpace:Ve,depthBuffer:!1},r=Yc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jc(r)),this._blurMaterial=Qc(r,e,t),this._ggxMaterial=Zc(r,e,t)}return r}_compileMaterial(e){let t=new W(new Fr,e);this._renderer.compile(t,Bc)}_sceneToCubeUV(e,t,n,r,i){let a=new Ys(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Vc),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new W(new ma,new Yr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Vc),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Xc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=el()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Xc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Bc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Ic?n-d+Ic:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Xc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Bc),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Xc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Bc)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&z(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/(2*Rc-1),p=i/f,m=isFinite(i)?1+Math.floor(3*p):Rc;m>Rc&&R(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rc}`);let h=[],g=0;for(let e=0;e<Rc;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Xc(t,3*v*(r>_-Ic?r-_+Ic:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Bc)}};function Jc(e){let t=[],n=[],r=[],i=e,a=e-Ic+1+Lc.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-Ic?s=Lc[o-e+Ic-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Fr;h.setAttribute(`position`,new xr(f,3)),h.setAttribute(`uv`,new xr(p,2)),h.setAttribute(`faceIndex`,new xr(m,1)),r.push(new W(h,null)),i>Ic&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function Yc(e,t,n){let r=new tn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Xc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Zc(e,t,n){return new Qo({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:zc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:tl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Qc(e,t,n){let r=new Float32Array(Rc),i=new V(0,1,0);return new Qo({name:`SphericalGaussianBlur`,defines:{n:Rc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:tl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function $c(){return new Qo({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function el(){return new Qo({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tl(){return`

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
	`}var nl=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new la(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ma(5,5,5),i=new Qo({name:`CubemapFromEquirect`,uniforms:Wo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new cc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function rl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new nl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new qc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new qc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function il(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function al(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Cr:Sr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ol(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function sl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function cl(e,t,n){let r=new WeakMap,i=new $t;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new nn(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ll(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ul={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dl(e,t,n,r,i){let a=new tn(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new da(t,n):void 0}),o=new tn(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),s=new Fr;s.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new U([0,2,0,0,2,0],2));let c=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new W(s,c),u=new ec(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,g=[],v=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<g.length;n++){let r=g[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){g=e,v=g.length>0&&g[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<g.length;e++){let r=g[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&g.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<g.length;i++){let a=g[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},Ht.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=ul[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var fl=new Qt,pl=new da(1,1),ml=new nn,hl=new rn,gl=new la,_l=[],vl=[],yl=new Float32Array(16),bl=new Float32Array(9),xl=new Float32Array(4);function Sl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_l[i];if(a===void 0&&(a=new Float32Array(i),_l[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tl(e,t){let n=vl[t];n===void 0&&(n=new Int32Array(t),vl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function El(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cl(n,t))return;e.uniform2fv(this.addr,t),wl(n,t)}}function Ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cl(n,t))return;e.uniform3fv(this.addr,t),wl(n,t)}}function kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cl(n,t))return;e.uniform4fv(this.addr,t),wl(n,t)}}function Al(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wl(n,t)}else{if(Cl(n,r))return;xl.set(r),e.uniformMatrix2fv(this.addr,!1,xl),wl(n,r)}}function jl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wl(n,t)}else{if(Cl(n,r))return;bl.set(r),e.uniformMatrix3fv(this.addr,!1,bl),wl(n,r)}}function Ml(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wl(n,t)}else{if(Cl(n,r))return;yl.set(r),e.uniformMatrix4fv(this.addr,!1,yl),wl(n,r)}}function Nl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cl(n,t))return;e.uniform2iv(this.addr,t),wl(n,t)}}function Fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cl(n,t))return;e.uniform3iv(this.addr,t),wl(n,t)}}function Il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cl(n,t))return;e.uniform4iv(this.addr,t),wl(n,t)}}function Ll(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cl(n,t))return;e.uniform2uiv(this.addr,t),wl(n,t)}}function zl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cl(n,t))return;e.uniform3uiv(this.addr,t),wl(n,t)}}function Bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cl(n,t))return;e.uniform4uiv(this.addr,t),wl(n,t)}}function Vl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(pl.compareFunction=n.isReversedDepthBuffer()?518:515,a=pl):a=fl,n.setTexture2D(t||a,i)}function Hl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hl,i)}function Ul(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||gl,i)}function Wl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ml,i)}function Gl(e){switch(e){case 5126:return El;case 35664:return Dl;case 35665:return Ol;case 35666:return kl;case 35674:return Al;case 35675:return jl;case 35676:return Ml;case 5124:case 35670:return Nl;case 35667:case 35671:return Pl;case 35668:case 35672:return Fl;case 35669:case 35673:return Il;case 5125:return Ll;case 36294:return Rl;case 36295:return zl;case 36296:return Bl;case 35678:case 36198:case 36298:case 36306:case 35682:return Vl;case 35679:case 36299:case 36307:return Hl;case 35680:case 36300:case 36308:case 36293:return Ul;case 36289:case 36303:case 36311:case 36292:return Wl}}function Kl(e,t){e.uniform1fv(this.addr,t)}function ql(e,t){let n=Sl(t,this.size,2);e.uniform2fv(this.addr,n)}function Jl(e,t){let n=Sl(t,this.size,3);e.uniform3fv(this.addr,n)}function Yl(e,t){let n=Sl(t,this.size,4);e.uniform4fv(this.addr,n)}function Xl(e,t){let n=Sl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Zl(e,t){let n=Sl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ql(e,t){let n=Sl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function $l(e,t){e.uniform1iv(this.addr,t)}function eu(e,t){e.uniform2iv(this.addr,t)}function tu(e,t){e.uniform3iv(this.addr,t)}function nu(e,t){e.uniform4iv(this.addr,t)}function ru(e,t){e.uniform1uiv(this.addr,t)}function iu(e,t){e.uniform2uiv(this.addr,t)}function au(e,t){e.uniform3uiv(this.addr,t)}function ou(e,t){e.uniform4uiv(this.addr,t)}function su(e,t,n){let r=this.cache,i=t.length,a=Tl(n,i);Cl(r,a)||(e.uniform1iv(this.addr,a),wl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?pl:fl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function cu(e,t,n){let r=this.cache,i=t.length,a=Tl(n,i);Cl(r,a)||(e.uniform1iv(this.addr,a),wl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hl,a[e])}function lu(e,t,n){let r=this.cache,i=t.length,a=Tl(n,i);Cl(r,a)||(e.uniform1iv(this.addr,a),wl(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||gl,a[e])}function uu(e,t,n){let r=this.cache,i=t.length,a=Tl(n,i);Cl(r,a)||(e.uniform1iv(this.addr,a),wl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ml,a[e])}function du(e){switch(e){case 5126:return Kl;case 35664:return ql;case 35665:return Jl;case 35666:return Yl;case 35674:return Xl;case 35675:return Zl;case 35676:return Ql;case 5124:case 35670:return $l;case 35667:case 35671:return eu;case 35668:case 35672:return tu;case 35669:case 35673:return nu;case 5125:return ru;case 36294:return iu;case 36295:return au;case 36296:return ou;case 35678:case 36198:case 36298:case 36306:case 35682:return su;case 35679:case 36299:case 36307:return cu;case 35680:case 36300:case 36308:case 36293:return lu;case 36289:case 36303:case 36311:case 36292:return uu}}var fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gl(t.type)}},pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=du(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function gu(e,t){e.seq.push(t),e.map[t.id]=t}function _u(e,t,n){let r=e.name,i=r.length;for(hu.lastIndex=0;;){let a=hu.exec(r),o=hu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gu(n,l===void 0?new fu(s,e,t):new pu(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new mu(s),gu(n,e)),n=e}}}var vu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_u(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bu=37297,xu=0;function Su(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Cu=new Lt;function wu(e){Ht._getMatrix(Cu,Ht.workingColorSpace,e);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(e)){case He:return[t,`LinearTransferOETF`];case Ue:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Tu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Su(e.getShaderSource(t),r)}else return i}function Eu(e,t){let n=wu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Du={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ou(e,t){let n=Du[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ku=new V;function Au(){return Ht.getLuminanceCoefficients(ku),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ku.x.toFixed(4)}, ${ku.y.toFixed(4)}, ${ku.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ju(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Pu).join(`
`)}function Mu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Nu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Pu(e){return e!==``}function Fu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Iu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(e){return e.replace(Lu,Bu)}var zu=new Map;function Bu(e,t){let n=Ec[t];if(n===void 0){let e=zu.get(t);if(e!==void 0)n=Ec[e],R(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Ru(n)}var Vu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(e){return e.replace(Vu,Uu)}function Uu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Wu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Gu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ku(e){return Gu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var qu={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Ju(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:qu[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Yu={302:`ENVMAP_MODE_REFRACTION`};function Xu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Yu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Zu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Qu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Zu[e.combine]||`ENVMAP_BLENDING_NONE`}function $u(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function ed(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ku(n),l=Ju(n),u=Xu(n),d=Qu(n),f=$u(n),p=ju(n),m=Mu(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Pu).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Pu).join(`
`),_.length>0&&(_+=`
`)):(g=[Wu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Pu).join(`
`),_=[Wu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ec.tonemapping_pars_fragment,n.toneMapping===0?``:Ou(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ec.colorspace_pars_fragment,Eu(`linearToOutputTexel`,n.outputColorSpace),Au(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Pu).join(`
`)),o=Ru(o),o=Fu(o,n),o=Iu(o,n),s=Ru(s),s=Fu(s,n),s=Iu(s,n),o=Hu(o),s=Hu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=yu(i,i.VERTEX_SHADER,y),S=yu(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Tu(i,x,`vertex`),n=Tu(i,S,`fragment`);z(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new vu(i,h),T=Nu(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,bu)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xu++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var td=0,nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rd(e),t.set(e,n)),n}},rd=class{constructor(e){this.id=td++,this.code=e,this.usedTimes=0}};function id(e){return e===1030||e===37490||e===36285}function ad(e,t,n,r,i,a){let o=new gn,s=new nd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,ee,k;if(C){let e=Dc[C];D=e.vertexShader,O=e.fragmentShader}else D=i.vertexShader,O=i.fragmentShader,s.update(i),ee=s.getVertexShaderID(i),k=s.getFragmentShaderID(i);let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=h.isInstancedMesh===!0,j=h.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,re=!!x,P=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap,F=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.dispersion>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ue&&!!i.anisotropyMap,_e=de&&!!i.clearcoatMap,ve=de&&!!i.clearcoatNormalMap,ye=de&&!!i.clearcoatRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=he&&!!i.transmissionMap,Oe=he&&!!i.thicknessMap,ke=!!i.gradientMap,I=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,L=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(L=e.toneMapping);let Ne={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:j,batchingColor:j&&h._colorsTexture!==null,instancing:A,instancingColor:A&&h.instanceColor!==null,instancingMorph:A&&h.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:P,lightMap:ie,bumpMap:ae,normalMap:F,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&id(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ge,clearcoat:de,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:M&&m(i.map.channel),aoMapUv:P&&m(i.aoMap.channel),lightMapUv:ie&&m(i.lightMap.channel),bumpMapUv:ae&&m(i.bumpMap.channel),normalMapUv:F&&m(i.normalMap.channel),displacementMapUv:oe&&m(i.displacementMap.channel),emissiveMapUv:se&&m(i.emissiveMap.channel),metalnessMapUv:ce&&m(i.metalnessMap.channel),roughnessMapUv:le&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:we&&m(i.specularMap.channel),specularColorMapUv:Te&&m(i.specularColorMap.channel),specularIntensityMapUv:Ee&&m(i.specularIntensityMap.channel),transmissionMapUv:De&&m(i.transmissionMap.channel),thicknessMapUv:Oe&&m(i.thicknessMap.channel),alphaMapUv:I&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(M||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Ht.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Dc[t];n=Yo.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new ed(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function od(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function sd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ld(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||sd),r.length>1&&r.sort(t||cd),i.length>1&&i.sort(t||cd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ud(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ld,e.set(t,[i])):n>=r.length?(i=new ld,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function dd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new V,color:new H};break;case`SpotLight`:n={position:new V,direction:new V,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function fd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var pd=0;function md(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hd(e){let t=new dd,n=fd(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new an,o=new an;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(md);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=pd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function gd(e){let t=new hd(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function _d(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gd(e),t.set(n,[a])):r>=i.length?(a=new gd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var vd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yd=`uniform sampler2D shadow_pass;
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
}`,bd=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],xd=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Sd=new an,Cd=new V,wd=new V;function Td(e,t,n){let r=new Bi,a=new B,o=new B,c=new $t,l=new rs,u=new is,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Qo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:vd,fragmentShader:yd}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Fr;y.setAttribute(`position`,new xr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new W(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new tn(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new da(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new nl(a.x),p.map.depthTexture=new fa(a.x,h)):(p.map=new tn(a.x,a.y),p.map.depthTexture=new da(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}let x=p.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<x;t++){if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Cd.setFromMatrixPosition(d.matrixWorld),e.position.copy(Cd),wd.copy(e.position),wd.add(bd[t]),e.up.copy(xd[t]),e.lookAt(wd),e.updateMatrixWorld(),n.makeTranslation(-Cd.x,-Cd.y,-Cd.z),Sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Sd,e.coordinateSystem,e.reversedDepth)}else p.updateMatrices(d);r=p.getFrustum(),T(n,l,p.camera,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new tn(a.x,a.y,{format:k,type:_})),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value=n.mapSize,v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ed(e,t){function n(){let t=!1,n=new $t,r=null,i=new $t(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=at[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,re={},P=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new $t().fromArray(P),F=new $t().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),ce(e.CULL_FACE),he(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]===n?!1:(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h===t?!1:(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(le(e.BLEND),g=!1);return}if(g===!1&&(ce(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t);break}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==ee&&(A&&e.lineWidth(t),ee=t)}function be(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+ne-1),N!==t&&(e.activeTexture(t),N=t)}function Ce(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ne-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function we(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function L(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Ie(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Re(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ae.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Me,texImage3D:L,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:Ae,texStorage3D:je,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:I,scissor:Fe,viewport:Ie,reset:ze}}function Dd(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Ze(`canvas`)}function T(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function E(e){return e.generateMipmaps}function O(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?He:Ht.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ne(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),M(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),re(t)}function M(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&N(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function N(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function re(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let P=0;function ie(){P=0}function ae(){return P}function F(e){P=e}function oe(){let e=P;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),P+=1,e}function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,n){let r=f.get(t);if(t.isVideoTexture&&Me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function le(t,n){let r=f.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version){ye(r,t,n);return}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)}function ue(t,n){let r=f.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version){ye(r,t,n);return}d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function de(t,n){let r=f.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&r.__version!==t.version){be(r,t,n);return}d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let fe={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},pe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,fe[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,fe[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,fe[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,pe[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,pe[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,me[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=_e(r.start,n.width,4),c=_e(t.start,n.width,4);r.start<=i+1&&s===c&&_e(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ye(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ge(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Ht.getPrimaries(Ht.workingColorSpace),r=n.colorSpace===``?null:Ht.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=T(n.image,!1,p.maxTextureSize);t=L(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=k(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);he(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=ne(n,t);if(n.isDepthTexture)u=te(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture)if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ve(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data);else if(n.isCompressedTexture)if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023)if(c!==null)if(g){if(v)if(n.layerUpdates.size>0){let t=Sc(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}n.clearLayerUpdates()}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0);else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data)}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}else if(n.isDataArrayTexture)if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v)if(n.layerUpdates.size>0){let r=Sc(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_)if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}let i=e.RGBA,a=e.RGBA,o=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,i,a,o,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ne(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Ne(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);E(n)&&O(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r){if(n.image.length!==6)return;let i=ge(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Ht.getPrimaries(Ht.workingColorSpace),s=n.colorSpace===``?null:Ht.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=T(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=L(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=k(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=ne(n,h);he(e.TEXTURE_CUBE_MAP,n);let C;if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Ne(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}E(n)&&O(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=k(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),je(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ae(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;je(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);je(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=f.get(n.depthTexture);if(a.__renderTarget=n,(!a.__webglTexture||n.depthTexture.image.width!==n.width||n.depthTexture.image.height!==n.height)&&(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),i){if(a.__webglInit===void 0&&(a.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,A)),a.__webglTexture===void 0){a.__webglTexture=e.createTexture(),d.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),he(e.TEXTURE_CUBE_MAP,n.depthTexture);let t=m.convert(n.depthTexture.format),r=m.convert(n.depthTexture.type),i;n.depthTexture.format===1026?i=e.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(i=e.DEPTH24_STENCIL8);for(let a=0;a<6;a++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,i,n.width,n.height,0,t,r,null)}}else ce(n.depthTexture,0);let o=a.__webglTexture,s=Ae(n),c=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,l=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)je(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else if(n.depthTexture.format===1027)je(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else throw Error(`Unknown depthTexture format`)}function we(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer)if(r)for(let e=0;e<6;e++)Ce(n.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?Ce(n.__webglFramebuffer[0],t,0):Ce(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Se(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){let i=f.get(t);n!==void 0&&xe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&we(t)}function Ee(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,j);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&je(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=k(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ae(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),he(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)xe(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);E(n)&&O(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),he(s,i),xe(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),E(i)&&O(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),he(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else xe(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);E(n)&&O(a),d.unbindTexture()}t.depthBuffer&&we(t)}function De(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),O(t),d.unbindTexture()}}}let Oe=[],ke=[];function I(t){if(t.samples>0){if(je(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Oe.length=0,ke.length=0,Oe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.resolveDepthBuffer===!1&&(Oe.push(o),ke.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ke)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Oe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ae(e){return Math.min(p.maxSamples,e.samples)}function je(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Me(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function L(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ht.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=oe,this.resetTextureUnits=ie,this.getTextureUnits=ae,this.setTextureUnits=F,this.setTexture2D=ce,this.setTexture2DArray=le,this.setTexture3D=ue,this.setTextureCube=de,this.rebindTextures=Te,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=I,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=je,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function Od(e,t){function n(n,r=``){let i,a=Ht.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var kd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ad=`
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

}`,jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qo({vertexShader:kd,fragmentShader:Ad,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new zo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Md=class extends ot{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new jd,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new B,ee=null,k=new Ys;k.viewport=new $t;let te=new Ys;te.viewport=new $t;let ne=[k,te],A=new lc,j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Fn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Fn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Fn,C[e]=t),t.getHandSpace()};function N(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}j=null,M=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,P),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tn(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new da(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tn(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ie=new V,ae=new V;function F(e,t,n){ie.setFromMatrixPosition(t.matrixWorld),ae.setFromMatrixPosition(n.matrixWorld);let r=ie.distanceTo(ae),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=te.near=k.near=t,A.far=te.far=k.far=n,(j!==A.near||M!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far),A.layers.mask=e.layers.mask|6,k.layers.mask=A.layers.mask&-5,te.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;oe(A,i);for(let e=0;e<a.length;e++)oe(a[e],i);a.length===2?F(A,k,te):A.projectionMatrix.copy(k.projectionMatrix),se(e,A,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ut*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&p===null))return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new Ys,o.layers.enable(n),o.viewport=new $t,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new pa,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ue=new wc;ue.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},Nd=new an,Pd=new Lt;Pd.set(-1,0,0,0,1,0,0,0,1);function Fd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Jo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Nd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Pd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Id(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return z(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:ArrayBuffer.isView(i)?r[a]=i.slice():r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Ld=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rd=null;function zd(){return Rd===null&&(Rd=new bi(Ld,16,16,k,_),Rd.name=`DFG_LUT`,Rd.minFilter=s,Rd.magFilter=s,Rd.wrapS=n,Rd.wrapT=n,Rd.generateMipmaps=!1,Rd.needsUpdate=!0),Rd}var Bd=class{constructor(e={}){let{canvas:t=Qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ne,te,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D=new V,O=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,P=null;this._outputColorSpace=Be;let ie=0,ae=0,F=null,oe=-1,se=null,ce=new $t,le=new $t,ue=null,de=new H(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new $t(0,0,pe,me),ye=new $t(0,0,pe,me),be=!1,xe=new Bi,Se=!1,Ce=!1,we=new an,Te=new V,Ee=new $t,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return F===null?he:1}let I=n;function Ae(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r184`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),I===null){let t=`webgl2`;if(I=Ae(t,e),I===null)throw Ae(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw z(`WebGLRenderer: `+e.message),e}let je,Me,L,Ne,Pe,Fe,Ie,Le,Re,ze,Ve,He,Ue,We,Ge,Ke,qe,Ye,Xe,Ze,$e,et,nt;function rt(){je=new il(I),je.init(),$e=new Od(I,je),Me=new Pc(I,je,e,$e),L=new Ed(I,je),Me.reversedDepthBuffer&&m&&L.buffers.depth.setReversed(!0),Ne=new sl(I),Pe=new od,Fe=new Dd(I,je,L,Pe,Me,$e,Ne),Ie=new rl(N),Le=new Tc(I),et=new Mc(I,Le),Re=new al(I,Le,Ne,et),ze=new ll(I,Re,Le,et,Ne),Ye=new cl(I,Me,Fe),Ge=new Fc(Pe),Ve=new ad(N,Ie,je,Me,et,Ge),He=new Fd(N,Pe),Ue=new ud,We=new _d(je),qe=new jc(N,Ie,L,ze,x,s),Ke=new Td(N,ze,Me),nt=new Id(I,Ne,Me,L),Xe=new Nc(I,je,Ne),Ze=new ol(I,je,Ne),Ne.programs=Ve.programs,N.capabilities=Me,N.extensions=je,N.properties=Pe,N.renderLists=Ue,N.shadowMap=Ke,N.state=L,N.info=Ne}rt(),S!==1009&&(M=new dl(S,t.width,t.height,r,i));let at=new Md(N,I);this.xr=at,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){if(at.isPresenting){R(`WebGLRenderer: Can't change size while VR device is presenting.`);return}pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009){z(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),L.viewport(ce.copy(ve).multiplyScalar(he).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),L.scissor(le.copy(ye).multiplyScalar(he).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){L.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=qe.getClearColor(),r=qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),qe.dispose(),Ue.dispose(),We.dispose(),Pe.dispose(),Ie.dispose(),ze.dispose(),et.dispose(),nt.dispose(),Ve.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,ht),at.removeEventListener(`sessionend`,gt),_t.stop()};function ot(e){e.preventDefault(),tt(`WebGLRenderer: Context Lost.`),re=!0}function st(){tt(`WebGLRenderer: Context Restored.`),re=!1;let e=Ne.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;rt(),Ne.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function ct(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),Pe.remove(e)}function dt(e){let t=Pe.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=Dt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Xe;if(c!==null&&(h=Le.get(c),g=Ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ke()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh)if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=Pe.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,n),e.side=0,e.needsUpdate=!0,Ct(e,t,n),e.side=2):Ct(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),k=We.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ft(a,n,e),r.add(a)}else ft(t,n,e),r.add(t)}),k=j.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){Pe.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new wc;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,at.setAnimationLoop(e),e===null?_t.stop():_t.start()},at.addEventListener(`sessionstart`,ht),at.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;P!==null&&P.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=M!==null&&(F===null||n)&&M.begin(N,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,F),k=We.get(e,j.length),k.init(t),k.state.textureUnits=Fe.getTextureUnits(),j.push(k),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),xe.setFromProjectionMatrix(we,Je,t.reversedDepth),Ce=this.localClippingEnabled,Se=Ge.init(this.clippingPlanes,Ce),O=Ue.get(e,A.length),O.init(),A.push(O),at.enabled===!0&&at.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,N.sortObjects)}vt(e,t,0,N.sortObjects),O.finish(),N.sortObjects===!0&&O.sort(ge,_e),Oe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Oe&&qe.addToRenderList(O,e),this.info.render.frame++,Se===!0&&Ge.beginShadows();let i=k.state.shadowsArray;if(Ke.render(i,e,t),Se===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];bt(n,r,e,a)}Oe&&qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(O,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Oe&&qe.render(e),yt(O,e,t)}F!==null&&ae===0&&(Fe.updateMultisampleRenderTarget(F),Fe.updateRenderTargetMipmap(F)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),et.resetDefaultState(),oe=-1,se=null,j.pop(),j.length>0?(k=j[j.length-1],Fe.setTextureUnits(k.state.textureUnits),Se===!0&&Ge.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,P!==null&&P.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)k.pushLightProbeGrid(e);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||xe.intersectsSprite(e)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let t=ze.update(e),i=e.material;i.visible&&O.push(e,t,i,n,Ee.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||xe.intersectsObject(e))){let t=ze.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Ee.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&O.push(e,t,s,n,Ee.z,o)}}else i.visible&&O.push(e,t,i,n,Ee.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Se===!0&&Ge.setGlobalState(N.clippingPlanes,n),r&&L.viewport(ce.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new tn(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(de),fe=N.getClearAlpha(),fe<1&&N.setClearColor(16777215,.5),N.clear(),Oe&&qe.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Se===!0&&Ge.setGlobalState(N.clippingPlanes,r),xt(e,n,r),Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(de,fe),p!==void 0&&(r.viewport=p),N.toneMapping=f}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Ct(e,t,n){t.isScene!==!0&&(t=De);let r=Pe.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Ve.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),Tt(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=k.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=Pe.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=De),Fe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?N.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ht.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Pe.get(r),y=k.state.lights;if(Se===!0&&(Ce===!0||e!==se)){let t=e===se&&r.id===oe;Ge.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=k.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Ct(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(L.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==oe&&(oe=r.id,C=!0),v.needsLights){let e=Et(k.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||se!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(I,`projectionMatrix`,e.projectionMatrix),T.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(I,Te.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&T.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,Fe),y.state.spotShadowMap.length>0&&T.setValue(I,`spotShadowMap`,y.state.spotShadowMap,Fe),y.state.pointShadowMap.length>0&&T.setValue(I,`pointShadowMap`,y.state.pointShadowMap,Fe)),i.isSkinnedMesh){T.setOptional(I,i,`bindMatrix`),T.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(I,`boneTexture`,e.boneTexture,Fe))}i.isBatchedMesh&&(T.setOptional(I,i,`batchingTexture`),T.setValue(I,`batchingTexture`,i._matricesTexture,Fe),T.setOptional(I,i,`batchingIdTexture`),T.setValue(I,`batchingIdTexture`,i._indirectTexture,Fe),T.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(I,`batchingColorTexture`,i._colorsTexture,Fe));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Ye.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=zd()),C){if(T.setValue(I,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Ot(E,w),a&&r.fog===!0&&He.refreshFogUniforms(E,a),He.refreshMaterialUniforms(E,r,he,me,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}vu.upload(I,wt(v),E,Fe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vu.upload(I,wt(v),E,Fe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(I,`center`,i.center),T.setValue(I,`modelViewMatrix`,i.modelViewMatrix),T.setValue(I,`normalMatrix`,i.normalMatrix),T.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,x),nt.bind(n,x)}}return x}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=Pe.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Pe.get(e.texture).__webglTexture=t,Pe.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Pe.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let At=I.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){F=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=Pe.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,L.viewport(ce),L.scissor(le),L.setScissorTest(ue),oe=-1;return}else if(o.__webglFramebuffer===void 0)Fe.setupRenderTarget(e);else if(o.__hasExternalTextures)Fe.rebindTextures(e,Pe.get(e.texture).__webglTexture,Pe.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Pe.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Fe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Pe.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Fe.useMultisampledRTT(e)===!1?Pe.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(ve).multiplyScalar(he).floor(),le.copy(ye).multiplyScalar(he).floor(),ue=be;if(n!==0&&(r=At),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ce),L.scissor(le),L.setScissorTest(ue),i){let r=Pe.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Pe.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Pe.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}oe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Pe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s),!Me.textureFormatReadable(c)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Me.textureTypeReadable(l)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=F===null?null:Pe.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Pe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s),!Me.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Me.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,d),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0);let f=F===null?null:Pe.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,f);let p=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await it(I,p,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,d),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.deleteBuffer(d),I.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Fe.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()};let jt=I.createFramebuffer(),Mt=I.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(Fe.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Fe.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(Fe.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Pe.get(e),r=Pe.get(t),h=Pe.get(n.__renderTarget),g=Pe.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pe.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pe.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,o,s,f,p,o,s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Pe.has(e)){let n=Pe.get(e),r=Pe.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,jt),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,Mt);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,o,s,f,p,o,s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){Pe.get(e).__webglFramebuffer===void 0&&Fe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Fe.setTextureCube(e,0):e.isData3DTexture?Fe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Fe.setTexture2DArray(e,0):Fe.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ie=0,ae=0,F=null,L.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}},Vd=`modulepreload`,Hd=function(e,t){return new URL(e,t).href},Ud={},Wd=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=Hd(t,n),t in Ud)return;Ud[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:Vd,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Gd={SSG1:`mosquito`,ESG:`mosquito`,"ARP-9":`mosquito`,ARP556:`mosquito`},Kd=new Map,qd=new Map;function Jd(e){return Kd.has(Gd[e])}function Yd(e){return Gd[e]}async function Xd(e){let{GLTFLoader:t}=await Wd(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-D0JxNGy3.js`);return{GLTFLoader:e}},[],import.meta.url),{scene:n}=await new t().parseAsync(e,``);return n.updateMatrixWorld(),n}function Zd(e){let t=qd.get(e);return t||(t=fetch(new URL(`models/`+e+`.glb`,document.baseURI)).then(async t=>{if(!t.ok)throw Error(`Model unavailable: `+e);let n=await Xd(await t.arrayBuffer());return e===`mosquito`&&n.traverse(e=>{e instanceof W&&(e.geometry.computeVertexNormals(),e.geometry.userData.sharedReplica=!0)}),n}).then(t=>{Kd.set(e,t)}),qd.set(e,t)),t}function Qd(e,t,n,r){let i=Kd.get(`mosquito`);if(!i||!Jd(e))return;let a=(e,t,a,o,s,c)=>{let l=new W(i.getObjectByName(e).geometry,r.clone());return l.name=`MOSQUITO `+e,l.position.set(0,a,-t),l.scale.set(o,s,c),n.add(l),l.material},o=[],s=e!==`ESG`&&t.printedGrip===`mk1`;s&&o.push(a(`grip`,.239,-.193,.049,.128,.081)),t.magwell===`flare`&&o.push(a(`magwell`,.378,-.157,.075,.033,.088));let c=t.shroud;if(c===`short`||c===`long`){let t=c===`short`?.111:{ESG:.162,SSG1:.172,ARP556:.204,"ARP-9":.147}[e];o.push(a(c,.411+t/2,e===`ESG`?-.084:e===`SSG1`?-.11:-.106,.065,.076,t))}return{guard:c===`short`||c===`long`,grip:s,paint(e){for(let t of o)t.color.set(e).multiplyScalar(.48),t.envMapIntensity=.32,t.map=null,t.roughness=.6,t.metalness=.12}}}function $d(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Fr,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ef(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ef(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ef(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new xr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function tf(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var nf=new Map;function rf(e){if(e.index)return e.clone();let t=e.attributes.position.count,n=Math.sqrt(t/36);if(e.type!==`RoundedBoxGeometry`||!Number.isInteger(n)){let n=e.clone();return n.setIndex(Array.from({length:t},(e,t)=>t)),n}let r=nf.get(n);r||(r=new ma(1,1,1,n,n,n).index,nf.set(n,r));let i=new Fr().setIndex(r.clone());for(let[a,o]of Object.entries(e.attributes)){if(!(o instanceof xr))return e.clone().setIndex(Array.from({length:t},(e,t)=>t));let s=new xr(new Float32Array(6*(n+1)**2*o.itemSize),o.itemSize);for(let e=0;e<t;e++)s.copyAt(r.getX(e),o,e);i.setAttribute(a,s)}return i}function af(e){let t=new Map;for(let n of e.children){if(n instanceof Nn&&af(n),!(n instanceof W)||n instanceof Mi)continue;let e=n.renderOrder+`:`+n.material.uuid+`:`+n.layers.mask+`:`+Number(n.castShadow)+Number(n.receiveShadow);t.has(e)||t.set(e,[]),t.get(e).push(n)}for(let n of t.values()){if(n.length<2)continue;let t=$d(n.map(e=>(e.updateMatrix(),rf(e.geometry).applyMatrix4(e.matrix))));if(!t)continue;let r=new W(t,n[0].material);r.renderOrder=n[0].renderOrder,r.layers.mask=n[0].layers.mask,r.castShadow=n[0].castShadow,r.receiveShadow=n[0].receiveShadow,e.remove(...n),e.add(r)}}var of={i5:{title:`DYE i5`,detail:`Deep chin guard · dial strap`,url:`https://shop.dyepaintball.com/collections/dye-i5-goggle`},i4:{title:`DYE i4`,detail:`Low profile · swept cheek vents`,url:`https://shop.dyepaintball.com/collections/i4/products/winter-deal-dye-i4-goggle-black`},unite:{title:`PUSH Unite`,detail:`Angular frame · adjustable nose bridge`,url:`https://pushpaintball.eu/collections/frontpage/products/unite-base-model`}};function sf(e,t,n,r,i,a){let o=new Nn;o.name=e;let s=e===`i4`,c=e===`unite`,l=s?.146:c?.159:.154,u=s?.184:c?.194:.192,d=s?.127:c?.15:.165,f=new es({color:460810,roughness:.85});function p(e,t){let n=new W(e,t);return o.add(n),n}let m=V;function h(e,t,n){p(new Uo(new Oa(t),t.length*2,n,6),e)}let g=e=>c?-.056+.046*e**3+.024*Math.max(0,1-e*4):(s?-.052:-.068)+e*e*(s?.045:.057)+.036*Math.max(0,1-e*3.25),_=e=>c?.059-.019*Math.max(0,(e-.78)/.22):.059-.012*e*e,v=(e,t,n=0)=>{let r=Math.sin(e),i=Math.abs(r),a=.006*Math.sin(Math.PI*t);return new m((l+n+a)*r,Nt.lerp(g(i),_(i),t),.009+(u+n+a)*Math.cos(e))};function y(e,t,n=64,r=8){let i=[],a=[],o=[];for(let e=0;e<=r;e++)for(let s=0;s<=n;s++){let c=e*(n+1)+s;i.push(...t((2*s/n-1)*1.52,e/r).toArray()),a.push(s/n,e/r),s<n&&e<r&&o.push(c,c+1,c+n+1,c+1,c+n+2,c+n+1)}let s=new Fr;s.setAttribute(`position`,new U(i,3)),s.setAttribute(`uv`,new U(a,2)),s.setIndex(o),s.computeVertexNormals(),p(s,e)}y(n,v);for(let e of[0,1]){let n=Array.from({length:41},(t,n)=>v((n/20-1)*1.52,e));h(i,n,.005),h(t,n.map(t=>t.clone().add(new m(0,e?.008:-.009,-.004))),s?.006:.009),(c||!e)&&h(r,n.map(t=>t.clone().add(new m(0,e?.007:-.009,.005))),.0018)}function b(e,t,n=0){let r=Math.abs(Math.sin(e)),i=v(e,0,-.006),a=-d+(c?.067:s?.06:.085)*r**1.6,o=(1-t)*(c?.021:s?.036:.047);return new m(i.x+(n-o)*Math.sin(e),Nt.lerp(a,i.y,t),i.z+(n-o*.73)*Math.cos(e))}y(f,(e,t)=>b(e,t,-.009)),y(t,(e,t)=>b(e,.74+t*.26)),y(t,(e,t)=>b(e,t*.14)),h(i,Array.from({length:41},(e,t)=>b((t/20-1)*1.52,.025)),.004);for(let e of[-1,1]){let n=s?14:c?10:12;for(let r=0;r<=n;r++){let i=r*1.52/n,a=s?.2:c?-.06:.135,o=t=>e*(i+a*Math.sin(i*2)*t);h(t,Array.from({length:7},(e,t)=>b(o(t/6),.1+.68*t/6)),c?.0055:s?.0035:.0043),!s&&r<4&&h(t,[b(e*i,.75),b(e*(i+.16),.44),b(e*(i+.29),.12)],.0026)}if(c)for(let n of[.32,.53])h(t,Array.from({length:16},(t,r)=>b(e*r*.098,n)),.003);h(t,[b(e*1.5,.02),b(e*1.51,.72),v(e*1.51,.5),v(e*1.5,1)],.009);let o=p(new Vo(1,24,18),i);o.scale.set(.016,s?.055:.069,.072),o.position.set(e*(l-.012),-.015,-.022);for(let t=-2;t<=2;t++)p(new _a(.004,.004,.005,10).rotateZ(Math.PI/2),f).position.set(e*(l+.003),-.012+t*.011,-.032);let u=(t,n,r,i)=>{p(new _a(t,t,.006,i).rotateZ(Math.PI/2),r).position.set(e*(l+n),.015,.022)};u(s?.019:.028,.002,t,c?6:32),u(s?.013:.021,.006,a,c?6:32),u(s?.011:.018,.01,i,c?6:32),c&&u(.008,.014,r,6),h(t,[b(e*.58,.83),b(e*1,.8),new m(e*l,-.016,.024)],.005)}c?(p(new _a(.012,.014,.012,6).rotateX(Math.PI/2),i).position.set(0,-.05,u+.005),p(new _a(.005,.005,.005,6).rotateX(Math.PI/2),a).position.set(0,-.05,u+.012)):h(a,[new m(-.014,.066,u+.012),new m(0,.067,u+.013),new m(.014,.066,u+.012)],.003);let x=p(new _a(.137,.138,s?.039:c?.046:.065,48,1,!0,Math.PI/2,Math.PI),i);if(x.position.set(0,.015,-.017),x.scale.z=1.15,e===`i5`){for(let[e,n,r]of[[.051,-.177,t],[.038,-.185,i],[.03,-.193,a],[.026,-.197,f]])p(new _a(e,e,.011,32).rotateX(Math.PI/2),r).position.set(0,.015,n);for(let e=0;e<16;e++){let t=e*Math.PI/8;p(new ma(.005,.009,.006),i).position.set(.031*Math.cos(t),.015+.031*Math.sin(t),-.198)}}else for(let e of[-1,1]){let t=p(new ma(.012,.05,.008),a);t.position.set(e*.064,.015,-.158),t.rotation.y=-e*.48}return af(o),o}var K=(e,t,n,r)=>({id:e,name:t,url:n,note:r}),cf=(e,t,n,r)=>({id:e,name:t,url:n,setup:r}),lf=(e,t,...n)=>({key:e,label:t,options:n}),uf=`https://pts-steelshop.com/collections/pts-ep-series-magazines-epm1-epm-shock-plates`,df=K(`tracer`,`ACETECH Brighter C`,`https://www.acetk.com/en/products/brighter-c-1`),ff=lf(`muzzle`,`Tracer unit · required`,df,K(`bifrost`,`ACETECH Bifrost`,`https://www.acetk.com/en/blog/posts/bifros-tracer-unit-overview`),K(`red`,`ACETECH Brighter R`,`https://www.acetk.com/products/brighter-r-tracer-unit-1`),K(`bt`,`ACETECH Bifrost BT`,`https://www.acetk.com/products/bifrost-bt-1-1`)),pf=K(`short`,`PTS EPM1-S · 170 BBs`,uf,`Check seating and feeding with this receiver.`),mf=K(`epm`,`PTS EPM · 150 BBs`,`https://pts-steelshop.com/products/pts-epm-aeg`),hf=K(`standard`,`PTS EPM1 · 250 BBs`,uf,`Check seating and feeding with this receiver.`),gf=lf(`optic`,`Sight`,K(`open`,`Factory sights`),K(`reddot`,`Vector Optics Maverick 1×22 GenII`,`https://www.redwolfairsoft.com/vector-optics-maverick-1x22-genii-red-dot-sight-black.html`,`Check rail clearance and mount height.`),K(`rmr`,`Vector Optics Frenzy FA`,`https://www.redwolfairsoft.com/vector-optics-frenzy-fa-1x17x20-red-dot-sight-mrt-aspheric-lens-edc.html`,`Confirm the footprint and a matching rail mount.`)),_f=lf(`under`,`Accessory rail`,K(`clean`,`No accessory`),K(`light`,`SOTAC X300`,`https://www.redwolfairsoft.com/sotac-x300-flashlight-weapon-light-black.html`,`Check mount and trigger guard clearance.`)),vf=`https://jagprecision.com/products/jag-arms-scattergun-ts-gas-shotgun-airsoft-gun-without-side-saddle`,yf=`https://laairsoft.com/products/tokyo-marui-5-1-black`,bf=`https://www.redwolfairsoft.com/g-g-ssg-1-aeg-rifle-black.html`,xf=`#232629`,Sf=`https://www.redwolfairsoft.com/g-g-arp556-2-0-airsoft-aeg-rifle-black.html`,Cf=`https://www.redwolfairsoft.com/action-army-aap-01-c-gbb-airsoft-pistol.html`,wf=`https://jagprecision.com/products/jag-arms-gas-scattergun-super-cqb-in-black`,Tf={SSG1:{title:`G&G SSG-1`,variants:[cf(`black`,`G&G SSG-1 · Black`,bf,{shell:xf,accent:xf,trigger:`blade`,mag:`standard`,muzzle:`tracer`}),cf(`red`,`SSG-1 + G&G Red Outer Barrel Set`,`https://akiba-airsoft97.com/products/detail/7444`,{shell:xf,accent:`#bf2126`,trigger:`blade`,mag:`short`,muzzle:`bifrost`})],slots:[lf(`barrel`,`SSG-1 muzzle adapter`,K(`adapter`,`G&G SSG-1 14 mm CCW Adapter`,`https://www.redwolfairsoft.com/g-g-ssg-1-14mm-ccw-muzzle-adaptor.html`)),ff,lf(`trigger`,`SSG-1 trigger`,K(`blade`,`G&G SSG-1 long trigger`,bf),K(`flat`,`Airtech Studios STC`,`https://www.airtechstudios.com/products/speed-trigger-converter-stc-g-g-ssg1-long-trigger-ver`,`Long-trigger version only.`)),lf(`mag`,`M4 AEG magazine`,K(`standard`,`G&G SSG-1 · 105 BBs`,`https://www.redwolfairsoft.com/g-g-105rds-mid-cap-magazine-for-g-g-ssg-1-aeg-rfile.html`),mf,pf),gf],note:`Base replica is the long-trigger SSG-1. The tracers use the listed adapter. Verify your barrel version.`},"Hi-Capa":{title:`Tokyo Marui Hi-Capa 5.1`,variants:[cf(`venom`,`Hi-Capa 5.1 + LA Capa VENOM`,yf,{shell:`#bb1630`,accent:`#e92742`,grip:`#bac1cc`,slideStyle:`venom`,barrel:`tornado`,mag:`extended`,muzzle:`tracer`}),cf(`tm`,`Tokyo Marui 5.1 · Black`,yf,{shell:xf,accent:`#505458`,grip:xf,slideStyle:`tm`,barrel:`aip`,mag:`standard`,muzzle:`tracer`})],slots:[lf(`slideStyle`,`5.1 slide`,K(`tm`,`Tokyo Marui 5.1 factory slide`,yf),K(`venom`,`LA Capa Customs 5.1 VENOM`,`https://laairsoft.com/products/la-capa-customs-venom-aluminum-slide`,`Check the slide maker’s fit and supporting parts requirements.`),K(`type800`,`Dr. Black 5.1 Type 800`,`https://laairsoft.com/products/dr-black-5-1-slides-type-800-for-hi-capa`,`Check slide fit and supporting hardware.`)),lf(`barrel`,`Threaded outer barrel`,K(`tornado`,`LA Capa Customs 5.1 Tornado`,`https://laairsoft.com/products/la-capa-customs-5-1-tornado-outer-barrel`),K(`aip`,`AIP Steel 5.1`,`https://laairsoft.com/products/aip-steel-outer-barrel-for-5-1`)),ff,lf(`mag`,`Hi-Capa gas magazine`,K(`standard`,`Tokyo Marui 5.1 factory magazine`,yf),K(`silver`,`Tokyo Marui Stainless · 31 BBs`,`https://www.redwolfairsoft.com/magazines-tokyo-marui-gbb-tokyo-marui-31rd-magazine-for-hi-capa-5-1-stainless.html`),K(`extended`,`Tokyo Marui long · 50 BBs`,`https://www.redwolfairsoft.com/magazines-tokyo-marui-gbb-tokyo-marui-50rds-long-magazine-for-hi-capa-5-1-4-3-series.html`)),_f],note:`The factory barrel is excluded. Check the threaded barrel revision, tracer converter and slide clearance. The accessory light needs the rail.`},ESG:{title:`Monk Customs GENX`,variants:[cf(`red`,`GENX Full Build · Black/Red`,`https://monkcustoms.com/products/genx-title-2`,{shell:xf,accent:`#d32b32`,bottle:`26`,mag:`standard`}),cf(`green`,`GENX Full Build · Green`,`https://monkcustoms.com/products/genx-green`,{shell:`#256844`,accent:`#55ac58`,bottle:`13`,mag:`short`}),cf(`gold`,`GENX Full Build · Gold`,`https://monkcustoms.com/products/genx-gold`,{shell:`#bb8636`,accent:`#edc85d`,bottle:`26`,mag:`short`})],slots:[lf(`muzzle`,`GENX integrated sleeve · required`,df),lf(`bottle`,`ESG air bottle`,K(`26`,`HK Army Aluminum 26ci Stubby`,`https://www.hkarmy.com/collections/aluminum-compressed-air-tank/products/26ci-3000psi-aluminum-compressed-air-tank-stubby-black`),K(`13`,`HK Army Aluminum 13ci`,`https://evike.com/products/46554/HK-Army-Aluminum-Compressed-Air-Tank-Size-13ci-3000-PSI/`)),lf(`mag`,`M4 AEG magazine`,hf,mf,pf)],note:`GENX full build with ESG grip and Monk tracer sleeve. Monk specifies Brighter C only. Bottle fit and regulator compatibility need confirmation from Monk.`},"Rush-6":{title:`JAG Arms Scattergun`,variants:[cf(`tss`,`Scattergun TSS · Side saddle`,vf,{mag:`standard`,shell:xf,accent:`#ae3126`,optic:`open`}),cf(`ts`,`Scattergun TS · No saddle`,vf,{mag:`standard`,shell:`#303336`,accent:`#a52721`,optic:`reddot`})],slots:[lf(`muzzle`,`Shotgun tracer · required`,K(`tracer`,`ACETECH Quark C`,`https://www.acetk.com/en/products/quark-c-1`)),lf(`mag`,`M870 feed system`,K(`standard`,`JAG Arms factory shells`,vf),K(`extended`,`TAPP M870 M4 adapter + PTS EPM1`,`https://tappairsoft.com/products/m870-ca-870-aeg-m4-adapter`,`JAG TS/TSS fit is unconfirmed. Ask TAPP before buying.`)),gf],note:`ACETECH lists both the TS and TSS for Quark C. Both presets use factory shells.`},"ARP-9":{title:`G&G ARP9`,variants:[cf(`black`,`G&G ARP9 · Black`,`https://www.redwolfairsoft.com/aeg-aep-g-g-g-g-arp9-aeg.html`,{shell:xf,accent:`#40474b`,extension:`none`,mag:`standard`,muzzle:`tracer`}),cf(`gold`,`G&G ARP9 · Gold`,`https://www.redwolfairsoft.com/g-g-arp9-aeg-gold.html`,{shell:xf,accent:`#d2a13d`,extension:`beu`,mag:`drum`,muzzle:`bifrost`})],slots:[ff,lf(`extension`,`PDW battery housing`,K(`none`,`G&G ARP9 factory housing`),K(`beu`,`Airtech Studios BEU`,`https://www.airtechstudios.com/ja/products/g-g-arp9-arp556-beu-battery-extension-unit`)),lf(`mag`,`ARP9 magazine`,K(`standard`,`G&G ARP9 · 300 BBs`,`https://www.redwolfairsoft.com/magazines-g-g-aeg-hicap-g-g-300rds-arp9-magazine.html`),K(`short`,`G&G ARP9 · 60 BBs`,`https://www.redwolfairsoft.com/magazines-g-g-aeg-std-g-g-60rds-arp9-magazine.html`),K(`blue`,`G&G Macaron Blue · 68 BBs`,`https://www.redwolfairsoft.com/g-g-arp9-magazine-68-rounds-aeg-magazine-macaron-blue.html`),K(`drum`,`G&G ARP9 drum · 1,500 BBs`,`https://www.redwolfairsoft.com/magazines-g-g-aeg-hicap-g-g-1500rds-arp9-magazine.html`)),gf],note:`Original ARP9 with PDW stock. Check the recessed muzzle and handguard clearance for your tracer. A separate extension may be needed.`},"AAP-01":{title:`Action Army AAP-01`,variants:[cf(`black`,`AAP-01 Assassin · Black`,`https://www.redwolfairsoft.com/action-army-aap-01-assassin-gbb-pistol-black.html`,{shell:xf,accent:xf,grip:xf,mag:`standard`,stock:`stubby`,muzzle:`tracer`}),cf(`tan`,`AAP-01 Assassin · Tan`,`https://bbguns4less.co.uk/products/action-army-aap-01-assassin-gbb-airsoft-pistol-in-desert-tan.html`,{shell:`#b5986a`,grip:`#a08b67`,accent:xf,mag:`extended`,stock:`skeleton`,muzzle:`bifrost`})],slots:[ff,lf(`stock`,`AAP-01 rear assembly`,K(`stubby`,`Action Army factory pistol`),K(`skeleton`,`Action Army AAP-01 Folding Stock`,`https://www.redwolfairsoft.com/action-army-aap-01-folding-stock.html`)),lf(`trigger`,`AAP-01 trigger`,K(`curved`,`Action Army factory trigger`),K(`adjustable`,`Action Army Adjustable · Red`,`https://www.redwolfairsoft.com/action-army-adjustable-trigger-for-aap-01-gbb-airsoft-red.html`)),lf(`mag`,`AAP-01 gas magazine`,K(`standard`,`Action Army factory magazine`),K(`extended`,`Action Army lightweight · 50 BBs`,`https://www.redwolfairsoft.com/action-army-lightweight-50rds-gas-magazine-for-aap-01-tokyo-marui-g18c-gbb.html`),K(`drum`,`Action Army Fast Reload · 350 BBs`,`https://www.redwolfairsoft.com/action-army-aap-01-gbb-airsoft-fast-reload-drum-mag.html`)),_f],note:`Full-size AAP-01 Assassin. The light needs the Action Army AAP-01 lower rail. Check what is included with your version.`}};Tf.ARP556={title:`G&G ARP556 2.0`,variants:[cf(`black`,`ARP556 2.0 · Black`,Sf,{shell:xf,accent:`#42454a`,mag:`factory`,under:`angled`}),cf(`short`,`ARP556 2.0 + PTS EPM1-S`,Sf,{shell:xf,accent:`#68717a`,mag:`short`,under:`clean`,optic:`reddot`,muzzle:`bifrost`})],slots:[ff,lf(`mag`,`M4 AEG magazine`,K(`factory`,`G&G ARP556 2.0 · 450 BBs`,Sf),hf,pf,mf),lf(`under`,`M-LOK hand stop`,K(`angled`,`G&G ARP556 2.0 hand stop`,Sf),K(`clean`,`No hand stop`)),gf],note:`ARP556 2.0 with PDW stock. Verify tracer clearance at the end of the M-LOK rail.`},Tf[`AAP-01C`]={title:`Action Army AAP-01C`,variants:[cf(`black`,`AAP-01C · Black`,Cf,{shell:xf,accent:`#48494a`,grip:xf,mag:`standard`}),cf(`extended`,`AAP-01C + Action Army 50 BB`,Cf,{shell:xf,accent:`#9e252b`,grip:xf,mag:`extended`,muzzle:`red`})],slots:[lf(`barrel`,`Compact muzzle adapter`,K(`compact`,`Action Army AAP-01C Silencer Adapter`,`https://www.redwolfairsoft.com/action-army-aap-01c-gbb-airsoft-silencer-adapter.html`)),ff,lf(`mag`,`AAP-01C gas magazine`,K(`standard`,`Action Army AAP-01C factory magazine`,Cf),K(`extended`,`Action Army lightweight · 50 BBs`,`https://www.redwolfairsoft.com/action-army-lightweight-50rds-gas-magazine-for-aap-01-tokyo-marui-g18c-gbb.html`,`Confirm 01C magazine seating.`))],note:`Compact model with the dedicated Action Army adapter. Check the thread and front sight clearance.`},Tf.SCQB={title:`JAG Arms Super CQB`,variants:[cf(`black`,`Super CQB · Black`,wf,{shell:xf,accent:`#414446`,grip:`#19191b`}),cf(`sight`,`Super CQB + Vector Optics Frenzy`,wf,{shell:xf,accent:`#66676a`,grip:`#242527`,optic:`rmr`})],slots:[lf(`muzzle`,`Shotgun tracer · required`,K(`tracer`,`ACETECH Quark C`,`https://www.acetk.com/products/quark-c-1`)),lf(`mag`,`Shell feed`,K(`standard`,`JAG Arms factory shells`,wf)),gf],note:`Stockless Super CQB. Check your exact receiver rail and sight mount before purchase.`};var Ef=`https://www.tokyo-marui.co.jp/products/electric/nextgeneration/487`,Df=`https://www.tokyo-marui.co.jp/pdf/p_pdfmanual_250310081421.pdf#page=2`,Of=`https://www.tokyo-marui.co.jp/products/electric/shotgun/411`;Tf.MP5={title:`Tokyo Marui MP5 A5`,variants:[cf(`standard`,`MP5 A5 · Diopter`,Ef,{}),cf(`compact`,`MP5 A5 · Retracted + Maverick`,Ef,{stock:`stubby`,optic:`reddot`,muzzle:`bifrost`})],slots:[lf(`stock`,`Sliding stock`,K(`skeleton`,`A5 extended`,Ef),K(`stubby`,`A5 retracted`,Ef)),gf,ff,lf(`mag`,`Curved magazine`,K(`standard`,`Tokyo Marui MP5 NGRS`,Ef))],note:`MP5 A5 NGRS. Optics shown on a claw mount.`},Tf.G17={title:`Tokyo Marui Glock 17 Gen4`,variants:[cf(`standard`,`G17 Gen4 · Black`,Df,{}),cf(`light`,`G17 Gen4 · X300 + Bifrost`,Df,{under:`light`,muzzle:`bifrost`})],slots:[_f,ff,lf(`mag`,`Magazine`,K(`standard`,`Tokyo Marui G17 Gen4`,Df),K(`extended`,`Tokyo Marui G series long magazine`))],note:`Gen4 gas blowback. The preview assumes a tracer adapter.`},Tf.AA12={title:`Tokyo Marui AA-12`,variants:[cf(`standard`,`AA-12 · Box magazine`,Of,{}),cf(`drum`,`AA-12 · Drum magazine`,Of,{mag:`drum`})],slots:[lf(`mag`,`Electric shotgun feed`,K(`standard`,`Tokyo Marui AA-12 box magazine`,Of),K(`drum`,`Tokyo Marui AA-12 drum magazine`,Of)),lf(`muzzle`,`Shotgun tracer · required`,K(`tracer`,`ACETECH Quark C`,`https://www.acetk.com/products/quark-c-1`))],note:`Three BBs per trigger pull. Tracer fit is simulated. Both magazines use the same match capacity.`};var kf=`Photo-based game model. Dimensions and physical compatibility are unverified.`,Af=`https://cults3d.com/en/3d-model/game/`,jf=`https://tappairsoft.com/products/ken-s-props-5-1-hi-capa-speed-carbon-fiber-slide`,Mf=`https://cults3d.com/en/3d-model/game/aap-01-skeletonized-upper-1-piece`,Nf=`https://www.ctmtac.com/en/product/170`;Tf[`Hi-Capa`].slots.find(e=>e.key===`slideStyle`).options.push(K(`speed`,`Ken’s Props 5.1 · Speed`,jf,kf),K(`split`,`5.1 Skeletonized Split · concept`,`https://cults3d.com/en/3d-model/game/5-1-hi-capa-split-skeletonized-slide`,kf)),Tf[`Hi-Capa`].variants.push(cf(`speed`,`Hi-Capa · Ken’s Speed / M4`,jf,{shell:`#202127`,accent:`#f11b3b`,grip:`#252635`,slideStyle:`speed`,mag:`hpa`,barrel:`tornado`,muzzle:`bifrost`}),cf(`split`,`Hi-Capa · Split / angled M4`,`https://cults3d.com/en/3d-model/game/5-1-hi-capa-split-skeletonized-slide`,{shell:`#b10e29`,accent:`#c52a39`,grip:`#a6adb5`,slideStyle:`split`,mag:`angled`,barrel:`tornado`,muzzle:`tracer`}));for(let e of[`AAP-01`,`AAP-01C`]){let t=Tf[e];t.slots.unshift(lf(`upper`,`Upper receiver`,K(`stock`,t.title+` factory`),K(`skeleton`,`One-piece skeleton print · concept`,Mf,kf),K(`fuku`,`CTM TAC FUKU-2 Skeleton`,Nf,kf))),t.variants.push(cf(`violet`,e+` · Skeleton / M4`,Mf,{shell:`#a521ab`,accent:`#07bcae`,grip:`#171920`,upper:`skeleton`,mag:`hpa`,stock:`stubby`,muzzle:`tracer`}),cf(`ice`,e+` · FUKU-2 / angled M4`,Nf,{shell:`#bbc4d2`,accent:`#168bbb`,grip:`#111420`,upper:`fuku`,mag:`angled`,stock:`stubby`,muzzle:`bifrost`}))}for(let e of[`Hi-Capa`,`AAP-01`,`AAP-01C`,`G17`]){let t=Tf[e].slots.find(e=>e.key===`mag`);t.label=`Magazine / HPA adapter`;let n=e===`Hi-Capa`;t.options.push(K(`hpa`,`Printed HPA / M4 · straight`,Af+(n?`hi-capa-hpa-m4-adapter-airsoft`:`airsoft-hpa-m4-adapter-aap-01`),kf),K(`angled`,`Skeleton HPA / M4 · angled concept`,`https://primaryairsoft.us/products/hi-capa-hpa-m4-angled-aluminum-adapter`,kf))}var Pf=`https://www.printables.com/model/1403014-mosquito-mk1-airsoft-kit`,Ff=(e,t)=>K(e,`MOSQUITO MK1 · `+t,Pf,`HYBRID ARMORY print adapted for the game. Physical fit on this replica is unverified.`);for(let e of[`SSG1`,`ESG`,`ARP556`,`ARP-9`]){let t=Tf[e];t.slots.push(lf(`shroud`,`Printed handguard`,K(`none`,`Original front end`),Ff(`short`,`Short`),Ff(`long`,`Long`)),lf(`magwell`,`Printed magwell`,K(`none`,`Original magwell`),Ff(`flare`,`Magwell`))),e!==`ESG`&&t.slots.push(lf(`printedGrip`,`Printed grip`,K(`none`,`Original grip`),Ff(`mk1`,`Grip`))),t.variants.push(cf(`printed`,t.title+` · MOSQUITO print mix`,Pf,{...t.variants[0].setup,accent:e===`ESG`?`#fa3039`:e===`ARP-9`?`#e452cf`:`#08c4cf`,shroud:e===`ARP556`?`long`:`short`,magwell:`flare`,...e===`ESG`?{}:{printedGrip:`mk1`}}))}function If(e,t){let n=Tf[e];if(!n)return t;t.edition=(n.variants.find(e=>e.id===t.edition)??n.variants[0]).id;for(let{key:e,options:r}of n.slots)r.some(n=>n.id===t[e])||Object.assign(t,{[e]:r[0].id});for(let[r,i]of Object.entries({stock:e===`ESG`?`tank`:e===`SSG1`?`drop`:[`Hi-Capa`,`AAP-01C`,`SCQB`,`G17`].includes(e)?`stubby`:`skeleton`,under:`clean`,optic:`open`,trigger:[`Rush-6`,`SCQB`,`AAP-01C`,`MP5`,`G17`,`AA12`].includes(e)?`curved`:`flat`}))n.slots.some(e=>e.key===r)||Object.assign(t,{[r]:i});return t}var Lf=[{id:`finish:matte`,label:`Matte Polymer`,category:`finish`,value:`matte`,tier:1,cost:0},{id:`finish:satin`,label:`Satin Alloy`,category:`finish`,value:`satin`,tier:1,cost:0},{id:`finish:gloss`,label:`Team Gloss Coat`,category:`finish`,value:`gloss`,tier:2,cost:40},{id:`finish:anodized`,label:`Pro Anodized Finish`,category:`finish`,value:`anodized`,tier:4,cost:60},{id:`jerseyStyle:denim`,label:`Dark Denim Sleeves`,category:`jerseyStyle`,value:`denim`,tier:1,cost:0},{id:`jerseyStyle:mesh`,label:`Pro Mesh Jersey`,category:`jerseyStyle`,value:`mesh`,tier:1,cost:0},{id:`jerseyStyle:stealth`,label:`Stealth Carbon Weave`,category:`jerseyStyle`,value:`stealth`,tier:2,cost:40},{id:`jerseyStyle:pro`,label:`Tournament Stripe Jersey`,category:`jerseyStyle`,value:`pro`,tier:3,cost:50},{id:`jerseyStyle:tiger`,label:`Urban Tiger Pattern`,category:`jerseyStyle`,value:`tiger`,tier:6,cost:75},{id:`jerseyStyle:digicam`,label:`SpeedQB Digicam`,category:`jerseyStyle`,value:`digicam`,tier:10,cost:90},{id:`jerseyStyle:fade`,label:`Chroma Fade Team Jersey`,category:`jerseyStyle`,value:`fade`,tier:16,cost:110},{id:`headband:black`,label:`Tactical Black Wrap`,category:`headband`,value:`black`,tier:1,cost:0},{id:`headband:checkered`,label:`Pro Checkered Headband`,category:`headband`,value:`checkered`,tier:2,cost:35},{id:`headband:stripe`,label:`Racing Stripe Wrap`,category:`headband`,value:`stripe`,tier:3,cost:45},{id:`headband:mint`,label:`Teal Surge Band`,category:`headband`,value:`mint`,tier:5,cost:55},{id:`headband:crimson`,label:`SYG Crimson Band`,category:`headband`,value:`crimson`,tier:8,cost:65},{id:`headband:carbon`,label:`Carbon Spec Headband`,category:`headband`,value:`carbon`,tier:14,cost:95},{id:`headband:camo`,label:`Night Ops Camo Band`,category:`headband`,value:`camo`,tier:24,cost:120},{id:`lensTint:clear`,label:`Clear Smoke Thermal`,category:`lensTint`,value:`clear`,tier:1,cost:0},{id:`lensTint:ice`,label:`Ice Blue Mirror`,category:`lensTint`,value:`ice`,tier:2,cost:40},{id:`lensTint:amber`,label:`Amber Contrast Gold`,category:`lensTint`,value:`amber`,tier:4,cost:55},{id:`lensTint:rose`,label:`Rose Flash Prism`,category:`lensTint`,value:7,tier:7,cost:70},{id:`lensTint:jade`,label:`Jade Chrome Mirror`,category:`lensTint`,value:`jade`,tier:12,cost:85},{id:`lensTint:gold`,label:`24K Pro Mirror Lens`,category:`lensTint`,value:`gold`,tier:20,cost:115}];Lf.find(e=>e.id===`lensTint:rose`).value=`rose`;var Rf={1:`Starter Kit + Dark Denim`,2:`Gloss Finish + Checkered Band`,3:`Tournament Stripe Jersey`,4:`Anodized Finish + Amber Lens`,5:`Teal Surge Headband`,6:`Urban Tiger Jersey Pattern`,7:`Rose Flash Prism Lens`,8:`SYG Crimson Headband`,10:`SpeedQB Digicam Pattern`,12:`Jade Chrome Lens`,14:`Carbon Spec Headband`,16:`Chroma Fade Jersey`,20:`24K Pro Mirror Lens`,24:`Night Ops Camo Band`,30:`Circuit Veteran Title`,40:`Pro Team Emblem Trim`,50:`Half-Century SpeedQB Icon`,65:`Master Series Prestige`,80:`Legend Division Crest`,98:`Max Tier 98 — Speedsoft Immortal`},zf={SSG1:{shell:`#2d3945`,accent:`#42e6bc`,grip:`#101317`,finish:`satin`,muzzle:`tracer`,optic:`open`,stock:`drop`,mag:`standard`,under:`clean`,trigger:`blade`},"Hi-Capa":{shell:`#bb1630`,accent:`#e92742`,grip:`#bac1cc`,finish:`satin`,muzzle:`tracer`,optic:`open`,stock:`stubby`,mag:`standard`,under:`clean`,trigger:`flat`},ESG:{shell:`#282a30`,accent:`#ea3037`,grip:`#101317`,finish:`satin`,muzzle:`tracer`,optic:`open`,stock:`tank`,mag:`standard`,under:`clean`,trigger:`blade`},"Rush-6":{shell:`#24272b`,accent:`#b73625`,grip:`#101317`,finish:`satin`,muzzle:`tracer`,optic:`ghost`,stock:`skeleton`,mag:`standard`,under:`clean`,trigger:`curved`},"ARP-9":{shell:`#1f242c`,accent:`#38bdf8`,grip:`#101317`,finish:`anodized`,muzzle:`tracer`,optic:`reddot`,stock:`skeleton`,mag:`extended`,under:`angled`,trigger:`blade`},"AAP-01":{shell:`#23272e`,accent:`#94e244`,grip:`#11151b`,finish:`matte`,muzzle:`tracer`,optic:`rmr`,stock:`stubby`,mag:`extended`,under:`clean`,trigger:`flat`}};zf.ARP556={...zf[`ARP-9`],mag:`standard`,under:`clean`,optic:`open`},zf[`AAP-01C`]={...zf[`AAP-01`],mag:`standard`,optic:`open`},zf.SCQB={...zf[`Rush-6`],stock:`stubby`,optic:`open`},zf.MP5={...zf.ARP556,trigger:`curved`,shell:`#252930`,grip:`#16171a`,accent:`#515962`},zf.G17={...zf[`AAP-01C`],trigger:`curved`,shell:`#23262a`,grip:`#17191b`,accent:`#535964`},zf.AA12={...zf.SCQB,stock:`skeleton`,shell:`#28292a`,grip:`#131416`,accent:`#444950`};var Bf={jersey:`#13181f`,glove:`#131720`,pad:`#2d3642`,trim:`#36cfe6`,tracer:`#67ff78`,maskModel:`i5`,maskColor:`#171f28`,headband:`black`,jerseyStyle:`denim`,lensTint:`clear`,jerseyName:`VALIANT`,jerseyNumber:`07`,teamName:`APEX SPEED`,teamLogo:`preset:bolt`},Vf={forward:`KeyW`,back:`KeyS`,left:`KeyA`,right:`KeyD`,sprint:`ShiftLeft`,crouch:`KeyC`,prone:`KeyZ`,leanL:`KeyQ`,leanR:`KeyE`,aim:`KeyF`,jump:`Space`,reload:`KeyR`,switchHand:`KeyH`},Hf={optics:`action`,graphics:`auto`,sens:1,volume:1,toggleAim:!1,holdSprint:!0,vmX:0,vmY:0,vmZ:0,keys:{...Vf}},Uf=e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e),Wf=(e,t,n)=>typeof e==`string`&&t.includes(e)?e:n,Gf=[`matte`,`satin`,`gloss`,`anodized`],Kf=[`denim`,`mesh`,`stealth`,`pro`,`tiger`,`digicam`,`fade`],qf=[`black`,`checkered`,`stripe`,`carbon`,`mint`,`crimson`,`camo`],Jf=[`clear`,`ice`,`amber`,`rose`,`jade`,`gold`];function Yf(e,t){let n=Tf[e]?.variants,r=n?.find(e=>e.id===t)??n?.[0];return If(e,{...zf[e]??zf.SSG1,...r?.setup,edition:r?.id})}function Xf(e){let t=Yf(e);try{let n=JSON.parse(localStorage.getItem(`speedsoft.custom.`+e)||`null`);if(n){t=Yf(e,n.edition);for(let r of Tf[e]?.slots??[])r.options.some(e=>e.id===n[r.key])&&Object.assign(t,{[r.key]:n[r.key]});return Uf(n.shell)&&(t.shell=n.shell),Uf(n.accent)&&(t.accent=n.accent),Uf(n.grip)&&(t.grip=n.grip),t.finish=Wf(n.finish,Gf,t.finish),t}}catch{}return t}function Zf(e,t){try{localStorage.setItem(`speedsoft.custom.`+e,JSON.stringify(t))}catch{}}function Qf(){let e={...Bf};try{let t=JSON.parse(localStorage.getItem(`speedsoft.kit.v2`)||localStorage.getItem(`speedsoft.kit.v1`)||`{}`);Uf(t.jersey)&&(e.jersey=t.jersey),Uf(t.glove)&&(e.glove=t.glove),Uf(t.pad)&&(e.pad=t.pad),Uf(t.trim)&&(e.trim=t.trim),Uf(t.tracer)&&(e.tracer=t.tracer),e.maskModel=Wf(t.maskModel,[`i5`,`i4`,`unite`],e.maskModel),Uf(t.maskColor)&&(e.maskColor=t.maskColor),e.headband=Wf(t.headband,qf,e.headband),e.jerseyStyle=Wf(t.jerseyStyle,Kf,e.jerseyStyle),e.lensTint=Wf(t.lensTint,Jf,e.lensTint),typeof t.jerseyName==`string`&&t.jerseyName.trim()&&(e.jerseyName=t.jerseyName.trim().slice(0,12).toUpperCase()),typeof t.jerseyNumber==`string`&&t.jerseyNumber.trim()&&(e.jerseyNumber=t.jerseyNumber.trim().slice(0,2).toUpperCase()),typeof t.teamName==`string`&&t.teamName.trim()&&(e.teamName=t.teamName.trim().slice(0,18).toUpperCase()),typeof t.teamLogo==`string`&&(t.teamLogo.startsWith(`preset:`)||t.teamLogo.startsWith(`data:image/`))&&(e.teamLogo=t.teamLogo)}catch{}return e}function $f(e){try{localStorage.setItem(`speedsoft.kit.v2`,JSON.stringify(e))}catch{}}function ep(){let e={...Hf,keys:{...Vf}};try{let t=JSON.parse(localStorage.getItem(`speedsoft.gameplay.v1`)||`{}`);if((t.optics===`action`||t.optics===`clean`)&&(e.optics=t.optics),[`native`,`auto`,`fast`,`sharp`].includes(t.graphics)&&(e.graphics=t.graphics),t.graphics===`native`&&!t.resolutionChosen&&window.devicePixelRatio>1&&(e.graphics=`auto`),typeof t.sens==`number`&&t.sens>=.4&&t.sens<=2.2&&(e.sens=t.sens),typeof t.volume==`number`&&t.volume>=0&&t.volume<=1&&(e.volume=t.volume),typeof t.toggleAim==`boolean`&&(e.toggleAim=t.toggleAim),typeof t.holdSprint==`boolean`&&(e.holdSprint=t.holdSprint),typeof t.vmX==`number`&&Math.abs(t.vmX)<=.07&&(e.vmX=t.vmX),typeof t.vmY==`number`&&Math.abs(t.vmY)<=.07&&(e.vmY=t.vmY),typeof t.vmZ==`number`&&Math.abs(t.vmZ)<=.07&&(e.vmZ=t.vmZ),t.keys&&typeof t.keys==`object`)for(let n of Object.keys(Vf))typeof t.keys[n]==`string`&&t.keys[n]&&(e.keys[n]=t.keys[n])}catch{}return e}function tp(e){try{localStorage.setItem(`speedsoft.gameplay.v1`,JSON.stringify({...e,resolutionChosen:!0}))}catch{}}var np={clear:[1,1,1],ice:[.93,.98,1.05],amber:[1.05,.99,.9],rose:[1.04,.94,.99],jade:[.92,1.04,.96],gold:[1.06,1.01,.88]},rp={clear:1456205,ice:2270975,amber:16757560,rose:16734877,jade:3076260,gold:16765255};function ip(e){return e===`hpa`||e===`angled`}var ap={"Hi-Capa":[.313,.242,.13],"AAP-01":[.313,.242,.04],"AAP-01C":[.313,.242,.08],G17:[.313,.232,.1],SSG1:[.39,.225,.09],ESG:[.39,.225,.03],ARP556:[.39,.225,.16],"ARP-9":[.384,.212,.12],MP5:[.402,.227,.18],AA12:[.392,.239,-.08],"Rush-6":[.36,.148,-.22],SCQB:[.36,.148,-.3]};function op(e,t,n,r,i,a,o){let s=a&&ip(t.mag),c=s&&t.mag===`angled`,[l,u,d]=ap[e],f=t.mag===`drum`,p=e===`Rush-6`||e===`SCQB`,m=c?.377:s?.31:p&&!o?.38:l,h=o?.136:s?.335:p?.23:f?.26:a?u:t.mag===`short`?.194:u,g=c?.77:a&&!s?-.31:e===`MP5`?.26:.055,_=Nt.smoothstep,v=new V,y=new Pt,b=new V,x=new V(0,-h,-m),S={reach:0,curl:0,pump:0,wrist:new V,rotation:new Pt},C=o?.104:f?.172:a&&!s?.127:.154,w=new V(f?-.076:o?-.03:-.041,o?-.03:-.045,o?.046:.06),T=new Pt().setFromAxisAngle(new V(1,0,0),o?-.85:g),E,D=!0;function O(e,t,n,r,i){e.rotation.set(r,i*d*n,i*-.23*n),b.set(-i*.121*n,-h-t*Math.cos(g),-m-t*Math.sin(g)+n*.024),e.position.copy(x).applyQuaternion(e.quaternion).negate().add(b)}return(e,t,c,l=1)=>{if(e>=1||e<=0){D&&=(n.position.set(0,0,0),n.rotation.set(0,0,0),n.visible=!o,E?.parent&&i.remove(E),!1);return}D=!0;let u=_(e,.012,.14)-_(e,.755,.92),f=_(e,.18,.355),m=_(e,.515,.703),h=Math.sin(Math.PI*_(e,.687,.749));v.set(0,-1,0),c&&(c.position.y+=u*(s?.165:a?.123:.126)+h*.006,c.position.z-=u*(a?.108:.083),c.rotation.z+=(d-(a?.85:.64)-c.rotation.z)*u,c.rotation.y+=(.32-c.rotation.y)*u,c.position.x+=(.235-c.position.x)*u,c.rotation.x+=.032*h,v.applyQuaternion(y.copy(c.quaternion).invert()),v.x*=l),v.divide(i.scale);let g=e>=.36,x=_(e,.36,.47),ee=g?1-_(e,.5,.614):_(e,.285,.36),k=_(e,.36,.452)*(1-_(e,.46,.59)),te=C*(f-m),ne=.42+.76*k;if(O(n,te-.006*h,ee*ne,(.4*x-.17)*ee,l),n.position.addScaledVector(v,.38*k),b.addScaledVector(v,.38*k),n.visible=(!o||e>.145&&e<.72)&&(e<.36||e>=.46),g&&e<.65){E||(E=n.clone(),E.name=`Released feed`),E.parent||i.add(E),E.visible=!0;let t=(e-.36)/.29;S.wrist.copy(b),O(E,C,.42-.36*t,-.17-.95*t,l),E.position.addScaledVector(v,.72*t*t),b.copy(S.wrist)}else E?.parent&&i.remove(E);if(a&&e>.73&&(r.position.z*=1-_(e,.73,.84)),S.pump=p?.05*Math.sin(Math.PI*_(e,.87,.995)):0,p&&e>.87&&(r.position.z=S.pump),!(!t||!c))return S.reach=u,S.curl=_(e,.115,.174)-_(e,.342,.399)+_(e,.422,.48)-_(e,.735,.8),b.multiply(i.scale).add(i.position),b.x*=l,S.rotation.copy(n.quaternion),S.rotation.y*=l,S.rotation.z*=l,S.rotation.multiply(T),S.wrist.copy(w).applyQuaternion(S.rotation).add(b),S.wrist.x-=.038*(1-S.curl),t.position.copy(S.wrist).multiplyScalar(u),S}}var sp=new V;function cp(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;sp.copy(t),sp[r]=0,sp.normalize();let l=.5*o/(o+s),u=1-sp.angleTo(e)/c;return Math.sign(sp[n])===1?u*l:s/(o+s)+l+l*(1-u)}var lp=class e extends ma{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=cp(m,c,`z`,`y`,i,n),f[a+1]=1-cp(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-cp(m,c,`z`,`y`,i,n),f[a+1]=1-cp(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-cp(m,c,`x`,`z`,i,e),f[a+1]=cp(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-cp(m,c,`x`,`z`,i,e),f[a+1]=1-cp(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-cp(m,c,`x`,`y`,i,e),f[a+1]=1-cp(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=cp(m,c,`x`,`y`,i,e),f[a+1]=1-cp(m,c,`y`,`x`,i,t);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function up(e,n,r=!0){let i=gp(416),a=new Uint8Array(16384*4);for(let e=0;e<16384;e++){let t=e%128,n=e>>7,o=(t===3||t===7)&&n%8<6,s=t+2*(n>>2)&7,c=188+36*Math.sin(s*Math.PI/4)+17*Math.cos(n*Math.PI/2),l=r?Math.min(255,(o?235:t<10?128:c)+i()*18):Math.min(255,156+i()*108);a.set([l,l,l,255],4*e)}let o=new bi(a,128,128);return o.wrapS=o.wrapT=t,o.repeat.set(e,n),o.generateMipmaps=!0,o.magFilter=s,o.minFilter=l,o.anisotropy=2,o.needsUpdate=!0,o}function dp(e,n,r=1){let i=new Uint8Array(16384*4);for(let e=0;e<16384;e++){let t=e%128,n=e>>7,a=Math.sin(t*.25+Math.cos(n*.19)*2.1)*18,o=(Math.random()-.5)*90*r,s=Math.max(0,Math.min(255,128+a+o));i.set([s,s,s,255],e*4)}let a=new bi(i,128,128);return a.wrapS=a.wrapT=t,a.repeat.set(e,n),a.generateMipmaps=!0,a.minFilter=l,a.magFilter=s,a.needsUpdate=!0,a}function fp(e=4){let n=new Uint8Array(4096*4);for(let e=0;e<64;e++)for(let t=0;t<64;t++){let r=Math.sin(t/64*Math.PI*8),i=Math.max(0,Math.min(255,128+r*95+(Math.random()-.5)*14));n.set([i,i,i,255],(e*64+t)*4)}let r=new bi(n,64,64);return r.wrapS=r.wrapT=t,r.repeat.set(e,1),r.generateMipmaps=!0,r.minFilter=l,r.magFilter=s,r.needsUpdate=!0,r}function pp(e){let t=document.createElement(`canvas`);t.width=640,t.height=896;let n=t.getContext(`2d`);n.fillStyle=`#50535c`,n.fillRect(0,0,640,896),n.translate(320,448),n.scale(32,32);for(let e=-12;e<=12;e+=4)for(let t of[-6,0,6]){let r=n.createRadialGradient(t,e,0,t,e,4.5);r.addColorStop(0,`#ecf9ff`),r.addColorStop(1,`#cdeaff00`),n.fillStyle=r,n.fillRect(t-5,e-5,10,10)}n.fillStyle=`#07132250`,n.shadowColor=`#06112791`,n.shadowBlur=16;for(let{min:t,max:r}of e)n.fillRect(t.x+.12,t.z-.16,r.x-t.x+.22,r.z-t.z+.2);n.fillStyle=`#10141b`,n.shadowColor=`#060911ee`;for(let t of[28,8,2]){n.shadowBlur=t;for(let{min:t,max:r}of e)n.fillRect(t.x,t.z,r.x-t.x,r.z-t.z)}let r=new ua(t);return r.colorSpace=Be,r.anisotropy=4,r}function mp(e,t,n){let r=document.createElement(`canvas`);r.width=2048,r.height=256;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,256);a.addColorStop(0,`#152331`),a.addColorStop(.4,`#2b3c48`),a.addColorStop(1,`#101822`),i.fillStyle=a,i.fillRect(0,0,2048,256);for(let e=0;e<2048;e+=256){i.fillStyle=`#0a141d`,i.fillRect(e,0,3,256),i.fillStyle=`#50616b`;for(let t of[16,234])i.fillRect(e+10,t,5,5)}i.textAlign=`center`,i.font=`italic 1000 132px Arial`,i.fillStyle=`#eff7ff`,i.fillText(e,1024,177,1200),i.fillStyle=n,i.fillRect(0,246,2048,10);for(let e of[255,1793])i.font=`bold 32px monospace`,i.fillText(`A R E N A`,e,78),i.font=`italic 900 126px Arial`,i.fillText(t,e,196);let o=new ua(r);return o.colorSpace=Be,o.anisotropy=2,o}function hp(e,n){let r=document.createElement(`canvas`);r.width=1024,r.height=448;let i=r.getContext(`2d`);function a(e,t,n,r){let a=i.createLinearGradient(0,e,0,e+t);a.addColorStop(0,n),a.addColorStop(1,r),i.fillStyle=a,i.fillRect(0,e,1024,t)}a(0,448,`#0b131d`,`#263340`),a(30,146,n?`#ffe4aa`:`#d3f3ff`,n?`#936244`:`#427292`),i.fillStyle=`#ffffff2b`,i.transform(1,0,-.6,1,0,0);for(let e=0;e<1200;e+=256)i.fillRect(e,30,58,146),i.fillRect(e+66,30,11,146);i.resetTransform();for(let e=0;e<1024;e+=128)i.fillStyle=`#101c26`,i.fillRect(e,20,9,166),i.fillStyle=`#668192`,i.fillRect(e+9,30,2,146);i.fillStyle=`#15212c`,i.fillRect(0,106,1024,6),a(182,14,`#688398`,`#13202c`),a(200,180,`#111d29`,`#283846`);for(let e=0;e<1024;e+=16)i.fillStyle=`#08111b50`,i.fillRect(e,200,4,180);i.save(),i.transform(1,0,-.52,1,0,0);for(let t=220;t<570;t+=70)i.fillStyle=t===500?e:`#415566`,i.fillRect(t,200,44,180);i.restore(),i.fillStyle=`#e4f0f7`,i.font=`italic 900 70px Arial`,i.fillText(n?`FREIGHT`:`SPEEDSOFT`,544,318,425),a(384,64,`#0e1923`,`#344756`),i.fillStyle=e,i.fillRect(0,387,1024,7);let o=new ua(r);return o.colorSpace=Be,o.wrapS=t,o.repeat.x=3.5,o.offset.x=.25,o.anisotropy=4,o}function gp(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}var _p;function vp(){if(_p)return _p;let e=gp(338),n=new Uint8Array(512*512*4);for(let t=0;t<512*512;t++){let r=t%512,i=t>>9,a=Math.sin(r*Math.PI/32)*Math.cos(i*Math.PI/64),o=.67+e()*.6+.07*a+(r<256?.04:0),s=e()<.045,c=4*t;n[c]=s?23:50*o,n[c+1]=s?32:92*o,n[c+2]=s?29:67*o,n[c+3]=255}for(let t=0;t<52e3;t++){let t=e()*512|0,r=e()*512|0,i=Math.sin(t*Math.PI/32)+e()-.5,a=.45+e()*.97;for(let e=0;e<3;e++){let o=4*((r+e&511)*512+(t+Math.round(e*i)&511)),s=a*(.79+e*.19);n[o]=55*s,n[o+1]=101*s,n[o+2]=66*s}}let r=new bi(n,512,512);return r.colorSpace=Be,r.wrapS=r.wrapT=t,r.repeat.set(6,8.4),r.generateMipmaps=!0,r.minFilter=l,r.magFilter=s,r.anisotropy=2,r.needsUpdate=!0,_p=r,r}function yp(e,t){e.save(),e.resetTransform();let{width:n,height:r}=e.canvas,i=gp(n+r),a=e.createLinearGradient(0,0,0,r);a.addColorStop(0,`#0c10162b`),a.addColorStop(.08,`#fff7e909`),a.addColorStop(.62,`#14202a00`),a.addColorStop(.96,`#18232e50`),a.addColorStop(1,`#0e1018a6`),e.fillStyle=a,e.fillRect(0,0,n,r);let o=e.getImageData(0,0,n,r),s=o.data;for(let e=0;e<n;e++){let t=(i()-.5)*6;for(let r=e*4;r<s.length;r+=4*n){let e=t+(i()-.5)*24;s[r]+=e,s[r+1]+=e,s[r+2]+=e}}e.putImageData(o,0,0);for(let a=0;a<1200;a++){let o=i()*n,s=r*(1-i()**2),c=1+i()**5*(t?12:35);e.strokeStyle=a%3?`#10171d23`:`#fff9ea36`,e.lineWidth=.5+i()*1.5,e.beginPath(),e.moveTo(o,s),e.lineTo(o+c,s+c*(i()-.5)),e.stroke()}e.restore()}function bp(e){let t=document.createElement(`canvas`);t.width=e?512:1024,t.height=e?1024:512;let n=t.getContext(`2d`);n.scale(t.width/512,t.height/512);let r=e?`#1546ad`:`#e9f1ff`,i=e?`#eefffa`:`#153786`;n.fillStyle=r,n.fillRect(0,0,512,512),n.save(),n.transform(1,0,-.33,1,0,0);for(let t=0;t<6;t++)n.fillStyle=e?`#00185b55`:`#647faf30`,n.fillRect(130+t*17,0,6+t,512);n.fillRect(229,0,29,512),n.restore(),n.textAlign=`center`,n.fillStyle=i,e?(n.font=`italic 1000 84px Arial`,n.fillText(`QB`,256,277,205),n.font=`bold 19px monospace`,n.fillText(`S P E E D`,256,308)):(n.font=`italic 1000 96px Arial`,n.fillText(`SPEEDQB`,266,274,210),n.font=`bold 24px monospace`,n.fillText(`A I R S O F T`,260,326,120));let a=n.createLinearGradient(0,0,0,512);a.addColorStop(0,`#ffffff48`),a.addColorStop(.18,`#ffffff12`),a.addColorStop(.5,`#00000000`),a.addColorStop(.86,`#00133220`),a.addColorStop(1,`#0010287a`),n.fillStyle=a,n.fillRect(0,0,512,512),n.fillStyle=`#08183328`;for(let e of[48,464])n.fillRect(0,e,512,4);for(let e of[16,492])n.fillRect(e,0,4,512);yp(n,!0);let o=new ua(t);return o.colorSpace=Be,o.anisotropy=4,o}function xp(e,t){let n=document.createElement(`canvas`),r=n.width=e?512:1024,i=n.height=e?768:512,a=n.getContext(`2d`);a.fillStyle=`#151d24`,a.fillRect(0,0,r,i),a.fillStyle=e?`#38424a`:`#a3a6a5`,a.fillRect(13,13,r-26,i-26),a.fillStyle=t,a.fillRect(14,14,r-28,10),a.fillRect(14,i-34,r-28,5);for(let e of[24,r-24])for(let t of[38,i/2,i-50])a.fillStyle=`#10191d`,a.beginPath(),a.arc(e,t,4,0,Math.PI*2),a.fill(),a.fillStyle=`#849198`,a.fillRect(e-2,t-2,4,2);a.translate(r/2,i/2),a.transform(1,0,-.28,1,0,0),a.fillStyle=e?`#eef3f4`:`#1b2831`,a.font=`900 68px Arial`,a.textAlign=`center`,a.fillText(`CIRCUIT`,20,22),a.fillStyle=t;for(let e=0;e<3;e++)a.fillRect(-171+e*14,-26,9,48);yp(a,!1);let o=new ua(n);return o.colorSpace=Be,o.anisotropy=4,o}var q={walk:5,sprint:8,crouch:2.7,proneFactor:.75,proneEye:.38,slideEye:.67,jumpShotTime:.6,jumpShotReach:.47,overCoverReach:.36,overCoverRange:.72,overCoverClearance:.085,overCoverHold:1.05,slideTime:.58,slideSpeed:10,tracerTime:.025,acceleration:63,braking:82,eye:1.62,lowEye:.96,lean:.44,stanceSpeed:27,sensitivity:.002,horizontalFov:108,lensBend:.105,aimTime:.13,capacity:30,cooldown:.075,slideBack:.018,slideReturn:.059,reload:1.1,velocity:195,lifetime:1.1},Sp={capacity:q.capacity,reload:q.reload,aimTime:q.aimTime},Cp=[{name:`SSG1`,aimHeight:.025,profile:Sp,color:4384444,depth:.675},{name:`Hi-Capa`,aimHeight:.068,profile:{jumpShot:!0,capacity:20,reload:.85,aimTime:.09},color:15279938,depth:.54},{name:`ESG`,aimHeight:.075,profile:Sp,color:15347767,depth:.675},{name:`Rush-6`,aimHeight:.04,profile:{capacity:10,reload:1.25,aimTime:.15,cooldown:.46,pellets:6},color:12006949,depth:.66},{name:`ARP-9`,aimHeight:.028,profile:{capacity:28,reload:.95,aimTime:.11,aeg:!0},color:3718648,depth:.61},{name:`AAP-01`,aimHeight:.064,profile:{jumpShot:!0,capacity:24,reload:.85,aimTime:.085},color:9757252,depth:.53},{name:`ARP556`,aimHeight:.028,profile:{capacity:30,reload:1,aimTime:.125,aeg:!0},color:10202036,depth:.69},{name:`AAP-01C`,aimHeight:.064,profile:{jumpShot:!0,capacity:24,reload:.85,aimTime:.085},color:13675377,depth:.55},{name:`SCQB`,aimHeight:.04,profile:{capacity:10,reload:1.25,aimTime:.13,cooldown:.46,pellets:6},color:11495741,depth:.61},{name:`MP5`,aimHeight:.035,profile:{capacity:30,reload:1.08,aimTime:.105,aeg:!0,cooldown:.082},color:5331298,depth:.68},{name:`G17`,aimHeight:.071,profile:{jumpShot:!0,capacity:25,reload:.89,aimTime:.095,cooldown:.086},color:7831174,depth:.55},{name:`AA12`,aimHeight:.035,profile:{capacity:30,reload:1.6,aimTime:.19,cooldown:.23,pellets:3,aeg:!0},color:4475216,depth:.76}];function wp(e){return`pellets`in e.profile&&e.profile.pellets?`Shotguns`:`jumpShot`in e.profile&&e.profile.jumpShot?`Pistols`:`Rifles`}var Tp=dp(2,6,.72);Tp.anisotropy=1;var Ep=dp(4,4,.75);Ep.anisotropy=1;function Dp(){let e=new Uint8Array(256*4);for(let t=0;t<256;t++){let n=t%16,r=t>>4,i=((n+r)%16<8?n:r)%4*24+174;e.set([i,i,i,255],t*4)}let n=new bi(e,16,16);return n.wrapS=n.wrapT=t,n.repeat.set(4,11),n.generateMipmaps=!0,n.minFilter=l,n.needsUpdate=!0,n}var Op=Dp(),kp=new Map;function Ap(e){let t=kp.get(e);if(!t){let n=document.createElement(`canvas`);n.width=512,n.height=80;let r=n.getContext(`2d`);r.fillStyle=`#dadee1`,r.font=`bold 52px Arial, sans-serif`,r.textAlign=`center`,r.fillText(e,256,60,496),t=new ua(n),t.colorSpace=Be,t.anisotropy=4,kp.set(e,t)}return t}function jp({name:e,color:t},n){let r={...zf[e]??zf.SSG1,...n},i=new Nn,a=e===`SCQB`,o=e===`AAP-01C`,s=e===`ARP556`,c=e===`MP5`,l=e===`AA12`,u=e===`G17`,d=e===`Rush-6`||a,f=e===`AAP-01`||o,p=e===`ARP-9`||s,m=u||e===`Hi-Capa`||f,h=e===`ESG`;i.scale.set(m?.74:.71,m?.84:.77,1),i.position.y=-.11*(1-i.scale.y);let g=new Nn,_=new Nn;(m||d)&&i.add(g);let v=m&&ip(r.mag),y=d&&r.mag!==`extended`,b=y?new Nn:_;i.add(b);let x=i,S=(e,t=30,n=!1)=>new es({color:e,roughness:Math.max(.14,.78-t*.0075),metalness:t>40?.76:t<15?.08:.36,...n?{roughnessMap:Ep,roughness:1,metalness:.04}:{}}),C=S(1317410,22,!0),w=S(m&&!u&&!f?12239308:1053463,m&&!u&&!f?60:6,!m||u||f),T=S(4608349),E=S(12240075,70),D=S(t,65),O=S(f?2303790:m?12260912:d?2369323:h?2632240:p?2040876:2963781);O.roughnessMap=D.roughnessMap=T.roughnessMap=Tp,E.roughnessMap=Tp,E.roughness=.55,T.metalness=.64,T.roughness=.74;let ee=new es({color:1985899,roughness:.08,metalness:.2,transparent:!0,opacity:.48}),k=new Yr({color:16726843}),te=new Yr({color:6815608}),ne=new Yr({color:15398655});function A(e,t,n,r,i=0){let a=new W(e,t);return a.position.set(i,r,-n),x.add(a),a}function j(e,t,n,r,i,a,o=.005,s=0){return A(new lp(a,i,r,1,o),e,t,n,s)}function M(e,t,n,r,i,a=i){return A(new _a(a,i,r,16).rotateX(-Math.PI/2),e,t,n)}function N(e,t,n,r=0,i=[]){let a=new Ya(n.map(([e,t])=>new B(e,t)));for(let e of i)a.holes.push(new Ja(e.map(([e,t])=>new B(e,t))));return A(new Po(a,{depth:t,bevelThickness:.001,bevelSize:.001,bevelSegments:3}).translate(0,0,-t/2).rotateY(Math.PI/2),e,0,0,r)}function re(e,t,n){return A(new Uo(new Oa(n.map(([e,t])=>new V(0,t,-e))),14,t,7,!1),e,0,0)}let P=[-1,1];function ie(e,t,n,r=.004){A(new _a(r,r,.002,16).rotateZ(Math.PI/2),T,e,t,n),A(new _a(.48*r,.48*r,8e-4,6).rotateZ(Math.PI/2),C,e,t,n+Math.sign(n)*.0011)}let ae=m?.352:.265,F=m?-.237:-.254,oe=Qd(e,r,i,D);if(i.userData.imported=!!oe,!oe?.grip&&!d&&!u){if(m){let e=se(216,77,.286,-.128,-.0011,.00136);f?N(w,.043,e([[150,78],[193,78],[188,89],[189,97],[216,151],[213,156],[177,157],[163,118],[157,112],[154,97]])):N(w,.043,[[.298,-.125],[.361,-.128],[.367,-.145],[.359,-.159],[.358,-.176],[.339,-.229],[.343,-.238],[.284,-.236],[.289,-.219],[.305,-.162],[.31,-.15],[.306,-.137]])}else h?(N(w,.046,[[.225,-.117],[.275,-.121],[.271,-.15],[.278,-.168],[.274,-.226],[.288,-.24],[.28,-.262],[.211,-.262],[.205,-.232],[.222,-.219],[.218,-.159]]),M(C,.252,-.245,.076,.024),M(T,.288,-.245,.005,.017)):!c&&!l?N(w,.044,[[.22,-.125],[.282,-.134],[.28,-.15],[.27,-.161],[.238,-.24],[.241,-.253],[.19,-.252],[.191,-.235],[.225,-.149]]):c?N(w,.046,se(113,90,.275,-.128,-.00148,.00154)([[86,90],[115,90],[124,107],[117,123],[111,132],[91,166],[94,172],[60,155],[88,111],[89,102]])):(N(w,.044,[[.232,-.127],[.271,-.127],[.281,-.169],[.265,-.19],[.249,-.229],[.205,-.238],[.213,-.204],[.235,-.172]]),re(T,.003,[[.244,-.233],[.296,-.252],[.345,-.261],[.348,-.17]]));!h&&!l&&!c&&(j(f?w:m?E:D,ae-.038,F,.076,.016,.056).rotation.x=-.06);for(let e of P)if(f){for(let t=0;t<10;t++)j(C,.342-t*.0028,-.16-t*.0065,.036,.002,.002,.001,e*.023).rotation.x=-.12;ie(.356,-.147,e*.023)}else if(m){let t=new Mi(new _a(.0032,.0032,.001,16).rotateZ(Math.PI/2),T,72);for(let n=0;n<72;n++){let r=Math.floor(n/6);t.setMatrixAt(n,new an().makeTranslation(e*.0229,-.15-r*.007,-.326+r*.00265-(n%6+r%2*.5)*.007))}i.add(t),A(new _a(.008,.008,.004,18).rotateZ(Math.PI/2),D,.335,-.154,e*.023)}else if(!l&&!c)for(let t=0;t<8;t++)j(T,h?.246:ae-.018-t*.0026,-.166-t*.009,.034,.002,.003,.001,e*.023).rotation.x=-.13}if(u||re(m?E:C,.004,[[ae,-.174],[ae+.055,-.172],[ae+.066,-.163],[ae+.069,-.134]]),r.trigger===`adjustable`){j(S(14360873,60),ae+.036,-.148,.009,.032,.008,.002).rotation.x=.12;for(let e of[-.139,-.148,-.157])A(new _a(.002,.002,.01,10).rotateZ(Math.PI/2),C,ae+.036,e)}else r.trigger===`flat`?j(D,ae+.038,-.148,.008,.028,.006,.001):r.trigger===`curved`?re(T,.0038,[[ae+.041,-.132],[ae+.033,-.15],[ae+.039,-.164]]):re(D,.004,[[ae+.038,-.132],[ae+.03,-.153],[ae+.036,-.163]]);function se(e,t,n,r,i,a){return o=>o.map(([o,s])=>[n+(o-e)*i,r-(s-t)*a])}function ce(){let e=r.mag===`angled`,t=new Nn;if(t.name=e?`Angled M4 adapter`:`Straight M4 adapter`,i.add(t),x=t,e){let e=se(184,85,.302,-.235,-51e-5,39e-5);N(C,.052,e([[27,173],[46,160],[47,143],[105,140],[129,113],[185,84],[202,108],[218,106],[232,133],[208,153],[201,172],[194,181],[194,249],[39,252],[35,208],[26,202]]),0,[[[106,161],[169,159],[111,217]],[[174,185],[177,224],[132,225]],[[62,171],[87,168],[77,182]],[[58,209],[74,197],[91,211]],[[85,194],[98,183],[98,201]],[[53,223],[72,222],[73,232],[54,232]]].map(e));for(let t of P)re(D,.002,e([[45,245],[186,243],[187,226]])).position.x=t*.027}else{let e=se(150,54,.314,-.235,-43e-5,32e-5);N(O,.054,e([[69,103],[98,59],[177,57],[203,77],[247,78],[265,88],[282,110],[270,132],[253,139],[249,200],[73,200],[69,195]]));for(let t of P)N(C,.003,e([[91,159],[109,137],[219,138],[208,151],[207,189],[100,189]]),t*.028),j(D,.312,-.271,.04,.009,.004,.002,t*.031),ie(.339,-.266,t*.029,.003)}let n=M(T,e?.286:.258,-.261,.029,.006);n.rotation.x=-.7,M(S(13211210,48),e?.276:.248,-.27,.013,.005).rotation.x=-.7;let a=new Nn;_.add(a),a.position.set(0,e?-.297:-.295,e?-.34:-.31),a.rotation.x=e?.77:.04,x=a,N(C,.042,[[-.034,.012],[.034,.012],[.034,-.034],[.039,-.067],[.048,-.099],[-.014,-.111],[-.029,-.063]]);for(let e of P){N(T,.002,[[-.012,-.02],[-.004,-.02],[.006,-.085],[-.002,-.084]],e*.022);for(let t=0;t<6;t++)j(C,.016+t*.001,-.026-t*.01,.022,.004,.003,.001,e*.022)}j(C,.016,-.105,.068,.013,.049,.004).rotation.x=-.18,j(D,.016,-.111,.06,.003,.043,.001).rotation.x=-.18,x=i}v?ce():m&&(x=_,N(C,.029,[[.295,-.239],[.331,-.239],[.36,-.145],[.325,-.145]]),!u&&r.mag!==`extended`&&r.mag!==`drum`&&j(r.mag===`silver`?E:C,.313,-.251,.058,.011,.047,.003),x=i);function le(e){let t=r.upper===`fuku`,n=se(216,51,.301,-.07,-(e-.301)/171,.00132),i=n([[45,56],[50,52],[118,52],[123,55],[194,54],[198,51],[213,51],[216,55],[216,71],[207,75],[124,76],[111,81],[53,80],[45,74]]),a=(t?[[[52,58],[80,57],[74,63],[57,63]],[[81,63],[89,57],[109,58],[103,63]],[[52,68],[71,68],[75,75],[58,75]],[[79,68],[98,68],[103,74],[84,74]],[[113,60],[123,60],[131,72],[118,72]],[[130,60],[145,60],[151,67],[139,72]],[[149,59],[188,59],[171,71],[160,71]],[[183,70],[199,59],[205,70]]]:[[[50,58],[65,57],[58,65]],[[62,65],[72,57],[86,57],[79,65]],[[88,57],[106,57],[110,65],[96,65]],[[57,70],[71,69],[74,75],[54,75]],[[79,69],[95,69],[100,75],[82,75]],[[115,60],[166,59],[155,65],[128,65]],[[164,65],[178,59],[200,59],[200,65]]]).map(n),o=M(C,(.31+e)/2,-.092,e-.31,.012);o.name=`AAP inner tube`,M(D,e-.037,-.092,.062,.013);for(let e of P)N(O,.004,i,.019*e,a).name=`AAP `+r.upper,ie(.327,-.099,.022*e,.003);j(O,(.306+e)/2,-.106,e-.306,.005,.04,.002);for(let[t,n]of[[.304,.344],[.36,.421],[e-.014,e]])j(O,(t+n)/2,-.074,n-t,.006,.04,.002);for(let t=0;t<4;t++)j(O,.427+t*(e-.44)/4,-.074,.006,.006,.04,.001);M(D,e-.004,-.092,.008,.019),M(C,.311,-.092,.019,.019)}function ue(){if(m){if(r.stock===`tank`)M(S(12886877,58),.312,F-.018,.024,.009),re(C,.0045,[[.31,F-.022],[.285,F-.046],[.245,F-.042],[.215,F-.022]]);else if(r.stock===`drop`||r.stock===`skeleton`){let e=M(T,.215,-.155,.17,.008);e.rotation.x=.12,j(C,.135,-.165,.022,.085,.032,.004),j(D,.13,-.165,.016,.055,.034,.002)}else j(D,ae-.038,F-.007,.084,.012,.064,.003).rotation.x=-.06;return}if(r.stock===`tank`){let e=h?-.245:-.118,t=S(1316894,75);t.map=Op;let n=r.bottle===`13`?.032:.048;A(new ha(n,.222-2*n,6,18).rotateX(Math.PI/2),t,.106,e),M(T,.214,e,.044,.026),M(D,.225,e,.014,.029);for(let t of[.064,.069,.131])M(E,t,e,.002,n+5e-4);for(let t of P)j(E,.1,e,.009,.056,.003,.001,(n+5e-4)*t).rotation.x=t*.58;if(h){A(new _a(.014,.014,.012,24).rotateZ(Math.PI/2),T,.211,e,.027),A(new _a(.011,.011,.002,24).rotateZ(Math.PI/2),E,.211,e,.034),j(C,.214,e+.003,.003,.014,.002,5e-4,.035).rotation.x=.72;for(let t=0;t<5;t++)M(C,.194+t*.003,e,.0015,.027);M(C,.224,-.1,.026,.026)}else j(C,.212,-.112,.032,.046,.042,.004);return}if(r.stock===`skeleton`){if(p){if(s||(M(D,.129,-.103,.147,.018),N(C,.044,[[.008,-.086],[.087,-.086],[.076,-.11],[.035,-.155],[.021,-.192],[.006,-.19]],0,[[[.022,-.105],[.064,-.105],[.022,-.154]]])),s){M(O,.151,-.104,.14,.025);for(let e=0;e<6;e++)M(C,.088+e*.005,-.104,.002,.026);N(O,.044,[[.008,-.09],[.079,-.091],[.069,-.123],[.023,-.162],[.023,-.194],[.009,-.19]],0,[[[.021,-.112],[.056,-.112],[.021,-.144]]]),j(w,.006,-.143,.014,.117,.05,.006);for(let e of P)ie(.029,-.103,e*.024)}r.extension===`beu`&&j(C,.172,-.112,.046,.041,.049,.005);for(let e of P)j(T,.112,-.112,.195,.009,.005,.002,e*.026);j(C,.206,-.112,.028,.042,.054,.004),j(O,.016,-.126,.018,.085,.052,.006),j(w,.008,-.126,.008,.088,.054,.004),M(D,.214,-.112,.012,.022)}else{M(T,.118,-.108,.2,.016),j(O,.02,-.145,.022,.11,.044,.006),j(w,.008,-.145,.012,.114,.048,.005);let e=M(C,.115,-.175,.17,.008);e.rotation.x=-.28,M(D,.212,-.108,.016,.024)}return}if(r.stock===`stubby`){M(C,.208,-.112,.036,.025),M(D,.192,-.112,.008,.026),A(new Ho(.012,.003,8,16),T,.185,-.12,0);return}let e=M(T,.152,-.133,.16,.017);e.rotation.x=.24;let t=se(313,154,.008,-.135,-.00167,.002);N(C,.046,t([[315,153],[266,148],[241,147],[233,152],[237,161],[262,162],[285,177],[297,200],[313,198]]),0,[t([[270,166],[299,166],[298,188],[289,176]])]),j(w,.011,-.181,.017,.103,.051,.007);for(let e of P)ie(.041,-.154,e*.024);M(D,.214,-.112,.016,.026)}function de(e,t){if(r.under===`angled`)m?(j(C,.455,-.138,.046,.018,.028,.003),j(D,.455,-.135,.026,.005,.031,.001)):(N(C,.032,[[e-.04,t],[e+.045,t],[e+.02,t-.038],[e-.03,t-.02]]),j(D,e,t-.006,.062,.005,.035,.001));else if(r.under===`light`){let n=m?.465:e+.025,r=m?-.142:t-.022;M(C,n,r,.066,.015),M(T,n+.035,r,.012,.0165),M(D,n+.026,r,.005,.017),M(ne,n+.041,r,.002,.013)}}function fe(e,t,n){if(r.optic===`reddot`){let r=Math.max(.008,n-t-.015);j(C,e,t+r*.5,.042,r,.032,.002),A(new _a(.018,.018,.056,32,1,!0).rotateX(Math.PI/2),C,e,n),A(new _a(.015,.015,.056,32,1,!0).rotateX(Math.PI/2).scale(-1,1,1),T,e,n);for(let t of[-.028,-.023,.023,.028])A(new Ho(.0165,.0022,6,32),C,e+t,n);A(new _a(.009,.01,.01,18),C,e,n+.019),ie(e,n,.019,.009),M(ee,e+.022,n,.003,.014),j(k,e,n,.003,.003,.003,.001)}else if(r.optic===`rmr`){let r=Math.max(.006,n-t-.01);r>.007&&j(C,e,t+r*.5,.036,r,.028,.002),j(C,e,n-.011,.044,.01,.032,.002),A(new Uo(new Oa([[-.015,n-.009],[-.015,n+.008],[-.01,n+.015],[.01,n+.015],[.015,n+.008],[.015,n-.009]].map(([t,n])=>new V(t,n,-e))),18,.0035,8,!1),C,0,0),j(ee,e+.012,n+.001,.002,.02,.024,.001),j(k,e+.01,n,.002,.0026,.0026,8e-4)}else if(r.optic===`ghost`){let r=Math.max(.008,n-t-.012);j(C,e,t+r*.5,.038,r,.034,.002),A(new Ho(.016,.0032,8,20),C,e,n);for(let t of P)j(D,e,n,.014,.024,.004,.001,t*.02);j(k,e+.14,n,.004,.005,.004,.001)}}let pe=0;function me(e,t){let n=r.muzzle===`bifrost`||r.muzzle===`bt`,i=d||l?.03:r.muzzle===`bt`?.094:n?.081:r.muzzle===`red`?.068:.057,a=d||l?.024:n?.016:.015;pe=e+i,M(C,e+i/2,t,i,a),M(T,e+.005,t,.006,a+.001),n&&M(D,pe-.012,t,.003,a+5e-4);let o=r.muzzle===`red`?S(12460585,52):r.muzzle===`bt`?T:w;for(let n=0;n<4;n++)M(o,e+.009+n*.0025,t,.0012,a+7e-4);if(n)for(let e=0;e<12;e++){let n=e*Math.PI/6;j(w,pe-.021,t+a*Math.cos(n),.012,.0014,.003,6e-4,a*Math.sin(n)).rotation.z=-n}A(new Ho(a*.79,.001,6,24),T,pe-.001,t),M(te,pe-6e-4,t,6e-4,.006),M(C,pe-25e-5,t,5e-4,.0049);for(let n of P)ie(e+.021,t,n*a,.002)}function he(e,t,n=.58){let r=[],i=[],a=[],o=e=>Math.sign(e)*(Math.abs(e)<1e-7?0:Math.abs(e))**+n;t.forEach(([e,n,s,c],l)=>{for(let u=0;u<24;u++){let d=u*2*Math.PI/24;r.push(c*o(Math.cos(d)),(n+s+(n-s)*o(Math.sin(d)))/2,-e),i.push(u/24,l/(t.length-1));let f=l*24+u,p=l*24+(u+1)%24;l&&a.push(f-24,f,p,p,p-24,f-24)}});let s=(t.length-1)*24;for(let e=1;e<23;e++)a.push(0,e,e+1,s,s+e+1,s+e);let c=new Fr;c.setAttribute(`position`,new U(r,3)),c.setAttribute(`uv`,new U(i,2)),c.setIndex(a),c.computeVertexNormals(),A(c,e,0,0)}function ge(e,t,n){let r=-.013;j(C,e,(t+r-n)/2,.015,r-n-t+.003,.018,.002),A(new Ho(n,.0026,8,32),C,e,r),j(T,e,r-n/2,.006,n,.003,.001)}if(u){N(D,.053,se(200,121,.285,-.221,-.00128,.00132)([[146,120],[197,119],[201,128],[192,138],[147,137],[140,129]]));for(let e of P)ie(.316,-.23,e*.028,.003);N(w,.042,[[.297,-.112],[.499,-.112],[.498,-.132],[.428,-.132],[.419,-.143],[.387,-.143],[.375,-.151],[.368,-.172],[.347,-.231],[.289,-.232],[.29,-.219],[.3,-.182],[.317,-.147],[.319,-.136],[.314,-.128],[.298,-.123]]),N(C,.014,[[.354,-.172],[.416,-.173],[.423,-.166],[.423,-.134],[.431,-.131],[.428,-.168],[.419,-.179],[.358,-.179]]);for(let e of P){ie(.387,-.126,e*.022,.0035),j(T,.362,-.12,.024,.007,.004,.001,e*.021),j(C,.401,-.12,.007,.011,.003,.001,e*.021);let t=j(C,.332,-.19,.042,.073,.0025,.001,e*.022);t.rotation.x=-.32;for(let t=0;t<17;t++)j(w,.343-t*.00139,-.158-t*.004,.036,.0015,.002,6e-4,e*.023).rotation.x=-.05;j(C,.365,-.145,.014,.009,.004,.002,e*.022)}for(let e=0;e<3;e++)j(w,.367-e*.007,-.171-e*.021,.012,.011,.04,.005);v||(x=_),r.mag===`extended`?(j(T,.308,-.261,.051,.065,.038,.005).rotation.x=-.31,j(C,.298,-.292,.06,.012,.048,.004)):j(C,.317,-.235,.067,.01,.048,.003),x=i,de(.469,-.128),M(T,.464,-.098,.108,.011),M(D,.509,-.098,.013,.014),me(.518,-.098),x=g,he(O,[[.304,-.081,-.112,.018],[.308,-.077,-.114,.022],[.49,-.077,-.114,.022],[.499,-.079,-.113,.021],[.502,-.081,-.112,.019]],.25),j(C,.304,-.097,.004,.027,.029,.002),j(T,.415,-.077,.044,.004,.029,.002),j(C,.415,-.085,.047,.016,.003,.001,.022),j(T,.418,-.085,.039,.012,.003,.001,.023);for(let e of P){for(let t=0;t<8;t++)j(C,.317+t*.0046,-.096,.002,.028,.002,6e-4,e*.022);j(C,.324,-.073,.012,.009,.011,.001,e*.012),j(E,.317,-.073,.001,.006,.002,4e-4,e*.007)}j(C,.488,-.073,.011,.009,.005,.001),j(E,.482,-.072,.001,.003,.003,4e-4),x=i}else if(c){let e=S(13056037),t=r.stock===`stubby`?.146:.023;for(let e of P)j(T,(t+.234)/2,-.097,.232-t,.013,.007,.002,e*.026),j(C,.197,-.097,.075,.019,.01,.003,e*.026);N(w,.049,se(14,51,t,-.076,.00164,.00161)([[14,53],[18,51],[38,57],[38,76],[28,88],[23,127],[18,130],[13,126],[17,85]]));for(let e=0;e<16;e++)j(C,t-e*6e-4,-.087-e*.007,.006,.003,.051,.001);if(M(O,.308,-.081,.29,.027),M(C,.172,-.081,.025,.031),he(O,[[.169,-.074,-.116,.019],[.186,-.063,-.123,.025],[.339,-.064,-.128,.027],[.35,-.065,-.156,.027],[.407,-.069,-.147,.026],[.417,-.076,-.137,.023]],.36),N(w,.05,[[.183,-.106],[.351,-.108],[.345,-.138],[.281,-.141],[.252,-.13],[.188,-.125]]),M(T,.477,-.068,.189,.012),M(C,.59,-.106,.083,.014),he(w,[[.416,-.08,-.136,.029],[.426,-.076,-.144,.034],[.453,-.076,-.145,.035],[.556,-.079,-.128,.028],[.575,-.08,-.123,.024],[.579,-.085,-.121,.022]]),A(new _a(.008,.007,.056,16).rotateZ(Math.PI/2),C,.489,-.062,-.018),M(C,.58,-.105,.021,.023),ge(.577,-.087,.017),j(O,.215,-.054,.05,.014,.039),r.optic===`open`){A(new _a(.015,.018,.022,24),C,.215,-.037).rotation.x=.28;for(let e=0;e<4;e++){let t=e*Math.PI/2;j(C,.215+.011*Math.cos(t),-.021,.008,.016,.01,.002,.011*Math.sin(t))}}else j(C,.308,-.053,.11,.016,.058),fe(.308,-.046,-.01);let n=e=>[.386+e*.012+e*e*.039,-.15-e*.157],a=e=>Array.from({length:11},(t,r)=>{let[i,a]=n(r/10);return[i+e,a+e*r*.045]});x=_,N(C,.033,[...a(-.022),...a(.022).reverse()]);for(let t of P){x=_;for(let e of[-.016,.012])re(T,.0014,a(e)).position.x=t*.017;x=i;for(let e of[.196,.338,.404,.564])ie(e,e===.404?-.141:-.109,t*.026);j(T,.282,-.12,.03,.007,.006,.003,t*.028).rotation.x=-.39;for(let n=0;n<3;n++)j(n?e:E,.283+n*.011,-.112,.005,.002,.002,5e-4,t*.026)}x=_,j(w,.438,-.308,.053,.011,.039,.003).rotation.x=.44,x=i;for(let e=0;e<3;e++)M(T,.608+e*.006,-.106,.003,.017);me(.629,-.106)}else if(l){let e=se(328,85,.011,-.055,-.00214,.00204);N(O,.062,e([[327,90],[321,85],[225,85],[159,86],[42,90],[38,97],[41,112],[149,119],[179,120],[184,126],[222,126],[228,119],[235,115],[246,116],[319,132],[325,129]])),j(w,.015,-.11,.018,.092,.065,.006).rotation.x=.06;for(let t of P){N(C,.003,e([[60,95],[127,94],[132,97],[132,111],[59,109]]),t*.032);for(let e=0;e<12;e++)j(w,.44+e*.012,-.09,.006,.026,.003,.001,t*.035);for(let e of[.033,.202,.415,.618])ie(e,-.094,t*.033)}if(j(C,.391,-.14,.078,.039,.06,.006),x=_,r.mag===`drum`){for(let[e,t,n]of[[.39,.09,.088],[.344,.094,.011],[.436,.094,.011],[.334,.043,.011]])M(w,e,-.257,n,t);for(let e=0;e<16;e++){let t=e*Math.PI/8;j(T,.39,-.257+.09*Math.cos(t),.082,.004,.008,.002,.09*Math.sin(t)).rotation.z=-t}}else{j(w,.392,-.23,.082,.153,.055,.005);for(let e of P)for(let t=0;t<4;t++)j(C,.364+t*.018,-.236,.011,.122,.004,.002,e*.028);j(T,.392,-.305,.087,.008,.061,.002)}x=i;for(let e of[.235,.615])N(C,.021,[[e-.014,-.058],[e-.004,-.012],[e+.006,-.01],[e+.01,-.059]],0,[[[e-.007,-.05],[e,-.027],[e+.004,-.05]]]),ge(e,-.023,.011);M(T,.662,-.092,.079,.021),M(C,.694,-.092,.018,.024),me(.704,-.092)}else if(f){let e=o?.458:.498;N(w,.036,[[.306,-.112],[e,-.112],[e-.008,-.131],[.41,-.133],[.392,-.144],[.326,-.142],[.312,-.126],[.298,-.118]]);let t=r.upper===`fuku`||r.upper===`skeleton`;if(t?le(e):he(O,[[.304,-.077,-.109,.018],[.318,-.072,-.113,.021],[e-.018,-.073,-.111,.021],[e,-.078,-.108,.016]],.84),o&&t)M(T,.461,-.092,.016,.014);else if(o){j(O,.396,-.093,.123,.046,.044,.008),M(T,.461,-.092,.016,.014);for(let e of P){for(let t=0;t<4;t++)j(C,.411+t*.011,-.09,.006,.023,.003,.001,e*.022).rotation.x=.34;ie(.392,-.094,e*.023)}}else{M(C,.512,-.092,.056,.016,.013),M(D,.486,-.092,.009,.0195);for(let e=0;e<5;e++)M(T,.496+e*.006,-.092,.0015,.016)}if(t||j(C,(.34+e)/2,-.071,e-.34,.009,.027,.002),!t)for(let t=.352;t<e;t+=.017)j(T,t,-.066,.007,.004,.028,.001);for(let e of P)j(C,.427,-.122,.056,.004,.004,.001,e*.019),ie(.348,-.126,e*.02,.005),j(T,.373,-.115,.027,.005,.004,.001,e*.02);if(ue(),de(.46,-.131),x=_,r.mag===`extended`?(N(C,.032,[[.296,-.226],[.339,-.226],[.309,-.316],[.265,-.314]]),j(D,.287,-.32,.048,.016,.04,.004)):r.mag===`drum`&&(M(C,.312,-.29,.052,.054),M(D,.34,-.29,.008,.044)),x=i,me(o?.469:.534,-.092),r.optic===`open`){let t=new Yr({color:10944333});for(let n of[-.008,.008,0]){let r=n?.335:e-.008;j(C,r,-.061,.016,.01,.007,.002,n),j(t,r,-.058,.017,.004,.004,.001,n)}}else fe(.405,-.065,-.055);x=g,M(T,.295,-.092,.046,.017),M(C,.273,-.092,.008,.018);for(let e of P)j(D,.282,-.092,.014,.014,.009,.002,e*.02)}else if(m){N(O,.041,[[.304,-.113],[.51,-.114],[.482,-.134],[.411,-.136],[.394,-.146],[.327,-.144],[.312,-.129],[.296,-.119]]),re(E,.0045,[[.325,-.126],[.301,-.121],[.289,-.118],[.282,-.112]]);for(let e of P)j(T,.313,-.121,.024,.009,.005,.002,e*.021).rotation.x=.18,j(D,.443,-.131,.094,.002,.002,.001,e*.022),A(new _a(.004,.004,.004,16).rotateZ(Math.PI/2),E,.399,-.124,e*.022);M(E,.458,-.098,.163,.014),M(T,.534,-.098,.005,.015),M(C,.54,-.098,.001,.011),j(S(1527699),.36,-.095,.074,.022,.03),j(O,.451,-.135,.067,.006,.04,.002);for(let e=0;e<4;e++)j(T,.43+e*.015,-.139,.008,.003,.039,.001);for(let e of P){for(let t of[.418,.455])for(let n=0;n<8;n++)j(T,t+n*.004,-.124,.0015,.009,.002,5e-4,e*.022);A(new _a(.004,.004,.003,8).rotateZ(Math.PI/2),C,.335,-.154,e*.026)}if(r.barrel!==`aip`)for(let e=0;e<6;e++)A(new Uo(new Oa(Array.from({length:32},(t,n)=>{let r=Math.PI*e/3+n*.094;return new V(.014*Math.sin(r),-.098+.014*Math.cos(r),-.429-n*.0033)})),20,.0017,6),E,0,0);if(N(T,.009,[[.317,-.119],[.296,-.098],[.296,-.086],[.311,-.081],[.321,-.092]],0,[[[.302,-.097],[.302,-.09],[.311,-.088],[.312,-.102]]]),ue(),de(.46,-.134),x=_,r.mag===`extended`){for(let e of P){j(T,.302,-.278,.009,.058,.002,.001,e*.018).rotation.x=-.31;for(let t=0;t<6;t++)A(new _a(.002,.002,.002,10).rotateZ(Math.PI/2),C,.31-.003*t,-.256-.009*t,e*.019)}N(C,.034,[[.296,-.226],[.339,-.226],[.309,-.316],[.265,-.314]]),j(D,.287,-.32,.048,.016,.042,.004)}else r.mag===`drum`&&(M(C,.312,-.29,.052,.054),M(D,.34,-.29,.008,.044));x=i,me(.536,-.098),x=g,j(C,.31,-.098,.004,.025,.026,.002);for(let e=0;e<5;e++)j(O,.309,-.088-e*.005,.004,.002,.039,.001);j(O,.324,-.094,.027,.038,.042);let e=r.slideStyle===`split`,t=r.slideStyle===`speed`;if(e?(j(O,.354,-.111,.087,.007,.042,.002),x=i,j(O,.467,-.111,.128,.007,.042,.002),x=g):j(O,.422,-.111,.218,.007,.042,.002),j(O,.347,-.079,.07,.009,.042,.002),e&&(x=i),j(O,.423,-.079,.032,.009,.042,.002),t)for(let e=0;e<8;e++)j(O,.441+e*.01,-.079,.005,.008,.042,.001);j(O,.523,-.079,.02,.009,.042,.002),x=g,r.slideStyle===`tm`&&j(O,.421,-.094,.223,.041,.042,.005);let n=se(416,1008,.31,-.114,94e-6,112e-6),a=n([[416,1008],[436,789],[500,727],[1150,699],[1195,706],[1228,812],[1532,799],[1577,676],[1875,656],[2070,854],[2340,844],[2570,625],[2730,620],[2780,844],[2580,854],[2530,920],[2230,946],[2160,980]]),o=[[[621,941],[735,817],[953,808],[858,933]],[[929,925],[1030,800],[1106,799],[1196,914]],[[1240,867],[1565,848],[1657,767],[1910,752],[2014,879],[1272,904]],[[2410,864],[2567,712],[2632,707],[2488,858]],[[2594,823],[2698,706],[2713,776],[2668,820]]].map(n);for(let n of P){if(t){let e=Array.from({length:3},(e,t)=>{let n=.425+t*.032;return[[n,-.101],[n,-.087],[n+.023,-.087],[n+.023,-.101]]});e.push([[.52,-.102],[.52,-.085],[.528,-.094]]),N(O,.004,[[.31,-.114],[.31,-.082],[.321,-.074],[.381,-.074],[.389,-.082],[.407,-.082],[.414,-.074],[.524,-.074],[.533,-.083],[.533,-.114]],n*.019,e).name=`Speed slide`}else if(e)N(O,.004,[[.31,-.114],[.31,-.081],[.318,-.074],[.381,-.074],[.398,-.09],[.398,-.114]],n*.019,o.slice(0,2)).name=`Split rear`,x=i,N(O,.004,[[.403,-.114],[.403,-.088],[.417,-.074],[.438,-.074],[.466,-.1],[.483,-.1],[.515,-.074],[.533,-.074],[.533,-.114]],n*.019,[[[.411,-.105],[.422,-.083],[.435,-.083],[.451,-.105]],o[3]]).name=`Split bridge`,x=g;else if(r.slideStyle===`type800`){let e=Array.from({length:5},(e,t)=>{let n=.35+t*.035;return[[n,-.104],[n+.009,-.086],[n+.027,-.086],[n+.018,-.104]]});N(O,.004,[[.31,-.114],[.31,-.077],[.522,-.077],[.533,-.087],[.533,-.114]],n*.019,e)}else r.slideStyle!==`tm`&&N(O,.004,a,n*.019,o);for(let t of[.365,.424,.523])e&&t>.4&&(x=i),j(D,t,-.075,t===.365?.031:.017,.002,.002,7e-4,n*.021);x=g,j(E,.328,-.07,.035,.009,.014,.002,.014*n),j(T,.316,-.064,.011,.009,.012,.002,.014*n),j(D,.31,-.064,.002,.005,.005,.001,.014*n),x=i;for(let e of[.432,.464])j(C,e,-.124,.025,.008,.002,.003,n*.022);x=g}for(let e of P){for(let t=0;t<3;t++)j(T,.348,-.076-t*.0025,.052,7e-4,.001,3e-4,e*.021);for(let t=0;t<6;t++)j(T,.316+t*.003,-.095,.001,.026,.002,4e-4,e*.021).rotation.x=.24}e&&(x=i),j(E,.521,-.071,.018,.006,.016,.002),j(D,.521,-.065,.015,.004,.005,.001),r.optic!==`open`&&(r.optic===`reddot`&&(x=i),fe(.365,-.074,-.06))}else if(d){if(a)M(C,.211,-.111,.028,.021),A(new Ho(.011,.0025,6,16),T,.2,-.117,.018).rotation.y=Math.PI/2;else if(r.stock===`tank`||r.stock===`stubby`||r.stock===`drop`)ue();else{M(C,.105,-.112,.21,.02),M(O,.209,-.109,.061,.022,.031);for(let e of[.007,.182,.193])M(w,e,-.112,.009,.022);N(w,.036,[[.001,-.101],[.016,-.1],[.016,-.185],[.007,-.222],[0,-.225]]),N(C,.026,[[.01,-.123],[.167,-.123],[.142,-.139],[.023,-.142],[.023,-.179],[.01,-.179]])}let e=[[.236,-.125],[.294,-.13],[.26,-.242],[.264,-.257],[.194,-.254],[.194,-.236]];if(a){N(w,.049,e),j(C,.229,-.253,.074,.012,.053,.005);for(let e of P){ie(.252,-.151,e*.026,.005);for(let t=0;t<9;t++)j(C,.25-t*.0026,-.173-t*.008,.042,.003,.002,.001,e*.026).rotation.x=-.18}}else N(w,.04,e,0,[[[.241,-.166],[.27,-.166],[.247,-.246],[.205,-.244]]]);y&&i.add(_),_.visible=r.mag===`extended`,x=_,N(C,.047,[[.335,-.135],[.401,-.138],[.408,-.213],[.432,-.281],[.367,-.302],[.345,-.224]]),y||(x=i,j(O,.369,-.147,.083,.042,.061,.008),x=_),j(w,.4,-.292,.079,.017,.055,.005).rotation.x=-.29;for(let e of P)for(let t=0;t<4;t++){let n=.35+.013*t;j(T,n,-.197,.005,.044,.003,.001,e*.024).rotation.x=-.1,j(T,n+.013,-.248,.005,.059,.003,.001,e*.024).rotation.x=-.32}x=i,r.mag===`drum`?(j(O,.369,-.15,.072,.044,.054,.006),M(C,.372,-.225,.055,.062),M(D,.399,-.225,.007,.054)):r.mag===`short`&&(j(O,.369,-.146,.076,.034,.052,.006),j(D,.369,-.165,.068,.012,.046,.003)),y&&(x=b,M(S(13053729),.36,-.136,.046,.0105),M(S(13083737,56),.334,-.136,.009,.011),x=i);let t=se(1450,1020,.202,-.076,254e-6,247e-6);N(O,.053,t([[1450,1156],[1492,1080],[1616,1048],[1710,988],[2196,983],[2265,1031],[2300,1234],[2222,1264],[1840,1278],[1780,1300],[1460,1285]]));for(let e of P)N(T,.002,t([[1520,1227],[1650,1034],[1934,1004],[1810,1092],[1804,1192],[1832,1250],[1548,1255]]),e*.027),ie(.228,-.124,e*.029);let n=a?.58:.655;M(C,(n+.39)/2,-.092,n-.39,.016),M(w,n-.036,-.092,.082,.023),M(C,a?.478:.527,-.137,a?.14:.19,.017);for(let e of[n-.066,n-.045,n-.005])M(O,e,-.092,.003,.024);me(n,-.092);let o=S(12886877,54);for(let e of P){a||N(C,.004,[[.217,-.122],[.266,-.073],[.31,-.076],[.285,-.126]],e*.028),j(w,.355,-.091,.093,.026,.004,.002,e*.027),M(o,.335,-.09,.036,.01).position.x=e*.026;for(let t of[.235,.28,.391])A(new _a(.005,.005,.003,10).rotateZ(Math.PI/2),T,t,-.119,e*.031)}if(!a&&r.edition!==`ts`)for(let e=0;e<3;e++){let t=.253+e*.023;A(new _a(.0105,.0105,.052,12),D,t,-.079,-.036),A(new _a(.011,.011,.009,12),o,t,-.109,-.036)}j(C,.341,-.063,.143,.008,.045);for(let e=0;e<14;e++)j(w,.278+e*.01,-.057,.006,.006,.04,.001);if(a&&r.optic===`open`){j(C,.289,-.052,.023,.006,.03,.002);for(let e of P)j(O,.289,-.045,.012,.011,.007,.002,e*.01);j(C,.546,-.056,.022,.028,.009,.002),M(o,.546,-.043,.013,.002)}else r.optic===`ghost`||r.optic===`open`?(j(O,.338,-.049,.08,.014,.044),j(C,.31,-.04,.031,.012,.036),A(new Uo(new Oa([[-.021,-.045],[-.021,-.008],[-.014,.002],[.014,.002],[.021,-.008],[.021,-.045]].map(([e,t])=>new V(e,t,-.365))),18,.0033,6),C,0,0)):fe(.34,-.056,-.019);if(x=g,a){he(w,[[.415,-.115,-.154,.025],[.424,-.102,-.162,.032],[.517,-.103,-.16,.032],[.538,-.11,-.155,.028]],.6);for(let e=0;e<13;e++)M(C,.425+e*.0085,-.131,.004,.033);M(O,.536,-.131,.012,.036),j(w,.485,-.168,.088,.024,.043,.009)}else{he(w,[[.415,-.111,-.153,.027],[.421,-.104,-.161,.033],[.438,-.106,-.159,.032],[.541,-.107,-.156,.031],[.569,-.104,-.161,.033],[.582,-.109,-.154,.029]],.65);for(let e of P){j(O,.518,-.104,.124,.025,.009,.004,e*.03);for(let t=0;t<8;t++)j(C,.465+t*.009,-.104,.005,.025,.006,.002,e*.036);for(let t=0;t<9;t++)j(C,.439+t*.014,-.143,.004,.022,.003,.001,e*.032).rotation.x=.45}j(C,.548,-.168,.012,.027,.038).rotation.x=-.22}de(.5,-.16)}else{if(ue(),h){N(O,.056,se(913,259,.221,-.092,-49e-5,38e-5)([[913,258],[891,295],[866,304],[850,345],[719,363],[712,394],[709,434],[519,442],[525,424],[540,409],[536,358],[504,325],[519,309],[715,285]]));for(let e of P)j(C,.374,-.123,.059,.028,.003,.003,e*.029),j(T,.328,-.117,.032,.005,.004,.001,e*.03).rotation.x=.12}else he(O,[[.213,-.086,-.114,.022],[.224,-.078,-.124,.03],[.251,-.076,-.133,.031],[.313,-.076,-.135,.03],[.33,-.078,-.139,.03],[.346,-.078,-.151,.029],[.407,-.081,-.158,.03],[.418,-.083,-.126,.026]],.29);if(!h){M(C,.319,-.088,.199,.031),j(T,.321,-.06,.192,.016,.044);for(let e=0;e<13;e++)j(C,.235+e*.014,-.049,.01,.009,.048,.002)}if(x=_,r.mag===`epm`)for(let e of P){j(T,.383,-.208,.021,.074,.002,.001,e*.023).rotation.x=-.14;for(let t=0;t<7;t++)j(w,.404+t*.002,-.181-t*.012,.019,.004,.003,.001,e*.023)}if(r.mag===`drum`){j(C,.378,-.175,.062,.055,.044,.004),M(C,.382,-.248,.058,.066),M(D,.411,-.248,.007,.056);for(let e of P)M(O,.412,-.248,.008,.018).position.x=e*.025}else if(p&&!s){let e=r.mag===`blue`?-.268:r.mag===`short`?-.225:r.mag===`extended`?-.335:-.29;N(r.mag===`blue`?S(6797789):C,.026,[[.362,-.148],[.394,-.15],[.404,e],[.372,e+.006]]),j(D,.388,e+.004,.034,.01,.028,.002).rotation.x=-.08}else if(r.mag===`short`)N(C,.042,[[.348,-.148],[.405,-.15],[.409,-.198],[.418,-.218],[.37,-.226],[.357,-.195]]),j(D,.392,-.221,.05,.01,.044,.002).rotation.x=-.15;else if(r.mag===`extended`){N(C,.042,[[.348,-.148],[.405,-.15],[.42,-.245],[.448,-.328],[.392,-.346],[.365,-.25]]),j(D,.418,-.336,.058,.016,.046,.003).rotation.x=-.25;for(let e of P)for(let t=0;t<5;t++)j(T,.386+t*.012,-.222-t*.018,.005,.045,.004,.002,e*.022).rotation.x=-.23}else{N(C,.042,[[.348,-.148],[.405,-.15],[.415,-.217],[.434,-.268],[.383,-.284],[.362,-.222]]);for(let e of P)for(let t=0;t<3;t++)j(T,.385+t*.012,-.207,.005,.079,.004,.002,e*.022).rotation.x=-.21}x=i;for(let e of P){for(let t of[.257,.315,.387])A(new _a(.005,.005,.004,12).rotateZ(Math.PI/2),T,t,-.115,e*.033);j(D,.295,-.095,.062,.006,.003,.001,e*.032),j(C,.373,-.153,.072,.009,.005,.002,e*.031),j(T,.324,-.121,.034,.006,.005,.002,e*.033).rotation.x=.16,!h&&!p&&r.optic===`open`&&j(C,.34,-.022,.044,.05,.012,.005,e*.031)}for(let e of P){for(let t of[.257,.315,.387])ie(t,-.115,e*.035);j(C,.288,-.119,.037,.009,.004,.002,e*.034).rotation.x=.32,j(O,.377,-.147,.068,.014,.004,.003,e*.032),h||(j(C,.357,-.087,.08,.023,.005,.002,e*.031),j(T,.355,-.085,.057,.012,.002,.001,e*.034),j(C,.375,-.084,.013,.009,.002,.001,e*.035))}if(h){D.map=Op,M(D,.402,-.084,.359,.023),M(C,.241,-.084,.042,.028),M(D,.216,-.084,.012,.027),M(C,.209,-.084,.005,.022),M(T,.206,-.084,.003,.016),M(O,.204,-.084,.003,.014);for(let e of[-.007,0,.007])j(E,.202,-.084,.002,.014,.002,.001,e).rotation.z=-.52;if(r.optic===`open`){let e=new Yr({color:14285920});for(let t of[-.011,.011,0]){let n=t?.244:.562;j(C,n,-.058,.026,.014,.011,.003,t),j(e,n,-.052,.027,.004,.005,.002,t)}}else fe(.33,-.066,-.064);pe=.676,M(C,.625,-.084,.1,.024);for(let e of[.58,.589,.659])M(w,e,-.084,.005,.025);M(te,.675,-.084,.002,.018),de(.46,-.107)}else if(p){if(r.optic===`open`)for(let e of[.265,.515]){let t=e<.4?-.05:s?-.067:-.083;j(C,e,t,.032,.008,.029,.002),j(T,e,(t-.043)/2,.013,-.04-t,.014,.002),j(C,e,-.036,.022,.016,.018,.002),j(D,e,-.027,.006,.008,.005,.001)}else fe(.335,-.045,-.003);if(oe?.guard){let e=s?.634:.565;M(C,(e+.41)/2,-.106,e-.41,.014),me(e,-.106),de(.477,-.14)}else if(s){M(C,.522,-.106,.226,.013);let e=Array.from({length:5},(e,t)=>{let n=.431+t*.036;return[[n,-.111],[n+.024,-.111],[n+.024,-.101],[n,-.101]]});for(let t of P){N(O,.005,[[.411,-.128],[.608,-.128],[.619,-.115],[.619,-.082],[.411,-.082]],t*.024,e);for(let e of[.422,.606])ie(e,-.117,t*.028,.003)}j(C,.514,-.13,.202,.008,.047,.002),j(O,.516,-.078,.206,.013,.046,.004);for(let e=0;e<14;e++)j(T,.423+e*.014,-.068,.009,.006,.038,.001);M(T,.623,-.106,.022,.016),me(.634,-.106),de(.561,-.131)}else{let e=Array.from({length:5},(e,t)=>Array.from({length:10},(e,n)=>{let r=n*Math.PI/5;return[.429+t*.024+.008*Math.cos(r),-.106+.009*Math.sin(r)]}));for(let t of P)N(O,.004,[[.409,-.127],[.542,-.127],[.542,-.084],[.409,-.084]],t*.022,e);for(let e of[-.083,-.129])j(C,.477,e,.136,.007,.046,.003);for(let e of[.414,.538])M(D,e,-.106,.007,.026);M(T,.495,-.106,.14,.014),me(.565,-.106),de(.47,-.131)}}else{if(r.optic===`open`?(A(new Uo(new Oa([[-.031,-.024],[-.03,.014],[-.022,.028],[0,.031],[.022,.028],[.03,.014],[.031,-.024]].map(([e,t])=>new V(e,t,-.34))),28,.006,10,!1),C,0,0),j(C,.34,-.038,.062,.019,.074),j(D,.308,-.038,.004,.004,.041)):fe(.335,-.045,0),M(D,.498,-.11,.178,.018,.014),oe?.guard||M(D,.425,-.11,.035,.032,.026),!oe?.guard){M(D,.515,-.11,.147,.019);for(let e of[.441,.572,.583])M(T,e,-.11,.003,.02)}M(T,.587,-.11,.012,.013),me(.593,-.11),de(.49,-.129)}}if(typeof document<`u`){let[t,n,r,a,s]=u?[`17 Gen4    AUSTRIA`,.445,-.098,.0226,.074]:c?[`MP5   A5`,.299,-.081,.0274,.057]:l?[`AA-12`,.276,-.113,.0377,.075]:d?[`JAG ARMS`,.353,-.119,.0278,.061]:f?[e,.358,-.092,o?.0225:.0195,.048]:m?[`2011`,.376,-.126,.022,.026]:[h?`ESG`:e,.385,-.129,.0318,.042],p=new Yr({map:Ap(t),transparent:!0,opacity:.65,depthWrite:!1});x=u?g:i;for(let e of P)A(new zo(s,s/6.4).rotateY(e*Math.PI/2),p,n,r,e*a);x=i}let _e={shell:`#`+O.color.getHexString(),accent:`#`+D.color.getHexString(),grip:`#`+w.color.getHexString(),finish:r.finish};function ve(e){e.accent&&oe?.paint(e.accent),e.shell&&O.color.set(e.shell),e.accent&&D.color.set(e.accent),e.grip&&w.color.set(e.grip),m&&!f&&!u&&(w.envMapIntensity=.55,w.metalness=.76,w.roughness=.3),e.tracer&&te.color.set(e.tracer);let t=e.finish??r.finish;for(let e of[O,D])e.envMapIntensity=.52,e.roughness=t===`gloss`?.28:t===`matte`?1:t===`anodized`?.46:.62,e.metalness=t===`matte`?.18:t===`anodized`?.87:.51,e===O&&(f||l)&&t!==`anodized`&&(e.metalness=.09,e.roughness=Math.min(1,e.roughness+.24))}ve(r);function ye(e,t=!1){if(d){g.position.z=.056*Math.sin(Math.PI*Nt.smoothstep(e,.065,.41));return}if(!m)return;let n=Nt.smoothstep(e,0,q.slideBack),r=t?0:Nt.smoothstep(e,q.slideBack,q.slideReturn);g.position.z=.032*(n-r)}let be=new V(0,f?-.092:p||c?-.106:m?-.098:d||l?-.092:h?-.084:-.11,-pe).multiply(i.scale).add(i.position),xe=op(e,r,b,g,i,m,y);return xe(1),{origin:be,group:i,slide:g,magazine:_,feed:b,defaults:_e,paint:ve,animate:ye,reload:xe}}var Mp=new Hn;Mp.background=new H(2106153);var Np=new nc(16775148,3.5);Np.position.set(3,4,-1);var Pp=new nc(12508415,3);Pp.position.set(-2,2,1),Mp.add(Np,Pp,new Ls(16777215,7963802,1.9));var Fp=new ec(-1,1,1,-1,.01,6),Ip=new Map,Lp=[];function Rp(){Lp.length=0}function zp(){Lp.shift()?.()}function Bp(e,t,n,r,i,a,o,s,c={}){let l=[`maskModel`,`jerseyStyle`,`headband`,`lensTint`].includes(o),u=JSON.stringify([i,Jd(Cp[i].name),o,s,l?{...r,...c,[o]:s}:a]),d=document.createElement(`canvas`);d.width=256,d.height=148;let f=d.getContext(`2d`),p=Ip.get(u);return p?f.drawImage(p,0,0):Lp.push(()=>{if(!d.isConnected)return;let p=e.getPixelRatio(),m=d.width/p,h=d.height/p,g=e.domElement;if(!(g.width<d.width||g.height<d.height)){e.setViewport(0,0,m,h),e.setScissor(0,0,m,h),e.setScissorTest(!0),e.clear();try{let p=(e,t,n,r,i)=>{Fp.left=-r/2,Fp.right=r/2,Fp.top=r*h/m/2,Fp.bottom=-Fp.top,Fp.position.set(e+(i?2:o===`maskModel`?1.65:.45),t+.2,n+(i?.14:2)),Fp.lookAt(e,t,n),Fp.updateProjectionMatrix()};if(l){n.setKit({...r,...c,[o]:s});let i=o===`jerseyStyle`;p(0,i?1.235:o===`headband`?1.685:o===`maskModel`?1.588:1.61,.06,i?.94:.64,!1);try{e.render(t,Fp)}finally{n.setKit(r)}}else{let n=Cp[i],r=jp(n,a),s=r.group;af(s),Mp.environment=t.environment,Mp.add(s);let c=new rr().setFromObject(s,!0),l=c.getCenter(new V),u=c.getSize(new V),d=`jumpShot`in n.profile&&!!n.profile.jumpShot,f={shroud:[.51,-.1,.27],magwell:[.378,-.157,.175],printedGrip:[.24,-.195,.245],muzzle:[-r.origin.z-.04,r.origin.y,.2],upper:[.415,-.092,.32],slideStyle:[.42,-.096,.28],barrel:[d?.47:.58,-.1,.19],bottle:[.13,-.215,.33],stock:[.205,-.155,.32],extension:[.17,-.11,.19],mag:d&&(a.mag===`hpa`||a.mag===`angled`)?[.325,-.3,.3]:[d?.33:.39,-.212,.38],optic:[.335,-.04,.2],under:[.46,-.14,.18],trigger:[d?.402:.31,-.14,.145]}[o];f?p(0,f[1],-f[0],f[2],!0):p(l.x,l.y,l.z,Math.max(u.z*1.12,u.y*1.96),!0),e.render(Mp,Fp),Mp.remove(s),Vp(s)}f.drawImage(g,0,g.height-d.height,d.width,d.height,0,0,d.width,d.height),Ip.size>=64&&Ip.delete(Ip.keys().next().value);let _=document.createElement(`canvas`);_.width=d.width,_.height=d.height,_.getContext(`2d`).drawImage(d,0,0),Ip.set(u,_)}finally{e.setScissorTest(!1),e.setViewport(0,0,g.width/p,g.height/p)}}}),d}function Vp(e){let t=new Set;e.traverse(e=>{if(e instanceof W){e.geometry.userData.sharedReplica||e.geometry.dispose(),e instanceof Mi&&e.dispose();for(let n of Array.isArray(e.material)?e.material:[e.material])t.add(n)}}),t.forEach(e=>e.dispose())}function Hp(e,t,n){let r=e*t*n**2,i=Math.min(r,512e4);return{floor:Math.min(i,Math.max(144e4,i*.72)),ceiling:i}}var Up=new WeakMap,Wp={vinyl:.26,solid:.065,panel:.014};function Gp(e,t){return Up.set(e,{radius:Wp[t],center:e.getCenter(new V),size:e.getSize(new V)}),e}function Kp(e){let t=Up.get(e),{size:n,radius:r}=t;return t.geometry??=new lp(n.x,n.y,n.z,r===Wp.vinyl?2:1,r)}function qp(e){let t=Kp(e).getAttribute(`position`),n=[],r=new V;for(let e=0;e<t.count;e+=3){let i=new V().fromBufferAttribute(t,e),a=new V().fromBufferAttribute(t,e+1),o=new V().fromBufferAttribute(t,e+2),s=new V().subVectors(a,i).cross(r.subVectors(o,i));n.push({a:i,b:a,c:o,normal:s,plane:s.dot(i)})}return n}var Jp=new Jr,Yp=new V;function Xp(e,t,n,r){let i=Up.get(t);if(!i)return r;let{radius:a,center:o}=i;if(Number(n.x<t.min.x+a||n.x>t.max.x-a)+Number(n.y<t.min.y+a||n.y>t.max.y-a)+Number(n.z<t.min.z+a||n.z>t.max.z-a)<2)return r;let s=i.faces??=qp(t);Jp.copy(e),Jp.origin.sub(o);for(let e of s)if(!(Jp.origin.dot(e.normal)<e.plane-1e-12||Jp.direction.dot(e.normal)>=0)&&Jp.intersectTriangle(e.a,e.b,e.c,!0,Yp))return Yp.distanceTo(Jp.origin);return 1/0}var Zp=[[0,-14,20,.4,6],[0,14,20,.4,6],[-10,0,.4,28,6],[10,0,.4,28,6]],Qp=[[-4,6,3,1,2.3],[3.8,6,3.6,1,1.18],[-6,1,1,4,2.4],[0,1,3,1,1.2],[5,0,1,4,2.4],[-3,-5,2,3,2.25],[3,-6,4,1,1.2],[0,-10,2,1,2.3]];function $p(e,t,n,r,i,a=i/2){return new rr().setFromCenterAndSize(new V(e,a,t),new V(n,i,r))}var em=[[-7.5,0,1,4.5,1.12],[7.5,0,1,4.5,1.12]];for(let e of[-1,1]){em.push([0,e*6.8,3.4,1.15,1.18]);for(let t of[-1,1])em.push([t*5.5,e*8,1.6,1.6,2.24],[t*7.5,e*4.6,2,1,1.17],[t*3.25,e*3,1.35,1.35,2.15])}var tm=[];for(let e of[-1,1])tm.push([e*4.5,e*7.9,5,1.35,2.45],[-e*5.7,e*6,1.45,5,1.2],[-e*1.7,e*4.7,3,1.3,2.1],[e*3.6,e*1.2,1.4,5.5,2.45],[e*7.5,-e*.9,2.4,1.35,1.15]);var nm=[[-2.05,0,1.35,1.95,1.28],[2.05,0,1.35,1.95,1.28],[-7.9,0,.95,4.4,1.15],[7.9,0,.95,4.4,1.15]];for(let e of[-1,1]){nm.push([0,e*7.1,3.1,1.1,1.18],[-4.3,e*3.1,1.5,1.25,2.25],[4.3,e*3.1,1.5,1.25,2.25]);for(let t of[-1,1])nm.push([t*6.4,e*8.2,1.45,1.65,2.3],[t*2.5,e*4.9,1.6,1.05,1.14],[t*7.6,e*4.5,1.85,.95,1.12])}var rm=[];for(let e of[-1,1]){rm.push([0,8.45*e,2.8,.2,1.18],[0,3.6*e,1.36,.2,2.16]);for(let t of[-1,1])rm.push([t*5.7,e*8.65,1.95,.2,2.18],[t*4.83,e*7.76,.2,1.6,1.16],[t*2.55,e*5.88,1.8,.2,1.14],[t*7.45,e*5.2,2,.2,1.15],[t*5.25,e*2.92,1.7,.2,2.12],[t*3.32,e*1.84,.2,2.15,1.18]);rm.push([e*1.77,0,.2,1.45,1.24],[e*7.82,0,.2,3.7,1.14])}function im(e){return e.map(([e,t,n,r,i])=>{let a=i>2?.2:.16;return[e,t,n<r?a:n,n<r?r:a,i]})}function am(e,t,n,r=0,i=`panel`){let a=t.map(([e,t,n,r,a])=>Gp($p(e,t,n,r,a),i)),o=[...Zp.map(([e,t,n,r,i])=>$p(e,t,n,r,i)),...a],s=n.map(([e,t])=>$p(e,t,.78,.16,.84,1.62)),c=[...o,...s],l=(e,t)=>e.map(e=>e.clone().expandByScalar(t)),u=l(c,.29),d=l(c,.09),f=[$p(0,0,20,28,.1,-.05),$p(0,0,20,28,.1,6)],p=[...c,...f],m=[...o,...f];return{name:e,style:i,barricades:a,solids:o,targets:s,center:new V(0,.5,r),obstacles:c,body:u,view:d,arenaBody:u.slice(0,o.length),arenaView:d.slice(0,o.length),surfaces:p,matchSurfaces:m,bounds:l(p,.018),matchBounds:l(m,.018)}}function om(e){let t=e*1664525+1013904223>>>0,n=()=>(t=t*1664525+1013904223>>>0)/4294967296,r=+(2.15+n()*.75).toFixed(2),i=+(1.15+n()*.45).toFixed(2),a=+(1.4+n()*.6).toFixed(2),o=n()>.45?1.24:2.1,s=[[-r,0,i,a,o],[r,0,i,a,o]];for(let e of[{xMin:2.3,xSpan:1.4,zMin:2.9,zSpan:1.2,w:1.35,d:1.15,h:1.15},{xMin:5.2,xSpan:1.5,zMin:3.1,zSpan:1.4,w:1.45,d:1.35,h:2.22},{xMin:4.8,xSpan:1.7,zMin:7.4,zSpan:1.2,w:1.55,d:1.25,h:2.22}]){let t=+(e.xMin+n()*e.xSpan).toFixed(2),r=+(e.zMin+n()*e.zSpan).toFixed(2);for(let n of[-1,1])for(let i of[-1,1])s.push([n*t,i*r,e.w,e.d,e.h])}let c=+(3.4+n()*1.4).toFixed(2),l=+(2.6+n()*1).toFixed(2);for(let e of[-1,1])s.push([0,e*6.9,l,1.05,1.18]);return s.push([-7.95,0,.95,c,1.15],[7.95,0,.95,c,1.15]),im(s)}var sm={realstrike:am(`Realstrike Arena`,im(rm),[[0,6],[4,4.6],[-4,4.6],[0,0],[6.8,-3],[-6.8,-3],[0,-6]]),cup:am(`SYG Turf Arena`,em,[[0,4],[-5,5],[5,5],[0,-2],[-6,-6],[6,-6],[0,-10]],0,`vinyl`),cqb:am(`Project N1`,im(nm),[[0,4.2],[-5.2,5.6],[5.2,5.6],[0,-2.6],[-5.5,-5.8],[5.5,-5.8],[0,-9.8]]),yard:am(`Tac City Yard`,tm,[[-3,8],[1,6],[7,4],[0,0],[-7,-4],[5,-6],[1,-10]],0,`solid`),arena:am(`Shoothouse 01`,Qp,[[0,-1],[4,4],[-2,2],[-8,-8],[8,-5],[3,-8],[-5,-11]],-1.25,`solid`)},cm=sm.arena,{solids:lm,barricades:um,targets:dm,surfaces:fm,matchSurfaces:pm,center:mm}=cm;function hm(e){cm=sm[e],{solids:lm,barricades:um,targets:dm,surfaces:fm,matchSurfaces:pm,center:mm}=cm}function gm(e){cm=am(`CQB Layout #`+String(e).padStart(2,`0`),om(e),sm.cup.targets.map(e=>{let t=e.getCenter(new V);return[t.x,t.z]})),{solids:lm,barricades:um,targets:dm,surfaces:fm,matchSurfaces:pm,center:mm}=cm}function _m(e,t){let n=e?1:-1;return new V((-6.2+t*1.15)*n,.5,12.85*n)}var vm=class{held=new Set;ammo;profile;nativeCapacity;reloadDuration=0;constructor(e=q){this.profile=e.jumpShot?{...e}:e,this.nativeCapacity=e.capacity,this.ammo=e.capacity}setMagazine(e){let t=this.profile.jumpShot&&ip(e)?q.capacity:this.nativeCapacity;t!==this.profile.capacity&&(this.profile.capacity=t,this.ammo=t,this.reloading=0)}lastShot=-1/0;ready=0;reloading=0;press(e,t){return e!==0&&e!==2||this.held.has(e)||(this.held.add(e),!this.ammo||this.reloading||t<this.ready)?!1:(this.lastShot=t,this.ammo--,this.ready=t+(this.profile.cooldown??q.cooldown),!0)}pattern(e,t=Math.random){let n=[e],r=(this.profile.pellets??1)-1;if(!r)return n;let i=new V(0,1,0).cross(e);i.lengthSq()<1e-8&&i.set(1,0,0),i.normalize();let a=2*Math.PI/r,o=t()*a;for(let s=0;s<r;s++){let r=o+(s+t()*.3)*a,c=i.clone().applyAxisAngle(e,r);n.push(e.clone().addScaledVector(c,.009+.009*t()).normalize())}return n}reload(e,t=1){this.reloading||this.ammo>=this.profile.capacity||(this.reloadDuration=this.profile.reload/t,this.reloading=e+this.reloadDuration)}reloadProgress(e){return this.reloading?Math.max(0,Math.min(1,1-(this.reloading-e)/this.reloadDuration)):1}update(e){this.reloading&&e>=this.reloading&&(this.reloading=0,this.ammo=this.profile.capacity)}},ym=new Jr,bm=new V;function xm(e,t,n){let r=Math.min(e.x,t.x),i=Math.max(e.x,t.x),a=Math.min(e.y,t.y),o=Math.max(e.y,t.y),s=Math.min(e.z,t.z),c=Math.max(e.z,t.z);ym.origin.copy(e);let l=ym.direction.subVectors(t,e).length();if(!l)return!1;ym.direction.multiplyScalar(1/l);for(let t of n){if(t.max.x<r||t.min.x>i||t.max.z<s||t.min.z>c||t.max.y<a||t.min.y>o||!ym.intersectBox(t,bm))continue;let n=bm.distanceTo(e);if(n<=l&&Xp(ym,t,bm,n)<=l)return!0}return!1}function Sm(e,t,n,r=cm.obstacles){ym.set(e,t);let i;for(let t of r){if(!ym.intersectBox(t,bm))continue;let r=bm.distanceTo(e);if(r>n)continue;let a=Xp(ym,t,bm,r);a<=n&&(n=a,i=t)}return{hit:i,distance:n}}var Cm=class{practice=!0;position=new V(0,q.eye,11);velocity=new V;eye=new V;yaw=0;pitch=0;lean=0;aim=0;prone=!1;overCover=0;overLift=0;overHold=0;overTargetLift=0;stayLow=!1;crouching=!1;slideLeft=0;jumpLeft=0;peak=0;popping=!1;pop=0;stanceVelocity=0;wish=new V;side=new V;coverRay=new Jr;coverPoint=new V;coverDir=new V;nearbyCover(){let{x:e,z:t}=this.position;return um.find(n=>Math.hypot(Math.max(n.min.x-e,0,e-n.max.x),Math.max(n.min.z-t,0,t-n.max.z))<=q.jumpShotReach)}overCoverBarrier(){if(this.prone||this.slideLeft>0||this.jumpLeft>0||this.popping||this.pop>=.25||this.pitch<=-.35||this.pitch>=.75)return;let{x:e,z:t}=this.position,n=this.eye.y;this.coverDir.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.coverRay.set(this.eye,this.coverDir);let r,i=1/0;for(let a of um){if(a.max.y<=n+.02||a.max.y>n+q.overCoverReach||Math.hypot(Math.max(a.min.x-e,0,e-a.max.x),Math.max(a.min.z-t,0,t-a.max.z))>q.overCoverRange||!this.coverRay.intersectBox(a,this.coverPoint))continue;let o=this.coverPoint.distanceTo(this.eye);o<=1.1&&o<i&&(i=o,r=a)}return r}triggerOverCover(e=q.overCoverHold,t){let n=this.overCoverBarrier();return!n||t&&(!t.intersectBox(n,this.coverPoint)||!Number.isFinite(Xp(t,n,this.coverPoint,this.coverPoint.distanceTo(t.origin))))?0:(this.overHold=e,this.overTargetLift=Math.min(.42,Math.max(.16,n.max.y+q.overCoverClearance-this.eye.y)),this.overTargetLift)}cancelOverCover(e=!1){this.overHold=this.overTargetLift=0,e&&(this.overCover=this.overLift=0)}coverAction(e,t){if(!e.ammo||e.reloading||t<e.ready||this.prone||this.slideLeft||this.jumpLeft||this.popping)return;let n=this.nearbyCover();if(n){if(n.max.y<q.eye)return this.crouching?{label:`POT SHOT`,peak:q.eye}:void 0;if(e.profile.jumpShot)return{label:`JUMP SHOT`,peak:n.max.y+.46}}}beginJumpShot(e,t){let n=this.coverAction(e,t);if(n){if(this.cancelOverCover(),this.velocity.set(0,0,0),n.label===`POT SHOT`){this.popping=!0;return}this.jumpLeft=q.jumpShotTime,this.peak=n.peak}}cancelCoverAction(){this.jumpLeft=this.pop=0,this.popping=!1,this.cancelOverCover(!0)}toggleProne(){this.jumpLeft||this.popping||(this.pop=0,this.stayLow=!1,this.prone=!this.prone,this.slideLeft=0,this.cancelOverCover())}movementPress(e,t){if(e===`KeyZ`)return this.toggleProne();(e===`KeyC`||e===`ControlLeft`||e===`ControlRight`)&&(this.stayLow=this.prone,this.prone=!1,!this.stayLow&&(t.has(`ShiftLeft`)||t.has(`ShiftRight`))&&this.beginSlide()),(e===`ShiftLeft`||e===`ShiftRight`)&&this.low(t)&&this.beginSlide(this.moveDirection(t))}low(e){return this.stayLow||e.has(`ControlLeft`)||e.has(`ControlRight`)||e.has(`KeyC`)}moveDirection(e){let t=Number(e.has(`KeyD`))-Number(e.has(`KeyA`)),n=Number(e.has(`KeyS`))-Number(e.has(`KeyW`)),r=Math.cos(this.yaw),i=Math.sin(this.yaw);return this.wish.set(t*r+n*i,0,n*r-t*i).normalize()}beginSlide(e){if(!(this.jumpLeft||this.popping||this.prone||this.slideLeft>0)){if(e){if(!e.lengthSq())return;this.velocity.copy(e)}else if(this.velocity.length()<q.sprint*.75)return;this.pop=0,this.cancelOverCover(),this.slideLeft=q.slideTime,this.velocity.setLength(q.slideSpeed)}}step(e,t,n=q.aimTime,r=!1){let i=e=>Number(t.has(e));this.popping&&!this.low(t)&&(this.stayLow=!0),t.has(`Space`)||(this.popping=!1),this.pop=Math.max(0,Math.min(1,this.pop+e*(this.popping?9:-11)));let a=this.low(t);this.crouching=a;let o=Math.cos(this.yaw),s=Math.sin(this.yaw),c=this.jumpLeft>0,l=q.jumpShotTime/2;if(this.jumpLeft=Math.max(0,this.jumpLeft-e),c||this.popping)this.velocity.set(0,0,0);else if(this.slideLeft>0){this.slideLeft=Math.max(0,this.slideLeft-e);let t=this.slideLeft/q.slideTime,n=t*t*(3-2*t);this.velocity.setLength(q.crouch+(q.slideSpeed-q.crouch)*n)}else{let n=i(`ShiftLeft`)||i(`ShiftRight`),r=this.prone?q.walk*q.proneFactor:a?q.crouch:n?q.sprint:q.walk,o=this.moveDirection(t).multiplyScalar(r),s=o.dot(this.velocity)<0?q.braking*1.35:o.lengthSq()?q.acceleration:q.braking;this.velocity.add(o.sub(this.velocity).clampLength(0,e*s))}let u=this.position;for(let t of[`x`,`z`]){let n=t===`x`?`z`:`x`;u[t]+=this.velocity[t]*e;for(let e of this.practice?cm.body:cm.arenaBody)u[n]<=e.min[n]||u[n]>=e.max[n]||u[t]<=e.min[t]||u[t]>=e.max[t]||(u[t]=this.velocity[t]>0?e.min[t]:e.max[t],this.velocity[t]=0,this.slideLeft=0)}let d=1-Math.exp(-e*20),f=this.prone?q.proneEye:this.slideLeft>0?q.slideEye:a?q.lowEye:q.eye,p=this.slideLeft?q.stanceSpeed*1.25:q.stanceSpeed,m=Math.exp(-p*e),h=u.y-f,g=this.stanceVelocity+p*h;u.y=f+(h+g*e)*m,this.stanceVelocity=(this.stanceVelocity-p*g*e)*m;let _=this.pop*this.pop*(3-2*this.pop),v=c?(this.peak-u.y)*(1-(this.jumpLeft/l-1)**2):(q.eye-u.y)*_;this.lean+=(i(`KeyE`)-i(`KeyQ`)-this.lean)*d,this.side.set(o,0,-s).multiplyScalar(Math.sign(this.lean)),this.eye.copy(u),this.eye.y+=v;let y=Sm(this.eye,this.side,Math.abs(this.lean)*q.lean,this.practice?cm.view:cm.arenaView).distance;if(this.eye.addScaledVector(this.side,y),this.overHold>0||r&&this.overCover>.15){let t=this.overCoverBarrier();t?(this.overTargetLift=Math.min(.42,Math.max(.16,t.max.y+q.overCoverClearance-this.eye.y)),r&&(this.overHold=Math.max(this.overHold,.42)),this.overHold=Math.max(0,this.overHold-e)):this.overHold=this.overTargetLift=0}let b=this.overHold>0,x=1-Math.exp(-e*(b?32:9));this.overCover+=(+!!b-this.overCover)*x,this.overLift+=((b?this.overTargetLift:0)-this.overLift)*x;let S=t.has(`KeyF`)||t.has(`Mouse4`);this.aim=Math.max(0,Math.min(1,this.aim+(S?e:-e)/n))}},wm=[[0,-1],[.69,-.95],[.86,-.72],[1,.46],[.95,.79],[.72,.97],[0,1]];function Tm(e,t){let n=new Nn,r=new Nn,i=1449253,a=1976371,o=2239542,s=3293005,c=t?932690:3874582,l=t?7137535:16751943,u=15660799,d=[];function f(e,t,n,r,i,a,o,s,c){let l=new Mn;return d.push({node:l,color:new H(t),role:c}),l.scale.set(a,o,s),l.position.set(n,r,i),e.add(l),l}n.add(r),f(r,a,0,1.44,0,.089,.088,.09),f(r,e,0,1.305,0,.231,.151,.139,`jersey`),f(r,e,0,1.14,0,.188,.16,.122,`jersey`),f(r,i,0,.916,0,.195,.124,.129),f(r,o,0,.995,0,.209,.054,.145),f(r,s,0,1.01,.135,.054,.034,.014,`pad`),f(r,e,0,1.42,0,.119,.022,.105,`trim`);for(let t of[-1,1]){f(r,a,t*.18,1.182,0,.034,.163,.084).rotation.z=-t*.16,f(r,o,t*.13,.987,.121,.041,.07,.034).rotation.y=t*.48,f(r,e,t*.13,1.014,.149,.033,.012,.01,`trim`).rotation.y=t*.48;for(let n of[-1,1])f(r,u,t*.05,1.333,n*.131,.058,.014,.008).rotation.z=t*.33,f(r,e,t*.05,1.286,n*.137,.059,.012,.008,`trim`).rotation.z=t*.33;f(r,o,t*.087,1.22,-.122,.019,.17,.018).rotation.z=-t*.23}f(r,i,0,1.125,-.157,.064,.146,.063),f(r,s,0,1.11,-.157,.066,.05,.066,`pad`),f(r,e,0,1.111,-.157,.068,.015,.068,`trim`),f(r,9807796,0,1.275,-.157,.026,.025,.026);let p=new Nn;r.add(p),p.position.set(0,1.61,0),f(p,i,0,.012,-.018,.122,.149,.137,`mask`),f(p,e,0,.092,-.014,.13,.04,.148,`headband`),f(p,i,0,-.068,.074,.114,.077,.093,`mask`),f(p,o,0,.003,.063,.146,.071,.115,`mask`),f(p,c,0,.012,.077,.142,.054,.113,`visor`),f(p,l,0,.064,.095,.124,.009,.068,`trim`),f(p,u,.038,.033,.183,.047,.006,.006).rotation.z=.09;for(let t of[-1,1]){f(p,s,t*.123,-.008,-.005,.023,.064,.055,`pad`),f(p,e,t*.143,0,0,.008,.021,.022,`trim`),f(p,e,t*.03,.018,-.157,.019,.09,.009,`headband`).rotation.z=t*.36,f(p,e,t*.098,-.067,.097,.018,.011,.053,`trim`).rotation.y=-t*.52;for(let e=0;e<3;e++){let n=f(p,462098,t*(.015+.023*e),-.083,.165-.005*e,.006,.024,.005);n.rotation.z=-t*.28}}let m=[-1,1].map(t=>{let n=new Nn,o=new Nn,c=new Nn;return n.position.set(t*.228,1.355,0),r.add(n,o,c),f(n,e,0,-.116,0,.086,.177,.089,`jersey`),f(n,u,0,-.124,0,.087,.016,.09),f(n,e,0,-.165,0,.084,.013,.087,`trim`),f(o,a,0,-.125,0,.061,.152,.067),f(o,s,0,0,0,.074,.075,.079,`pad`),f(o,e,0,-.19,0,.063,.017,.069,`trim`),f(o,i,0,-.244,0,.055,.035,.06,`glove`),f(c,i,0,0,0,.05,.057,.051,`glove`),f(c,s,t*.035,0,0,.023,.042,.045,`pad`),{shoulder:n,elbow:o,palm:c,fingers:f(c,i,0,-.054,0,.044,.038,.024,`glove`),side:t}}),h=new Nn;r.add(h),f(h,i,0,.005,.02,.032,.038,.14),f(h,s,0,.052,.01,.022,.02,.035),f(h,o,0,-.018,-.16,.022,.022,.09).rotation.x=.24,f(h,i,0,-.055,-.25,.024,.06,.02),f(h,i,0,-.085,-.03,.022,.065,.026),f(h,s,0,-.095,.09,.022,.075,.032),f(h,a,0,.01,.24,.021,.022,.12),f(h,i,0,.01,.39,.022,.022,.075),f(h,e,0,.01,.33,.024,.024,.012,`trim`);let g=[-1,1].map(t=>{let r=new Nn,c=new Nn;r.position.set(t*.13,.92,0),f(r,a,0,-.21,0,.098,.25,.107),f(r,s,t*.077,-.18,.01,.041,.087,.085),c.position.y=-.425,r.add(c),f(c,a,0,-.21,0,.078,.22,.094),f(c,s,0,0,.085,.076,.092,.048,`pad`),f(c,e,0,.038,.128,.058,.014,.012,`trim`),f(c,o,0,-.108,0,.082,.024,.096),f(c,e,0,-.328,0,.073,.018,.086,`trim`);let l=new Nn;return l.position.y=-.425,c.add(l),f(l,i,0,.008,.038,.084,.056,.135),f(l,u,0,-.036,.046,.088,.022,.142),f(l,e,t*.071,.017,.052,.011,.014,.063,`trim`).rotation.x=.26,n.add(r),{leg:r,knee:c,shoe:l}});for(let{node:e}of d)m.some(t=>t.fingers===e)||(e.updateMatrix(),e.matrixAutoUpdate=!1);return{root:n,body:r,head:p,arms:m,replica:h,legs:g,parts:d}}var Em=new Pt,Dm=new V(0,-1,0),Om=new V,km=new V;function Am(e,t,n){Om.subVectors(t.position,e.position),e.scale.y=Om.length()/n,e.quaternion.setFromUnitVectors(Dm,Om.normalize())}function jm(e,t,n){let{root:r,body:i,head:a,arms:o,replica:s,legs:c}=e,l=n!==void 0;r.position.set(t.position.x,0,t.position.z),r.rotation.y=t.yaw;let u=l?Nt.smoothstep(n,0,.32):0,d=Nt.clamp((1.62-t.eye.y)/.86,0,1),f=l?0:d*(t.slideMix??Number(!!t.sliding)),p=Math.sin(t.breath??0),m=t.shotAge===void 0?0:Math.exp(-t.shotAge*18)*Math.sin(t.shotAge*36),h=t.lean??0,g=Nt.smoothstep(.67-t.eye.y,0,.29),_=(t.gait??Number(t.moving))*(1-d),v=t.strafe??0,y=t.forward??1,b=(t.eye.x-t.position.x)*Math.cos(t.yaw)-(t.eye.z-t.position.z)*Math.sin(t.yaw),x=l?0:_,S=Math.sin(t.stride)*_,C=Math.cos(2*t.stride)*_*(l?.017:.03);i.rotation.x=Nt.lerp(.42*(d-f)-.34*f+.14*x*y+.055*(1-u),1.3,g),i.rotation.y=.084*S+.17*v*x,i.rotation.z=.025*S-h*.13+.22*f-.1*v*x-Math.asin(Nt.clamp(b/.7,-.8,.8)),a.rotation.set(-i.rotation.x*.87,-i.rotation.y*.8,-i.rotation.z*.45),i.position.copy(a.position).applyQuaternion(i.quaternion).negate(),i.position.add(Om.set(b+.025*S+h*.105,t.eye.y+C+p*.006*(1-_),0)),km.set(0,.91,0).applyQuaternion(i.quaternion).add(i.position),km.y=Math.max(.16,km.y),s.position.set(-.29*u+h*.045,1.35-.43*u+.17*g+.018*m+.006*p*(1-_),.343-.19*u-.032*m-.21*g),s.rotation.set(.78*u+.035*x*Math.sin(2*t.stride)-.24*m-i.rotation.x*.86,-i.rotation.y,.18*f+h*.12),Em.copy(i.quaternion).invert();for(let{shoulder:e,elbow:t,palm:n,fingers:r,side:a}of o){let o=a>0?u:0;n.position.set(a*.025,-.065,a>0?.145:-.035).applyQuaternion(s.quaternion).add(s.position).lerp(Om.set(.33,1.921,.046),o),t.position.set(a*(.328+.037*x),1.099+.025*S*a+.18*g,.125+.042*a).lerp(Om.set(a*.307,a>0?1.64:1.096,a>0?.046:.067+.072*S),u);for(let e of[t,n])Om.copy(e.position).applyQuaternion(i.quaternion).add(i.position),Om.y<.09&&(Om.y=.09,e.position.copy(Om.sub(i.position)).applyQuaternion(Em));Am(e,t,.285),Am(t,n,.273),n.rotation.x=.4*(1-u)+o*Math.PI,r.scale.y=.024+.038*o}c.forEach(({leg:e,knee:n,shoe:r},i)=>{let a=t.stride+i*Math.PI,o=Math.sin(a)*_*(l?.255:.36),s=Nt.lerp(o*y+(i?-.16:.52)*f,-.82,g),c=(i?1:-1)*(.053+.074*d)+o*v,u=Math.max(0,Math.cos(a))*_*(l?.08:.145)+(i?.06:.02)*f,p=Math.max(.04,Math.min(.85+Math.max(0,km.y-.92)*Math.min(1,Math.abs(b)*4),km.y-.07-u)),m=Math.hypot(p,c),h=Math.hypot(m,s),x=Math.acos(Math.min(1,h/.85));e.scale.y=Math.max(1,h/.85);let S=-Math.atan2(s,m);e.position.copy(km),e.position.x+=i?.103:-.103,e.rotation.set(S-x,0,Math.atan2(c,p),`ZXY`),n.rotation.x=2*x,r.rotation.set(-S-x+u*1.4+.95*g,0,-e.rotation.z,`XYZ`)}),r.updateMatrixWorld()}var Mm=[];for(let e=1;e<wm.length;e++){let[t,n]=wm[e-1],[r,i]=wm[e],a=(r-t)/(i-n),o=Math.cos(Math.PI/10);for(let e=0;e<10;e++){let r=(e+.5)*2*Math.PI/10;Mm.push(Object.assign(new V(Math.sin(r),-a*o,Math.cos(r)),{limit:(t-a*n)*o}))}}var Nm=new an,Pm=new V,Fm=new V;function Im(e,t,n){Nm.copy(t).invert(),Pm.copy(e.origin).applyMatrix4(Nm);let r=Nm.elements,{x:i,y:a,z:o}=e.direction;Fm.set(r[0]*i+r[4]*a+r[8]*o,r[1]*i+r[5]*a+r[9]*o,r[2]*i+r[6]*a+r[10]*o);let s=0,c=n;for(let e of Mm){let t=e.limit-Pm.dot(e),n=Fm.dot(e);if(n>0)c=Math.min(c,t/n);else if(n<0)s=Math.max(s,t/n);else if(t<0)return 1/0;if(s>c)return 1/0}return s}var Lm=Math.max(...wm.map(([e,t])=>Math.hypot(e,t))),Rm=Tm(0,!1),zm=Rm.parts.filter(e=>e.node.parent!==Rm.replica),Bm=new V,Vm=new V;function Hm(e,t,n){jm(Rm,e);let r=1/0;for(let{node:e}of zm){let i=e.matrixWorld;Bm.setFromMatrixPosition(i);let a=Lm*i.getMaxScaleOnAxis(),o=Math.min(n,r,Math.max(0,Vm.subVectors(Bm,t.origin).dot(t.direction)));if(!(t.at(o,Vm).distanceToSquared(Bm)>a*a)&&(r=Math.min(r,Im(t,i,Math.min(n,r))),r===0))break}return r}function Um(e){let t=e<3?-1:1;return{x:[0,-3.5,3.5][e%3],z:t*11.75,yaw:t<0?Math.PI:0}}function Wm(e){return{position:new V(e[0],0,e[1]),eye:new V(e[2],e[3],e[4]),yaw:e[5]+Math.PI,stride:e[6],moving:!!e[7],sliding:!!e[8],forward:e[9],strafe:e[10]}}var Gm=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite),Km=class{board;constructor(e=10){this.board={seats:[,,,,,,].fill(null),score:[0,0],limit:e,restart:0}}join(){let e=this.board.seats,t=e.slice(0,3).filter(Boolean).length,n=e.slice(3).filter(Boolean).length,r=e.indexOf(null,n<=t?3:0);return r>=0&&(e[r]={pose:null,out:0,life:0}),r}move(e,t,n){let r=this.board.seats[e];if(!(!r||r.life!==t||r.out||this.board.restart)){if(n===null){r.pose=null;return}!Gm(n,11)||Math.abs(n[0])>10||Math.abs(n[1])>14||n[3]<.2||n[3]>3||Math.hypot(n[0]-n[2],n[1]-n[4])>.55||Math.abs(n[9])>1.01||Math.abs(n[10])>1.01||(r.pose=n)}}tick(e){this.board.restart&&(this.board.restart=Math.max(0,this.board.restart-e),this.board.restart||(this.board.score=[0,0]));for(let t of this.board.seats)t?.out&&(t.out=Math.max(0,t.out-e),t.out||t.life++)}fire(e,t,n){let{seats:r,score:i,limit:a}=this.board,o=r[e];if(!o?.pose||o.life!==t||o.out||this.board.restart||!Gm(n?.from,3)||!Gm(n?.dir,3))return;let s=new Jr(new V().fromArray(n.from),new V().fromArray(n.dir));if(s.origin.distanceTo(Wm(o.pose).eye)>.55||Math.abs(s.direction.length()-1)>.001)return;s.direction.normalize();let{distance:c}=Sm(s.origin,s.direction,40,pm),l=-1;for(let[t,n]of r.entries()){if(!n?.pose||n.out||t<3==e<3)continue;let r=Hm(Wm(n.pose),s,c);r<c&&(l=t,c=r)}if(l>=0){let t=r[l];if(t.pose=null,t.out=3,++i[e<3?0:1]>=a){this.board.restart=4;for(let e of r)e&&(e.pose=null,e.out=4)}}return{slot:e,from:n.from,end:s.at(c,new V).toArray(),victim:l}}},qm={match:`Tag all three orange opponents. Your two teammates wear teal. One hit puts you out.`,flag:`Touch the yellow flag and cross the orange end line, or tag all opponents. Tags drop the flag.`,hill:`Hold the yellow circle for 6 seconds total. Contested time pauses. Respawn in 3 seconds.`},Jm={easy:{reaction:.62,error:1.5,speed:.84,interval:.32},normal:{reaction:.39,error:1,speed:1,interval:.22},hard:{reaction:.24,error:.72,speed:1.12,interval:.15}},Ym=1.65,Xm=11.5,Zm=[],Qm=new V,$m=new Jr,eh=new V;function th(e,t,n=lm){return!xm(e,t,n)}var nh=[],rh=[],ih=Array.from({length:4},()=>({goal:new V(NaN,0,0),exits:[],finish:new Float64Array})),ah=0,oh;function sh(){if(oh!==lm){oh=lm,Zm=lm.map(e=>e.clone().expandByScalar(.28)),nh.length=0;for(let{min:e,max:t}of um){let n=[e.x-.55,t.x+.55];t.x-e.x>1.8?n.push(e.x+.45,t.x-.45):n.push((e.x+t.x)/2);for(let r of[e.z-.55,t.z+.55])for(let e of n){let t=new V(e,.5,r);Zm.some(e=>e.containsPoint(t))||nh.push(t)}}for(let e of ih)e.goal.x=NaN,e.finish=new Float64Array(nh.length);rh=nh.map(e=>nh.map(t=>th(e,t,Zm)?e.distanceTo(t):1/0));for(let e=0;e<nh.length;e++)for(let t of rh)if(Number.isFinite(t[e]))for(let n=0;n<nh.length;n++)t[n]=Math.min(t[n],t[e]+rh[e][n])}}function ch(e,t){if(th(e,t,Zm))return t;let n=ih.find(e=>e.goal.equals(t));if(!n){n=ih[ah++%ih.length],n.goal.copy(t),n.exits.length=0;for(let e=0;e<nh.length;e++)n.finish[e]=nh[e].distanceTo(t),th(nh[e],t,Zm)&&n.exits.push(e)}let{finish:r,exits:i}=n,a=1/0,o=e;for(let t=0;t<nh.length;t++){let n=nh[t],s=n.distanceTo(e);if(!(s<.01||s+r[t]>a||!th(e,n,Zm)))for(let e of i){let i=s+r[e]+rh[t][e];i<a&&(a=i,o=n)}}return o}var lh=class{position;eye;yaw;stride=0;moving=!1;age=0;goal;next;constructor(e,t,n,r,i){this.position=e.clone().setY(.5),this.eye=e.clone().setY(t),this.yaw=n,this.goal=_m(r,i),this.next=ch(this.position,this.goal)}step(e){if(this.age+=e,this.eye.y=Nt.damp(this.eye.y,q.eye,10,e),this.age<.32)return;let t=this.position.distanceTo(this.next);this.moving=t>.001;let n=(this.moving?Math.atan2(this.next.x-this.position.x,this.next.z-this.position.z):Math.atan2(-this.position.x,-this.position.z))-this.yaw;if(this.yaw+=Nt.clamp(Math.atan2(Math.sin(n),Math.cos(n)),-6*e,6*e),!this.moving)return;let r=Math.min(t,2.45*e*Nt.smoothstep(this.age,.32,.74));this.position.lerp(this.next,r/t),this.eye.x=this.position.x,this.eye.z=this.position.z,this.stride+=r*3.65,t-r<=.001&&this.next!==this.goal&&(this.next=ch(this.position,this.goal))}};function uh(e){let{x:t,y:n,z:r}=e.eye,i=n<.68?2:1.22;e.bounds.min.set(t-i,0,r-i),e.bounds.max.set(t+i,n+.32,r+i)}var dh=class{position=new V;eye=new V;bounds=new rr;alive=!0;yaw=0;stride=0;moving=!1;gait=0;slideMix=0;forward=1;strafe=0;sliding=!1;shotAge=1;breath=0;lean=0;friendly;lane;breakout;destination=new V;lastSeen=new V;aim=new V;focus;peek=new V;sight=new Map;sees(e){let t=this.sight.get(e);return t||(t={from:new V(NaN,0,0),to:new V,field:lm,visible:!1},this.sight.set(e,t)),(t.field!==lm||!t.from.equals(this.eye)||!t.to.equals(e.eye))&&(t.field=lm,t.visible=th(t.from.copy(this.eye),t.to.copy(e.eye))),t.visible}exposed=0;wait=0;cooldown;hide=0;burst=0;unseen=0;pressured=!1;slide=0;canSlide=!1;running=!1;carrying=!1;reroute=0;constructor(e,t){this.friendly=t,this.lane=e,this.breath=(e+1)*1.4,this.cooldown=2.15+(e+1)*.34;let n=t?1:-1;this.yaw=t?Math.PI:0,cm===sm.arena?this.position.set(e*(t?3:4),.5,n*(t?10:12)):this.position.set(e*3.5,.5,n*11),cm===sm.cup&&e===1?this.breakout=new V(7.5,.5,n*5.65):cm===sm.cqb&&e===1&&(this.breakout=new V(7.6,.5,n*6.4)),this.destination.copy(this.position),this.lastSeen.set(0,q.eye,-n*11),this.eye.copy(this.position).y=q.eye,uh(this)}choose(e,t,n){(n||this.pressured||this.breakout&&this.position.distanceTo(this.breakout)<.05)&&(this.breakout=void 0),this.running=!!n;let r=n??this.breakout;if(r)this.destination.copy(ch(this.position,r)),this.wait=.06;else{let n=-1/0,r=this.peek,i=this.pressured||this.burst>0;for(let a of nh){let o=a.distanceTo(this.position);if(o<.7||o>11||!th(this.position,a,Zm)||e.some(e=>e!==this&&e.friendly===this.friendly&&e.alive&&a.distanceTo(e.destination)<1.9))continue;r.copy(a).y=q.eye;let s=th(r,this.lastSeen);r.y=.94;let c=!th(r,this.lastSeen),l=a.distanceTo(this.lastSeen),u=(a.x*this.lane>0?2:0)+(s===i?0:4)+(c?1.6:0)-Math.abs(l-(this.lane<0?5:9))*.68-o*.14+t()*(this.unseen>3?9:3);u>n&&(n=u,this.destination.copy(a))}this.wait=.35+t()*.65}this.canSlide=this.destination.distanceTo(this.position)>3,this.pressured=!1,this.burst=0}nearMiss(){if(this.moving||this.hide>0||this.pressured)return;this.pressured=!0,this.wait=Math.min(this.wait,.18);let e=this.peek.copy(this.eye);e.y=.94,th(e,this.lastSeen)||(this.hide=.4)}step(e,t,n,r,i,a,o){let s=typeof r==`string`?Jm[r]:r;this.cooldown-=e,this.hide-=e,this.slide-=e,this.wait-=e,this.shotAge+=e,this.breath+=e*2.1;let c=this.carrying!==(this===o);this.carrying=this===o,this.reroute-=e;let l=a&&o&&!this.carrying&&this.reroute<=0;(c||l||this.running!==!!a||!this.moving&&this.hide<=0&&this.wait<=0&&(!a||this.position.distanceTo(a)>.05))&&(this.choose(n,i,a),this.reroute=.4);let u=this.destination.distanceTo(this.position);this.moving=u>.001;let d=Math.cos(this.yaw),f=Math.sin(this.yaw);if(this.moving){let t=this.running?this.carrying?5.2:5.65:this.lane<0?6.1:5,n=Math.min(u,e*t*s.speed);u<=2.2&&this.canSlide&&!this.running&&(this.slide=.48,this.canSlide=!1);let r=(this.destination.x-this.position.x)/u,i=(this.destination.z-this.position.z)/u;this.forward=Nt.damp(this.forward,r*f+i*d,18,e),this.strafe=Nt.damp(this.strafe,r*d-i*f,18,e),this.position.lerp(this.destination,n/u),this.stride+=n*2.25}let{x:p,z:m}=this.position;this.sliding=this.slide>0,this.slideMix=Nt.damp(this.slideMix,Number(this.sliding),18,e),this.gait=Nt.damp(this.gait,Number(this.moving&&!this.sliding),16,e);let h=this.slide>0?.76:this.hide>0?.94:q.eye;this.eye.set(p,Nt.damp(this.eye.y,h,23,e),m),uh(this);let g,_=1/0;for(let e of t){if(!e.alive||e.friendly===this.friendly)continue;let t=this.eye.distanceTo(e.eye),n=e.eye.x-p,r=e.eye.z-m,i=n*f+r*d;if(t>3&&i<0&&i*i*16>n*n+r*r)continue;let a=t-(e===o?12:0)-(e===this.focus?3:0);a<_&&this.sees(e)&&(g=e,_=a)}this.unseen=g?0:this.unseen+e,g&&this.lastSeen.copy(g.eye),this.focus!==g&&(this.focus=g,this.exposed=0);let v=Math.atan2(this.lastSeen.x-p,this.lastSeen.z-m)+(this.unseen>2?Math.sin(this.unseen*2)*2.35:0),y=Math.atan2(Math.sin(v-this.yaw),Math.cos(v-this.yaw));this.yaw+=Nt.clamp(y,-e*7,e*7);let b=!this.moving&&this.hide<=0&&g?Math.sin(this.breath*.7+this.lane)*.35:0;if(this.lean=Nt.damp(this.lean,b,8,e),!g||this.hide>0||Math.abs(y)>.25){this.exposed=0;return}if(this.exposed||this.aim.copy(g.eye),this.aim.lerp(g.eye,1-Math.exp(-e*3.5/s.reaction)),this.exposed+=e,this.exposed<s.reaction||this.cooldown>0)return;this.cooldown=s.interval*(1+i()*.45),this.shotAge=0;let x=this.aim.clone(),S=s.error*(.47+x.distanceTo(this.eye)*.046)*(this.moving?1.5:1)/Math.min(1.35,.8+this.exposed*.36),C=(i()*2-1)*S;return x.x+=Math.cos(this.yaw)*C,x.z-=Math.sin(this.yaw)*C,x.y+=(i()*2-1)*S*.67-.09,++this.burst>=3&&(this.cooldown=.63,this.wait=0,this.burst=0,this.pressured=!0,!this.moving&&!th(this.peek.set(p,.94,m),g.eye)&&(this.hide=.38+i()*.32)),x}};function fh(){return sh(),[new dh(-1,!1),new dh(1,!1),new dh(0,!1),new dh(-1,!0),new dh(1,!0)]}var ph=class{bots=fh();human={position:new V(0,0,11),yaw:Math.PI,stride:0,moving:!1,sliding:!1,eye:new V(0,q.eye,11),bounds:new rr,alive:!0,friendly:!0};exits=new Map;get playerExit(){return this.exits.get(this.bots.length)}get showingExit(){return!!this.playerExit&&(this.playerExit.age<1.15||!this.spectator)}playerFeet=new V;playerYaw=0;actors=[...this.bots,this.human];shots=[];playerWhiz;botImpacts=[];tagEvents=[];mode;allies;enemies;targetWins;you=0;rivals=0;round=1;timer=2;phase=`ready`;message=``;flag=mm.clone();carrier;control=[0,0];contested=!1;respawns=new Map;get respawn(){return this.respawns.get(this.human)??0}constructor(e=`match`,t=`normal`,n=`normal`,r=3){this.mode=e,this.allies=t,this.enemies=n,this.targetWins=r}get remaining(){return this.bots.reduce((e,t)=>e+Number(!t.friendly&&t.alive),0)}get teamLeft(){return this.actors.reduce((e,t)=>e+Number(t.friendly&&t.alive),0)}get spectator(){return this.human.alive?void 0:this.bots.find(e=>e.friendly&&e.alive)}result(e,t=``){e===`win`&&this.you++,e===`loss`&&this.rivals++,this.message=(e===`win`?`ROUND WON`:e===`loss`?`ROUND LOST`:`TIME • DRAW`)+t,this.timer=2,this.phase=`result`,this.shots.length=0}segment(e,t,n,r,i=!1){if(this.phase!==`live`||n<=0)return!1;$m.set(e,t);let a,o=n;for(let t of this.actors){if(!t.alive||t.friendly===r||!t.bounds.containsPoint(e)&&(!$m.intersectBox(t.bounds,eh)||eh.distanceToSquared(e)>o*o))continue;let n=Hm(t,$m,o);n<=o&&(a=t,o=n)}if(!a){for(let i of this.bots){if(!i.alive||i.friendly===r)continue;let a=Nt.clamp(Qm.subVectors(i.eye,e).dot(t),0,n),o=Qm.copy(e).addScaledVector(t,a);o.distanceToSquared(i.eye)<.81&&th(eh.copy(o),i.eye)&&i.nearMiss()}return!1}let s=this.actors.indexOf(a),c=a instanceof dh?a:void 0;return this.exits.set(s,new lh(c?.position??this.playerFeet,a.eye.y,c?.yaw??this.playerYaw,a.friendly,s%3-1)),this.tagEvents.push({byPlayer:i,taggedFriendly:a.friendly,slot:s}),a.alive=!1,a===this.carrier&&(this.carrier=void 0),this.mode===`hill`?this.respawns.set(a,3):(!this.remaining||!this.teamLeft)&&this.result(r?`win`:`loss`),!0}playerShot(e,t,n){return this.segment(e,t,n,!0,!0)}objective(e){if(this.mode===`hill`){let t=0;for(let e of this.actors){if(!e.alive)continue;let n=e.eye.x-mm.x,r=e.eye.z-mm.z;n*n+r*r<=1.65*1.65&&(t|=e.friendly?1:2)}if(this.contested=t===3,t&&!this.contested){let n=t===1?0:1;this.control[n]+=e,this.control[n]>=6&&this.result(n===0?`win`:`loss`,` • HILL`)}}else if(this.mode===`flag`){if(!this.carrier){let e=.9*.9;for(let t of this.actors){if(!t.alive)continue;let n=t.eye.x-this.flag.x,r=t.eye.z-this.flag.z,i=n*n+r*r;i<e&&th(t.eye,this.flag)&&(this.carrier=t,e=i)}}if(this.carrier){let{eye:e,friendly:t}=this.carrier;this.flag.set(e.x,.5,e.z),(t?-e.z:e.z)>=11.5&&this.result(t?`win`:`loss`,` • FLAG`)}}}objectiveGoal=new V;segmentStart=new V;runners=new Map;runner(e){if(this.mode===`match`||this.carrier?.friendly===e)return;let t=this.runners.get(e);if(t?.alive)return t;let n=this.mode===`hill`?mm:this.flag,r,i=1/0;for(let t of this.bots){if(!t.alive||t.friendly!==e)continue;let a=t.position.distanceToSquared(n);a<i&&(i=a,r=t)}return r&&this.runners.set(e,r),r}step(e,t,n=Math.random,r=t,i=0,a=!1){if(this.playerWhiz=void 0,this.botImpacts.length=this.tagEvents.length=0,this.phase===`finished`)return;for(let t of this.exits.values())t.step(e);if(this.timer-=e,this.phase===`result`){if(this.timer>0)return;if(Math.max(this.you,this.rivals)>=this.targetWins){this.phase=`finished`;return}this.round++,this.exits.clear(),this.respawns.clear(),this.runners.clear(),this.bots=fh(),this.human.alive=!0,this.actors=[...this.bots,this.human],this.carrier=void 0,this.flag.copy(mm),this.control.fill(0),this.contested=!1,this.phase=`ready`,this.timer=2;return}if(this.phase===`ready`){this.timer<=0&&(this.phase=`live`,this.timer=60);return}if(this.timer<=0)return this.result(`draw`);for(let[t,n]of this.respawns){if(n>e){this.respawns.set(t,n-e);continue}if(this.exits.delete(this.actors.indexOf(t)),this.respawns.delete(t),t instanceof dh){let e=new dh(t.lane,t.friendly);this.bots[this.bots.indexOf(t)]=e,this.actors[this.actors.indexOf(t)]=e}else{this.human.alive=!0,this.human.eye.set(0,q.eye,11),uh(this.human);return}}let o=Math.hypot(r.x-this.playerFeet.x,r.z-this.playerFeet.z);if(this.human.moving=o>1e-4&&o<.3&&!a,this.human.moving&&(this.human.stride+=o*2.25),this.human.position.copy(r),this.human.yaw=Math.PI+i,this.human.sliding=a,this.playerFeet.copy(r),this.playerYaw=Math.PI+i,this.human.eye.copy(t),uh(this.human),this.objective(e),this.phase!==`live`)return;let s=this.runner(!0),c=this.runner(!1);for(let t of this.bots){if(!t.alive)continue;let r;t===this.carrier?r=this.objectiveGoal.set(t.position.x,.5,t.friendly?-12:12):(t===s||t===c)&&(r=this.mode===`hill`?this.objectiveGoal.set(t.friendly?-.72:.72,.5,mm.z+(t.friendly?.42:-.42)):this.flag),r===this.flag&&!this.carrier&&this.flag.equals(mm)&&(r=this.objectiveGoal.set(t.friendly?-.64:.64,.5,mm.z));let i=t.step(e,this.actors,this.bots,t.friendly?this.allies:this.enemies,n,r,this.carrier);if(!i)continue;let a=t.eye.clone(),o=i.sub(a).normalize(),{distance:l,hit:u}=Sm(a,o,35,lm);this.shots.push({start:a,direction:o,end:a.clone().addScaledVector(o,l),age:0,duration:l/q.velocity,friendly:t.friendly,hit:u})}for(let t=this.shots.length-1;t>=0;t--){let n=this.shots[t],r=n.age;if(n.age+=e,r<n.duration){let i=this.segmentStart.copy(n.start).lerp(n.end,r/n.duration),a=n.direction??=n.end.clone().sub(n.start).normalize(),o=Math.min(e,n.duration-r)*q.velocity;if(this.segment(i,a,o,n.friendly)){if(this.shots.splice(t,1),this.phase!==`live`)return;continue}if(!n.friendly&&!n.whizzed&&this.human.alive){let e=Nt.clamp(Qm.subVectors(this.human.eye,i).dot(a),0,o),t=Qm.copy(i).addScaledVector(a,e);t.distanceToSquared(this.human.eye)<2.1&&th(eh.copy(t),this.human.eye)&&(n.whizzed=!0,this.playerWhiz=t.clone())}}n.age>=n.duration&&n.hit&&!n.marked&&(n.marked=!0,this.botImpacts.push({end:n.end.clone(),hit:n.hit,dir:n.end.clone().sub(n.start).normalize(),friendly:n.friendly})),n.age>n.duration+.036&&this.shots.splice(t,1)}}};function mh(e,t,n=!1,r=!1,i=!1){let a=new Float32Array(Math.ceil(e*(r?.45:.26))),o=2*Math.PI;function s(t,n,r,i,s=0){let c=Math.round(t*e);for(let t=0;t<r*7*e&&t+c<a.length;t++){let l=t/e,u=n*l+s*r*(1-Math.exp(-l/r));a[c+t]+=i*Math.sin(o*u)*Math.exp(-l/r)}}function c(t,n,r,i){let s=Math.round(t*e),c=0,l=0;for(let t=0;t<r*7*e&&t+s<a.length;t++){let u=t/e,d=Math.random()*2-1,f=n*(.33+.67*Math.exp(-u/r));l+=(d-l)*(1-Math.exp(-o*f/e)),c+=(d-c)*(1-Math.exp(-o*f*.15/e)),a[s+t]+=i*(l-c)*Math.exp(-u/r)*Math.min(1,u/45e-5)}}r?(s(0,178,.007,.64,525),s(.001,388,.004,.24,665),c(0,3420,.011,.81),c(.004,1590,.016,.29),c(.001,530,.025,.48),c(.11,1600,.021,.16),c(.345,950,.012,.29),s(.346,410,.005,.11,480)):t?(s(0,325,.005,.55,990),c(0,6700,.0055,.91),c(.002,2300,.009,.34),s(.003,840,.0024,.18),n||(s(q.slideReturn,490,.0023,.084,380),c(q.slideReturn,2100,.0025,.08))):i?(s(0,1480,.016,.26,420),s(.004,2950,.014,.18,-320),s(.012,265,.0055,.62,740),c(.011,5200,.007,.74),c(.015,1950,.012,.25)):(s(0,235,.005,.64,690),s(.001,510,.003,.24,880),c(0,4500,.008,.81),c(.004,2100,.012,.29)),c(.009,1700,.031,.095),c(.014,640,.045,.07),c(.024,1150,.016,.085),c(.042,780,.013,.045);for(let e=0;e<a.length;e++)a[e]=Math.tanh(a[e]*1.35)*.84;return a}var hh=[],gh,_h,vh,yh,bh=.42,xh=!1;function Sh(){if(window.AudioContext){if(!gh){let e=new AudioContext;gh=e,yh=e.createGain(),yh.gain.value=xh?0:bh,yh.connect(e.destination);for(let t=0;t<5;t++){let n=mh(e.sampleRate,t===1||t===2,t===2,t===3,t===4),r=e.createBuffer(1,n.length,e.sampleRate);r.getChannelData(0).set(n),hh.push(r)}vh=e.createBuffer(1,Math.ceil(e.sampleRate*.095),e.sampleRate);let t=vh.getChannelData(0),n=hh[0].getChannelData(0);for(let e=0;e<t.length;e++)t[e]=(.5*n[e]+.3*(n[e-1]??0)+.2*(n[e-2]??0))*Math.min(1,(t.length-e)/160);_h=e.createBuffer(1,e.sampleRate,e.sampleRate);let r=_h.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1}gh.resume()}}function Ch(e,t,n,r=0,i=1,a=0){let o=gh;if(!o||!yh.gain.value||o.state!==`running`)return;let s=o.createBufferSource();s.buffer=_h;let c=o.createBiquadFilter();c.type=`bandpass`,c.frequency.value=e,c.Q.value=i;let l=o.createGain(),u=o.currentTime+r;if(l.gain.setValueAtTime(0,u),l.gain.linearRampToValueAtTime(n,u+.003),l.gain.exponentialRampToValueAtTime(n*.003,u+t),s.connect(c).connect(l),a&&o.createStereoPanner){let e=o.createStereoPanner();e.pan.value=a,l.connect(e).connect(yh)}else l.connect(yh);s.start(u,Math.random()*.32,t)}var wh={toggle(){return xh=!xh,gh&&(yh.gain.value=xh?0:bh),!xh},setVolume(e){bh=Math.max(0,Math.min(1,e))*.42,gh&&!xh&&(yh.gain.value=bh)},step(e,t){let n=.92+Math.random()*.16;Ch(135*n,.14,1.45*e,0,1,t*.14),Ch(960*n,.11,.21*e,.014,1,t*.22),Ch(580*n,.09,.09*e,.006,.9,t*.12)},crawl(e,t){let n=.9+Math.random()*.2;Ch(115*n,.18,.68*e,0,.85,t*.18),Ch(540*n,.16,.14*e,.018,.7,t*.24),Ch(1450*n,.11,.055*e,.032,1.1,t*.2)},rustle(e=.5){let t=.9+Math.random()*.2;Ch(680*t,.11,.24*e,0,.9),Ch(2100*t,.07,.075*e,.01,1.1)},whiz(e,t){let n=.9+Math.random()*.2;Ch(3800*n,.045,.42*t,0,2.4,e),Ch(1450*n,.06,.28*t,.004,1.4,e)},plant(e){Ch(165,.14,e),Ch(720,.17,.21*e,.012)},slide(){Ch(165,.19,1.25),Ch(840,.64,.36,.012),Ch(1950,.38,.11,.02,.8),Ch(410,.36,.16,.16)},shot(e,t,n=!1,r=!1){let i=gh;if(!i||!yh.gain.value||i.state!==`running`)return;let a=i.createBufferSource();a.buffer=hh[r?4:n?3:e?t?2:1:0],a.playbackRate.value=.98+Math.random()*.04,a.connect(yh),a.start()},opponent(e,t){let n=gh;if(!n||!yh.gain.value||n.state!==`running`)return;let r=n.createBufferSource();r.buffer=vh,r.playbackRate.value=.91+.08*Math.random();let i=n.createGain();if(i.gain.value=.28/(1+e*.055),r.connect(i),t&&n.createStereoPanner){let e=n.createStereoPanner();e.pan.value=t,i.connect(e).connect(yh)}else i.connect(yh);r.start()},impact(e,t,n){let r=.32/(1+t*.11),i=t/343;e===`cover`?Ch(390,.085,r*1.8,i,1,n):e===`plate`?(Ch(1500,.062,r,i,1,n),Ch(2060,.18,r*1.5,i+.002,19,n)):Ch(2450,.033,r*.68,i,1,n)},beep(e=!1){let t=gh;if(!t||!yh.gain.value||t.state!==`running`)return;let n=t.createOscillator(),r=t.createGain();n.type=e?`sawtooth`:`sine`,n.frequency.value=e?1320:880;let i=e?.28:.085,a=t.currentTime;r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(e?.22:.13,a+.005),r.gain.exponentialRampToValueAtTime(.001,a+i),n.connect(r).connect(yh),n.start(a),n.stop(a+i)},tag(e=1){let t=gh;if(!t||!yh.gain.value||t.state!==`running`)return;Ch(2200,.042,.48,0,2.2),Ch(820,.055,.32,.003,1.1);let n=t.createOscillator(),r=t.createGain();n.type=`triangle`,n.frequency.setValueAtTime(620+Math.min(4,e)*140,t.currentTime),n.frequency.exponentialRampToValueAtTime(980+Math.min(4,e)*180,t.currentTime+.055),r.gain.setValueAtTime(.001,t.currentTime),r.gain.linearRampToValueAtTime(.13,t.currentTime+.008),r.gain.exponentialRampToValueAtTime(.001,t.currentTime+.095),n.connect(r).connect(yh),n.start(t.currentTime),n.stop(t.currentTime+.095)},reload(e,t,n,r){e<.174&&t>=.174&&Ch(2600,.032,.25),e<.21&&t>=.21&&Ch(950,.11,.12,0,.7,-.15),e<.59&&t>=.59&&Ch(1550,.075,.16),e<.703&&t>=.703&&(Ch(n===`pistol`?820:580,.062,.36),Ch(2450,.036,.26,.014)),n===`pistol`&&r&&e<.805&&t>=.805&&Ch(3300,.045,.28),n===`rush`&&(e<.87&&t>=.87&&Ch(775,.095,.25),e<.96&&t>=.96&&Ch(1760,.066,.31))},click(){Ch(1900,.07,.4)}};function Th(e){let t=[Tm(16732706,!1),Tm(16748068,!1),Tm(16738601,!1),Tm(2748366,!0),Tm(2748366,!0),Tm(2748366,!0)],n=new Yr({color:16768056,side:2}),r=new W(new Bo(Ym-.11,Ym,64),n);r.rotation.x=-Math.PI/2,r.position.set(mm.x,.014,mm.z);let i=new Nn,a=new W(new _a(.022,.022,1.6),n);a.position.y=.8;let o=new W(new ma(.53,.34,.045),n);o.position.set(.24,1.4,0),i.add(a,o);let s=[-1,1].map(e=>{let t=new W(new ma(19.6,.014,.22),new Yr({color:e<0?16738849:2748366}));return t.position.set(0,.01,e*Xm),t});for(let t of[r,i,...s])t.visible=!1,e.add(t);let c=new WeakSet,l=new _a(.009,.009,1,6).rotateX(Math.PI/2),u=new H(5504988),d=new H(16748864),f=new Ro(wm.map(([e,t])=>new B(e,t)),10),p=f.index,m=[],h=wm.length;for(let e=0;e<p.count;e+=3){let t=p.getX(e),n=p.getX(e+1),r=p.getX(e+2);Number(!wm[t%h][0])+Number(!wm[n%h][0])+Number(!wm[r%h][0])<2&&m.push(t,n,r)}f.setIndex(m);let g=t.length*t[0].parts.length,_=new wi(new Float32Array(g*3),3);for(let e=0;e<g;e++){let n=t[0].parts[e%t[0].parts.length];n.role===`visor`?_.setXYZ(e,.105,.72,0):n.role===`mask`||n.node.parent===t[0].replica?_.setXYZ(e,.39,.22,0):n.role===`pad`?_.setXYZ(e,.56,.09,.25):_.setXYZ(e,.84,.015,.88)}f.setAttribute(`kitFinish`,_);let v=new es;v.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 kitFinish; varying vec3 finish;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
finish = kitFinish;`),e.fragmentShader=`varying vec3 finish;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= 1. - .17 * finish.z;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = finish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = finish.y;`)};let y=new Mi(f,v,g);y.receiveShadow=!0,y.frustumCulled=!1,y.visible=!1,y.instanceMatrix.setUsage(Ke),e.add(y);let b=new Mi(new zo(1,1).rotateX(-Math.PI/2),new Qo({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;
        void main(){
          v=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`varying vec2 v;
        void main(){
          vec2 p=vec2(v.x-.5,v.y);
          float d=length(vec2(p.x,(p.y-clamp(p.y,.22,.73))*1.45));
          float contact=length(vec2(p.x,(p.y-.22)*1.65));
          float shade=.26*(1.-smoothstep(.08,.40,d))+.36*(1.-smoothstep(.04,.36,contact));
          gl_FragColor=vec4(.02,.025,.04,shade);
        }`}),t.length);b.visible=!1,b.frustumCulled=!1,b.instanceMatrix.setUsage(Ke),e.add(b);let x=new Mn;x.rotation.y=-Math.atan2(5,6);let S=new Bi,C=new an,w=new Dr,T=new Yr,E=new Mn;function D(e){let t=new Mi(l,T,e);return t.instanceMatrix.setUsage(qe),t.frustumCulled=!1,t.visible=!1,t}let O=D(32),ee=[];function k(n,a,o=0,l,f){b.count=0,f&&(f.updateMatrixWorld(),S.setFromProjectionMatrix(C.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse))),r.position.z=mm.z,r.visible=n?.mode===`hill`;for(let e of s)e.visible=n?.mode===`flag`;i.visible=n?.mode===`flag`&&n.carrier!==n.human&&(!n.carrier||n.showingExit||n.carrier!==n.spectator),i.visible&&n&&(i.position.set(n.flag.x,n.carrier?n.carrier.eye.y+.17:0,n.flag.z),i.rotation.y=o,i.scale.y=n.carrier?.42:1);let p=0,m=!1;t.forEach((e,t)=>{let r=n?.exits.get(t),i=l?.avatars[t]??r??n?.bots[t];if(!i||!n?.showingExit&&i===n?.spectator)return;let{x:a,y:o,z:s}=i.eye,c=Math.max(.45,o);if(x.position.set(a+c*.23,.012,s-c*.27),x.scale.set(1.05,1,.75+c*.77),x.updateMatrix(),b.setMatrixAt(b.count++,x.matrix),w.center.set(a,o*.5,s),w.radius=o<.68?2.2:1.55,f&&!S.intersectsSphere(w))return;jm(e,i,r?.age);let u=ee[p]!==t;ee[p]=t,m||=u;for(let{node:t,color:n}of e.parts)y.setMatrixAt(p,t.matrixWorld),u&&y.setColorAt(p,n),p++}),b.visible=b.count>0,b.visible&&(b.instanceMatrix.needsUpdate=!0),y.visible=p>0,y.count=p,y.instanceMatrix.needsUpdate=!0,m&&y.instanceColor&&(y.instanceColor.needsUpdate=!0);let h=l?.shots??n?.shots;if(!h?.length){O.parent&&e.remove(O),O.visible=!1;return}h.length>O.instanceMatrix.count&&(e.remove(O),O.dispose(),O=D(Nt.ceilPowerOfTwo(h.length))),O.parent||e.add(O),O.visible=!0,O.count=0;for(let e of h){if(a&&!c.has(e)){c.add(e);let t=e.start.distanceTo(a),n=(e.start.x-a.x)*Math.cos(o)-(e.start.z-a.z)*Math.sin(o);wh.opponent(t,n/Math.max(.01,t))}let t=Math.min(1,e.age/e.duration),n=Math.max(0,(e.age-.036)/e.duration);E.position.lerpVectors(e.start,e.end,(t+n)/2),E.lookAt(e.end),E.scale.z=e.start.distanceTo(e.end)*(t-n),E.updateMatrix(),O.setMatrixAt(O.count,E.matrix),O.setColorAt(O.count++,e.friendly?u:d)}O.instanceMatrix.needsUpdate=!0,O.instanceColor.needsUpdate=!0}return k.setKit=(e,n=!1)=>{ee.length=0;let r=n?3:5,i=e.headband===`mint`?`#20b494`:e.headband===`crimson`?`#b82532`:e.headband===`camo`?`#36443a`:`#181f26`,a=rp[e.lensTint]??rp.clear;for(let n=r;n<t.length;n++)for(let r of t[n].parts)r.role===`jersey`?r.color.set(e.jersey):r.role===`glove`?r.color.set(e.glove):r.role===`pad`?r.color.set(e.pad):r.role===`trim`?r.color.set(e.trim):r.role===`mask`?r.color.set(e.maskColor):r.role===`visor`?r.color.setHex(a):r.role===`headband`&&r.color.set(i);n?(u.set(e.tracer).lerp(new H(16777215),.2),s[1].material.color.set(e.trim)):(u.setHex(5504988),s[1].material.color.setHex(2748366))},k.setEnemyColor=e=>{ee.length=0;let n=new H(e),r=n.clone().lerp(new H(16777215),.32);d.copy(n).lerp(new H(16777215),.26),s[0].material.color.copy(n);for(let e=0;e<3;e++)for(let i of t[e].parts)i.role===`jersey`||i.role===`headband`?i.color.copy(n).offsetHSL(e*.018,0,(e-1)*.04):i.role===`trim`&&i.color.copy(r)},k}function Eh(e,t,n,r,i){let a=e=>2*Math.atan(e/(1-i))*180/Math.PI;e.aspect=t.aspect=n,e.fov=a(Math.tan(r*Math.PI/360)/n),t.fov=a(Math.tan(65*Math.PI/360)),e.updateProjectionMatrix(),t.updateProjectionMatrix()}function Dh(e){let t=new B,n=new B,r=new V(1,1,1),i={value:0},a=new ca(1,1);a.minFilter=a.magFilter=s;let o=new Qo({uniforms:{resolution:{value:t},sensor:i,frame:{value:a},radial:{value:n},grade:{value:r}},depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 screen;
      void main() {
        screen=position.xy;
        gl_Position=vec4(screen,0.,1.);
      }`,fragmentShader:`
      varying vec2 screen;
      uniform sampler2D frame;
      uniform vec2 radial;
      uniform vec3 grade;
      uniform float sensor;
      uniform vec2 resolution;
      void main() {
        float edge=dot(screen,screen);
        // Fourth-power falloff keeps straight lines stable through the sight picture.
        vec2 squared=screen*screen;
        float scale=1.-dot(radial,1.-squared*squared);
        vec2 uv=.5+.5*screen*scale;
        // A small rolling shutter skew on fast turns, anchored at the reticle.
        uv.x+=sensor*screen.y*(1.-screen.x*screen.x);
        // Keep RGB registered. Bias bilinear weights toward texel centers
        // to retain detail through the warp without a separate sharpening pass.
        vec2 pixel=uv*resolution-.5;
        vec2 f=fract(pixel);
        vec2 weights=mix(f,f*f*(3.-2.*f),.75);
        vec2 sampleUV=(floor(pixel)+.5+weights)/resolution;
        vec3 rgb=texture2D(frame,sampleUV).rgb;
        // Recover local contrast after MSAA and interpolation, limiting edge halos.
        vec2 d=vec2(.85,0.)/resolution;
        vec3 around=.25*(texture2D(frame,sampleUV+d).rgb+texture2D(frame,sampleUV-d).rgb
                       +texture2D(frame,sampleUV+d.yx).rgb+texture2D(frame,sampleUV-d.yx).rgb);
        rgb=clamp(rgb+clamp(.65*(rgb-around),-.042,.042),0.,1.);
        float luma=dot(rgb,vec3(.2126,.7152,.0722));
        // Preserve saturated team markings while cooling neutral shadows.
        rgb=mix(vec3(luma),rgb,.81);
        rgb+=vec3(-.014,.003,.019)*(1.-luma)+vec3(.035,.019,-.01)*luma*luma;
        rgb+=.46*rgb*(1.-rgb)*(2.*rgb-1.);
        rgb=.019+rgb*.982;
        float vig=1.-.135*edge-.40*smoothstep(1.22,2.,edge);
        vec3 tinted=mix(vec3(1.),grade,smoothstep(.08,1.2,edge));
        gl_FragColor=vec4(rgb*vig*tinted,1.);
      }`}),c=new Fr;c.setAttribute(`position`,new U([-1,-1,0,3,-1,0,-1,3,0],3));let l=new W(c,o);l.frustumCulled=!1;let u=new Gs;return(o,s,c)=>{o<=0||(i.value=Nt.clamp(c*.085,-.011,.011),r.set(s[0],s[1],s[2]),e.getDrawingBufferSize(t),(t.x!==a.image.width||t.y!==a.image.height)&&(a.dispose(),a.image.width=t.x,a.image.height=t.y,a.needsUpdate=!0),n.copy(t).multiply(t).multiplyScalar(o/t.lengthSq()),e.copyFramebufferToTexture(a),e.render(l,u))}}var Oh=class{value=0;velocity=0;step(e,t,n,r){let i=2*Math.PI*t;return this.velocity+=((e-this.value)*i*i-2*n*i*this.velocity)*r,this.value+=this.velocity*r,this.value}},kh=class{stride=0;slide=0;sprint=0;roll=0;bob=0;sway=0;dip=0;plant=0;crawl=0;crawlPhase=0;bank=0;handYaw=0;handPitch=0;handRoll=0;gait=0;breath=0;transfer=new Oh;carry=new Oh;wrist=new Oh;shoulder=new Oh;cant=new Oh;tuck=new Oh;lift=new Oh;recoil=new Oh;recoilYaw=new Oh;recoilRoll=new Oh;overhead=new Oh;reload=new Oh;reach=new Oh;height=q.eye;lastJump=!1;lastProne=!1;lastPop=0;sliding=!1;moving=!1;speed=0;lateral=0;forward=0;turn=0;nod=0;air=0;exertion=0;fireHold=0;pumpTime=1;slideReturnLeft=0;shotSeq=0;proneMix=0;crawlWeight=0;overLift=0;leanAmount=0;reloadStyle=`rifle`;reloadPeak=0;reloadSeated=!1;shift=new Oh;depth=new Oh;suspension=new Oh;bankAngle=new Oh;yawLag=new Oh;pitchLag=new Oh;offset=new V;get overheadValue(){return Nt.clamp(this.overhead.value,0,1)}get proneWeight(){return this.proneMix}get crawlPull(){return this.crawlWeight*Math.sin(this.crawlPhase)}stopGrip=0;get gripAdjust(){let e=Math.max(0,Math.sin(this.air*.59+.39*Math.sin(this.air*.16))-.96)*25;return Math.min(1,e*e*(1-this.gait)+.65*this.stopGrip)*(1-Nt.clamp(this.lift.value,0,1))*(1-this.slide)*(1-Nt.smoothstep(this.fireHold,0,.15))}get sprintArm(){return this.sprint*Math.sin(this.stride)}look(e,t){this.turn=Nt.clamp(this.turn+e,-.24,.24),this.nod=Nt.clamp(this.nod+t,-.18,.18)}flinch(e,t=1){this.bankAngle.velocity+=e*.17*t,this.pitchLag.velocity+=.11*t,this.suspension.velocity-=.1*t}fire(e,t={}){this.shotSeq++;let n=Math.sin(this.shotSeq*2.39996),r=Math.cos(this.shotSeq*1.73205),i=t.button===2?-1:1,a=t.over?1.28:1;this.recoil.velocity+=e*(104+12*n)*a,this.cant.velocity+=e*(.38+.1*r)*i*a,this.recoilYaw.velocity+=e*(.14*n+.04*i),this.recoilRoll.velocity+=e*(.22*r+.06*i)*a,this.bankAngle.velocity-=e*(.085+.018*n),this.fireHold=.34,t.rush&&(this.pumpTime=0),t.pistol&&!t.empty&&(this.slideReturnLeft=q.slideReturn)}present(e,t,n,r,i,a,o){let s=a??(r?`pistol`:`rifle`),c=Math.max(0,this.overhead.value),l=Nt.clamp(c,0,1),u=this.lift.value*(1-l),d=Math.max(0,1-u-l),f=1-.78*Math.max(u,.5*l),p=this.reload.value,m=this.reach.value,h=this.recoil.value,g=Math.min(1,this.fireHold*3.2),_=this.sprint*(1-this.lift.value)*(1-g)*(1-l)*(1-p)*(1-this.proneMix),v=this.proneMix*f*(1-l)*(1-p),y=this.gait*Math.sin(this.stride-.35),b=this.transfer.value*f,x=this.carry.value*f,S=this.gait*Math.cos(2*this.stride-.6),C=this.crawlWeight*Math.sin(this.crawlPhase)*f*(1-l),w=this.crawlWeight*Math.cos(2*this.crawlPhase)*f*(1-l),T=this.crawlWeight*Math.abs(Math.sin(this.crawlPhase))*f*(1-l),E=s===`rush`?Math.sin(Math.PI*Nt.smoothstep(this.pumpTime,.065,.41)):0,D=this.slide*this.speed*.0012*Math.sin(this.air*32)*f*(1-l),O=.029*b+.112*d+.022*l+f*(this.sway+.003*this.breath+.012*y+.011*this.shoulder.value)+.018*this.leanAmount*d-.042*_-.022*v+.021*C,ee=-.011*Math.abs(b)+.009*x+n*u-.035*d+(.31+.24*this.overLift)*c+-f*(this.dip+.003*this.breath+.008*S+.031*this.sprint*(1-l))+.006*this.tuck.value*(1-l)-.028*_-.02*v+.011*w-.007*T+.003*h+D-.009*E,k=.031*x+(r?-.162:-.228)+.016*h+.026*this.slide+.016*this.tuck.value*(1-l)+.014*u-.026*l+.018*_+(.015-.014*this.forward)*v+.016*w+.014*E,te=-.052*x+.031*h+f*(this.handPitch-.047*this.sprint-.023*this.slide-.008*S)-.01*l-.12*_-(.03+.035*this.forward)*v+.048*w-.052*E,ne=-.062*b+this.recoilYaw.value+f*(this.handYaw+.025*this.shoulder.value+.018*this.slide*this.bank)+.075*l+.29*_+.11*v+.072*C+.042*E,A=-.098*b+.05*d+this.recoilRoll.value+f*(this.handRoll-.66*this.roll+.043*y+.24*this.slide*this.bank+this.cant.value)+.27*l+.31*_+.29*v+.135*C+.105*E+D*14;p>.001&&(s===`rush`?(O-=.024*p,ee-=.034*p,k+=.028*p,te+=.14*p,ne+=.19*p,A-=.36*p):s===`pistol`?(O-=.038*p,ee-=.028*p,k+=.03*p,te+=.05*p,ne+=.21*p,A-=.64*p):(O-=.031*p,ee-=.042*p,k+=.034*p,te+=.08*p,ne+=.28*p,A-=.51*p));let j=o?.x??0,M=o?.y??0,N=o?.z??0;e.position.set(O+j*(1-.78*u),ee+M*(1-.78*u),k+N),e.rotation.set(te,ne,A);let re=r?Math.min(1,(_+this.slide*(1-this.lift.value)*(1-g))*(1-p)*(1-l)*(1-this.proneMix)):0,P=s===`pistol`?1.04:s===`rush`?.96:1;t.position.set(-.082*m*P-.095*re+.008*C,-.18*m*P-.13*re+.007*w,.116*m*P+i+.065*re+.014*C),t.rotation.set(.14*m-.08*re,-.18*m+.14*re+.08*this.wrist.value*f,-.31*m-.36*re+.09*C)}pose(e,t,n=!1){let r=Math.cos(t.yaw),i=Math.sin(t.yaw),a=this.shift.value,o=this.depth.value;this.offset.set(a*r+o*i,this.bob,o*r-a*i).clampLength(0,.04),e.position.copy(t.eye).add(this.offset);let s=n?(1-.8*t.aim)*(.22*this.roll+.35*this.bob+.003*this.breath):0;e.rotation.set(t.pitch,t.yaw,this.roll+s-t.lean*.095,`YXZ`)}step(e,t,n=0,r=`rifle`){let i=(e,n,r)=>Nt.damp(e,n,r,t),a=Math.min(1,e.velocity.length()/q.sprint),o=Math.cos(e.yaw),s=Math.sin(e.yaw),c=(e.velocity.x*o-e.velocity.z*s)/q.sprint,l=-(e.velocity.x*s+e.velocity.z*o)/q.sprint,u=this.lateral-c,d=l-this.forward,f=1-.78*e.aim;this.plant=0,this.crawl=0,a>.56&&(this.moving=!0),this.moving&&a<.19&&(!e.slideLeft&&!e.jumpLeft&&!e.prone&&this.slide<.25&&(this.plant=this.speed),this.moving=!1),!this.lastJump&&e.jumpLeft&&(this.suspension.velocity-=.38*f,this.pitchLag.velocity-=.25),this.lastJump&&!e.jumpLeft&&(this.plant=.86),this.lastJump=!!e.jumpLeft,!this.lastProne&&e.prone?(this.suspension.velocity-=.44*f,this.pitchLag.velocity+=.32,this.bankAngle.velocity+=.14*f):this.lastProne&&!e.prone&&(this.suspension.velocity-=.26*f,this.pitchLag.velocity-=.22),this.lastProne=e.prone;let p=e.pop;this.lastPop<.05&&p>=.05?(this.suspension.velocity-=.16*f,this.pitchLag.velocity+=.14):this.lastPop>.2&&p<.2&&(this.suspension.velocity-=.2*f),this.lastPop=p,this.height=i(this.height,e.eye.y,18),e.slideLeft&&!this.sliding&&(this.bank=c<-.1?-1:1,this.bankAngle.velocity-=.46*this.bank,this.suspension.velocity-=.23),!e.slideLeft&&this.sliding&&(this.bankAngle.velocity+=.29*this.bank,this.pitchLag.velocity-=.18),this.sliding=!!e.slideLeft,this.slide=i(this.slide,+!!e.slideLeft,18),this.sprint=i(this.sprint,e.slideLeft||e.jumpLeft?0:Nt.smoothstep(a,.64,1),16),this.speed=i(this.speed,a,12),this.lateral=i(this.lateral,c,14),this.forward=i(this.forward,l,14),this.turn=i(this.turn,0,19),this.nod=i(this.nod,0,19),this.stopGrip=Math.max(this.plant,this.stopGrip*Math.exp(-t*11)),this.fireHold=Math.max(0,this.fireHold-t),this.pumpTime=Math.min(1,this.pumpTime+t),this.leanAmount=i(this.leanAmount,e.lean,14),this.slideReturnLeft>0&&(this.slideReturnLeft-=t,this.slideReturnLeft<=0&&(this.slideReturnLeft=0,this.recoil.velocity-=18));let m=!e.slideLeft&&!e.jumpLeft;this.proneMix=i(this.proneMix,+!!e.prone,11),this.gait=i(this.gait,m&&!e.prone?a:0,20);let h=this.gait,g=q.walk*q.proneFactor/q.sprint,_=e.prone&&m?Math.min(1,a/g):0;this.crawlWeight=i(this.crawlWeight,_,14);let v=Math.floor(this.crawlPhase/Math.PI);if(e.prone&&m&&(this.crawlPhase+=t*a*17.5),Math.floor(this.crawlPhase/Math.PI)!==v&&e.prone&&m&&a>.12){let e=Math.sign(Math.cos(this.crawlPhase))||1;this.crawl=this.crawlWeight,this.suspension.velocity-=.14*this.crawlWeight*f,this.bankAngle.velocity+=e*.17*this.crawlWeight*f,this.pitchLag.velocity+=.09*this.crawlWeight*f}n>0?(this.reloadStyle=r,this.reloadPeak=Math.max(this.reloadPeak,n),!this.reloadSeated&&this.reloadPeak>.45&&n<=.3&&(this.reloadSeated=!0,this.recoil.velocity-=r===`rush`?26:19,this.cant.velocity+=r===`rush`?-.26:.21,this.suspension.velocity-=.09*f)):(this.reloadPeak=0,this.reloadSeated=!1),this.recoil.step(0,8,.68,t),this.recoilYaw.step(0,8,.68,t),this.recoilRoll.step(0,8,.68,t),this.lift.step(n>0?0:e.aim,10,.83,t);let y=this.reloadStyle===`rush`?.17:.21;this.reload.step(+(n>y),4.4,.83,t),this.reach.step(+(n>.37&&this.reload.value>.48),4.9,.78,t),this.tuck.step(Nt.clamp((q.eye-e.eye.y)/(q.eye-q.proneEye),0,1),4.8,.77,t),this.overLift=i(this.overLift,e.overLift,16),this.overhead.step(e.overCover,e.overCover>this.overhead.value?8.8:5.8,.76,t),this.transfer.step(u,5.6,.73,t),this.carry.step(d,5.2,.76,t),this.wrist.step(this.transfer.value-.45*this.carry.value,4.2,.78,t),this.shoulder.step(-.64*this.lateral-.56*e.lean+this.turn*1.9,4.5,.74,t),this.cant.step(-.1*e.lean+.07*this.tuck.value-.125*this.sprint+.05*d,4.8,.67,t);let b=Math.floor(this.stride/Math.PI);m&&!e.prone&&(this.stride+=t*a*(15.6-3.8*a+3*this.tuck.value));let x=Math.floor(this.stride/Math.PI)!==b&&m&&!e.prone&&!this.plant&&a>.2,S=.76*Math.cos(2*this.stride)+.24*Math.cos(4*this.stride),C=Math.sin(this.stride),w=this.crawlWeight*Math.sin(this.crawlPhase),T=this.crawlWeight*Math.cos(2*this.crawlPhase),E=Nt.clamp(e.eye.y-this.height,-.4,.4),D=this.sprint>.3||this.slide>.3||this.crawlWeight>.3;this.exertion=i(this.exertion,+!!D,D?1.8:.55),this.air+=t*(1.65+.95*this.speed+1.15*this.exertion);let O=(1+.65*this.exertion)*(1-Math.min(1,h+this.crawlWeight));if(this.breath=(Math.sin(this.air)+.16*Math.sin(2*this.air-.5))*O,x){let e=Math.sign(Math.cos(this.stride));this.suspension.velocity-=h*(.2+.03*e)*f,this.bankAngle.velocity+=e*h*.26*f}return this.suspension.velocity-=.63*this.plant*f,this.pitchLag.velocity-=.48*this.plant,this.shift.step(f*(.021*h*C+.03*w+.034*u-.027*this.turn)+.009*e.aim,4.8,.72,t),this.depth.step(f*(.032*d+.008*h*S+.02*T-.003*this.breath)+.016*Math.sin(e.pitch),4.6,.73,t),this.bob=this.suspension.step(f*(-.012*h*S-.013*T-.031*E+.008*this.nod),6,.61,t),this.roll=this.bankAngle.step(f*(-.048*this.lateral-.082*this.slide*this.bank-.14*this.turn+.02*h*C+.046*w+.027*u)-.032*e.aim,5,.69,t),this.sway=i(this.sway,u*.031-this.turn*.083,29),this.dip=i(this.dip,(this.speed-a)*.022-this.nod*.085+E*.05+this.plant*.016,32),this.handYaw=this.yawLag.step(.135*this.turn-.005*this.lateral+.005*h*Math.sin(this.stride-.48),6.4,.71,t),this.handPitch=this.pitchLag.step(.145*this.nod-.026*E+.005*h*S-.009*d,6.5,.72,t),this.handRoll=i(this.handRoll,.21*this.turn+.032*u+.009*h*Math.sin(this.stride+.7),18),x?h:0}},Ah=class{target=0;progress=0;toggle(){this.target=1-this.target}advance(e,t=!1){if(t&&(this.progress===0||this.progress===1))return;let n=e/(t?.09:.24);this.progress+=Nt.clamp(this.target-this.progress,-n,n)}present(e,t){t&&this.advance(t);let n=1-2*Nt.smoothstep(this.progress,0,1),r=1-n*n;e.position.x*=n,e.position.y+=.055*r,e.position.z-=.046*r,e.rotation.y*=n,e.rotation.z=e.rotation.z*n+.22*n*r}},jh=class extends Hn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new ma;e.deleteAttribute(`uv`);let t=new es({side:1}),n=new es,r=new $s(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new W(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Mi(e,n,6),o=new Mn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new W(e,Mh(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new W(e,Mh(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new W(e,Mh(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new W(e,Mh(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new W(e,Mh(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new W(e,Mh(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Mh(e){return new ns({color:0,emissive:16777215,emissiveIntensity:e})}var Nh=up(2,1);function Ph(e,t,n=Bf){let r=e===!0||e===`Hi-Capa`?`Hi-Capa`:e===!1?`SSG1`:e,i=r===`Hi-Capa`||r===`G17`||r===`AAP-01`||r===`AAP-01C`,a=r===`Rush-6`||r===`SCQB`,o=r===`ESG`,s=r===`ARP-9`||r===`ARP556`,c=new Nn,l=new Nn;c.add(l);let u=Nh,d=(e,t=!1)=>new es({color:e,map:u,bumpMap:u,bumpScale:t?.0014:.0026,roughness:t?.44:.84,metalness:t?.18:.03}),f=new es({color:new H(1.45,1.4,1.34),map:t,bumpMap:t,bumpScale:.0032,roughness:.9,metalness:.02}),p=d(1251104),m=d(3423304,!0),h=d(14542828),g=d(2669212),_=new Vo(1,12,8),v=[],y=[],b=v;function x(e,t){b.push({points:e,r:t})}let S=[],C=new V(0,1,0),w=new V,T=new Pt;function E(e,t,n,r=0,i=0,a=0,o=0,s=0,c,l=0,u=0){le(s,c,l,u),T.copy(e.quaternion).invert();for(let{arm:s,anchor:c,length:l,side:u}of S){if(w.copy(c),w.x+=t*.055+u*(i*.075-r*.055+Math.abs(a)*.025),w.y+=n*.06+r*.28+i*.07,w.z+=i*-.04-r*.1+u*o*.04,a){let e=u*a;w.z+=e*.085,w.y+=Math.max(0,-e)*.04-Math.max(0,e)*.018}w.sub(e.position).applyQuaternion(T),w.sub(s.position);let d=w.length();s.scale.y=Math.max(.72,d/l),d>1e-5&&s.quaternion.setFromUnitVectors(C,w.multiplyScalar(1/d))}}function D(e,t){let n=t.clone().sub(e),r=n.length(),a=new Nn;c.add(a),a.position.copy(e),a.quaternion.setFromUnitVectors(C,n.normalize());let o=t.clone().add(new V(.078,-.07,i?-.162:-.228));S.push({arm:a,wrist:e,anchor:o,length:r,side:t.x>0?1:-1});function s(e,t,n,r,i){let o=new W(new _a(r,n,t-e,16,1,i===f),i);o.position.y=(e+t)/2,a.add(o)}s(-.024,.047,.035,.041,p),s(.012,.039,.041,.043,m),s(.034,.038,.043,.044,g),s(.04,.088,.043,.052,p);let l=.14;s(.07,l,.051,.059,f);let u=new _a(.082,.059,r-l,16,11,!0),d=u.attributes.position;for(let e=0;e<d.count;e++){let t=e%17*Math.PI/8,n=1-Math.floor(e/17)/11,i=Math.sin(Math.PI*n)*Math.sin(n*24+1.8*Math.sin(t)+.6*Math.cos(3*t)),a=.059+.023*n+.004*i;d.setXYZ(e,Math.sin(t)*a,l+n*(r-l),Math.cos(t)*a)}u.computeVertexNormals(),a.add(new W(u,f));for(let e of[.3,Math.PI+.3]){let t=new W(new _a(.083,.06,r-l,6,1,!0,e,.44),m);t.position.y=(r+l)/2,a.add(t);let n=new W(new _a(.083,.06,r-l,2,1,!0,e+.442,.041),g);n.position.y=t.position.y,a.add(n)}s(.049,.066,.049,.052,m),s(.066,.07,.052,.052,h),s(.082,.098,.053,.055,m),s(.103,.107,.055,.055,h),s(.112,.13,.056,.058,g)}let O=i?-.341:a?-.245:-.254,ee=new V(.034,-.19,O+.062);D(ee,new V(.32,-.38,-.01));for(let e=0;e<3;e++){let t=-.164-e*.018,n=O-.021+e*.009;x([[.046,t,n+.041],[.035,t,n],[.017,t,n-.015],[-.021,t,n-.012],[-.024,t,n+.016]],.0102-e*6e-4)}if(x([[.042,-.156,O],[.037,-.145,O-.028],[.026,-.143,O-.046],[.009,-.146,O-.046]],.0102),x([[.023,-.154,O+.049],[-.015,-.143,O+.035],[-.03,-.145,O+.008],[-.029,-.15,O-.021]],.0135),b=y,i){let e=O-.028;D(new V(-.044,-.196,e+.082),new V(-.42,-.365,-.02));for(let t=0;t<4;t++){let n=-.159-t*.018,r=e-.032+t*.005;x([[-.052,n,r+.04],[-.034,n,r+.009],[-.01,n,r-.004],[.018,n,r-.002],[.034,n,r+.014]],.0102-t*5e-4)}x([[-.056,-.18,e+.058],[-.049,-.158,e+.026],[-.037,-.15,e-.008],[-.029,-.136,e-.044]],.0135)}else if(a){let e=r===`SCQB`?-.472:-.496,t=-.132;D(new V(-.066,t-.026,e+.046),new V(-.42,-.365,-.02));for(let n=0;n<4;n++){let r=e-.036+n*.021;x([[-.044,t-.002,r],[-.028,t-.024,r],[0,t-.03,r],[.026,t-.022,r],[.032,t-.003,r]],.0102-n*5e-4)}x([[-.058,-.128,e+.056],[-.05,-.11000000000000001,e+.022],[-.039,-.10400000000000001,e-.01],[-.031,-.10600000000000001,e-.04]],.0135)}else{let e=r===`AA12`?-.551:r===`MP5`?-.506:o?-.485:s?-.472:-.488,t=r===`AA12`?-.133:o?-.094:-.112;D(new V(-.058,t-.028,e+.043),new V(-.42,-.365,-.02));for(let n=0;n<4;n++){let r=e-.036+n*.021;x([[-.042,t,r],[-.004,t-.018,r],[.022,t-.006,r],[.026,t+.018,r],[.015,t+.03,r]],.0102-n*5e-4)}x([[-.054,t+.004,e+.058],[-.046,t+.024,e+.025],[-.034,t+.031,e-.008],[-.015,t+.034,e-.038]],.0135)}v.unshift(v.splice(3,1)[0]);let k=S[1].wrist;function te(e,t,n,r=!1){let a=[],o=[],s=[];function c(e,t,n,r=n,i=n,a=0){e.push(_.clone().scale(n,r,i).rotateY(a).translate(t.x,t.y,t.z))}let l=n<0&&!i,u=l?-.023:0,d=l?.024:.014;c(a,new V(u*.6-.01,d*.5,-.013),.035,.039,.036),c(a,new V(u,d,-.04),.032,.044,.052,l?.48:0),c(o,new V(u+.017,d,-.036),.017,.036,.042,l?.48:0);for(let e=0;e<3;e++){let t=new V(u+.031,d+.014*(e-1),-.036);c(o,t,.007,.005,.024,l?.48:.24),t.x+=.006,c(s,t,.003,.002,.011,l?.48:.24)}return e.forEach(({points:e,r:i},s)=>{let l=e.map(e=>{let r=new V(...e).sub(t);return r.x*=n,r});if(r){let e=.04-s*.019,t=[.125,.13,.122,.107][s];l.splice(0,l.length,...s===4?[new V(-.01,.03,-.013),new V(-.035,.059,-.038),new V(-.046,.065,-.07)]:[new V(.01,e,-.047),new V(.012,e,-.08),new V(-.004,e*1.26,-t)])}let u=new Oa(l);a.push(new Uo(u,10,i,7)),c(a,u.getPoint(1),i),c(o,u.getPoint(.36),i*1.1)}),[a,o,s].map(e=>$d(e))}let ne=te(v,ee,1),A=te(v,ee,1,!0),j=te(y,k,-1),M=[];for(let e=0;e<4;e++){let t=.038-e*.017;M.push({r:.0102-e*5e-4,points:[[.01,t,-.048],[-.009,t,-.084],[-.037,t,-.095],[-.06,t,-.08+e*.003]]})}M.push({r:.013,points:[[0,.026,-.018],[-.025,.038,-.025],[-.055,.041,-.028],[-.064,.037,-.044]]});let N=te(M,new V,1),re=te([{r:.0102,points:[[.042,-.156,O],[.037,-.14,O-.033],[.031,-.134,O-.069]]},...v.slice(1)],ee,1),P=new Nn,ie=new Nn;ie.scale.x=-1,c.add(P,ie),ne.forEach((e,t)=>{for(let n of[`position`,`normal`])e.morphAttributes[n]=[A[t].attributes[n],j[t].attributes[n],N[t].attributes[n],re[t].attributes[n]];let n=new W(e,[p,m,g][t]);P.add(n),ie.add(n.clone())});let ae=new V,F=new Pt,oe=new Pt,se=new V(0,0,1),ce=Nt.smoothstep;function le(e,t,n=0,r=0){t?(ae.lerpVectors(k,t.wrist,t.reach),ae.x-=.055*4*t.reach*(1-t.reach),ae.z+=t.pump):(ae.copy(k).applyQuaternion(l.quaternion).add(l.position),ae.x-=.009*n,ae.z+=.017*n);let a=t||r>=.115?0:Math.sin(Math.PI*r/.115);ae.y+=.003*a,ae.x*=-1;for(let{arm:o,side:s}of S){let c=s>0?P:ie,u=s>0?e:1-e,d=ce(u,.48,.96),f=4*d*(1-d),p=ce(u,.71,.98),m=ce(u,.47,.67)-p;c.position.lerpVectors(ee,ae,d),c.position.x=s*(c.position.x+f*(i?.05:.073)),c.position.y-=f*(i?.039:.021),c.position.z+=f*(i?.045:.018),t?F.identity().slerp(t.rotation,t.reach):F.copy(l.quaternion),s>0&&(F.y*=-1,F.z*=-1),c.quaternion.identity().slerp(F,d).multiply(oe.setFromAxisAngle(se,s*(f*.64+d*(n*.14-.05*a)))),o.position.copy(c.position);let h=t?ce(t.reach,0,.84):.24*n,g=t?t.curl*h:0,_=t?t.reach:.22*ce(r,.02,.115);for(let e of c.children){let t=e.morphTargetInfluences;t[0]=m+p*(h-g),t[1]=p*(1-h),t[2]=p*g,t[3]=(1-m-p)*_}}}le(0);function ue(e){p.color.set(e.glove),m.color.set(e.pad),g.color.set(e.trim),h.color.set(e.jerseyStyle===`stealth`?`#4f5a66`:`#dde7ec`);let n=new H(e.jersey);e.jerseyStyle===`stealth`?(f.color.copy(n).multiplyScalar(.65),f.map=u,f.bumpMap=u,f.roughness=.92):e.jerseyStyle===`mesh`?(f.color.copy(n).multiplyScalar(1.15),f.map=u,f.bumpMap=u,f.roughness=.76):e.jerseyStyle===`pro`||e.jerseyStyle===`fade`?(f.color.copy(n).multiplyScalar(e.jerseyStyle===`fade`?1.4:1.3),f.map=u,f.bumpMap=t,f.roughness=.58):e.jerseyStyle===`tiger`||e.jerseyStyle===`digicam`?(f.color.copy(n).lerp(new H(e.trim),.25),f.map=t,f.bumpMap=u,f.roughness=.82):(f.color.copy(n).multiplyScalar(1.42),f.map=t,f.bumpMap=t,f.roughness=.9),f.needsUpdate=!0}return ue(n),c.traverse(e=>e.layers.set(2)),{pair:c,right:P,left:ie,support:l,fitArms:E,setKit:ue}}function Fh(e,t,n,r){let i=e.getContext(`2d`),a=e.width,o=e.height;i.clearRect(0,0,a,o);let s=t.jersey,c=t.trim,l=t.jerseyStyle;if(l===`fade`){let e=i.createLinearGradient(0,0,0,o);e.addColorStop(0,c),e.addColorStop(.45,s),e.addColorStop(1,`#101820`),i.fillStyle=e,i.fillRect(0,0,a,o)}else i.fillStyle=l===`stealth`?`#161b22`:s,i.fillRect(0,0,a,o);if(l===`mesh`){i.fillStyle=`#0000002c`;for(let e=0;e<o;e+=12)for(let t=e%24==0?0:6;t<a;t+=12)i.fillRect(t,e,5,5)}else if(l===`pro`)i.save(),i.fillStyle=c,i.globalAlpha=.85,i.beginPath(),i.moveTo(0,o*.65),i.lineTo(a,o*.28),i.lineTo(a,o*.44),i.lineTo(0,o*.81),i.fill(),i.fillStyle=`#ffffff`,i.globalAlpha=.35,i.fillRect(0,o*.1,a,12),i.restore();else if(l===`tiger`){i.fillStyle=`#0c121877`;for(let e=0;e<14;e++){i.beginPath();let t=e*40;i.moveTo(0,t),i.quadraticCurveTo(a*.5,t+(e%2?26:-26),a,t+14),i.lineTo(a,t+28),i.quadraticCurveTo(a*.5,t+(e%2?42:-10),0,t+18),i.fill()}}else if(l===`digicam`)for(let e=0;e<o;e+=28)for(let t=0;t<a;t+=28){let n=(t*7+e*13>>4)%5;i.fillStyle=n===0?`#0d141a88`:n===1?`#ffffff24`:n===2?c+`55`:`transparent`,i.fillRect(t,e,28,28)}else l===`stealth`&&(i.strokeStyle=c,i.lineWidth=5,i.strokeRect(24,24,a-48,o-48));for(let e of[-1,1])i.save(),e<0&&(i.translate(a,0),i.scale(-1,1)),i.fillStyle=c,i.beginPath(),i.moveTo(0,40),i.lineTo(92,160),i.lineTo(70,416),i.lineTo(0,486),i.fill(),i.strokeStyle=`#ffffff55`,i.setLineDash([4,3]),i.lineWidth=1.4,i.stroke(),i.restore();for(let e=0;e<o;e+=5){i.fillStyle=`#05090f30`;for(let t=e%2*2;t<a;t+=5)i.fillRect(t,e,1,2)}let u=i.createLinearGradient(0,o*.64,0,o);if(u.addColorStop(0,`#00000000`),u.addColorStop(1,`#020306b0`),i.fillStyle=u,i.fillRect(0,0,a,o),i.fillStyle=c,i.fillRect(0,0,a,18),i.fillRect(0,o-18,a,18),i.fillStyle=`#090e1499`,i.fillRect(0,0,26,o),i.fillRect(a-26,0,26,o),n===`back`){let e=(t.jerseyName||`PLAYER`).toUpperCase().slice(0,12),n=(t.jerseyNumber||`07`).toUpperCase().slice(0,2);i.textAlign=`center`,i.fillStyle=`#060c12aa`,i.fillRect(46,56,a-92,66),i.font=`italic 900 44px Arial, sans-serif`,i.fillStyle=`#ffffff`,i.fillText(e,a/2,106,a-110),i.font=`italic 1000 220px Arial, sans-serif`,i.lineWidth=14,i.strokeStyle=`#070e14`,i.strokeText(n,a/2,348),i.fillStyle=l===`stealth`?c:`#ffffff`,i.fillText(n,a/2,348),i.font=`bold 20px monospace`,i.fillStyle=c,i.fillText((t.teamName||`SPEEDSOFT`).toUpperCase().slice(0,16),a/2,430,a-90)}else{let e=(t.teamName||`SPEEDSOFT`).toUpperCase().slice(0,16);r&&r.complete&&r.naturalWidth>0?(i.save(),i.beginPath(),i.arc(a/2,195,86,0,Math.PI*2),i.fillStyle=`#081018b0`,i.fill(),i.clip(),i.drawImage(r,a/2-156/2,195-156/2,156,156),i.restore()):Ih(i,t.teamLogo,a/2,192,c),i.textAlign=`center`,i.font=`italic 900 34px Arial, sans-serif`,i.fillStyle=`#ffffff`,i.fillText(e,a/2,326,a-90),i.font=`bold 26px monospace`,i.fillStyle=c,i.fillText(`#`+(t.jerseyNumber||`07`),a/2,366)}}function Ih(e,t,n,r,i){if(e.save(),e.translate(n,r),e.fillStyle=`#091119cc`,e.strokeStyle=i,e.lineWidth=7,e.beginPath(),e.arc(0,0,74,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=i,t===`preset:crown`)e.beginPath(),e.moveTo(-40,26),e.lineTo(-44,-22),e.lineTo(-16,4),e.lineTo(0,-34),e.lineTo(16,4),e.lineTo(44,-22),e.lineTo(40,26),e.closePath(),e.fill();else if(t===`preset:crosshair`){e.beginPath(),e.arc(0,0,32,0,2*Math.PI),e.stroke();for(let t=0;t<4;t++)e.rotate(Math.PI/2),e.fillRect(-4,18,8,34)}else if(t===`preset:wing`)for(let t of[-1,1]){e.save(),e.scale(t,1);for(let t=0;t<3;t++){let n=16-t*15;e.beginPath(),e.moveTo(3,n),e.lineTo(28+12*t,n-19),e.lineTo(19+12*t,n-4),e.lineTo(3,n+11),e.fill()}e.restore()}else if(t===`preset:hex`)for(let t of[46,22]){e.beginPath();for(let n=0;n<6;n++)e.lineTo(t*Math.sin(n*Math.PI/3),t*Math.cos(n*Math.PI/3));e.closePath(),e.stroke()}else if(t===`preset:shield`)e.beginPath(),e.moveTo(0,-40),e.lineTo(36,-24),e.lineTo(30,14),e.lineTo(0,44),e.lineTo(-30,14),e.lineTo(-36,-24),e.closePath(),e.fill();else if(t===`preset:vortex`)for(let t=0;t<4;t++)e.rotate(Math.PI/2),e.fillRect(8,-28,16,36);else t===`preset:skull`?(e.beginPath(),e.arc(0,-8,30,0,Math.PI*2),e.fill(),e.fillRect(-16,12,32,20),e.fillStyle=`#091119`,e.fillRect(-14,-14,10,10),e.fillRect(4,-14,10,10),e.fillRect(-3,2,6,10)):(e.beginPath(),e.moveTo(10,-44),e.lineTo(-26,4),e.lineTo(-2,4),e.lineTo(-14,44),e.lineTo(28,-4),e.lineTo(4,-4),e.closePath(),e.fill());e.restore()}function Lh(e,t,n){let r=e.getContext(`2d`),i=e.width,a=e.height;if(r.fillStyle=t===`mint`?`#20b494`:t===`crimson`?`#b82532`:t===`camo`?`#36443a`:`#141920`,r.fillRect(0,0,i,a),t===`checkered`){r.fillStyle=`#e8f0f6`;for(let e=0;e<a;e+=16)for(let t=0;t<i;t+=16)(t+e)/16%2==0&&r.fillRect(t,e,16,16)}else if(t===`stripe`)r.fillStyle=n,r.fillRect(0,a*.34,i,a*.32);else if(t===`carbon`){r.fillStyle=`#2c3540`;for(let e=0;e<a;e+=8)for(let t=0;t<i;t+=8)(t^e)&8&&r.fillRect(t,e,6,6)}else if(t===`camo`){r.fillStyle=`#1b241d`;for(let e=0;e<18;e++)r.fillRect(e*37%i,e*19%a,26,14);r.fillStyle=`#5e6b58`;for(let e=0;e<14;e++)r.fillRect((e*53+12)%i,(e*23+7)%a,18,12)}}function Rh(){let e=new Nn,t=new Nn;e.add(t);let n=document.createElement(`canvas`);n.width=512,n.height=512;let r=document.createElement(`canvas`);r.width=512,r.height=512;let i=document.createElement(`canvas`);i.width=256,i.height=64;let a=new ua(n);a.colorSpace=Be;let o=new ua(r);o.colorSpace=Be;let s=new ua(i);s.colorSpace=Be;let c=new es({color:1449253,roughness:.75,metalness:.12}),l=new es({color:1910320,roughness:.84,metalness:.06}),u=new es({color:2502973,roughness:.58,metalness:.22}),d=new es({color:1996916,roughness:.82,metalness:.04});a.anisotropy=o.anisotropy=4;let f=new es({map:a,roughness:.76,metalness:.04}),p=new es({map:o,roughness:.76,metalness:.04}),m=new es({color:2683080,roughness:.42,metalness:.32}),h=new es({color:2963010,roughness:.46,metalness:.28}),g=new es({color:1251104,roughness:.72,metalness:.1}),_=new es({color:1515304,roughness:.38,metalness:.35}),v=new es({color:2270975,roughness:.13,metalness:.78}),y=document.createElement(`canvas`);y.width=512,y.height=256;let b=y.getContext(`2d`),x=b.createLinearGradient(0,0,0,256);for(let[e,t]of[[0,`#4a719d`],[.42,`#c4d9ee`],[.494,`#ffffff`],[.51,`#48524d`],[.6,`#39483b`],[1,`#10131b`]])x.addColorStop(e,t);b.fillStyle=x,b.fillRect(0,0,512,256);for(let e=0;e<512;e++){let t=5+Math.sin(e*.16)*3+Math.sin(e*1.41)*2+Math.sin(e*.044)*2;b.fillStyle=`#15272a`,b.fillRect(e,129-t,1,t)}let S=new ua(y);S.mapping=303,S.colorSpace=Be,v.envMap=S;let C=new es({map:s,roughness:.85,metalness:.02}),w=new es({color:1317152,roughness:.28,metalness:.72}),T=new es({color:10005176,roughness:.24,metalness:.85}),E=new es({color:15463676,roughness:.65,metalness:.05}),D=dp(4,3);for(let e of[d,f,p,C,l,g,h])e.bumpMap=D,e.bumpScale=.0016,e.roughness=.85;let O=(e,n,r,i,a=0,o=0,s=0,c=.02,l=t)=>{let u=new W(new lp(e,n,r,2,c),i);return u.position.set(a,o,s),l.add(u),u},ee=new W(new _a(.56,.62,.05,48),new es({color:1120802,roughness:.45,metalness:.55}));ee.position.y=-.025,e.add(ee);let k=new W(new Bo(.54,.565,48),new Yr({color:5504975,side:2}));k.rotation.x=-Math.PI/2,k.position.y=.002,e.add(k);function te(e,t,n,r,i=!1){let a=[],o=[],s=[];n.forEach(([e,t,i,c],l)=>{for(let u=0;u<=32;u++){let d=u/32,f=(2*d-1)*r,p=(.003*Math.sin(19*f+8*e)+.0015*Math.cos(31*f-14*e))*Math.min(1,Math.abs(f)*1.3);a.push((t+p)*Math.sin(f),e+p*.3,c+(i+p)*Math.cos(f)),o.push(d,(e-n[0][0])/(n[n.length-1][0]-n[0][0]));let m=l*33+u;u<32&&l<n.length-1&&s.push(m,m+1,m+32+1,m+1,m+32+2,m+32+1)}});let c=new Fr;c.setAttribute(`position`,new U(a,3)),c.setAttribute(`uv`,new U(o,2)),c.setIndex(s),c.computeVertexNormals();let l=new W(c,t);return i&&(l.rotation.y=Math.PI),e.add(l),l}let ne=new Vo(1,24,16);function A(e,t,n,r,i,a,o,s){let c=new W(ne,t);return c.position.set(n,r,i),c.scale.set(a,o,s),e.add(c),c}function j(e,n,r,i,a=i){let o=new W(new _a(a,i,n.distanceTo(r),20),e);return o.position.lerpVectors(n,r,.5),o.quaternion.setFromUnitVectors(new V(0,1,0),r.clone().sub(n).normalize()),t.add(o),o}let M=V,N=[[.97,.19,.128,0],[1.035,.199,.132,0],[1.07,.182,.12,0],[1.095,.188,.125,0],[1.14,.18,.117,0],[1.29,.214,.14,0],[1.36,.233,.134,0],[1.408,.209,.107,0],[1.449,.099,.088,0]];te(t,f,N,Math.PI/2),te(t,p,N,Math.PI/2,!0),te(t,l,[[.795,.166,.09,0],[.867,.207,.132,0],[.946,.203,.138,0],[.985,.19,.128,0]],Math.PI),O(.095,.063,.02,c,0,.975,.141,.009),O(.072,.042,.005,T,0,.975,.153,.004),O(.063,.033,.006,u,0,.975,.155,.003),A(t,u,0,.976,0,.21,.063,.142),j(c,new M(0,1.426,0),new M(0,1.546,0),.092,.079),j(m,new M(0,1.438,0),new M(0,1.453,0),.116,.102);for(let e of[-1,1])O(.063,.116,.07,u,.15*e,.962,.099,.016).rotation.y=e*.62,O(.055,.016,.074,m,.15*e,.995,.099,.006).rotation.y=e*.62;let re=new W(new ha(.052,.17,8,20),w);re.position.set(.11,.92,-.19),re.rotation.z=-.24,t.add(re);let P=new W(new _a(.024,.028,.05,16),T);P.position.set(.15,1.04,-.19),P.rotation.z=-.24,t.add(P);let ie=new Nn;ie.position.set(0,1.608,0),t.add(ie);let ae=l.clone();ae.color.setHex(1710880),A(ie,ae,0,.024,-.019,.13,.164,.148);let F=new W(new Ro([[.134,-.028],[.137,-.025],[.135,-.019],[.134,-.015],[.132,-.006],[.13,0],[.13,.004],[.125,.018],[.123,.026],[.118,.028]].map(([e,t])=>new B(e,t)),64),C);F.position.set(0,.098,-.018),F.scale.z=1.12,ie.add(F);for(let e of[-1,1])O(.039,.18,.016,C,e*.032,.026,-.17,.006,ie).rotation.set(.24,0,e*.3);let oe=Object.keys(of).map(e=>{let t=sf(e,_,v,m,c,T);return ie.add(t),t});for(let e of[-1,1]){let n=new M(e*.097,.886,0),r=new M(e*.146,.494,.082+e*.068),i=new M(e*.182,.105,-.022+e*.105);j(l,n,r,.106,.084),A(t,l,r.x,r.y,r.z,.086,.096,.092),j(l,r,i,.081,.052);let a=O(.054,.17,.146,u,e*.209,.691,r.z*.5,.02);a.rotation.z=e*.12,O(.06,.024,.144,h,e*.201,.754,r.z*.5,.009);for(let e of[.1,.25,.8]){let t=r.clone().lerp(i,e),n=.084-e*.029;j(e===.8?m:u,t,t.clone().lerp(i,.05),n,n)}A(t,h,r.x,r.y,r.z+.066,.078,.107,.049);for(let e=-1;e<=1;e++)O(.103,.009,.016,e===1?m:u,r.x,r.y+.031*e,r.z+.11,.004);let o=new Nn;o.position.set(i.x,0,i.z),o.rotation.y=e*.18,t.add(o),O(.141,.045,.264,E,0,.025,.042,.021,o),A(o,c,0,.066,.044,.073,.058,.134),O(.137,.094,.139,c,0,.088,-.018,.04,o);for(let e=0;e<4;e++)O(.068,.009,.013,h,0,.122-e*.006,.046+e*.018,.004,o);O(.013,.022,.085,m,e*.066,.077,.045,.006,o).rotation.x=.32}let se=new Nn;se.position.set(.16,1.154,.338),se.rotation.set(-.18,1.36,.03),t.add(se);let ce=new Nn;t.add(ce);let le=[-1,1].map(e=>{let n=t.children.length,r=new M(.224*e,1.348,0),i=new M(.272*e,1.062,.113);A(t,d,r.x,r.y,0,.082,.089,.091),j(d,r,i,.082,.061);let a=e=>r.clone().lerp(i,e);j(m,a(.3),a(.43),.079,.076),j(E,a(.475),a(.488),.075,.074),A(t,h,i.x,i.y,i.z,.076,.084,.081),ce.add(...t.children.slice(n));let o=new Nn,s=new Nn;t.add(o,s),o.position.copy(i);function c(e,t,n,r,i){let a=new W(new _a(r,n,t-e,16),i);a.position.y=(e+t)/2,o.add(a)}c(0,1,.066,.039,d),c(.38,.72,.058,.048,m),c(.72,1,.049,.041,g),A(s,g,0,0,0,.047,.056,.032),A(s,h,0,0,.024,.038,.038,.012);for(let e=0;e<4;e++)A(s,g,(e-1.5)*.021,.066-.005*Math.abs(e-1),-.006,.011,.047-.005*Math.abs(e-1),.013);return A(s,g,-e*.042,.01,.012,.021,.046,.021).rotation.z=e*.62,{fore:o,palm:s,side:e}});af(t);let ue=new Nn;t.add(ue);for(let e of[-1,1]){let t=[[.814,.303,.039,.048],[.842,.304,.038,.048],[.85,.305,.038,.046],[.865,.306,.035,.054],[.888,.306,.033,.051],[.96,.303,.024,.065],[1.017,.298,.019,.07],[1.033,.294,.016,.065],[1.048,.292,.014,.073],[1.063,.29,.012,.068],[1.086,.285,.01,.074],[1.16,.272,.008,.079],[1.19,.264,.006,.084],[1.202,.26,.004,.08],[1.25,.248,0,.09],[1.31,.232,0,.096],[1.35,.218,0,.094],[1.391,.202,0,.076],[1.412,.188,0,.054],[1.425,.175,0,.026],[1.43,.16,0,.001]],n=new Fr,r=[],i=[],a=[];t.forEach(([o,s,c,l],u)=>{for(let n=0;n<=32;n++){let d=2*Math.PI*n/32,f=l*(1+.025*Math.sin(7*d+u*.47)+.018*Math.cos(11*d-u*.64));r.push(s*e+f*Math.sin(d),o+.004*Math.cos(3*d+u*.5),c+f*Math.cos(d)),i.push(n/32,(o-.814)/.616);let p=u*33+n;n<32&&u<t.length-1&&a.push(p,p+1,p+32+1,p+1,p+32+2,p+32+1)}u<t.length-1&&n.addGroup(u*32*6,192,u<2?2:+(u<7||u===12))}),n.setAttribute(`position`,new U(r,3)),n.setAttribute(`uv`,new U(i,2)),n.setIndex(a),n.computeVertexNormals();let o=new W(n,[d,m,g]);o.renderOrder=2,ue.add(o)}let de=!1,fe=new M(0,1,0),pe=new M,me,he=``,ge,_e;function ve(e){Fh(n,e,`front`,ge),Fh(r,e,`back`,ge),Lh(i,e.headband,e.trim),a.needsUpdate=!0,o.needsUpdate=!0,s.needsUpdate=!0}function ye(e,t){_e=e,d.color.set(e.jersey),g.color.set(e.glove),h.color.set(e.pad),m.color.set(e.trim);for(let t of oe)t.visible=t.name===e.maskModel;if(_.color.set(e.maskColor),v.color.setHex(rp[e.lensTint]??rp.clear),v.emissive.copy(v.color).multiplyScalar(.07),v.envMapIntensity=1.55,e.lensTint===`clear`&&v.color.setHex(11779784),k.material.color.set(e.trim),e.teamLogo.startsWith(`data:image/`)&&e.teamLogo!==he){he=e.teamLogo;let n=new Image;n.onload=()=>{he===n.src&&(ge=n,_e&&ve(_e),t?.())},n.src=e.teamLogo}else e.teamLogo.startsWith(`data:image/`)||(he=``,ge=void 0);ve(e)}function be(e,t){if(me===e)return!1;me=e,de=t;let n=e.clone();return n.visible=!0,n.position.z+=t?.355:.267,se.clear().add(n),!0}function xe(t,n=0,r=!1){se.visible=ce.visible=!r,ue.visible=r,ie.rotation.y=.065*Math.sin(t*.79),ie.rotation.x=.028*Math.sin(t*1.9),se.rotation.x=-.18+.015*Math.sin(t*1.9),de?se.position.x=.05:se.position.x=.155,se.updateMatrix();for(let{fore:e,palm:t,side:n}of le)e.visible=!r,n>0?t.position.set(-.012,-.17,.005):de?t.position.set(.025,-.18,-.084):t.position.set(.022,-.145,-.235),r?t.position.set(.302*n,.794,.038):t.position.applyMatrix4(se.matrix),t.rotation.set(r?3.08:0,r?n*1.2:0,0),pe.subVectors(t.position,e.position),e.scale.y=pe.length(),e.quaternion.setFromUnitVectors(fe,pe.normalize());e.rotation.y=n}return{group:e,setKit:ye,setReplica:be,animate:xe}}var zh=new Hn,Bh=new Ys(70,1,.03,70),Vh=new Bd({alpha:!1,antialias:!0});Vh.toneMapping=4,Vh.toneMappingExposure=1.06,Vh.shadowMap.enabled=!0,Vh.shadowMap.type=1,document.body.append(Vh.domElement),zh.fog=new Vn(8164774,.013),zh.background=new H(1779247);var Hh=new jh,Uh=new qc(Vh),Wh=Uh.fromScene(Hh,.025).texture;Hh.dispose(),Uh.dispose(),zh.environment=Wh,zh.environmentIntensity=.58,zh.add(new Ls(15661311,7373200,1.05));var Gh=new nc(16774630,2.35);Gh.position.set(-5,11,6),Gh.castShadow=!0,Gh.shadow.mapSize.set(1024,1024),Gh.shadow.camera.left=-13,Gh.shadow.camera.right=13,Gh.shadow.camera.top=17,Gh.shadow.camera.bottom=-17,Gh.shadow.camera.near=2,Gh.shadow.camera.far=26,Gh.shadow.bias=-7e-4,Gh.shadow.normalBias=.025,zh.add(Gh);var Kh=new nc(12377087,.65);Kh.position.set(6,7,-8),zh.add(Kh);var qh=new ma,Jh=new Map,Yh=dp(2,2,.75);function Xh(e,t,n,r,i,a,o,s){if(!Jh.has(t)||t===16732181){let e=t===2437950||t===4341049,n=t===16732181;Jh.set(t,new es({color:t,roughness:e?.38:n?.36:.58,metalness:e?.68:n?.42:.12,...e||n?{}:{bumpMap:Yh,bumpScale:.004}}))}let c=new W(qh,Jh.get(t));return c.position.set(n,r,i),c.scale.set(a,o,s),c.receiveShadow=t!==16777214,e.add(c),c}var Zh=new Ds,Qh=new Fs(Zh);function $h(e,n,r){let i=Qh.load(`./textures/`+e+`.webp`);return i.colorSpace=Be,i.wrapS=i.wrapT=t,i.repeat.set(n,r),i.anisotropy=Math.min(4,Vh.capabilities.getMaxAnisotropy()),i}var eg=$h(`clean_asphalt`,8,11.2);function tg(e,n){let r=Qh.load(`./textures/`+e+`_normal.png`);return r.wrapS=r.wrapT=t,r.repeat.copy(n.repeat),r}var ng=tg(`clean_asphalt`,eg),rg=fp(4),ig=up(3,2,!1),ag=$h(`concrete_floor_worn_001`,1,2),og=tg(`concrete_floor_worn_001`,ag);function sg(e,t){Jh.clear();let n=new Nn,r=e===`realstrike`,i=r||e===`cup`||e===`cqb`||e===`tourney`,a=e===`yard`,o=2437950,s=r?16734248:e===`cqb`?3718648:i?12713808:a?16757813:4384444,c=`#`+s.toString(16).padStart(6,`0`),l=cm.style===`panel`,u=l?[xp(!1,c),xp(!0,c)]:i?[bp(!1),bp(!0)]:[],d=new W(new zo(20,28),new es({color:r?new H(.68,.82,.92):i?new H(.92,.9,.92):a?new H(1.42,1.22,1.06):new H(1.15,1.26,1.38),map:i?vp():eg,aoMap:pp(lm),aoMapIntensity:.86,normalMap:i?null:ng,normalScale:new B(3,3),roughness:i?.92:.76,metalness:i?.02:.08}));d.rotation.x=-Math.PI/2,d.renderOrder=2,d.receiveShadow=!0,n.add(d);let f=new es({map:mp(r?`REALSTRIKE  /  NATIONS CUP`:t?t.toUpperCase():e===`arena`?`SPEEDSOFT`:sm[e===`tourney`?`cup`:e].name.toUpperCase(),i?`02`:a?`03`:`01`,c),roughness:.45,metalness:.15}),p=new Yr({map:hp(c,a)});for(let e of[-1,1]){let t=new W(new zo(28,3.5),p);t.position.set(e*9.76,4.25,0),t.rotation.y=-e*Math.PI/2,n.add(t);let r=new W(new zo(10,1.25),f);r.position.set(0,3.8,e*13.78),r.rotation.y=e===1?Math.PI:0,n.add(r);for(let t=-12;t<=12;t+=4){let r=Xh(n,o,e*9.74,2.95,t,.09,5.9,.16);r.castShadow=r.receiveShadow=!0,Xh(n,s,e*9.685,2.55,t,.018,.58,.072)}}Xh(n,o,0,6,0,20,.1,28);let m=new Yr({color:a?16771793:14414847,transparent:!0,opacity:.026,depthWrite:!1,blending:2,side:2}),h=new _a(.45,2.35,4.7,14,1,!0);for(let e=-12;e<=12;e+=4){for(let t of[5.36,5.88])Xh(n,o,0,t,e,20,.09,.14);for(let t=0;t<20;t++)Xh(n,o,t-9.5,5.62,e,1.12,.055,.075).rotation.z=(t%2?1:-1)*.48;for(let t of[-6,0,6]){Xh(n,o,t,5.26,e,3.95,.13,.48);for(let r of[-.125,.125])Xh(n,16777214,t,5.18,e+r,3.8,.05,.135).material.emissive.setHex(15399679);if(e===-8||e===0||e===8){let r=new W(h,m);r.position.set(t,2.82,e),n.add(r)}}}if(r)for(let e of[-1,1]){for(let t of[-11.8,11.8])Xh(n,s,e*3.7,.006,t,2.4,.005,.12),Xh(n,16777215,e*4.9,.006,t*.96,.09,.005,1.02);for(let t=-5;t<=5;t++)Xh(n,s,e*9.25,.005,t*2,.26,.004,1.15)}if(i){for(let e of[-1,1]){Xh(n,16777215,e*8.95,.003,0,.085,.004,26),Xh(n,16777215,0,.003,e*13,18,.004,.085),Xh(n,s,0,.003,e*10,8,.004,.12);for(let t=-6;t<=6;t++)Xh(n,16777215,e*8.85,.003,t*2,.28,.004,.06)}Xh(n,16777215,0,.003,0,18,.004,.075);let e=new W(new Bo(1.78,1.85,48),new Yr({color:16777215}));e.rotation.x=-Math.PI/2,e.position.y=.006,n.add(e)}else if(a)for(let e of[-8.9,8.9])for(let t=-13;t<=13;t++)Xh(n,s,e,.003,t,.5,.004,.19).rotation.y=.55;else{for(let e of[-7,7])Xh(n,s,e,.002,0,.07,.004,28);for(let e of[-9,9])Xh(n,12899544,0,.002,e,14,.004,.07)}for(let e of lm){let{x:t,z:r}=e.getCenter(new V),{x:c,y:d,z:f}=e.getSize(new V),p=d>4,m=Xh(n,p?9016991:i?d>2?2643635:14740730:a?d>2?10699305:5534325:d>2?4215651:11911881,t,d/2,r,c,d,f);if(m.renderOrder=p?2:-1,m.castShadow=!p,m.receiveShadow=!0,i&&!p?(m.material.color.setHex(16777215),m.material.map=u[Number(d>2)],m.material.roughness=l?.81:.33,m.material.metalness=.04,m.material.bumpMap=l?null:ig,m.material.bumpScale=.003):(m.material.map=p?ag:a?null:ig,!p&&a?(m.material.bumpMap=rg,m.material.bumpScale=.022,m.material.roughness=.45,m.material.metalness=.52):p&&(m.material.bumpMap=null,m.material.normalMap=og,m.material.normalScale.set(4,4),m.material.roughness=.86,m.material.metalness=.03)),p){m.geometry=qh.clone();let e=m.geometry.getAttribute(`uv`);for(let t=0;t<e.count;t++)e.setX(t,e.getX(t)*Math.max(c,f)/3);a?m.material.color.setRGB(1.45,1.25,1.12):m.material.color.setRGB(1.28,1.42,1.62)}else{m.geometry=Kp(e);let t=m.geometry.getAttribute(`position`),n=m.geometry.getAttribute(`uv`),r=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){let a=t.getY(e)/d+.5,o=Math.floor(6*e/t.count);l?(o===2||o===3||(o<2?f:c)<.3)&&n.setXY(e,.005,.5):i&&(o===2||o===3||d<2&&(o<2?f:c)<1.5)&&n.setX(e,.94);let s=l?.76+.22*a:.46+.65*a;r.fill(s,3*e,3*e+3)}m.geometry.setAttribute(`color`,new xr(r,3)),m.material.vertexColors=!0,m.scale.setScalar(1)}if(!(!p&&l)){if(!p&&i){for(let e of[.27,d-.32]){let i=Xh(n,d>2?s:2247334,t,e,r,1,1,1);i.geometry=new lp(c+.014,.56,f+.014,2,.26),i.scale.y=.22}continue}if(!p&&a){for(let e=.22;e<c-.1;e+=.38)Xh(n,4341049,t-c/2+e,d/2,r,.048,d-.34,f+.035);for(let e=.22;e<f-.1;e+=.38)Xh(n,4341049,t,d/2,r-f/2+e,c+.035,d-.34,.048)}Xh(n,o,t,.07,r,c+.01,.14,f+.01),Xh(n,p?o:s,t,p?3.7:d-.12,r,c+.01,p?.6:.08,f+.01)}}for(let e of[-1,1]){let t=_m(e>0,0),r=e>0?2748366:16738601,i=document.createElement(`canvas`);i.width=512,i.height=96;let a=i.getContext(`2d`);a.fillStyle=`#101c27`,a.fillRect(0,0,512,96),a.fillStyle=`#`+r.toString(16),a.fillRect(0,88,512,8),a.font=`italic 900 56px Arial`,a.textAlign=`center`,a.fillText(e>0?`TEAL  /  PIT`:`ORANGE  /  PIT`,256,65);let s=new ua(i);s.colorSpace=Be;let c=new W(new zo(3.9,.73),new Yr({map:s}));c.position.set(t.x,2.69,e*13.77),c.rotation.y=e>0?Math.PI:0,n.add(c),Xh(n,o,t.x,.009,t.z,4.1,.012,1.64),Xh(n,r,t.x,.018,e*12.04,4.1,.009,.09);for(let e of[-1,1])Xh(n,r,t.x+e*2,.018,t.z,.09,.009,1.64)}let g=new Nn;n.add(g);let _=new Yr({color:16777215}),v=dm.map(e=>{let{x:t,y:n,z:r}=e.getCenter(new V);Xh(g,o,t,.6,r,.08,1.2,.08).castShadow=!0,Xh(g,o,t,.035,r,.42,.07,.32).receiveShadow=!0,Xh(g,o,t,n,r-.025,.85,.91,.15).castShadow=!0;let i=Xh(g,16732181,t,n,r,.78,.84,.16);i.castShadow=i.receiveShadow=!0;let a=new W(new Bo(.18,.23,32),_);return a.position.set(t,n,r+.081),g.add(a),i});return af(n),n.updateMatrixWorld(!0),n.traverse(e=>{e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1}),{root:n,practiceTargets:g,plates:v}}var cg=new Map,lg,{practiceTargets:ug,plates:dg}=fg(`cup`);function fg(e){hm(e),lg&&zh.remove(lg),cg.has(e)||cg.set(e,sg(e));let t=cg.get(e);return lg=t.root,zh.add(t.root),t}function pg(e){({practiceTargets:ug,plates:dg}=fg(e))}function mg(e){gm(e),lg&&zh.remove(lg);let t=`tourney:`+e;cg.has(t)||cg.set(t,sg(`tourney`,`TOURNEY LV ${e}`));let n=cg.get(t);lg=n.root,zh.add(n.root),{practiceTargets:ug,plates:dg}=n}Gh.shadow.autoUpdate=!1;var hg,gg=!1;function _g(e){(lg!==hg||gg!==ug.visible)&&(Gh.shadow.needsUpdate=!0,hg=lg,gg=ug.visible),Vh.render(zh,e)}var vg=new Zs(15661311,0,16,.34,.65,1.6);vg.visible=!1,zh.add(vg,vg.target);var yg=new Hn;yg.environment=Wh,yg.environmentIntensity=.94;var bg=Gh.clone();bg.castShadow=!1,yg.add(new Ls(16186367,7308440,1.65),bg);var xg=new Nn;yg.add(xg);var Sg=[],Cg=new nc(13559551,1.6);Cg.position.set(-2,2,-3),yg.add(Cg);var wg=$h(`denim_fabric_06`,1.5,1.5),Tg=[];function Eg(e,t,n){let r=Cp[e];Sg[e]||(Sg[e]=jp(r,t),af(Sg[e].group),Tg[e]=Ph(r.name,wg,n),af(Tg[e].pair)),xg.clear(),xg.add(Sg[e].group,Tg[e].pair),Tg.forEach((t,n)=>{t.pair.visible=n===e}),Sg.forEach((t,n)=>{t.group.visible=n===e})}function Dg(e,t){let n=Sg[e],r=n.group.visible;xg.remove(n.group);let i=jp(Cp[e],t);return i.group.visible=r,af(i.group),Sg[e]=i,r&&xg.add(i.group),i}function Og(e){Tg.forEach(t=>t.setKit(e))}var kg=new Ys(65,1,.01,2);Vh.autoClear=!1,kg.layers.enable(2);var Ag=new Hn;Ag.background=new H(592396),Ag.environment=Wh,Ag.environmentIntensity=.95;var jg=new nc(16774372,2.2);jg.position.set(-2.5,4,3.5);var Mg=new nc(7137535,1.35);Mg.position.set(3,2.5,-3);var Ng=new nc(16747586,.8);Ng.position.set(-3,1.4,-2.5),Ag.add(new Ls(15923455,3491673,1.35),jg,Mg,Ng);var Pg=Rh();Ag.add(Pg.group);var Fg=new Ys(34,1,.05,20);Fg.position.set(0,1.12,3.35),Fg.lookAt(0,.92,0);var Ig=[{name:`TEAM SYG`,tag:`SYG`,color:10741301,hex:`#a3e635`,field:`cqb`,fieldLabel:`Project N1`,mode:`match`},{name:`MONK CUSTOMS`,tag:`MNK`,color:16734751,hex:`#ff5a1f`,field:`cup`,fieldLabel:`SYG Turf Arena`,mode:`flag`},{name:`N1 OUTLAWS`,tag:`N1O`,color:9133302,hex:`#8b5cf6`,field:`yard`,fieldLabel:`Tac City Yard`,mode:`match`},{name:`TAPP SQUAD`,tag:`TPP`,color:16096779,hex:`#f59e0b`,field:`proc`,fieldLabel:`Procedural CQB`,mode:`flag`},{name:`POLARSTAR PRO`,tag:`PLS`,color:15485081,hex:`#ec4899`,field:`cqb`,fieldLabel:`Project N1`,mode:`hill`},{name:`TAC CITY ELITE`,tag:`TAC`,color:15680580,hex:`#ef4444`,field:`proc`,fieldLabel:`Procedural CQB`,mode:`match`}],Lg=[`D5`,`D4`,`D3`,`D2`,`D1`,`PRO`];function Rg(e){let t=[0,100,200,300,420,560],n=0;for(let r=0;r<t.length;r++)e>=t[r]&&(n=r);return{rank:Lg[n],index:n,floor:t[n],next:t[Math.min(t.length-1,n+1)]}}function zg(e,t){let n=Math.min(14,e*2+Math.floor(t/2));return{reaction:Math.max(.14,Jm.normal.reaction-n*.022),error:Math.max(.46,Jm.normal.error-n*.05),speed:Math.min(1.24,1+n*.022),interval:Math.max(.12,Jm.normal.interval-n*.01)}}function Bg(e,t){let n=Jm[e];return{reaction:Math.max(.14,n.reaction*(1-t.communication*.025)),error:Math.max(.42,n.error*(1-t.accuracy*.025)),speed:Math.min(1.28,n.speed*(1+t.speed*.014)),interval:Math.max(.11,n.interval*(1-t.handling*.018))}}var Vg=`speedsoft.career.pro.v1`,Hg=[{id:`welcome`,tag:`CIRCUIT`,title:`Welcome to the 98-Tier Speedsoft Circuit`,body:`Earn XP & Credits in every match, bot game, or range drill to unlock cosmetic drip. Career wins award Skill Points & Division RP.`,read:!1},{id:`fairplay`,tag:`PATCH`,title:`Cosmetic-Only Loadouts & 360° Operator Studio`,body:`Every jersey pattern, mask, headband, and finish is purely cosmetic. Customize your name, number, and custom team logo in Customize.`,read:!1}],Ug=class{tier=1;xp=0;credits=120;divisionXp=40;skillPoints=2;bout=1;unlocked=[];skills={speed:0,accuracy:0,handling:0,communication:0};stats={kills:0,deaths:0,wins:0,losses:0,gamesPlayed:0,streak:0,bestStreak:0,bestDrill:0};history=[];messages=Hg.map(e=>({...e}));constructor(){this.syncStarterUnlocks(),this.load(),this.syncTierUnlocks(!1)}syncStarterUnlocks(){for(let e of Lf)e.tier<=1&&!this.unlocked.includes(e.id)&&this.unlocked.push(e.id)}get division(){return Rg(this.divisionXp)}get kd(){return this.stats.deaths?+(this.stats.kills/this.stats.deaths).toFixed(2):this.stats.kills}get winRate(){return this.stats.gamesPlayed?Math.round(this.stats.wins/this.stats.gamesPlayed*100):0}get handlingMultiplier(){return 1+this.skills.handling*.02}get playerSpeedMultiplier(){return 1+this.skills.speed*.012}get rivalSquad(){let e=Ig[(this.bout+this.division.index-1)%Ig.length];return e.field===`proc`?{...e,fieldLabel:`CQB Layout #`+String(this.bout+this.division.index).padStart(2,`0`)}:e}isUnlocked(e){let t=Lf.find(t=>t.id===e);return t?t.tier<=this.tier||this.unlocked.includes(e):!0}unlockWithCredits(e){return this.isUnlocked(e.id)?!0:this.credits<e.cost?!1:(this.credits-=e.cost,this.unlocked.includes(e.id)||this.unlocked.push(e.id),this.pushMessage(`DRIP`,`Unlocked: ${e.label}`,`Equipped-ready in Customize (${e.cost} Credits spent).`),this.save(),!0)}allocateSkill(e,t){return t>0&&(this.skillPoints<=0||this.skills[e]>=10)||t<0&&this.skills[e]<=0?!1:(this.skills[e]+=t,this.skillPoints-=t,this.save(),!0)}respecSkills(){let e=this.skills.speed+this.skills.accuracy+this.skills.handling+this.skills.communication;this.skills={speed:0,accuracy:0,handling:0,communication:0},this.skillPoints+=e,this.save()}startCareerMatch(e=`normal`){let t=this.rivalSquad;return new ph(this.bout%3==0?`hill`:this.bout%2==0?`flag`:t.mode,Bg(e,this.skills),zg(this.division.index,this.bout),2)}grantRangeDrill(e,t=7){let n=!this.stats.bestDrill||e<this.stats.bestDrill;return n&&(this.stats.bestDrill=e),this.credits+=45,this.addXp(75),this.save(),{isBest:n,gainedXp:75,gainedCredits:45,plates:t}}recordMatch(e){let t=this.division.rank,n=this.tier;this.stats.kills+=e.tags,this.stats.deaths+=e.deaths,this.stats.gamesPlayed++,e.won?(this.stats.wins++,this.stats.streak++,this.stats.bestStreak=Math.max(this.stats.bestStreak,this.stats.streak)):(this.stats.losses++,this.stats.streak=0);let r=(e.won?180:85)+e.tags*50+(e.rankedCareer?40:0),i=(e.won?90:45)+e.tags*20;this.credits+=i;let a=this.addXp(r),o=0;if(e.rankedCareer){this.bout++,e.won?(o=38+Math.min(20,e.tags*3),this.divisionXp+=o,this.skillPoints++):(o=-12,this.divisionXp=Math.max(0,this.divisionXp+o));let n=this.division.rank;Lg.indexOf(n)>Lg.indexOf(t)&&this.pushMessage(`DIVISION`,`Promoted to ${n} Division!`,`Strong performance bumped your squad into ${n}. Earned +1 Skill Point.`)}return a>0&&Rf[this.tier]&&this.pushMessage(`TIER`,`Reached Tier ${this.tier}`,`Milestone unlocked: ${Rf[this.tier]}.`),this.history.unshift({result:e.won?`W`:`L`,score:`${e.youScore}-${e.oppScore}`,mode:e.mode,arena:e.arena,tags:e.tags,deaths:e.deaths,xp:r}),this.history.length>8&&(this.history.length=8),this.save(),{gainedXp:r,gainedCredits:i,tiersGained:a,prevTier:n,divDelta:o}}addXp(e){let t=this.xp+e,n=0;for(;t>=100&&this.tier<98;)t-=100,this.tier++,n++;return this.xp=this.tier>=98?0:t,this.syncTierUnlocks(!0),n}syncTierUnlocks(e){for(let t of Lf)t.tier<=this.tier&&!this.unlocked.includes(t.id)&&(this.unlocked.push(t.id),e&&this.pushMessage(`UNLOCK`,`New Look: ${t.label}`,`Unlocked at Tier ${t.tier} in the Customize studio.`))}pushMessage(e,t,n){this.messages.unshift({id:Date.now()+`:`+Math.random().toString(36).slice(2,6),tag:e,title:t,body:n,read:!1}),this.messages.length>15&&(this.messages.length=15)}markAllRead(){for(let e of this.messages)e.read=!0;this.save()}save(){try{localStorage.setItem(Vg,JSON.stringify({tier:this.tier,xp:this.xp,credits:this.credits,divisionXp:this.divisionXp,skillPoints:this.skillPoints,bout:this.bout,unlocked:this.unlocked,skills:this.skills,stats:this.stats,history:this.history,messages:this.messages}))}catch{}}load(){try{let e=localStorage.getItem(Vg);if(!e)return;let t=JSON.parse(e);if(typeof t.tier==`number`&&(this.tier=Math.max(1,Math.min(98,t.tier))),typeof t.xp==`number`&&t.xp>=0&&(this.xp=t.xp),typeof t.credits==`number`&&t.credits>=0&&(this.credits=t.credits),typeof t.divisionXp==`number`&&t.divisionXp>=0&&(this.divisionXp=t.divisionXp),typeof t.skillPoints==`number`&&t.skillPoints>=0&&(this.skillPoints=t.skillPoints),typeof t.bout==`number`&&t.bout>=1&&(this.bout=t.bout),Array.isArray(t.unlocked))for(let e of t.unlocked)this.unlocked.includes(e)||this.unlocked.push(e);t.skills&&(this.skills={...this.skills,...t.skills}),t.stats&&(this.stats={...this.stats,...t.stats}),Array.isArray(t.history)&&(this.history=t.history.slice(0,8)),Array.isArray(t.messages)&&(this.messages=t.messages.slice(0,15))}catch{}}},Wg=new V;function Gg(e,t,n,r,i,a=10){e.copy(i).multiply(r.scale).applyQuaternion(r.quaternion).add(r.position);let o=-e.z,s=Math.min(o,a*.5),c=s/o*n.projectionMatrix.elements[5]/t.projectionMatrix.elements[5];return e.set(e.x*c,e.y*c,-s).applyQuaternion(t.quaternion).add(t.position)}function Kg(e,t,n,r,i,a,o,s){Gg(Wg,i,a,o,s,i.position.distanceTo(t));let c=Math.min(1,n/r),l=Math.max(0,(n-q.tracerTime)/r);e.visible=c>l,e.visible&&(e.position.lerpVectors(Wg,t,(c+l)/2),e.lookAt(t),e.scale.set(.003,.003,Wg.distanceTo(t)*(c-l)))}function qg(e){let t=new Yr({color:6815608}),n=new Yr({color:9824630,vertexColors:!0,transparent:!0,depthWrite:!1}),r=Array.from({length:3},()=>{let r=new Mi(new _a(1,1,1,5,1,!0).rotateX(Math.PI/2),t,32),i=new wi(new Float32Array(128).fill(1),4);i.setUsage(qe);let a=new Lo(.011,0);a.setAttribute(`color`,i);let o=new Mi(a,n,32);for(let t of[r,o])t.instanceMatrix.setUsage(qe),t.frustumCulled=!1,t.visible=!1,t.count=0,e.add(t);return{trails:r,dots:o,fade:i}}),i=r.length-1,a=new Mn,o=new an,s=new H(13161178),c=new H,l=new V,u=new V(0,0,1),d=new Yr({color:16777215,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),f=new Mi(new ga(.01,7),d,160);f.frustumCulled=!1,f.visible=!1,f.count=0,f.instanceMatrix.setUsage(Ke),e.add(f);let p=0;function m(e,t,n=`#dce6ed`,r=Math.random){let i=1/0;l.set(0,0,1);for(let n of[`x`,`y`,`z`])for(let r of[-1,1]){let a=r<0?t.min:t.max,o=Math.abs(e[n]-a[n]);o<i&&(i=o,l.set(0,0,0),l[n]=r)}a.position.copy(e).addScaledVector(l,.004),a.quaternion.setFromUnitVectors(u,l),a.rotateZ(r()*Math.PI*2);let o=.75+r()*.55;a.scale.set(o,o,1),a.updateMatrix(),f.setMatrixAt(p,a.matrix),c.set(n).lerp(s,.72),f.setColorAt(p,c),f.instanceMatrix.addUpdateRange(p*16,16),f.instanceColor.addUpdateRange(p*3,3),p=(p+1)%160,f.count=Math.min(160,f.count+1),f.visible=!0,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0)}function h(){p=0,f.count=0,f.visible=!1}function g(){let{trails:e,dots:t}=r[i];e.visible=t.visible=!1,e.count=t.count=0}function _(e,t,n,s,c,l,u){if(g(),!e.length&&!t.length)return;i=(i+1)%r.length;let{trails:d,dots:f,fade:p}=r[i];for(let t of e)if(Kg(a,t.end,n-t.start,t.duration,s,c,l,u),a.visible&&(a.updateMatrix(),d.setMatrixAt(d.count++,a.matrix),d.count===32))break;for(let e of t)if(p.setW(f.count,e.opacity),f.setMatrixAt(f.count++,o.makeTranslation(e.position)),f.count===32)break;for(let e of[d,f])e.visible=e.count>0,e.visible&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0);f.visible&&(p.clearUpdateRanges(),p.addUpdateRange(0,f.count*4),p.needsUpdate=!0)}function v(t,n){for(let{trails:e,dots:t}of r)for(let n of[e,t])n.visible=!0,n.count=1,n.setMatrixAt(0,o.makeScale(.001,.001,.001).setPosition(0,0,-1)),n.instanceMatrix.needsUpdate=!0;t.render(e,n);for(let{trails:e,dots:t}of r)e.visible=t.visible=!1,e.count=t.count=0}function y(e){t.color.set(e),n.color.set(e).lerp(new H(16777215),.25)}return{clear:g,draw:_,warmup:v,setColor:y,addMark:m,clearMarks:h}}function Jg(e,t){let n=1/0,r=new V;for(let i of[`x`,`y`,`z`])for(let a of[-1,1]){let o=a<0?t.min:t.max,s=Math.abs(e[i]-o[i]);s>=n||(n=s,r.set(0,0,0),r[i]=a)}return r}var Yg=class{position;velocity;age=0;bounced=!1;get opacity(){return Math.max(0,1-(this.age/.95)**2)}direction=new V;constructor(e,t,n,r=Math.random){let i=Jg(e,t);this.position=e.clone().addScaledVector(i,.0181),this.velocity=n.clone().reflect(i).multiplyScalar(12+r()*10);let a=(r()-.5)*18,o=(r()-.5)*9;this.velocity.x+=i.y?a:i.z*a,this.velocity.z+=i.y?o:-i.x*a,i.y||(this.velocity.y+=o)}step(e,t=!0){this.age+=e;let n=Math.exp(-e*3.5);this.velocity.x*=n,this.velocity.z*=n,this.age<.18&&(this.velocity.y*=n),this.velocity.y-=9.81*e;let r=this.direction.copy(this.velocity).normalize(),{hit:i,distance:a}=Sm(this.position,r,this.velocity.length()*e,t?cm.bounds:cm.matchBounds);if(this.position.addScaledVector(r,a),i){let e=Jg(this.position,i);this.position.addScaledVector(e,1e-4),this.velocity.reflect(e).multiplyScalar(.27),e.y>0&&(this.bounced&&(this.velocity.y=0),this.bounced=!0)}return this.opacity}},J=e=>document.getElementById(e),Y=new Ug,X=ep(),Xg=Qf(),Zg=Cp.map(e=>Xf(e.name)),Qg=new Cm,$g=Th(zh),Z,e_=``,t_=`career`,n_=new kh,r_=new Ah,i_=Cp.map(({profile:e},t)=>{let n=new vm(e);return n.setMagazine(Zg[t].mag),n}),Q=0,$=i_[0],a_=new Set,o_=new Set,s_=!1,c_=!1,l_,u_=Vh.domElement;u_.tabIndex=-1;var d_=Dh(Vh),f_=qg(zh),p_=[],m_=new V,h_=new V,g_=new V,__=new Jr,v_=new V,y_=new V,b_=0,x_=!1,S_=0,C_=0,w_=-1,T_=0,E_=0,D_=0,O_=!1,k_=0,A_=0,j_=``,M_=new Set,N_=[],P_=[{id:`realstrike`,label:sm.realstrike.name,tag:`NATIONS CUP · 3V3`,bars:sm.realstrike.barricades,fieldId:`realstrike`},{id:`cup`,label:sm.cup.name,tag:`SPEEDQB TURF`,bars:sm.cup.barricades,fieldId:`cup`},{id:`cqb`,label:sm.cqb.name,tag:`HARD PANELS`,bars:sm.cqb.barricades,fieldId:`cqb`},{id:`yard`,label:sm.yard.name,tag:`TAC CITY`,bars:sm.yard.barricades,fieldId:`yard`},{id:`arena`,label:sm.arena.name,tag:`TRAINING`,bars:sm.arena.barricades,fieldId:`arena`},...[1,2,3].map(e=>({id:`proc:${e}`,label:`Tourney Seed #0${e}`,tag:`CIRCUIT PANELS`,bars:om(e).map(([e,t,n,r,i])=>$p(e,t,n,r,i)),procSeed:e}))],F_=new URLSearchParams(location.hash.slice(1)),I_=F_.get(`room`)??``,L_=F_.get(`map`)??``;(!/^[a-zA-Z0-9_-]{8,80}$/.test(I_)||!P_.some(e=>e.id===L_))&&(I_=``);var R_,z_=!1,B_=``,V_=!I_&&new URLSearchParams(location.search).get(`play`)===`realstrike`,H_=I_?`room`:V_?`match`:`career`,U_=`cup`,W_=`play`,G_=`operator`,K_=`spin`,q_=!1,J_=.38,Y_=.14,X_=!1,Z_=0,Q_=0,$_=-1/0,ev=-1/0,tv=!0;Zh.onLoad=()=>{tv=!0};var nv=J(`menu`),rv=new Ys(32,1,.01,5);rv.layers.enable(1);var iv=J(`allies`),av=J(`enemies`),ov=J(`seriesLen`),sv=J(`graphics`),cv=J(`optics`);try{let e=localStorage.getItem(`speedsoft.allies`);e&&(iv.value=e);let t=localStorage.getItem(`speedsoft.enemies`);t&&(av.value=t);let n=localStorage.getItem(`speedsoft.map`);n&&P_.some(e=>e.id===n)&&(U_=n)}catch{}iv.onchange=()=>{try{localStorage.setItem(`speedsoft.allies`,iv.value)}catch{}},av.onchange=()=>{try{localStorage.setItem(`speedsoft.enemies`,av.value)}catch{}};var lv=J(`preview`);lv.onpointerdown=e=>{X_=!0,Z_=e.clientX,Q_=e.clientY,lv.setPointerCapture(e.pointerId)},lv.onpointermove=e=>{X_&&(J_-=(e.clientX-Z_)*.011,Y_=Nt.clamp(Y_+(e.clientY-Q_)*.008,-.42,.62),Z_=e.clientX,Q_=e.clientY,K_===`spin`&&(K_=`front`,Hv(``)),q_&&(q_=!1,J(`aimPreview`).setAttribute(`aria-pressed`,`false`)),tv=!0)},lv.onpointerup=lv.onpointercancel=()=>{X_=!1};var uv=Array.from(J(`navTabs`).querySelectorAll(`button`)),dv={home:`viewHome`,play:`viewPlay`,customize:`viewCustomize`,career:`viewCareer`,stats:`viewStats`,settings:`viewSettings`};function fv(e){nv.dataset.view=e,e===`customize`?lv.append(u_):e===`home`?J(`portrait`).append(u_):u_.parentElement!==document.body&&(document.body.append(u_),Vh.setSize(innerWidth,innerHeight)),W_=e;for(let t of uv)t.setAttribute(`aria-selected`,String(t.dataset.view===e));for(let[t,n]of Object.entries(dv))J(n).hidden=t!==e;if(e===`career`&&Yv(),e===`stats`&&Xv(),e===`customize`?Vv(G_):Rp(),e===`home`){let e=J(`homeProgress`);e.max=100,e.value=Y.xp,J(`homeRecord`).textContent=Y.division.rank+`   /   `+Xg.jerseyName+`   ·   Level `+Y.tier+`   ·   `+Y.xp+` / 100 XP`,J(`homeStats`).textContent=Y.kd+` K/D     `+Y.winRate+`% wins     `+Y.stats.gamesPlayed+` games`}tv=!0}J(`fieldSetup`).onclick=()=>fv(`play`),J(`locker`).onclick=()=>fv(`customize`);for(let e of uv)e.onclick=()=>fv(e.dataset.view);function pv(){let e=Y.division;J(`navDivision`).textContent=e.rank,J(`navTier`).textContent=`LV ${Y.tier}`,J(`navXpFill`).style.width=`${Math.min(100,Math.round(Y.xp/100*100))}%`,J(`navCredits`).textContent=`${Y.credits} CR`;let t=Y.messages.filter(e=>!e.read).length,n=J(`unreadBadge`);n.hidden=t===0,n.textContent=String(t)}function mv(e,t,n=`#ff7066`){let r=e.getContext(`2d`);if(!r)return;let i=e.width,a=e.height;r.fillStyle=`#101115`,r.fillRect(0,0,i,a);let o=e=>10+(e+14)/28*(i-20),s=e=>10+(e+10)/20*(a-20);r.strokeStyle=`rgba(255,255,255,.12)`,r.lineWidth=1,r.strokeRect(10,10,i-20,a-20),r.setLineDash([4,4]),r.beginPath(),r.moveTo(i/2,10),r.lineTo(i/2,a-10),r.stroke(),r.setLineDash([]),r.strokeStyle=`rgba(255,232,138,.35)`,r.beginPath(),r.arc(i/2,a/2,10,0,Math.PI*2),r.stroke(),r.fillStyle=`#ff7838`,r.fillRect(o(-12.2)-2,a*.28,4,a*.44),r.fillStyle=`#53ffcf`,r.fillRect(o(12.2)-2,a*.28,4,a*.44);for(let e of t){let t=o(e.min.z),i=o(e.max.z),a=s(e.min.x),c=s(e.max.x),l=e.max.y>1.85;r.fillStyle=l?`#777982`:`#532627`,r.fillRect(t,a,Math.max(3,i-t),Math.max(3,c-a)),r.strokeStyle=l?`#f1f1ec`:n,r.lineWidth=l?1.3:.9,r.strokeRect(t,a,Math.max(3,i-t),Math.max(3,c-a))}}var hv=J(`mapList`),gv=new Map;for(let e of P_){let t=document.createElement(`button`);t.type=`button`,t.className=`mapCard`,t.setAttribute(`role`,`option`);let n=document.createElement(`canvas`);n.width=180,n.height=76,mv(n,e.bars);let r=document.createElement(`strong`);r.textContent=e.label;let i=document.createElement(`span`);i.textContent=`${e.tag} · ${e.bars.length} BUNKERS`,t.append(n,r,i),t.onclick=()=>_v(e.id,!0),hv.append(t),gv.set(e.id,t)}function _v(e,t=!1){if(t&&(R_||z_||I_))return;let n=P_.find(t=>t.id===e)??P_[0];U_=n.id,n.fieldId?pg(n.fieldId):n.procSeed&&mg(n.procSeed);for(let[e,t]of gv)t.setAttribute(`aria-selected`,String(e===U_));if(mv(J(`mapCanvas`),um),J(`mapTitle`).textContent=n.label,J(`mapMeta`).textContent=`${n.tag} · ${um.length} BUNKERS`,document.title=`Speedsoft / ${n.label}`,t)try{localStorage.setItem(`speedsoft.map`,U_)}catch{}xv(),tv=!0}function vv(){return H_===`career`?`career:${Y.bout}:${Y.division.index}`:`${H_}:${U_}:${ov.value}`}function yv(){let e=H_===`room`;J(`roomCard`).hidden=!e;let t=!!(R_||z_||I_);for(let e of gv.values())e.disabled=t;for(let e of J(`modeCards`).querySelectorAll(`button`))e.disabled=t&&e.dataset.mode!==`room`;let n=J(`play`);n.disabled=z_,e&&(J(`roomSetup`).hidden=t,J(`roomShare`).hidden=!R_?.ready,J(`leaveRoom`).hidden=!t,J(`leaveRoom`).textContent=I_?`Leave room`:`Close room`,J(`heading`).textContent=`Custom Room · `+J(`mapTitle`).textContent,J(`rules`).textContent=`Teal vs orange · 3s respawn · Host keeps the tab open. Share only with friends. Direct connections may expose your IP.`,J(`action`).textContent=z_?`Connecting…`:R_?.ready?`Enter field`:I_?`Join room`:`Create room`,J(`roomStatus`).textContent=B_||(R_?.ready?(R_.slot<3?`Orange`:`Teal`)+` · `+R_.count+`/6 connected · First to `+R_.board.limit:z_?`Opening peer connection…`:I_?`You have a room invite. Join to connect.`:`Choose a map, then create an invite link.`),R_?.ready&&(J(`inviteUrl`).value=R_.link))}J(`copyRoom`).onclick=async()=>{let e=J(`inviteUrl`);try{await navigator.clipboard.writeText(e.value),J(`copyRoom`).textContent=`Copied!`,setTimeout(()=>J(`copyRoom`).textContent=`Copy invite`,1800)}catch{e.select(),J(`roomStatus`).textContent=`Press Ctrl+C or Cmd+C to copy.`}},J(`leaveRoom`).onclick=()=>{R_?.close(),R_=void 0,z_=!1,B_=I_=e_=``,history.replaceState(null,``,location.pathname+location.search),xv()};async function bv(){z_=!0,B_=``,yv();function e(e){x_&&fy(),z_=!1,R_=void 0,B_=e,e_=``,yv()}try{let{Room:t}=await Wd(async()=>{let{Room:e}=await import(`./room-B7S00qq2.js`);return{Room:e}},[],import.meta.url);if(!z_)return;R_=new t(U_,I_,Number(J(`roomLimit`).value),()=>{R_?.ready&&(z_=!1,x_||yv())},e,()=>{T_=S_+.22,wh.click()})}catch{e(`Room service unavailable. Try again in a WebRTC browser.`)}}function xv(){let e=H_===`match`||H_===`flag`||H_===`hill`,t=H_===`career`,n=H_===`practice`,r=Y.rivalSquad;if(t){let e=r.field===`proc`?`proc:${(Y.bout+Y.division.index-1)%3+1}`:r.field;if(U_!==e){let t=P_.find(t=>t.id===e);t?.fieldId?pg(t.fieldId):mg(Y.bout+Y.division.index),U_=e;for(let[e,t]of gv)t.setAttribute(`aria-selected`,String(e===U_));mv(J(`mapCanvas`),um,r.hex),J(`mapTitle`).textContent=r.fieldLabel,J(`mapMeta`).textContent=`CAREER MATCH #${Y.bout} · ${um.length} BUNKERS`}$g.setEnemyColor(r.color)}else $g.setEnemyColor(16732706);for(let e of J(`modeCards`).querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.dataset.mode===H_));if(J(`careerMatchCard`).hidden=!t,t){J(`rivalBadge`).textContent=r.tag,J(`rivalBadge`).style.background=r.hex,J(`rivalName`).textContent=`VS ${r.name}`;let e=r.mode===`flag`?`Center Flag`:r.mode===`hill`?`King of Hill`:`Elimination`;J(`rivalMeta`).textContent=`${r.fieldLabel} · ${e} (First to 2)`;let t=Y.division,n=t.index===Lg.length-1?`PRO MAX`:`${Y.divisionXp} / ${t.next} RP`;J(`divSummary`).textContent=`${t.rank} · ${n}`}J(`seriesWrap`).hidden=!e,J(`difficulty`).hidden=n||H_===`room`;let i=av.closest(`label`);i&&(i.hidden=t);let a=vv(),o=e_===a&&Z?.phase!==`finished`;if(J(`heading`).textContent=o?`Match In Progress`:t?`Ranked Circuit Match`:n?`Speedsoft Practice Range`:`Custom Bot Match`,J(`action`).textContent=(o?`Resume `:`Start `)+(n?`Practice Drill`:`Match`),t)J(`rules`).textContent=`Ranked Career Series vs ${r.name}. Win for +RP, +1 Skill Point, and bonus Cosmetic XP/Credits.`;else if(e)J(`rules`).textContent=`${qm[H_]} First to ${ov.value} rounds wins.`;else{let e=Y.stats.bestDrill?`Best 7-Plate Clear: ${Y.stats.bestDrill.toFixed(2)}s`:`Hit all 7 plates in a timed sprint to earn XP & Credits.`;J(`rules`).textContent=e}yv(),ug.visible=n,tv=!0}for(let e of J(`modeCards`).querySelectorAll(`button`))e.onclick=()=>{H_=e.dataset.mode,H_===`career`?xv():_v(U_)};ov.onchange=xv;var Sv=Cp.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=Tf[e.name].title,n.style.setProperty(`--accent`,`#`+e.color.toString(16).padStart(6,`0`)),n.onclick=()=>qv(t),J(`replicas`).append(n),n}),Cv=[`shell`,`accent`,`grip`],wv=`maskModel`,Tv=wp(Cp[Q]);for(let e of[`Rifles`,`Pistols`,`Shotguns`]){let t=document.createElement(`button`);t.textContent=e,t.onclick=()=>{Tv=e,kv(`replicas`)},J(`classes`).append(t)}var Ev=J(`gearRail`),Dv=J(`gearItems`),Ov=[[`Black / Cyan`,`#13181f`,`#36cfe6`],[`Black / Red`,`#15161a`,`#e22336`],[`Black / Lime`,`#121519`,`#94df2b`],[`Black / Violet`,`#15141a`,`#a967ed`],[`White / Blue`,`#c3cad0`,`#2a5bbf`],[`Slate / Gold`,`#252732`,`#efb139`],[`Red / White`,`#a81525`,`#ede9de`],[`Navy / Ice`,`#111b32`,`#84beef`],[`Olive / Sand`,`#343d2c`,`#bba47e`],[`Graphite / Pink`,`#222128`,`#ff4582`],[`Black / Grey`,`#141519`,`#66696b`],[`Black / White`,`#101115`,`#e0e1e2`]];for(let[e,t,n]of[[`maskModel`,`Mask`,`M2 6Q12 2 22 6L21 14 15 21H9L3 14ZM4 8L5 12 10 14 12 12 14 14 19 12 20 8Z`],[`lensTint`,`Lenses`,`M1 6Q12 2 23 6L21 16 15 18 12 14 9 18 3 16ZM4 8L6 14 10 12 12 10 14 12 18 14 20 8Z`],[`headband`,`Headband`,`M2 9Q12 1 22 9V15Q12 10 2 15ZM18 15L22 16 23 21 20 20Z`],[`jerseyStyle`,`Jersey`,`M8 3Q12 9 16 3L23 8 20 13 17 11V22H7V11L4 13 1 8Z`],[`colors`,`Colors`,`M12 1A11 11 0 1 0 12 23A11 11 0 1 0 12 1M12 4A8 8 0 0 1 12 20Z`],[`replicas`,`Replicas`,`M1 8H10V6H18L23 8V13L19 12 18 18H15L16 11H14L13 17 10 16 11 11H1Z`],[`edition`,`Builds`,`M2 6L12 1 22 6 12 11ZM2 10L12 15 22 10V14L12 19 2 14ZM2 17L12 22 22 17V19L12 24 2 19Z`],[`team`,`Team`,`M12 1L22 5 20 16 12 23 4 16 2 5ZM12 5L10 10H6L9 13 8 18 12 15 16 18 15 13 18 10H14Z`]]){let r=document.createElement(`button`);r.dataset.gear=e,r.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="`+n+`"/></svg>`+t,r.onclick=()=>{wv=e,Vv(e===`team`?`team`:e===`replicas`||e===`edition`?`replica`:`operator`)},Ev.append(r)}Dv.onwheel=e=>{Dv.scrollWidth>Dv.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&(e.preventDefault(),Dv.scrollLeft+=e.deltaY)};function kv(e){wv=e,Uv(`replica`),Av(),zv()}function Av(){let e=Zg[Q],t=Tf[Cp[Q].name],n=[{key:`edition`,label:`Starting build`,item:t.variants.find(t=>t.id===e.edition)},...t.slots.map(t=>({key:t.key,label:t.label,item:t.options.find(n=>n.id===e[t.key])}))];J(`partSlots`).replaceChildren(...[...n,{key:`finish`,label:`Surface finish`,item:{name:e.finish}}].map(({key:e,label:t,item:n})=>{let r=document.createElement(`button`);r.setAttribute(`aria-pressed`,String(e===wv));let i=document.createElement(`small`);return i.textContent=t,r.append(i,n.name),r.onclick=()=>kv(e),r}));let r=[...new Set([t.note,...n.map(e=>e.item.note),`Preview only. Verify fit before purchase.`])].filter(Boolean).join(` `);J(`fitNote`).textContent=r,J(`buildSheet`).replaceChildren(...n.map(({label:e,item:t})=>{let n=document.createElement(`p`);if(n.append(e+` · `),t.url){let e=document.createElement(`a`);e.href=t.url,e.target=`_blank`,e.rel=`noopener noreferrer`,e.textContent=t.name,n.append(e)}else n.append(t.name);return n})),J(`downloadBuild`).onclick=()=>{let i=n.map(({label:e,item:t})=>[e+` — `+t.name,t.url].filter(Boolean).join(`
`)),a=[t.title,...i,r,of[Xg.maskModel].title,of[Xg.maskModel].url,`In-game paint only — body `+e.shell+`, accent `+e.accent+`, grip `+e.grip+`, `+e.finish].join(`

`),o=document.createElement(`a`);o.href=URL.createObjectURL(new Blob([a],{type:`text/plain;charset=utf-8`})),o.download=t.title+` parts.txt`,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),1e4)}}var jv=[`jersey`,`maskColor`,`glove`,`pad`,`trim`,`tracer`],Mv=new V,Nv=new V;function Pv(e){let t=Zg[e];if(Sg[e].paint({...t,tracer:Xg.tracer}),Sv[e].style.setProperty(`--accent`,t.accent),Q!==e)return;for(let e of Cv)J(e).value=t[e];$.setMagazine(t.mag);let n=$.profile;J(`stats`).textContent=`In game · `+[n.capacity+($.profile.pellets?` × `+$.profile.pellets+` BB shotgun`:$.profile.aeg?` rd AEG`:` rounds`),n.reload+`s reload`,Math.round(n.aimTime*1e3)+` ms aim`].join(`  ·  `),Av();let r=Sg[Q].group;if(Pg.setReplica(r,!!$.profile.jumpShot)){xg.position.set(0,0,0),xg.rotation.set(0,0,0),xg.updateMatrixWorld();let e=new rr().setFromObject(r,!0);e.getCenter(Mv),e.getSize(Nv)}}Zg.forEach((e,t)=>Sv[t].style.setProperty(`--accent`,e.accent));function Fv(){for(let e of jv)J(e).value=Xg[e];J(`teamName`).value=Xg.teamName,J(`jerseyName`).value=Xg.jerseyName,J(`jerseyNumber`).value=Xg.jerseyNumber;let e=J(`logoThumb`);Xg.teamLogo.startsWith(`data:image/`)?(e.src=Xg.teamLogo,e.hidden=!1):e.hidden=!0;for(let e of J(`logoPresets`).querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.dataset.logo===Xg.teamLogo))}function Iv(e=!1){let t=Zg[Q];if($_=-1/0,e){let e=Sg[Q].group;Dg(Q,t),Vp(e)}Pv(Q),Zf(Cp[Q].name,t),zv(),tv=!0}function Lv(){Og(Xg),$g.setKit(Xg),f_.setColor(Xg.tracer),Sg[Q].paint({...Zg[Q],tracer:Xg.tracer}),Pg.setKit(Xg,()=>{tv=!0}),$f(Xg),Fv(),zv(),tv=!0}for(let e of Cv){let t=J(e);t.oninput=()=>{Zg[Q][e]=t.value,Iv()}}for(let e of jv){let t=J(e);t.oninput=()=>{e===`maskColor`?Uv(`head`):e!==`tracer`&&K_!==`spin`&&Uv(`front`),Xg[e]=t.value,Lv()}}J(`teamName`).oninput=e=>{Uv(`front`),Xg.teamName=e.target.value.toUpperCase().slice(0,18)||`APEX SPEED`,Lv()},J(`jerseyName`).oninput=e=>{Uv(`back`),Xg.jerseyName=e.target.value.toUpperCase().slice(0,12)||`PLAYER`,Lv()},J(`jerseyNumber`).oninput=e=>{Uv(`back`),Xg.jerseyNumber=e.target.value.toUpperCase().slice(0,2)||`00`,Lv()};for(let e of[{id:`preset:bolt`,label:`Bolt`},{id:`preset:crown`,label:`Crown`},{id:`preset:skull`,label:`Mask`},{id:`preset:crosshair`,label:`Optic`},{id:`preset:wing`,label:`Wings`},{id:`preset:hex`,label:`Hex`}]){let t=document.createElement(`button`);t.type=`button`,t.dataset.logo=e.id;let n=document.createElement(`canvas`);n.width=48,n.height=48;let r=n.getContext(`2d`);r.scale(.3,.3),Ih(r,e.id,80,80,`#53ffcf`);let i=document.createElement(`span`);i.textContent=e.label,t.append(n,i),t.onclick=()=>{Uv(`front`),Xg.teamLogo=e.id,Lv()},J(`logoPresets`).append(t)}J(`logoUpload`).onchange=e=>{let t=e.target.files?.[0];if(!t)return;let n=URL.createObjectURL(t),r=new Image;r.onload=()=>{let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),i=Math.min(128/r.width,128/r.height),a=r.width*i,o=r.height*i;t.drawImage(r,(128-a)/2,(128-o)/2,a,o),URL.revokeObjectURL(n),Uv(`front`),Xg.teamLogo=e.toDataURL(`image/png`),Lv()},r.src=n},J(`logoReset`).onclick=()=>{Uv(`front`),Xg.teamLogo=`preset:bolt`,Lv()};function Rv(e,t,n){let r=Dv;for(let i of Lf.filter(t=>t.category===e)){let a=Y.isUnlocked(i.id),o=t===i.value,s=document.createElement(`button`);s.type=`button`,s.className=`dripChip`+(a?``:` locked`),s.setAttribute(`aria-pressed`,String(o));let c=document.createElement(`span`);c.textContent=i.label;let l=document.createElement(`span`);o?(l.className=`dripBadge active`,l.textContent=`ACTIVE`):a?(l.className=`dripBadge ready`,l.textContent=`EQUIP`):Y.credits>=i.cost?(l.className=`dripBadge buy`,l.textContent=`${i.cost} CR`):(l.className=`dripBadge ready`,l.textContent=`LV ${i.tier} · ${i.cost}CR`);let u=e===`finish`?{...Zg[Q],finish:i.value}:Zg[Q];s.append(Bp(Vh,Ag,Pg,Xg,Q,u,e,i.value),c,l),s.onclick=()=>{if(a){n(i.value),wh.click();return}if(Y.unlockWithCredits(i)){pv(),n(i.value);try{Sh(),wh.beep(!0)}catch{}}else l.textContent=`NEED ${i.cost} CR`},r.append(s)}}function zv(){if(W_!==`customize`)return;Rp();let e=Zg[Q],t=Cp[Q].name,n=Tf[t],r=n.slots.find(e=>e.key===wv);J(`previewReload`).hidden=G_!==`replica`;let i=Yd(t),a=J(`modelCredit`);a.hidden=!i,i&&(a.textContent=Gv.has(i)?`Offline model · Credits ↗`:Jd(t)?`MOSQUITO · Artist credits ↗`:`Loading printed parts…`);let o=r||wv===`finish`?`edition`:wv;J(`loadoutName`).textContent=G_===`replica`?(wv===`replicas`?`Equipped · `:``)+n.title:Xg.jerseyName+` / `+Xg.jerseyNumber;let s=of[Xg.maskModel];J(`maskName`).textContent=s.title,J(`maskDetail`).textContent=s.detail,J(`maskSource`).href=s.url,J(`maskInfo`).hidden=![`maskModel`,`lensTint`].includes(wv);for(let e of J(`classes`).querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.textContent===Tv));Sv.forEach((e,t)=>{e.hidden=wp(Cp[t])!==Tv}),J(`replicas`).hidden=wv===`replicas`,J(`partSlots`).hidden=J(`stats`).hidden=J(`buildNotes`).hidden=Tv!==wp(Cp[Q]),J(`classHelp`).hidden=Tv===wp(Cp[Q]);for(let e of Ev.querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.dataset.gear===o));let c=Dv.dataset.key===wv?Dv.scrollLeft:0;Dv.dataset.key=wv,Dv.replaceChildren(),J(`gearTitle`).textContent=r?.label??{colors:`Jersey colors · free`,maskModel:`Mask frames`,replicas:Tv,edition:`Starting builds · replaces parts and paint`,finish:`Surface finish`,lensTint:`Mask lenses`,headband:`Headbands`,jerseyStyle:`Jerseys`,team:`Team jerseys`}[wv];function l(e,t,n,r,i){let a=document.createElement(`button`);a.setAttribute(`aria-pressed`,String(t)),a.append(Bp(Vh,Ag,Pg,Xg,n,r,wv,e),e),a.onclick=i,Dv.append(a)}if(wv===`maskModel`)for(let t of Object.keys(of)){let n=document.createElement(`button`);n.setAttribute(`aria-pressed`,String(Xg.maskModel===t)),n.append(Bp(Vh,Ag,Pg,Xg,Q,e,`maskModel`,t),of[t].title),n.onclick=()=>{Xg.maskModel=t,Lv()},Dv.append(n)}else if(wv===`colors`)for(let[t,n,r]of Ov){let i=document.createElement(`button`);i.setAttribute(`aria-pressed`,String(Xg.jersey===n&&Xg.trim===r)),i.append(Bp(Vh,Ag,Pg,Xg,Q,e,`jerseyStyle`,Xg.jerseyStyle,{jersey:n,trim:r}),t),i.onclick=()=>{Object.assign(Xg,{jersey:n,trim:r}),Lv()},Dv.append(i)}else if(wv===`replicas`)Cp.forEach((e,t)=>{wp(e)===Tv&&(Kv(t),l(Tf[e.name].title,Q===t,t,Zg[t],()=>{qv(t),kv(`edition`)}))});else if(wv===`edition`)for(let r of n.variants){let n=Yf(t,r.id);l(r.name,e.edition===r.id,Q,n,()=>{Zg[Q]=n,Iv(!0)})}else if(r)for(let t of r.options){let n={...e,[r.key]:t.id};l(t.name,e[r.key]===t.id,Q,n,()=>{e[r.key]!==t.id&&(Zg[Q]=n,Iv(!0))})}else if(wv===`finish`)Rv(`finish`,e.finish,t=>{e.finish=t,Iv()});else{let e=wv===`headband`?`headband`:wv===`lensTint`?`lensTint`:`jerseyStyle`;Rv(e,Xg[e],t=>{Object.assign(Xg,{[e]:t}),Lv()})}Dv.scrollLeft=c}var Bv=Array.from(J(`customTabs`).querySelectorAll(`button`));function Vv(e){e===`operator`&&![`maskModel`,`headband`,`lensTint`,`jerseyStyle`,`colors`].includes(wv)&&(wv=`jerseyStyle`),e===`team`&&(wv=`team`),e===`replica`&&[`team`,`maskModel`,`headband`,`lensTint`,`jerseyStyle`,`colors`].includes(wv)&&(wv=`replicas`),e===`replica`&&wv!==`replicas`&&(Tv=wp(Cp[Q])),G_=e,Av();for(let t of Bv)t.setAttribute(`aria-selected`,String(t.dataset.tab===e));J(`custOperator`).hidden=e!==`operator`,J(`custReplica`).hidden=e!==`replica`,J(`custTeam`).hidden=e!==`team`,e!==`replica`&&q_&&(q_=!1,J(`aimPreview`).setAttribute(`aria-pressed`,`false`)),q_||Uv(e===`team`?`back`:e===`replica`?`replica`:wv===`jerseyStyle`||wv===`colors`?`front`:`head`),zv(),tv=!0}for(let e of Bv)e.onclick=()=>Vv(e.dataset.tab);function Hv(e){for(let t of J(`studioAngles`).querySelectorAll(`button`))t.setAttribute(`aria-pressed`,String(t.dataset.angle===e))}function Uv(e){K_=e,Hv(e),q_=!1,J(`aimPreview`).setAttribute(`aria-pressed`,`false`),e===`front`?(J_=0,Y_=.1):e===`side`?(J_=Math.PI*.5,Y_=.1):e===`back`?(J_=Math.PI,Y_=.12):e===`head`?(J_=.48,Y_=.06):e===`replica`?(J_=1.45,Y_=.1):Y_=.14,tv=!0}for(let e of J(`studioAngles`).querySelectorAll(`button`))e.onclick=()=>Uv(e.dataset.angle);J(`aimPreview`).onclick=()=>{q_=!q_,J(`aimPreview`).setAttribute(`aria-pressed`,String(q_)),q_?(Hv(``),Vv(`replica`)):Uv(`replica`),tv=!0},J(`customReset`).onclick=()=>{if(G_===`replica`){let e=Cp[Q].name;Zg[Q]=Yf(e),Iv(!0);return}Xg={...Bf},Lv()},J(`previewReload`).onclick=()=>{ev=-1/0,$_=performance.now(),q_||(q_=!0,Hv(``),J(`aimPreview`).setAttribute(`aria-pressed`,`true`)),tv=!0},J(`cycle`).onclick=()=>{$_=-1/0,ev=performance.now(),q_||(q_=!0,J(`aimPreview`).setAttribute(`aria-pressed`,`true`)),tv=!0};var Wv=new Set,Gv=new Set;function Kv(e){let t=Cp[e].name,n=Yd(t);if(n){if(Jd(t)){if(e===Q&&!Sg[e].group.userData.imported){let t=Sg[e].group;Dg(e,Zg[e]),Vp(t),Pv(e)}return}Wv.has(n)||(Wv.add(n),Zd(n).then(()=>{Yd(Cp[Q].name)===n&&Kv(Q),!x_&&G_===`replica`&&zv(),tv=!0}).catch(e=>{console.warn(`Using fallback model:`,n,e),Gv.add(n),x_||zv()}))}}function qv(e){e!==Q&&G_===`replica`&&(wv=`edition`),Tv=wp(Cp[e]),Q=e,$=i_[e];let{name:t}=Cp[e];Eg(e,Zg[e],Xg),Kv(e),Pv(e),$_=-1/0,ev=-1/0,J(`cycle`).hidden=!$.profile.jumpShot&&(!$.profile.pellets||!!$.profile.aeg),J(`cycle`).textContent=$.profile.pellets?`Preview Cycle`:`Preview Slide`,Sv.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(n===e))),J(`current`).textContent=J(`equipped`).textContent=Tf[t].title,zv();try{localStorage.setItem(`speedsoft.replica`,t)}catch{}}var Jv=null;try{Jv=localStorage.getItem(`speedsoft.replica`)}catch{}qv(Math.max(0,Cp.findIndex(e=>e.name===Jv))),Fv(),Pg.setKit(Xg,()=>{tv=!0}),Og(Xg),$g.setKit(Xg),f_.setColor(Xg.tracer);function Yv(){let e=Y.division,t=e.index===Lg.length-1?e.floor:e.next,n=e.index===Lg.length-1?100:Math.min(100,Math.round((Y.divisionXp-e.floor)/Math.max(1,t-e.floor)*100));J(`divRpLabel`).textContent=`${e.rank} · ${Y.divisionXp} RP`+(e.index<Lg.length-1?` (Next: ${e.next} RP)`:` (MAX CIRCUIT)`),J(`divRpFill`).style.width=`${n}%`,J(`passTierLabel`).textContent=`Tier ${Y.tier} / 98`,J(`passXpLabel`).textContent=`${Y.xp} / 100 XP`,J(`passXpFill`).style.width=`${Math.min(100,Math.round(Y.xp/100*100))}%`;let r=J(`divLadder`);r.innerHTML=``,Lg.forEach((t,n)=>{let i=document.createElement(`div`);i.className=`divStep`+(n===e.index?` current`:n<e.index?` reached`:``),i.textContent=t,r.append(i)});let i=J(`passTrack`);i.innerHTML=``;let a;for(let e=1;e<=98;e++){let t=document.createElement(`div`);t.className=`tierTile`+(e<=Y.tier?` unlocked`:``)+(e===Y.tier?` current`:``);let n=document.createElement(`strong`);n.textContent=`TIER ${e}`;let r=document.createElement(`span`);r.textContent=Rf[e]??(e%5==0?`+75 Bonus Credits`:e%2==0?`+35 Bonus Credits`:`+25 Credits`),t.append(n,r),i.append(t),e===Y.tier&&(a=t)}J(`passJump`).onclick=()=>a?.scrollIntoView({behavior:`smooth`,block:`center`}),J(`spCount`).textContent=`${Y.skillPoints} SKILL POINT${Y.skillPoints===1?``:`S`} AVAILABLE`;let o=[{key:`speed`,label:`Breakout Speed`,desc:`Sprint burst & lane reach`},{key:`accuracy`,label:`Lane Accuracy`,desc:`Tighter suppressive groupings`},{key:`handling`,label:`Replica Handling`,desc:`Faster reload speed (+2%/pt)`},{key:`communication`,label:`Team Comms`,desc:`Quicker squad reaction time`}],s=J(`skillRows`);s.innerHTML=``;for(let e of o){let t=Y.skills[e.key],n=document.createElement(`div`);n.className=`skillRow`;let r=document.createElement(`div`);r.className=`skillHead`;let i=document.createElement(`div`);i.innerHTML=`<strong>${e.label}</strong> <small class="muted">· ${e.desc}</small>`;let a=document.createElement(`div`);a.className=`skillControls`;let o=document.createElement(`button`);o.type=`button`,o.textContent=`-`,o.onclick=()=>{Y.allocateSkill(e.key,-1)&&Yv()};let c=document.createElement(`span`);c.textContent=`${t}/10`;let l=document.createElement(`button`);l.type=`button`,l.textContent=`+`,l.onclick=()=>{Y.allocateSkill(e.key,1)&&Yv()},a.append(o,c,l),r.append(i,a);let u=document.createElement(`div`);u.className=`pipBar`;for(let e=0;e<10;e++){let n=document.createElement(`i`);e<t&&(n.className=`on`),u.append(n)}n.append(r,u),s.append(n)}}J(`respecSkills`).onclick=()=>{Y.respecSkills(),Yv()};function Xv(){let e=Y.stats,t=[{label:`K / D Ratio`,value:String(Y.kd)},{label:`Eliminations`,value:String(e.kills)},{label:`Deaths`,value:String(e.deaths)},{label:`Wins / Losses`,value:`${e.wins} / ${e.losses}`},{label:`Win Rate`,value:`${Y.winRate}%`},{label:`Games Played`,value:String(e.gamesPlayed)},{label:`Best Streak`,value:String(e.bestStreak)},{label:`Range Drill PB`,value:e.bestDrill?`${e.bestDrill.toFixed(2)}s`:`--`}],n=J(`statGrid`);n.innerHTML=``;for(let e of t){let t=document.createElement(`div`);t.className=`statBox`,t.innerHTML=`<span>${e.label}</span><strong>${e.value}</strong>`,n.append(t)}let r=J(`historyList`);r.innerHTML=Y.history.length?``:`<p class="muted smallNote">Play Career or Bot matches to log results here.</p>`;for(let e of Y.history){let t=document.createElement(`div`);t.className=`histRow`,t.innerHTML=`<span class="${e.result===`W`?`win`:`loss`}">${e.result} ${e.score}</span><span>${e.mode} · ${e.arena}</span><span>${e.tags}K / ${e.deaths}D · +${e.xp} XP</span>`,r.append(t)}let i=J(`messageList`);i.innerHTML=``;for(let e of Y.messages){let t=document.createElement(`div`);t.className=`msgCard`+(e.read?``:` unread`),t.innerHTML=`<div class="msgTop"><span>${e.tag}</span><span>${e.read?`READ`:`NEW`}</span></div><strong>${e.title}</strong><p>${e.body}</p>`,i.append(t)}}J(`markRead`).onclick=()=>{Y.markAllRead(),pv(),Xv()};var Zv={forward:`Move Forward`,back:`Move Back`,left:`Strafe Left`,right:`Strafe Right`,sprint:`Sprint`,crouch:`Crouch / Slide`,prone:`Prone`,leanL:`Lean Left`,leanR:`Lean Right`,aim:`Snap Aim`,jump:`Pot / Jump Shot`,reload:`Reload`,switchHand:`Switch Hands / Mouse 5`};function Qv(e){return e.replace(/^Key/,``).replace(`ShiftLeft`,`L-Shift`).replace(`ControlLeft`,`L-Ctrl`)}function $v(){let e=J(`keybindGrid`);e.innerHTML=``;for(let[t,n]of Object.entries(Zv)){let r=document.createElement(`button`);r.type=`button`,r.className=`keyBtn`+(l_===t?` listening`:``),r.innerHTML=`<span>${n}</span><kbd>${l_===t?`PRESS KEY...`:Qv(X.keys[t]??Vf[t])}</kbd>`,r.onclick=()=>{l_=l_===t?void 0:t,$v()},e.append(r)}}function ey(){cv.value=X.optics,sv.value=X.graphics,J(`toggleAim`).checked=X.toggleAim,J(`holdSprint`).checked=X.holdSprint,J(`vmX`).value=String(X.vmX),J(`vmY`).value=String(X.vmY),J(`vmZ`).value=String(X.vmZ),J(`vmXVal`).textContent=X.vmX.toFixed(3),J(`vmYVal`).textContent=X.vmY.toFixed(3),J(`vmZVal`).textContent=X.vmZ.toFixed(3),J(`volume`).value=String(X.volume),J(`volumeVal`).textContent=Math.round(X.volume*100)+`%`,J(`sens`).value=String(X.sens),J(`sensVal`).textContent=X.sens.toFixed(2)+`x`,wh.setVolume(X.volume),$v()}cv.onchange=()=>{X.optics=cv.value,tp(X),window.dispatchEvent(new Event(`resize`))},sv.onchange=()=>{X.graphics=sv.value,yy=Hp(innerWidth,innerHeight,devicePixelRatio).ceiling,by=Sy=xy=0,tp(X),Cy()},J(`toggleAim`).onchange=e=>{X.toggleAim=e.target.checked,s_=!1,tp(X)},J(`holdSprint`).onchange=e=>{X.holdSprint=e.target.checked,c_=!1,tp(X)};for(let e of[`vmX`,`vmY`,`vmZ`])J(e).oninput=t=>{X[e]=Number(t.target.value),tp(X),ey()};for(let e of J(`vmPresets`).querySelectorAll(`button`))e.onclick=()=>{let[t,n,r]=e.dataset.vm.split(`,`).map(Number);X.vmX=t,X.vmY=n,X.vmZ=r,tp(X),ey()};J(`volume`).oninput=e=>{X.volume=Number(e.target.value),tp(X),ey()},J(`muteBtn`).onclick=()=>{let e=wh.toggle();J(`muteBtn`).textContent=e?`Sound: Active`:`Sound: Muted`,J(`sound`).textContent=e?``:` · MUTED`},J(`sens`).oninput=e=>{X.sens=Number(e.target.value),tp(X),ey()},J(`resetKeys`).onclick=()=>{X.keys={...Vf},l_=void 0,tp(X),$v()},ey(),pv(),_v(I_?L_:V_?`realstrike`:U_);function ty(e){!q_&&K_===`spin`&&!X_&&(J_=(J_+e*.48)%(Math.PI*2)),Sg[Q].animate((performance.now()-ev)/($.profile.pellets?1800:5e3));let t=q_||K_===`replica`?Math.min(1,(performance.now()-$_)/($.profile.reload*1e3)):1;q_||Sg[Q].reload(t),Pg.animate(performance.now()/1e3,0,G_!==`replica`);let n=lv.clientWidth,r=lv.clientHeight;if(!(!n||!r))if((u_.width!==Math.floor(n*Vh.getPixelRatio())||u_.height!==Math.floor(r*Vh.getPixelRatio()))&&Vh.setSize(n,r),zp(),Vh.setClearColor(592396),Vh.clear(),K_===`replica`&&!q_){rv.layers.disable(2),xg.position.set(0,0,0),xg.rotation.set(0,0,0);let e=Math.sin(Math.PI*t),i=Nv,a=Math.max(i.y+.2*e,i.z/(n/r))*.61/Math.tan(rv.fov*Math.PI/360)+i.x;rv.aspect=n/r,rv.zoom=1,rv.position.setFromSphericalCoords(a,Math.PI/2-Y_,J_).add(Mv),rv.position.y-=.088*e,rv.lookAt(Mv.x,Mv.y-.088*e,Mv.z),rv.updateProjectionMatrix();let o=yg.environmentIntensity;yg.environmentIntensity=1.65,Vh.render(yg,rv),yg.environmentIntensity=o}else if(q_){rv.aspect=n/r,rv.layers.enable(2),xg.rotation.set(0,0,0),xg.position.set(0,0,0);let e=Tg[Q],i=!!$.profile.pellets;e.support.position.set(0,0,i?Sg[Q].slide.position.z:0),e.support.rotation.set(0,0,0);let a=Nt.smoothstep(t,0,.16)-Nt.smoothstep(t,.81,1);t<1&&(xg.rotation.set(.1*a,.26*a,-.44*a),xg.position.set(.025*a,-.055*a,-.19*a));let o=Sg[Q].reload(t,e.support,xg);e.fitArms(xg,0,0,0,0,0,0,0,o);let s=-Cp[Q].aimHeight;rv.position.set(0,s,.06),rv.lookAt(0,s,-.65),rv.zoom=1.15-.68*a,rv.updateProjectionMatrix(),Vh.render(yg,rv)}else{Fg.aspect=n/r;let e=3.09,t=.89;K_===`front`&&G_!==`replica`?(e=1.92,t=1.22):K_===`head`?(e=.71,t=1.6):K_===`back`&&(e=1.72,t=1.24),e=Math.max(e,(K_===`head`?.75:1.65)/Fg.aspect),Fg.position.set(Math.sin(J_)*Math.cos(Y_)*e,t+Math.sin(Y_)*e,Math.cos(J_)*Math.cos(Y_)*e),Fg.lookAt(0,t,0),Fg.updateProjectionMatrix(),Vh.render(Ag,Fg)}}var ny={forward:`KeyW`,back:`KeyS`,left:`KeyA`,right:`KeyD`,sprint:`ShiftLeft`,crouch:`KeyC`,prone:`KeyZ`,leanL:`KeyQ`,leanR:`KeyE`,aim:`KeyF`,jump:`Space`,reload:`KeyR`,switchHand:`KeyH`};function ry(e){for(let[t,n]of Object.entries(X.keys))if(n===e)return ny[t];let t=new Set;for(let[e,n]of Object.entries(X.keys))n!==ny[e]&&t.add(ny[e]);if(e===`ShiftRight`&&!t.has(`ShiftLeft`))return`ShiftLeft`;if((e===`ControlLeft`||e===`ControlRight`)&&!t.has(`KeyC`))return`KeyC`;if(e===`Mouse4`&&!t.has(`KeyF`))return`KeyF`;if(Object.values(ny).includes(e)&&!t.has(e))return e}function iy(){o_.clear();for(let e of a_){let t=ry(e);t&&o_.add(t)}X.toggleAim&&s_&&o_.add(`KeyF`),!X.holdSprint&&c_&&o_.add(`ShiftLeft`)}function ay(e,t=!1){let n=document.createElement(`div`);for(n.className=`feedItem`+(t?` loss`:``),n.textContent=e,J(`feed`).prepend(n);J(`feed`).children.length>4;)J(`feed`).lastElementChild?.remove();setTimeout(()=>n.remove(),3500)}var oy=()=>document.pointerLockElement===u_;function sy(){J(`mode`).textContent=R_?`ROOM · `+(R_.slot<3?`ORANGE`:`TEAL`):Z?t_===`career`?`CAREER · ${Y.division.rank}`:`3v3 BOT MATCH`:oy()?`PRACTICE RANGE`:`FREE MOUSE + ARROWS`}function cy(){if(Qg=new Cm,Qg.practice=!Z&&!R_,R_){let e=Um(R_.slot);Qg.position.set(e.x,q.eye,e.z),Qg.yaw=e.yaw}Qg.step(0,o_),n_=new kh,s_=!1,c_=!1;for(let e of i_)e.ammo=e.profile.capacity,e.held.clear(),e.lastShot=-1/0,e.ready=e.reloading=0}function ly(){O_=!1,A_=0;for(let e of M_)dg[e].material.color.setHex(16732181);M_.clear()}function uy(){cy(),ly(),f_.clear(),f_.clearMarks(),b_=0,N_.length=p_.length=0,T_=Dy=0}function dy(){if(x_||z_)return;if(H_===`room`&&!R_?.ready){bv();return}V_=!1,J(`quickStart`).hidden=!0,W_!==`play`&&fv(`play`);let e=vv();(e_!==e||Z?.phase===`finished`)&&(e_=e,C_=S_,w_=-1,t_=H_,E_=0,D_=0,J(`feed`).innerHTML=``,j_=``,H_===`career`?(Z=Y.startCareerMatch(iv.value),$g.setEnemyColor(Y.rivalSquad.color)):H_===`practice`||H_===`room`?(Z=void 0,$g.setEnemyColor(16732706)):(Z=new ph(H_,iv.value,av.value,Number(ov.value)),$g.setEnemyColor(16732706)),uy()),Z&&t_!==`career`&&(Z.allies=iv.value,Z.enemies=av.value),J(`objective`).hidden=!0,J(`score`).hidden=!Z&&!R_,J(`drillBanner`).hidden=!!Z||!!R_,J(`round`).hidden=!0,x_=!0;try{Sh()}catch{}nv.hidden=!0,J(`hud`).classList.toggle(`bodycam`,X.optics===`action`),J(`hud`).hidden=!1,u_.focus({preventScroll:!0}),sy();try{u_.requestPointerLock()?.catch(sy)}catch{sy()}}function fy(){if(!x_)return;x_=!1,Sg[Q].reload(1),R_?.pause(),tv=!0,n_=new kh,a_.clear(),o_.clear(),s_=!1,c_=!1,$.held.clear(),Qg.slideLeft=0,Qg.cancelCoverAction(),Qg.velocity.set(0,0,0),vg.intensity=0,f_.clear(),$g();let e=``;if(Z?.phase===`finished`){let t=Z.you>Z.rivals,n=t_===`career`?Y.rivalSquad.name:`Opponents`,r=J(`mapTitle`).textContent||`Arena`,i=Y.recordMatch({won:t,rankedCareer:t_===`career`,youScore:Z.you,oppScore:Z.rivals,tags:E_,deaths:D_,mode:t_===`career`?`Career Ranked`:Z.mode.toUpperCase(),arena:r});e=`${t?`VICTORY`:`DEFEAT`} (${Z.you}-${Z.rivals} vs ${n}) · +${i.gainedXp} XP · +${i.gainedCredits} CR`+(i.divDelta?` · ${i.divDelta>0?`+`:``}${i.divDelta} RP`:``),pv()}xv(),e&&(J(`heading`).textContent=Z&&Z.you>Z.rivals?`Series Victory`:`Series Complete`,J(`rules`).textContent=e,J(`action`).textContent=`Play Next Match`),J(`hud`).hidden=!0,nv.hidden=!1,J(`play`).focus(),sy(),oy()&&document.exitPointerLock()}function py(){V_=!1,J(`quickStart`).hidden=!0,nv.hidden=!1,tv=!0}J(`openMenu`).onclick=py,J(`enterField`).onclick=dy,J(`play`).onclick=dy,document.addEventListener(`pointerlockchange`,()=>{if(!oy())return fy();if(!x_)return document.exitPointerLock();sy()}),document.addEventListener(`pointerlockerror`,sy),window.addEventListener(`blur`,fy),document.addEventListener(`visibilitychange`,()=>{document.hidden&&fy()}),window.onkeydown=e=>{if(e.repeat)return;if(l_){e.preventDefault(),e.code!==`Escape`&&(X.keys[l_]=e.code,tp(X)),l_=void 0,$v();return}if(!x_){e.code===`Escape`&&V_?py():e.code===`Escape`&&W_===`customize`&&q_?(q_=!1,J(`aimPreview`).setAttribute(`aria-pressed`,`false`),tv=!0):e.code===`Escape`&&W_!==`home`?fv(`home`):e.code===`Enter`&&W_===`play`&&(e.target===document.body||e.target===u_||e.target instanceof Element&&e.target.closest(`#modeCards [aria-pressed=true], #mapList [aria-selected=true]`))&&(e.preventDefault(),dy());return}if(e.code===`Escape`)return fy();if(a_.add(e.code),e.code===`KeyM`){let e=wh.toggle();J(`sound`).textContent=e?``:` · MUTED`,J(`muteBtn`).textContent=e?`Sound: Active`:`Sound: Muted`}let t=ry(e.code);if(t===`KeyH`&&r_.toggle(),t===`KeyF`&&X.toggleAim&&(s_=!s_),t===`ShiftLeft`&&!X.holdSprint&&(c_=!c_),iy(),!(R_?.out||Z&&(Z.phase!==`live`||!Z.human.alive))&&t){let n=Qg.slideLeft;if(Qg.movementPress(t,o_),!n&&Qg.slideLeft&&wh.slide(),t===`Space`&&(e.preventDefault(),Qg.beginJumpShot($,S_)),!Qg.jumpLeft&&t===`KeyR`&&!$.reloading){let e=t_===`career`?Y.handlingMultiplier:1;$.reload(S_,e),$.reloading&&(Qg.cancelOverCover(),s_=!1)}}},window.onkeyup=e=>{a_.delete(e.code),iy()},window.onmousemove=e=>{if(!x_||!oy()&&e.target!==u_)return;let t=q.sensitivity*X.sens;n_.look(e.movementX*t,e.movementY*t),Qg.yaw-=e.movementX*t,Qg.pitch=Nt.clamp(Qg.pitch-e.movementY*t,-1.53,1.53)},window.oncontextmenu=e=>{(x_||e.target===u_)&&e.preventDefault()},window.onauxclick=e=>{x_&&e.preventDefault()};function my(){let e=Z?.playerExit;if(e&&Z?.showingExit){y_.set(-Math.sin(e.yaw),.55,-Math.cos(e.yaw)).normalize(),Sm(e.eye,y_,3.7,lm).distance<1.65&&y_.set(0,1,.16).normalize(),Bh.position.copy(e.eye).addScaledVector(y_,Sm(e.eye,y_,3.7,lm).distance-.12),Bh.lookAt(e.position.x,1.24,e.position.z);return}let t=Z?.spectator;if(t){Bh.position.copy(t.eye),Bh.rotation.set(0,t.yaw+Math.PI,0,`YXZ`);return}n_.pose(Bh,Qg,X.optics===`action`)}var hy=()=>$.profile.pellets&&!$.profile.aeg?`rush`:$.profile.jumpShot?`pistol`:`rifle`;window.onmousedown=e=>{if(x_){if(e.preventDefault(),e.button===4){r_.toggle();return}e.button===3&&(a_.add(`Mouse4`),X.toggleAim&&(s_=!s_),iy()),!(R_?.out||Z&&(Z.phase!==`live`||!Z.human.alive))&&$.press(e.button,S_)&&gy(e.button)}};function gy(e=0){let t=!!$.profile.pellets,n=!!$.profile.aeg,r=!!$.profile.jumpShot,i=Qg.overCover;my();let a=Bh.getWorldDirection(g_),o=Qg.triggerOverCover(t?1.25:q.overCoverHold,__.set(Bh.position,a));o>0&&i<.2&&wh.rustle(.55),n_.fire(t?1.45:r?.85:.44,{rush:t&&!n,pistol:r,empty:!$.ammo,over:o>0||Qg.overCover>.25,button:e}),wh.shot(r,!$.ammo,t,n),v_.copy(Bh.position),o>0&&(v_.y+=o),$.pattern(a).forEach((e,t)=>_y(e,t,v_))}function _y(e,t,n=Bh.position){R_?.fire(n,e);let r=Z||R_?pm:fm,{hit:i,distance:a}=Sm(n,e,q.velocity*q.lifetime,r),o=n.clone().addScaledVector(e,a);N_.push({direction:e,pellet:t,end:o,start:S_,duration:a/q.velocity,hit:i})}window.onmouseup=e=>{$.held.delete(e.button),e.button===3&&(a_.delete(`Mouse4`),iy()),x_&&e.preventDefault()};function vy(e){if(S_+=e,!oy()){let t=(Number(a_.has(`ArrowRight`))-Number(a_.has(`ArrowLeft`)))*e*1.6*X.sens,n=(Number(a_.has(`ArrowDown`))-Number(a_.has(`ArrowUp`)))*e*1.6*X.sens;(t||n)&&n_.look(t,n),Qg.yaw-=t,Qg.pitch=Nt.clamp(Qg.pitch-n,-1.53,1.53)}let t=$.held.has(0)||$.held.has(2);if(!R_?.out&&(!Z||Z.phase===`live`&&Z.human.alive)&&Qg.step(e,o_,$.profile.aimTime,t),Z){let t=Z.phase,n=Math.ceil(Z.timer),r=Z.round,i=Z.human.alive;Z.step(e,Qg.eye,Math.random,Qg.position,Qg.yaw,Qg.slideLeft>0),t===`ready`&&Z.phase===`live`?wh.beep(!0):t===`ready`&&Math.ceil(Z.timer)!==n&&Math.ceil(Z.timer)>0&&wh.beep(!1);for(let e of Z.tagEvents)e.byPlayer&&!e.taggedFriendly?(E_++,wh.tag(E_),ay(`YOU TAGGED RIVAL #${e.slot+1}`)):e.taggedFriendly?ay(`ALLY HIT (#${e.slot+1})`,!0):ay(`ALLY TAGGED RIVAL #${e.slot+1}`);for(let e of Z.botImpacts)f_.addMark(e.end,e.hit,e.friendly?Xg.tracer:`#ff8a4c`);if(Z.round===r?!i&&Z.human.alive?cy():i&&!Z.human.alive&&(D_++,a_.clear(),o_.clear(),$.held.clear(),T_=0,wh.plant(1),ay(`YOU WERE TAGGED OUT`,!0)):uy(),Z.phase===`finished`){fy();return}if(Z.phase!==`live`)return;if(Z.playerWhiz){let e=Z.playerWhiz,t=e.distanceTo(Qg.eye),n=(e.x-Qg.eye.x)*Math.cos(Qg.yaw)-(e.z-Qg.eye.z)*Math.sin(Qg.yaw),r=Math.max(-1,Math.min(1,n/Math.max(.12,t))),i=Math.max(.22,1-t/1.45);wh.whiz(r,i),n_.flinch(Math.sign(n)||1,i)}}else A_&&S_>=A_&&(ly(),wh.beep(!1));R_?.update(Qg,n_.stride,e,uy);let n=!R_?.out&&(!Z||Z.human.alive),r=$.reloadProgress(S_),i=n?n_.step(Qg,e,1-r,hy()):0;n&&$.reloading&&wh.reload($.reloadProgress(S_-e),r,hy(),!$.ammo),i&&wh.step(i,Math.cos(n_.stride)),n&&n_.crawl&&wh.crawl(n_.crawl,Math.cos(n_.crawlPhase)),n&&n_.plant&&wh.plant(n_.plant);for(let e of i_)e.update(S_);if(b_+=e,b_>=1/60){for(let e=p_.length-1;e>=0;e--)p_[e].step(b_,!Z&&!R_)<=0&&p_.splice(e,1);b_=0}for(let t=N_.length-1;t>=0;t--){let n=N_[t],{end:r,start:i,duration:a}=n,o=S_-i;if(Z&&o-e<a){let i=Math.min(a,Math.max(0,a-o+e)),s=h_.copy(r).addScaledVector(n.direction,-i*q.velocity);if(Z.playerShot(s,n.direction,Math.min(e,i)*q.velocity)){T_=S_+.22,wh.click(),N_.splice(t,1);continue}}if(o>=a&&n.hit){let e=dm.indexOf(n.hit);if(e>=0){if(T_=S_+.14,!Z&&(!O_&&!A_&&(O_=!0,k_=S_,j_=``,wh.beep(!0)),O_&&!M_.has(e)&&(M_.add(e),dg[e].material.color.setHex(3753550),M_.size===dg.length))){let e=S_-k_;O_=!1,A_=S_+1.65;let t=Y.grantRangeDrill(e,dg.length);pv(),j_=`${t.isBest?`NEW PB! `:``}CLEARED ${e.toFixed(2)}s · +${t.gainedXp} XP · +${t.gainedCredits} CR`,wh.tag(4)}}else f_.addMark(r,n.hit,Xg.tracer);if(!n.pellet){let t=e>=0?`plate`:um.includes(n.hit)?`cover`:`hard`,i=r.distanceTo(Qg.eye),a=(r.x-Qg.eye.x)*Math.cos(Qg.yaw)-(r.z-Qg.eye.z)*Math.sin(Qg.yaw);wh.impact(t,i,.85*a/Math.max(.01,i))}let t=new Yg(r,n.hit,n.direction);p_.push(t),n.hit=void 0}o<a+q.tracerTime||N_.splice(t,1)}}var yy=Hp(innerWidth,innerHeight,devicePixelRatio).ceiling,by=0,xy=0,Sy=0;function Cy(){let e=X.graphics,t=e===`native`?devicePixelRatio:Math.min(devicePixelRatio,Math.sqrt((e===`fast`?41e4:e===`sharp`?2073600:yy)/(innerWidth*innerHeight)));Vh.getPixelRatio()!==t&&Vh.setPixelRatio(t),J(`renderSize`).textContent=Math.floor(innerWidth*t)+` × `+Math.floor(innerHeight*t)+` rendered`,tv=!0}function wy(e){if(X.graphics!==`auto`||e<=0||e>150||document.hidden||(xy+=Math.min(e,150),Sy++,xy<850))return;let t=xy/Sy;Sy=xy=0,by=t<16.95?by+1:0;let{floor:n,ceiling:r}=Hp(innerWidth,innerHeight,devicePixelRatio),i=Math.max(n,Math.min(yy,r));t>19.5?i=Math.max(n,i*(t>27?.7:.85)):by>=10&&(i=Math.min(r,i*1.1),by=0),i!==yy&&(yy=i,Cy())}window.onresize=()=>{yy=Hp(innerWidth,innerHeight,devicePixelRatio).ceiling,Cy(),tv=!0,Vh.setSize(innerWidth,innerHeight);let e=X.optics===`action`?q.lensBend:0;Eh(Bh,kg,innerWidth/innerHeight,q.horizontalFov,e)},window.addEventListener(`scroll`,()=>{tv=!0},!0),f_.warmup(Vh,Bh),window.dispatchEvent(new Event(`resize`)),Qg.step(0,o_);var Ty=-1/0,Ey=performance.now(),Dy=0,Oy=1/120;function ky(e,t){e.hidden!==t&&(e.hidden=t)}function Ay(e){let t=Math.max(0,Math.min(.1,(e-Ey)/1e3));if(x_&&wy(e-Ey),x_&&(Dy+=t),Ey=e,!x_){if(W_===`home`){if(tv){let e=J(`portrait`).clientWidth,t=J(`portrait`).clientHeight;e&&t&&(Vh.setSize(e,t),Fg.aspect=e/t,Fg.position.set(.35,1.25,Math.max(2.03,1.22/Fg.aspect)),Fg.lookAt(0,1.21,0),Fg.updateProjectionMatrix(),Pg.animate(0,0,!0),Vh.clear(),Vh.render(Ag,Fg),tv=!1)}requestAnimationFrame(Ay);return}if(W_===`customize`){let t=e-Ty;if(!tv&&!X_&&t<32)return requestAnimationFrame(Ay);tv=!1,Ty=e,ty(Math.min(.1,t/1e3)),requestAnimationFrame(Ay);return}if(!V_||!tv&&e-Ty<85)return requestAnimationFrame(Ay);Ty=e,Vh.setScissorTest(!1),Vh.setViewport(0,0,innerWidth,innerHeight),Bh.position.copy(Qg.eye),Bh.rotation.set(0,0,0),_g(Bh),tv=!1,requestAnimationFrame(Ay);return}for(;Dy>=Oy&&x_;)Dy-=Oy,vy(Oy);if(!x_)return requestAnimationFrame(Ay);my();let n=!!R_?.out||!!Z&&!Z.human.alive;if(ky(J(`dot`),n),ky(J(`ammo`).parentElement,n),R_){$g(void 0,Bh.position,Bh.rotation.y,R_,Bh);let{score:e,limit:t,restart:n}=R_.board,r=`TEAL `+e[1]+`   /   `+t+`   /   `+e[0]+` ORANGE`;J(`score`).textContent!==r&&(J(`score`).textContent=r);let i=n?(e[1]>=t?`TEAL`:`ORANGE`)+` WINS · `+Math.ceil(n):R_.out?`TAGGED · `+Math.ceil(R_.out):T_>S_?`TAG`:``;ky(J(`round`),!i),J(`round`).textContent!==i&&(J(`round`).textContent=i);let a=R_.board.seats.filter(e=>e?.pose).length<2&&!R_.out;ky(J(`objective`),!a);let o=`WAITING FOR PLAYERS · ESC TO COPY INVITE`;a&&J(`objective`).textContent!==o&&(J(`objective`).textContent=o)}else if(Z){$g(Z,Bh.position,Bh.rotation.y,void 0,Bh);let e=Z.phase===`live`?Math.ceil(Z.timer)+`s`:`R`+Z.round,t=`<span>TEAL ${Z.you}</span>   ${e}   <em>${Z.rivals} ORANGE</em>   ${Z.teamLeft}v${Z.remaining}`;J(`score`).innerHTML!==t&&(J(`score`).innerHTML=t);let r=``;Z.mode===`hill`?r=(Z.contested?`CONTESTED`:`HILL`)+`   `+Z.control.map(e=>Math.min(6,e).toFixed(1)).join(` / `)+`s`:Z.mode===`flag`&&(r=Z.carrier===Z.human?`YOU HAVE THE FLAG · CROSS ORANGE LINE`:Z.carrier?(Z.carrier.friendly?`TEAL`:`ORANGE`)+` HAS THE FLAG`:`PICK UP THE YELLOW FLAG`),n&&(r=(Z.spectator&&!Z.showingExit?`SPECTATING TEAL`:`TAGGED OUT`)+(Z.respawn?` · RESPAWN `+Math.ceil(Z.respawn):``)+(r?`   /   `+r:``)),ky(J(`objective`),!r),J(`objective`).textContent!==r&&(J(`objective`).textContent=r);let i=Z.phase===`ready`?`ROUND `+Z.round+`  ·  `+Math.ceil(Z.timer):Z.phase===`result`?Z.message:T_>S_?`TAG`:``;ky(J(`round`),!i),J(`round`).textContent!==i&&(J(`round`).textContent=i)}else{let e=Y.stats.bestDrill?` · PB ${Y.stats.bestDrill.toFixed(2)}s`:``,t=j_||(O_?`RANGE DRILL · ${M_.size}/${dg.length} · ${(S_-k_).toFixed(2)}s${e}`:`RANGE DRILL · SHOOT ANY PLATE (${dg.length} TARGETS)${e}`);J(`drillBanner`).textContent!==t&&(J(`drillBanner`).textContent=t)}let r=S_+Dy-$.lastShot;Sg[Q].animate(r,!$.ammo);let i=!!$.profile.jumpShot,a=!!$.profile.pellets,o=Tg[Q],s=t_===`career`?Y.handlingMultiplier:1,c={x:X.vmX,y:X.vmY,z:X.vmZ};if(!n){n_.present(xg,o.support,Cp[Q].aimHeight,i,a?Sg[Q].slide.position.z:0,hy(),c);let e=$.reloadProgress(S_+Dy);r_.advance(t,e<1);let n=Sg[Q].reload(e,o.support,xg,r_.progress>.5?-1:1);r_.present(xg,0),o.fitArms(xg,Qg.lean,n_.slide,n_.overheadValue,n_.proneWeight,n_.crawlPull,n_.sprintArm,r_.progress,n,n?0:n_.gripAdjust,r)}if(vg.visible=Zg[Q].under===`light`,!n&&vg.visible){Gg(m_,Bh,kg,xg,Sg[Q].origin,8);let e=Bh.getWorldDirection(g_);vg.position.copy(m_),vg.target.position.copy(m_).addScaledVector(e,10),vg.target.updateMatrixWorld(),vg.intensity=2.4}else vg.intensity=0;f_.draw(N_,p_,S_,Bh,kg,xg,Sg[Q].origin);let l=n?void 0:Qg.coverAction($,S_)?.label,u=J(`jumpHint`);ky(u,!l);let d=l===`POT SHOT`?`HOLD SPACE / POT SHOT`:`SPACE / JUMP SHOT`;l&&u.textContent!==d&&(u.textContent=d);let f=String($.ammo).padStart(2,`0`),p=$.reloading?`RELOADING${s>1?` FAST`:``}`:$.ammo?a?$.profile.pellets+` BB`:$.profile.aeg?`AEG`:`SEMI`:`R · RELOAD`;if(J(`ammo`).textContent!==f&&(J(`ammo`).textContent=f),J(`state`).textContent!==p&&(J(`state`).textContent=p),J(`dot`).classList.toggle(`hit`,T_>S_),Vh.setScissorTest(!1),Vh.setViewport(0,0,innerWidth,innerHeight),_g(Bh),Vh.clearDepth(),n||Vh.render(yg,kg),X.optics===`action`){d_(q.lensBend,np[Xg.lensTint],n?0:n_.handYaw);let e=Math.floor(S_-C_);w_!==e&&(w_=e,J(`timecode`).textContent=[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(e=>String(e).padStart(2,`0`)).join(`:`))}requestAnimationFrame(Ay)}!V_&&!I_&&fv(`home`),nv.hidden=V_,J(`quickStart`).hidden=!V_,J(`boot`).hidden=!0,requestAnimationFrame(Ay);export{Pt as $,c as A,es as B,L as C,$i as D,ea as E,Nt as F,_s as G,i as H,an as I,Ys as J,Mn as K,W as L,ks as M,rc as N,s as O,Br as P,xc as Q,Yr as R,Me as S,Vi as T,o as U,r as V,a as W,oa as X,$s as Y,ta as Z,wi as _,Ss as a,Dr as at,Rr as b,xr as c,Fs as ct,H as d,xs as dt,ys as et,Ht as f,ac as g,Nn as h,tf as i,vi as it,Ve as j,l as k,Fr as l,B as lt,Ms as m,Wm as n,Be as nt,yi as o,Zs as ot,nc as p,ec as q,q as r,Ci as rt,rr as s,Qt as st,Km as t,t as tt,n as u,V as ut,Mi as v,Yi as w,ls as x,Ir as y,ts as z};