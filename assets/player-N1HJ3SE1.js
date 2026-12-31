import{Rn as e}from"./index-CLyo_qRT.js";var t=`attached`,n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,ee=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,te=1031,j=1033,M=33776,ne=33777,N=33778,re=33779,ie=35840,ae=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,P=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,F=2300,ct=2301,lt=2302,ut=2303,I=2400,dt=2401,ft=2402,pt=2500,mt=3200,ht=`srgb`,gt=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=2e3;function St(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ct(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Tt(){let e=wt(`canvas`);return e.style.display=`block`,e}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function nn(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function rn(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function an(...e){let t=e.join(` `);t in Et||(Et[t]=!0,nn(...e))}function on(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var sn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ln=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),un=1234567,dn=Math.PI/180,fn=180/Math.PI;function pn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ln[e&255]+ln[e>>8&255]+ln[e>>16&255]+ln[e>>24&255]+`-`+ln[t&255]+ln[t>>8&255]+`-`+ln[t>>16&15|64]+ln[t>>24&255]+`-`+ln[n&63|128]+ln[n>>8&255]+`-`+ln[n>>16&255]+ln[n>>24&255]+ln[r&255]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]).toLowerCase()}function mn(e,t,n){return Math.max(t,Math.min(n,e))}function hn(e,t){return(e%t+t)%t}function gn(e,t,n){return(1-n)*e+n*t}function _n(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function vn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function yn(e,t){if(t.constructor===Float32Array)return e;let n=vn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function bn(e,t){if(t.constructor===Float32Array)return e;let n=vn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var xn={DEG2RAD:dn,RAD2DEG:fn,generateUUID:pn,clamp:mn,euclideanModulo:hn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:gn,damp:function(e,t,n,r){return gn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(hn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(un=e);let t=un+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*dn},radToDeg:function(e){return e*fn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:_n,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:nn(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:bn,denormalize:yn},Sn=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mn(this.x,e.x,t.x),this.y=mn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mn(this.x,e,t),this.y=mn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:nn(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mn(this.x,e.x,t.x),this.y=mn(this.y,e.y,t.y),this.z=mn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mn(this.x,e,t),this.y=mn(this.y,e,t),this.z=mn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wn.copy(this).projectOnVector(e),this.sub(wn)}reflect(e){return this.sub(wn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wn=new L,Tn=new Cn,En=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return an(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(er.makeScale(e,t)),this}rotate(e){return an(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(er.makeRotation(-e)),this}translate(e,t){return an(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},er=new En,tr=new En().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nr=new En().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),rr=function(){let e={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ar(e.r),e.g=ar(e.g),e.b=ar(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function ir(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ar(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var or,sr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=wt(`canvas`)),or.width=e.width,or.height=e.height;let t=or.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ir(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ir(t[e]/255)*255):t[e]=ir(t[e]);return{data:t,width:e.width,height:e.height}}return nn(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},cr=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ur(r[t].image)):e.push(ur(r[t]))}else e=ur(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ur(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?sr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(nn(`Texture: Unable to serialize Texture.`),{})}var dr=0,fr=new L,pr=class e extends cn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=T,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=pn(),this.name=``,this.source=new lr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new Sn(0,0),this.repeat=new Sn(1,1),this.center=new Sn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new En,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fr).x}get height(){return this.source.getSize(fr).y}get depth(){return this.source.getSize(fr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?nn(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pr.DEFAULT_IMAGE=null,pr.DEFAULT_MAPPING=300,pr.DEFAULT_ANISOTROPY=1;var mr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mn(this.x,e.x,t.x),this.y=mn(this.y,e.y,t.y),this.z=mn(this.z,e.z,t.z),this.w=mn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mn(this.x,e,t),this.y=mn(this.y,e,t),this.z=mn(this.z,e,t),this.w=mn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hr=class extends cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mr(0,0,e,t),this.scissorTest=!1,this.viewport=new mr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},gr=class extends hr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends pr{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},vr=class extends pr{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/br.setFromMatrixColumn(e,0).length(),i=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sr,e,Cr)}lookAt(e,t,n){let r=this.elements;return Er.subVectors(e,t),Er.lengthSq()===0&&(Er.z=1),Er.normalize(),wr.crossVectors(n,Er),wr.lengthSq()===0&&(Math.abs(n.z)===1?Er.x+=1e-4:Er.z+=1e-4,Er.normalize(),wr.crossVectors(n,Er)),wr.normalize(),Tr.crossVectors(Er,wr),r[0]=wr.x,r[4]=Tr.x,r[8]=Er.x,r[1]=wr.y,r[5]=Tr.y,r[9]=Er.y,r[2]=wr.z,r[6]=Tr.z,r[10]=Er.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],ee=r[1],T=r[5],E=r[9],D=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*ee+s*O+c*j,i[4]=a*S+o*T+s*k+c*M,i[8]=a*C+o*E+s*A+c*ne,i[12]=a*w+o*D+s*te+c*N,i[1]=l*x+u*ee+d*O+f*j,i[5]=l*S+u*T+d*k+f*M,i[9]=l*C+u*E+d*A+f*ne,i[13]=l*w+u*D+d*te+f*N,i[2]=p*x+m*ee+h*O+g*j,i[6]=p*S+m*T+h*k+g*M,i[10]=p*C+m*E+h*A+g*ne,i[14]=p*w+m*D+h*te+g*N,i[3]=_*x+v*ee+y*O+b*j,i[7]=_*S+v*T+y*k+b*M,i[11]=_*C+v*E+y*A+b*ne,i[15]=_*w+v*D+y*te+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,ee=l*g-f*p,T=u*h-d*m,E=u*g-f*m,D=d*g-f*h,O=_*D-v*E+y*T+b*ee-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*D-s*E+c*T)*k,e[1]=(r*E-n*D-i*T)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*ee-a*D-c*w)*k,e[5]=(t*D-r*ee+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*E-o*ee+c*C)*k,e[9]=(n*ee-t*E-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*T-s*C)*k,e[13]=(t*T-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=br.set(r[0],r[1],r[2]).length(),o=br.set(r[4],r[5],r[6]).length(),s=br.set(r[8],r[9],r[10]).length();i<0&&(a=-a),xr.copy(this);let c=1/a,l=1/o,u=1/s;return xr.elements[0]*=c,xr.elements[1]*=c,xr.elements[2]*=c,xr.elements[4]*=l,xr.elements[5]*=l,xr.elements[6]*=l,xr.elements[8]*=u,xr.elements[9]*=u,xr.elements[10]*=u,t.setFromRotationMatrix(xr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new L,xr=new yr,Sr=new L(0,0,0),Cr=new L(1,1,1),wr=new L,Tr=new L,Er=new L,ei=new yr,ti=new Cn,ni=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-mn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(mn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:nn(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ei.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ei,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ti.setFromEuler(this),this.setFromQuaternion(ti,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER=`XYZ`;var ri=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ii=0,ai=new L,oi=new Cn,si=new yr,ci=new L,li=new L,ui=new L,di=new Cn,fi=new L(1,0,0),pi=new L(0,1,0),mi=new L(0,0,1),hi={type:`added`},gi={type:`removed`},_i={type:`childadded`,child:null},vi={type:`childremoved`,child:null},yi=class e extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ii++}),this.uuid=pn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new ni,r=new Cn,i=new L(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yr},normalMatrix:{value:new En}}),this.matrix=new yr,this.matrixWorld=new yr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(fi,e)}rotateY(e){return this.rotateOnAxis(pi,e)}rotateZ(e){return this.rotateOnAxis(mi,e)}translateOnAxis(e,t){return ai.copy(e).applyQuaternion(this.quaternion),this.position.add(ai.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fi,e)}translateY(e){return this.translateOnAxis(pi,e)}translateZ(e){return this.translateOnAxis(mi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ci.copy(e):ci.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(li,ci,this.up):si.lookAt(ci,li,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),oi.setFromRotationMatrix(si),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(rn(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null):rn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,e,ui),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,di,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};yi.DEFAULT_UP=new L(0,1,0),yi.DEFAULT_MATRIX_AUTO_UPDATE=!0,yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=class extends yi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xi={type:`move`},Si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wi={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Ei(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ea=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=rr.workingColorSpace){return this.r=e,this.g=t,this.b=n,rr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=rr.workingColorSpace){if(e=hn(e,1),t=mn(t,0,1),n=mn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ei(i,r,e+1/3),this.g=Ei(i,r,e),this.b=Ei(i,r,e-1/3)}return rr.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&nn(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:nn(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);nn(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=Ci[e.toLowerCase()];return n===void 0?nn(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return rr.workingToColorSpace(ta.copy(this),e),Math.round(mn(ta.r*255,0,255))*65536+Math.round(mn(ta.g*255,0,255))*256+Math.round(mn(ta.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rr.workingColorSpace){rr.workingToColorSpace(ta.copy(this),t);let n=ta.r,r=ta.g,i=ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=rr.workingColorSpace){return rr.workingToColorSpace(ta.copy(this),t),e.r=ta.r,e.g=ta.g,e.b=ta.b,e}getStyle(e=ht){rr.workingToColorSpace(ta.copy(this),e);let t=ta.r,n=ta.g,r=ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ti);let n=gn(wi.h,Ti.h,t),r=gn(wi.s,Ti.s,t),i=gn(wi.l,Ti.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ta=new ea;ea.NAMES=Ci;var na=class extends yi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ra=new L,ia=new L,aa=new L,oa=new L,sa=new L,ca=new L,la=new L,ua=new L,da=new L,fa=new L,pa=new mr,ma=new mr,ha=new mr,ga=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ra.subVectors(e,t),r.cross(ra);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ra.subVectors(r,t),ia.subVectors(n,t),aa.subVectors(e,t);let a=ra.dot(ra),o=ra.dot(ia),s=ra.dot(aa),c=ia.dot(ia),l=ia.dot(aa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oa)!==null&&oa.x>=0&&oa.y>=0&&oa.x+oa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,oa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,oa.x),s.addScaledVector(a,oa.y),s.addScaledVector(o,oa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return pa.setScalar(0),ma.setScalar(0),ha.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ha.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pa,i.x),a.addScaledVector(ma,i.y),a.addScaledVector(ha,i.z),a}static isFrontFacing(e,t,n,r){return ra.subVectors(n,t),ia.subVectors(e,t),ra.cross(ia).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ra.subVectors(this.c,this.b),ia.subVectors(this.a,this.b),ra.cross(ia).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;sa.subVectors(r,n),ca.subVectors(i,n),ua.subVectors(e,n);let s=sa.dot(ua),c=ca.dot(ua);if(s<=0&&c<=0)return t.copy(n);da.subVectors(e,r);let l=sa.dot(da),u=ca.dot(da);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(sa,a);fa.subVectors(e,i);let f=sa.dot(fa),p=ca.dot(fa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ca,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return la.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(la,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(sa,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_a=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ya.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ya.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ya.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ya):ya.fromBufferAttribute(r,t),ya.applyMatrix4(e.matrixWorld),this.expandByPoint(ya);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ya),ya.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),to.subVectors(this.max,eo),xa.subVectors(e.a,eo),Sa.subVectors(e.b,eo),Ca.subVectors(e.c,eo),wa.subVectors(Sa,xa),Ta.subVectors(Ca,Sa),Ea.subVectors(xa,Ca);let t=[0,-wa.z,wa.y,0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,wa.z,0,-wa.x,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,-wa.y,wa.x,0,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0];return!io(t,xa,Sa,Ca,to)||(t=[1,0,0,0,1,0,0,0,1],!io(t,xa,Sa,Ca,to))?!1:(no.crossVectors(wa,Ta),t=[no.x,no.y,no.z],io(t,xa,Sa,Ca,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ya).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ya).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},va=[new L,new L,new L,new L,new L,new L,new L,new L],ya=new L,ba=new _a,xa=new L,Sa=new L,Ca=new L,wa=new L,Ta=new L,Ea=new L,eo=new L,to=new L,no=new L,ro=new L;function io(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ro.fromArray(e,a);let o=i.x*Math.abs(ro.x)+i.y*Math.abs(ro.y)+i.z*Math.abs(ro.z),s=t.dot(ro),c=n.dot(ro),l=r.dot(ro);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ao=new L,oo=new Sn,so=0,co=class extends cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:so++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:vn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix4(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyNormalMatrix(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.transformDirection(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.array):Math.round(e*t)}},lo=class extends co{constructor(e,t,n){super(new Uint16Array(e),t,n)}},uo=class extends co{constructor(e,t,n){super(new Uint32Array(e),t,n)}},fo=class extends co{constructor(e,t,n){super(new Float32Array(e),t,n)}},po=new _a,mo=new L,ho=new L,go=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?po.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(mo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(ho)),this.expandByPoint(mo.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_o=0,vo=new yr,yo=new yi,bo=new L,xo=new _a,So=new _a,Co=new L,wo=class e extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_o++}),this.uuid=pn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(St(e)?uo:lo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new En().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vo.makeRotationFromQuaternion(e),this.applyMatrix4(vo),this}rotateX(e){return vo.makeRotationX(e),this.applyMatrix4(vo),this}rotateY(e){return vo.makeRotationY(e),this.applyMatrix4(vo),this}rotateZ(e){return vo.makeRotationZ(e),this.applyMatrix4(vo),this}translate(e,t,n){return vo.makeTranslation(e,t,n),this.applyMatrix4(vo),this}scale(e,t,n){return vo.makeScale(e,t,n),this.applyMatrix4(vo),this}lookAt(e){return yo.lookAt(e),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new fo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&nn(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _a);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)rn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,xo.min),this.boundingBox.expandByPoint(Co),Co.addVectors(this.boundingBox.max,xo.max),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(xo.min),this.boundingBox.expandByPoint(xo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)rn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(xo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(xo.min,So.min),xo.expandByPoint(Co),Co.addVectors(xo.max,So.max),xo.expandByPoint(Co)):(xo.expandByPoint(So.min),xo.expandByPoint(So.max))}xo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Co.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Co));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Co.fromBufferAttribute(a,t),o&&(bo.fromBufferAttribute(e,t),Co.add(bo)),r=Math.max(r,n.distanceToSquared(Co))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new co(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new Sn,p=new Sn,m=new Sn,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new co(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Co.fromBufferAttribute(e,t),Co.normalize(),e.setXYZ(t,Co.x,Co.y,Co.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new co(a,r,i)}if(this.index===null)return nn(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},To=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Eo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var es=new L,ts=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:vn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix4(e),this.setXYZ(t,es.x,es.y,es.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyNormalMatrix(e),this.setXYZ(t,es.x,es.y,es.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.transformDirection(e),this.setXYZ(t,es.x,es.y,es.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){en(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new co(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){en(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.data.array):Math.round(e*t)}},ns=new L,rs=new L,is=new En,as=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ns.subVectors(n,t).cross(rs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ns),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||is.getNormalMatrix(e),r=this.coplanarPoint(ns).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},os=0,ss=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=pn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ea(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nn(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?nn(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ea().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new as().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Sn().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Sn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cs=new L,ls=new L,us=new L,ds=new L,fs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ls.copy(e).add(t).multiplyScalar(.5),us.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(ls);let i=e.distanceTo(t)*.5,a=-this.direction.dot(us),o=ds.dot(this.direction),s=-ds.dot(us),c=ds.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ls).addScaledVector(us,d),f}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),r=cs.dot(cs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,ee,T,E,D,O,k,A,te,j;if(y>=b&&y>=x?(w=s,E=u,k=p,j=g,s>=0?(S=c,C=l,ee=d,T=f,D=m,O=h,A=_,te=v):(S=l,C=c,ee=f,T=d,D=h,O=m,A=v,te=_)):b>=x?(w=c,E=d,k=m,j=_,c>=0?(S=l,C=s,ee=f,T=u,D=h,O=p,A=v,te=g):(S=s,C=l,ee=u,T=f,D=p,O=h,A=g,te=v)):(w=l,E=f,k=h,j=v,l>=0?(S=s,C=c,ee=u,T=d,D=p,O=m,A=g,te=_):(S=c,C=s,ee=d,T=u,D=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=ee-M*E,ie=T-ne*E,ae=D-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*E+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ea(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ms=new yr,hs=new fs,gs=new go,_s=new L,vs=new L,ys=new L,bs=new L,xs=new L,Ss=new L,Cs=new L,ws=new L,Ts=class extends yi{constructor(e=new wo,t=new ps){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ss.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(xs.fromBufferAttribute(s,e),a?Ss.addScaledVector(xs,r):Ss.addScaledVector(xs.sub(t),r))}t.add(Ss)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(i),hs.copy(e.ray).recast(e.near),gs.containsPoint(hs.origin)===!1&&(hs.intersectSphere(gs,_s)===null||hs.origin.distanceToSquared(_s)>(e.far-e.near)**2)||(ms.copy(i).invert(),hs.copy(e.ray).applyMatrix4(ms),(n.boundingBox===null||hs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ec(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ec(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ec(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ec(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Es(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ws.copy(s),ws.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ws);return c<n.near||c>n.far?null:{distance:c,point:ws.clone(),object:e}}function ec(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,vs),e.getVertexPosition(c,ys),e.getVertexPosition(l,bs);let u=Es(e,t,n,r,vs,ys,bs,Cs);if(u){let e=new L;ga.getBarycoord(Cs,vs,ys,bs,e),i&&(u.uv=ga.getInterpolatedAttribute(i,s,c,l,e,new Sn)),a&&(u.uv1=ga.getInterpolatedAttribute(a,s,c,l,e,new Sn)),o&&(u.normal=ga.getInterpolatedAttribute(o,s,c,l,e,new L),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new L,materialIndex:0};ga.getNormal(vs,ys,bs,t.normal),u.face=t,u.barycoord=e}return u}var tc=new mr,nc=new mr,rc=new mr,ic=new mr,ac=new yr,oc=new L,sc=new go,cc=new yr,lc=new fs,uc=class extends Ts{constructor(e,n){super(e,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=t,this.bindMatrix=new yr,this.bindMatrixInverse=new yr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _a),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,oc),this.boundingBox.expandByPoint(oc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new go),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,oc),this.boundingSphere.expandByPoint(oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(r),e.ray.intersectsSphere(sc)!==!1&&(cc.copy(r).invert(),lc.copy(e.ray).applyMatrix4(cc),this.boundingBox===null||lc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,lc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():nn(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;nc.fromBufferAttribute(r.attributes.skinIndex,e),rc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(tc.copy(t),t.set(0,0,0,0)):(tc.set(t.x,t.y,t.z,1),t.set(0,0,0)),tc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=rc.getComponent(e);if(r!==0){let i=nc.getComponent(e);ac.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ic.copy(tc).applyMatrix4(ac),r)}}return t.isVector4&&(t.w=tc.w),t.applyMatrix4(this.bindMatrixInverse)}},dc=class extends yi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},fc=class extends pr{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pc=new yr,mc=new yr,hc=class e{constructor(e=[],t=[]){this.uuid=pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nn(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new yr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new yr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:mc;pc.multiplyMatrices(i,t[r]),pc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fc(t,e,e,T,_);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(nn(`Skeleton: No bone found with UUID:`,r),i=new dc),this.bones.push(i),this.boneInverses.push(new yr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},gc=class extends co{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_c=new yr,vc=new yr,yc=[],bc=new _a,xc=new yr,Sc=new Ts,Cc=new go,wc=class extends Ts{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _a),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_c),bc.copy(e.boundingBox).applyMatrix4(_c),this.boundingBox.union(bc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new go),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_c),Cc.copy(e.boundingSphere).applyMatrix4(_c),this.boundingSphere.union(Cc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Sc.geometry=this.geometry,Sc.material=this.material,Sc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cc.copy(this.boundingSphere),Cc.applyMatrix4(n),e.ray.intersectsSphere(Cc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_c),vc.multiplyMatrices(n,_c),Sc.matrixWorld=vc,Sc.raycast(e,yc);for(let e=0,n=yc.length;e<n;e++){let n=yc[e];n.instanceId=i,n.object=this,t.push(n)}yc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fc(new Float32Array(r*this.count),r,this.count,O,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tc=new go,Ec=new Sn(.5,.5),el=new L,tl=class{constructor(e=new as,t=new as,n=new as,r=new as,i=new as,a=new as){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tc)}intersectsSprite(e){return Tc.center.set(0,0,0),Tc.radius=.7071067811865476+Ec.distanceTo(e.center),Tc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(el.x=r.normal.x>0?e.max.x:e.min.x,el.y=r.normal.y>0?e.max.y:e.min.y,el.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nl=new yr,rl=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];nl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new tl),n[e].setFromProjectionMatrix(nl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},il=class extends ss{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new ea(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},al=new L,ol=new L,sl=new yr,cl=new fs,ll=new go,ul=new L,dl=new L,fl=class extends yi{constructor(e=new wo,t=new il){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)al.fromBufferAttribute(t,e-1),ol.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=al.distanceTo(ol);e.setAttribute(`lineDistance`,new fo(n,1))}else nn(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),ll.radius+=i,e.ray.intersectsSphere(ll)===!1)return;sl.copy(r).invert(),cl.copy(e.ray).applyMatrix4(sl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=pl(this,e,cl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=pl(this,e,cl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=pl(this,e,cl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=pl(this,e,cl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(al.fromBufferAttribute(s,i),ol.fromBufferAttribute(s,a),n.distanceSqToSegment(al,ol,ul,dl)>r)return;ul.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ul);if(!(c<t.near||c>t.far))return{distance:c,point:dl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ml=new L,hl=new L,gl=class extends fl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ml.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ml.distanceTo(hl);e.setAttribute(`lineDistance`,new fo(n,1))}else nn(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_l=class extends fl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},vl=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new ea(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yl=new yr,bl=new fs,xl=new go,Sl=new L,Cl=class extends yi{constructor(e=new wo,t=new vl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),xl.radius+=i,e.ray.intersectsSphere(xl)===!1)return;yl.copy(r).invert(),bl.copy(e.ray).applyMatrix4(yl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sl.fromBufferAttribute(l,n),wl(Sl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sl.fromBufferAttribute(l,a),wl(Sl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wl(e,t,n,r,i,a,o){let s=bl.distanceSqToPoint(e);if(s<n){let n=new L;bl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tl=class extends pr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},El=class extends pr{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends pr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends wo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new fo(c,3)),this.setAttribute(`normal`,new fo(l,3)),this.setAttribute(`uv`,new fo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,ee=0,T=0,E=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)E[e]=(s*v-b)*r,E[t]=o*i,E[n]=S,c.push(E.x,E.y,E.z),E[e]=0,E[t]=0,E[n]=m>0?1:-1,l.push(E.x,E.y,E.z),u.push(s/h),u.push(1-a/g),ee+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),T+=6}o.addGroup(f,T,_),f+=T,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends wo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new fo(u,3)),this.setAttribute(`normal`,new fo(d,3)),this.setAttribute(`uv`,new fo(f,2));function _(n){let i=p,a=new Sn,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},iu=class e extends wo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new fo(p,3)),this.setAttribute(`normal`,new fo(m,3)),this.setAttribute(`uv`,new fo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},au=class e extends wo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new fo(p,3)),this.setAttribute(`normal`,new fo(m,3)),this.setAttribute(`uv`,new fo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ou=class e extends wo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new fo(c,3)),this.setAttribute(`normal`,new fo(l,3)),this.setAttribute(`uv`,new fo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},su=class extends ss{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new ea(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function cu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(uu(i))i.isRenderTargetTexture?(nn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(uu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function lu(e){let t={};for(let n=0;n<e.length;n++){let r=cu(e[n]);for(let e in r)t[e]=r[e]}return t}function uu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function du(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rr.workingColorSpace}var pu={clone:cu,merge:lu},mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gu=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cu(e.uniforms),this.uniformsGroups=du(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ea().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new mr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new yr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_u=class extends gu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vu=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ea(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ea(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Sn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yu=class extends vu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Sn(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ea(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ea(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ea(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return an(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){an(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},bu=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xu=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Su(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Cu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function wu(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function Tu(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Eu(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var ed=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},td=class extends ed{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I,endingEnd:I}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nd=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rd=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},id=class extends ed{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sd(n,t,g,y,r);i[p]=ad(x,o,_,b,m)}return i}};function ad(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function od(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ad(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=od(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Su(t,this.TimeBufferType),this.values=Su(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Su(e.times,Array),values:Su(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Cu(e.settings)&&(n.settings={inTangents:Su(e.settings.inTangents,Array),outTangents:Su(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new id(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case F:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return nn(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return F;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cu(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cu(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(rn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){rn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){rn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ct(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){rn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ld(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ud(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cd.prototype.ValueTypeName=``,cd.prototype.TimeBufferType=Float32Array,cd.prototype.ValueBufferType=Float32Array,cd.prototype.DefaultInterpolation=ct;var dd=class extends cd{constructor(e,t,n){super(e,t,n)}};dd.prototype.ValueTypeName=`bool`,dd.prototype.ValueBufferType=Array,dd.prototype.DefaultInterpolation=F,dd.prototype.InterpolantFactoryMethodLinear=void 0,dd.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`color`;var pd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};pd.prototype.ValueTypeName=`number`;var md=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},hd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new md(this.times,this.values,this.getValueSize(),e)}};hd.prototype.ValueTypeName=`quaternion`,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends cd{constructor(e,t,n){super(e,t,n)}};gd.prototype.ValueTypeName=`string`,gd.prototype.ValueBufferType=Array,gd.prototype.DefaultInterpolation=F,gd.prototype.InterpolantFactoryMethodLinear=void 0,gd.prototype.InterpolantFactoryMethodSmooth=void 0;var _d=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};_d.prototype.ValueTypeName=`vector`;var vd=class{constructor(e=``,t=-1,n=[],r=pt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(bd(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(cd.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=wu(o);o=Tu(o,1,c),s=Tu(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new pd(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function yd(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return pd;case`vector`:case`vector2`:case`vector3`:case`vector4`:return _d;case`color`:return fd;case`quaternion`:return hd;case`bool`:case`boolean`:return dd;case`string`:return gd}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function bd(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=yd(e.type),n;if(e.times===void 0){let t=[],n=[];Eu(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Cu(e.settings)&&(n.settings={inTangents:Su(e.settings.inTangents,Float32Array),outTangents:Su(e.settings.outTangents,Float32Array)}),n}var xd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Sd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Sd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Sd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Cd=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},wd=class{constructor(e){this.manager=e===void 0?Cd:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Td={},Ed=class extends Error{constructor(e,t){super(e),this.response=t}},ef=class extends wd{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=xd.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Td[e]!==void 0){Td[e].push({onLoad:t,onProgress:n,onError:r});return}Td[e]=[],Td[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&nn(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Td[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Ed(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{xd.add(`file:${e}`,t);let n=Td[e];delete Td[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Td[e];if(n===void 0)throw this.manager.itemError(e),t;delete Td[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},tf=new WeakMap,nf=class extends wd{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=xd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=tf.get(a);e===void 0&&(e=[],tf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=wt(`img`);function s(){l(),t&&t(this);let n=tf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}tf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),xd.remove(`image:${e}`);let n=tf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}tf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},rf=class extends wd{constructor(e){super(e)}load(e,t,n,r){let i=new pr,a=new nf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},af=class extends yi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ea(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},of=class extends af{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ea(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sf=new yr,cf=new L,lf=new L,uf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Sn(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new yr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new Sn(1,1),this._viewportCount=1,this._viewports=[new mr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},df=new L,ff=new Cn,pf=new L,mf=class extends yi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new yr,this.projectionMatrix=new yr,this.projectionMatrixInverse=new yr,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(df,ff,pf),pf.x===1&&pf.y===1&&pf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(df,ff,pf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(df,ff,pf),pf.x===1&&pf.y===1&&pf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(df,ff,pf.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hf=new L,gf=new Sn,_f=new Sn,vf=class extends mf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fn*2*Math.atan(Math.tan(dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hf.x,hf.y).multiplyScalar(-e/hf.z),hf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hf.x,hf.y).multiplyScalar(-e/hf.z)}getViewSize(e,t){return this.getViewBounds(e,gf,_f),t.subVectors(_f,gf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yf=class extends uf{constructor(){super(new vf(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},bf=class extends af{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new yf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xf=class extends uf{constructor(){super(new vf(90,1,.5,500)),this.isPointLightShadow=!0}},Sf=class extends af{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cf=class extends mf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wf=class extends uf{constructor(){super(new Cf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tf=class extends af{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ef=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ep=new WeakMap,tp=class extends wd{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&nn(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&nn(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=xd.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{ep.has(a)===!0?(r&&r(ep.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return xd.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),ep.set(s,t),xd.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});xd.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},np=-90,rp=1,ip=class extends yi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vf(np,rp,e,t);r.layers=this.layers,this.add(r);let i=new vf(np,rp,e,t);i.layers=this.layers,this.add(i);let a=new vf(np,rp,e,t);a.layers=this.layers,this.add(a);let o=new vf(np,rp,e,t);o.layers=this.layers,this.add(o);let s=new vf(np,rp,e,t);s.layers=this.layers,this.add(s);let c=new vf(np,rp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ap=class extends vf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},op=RegExp(`[\\[\\]\\.:\\/]`,`g`),sp=`[^\\[\\]\\.:\\/]`,cp=`((?:WC+[\\/:])*)`.replace(`WC`,sp),lp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sp),up=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sp),dp=RegExp(`^`+cp+`([^\\[\\]:\\/]+)?`+lp+up+`$`),fp=[`material`,`materials`,`bones`,`map`],pp=class{constructor(e,t,n){let r=n||mp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(op,``)}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);fp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){nn(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){rn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){rn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){rn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){rn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){rn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){rn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){rn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){rn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){rn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){rn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mp.Composite=pp,mp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mp.prototype.GetterByBindingType=[mp.prototype._getValue_direct,mp.prototype._getValue_array,mp.prototype._getValue_arrayElement,mp.prototype._getValue_toArray],mp.prototype.SetterByBindingTypeAndVersioning=[[mp.prototype._setValue_direct,mp.prototype._setValue_direct_setNeedsUpdate,mp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mp.prototype._setValue_array,mp.prototype._setValue_array_setNeedsUpdate,mp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mp.prototype._setValue_arrayElement,mp.prototype._setValue_arrayElement_setNeedsUpdate,mp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mp.prototype._setValue_fromArray,mp.prototype._setValue_fromArray_setNeedsUpdate,mp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function hp(e,t,n,r){let i=gp(r);switch(n){case w:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case te:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case T:case j:return e*t*4/i.components*i.byteLength;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case se:return Math.max(e,16)*Math.max(t,8)/4;case ie:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function gp(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?nn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function _p(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var yp={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`},R={common:{diffuse:{value:new ea(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new En}},envmap:{envMap:{value:null},envMapRotation:{value:new En},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new En}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new En}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new En},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new En},normalScale:{value:new Sn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new En},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new En}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new En}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new En}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ea(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ea(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0},uvTransform:{value:new En}},sprite:{diffuse:{value:new ea(0xffffff)},opacity:{value:1},center:{value:new Sn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}}},bp={basic:{uniforms:lu([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.fog]),vertexShader:yp.meshbasic_vert,fragmentShader:yp.meshbasic_frag},lambert:{uniforms:lu([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new ea(0)},envMapIntensity:{value:1}}]),vertexShader:yp.meshlambert_vert,fragmentShader:yp.meshlambert_frag},phong:{uniforms:lu([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new ea(0)},specular:{value:new ea(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yp.meshphong_vert,fragmentShader:yp.meshphong_frag},standard:{uniforms:lu([R.common,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.roughnessmap,R.metalnessmap,R.fog,R.lights,{emissive:{value:new ea(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yp.meshphysical_vert,fragmentShader:yp.meshphysical_frag},toon:{uniforms:lu([R.common,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.gradientmap,R.fog,R.lights,{emissive:{value:new ea(0)}}]),vertexShader:yp.meshtoon_vert,fragmentShader:yp.meshtoon_frag},matcap:{uniforms:lu([R.common,R.bumpmap,R.normalmap,R.displacementmap,R.fog,{matcap:{value:null}}]),vertexShader:yp.meshmatcap_vert,fragmentShader:yp.meshmatcap_frag},points:{uniforms:lu([R.points,R.fog]),vertexShader:yp.points_vert,fragmentShader:yp.points_frag},dashed:{uniforms:lu([R.common,R.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yp.linedashed_vert,fragmentShader:yp.linedashed_frag},depth:{uniforms:lu([R.common,R.displacementmap]),vertexShader:yp.depth_vert,fragmentShader:yp.depth_frag},normal:{uniforms:lu([R.common,R.bumpmap,R.normalmap,R.displacementmap,{opacity:{value:1}}]),vertexShader:yp.meshnormal_vert,fragmentShader:yp.meshnormal_frag},sprite:{uniforms:lu([R.sprite,R.fog]),vertexShader:yp.sprite_vert,fragmentShader:yp.sprite_frag},background:{uniforms:{uvTransform:{value:new En},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yp.background_vert,fragmentShader:yp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new En}},vertexShader:yp.backgroundCube_vert,fragmentShader:yp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yp.cube_vert,fragmentShader:yp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yp.equirect_vert,fragmentShader:yp.equirect_frag},distance:{uniforms:lu([R.common,R.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yp.distance_vert,fragmentShader:yp.distance_frag},shadow:{uniforms:lu([R.lights,R.fog,{color:{value:new ea(0)},opacity:{value:1}}]),vertexShader:yp.shadow_vert,fragmentShader:yp.shadow_frag}};bp.physical={uniforms:lu([bp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new En},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new En},clearcoatNormalScale:{value:new Sn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new En},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new En},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new En},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new En},sheen:{value:0},sheenColor:{value:new ea(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new En},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new En},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new En},transmissionSamplerSize:{value:new Sn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new En},attenuationDistance:{value:0},attenuationColor:{value:new ea(0)},specularColor:{value:new ea(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new En},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new En},anisotropyVector:{value:new Sn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new En}}]),vertexShader:yp.meshphysical_vert,fragmentShader:yp.meshphysical_frag};var xp={r:0,b:0,g:0},Sp=new yr,Cp=new En;Cp.set(-1,0,0,0,1,0,0,0,1);function wp(e,t,n,r,i,a){let o=new ea(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(xp,fu(e)),n.buffers.color.setClear(xp.r,xp.g,xp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ts(new nu(1,1,1),new gu({name:`BackgroundCubeMaterial`,uniforms:cu(bp.backgroundCube.uniforms),vertexShader:bp.backgroundCube.vertexShader,fragmentShader:bp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cp),l.material.toneMapped=rr.getTransfer(i.colorSpace)!==vt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ts(new iu(2,2),new gu({name:`BackgroundMaterial`,uniforms:cu(bp.background.uniforms),vertexShader:bp.background.vertexShader,fragmentShader:bp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=rr.getTransfer(i.colorSpace)!==vt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Tp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Ep(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function em(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(nn(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&nn(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&nn(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function tm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new as,s=new En,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var nm=class extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new gu({name:`CubemapFromEquirect`,uniforms:cu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ts(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new ip(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rm=256,im=3,am=20,om=256,sm=16,cm=3,lm=new L,um=new ea,dm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ip(1,10,null),this._boxMesh=new Ts(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(um));let h=new ip(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rm,_n(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fm(e,!1,!1),n=Math.log2(e)-im;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_m()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mm(),this._integrationMaterial=hm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/sm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-cm)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(om*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gm());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function fm(e,t,n){return new nm(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:gt,depthBuffer:n})}function pm(e,t,n){return new gu({name:e,uniforms:t,vertexShader:yp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function mm(){return pm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${om}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hm(){return pm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gm(){return pm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${am}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function _m(){return pm(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vm(){return pm(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ym(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new nm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new dm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new dm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&an(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?uo:lo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:rn(`WebGLInfo: Unknown draw mode:`,r)}}}}function wm(e,t,n){let r=new WeakMap,i=new mr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _r(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Sn(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Em={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function eh(e,t,n,r,i,a){let o=new gr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new wo;u.setAttribute(`position`,new fo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new fo([0,2,0,0,2,0],2));let d=new _u({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ts(u,d),p=new Cf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new gr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new gr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=D,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},rr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Em[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var th=new pr,nh=new El(1,1),rh=new eu(1),ih=new _r,ah=new vr,oh=new Tl,sh=[],ch=[],lh=new Float32Array(16),uh=new Float32Array(9),dh=new Float32Array(4);function fh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sh[i];if(a===void 0&&(a=new Float32Array(i),sh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ph(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hh(e,t){let n=ch[t];n===void 0&&(n=new Int32Array(t),ch[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ph(n,t))return;e.uniform2fv(this.addr,t),mh(n,t)}}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ph(n,t))return;e.uniform3fv(this.addr,t),mh(n,t)}}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ph(n,t))return;e.uniform4fv(this.addr,t),mh(n,t)}}function bh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ph(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mh(n,t)}else{if(ph(n,r))return;dh.set(r),e.uniformMatrix2fv(this.addr,!1,dh),mh(n,r)}}function xh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ph(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mh(n,t)}else{if(ph(n,r))return;uh.set(r),e.uniformMatrix3fv(this.addr,!1,uh),mh(n,r)}}function Sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ph(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mh(n,t)}else{if(ph(n,r))return;lh.set(r),e.uniformMatrix4fv(this.addr,!1,lh),mh(n,r)}}function Ch(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ph(n,t))return;e.uniform2iv(this.addr,t),mh(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ph(n,t))return;e.uniform3iv(this.addr,t),mh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ph(n,t))return;e.uniform4iv(this.addr,t),mh(n,t)}}function eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ph(n,t))return;e.uniform2uiv(this.addr,t),mh(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ph(n,t))return;e.uniform3uiv(this.addr,t),mh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ph(n,t))return;e.uniform4uiv(this.addr,t),mh(n,t)}}function ig(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ag(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ig(nh):th,n.setTexture2D(t||a,i)}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ah,i)}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ig(rh):oh,n.setTextureCube(t||a,i)}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ih,i)}function lg(e){switch(e){case 5126:return gh;case 35664:return _h;case 35665:return vh;case 35666:return yh;case 35674:return bh;case 35675:return xh;case 35676:return Sh;case 5124:case 35670:return Ch;case 35667:case 35671:return wh;case 35668:case 35672:return Th;case 35669:case 35673:return Eh;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(e,t){e.uniform1fv(this.addr,t)}function dg(e,t){let n=fh(t,this.size,2);e.uniform2fv(this.addr,n)}function fg(e,t){let n=fh(t,this.size,3);e.uniform3fv(this.addr,n)}function pg(e,t){let n=fh(t,this.size,4);e.uniform4fv(this.addr,n)}function mg(e,t){let n=fh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function hg(e,t){let n=fh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function gg(e,t){let n=fh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _g(e,t){e.uniform1iv(this.addr,t)}function vg(e,t){e.uniform2iv(this.addr,t)}function yg(e,t){e.uniform3iv(this.addr,t)}function bg(e,t){e.uniform4iv(this.addr,t)}function xg(e,t){e.uniform1uiv(this.addr,t)}function Sg(e,t){e.uniform2uiv(this.addr,t)}function Cg(e,t){e.uniform3uiv(this.addr,t)}function wg(e,t){e.uniform4uiv(this.addr,t)}function Tg(e,t,n){let r=this.cache,i=t.length,a=hh(n,i),o;ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ig(nh):th;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Eg(e,t,n){let r=this.cache,i=t.length,a=hh(n,i);ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ah,a[e])}function e_(e,t,n){let r=this.cache,i=t.length,a=hh(n,i),o;ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ig(rh):oh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function t_(e,t,n){let r=this.cache,i=t.length,a=hh(n,i);ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ih,a[e])}function n_(e){switch(e){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return hg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return xg;case 36294:return Sg;case 36295:return Cg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}var r_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lg(t.type)}},i_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n_(t.type)}},a_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},o_=/(\w+)(\])?(\[|\.)?/g;function s_(e,t){e.seq.push(t),e.map[t.id]=t}function c_(e,t,n){let r=e.name,i=r.length;for(o_.lastIndex=0;;){let a=o_.exec(r),o=o_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){s_(n,l===void 0?new r_(s,e,t):new i_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new a_(s),s_(n,e)),n=e}}}var l_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);c_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function u_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var d_=37297,f_=0;function p_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var m_=new En;function h_(e){rr._getMatrix(m_,rr.workingColorSpace,e);let t=`mat3( ${m_.elements.map(e=>e.toFixed(4))} )`;switch(rr.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return nn(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function g_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+p_(e.getShaderSource(t),r)}return i}var __={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},v_=new L;function y_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function b_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function x_(e){return e!==``}function S_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function T_(e){return e.replace(w_,E_)}function E_(e,t){let n=yp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return T_(n)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t1(e){return e.replace(e1,n1)}function n1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function r1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var i1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},a1={302:`ENVMAP_MODE_REFRACTION`},o1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function s1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return i1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:a1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:o1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(x_).join(`
`),p=y_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x_).join(`
`)).length>0&&(g+=`
`)):(h=[r1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(x_).join(`
`),g=[r1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:yp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=__[t];return n===void 0?(nn(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,yp.colorspace_pars_fragment,function(e,t){let n=h_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(rr.getLuminanceCoefficients(v_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${v_.x.toFixed(4)}, ${v_.y.toFixed(4)}, ${v_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(x_).join(`
`)),o=T_(o),o=S_(o,n),o=C_(o,n),s=T_(s),s=S_(s,n),s=C_(s,n),o=t1(o),s=t1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=u_(i,i.VERTEX_SHADER,v),x=u_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=g_(i,b,`vertex`),n=g_(i,x,`fragment`);rn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):nn(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new l_(i,m),w=b_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=i.getProgramParameter(m,d_)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var c1=0,l1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new u1(e),t.set(e,n)),n}},u1=class{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}};function d1(e,t,n,r,i,a){let o=new ri,s=new l1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&nn(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,ee=w===void 0?0:w.length,T=0,E,D,O,k;if(v.morphAttributes.position!==void 0&&(T=1),v.morphAttributes.normal!==void 0&&(T=2),v.morphAttributes.color!==void 0&&(T=3),S){let e=bp[S];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,P=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=pe&&!!i.anisotropyMap,xe=me&&!!i.clearcoatMap,Se=me&&!!i.clearcoatNormalMap,Ce=me&&!!i.clearcoatRoughnessMap,we=P&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,F=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,I=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(I=e.toneMapping);let dt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:rr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?dt.length-1:null,envMapSize:ie?dt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:be,clearcoat:me,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:P,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:F,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:F&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||F),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&rr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&rr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=bp[t];n=pu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new s1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function f1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function p1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function m1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||p1),r.length>1&&r.sort(t||m1),i.length>1&&i.sort(t||m1)}}}function g1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new h1,e.set(t,[i])):n>=r.length?(i=new h1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new ea};break;case`SpotLight`:n={position:new L,direction:new L,color:new ea,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new ea,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new ea,groundColor:new ea};break;case`RectAreaLight`:n={color:new ea,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function v1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Sn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Sn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var y1=0;function b1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function x1(e){let t=new _1,n=v1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new L);let i=new L,a=new yr,o=new yr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(b1);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,ee=S.distance,T=null;if(S.shadow&&S.shadow.map&&(T=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=ee,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=R.LTC_FLOAT_1,r.rectAreaLTC2=R.LTC_FLOAT_2):(r.rectAreaLTC1=R.LTC_HALF_1,r.rectAreaLTC2=R.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=y1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function S1(e){let t=new x1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function C1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new S1(e),t.set(n,[a])):r>=i.length?(a=new S1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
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
}`,E1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],e0=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],t0=new yr,n0=new L,r0=new L;function i0(e,t,n){let r=new tl,i=new Sn,o=new Sn,s=new mr,l=new bu,u=new xu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new gu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Sn},radius:{value:4}},vertexShader:w1,fragmentShader:T1}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new wo;y.setAttribute(`position`,new co(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ts(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(nn(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){nn(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){nn(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new gr(i.x,i.y,{format:A,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new nm(i.x),p.map.depthTexture=new eu(i.x,g)):(p.map=new gr(i.x,i.y),p.map.depthTexture=new El(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),n0.setFromMatrixPosition(d.matrixWorld),e.position.copy(n0),r0.copy(e.position),r0.add(E1[t]),e.up.copy(e0[t]),e.lookAt(r0),e.updateMatrixWorld(),n.makeTranslation(-n0.x,-n0.y,-n0.z),t0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(t0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),ee(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new gr(i.x,i.y,{format:A,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function ee(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)ee(l[e],i,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function a0(e,t){let n=new function(){let t=!1,n=new mr,r=null,i=new mr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ea(0,0,0),S=0,C=!1,w=null,ee=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new mr().fromArray(ne),ie=new mr().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:rn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:rn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:rn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:rn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(E!==n||D!==i)&&(E=n,D=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){rn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){rn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){rn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){rn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){rn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){rn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){rn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){rn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){rn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){rn(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ea(0,0,0),S=0,C=!1,w=null,ee=null,T=null,E=null,D=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function o0(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Sn,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),ee=!1;try{ee=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return ee?new OffscreenCanvas(e,t):wt(`canvas`)}function E(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=T(n,a));let o=t?T(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),nn(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&nn(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];nn(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||nn(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:rr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,nn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function le(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ae(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)nn(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)nn(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function pe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let me={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},P={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&nn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,P[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,P[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ve(r.start,n.width,4),c=ve(t.start,n.width,4);r.start<=i+1&&s===c&&ve(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function be(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=_e(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=rr.getPrimaries(rr.workingColorSpace),r=n.colorSpace===``?null:rr.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=E(n.image,!1,p.maxTextureSize);t=nt(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=te(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);ge(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=M(n,t);if(n.isDepthTexture)u=j(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ye(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=hp(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else nn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?nn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=hp(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=rt(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=rt(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);O(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r){if(n.image.length!==6)return;let i=_e(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=rr.getPrimaries(rr.workingColorSpace),s=n.colorSpace===``?null:rr.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=E(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=nt(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h),C;if(ge(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=j(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?nn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=rt(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}O(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),tt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,et(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;tt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);tt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?pe(n.depthTexture,0):fe(n.depthTexture,0);let s=a.__webglTexture,c=et(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)tt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)tt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)we(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(n.__webglFramebuffer[0],t,0):we(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Ce(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function et(e){return Math.min(p.maxSamples,e.samples)}function tt(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(rr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&nn(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):rn(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&nn(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?be(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=pe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Se(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Te(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ie),ne(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&tt(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=et(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ge(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Se(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Se(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);O(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ge(s,i),Se(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),O(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ge(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Se(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Se(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);O(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(O(r)&&r.mipmapsAutoUpdate===!0){let t=A(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(tt(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function s0(e,t){return{convert:function(n,r=``){let i,a=rr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var c0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l0=`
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

}`,u0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gu({vertexShader:c0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ts(new iu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},d0=class extends cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new u0,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],ee=new Sn,O=null,k=null,A=new vf;A.viewport=new mr;let te=new vf;te.viewport=new mr;let j=[A,te],M=new ap,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Si,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Si,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Si,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&nn(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&nn(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new gr(f.textureWidth,f.textureHeight,{format:T,type:d,depthTexture:new El(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new gr(p.framebufferWidth,p.framebufferHeight,{format:T,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new _p;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new vf,o.layers.enable(n),o.viewport=new mr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},f0=new yr,p0=new En;p0.set(-1,0,0,0,1,0,0,0,1);function m0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(f0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(p0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function h0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?nn(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):nn(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var g0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_0=null;function v0(){return _0===null&&(_0=new fc(g0,16,16,A,v),_0.name=`DFG_LUT`,_0.minFilter=c,_0.magFilter=c,_0.wrapS=r,_0.wrapT=r,_0.generateMipmaps=!1,_0.needsUpdate=!0),_0}var y0=class{constructor(e={}){let{canvas:t=Tt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([j,te,k]),w=new Set([d,g,m,x,y,b]),ee=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},D=null,O=null,A=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ht;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new mr,me=new mr,P=null,he=new ea(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new mr(0,0,_e,ve),Ce=new mr(0,0,_e,ve),we=!1,Te=new tl,Ee=new rl,et=!1,tt=!1,nt=new yr,rt=new L,it=new mr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return ue===null?ye:1}let F=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,I,dt,ft,pt,mt,gt,_t,vt,yt,bt,St,Ct,wt,Et,tn,an,sn,cn,ln,un,dn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,hn,!1),t.addEventListener(`webglcontextcreationerror`,gn,!1),F===null){let t=`webgl2`;if((F=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),rn(`WebGLRenderer: `+e.message),e}function fn(){lt=new bm(F),lt.init(),ln=new s0(F,lt),ut=new em(F,lt,e,ln),I=new a0(F,lt),ut.reversedDepthBuffer&&p&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),dt=new Cm(F),ft=new f1,pt=new o0(F,lt,I,ft,ut,ln,dt),mt=new ym(N),gt=new vp(F),un=new Tp(F,gt),_t=new xm(F,gt,dt,un),vt=new Tm(F,_t,gt,un,dt),an=new wm(F,ut,pt),wt=new tm(ft),yt=new d1(N,mt,lt,ut,un,wt),bt=new m0(N,ft),St=new g1,Ct=new C1(lt),tn=new wp(N,mt,I,vt,_,s),Et=new i0(N,vt,ut),dn=new h0(F,dt,ut,I),sn=new Ep(F,lt,dt),cn=new Sm(F,lt,dt),dt.programs=yt.programs,N.capabilities=ut,N.extensions=lt,N.properties=ft,N.renderLists=St,N.shadowMap=Et,N.state=I,N.info=dt}S!==1009&&(ne=new eh(S,t.width,t.height,o,r,i));let pn=new d0(N,F);this.xr=pn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){pn.isPresenting?nn(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)rn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){nn(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(pe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(me.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,F.clearBufferuiv(F.COLOR,0,ee)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferiv(F.COLOR,0,T))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),tn.dispose(),St.dispose(),Ct.dispose(),pt.dispose(),ft.dispose(),mt.dispose(),vt.dispose(),_t.dispose(),un.dispose(),dn.dispose(),yt.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,bn),pn.removeEventListener(`sessionend`,xn),Sn.stop()};function mn(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),re=!0}function hn(){en(`WebGLRenderer: Context Restored.`),re=!1;let e=dt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;fn(),dt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function gn(e){rn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _n(e){let t=e.target;t.removeEventListener(`dispose`,_n),function(e){(function(e){let t=ft.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial&&yt.releaseShaderCache(e))})(e),ft.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=sr(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;un.setup(i,r,s,n,c);let h,g=sn;if(c!==null&&(h=gt.get(c),(g=cn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*st()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*st()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=ft.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),et===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),O=Ct.get(n),O.init(t),M.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),ie!==null&&ie.updateLights(O.state.lightsArray),tt=this.localClippingEnabled,(et=wt.init(this.clippingPlanes,tt))===!0&&wt.setGlobalState(this.clippingPlanes,t),ie!==null&&Et.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vn(o,n,t,e),r.add(o)}else vn(i,n,t,e),r.add(i)}}),O=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ft.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){Sn.stop()}function xn(){Sn.start()}let Sn=new _p;Sn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&Sn.setContext(self),this.setAnimationLoop=function(e){yn=e,pn.setAnimationLoop(e),e===null?Sn.stop():Sn.start()},pn.addEventListener(`sessionstart`,bn),pn.addEventListener(`sessionend`,xn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){rn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),O=Ct.get(e,M.length),O.init(t),O.state.textureUnits=pt.getTextureUnits(),M.push(O),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,xt,t.reversedDepth),tt=this.localClippingEnabled,et=wt.init(this.clippingPlanes,tt),D=St.get(e,A.length),D.init(),A.push(D),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Cn(e,t,-1/0,N.sortObjects)}Cn(e,t,0,N.sortObjects),D.finish(),ie!==null&&ie.updateLights(O.state.lightsArray),N.sortObjects===!0&&D.sort(be,xe),(ot=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&tn.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&wt.beginShadows();let i=O.state.shadowsArray;if(Et.render(i,e,t),et===!0&&wt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tn(n,r,e,i[t]);ot&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wn(D,e,n,n.viewport)}}else r.length>0&&Tn(n,r,e,t),ot&&tn.render(e),wn(D,e,t)}ue!==null&&le===0&&(pt.updateMultisampleRenderTarget(ue),pt.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),un.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(O=M[M.length-1],pt.setTextureUnits(O.state.textureUnits),et===!0&&wt.setGlobalState(N.clippingPlanes,O.state.camera)):O=null,A.pop(),D=A.length>0?A[A.length-1]:null,ie!==null&&ie.renderEnd()};function Cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=vt.update(e),a=e.material;a.visible&&D.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,it.z,s,t)}}else a.visible&&D.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Cn(i[e],t,n,r)}function wn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),et===!0&&wt.setGlobalState(N.clippingPlanes,n),r&&I.viewport(pe.copy(r)),i.length>0&&En(i,t,n),a.length>0&&En(a,t,n),o.length>0&&En(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new gr(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rr.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),(ge=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ot&&tn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),et===!0&&wt.setGlobalState(N.clippingPlanes,r),En(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,er(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function En(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&er(o,t,n,s,l,c)}}function er(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=at);let r=ft.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_n),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return or(e,s),d}else s.uniforms=yt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),or(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ir(e,t,n,r,i){let a=ft.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ar(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=l_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function or(e,t){let n=ft.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sr(e,t,n,r,i){t.isScene!==!0&&(t=at),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:rr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ft.get(r),y=O.state.lights;if(et===!0&&(tt===!0||e!==fe)){let t=e===fe&&r.id===de;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tr(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ir(r,t,i,s,h):nr(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,ee=!1,T=S.getUniforms(),D=v.uniforms;if(I.useProgram(S.program)&&(ee=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(F,`projectionMatrix`,e.projectionMatrix),T.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(F,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&T.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,ee=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(F,`sunShadowMap`,y.state.sunShadowMap,pt),y.state.directionalShadowMap.length>0&&T.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,pt),y.state.spotShadowMap.length>0&&T.setValue(F,`spotShadowMap`,y.state.spotShadowMap,pt),y.state.pointShadowMap.length>0&&T.setValue(F,`pointShadowMap`,y.state.pointShadowMap,pt)),i.isSkinnedMesh){T.setOptional(F,i,`bindMatrix`),T.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(F,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(T.setOptional(F,i,`batchingTexture`),T.setValue(F,`batchingTexture`,i._matricesTexture,pt),T.setOptional(F,i,`batchingIdTexture`),T.setValue(F,`batchingIdTexture`,i._indirectTexture,pt),T.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(F,`batchingColorTexture`,i._colorsTexture,pt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&an.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=v0()),w){if(T.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&cr(D,ee),a&&r.fog===!0&&bt.refreshFogUniforms(D,a),bt.refreshMaterialUniforms(D,r,ye,ve,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=E,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}l_.upload(F,ar(v),D,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(l_.upload(F,ar(v),D,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(F,`center`,i.center),T.setValue(F,`modelViewMatrix`,i.modelViewMatrix),T.setValue(F,`normalMatrix`,i.normalMatrix),T.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dn.update(n,S),dn.bind(n,S)}}return S}function cr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=ft.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ft.get(e.texture).__webglTexture=t,ft.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ft.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=ft.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),P=e.scissorTest,I.viewport(pe),I.scissor(me),I.setScissorTest(P),de=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,ft.get(e.texture).__webglTexture,ft.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ft.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ft.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?ft.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),P=e.scissorTest}else pe.copy(Se).multiplyScalar(ye).floor(),me.copy(Ce).multiplyScalar(ye).floor(),P=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(pe),I.scissor(me),I.setScissorTest(P),i){let r=ft.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ft.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ft.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}de=-1};function lr(e){let t=ft.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){rn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=lr(o);if(u.__formatReadable===!1){rn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){rn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{let e=ue===null?null:ft.get(ue).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=lr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,ln.convert(l),ln.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=ue===null?null:ft.get(ue).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await on(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,ee=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ft.get(e),r=ft.get(t),h=ft.get(n.__renderTarget),g=ft.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ft.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ft.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ft.has(e)){let n=ft.get(e),r=ft.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),ee?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?ee?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ee?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){ft.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,I.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rr._getDrawingBufferColorSpace(e),t.unpackColorSpace=rr._getUnpackColorSpace()}};function b0(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function x0(e){let t=new Map,n=new Map,r=e.clone();return S0(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function S0(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)S0(e.children[r],t.children[r],n)}var C0=class extends wd{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new rv(e)}),this.register(function(e){return new iv(e)}),this.register(function(e){return new av(e)}),this.register(function(e){return new mv(e)}),this.register(function(e){return new hv(e)}),this.register(function(e){return new gv(e)}),this.register(function(e){return new sv(e)}),this.register(function(e){return new cv(e)}),this.register(function(e){return new lv(e)}),this.register(function(e){return new uv(e)}),this.register(function(e){return new nv(e)}),this.register(function(e){return new dv(e)}),this.register(function(e){return new ov(e)}),this.register(function(e){return new pv(e)}),this.register(function(e){return new fv(e)}),this.register(function(e){return new ev(e)}),this.register(function(e){return new _v(e,E0.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new _v(e,E0.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new vv(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Ef.extractUrlBase(e);a=Ef.resolveURL(t,this.path)}else a=Ef.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new ef(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===yv){try{a[E0.KHR_BINARY_GLTF]=new Sv(e)}catch(e){r&&r(e);return}i=JSON.parse(a[E0.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new xy(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case E0.KHR_MATERIALS_UNLIT:a[t]=new tv;break;case E0.KHR_DRACO_MESH_COMPRESSION:a[t]=new Cv(i,this.dracoLoader);break;case E0.KHR_TEXTURE_TRANSFORM:a[t]=new wv;break;case E0.KHR_MESH_QUANTIZATION:a[t]=new Tv;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function w0(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function T0(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var E0={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ev=class{constructor(e){this.parser=e,this.name=E0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new ea(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],gt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new Tf(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Sf(s),o.distance=c;break;case`spot`:o=new bf(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),py(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},tv=class{constructor(){this.name=E0.KHR_MATERIALS_UNLIT}getMaterialType(){return ps}extendParams(e,t,n){let r=[];e.color=new ea(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],gt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ht))}return Promise.all(r)}},nv=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},rv=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Sn(e,e)}return Promise.all(r)}},iv=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},av=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_DISPERSION}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},ov=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},sv=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_SHEEN}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new ea(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],gt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ht)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},cv=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},lv=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_VOLUME}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new ea().setRGB(i[0],i[1],i[2],gt),Promise.all(r)}},uv=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_IOR}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},dv=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_SPECULAR}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new ea().setRGB(i[0],i[1],i[2],gt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ht)),Promise.all(r)}},fv=class{constructor(e){this.parser=e,this.name=E0.EXT_MATERIALS_BUMP}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},pv=class{constructor(e){this.parser=e,this.name=E0.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return T0(this.parser,e,this.name)===null?null:yu}extendMaterialParams(e,t){let n=T0(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},mv=class{constructor(e){this.parser=e,this.name=E0.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},hv=class{constructor(e){this.parser=e,this.name=E0.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},gv=class{constructor(e){this.parser=e,this.name=E0.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},_v=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},vv=class{constructor(e){this.name=E0.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==ny.TRIANGLES&&e.mode!==ny.TRIANGLE_STRIP&&e.mode!==ny.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new yr,n=new L,a=new Cn,s=new L(1,1,1),c=new wc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new gc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new wo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new gc(t.array,t.itemSize,t.normalized))}yi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},yv=`glTF`,bv=12,xv={JSON:0x4e4f534a,BIN:5130562},Sv=class{constructor(e){this.name=E0.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,bv),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yv)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-bv,i=new DataView(e,bv),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===xv.JSON){let r=new Uint8Array(e,bv+a,t);this.content=n.decode(r)}else if(r===xv.BIN){let n=bv+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Cv=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=E0.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=sy[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=sy[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=ry[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,gt,n)})})}},wv=class{constructor(){this.name=E0.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Tv=class{constructor(){this.name=E0.KHR_MESH_QUANTIZATION}},Ev=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},ey=new Cn,ty=class extends Ev{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return ey.fromArray(i).normalize().toArray(i),i}},ny={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ry={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},iy={9728:a,9729:c,9984:o,9985:l,9986:s,9987:u},ay={33071:r,33648:i,10497:n},oy={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sy={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},cy={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},ly={CUBICSPLINE:void 0,LINEAR:ct,STEP:F},uy={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function dy(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new vu({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function fy(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function py(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function my(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function hy(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function gy(e){let t,n=e.extensions&&e.extensions[E0.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+_y(n.attributes):e.indices+`:`+_y(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+_y(e.targets[n]);return t}function _y(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function vy(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function yy(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var by=new yr,xy=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new w0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new rf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new tp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ef(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return fy(i,a,r),py(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[E0.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Ef.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=oy[r.type],t=ry[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new co(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=oy[r.type],o=ry[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new To(f,u/s),t.cache.add(n,c)),p=new ts(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new co(f,a,d);if(r.sparse!==void 0){let t=oy.SCALAR,n=ry[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new co(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=iy[n.magFilter]||1006,t.minFilter=iy[n.minFilter]||1008,t.wrapS=ay[n.wrapS]||1e3,t.wrapT=ay[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new pr(e);t.needsUpdate=!0,n(t)}),t.load(Ef.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),py(e,a),e.userData.mimeType=a.mimeType||yy(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[E0.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[E0.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[E0.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vl,ss.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new il,ss.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return vu}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[E0.KHR_MATERIALS_UNLIT]){let e=r[E0.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new ea(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],gt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ht)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||uy.OPAQUE;if(l===uy.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===uy.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ps&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new Sn(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ps&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ps){let e=i.emissiveFactor;o.emissive=new ea().setRGB(e[0],e[1],e[2],gt)}return i.emissiveTexture!==void 0&&a!==ps&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ht)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),py(n,i),t.associations.set(n,{materials:e}),i.extensions&&fy(r,n,i),n})}createUniqueName(e){let t=mp.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[E0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Cy(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=gy(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[E0.KHR_DRACO_MESH_COMPRESSION]?i(o):Cy(new wo,o,t),o.mode===ny.TRIANGLE_STRIP?e=e.then(e=>b0(e,1)):o.mode===ny.TRIANGLE_FAN&&(e=e.then(e=>b0(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?dy(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===ny.TRIANGLES||u.mode===ny.TRIANGLE_STRIP||u.mode===ny.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new uc(l,f):new Ts(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===ny.LINES)d=new gl(l,f);else if(u.mode===ny.LINE_STRIP)d=new fl(l,f);else if(u.mode===ny.LINE_LOOP)d=new _l(l,f);else if(u.mode===ny.POINTS)d=new Cl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&hy(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),py(d,i),u.extensions&&fy(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&fy(r,c[0],i),c[0];let l=new bi;i.extensions&&fy(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new vf(xn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Cf(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),py(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new yr;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new hc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new vd(i,void 0,l);return py(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,by)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new L().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new dc:t.length>1?new bi:t.length===1?t[0]:new yi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),py(o,i),i.extensions&&fy(n,o,i),i.matrix!==void 0){let e=new yr;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new bi;n.name&&(i.name=r.createUniqueName(n.name)),py(i,n),n.extensions&&fy(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(x0(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ss||e instanceof pr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(cy[i.path]===cy.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),cy[i.path]){case cy.weights:c=pd;break;case cy.rotation:c=hd;break;case cy.translation:case cy.scale:c=_d;break;default:c=n.itemSize===1?pd:_d}let u=r.interpolation===void 0?ct:ly[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+cy[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=vy(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof hd?ty:Ev)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Sy(e,t,n){let r=t.attributes,i=new _a;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new L(t[0],t[1],t[2]),new L(a[0],a[1],a[2])),e.normalized){let t=vy(ry[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new L,t=new L;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=vy(ry[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new go;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Cy(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=sy[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return rr.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rr.workingColorSpace}" not supported.`),py(e,t),Sy(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:my(e,t.targets,n)})}var z={spine:.202,shoulder:[.117,.074,-.05],hip:[.063,.013,.002],upperArm:.154,foreArm:.148,thigh:.237,shin:.253,ankle:.048},wy=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Ty=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Ey=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],e2=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],t2=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],n2=e=>Ey(e,1/(Math.hypot(...e)||1)),r2={sub:wy,add:Ty,scale:Ey,dot:e2,cross:t2,norm:n2};function i2(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=e2(t,e),o=t2(t,e);return[e[0]*r+o[0]*i+t[0]*a*(1-r),e[1]*r+o[1]*i+t[1]*a*(1-r),e[2]*r+o[2]*i+t[2]*a*(1-r)]}var a2=(e,t,n)=>({up:i2(e.up,t,n),left:i2(e.left,t,n),forward:i2(e.forward,t,n)});function o2(e,t){let n=Ty(Ey(t.left,e.bend??0),Ey(t.forward,-(e.lean??0))),r=Math.hypot(...n);return{axis:r>1e-9?Ey(n,1/r):t.left,angle:r}}var s2=.034,c2=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},l2=(e,t)=>s2*c2(-.15,.95,e)*c2(.6,.95,t),u2=[0,.524,0],d2=[0,.724,0];function f2(e,t){let n=n2(wy(e.chest??d2,e.hips??u2)),r=t.left??[1,0,0],i=(e.yaw??0)+(e.turn??0),a=[r[0]*Math.cos(i)+r[2]*Math.sin(i),r[1],-r[0]*Math.sin(i)+r[2]*Math.cos(i)],o=wy(a,Ey(n,e2(a,n)));Math.hypot(...o)<1e-6&&(o=[0,0,-1]),o=n2(o);let s=t2(o,n);if(!t.left&&((t.start===`prone`||t.start===`quadruped`)&&s[1]>.001||(t.start===`lying`||t.start===`inclined`)&&s[1]<-.001)&&(o=Ey(o,-1),s=Ey(s,-1)),e.roll){let t=Math.cos(e.roll),n=Math.sin(e.roll);[s,o]=[Ty(Ey(s,t),Ey(o,n)),wy(Ey(o,t),Ey(s,n))]}return{up:n,left:o,forward:s}}var p2=(e,t)=>Ty(Ty(Ey(e.left,t[0]),Ey(e.up,t[1])),Ey(e.forward,t[2]));function m2(e,t,n=z){let r=f2(e,t),i=e.hips??u2,{axis:a,angle:o}=o2(e,r),s=o?a2(r,a,-o/2):r,c=o?a2(r,a,o/2):r,l=e.twist?a2(c,c.up,e.twist):c,u=[i];for(let e=0;e<4;e++)u.push(Ty(u[e],Ey(i2(r.up,a,o*((e+.5)/4-.5)),n.spine/4)));let d=o?n.spine*Math.sin(o/2)/(o/2):n.spine,f=Ty(i,Ey(r.up,d));if(o)u[4]=f;else for(let e=1;e<=4;e++)u[e]=Ty(i,Ey(r.up,n.spine*e/4));let p=l.up;e.nod&&(p=i2(p,l.left,e.nod)),e.tilt&&(p=i2(p,l.forward,-e.tilt)),e.look&&(p=i2(p,l.up,e.look));let m=e=>[-e[0],e[1],e[2]],h=[n.shoulder[0],n.shoulder[1]+(e.shrug??0),n.shoulder[2]-(e.retract??0)],g=[Ty(f,p2(l,h)),Ty(f,p2(l,m(h)))],_=[Ty(i,p2(s,n.hip)),Ty(i,p2(s,m(n.hip)))],v=r.left[0]<-.5,y=e=>e&&v?[e[1],e[0]]:e,b=y(e.hands),x=g.map((e,t)=>{if(!b)return e;let r=wy(b[t],e);return Ty(e,Ey(l.up,l2(e2(n2(r),l.up),Math.hypot(...r)/(n.upperArm+n.foreArm))))});return{frame:r,chest:f,spine:u,upper:l,lower:s,neck:p,shoulders:x,restShoulders:g,hipJoints:_,hands:b,feet:y(e.feet),knees:y(e.knees),soles:y(e.soles),elbowPoles:y(e.elbows),kneeBend:y(e.kneeBend),elbowBend:y(e.elbowBend),toes:y(e.toes),swapped:v}}var{add:h2,sub:g2,scale:_2,norm:v2}=r2,B=z.upperArm+z.foreArm,y2=z.thigh+z.shin,V=z.ankle,b2=.095,H=e=>e>.85&&e<1?1-.15*((1-e)/.15)**2.5:e,U=.025,x2=.26,S2=1.2,C2=e=>e*Math.PI/180,w2=e=>[-e[0],e[1],e[2]],T2=(e,t,n)=>[[e,t,n],[-e,t,n]];function W(e,t,n=0,r){let i=C2(t),a=C2(n),o=[e[0]+z.spine*Math.sin(a),e[1]+z.spine*Math.cos(a)*Math.cos(i),e[2]-z.spine*Math.cos(a)*Math.sin(i)];return r===void 0?{hips:e,chest:o}:{hips:e,chest:o,yaw:r}}function G(e,t,n){let r=m2({hips:e.hips,chest:e.chest,yaw:e.yaw},{kit:[],start:t,camera:`side`,frames:[],left:n}),i=r.shoulders,a=r.hipJoints;!n&&i[0][0]<i[1][0]&&(i=[i[1],i[0]],a=[a[1],a[0]]);let o=_2(h2(i[0],i[1]),.5);return{t:e,sh:i,hj:a,up:r.frame.up,fwd:r.frame.forward,out:[v2(g2(i[0],o)),v2(g2(i[1],o))],chest:r.chest}}var E2=(e,t,n)=>h2(h2(_2(e.out[t],n[0]),_2(e.up,n[1])),_2(e.fwd,n[2])),e4=(e,t,n,r)=>{let i=v2(n),a=H(r);return h2(h2(e.sh[t],_2(e.up,l2(r2.dot(i,e.up),a))),_2(i,B*a))},t4=(e,t,n,r)=>e4(e,t,E2(e,t,n),r),K=(e,t,n)=>[t4(e,0,t,n),t4(e,1,t,n)],n4=(e,t,n)=>[e4(e,0,t,n),e4(e,1,w2(t),n)],r4=(e,t)=>[h2(e.sh[0],E2(e,0,t)),h2(e.sh[1],E2(e,1,t))],i4=(e,t)=>[h2(e.chest,E2(e,0,t)),h2(e.chest,E2(e,1,t))],a4=(e,t)=>[h2(e.t.hips,E2(e,0,t)),h2(e.t.hips,E2(e,1,t))],o4=(e,t,n,r)=>h2(e.hj[t],_2(v2(t?w2(n):n),y2*H(r))),s4=(e,t,n,r)=>h2(e.hj[t],_2(v2(E2(e,t,n)),y2*H(r))),c4=(e,t,n)=>{let r=g2(n,e.sh[t]);return h2(e.sh[t],_2(e.up,l2(r2.dot(v2(r),e.up),Math.hypot(...r)/B)))},l4=(e,t,n=0)=>y4(c4(e,n,t),t);function u4(e,t,n){let r=z.thigh,i=z.shin,a=v2(g2(t,e)),o=Math.min(r+i-1e-4,Math.hypot(...g2(t,e))),s=Math.max(-1,Math.min(1,(r*r+o*o-i*i)/(2*r*o))),c=v2(g2(n,_2(a,r2.dot(n,a))));return h2(e,h2(_2(a,r*s),_2(c,r*Math.sqrt(1-s*s))))}var d4=e=>_2(h2(e[0],e[1]),.5),f4=[.145,.055,0],p4=e=>a4(e,f4);function q(e,t){let n={hips:e.t.hips,chest:e.chest,head:h2(e.chest,h2(_2(e.up,.16),_2(e.fwd,.01))),...t};return e.t.yaw!==void 0&&(n.yaw=e.t.yaw),n}function m4(e,t,n,r=0,i){let a=G(W([0,0,0],t,r),n,i);return W(g2(e,_2(h2(a.sh[0],a.sh[1]),.5)),t,r)}var h4=.745,g4=.998;function _4(e,t,n,r){let i=C2(t),a=[0,Math.sin(i),-Math.cos(i)],o=(t,i)=>m4(h2(e,_2(a,i)),t,n,0,r),s=e=>{let t=G(e,n,r);return _2(h2(t.hj[0],t.hj[1]),.5)},c=t=>{let n=g2(s(o(t,h4)),e);return n[1]*a[2]-n[2]*a[1]},l=90-t,u=c(l-30)>0==c(l+30)>0?l:v4(l-30,l+30,c);return o(u,v4(.5,1,t=>y4(s(o(u,t)),[e[0],e[1],e[2]])-y2*g4))}function v4(e,t,n){let r=n(e);for(let i=0;i<48;i++){let i=(e+t)/2,a=n(i);a>0==r>0?(e=i,r=a):t=i}return(e+t)/2}var y4=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]);function b4(e,t,n,r,i,a){let o=t=>G(_4(e,t,r,a),r,a).sh[0],s=v4(-60,89,e=>o(e)[1]-t[0][1]),[c,l]=i===`above`?[s,89]:[-60,s];return G(_4(e,v4(c,l,e=>(y4(o(e),t[0])-B*H(n))*(i===`above`?1:-1)),r,a),r,a)}function x4(e=0,t=U+B*H(.985)){let n=y2*H(.995),r=(e,t)=>Math.hypot(e[1]-t[1],e[2]-t[2]),i=(e,t)=>G(m4(e,t,`standing`),`standing`).hj[0],a=t,o=r(i([0,a,0],-90),[0,a,0]),s=Math.sqrt((n+o)**2-(a-b2)**2),c=[0,a,e+s],l=v2(g2(c,[0,b2,e]));return{r:G(m4(c,v4(-130,-50,t=>{let n=g2(i(c,t),[0,b2,e]);return n[1]*l[2]-n[2]*l[1]}),`standing`),`standing`),handZ:e+s}}var J=(e,t,n,r,i={})=>({kit:e,start:t,camera:n===`side`&&(e.includes(`barbell`)||e.includes(`trapbar`))?`threeQuarter`:n,frames:r,...i}),S4=e=>+!!e.some(e=>[`dumbbells`,`dumbbell`,`kettlebell`,`barbell`,`cable`,`cableRope`,`cableBar`,`cableHandle`,`backpack`,`medball`,`band`,`bandFeet`,`trapbar`,`landmine`].includes(e)),C4=.523,w4=()=>G(W([0,C4,0],0),`standing`);function T4(e,t=0){let n=C2(-e),r=[t,Math.sin(n),Math.cos(n)];return[r,r]}var E4=C2(20),e3=[[Math.sin(E4),0,Math.cos(E4)],[-Math.sin(E4),0,Math.cos(E4)]];function t3(e,t=1){let n=C2(-e),r=[Math.sin(E4)*t,Math.cos(E4)*Math.sin(n),Math.cos(E4)*Math.cos(n)];return[r,r]}var n3=(e,t=1.3)=>({toes:e3,knees:t3(e,t)}),r3=(e=.09,t=-.02,n=V)=>T2(e,n,t),i3=(e=4,t=0)=>G(W([0,.32,t],e),`seated`),a3=T2(.13,V,.25),o3=()=>G(W([0,.32,.1],90),`lying`),s3=T2(.17,V,.25),c3=T2(.17,V,.31),l3=(e=.1)=>G(W([0,.075,e],90),`lying`),u3=()=>G(W([0,.085,.1],90),`prone`);function d3(e,t){let n=C2(e);return G(W(g2([0,.03+z.thigh*Math.cos(n),z.thigh*Math.sin(n)],[0,.013,0]),t),`kneeling`)}var f3=T2(.09,.05,-.25),p3=e=>K(e,[.12,-1,.02],.97);function m3(e){switch(e){case`kneeling`:{let e=d3(0,0);return q(e,{hands:p3(e),feet:f3,soles:[`pointed`,`pointed`]})}case`quadruped`:{let e=[0,.03+z.thigh,.16],t=G(W(e,v4(60,120,t=>G(W(e,t),`quadruped`).sh[0][1]-(U+B*H(.97)))),`quadruped`);return q(t,{hands:[[t.sh[0][0],U,t.sh[0][2]],[t.sh[1][0],U,t.sh[1][2]]],feet:[[t.hj[0][0],.035,e[2]+z.shin*.98],[t.hj[1][0],.035,e[2]+z.shin*.98]],soles:[`pointed`,`pointed`]})}case`prone`:{let e=u3(),t=[[e.sh[0][0]+.05,U,e.sh[0][2]+.04],[e.sh[1][0]-.05,U,e.sh[1][2]+.04]],n=t=>{let n=e.hj[t],r=n[1]-.035;return[n[0]*1.1,.035,n[2]+Math.sqrt((y2*H(.97))**2-r*r)]};return q(e,{hands:t,feet:[n(0),n(1)],soles:[`pointed`,`pointed`]})}case`lying`:{let e=l3();return q(e,{hands:[[e.sh[0][0]+.06,U,e.sh[0][2]+.26],[e.sh[1][0]-.06,U,e.sh[1][2]+.26]],feet:[o4(e,0,[.05,-.04,1],.98),o4(e,1,[.05,-.04,1],.98)]})}case`floorSit`:{let e=G(W([0,.1,0],4),`floorSit`);return q(e,{hands:[[e.hj[0][0]+.02,.175,.12],[e.hj[1][0]-.02,.175,.12]],feet:[o4(e,0,[.05,-.1,1],.98),o4(e,1,[.05,-.1,1],.98)]})}default:{let e=w4();return q(e,{hands:p3(e),feet:r3()})}}}function h3(e,t,n,r,i,a={}){return J(e,t,n,i?[r,i]:[r],{hold:!0,entry:m3(t),...a})}var g3={hands:e=>r4(e,[.028,.045,.066]),elbow:[.2,0,1],wrist:[-.9,-.9]},_3={1:`shorts`,2:`shirt`,3:`socks`},v3=.025,y3={shirt:.006,shorts:.009,socks:.0018},b3=.095,x3=.004;function S3(e,t,n,r,i,a=`male`){let o=e.length/3,s=new Uint8Array(o);for(let c=0;c<o;c++){let o=0;for(let e=1;e<4;e++)n[c*4+e]>n[c*4+o]&&(o=e);let l=r[t[c*4+o]]??``,u=e[c*3],d=e[c*3+1];if(l===`pelvis`)s[c]=1;else if(l.startsWith(`thigh_`))s[c]=+(a===`female`||d>.36*i);else if(l.startsWith(`calf_`)&&d<b3*i)s[c]=3;else if(l.startsWith(`calf_`))s[c]=+(a===`female`&&d>.17*i);else if(/^spine_0[123]$/.test(l))s[c]=2;else if(l.startsWith(`clavicle_`)){let e=Math.abs(u)/i;s[c]=d<.8*i&&e<=.11||e>=.045&&e<=.085?2:0}else(l.startsWith(`foot_`)||l.startsWith(`ball_`))&&(s[c]=3)}return s}function C3(e,t,n,r=.086){let i=Math.abs(e),a=Math.min(0,t-.85),o=(Math.hypot(i/.046,a/(n?.085:.04))-1)*.045,s=Math.min(1,Math.max(0,(.815-t)/.075));return Math.min(o,r+(.112-r)*s*s*(3-2*s)+Math.max(0,.75-t)*3-i)}function w3(){let e=new Uint8Array(1024);for(let t=0;t<16;t++)for(let n=0;n<16;n++){let r=(t*16+n)*4,i=Math.sin(n/16*Math.PI*4),a=Math.sin(t/16*Math.PI*4),o=(Math.floor(n/4)+Math.floor(t/4))%2?1:-1;e[r]=128+30*i*o,e[r+1]=128+30*a*-o,e[r+2]=255,e[r+3]=255}let t=new fc(e,16,16);return t.wrapS=t.wrapT=n,t.repeat.set(60,60),t.needsUpdate=!0,t}var T3={shirt:2829104,shorts:1315862,socks:3026484};function E3(e){let t=new vu({color:T3[e],roughness:e===`shirt`?.86:.9,metalness:0});return e!==`socks`&&(t.normalMap=w3(),t.normalScale=new Sn(.35,.35)),t.name=`cloth_${e}`,t}function e6(e,t,n){let r=e.geometry,i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=r.getAttribute(`skinIndex`),s=r.getAttribute(`skinWeight`),c=r.getAttribute(`uv`),l=r.index?r.index.array:Uint32Array.from({length:i.count},(e,t)=>t),u=1/0;for(let e=0;e<i.count;e++)u=Math.min(u,i.getY(e));let d=[],f=-1/0;for(let e=0;e<i.count;e++)t[e]===1&&(f=Math.max(f,i.getY(e)));f+=v3*n.height;let p=0;for(let e=0;e<i.count;e++)t[e]===2&&(p+=i.getZ(e));p/=Math.max(1,t.reduce((e,t)=>e+ +(t===2),0));let m=new Float32Array(i.count).fill(1),h=[...t].includes(1),g=new Uint8Array(i.count);for(let e=0;e<i.count;e++){let r=(i.getY(e)-u)/n.height;r>.7&&r<.9?m[e]=C3(i.getX(e)/n.height,r,i.getZ(e)>p,n.armhole):t[e]!==2&&(m[e]=-1),m[e]>0&&(g[e]=1)}let _=(e,n)=>t[e]===n||n===1&&t[e]===2&&i.getY(e)<f;for(let r of[1,2,3]){let f=_3[r],p=[];for(let e=0;e<l.length;e+=3){let n=l[e],i=l[e+1],a=l[e+2];(r===2&&h?[n,i,a].some(e=>g[e])||[n,i,a].every(e=>t[e]===2&&!(m[e]<0)):_(n,r)&&_(i,r)&&_(a,r))&&p.push(n,i,a)}if(!p.length)continue;let v=new Map,y=e=>{let t=e=>Math.round(e/n.height*2e4);return`${t(i.getX(e))},${t(i.getY(e))},${t(i.getZ(e))}`},b=(e,t)=>{let n=y(e),r=y(t);return n<r?`${n}_${r}`:`${r}_${n}`};for(let e=0;e<p.length;e+=3)for(let t=0;t<3;t++){let n=b(p[e+t],p[e+(t+1)%3]);v.set(n,(v.get(n)??0)+1)}let x=[];for(let e=0;e<p.length;e+=3)for(let t=0;t<3;t++){let n=p[e+t],r=p[e+(t+1)%3];v.get(b(n,r))===1&&x.push([n,r])}let S=new Map,C=new Map,w=[],ee=[],T=(e,t,n)=>{let r=t.get(e);return r===void 0&&(r=w.length,t.set(e,r),w.push(e),ee.push(n)),r},E=[];for(let e of p)E.push(T(e,S,!1));let D=E.length;for(let[e,t]of x){let n=S.get(e),r=S.get(t),i=T(e,C,!0),a=T(t,C,!0);E.push(n,a,r,n,i,a)}let O=w.length,k=new Float32Array(O*3),A=new Float32Array(O*3),te=new o.array.constructor(O*4),j=new Float32Array(O*4),M=c?new Float32Array(O*2):null,ne=new Uint32Array(O),N=y3[f]*n.height;w.forEach((e,t)=>{let r=a.getX(e),l=a.getY(e),u=a.getZ(e),d=ee[t]?N-x3*n.height:N;k[t*3]=i.getX(e)+r*d,k[t*3+1]=i.getY(e)+l*d,k[t*3+2]=i.getZ(e)+u*d,A[t*3]=r,A[t*3+1]=l,A[t*3+2]=u;for(let n=0;n<4;n++)te[t*4+n]=o.array[e*4+n],j[t*4+n]=s.array[e*4+n];M&&c&&(M[t*2]=c.getX(e),M[t*2+1]=c.getY(e)),ne[t]=e});let re=new Set(x.flat()),ie=new Set([...re].map(y)),ae=w.map((e,t)=>t).filter(e=>ie.has(y(w[e]))),oe=e=>ae.map(e=>i.getY(w[e])).filter(e).sort((e,t)=>e-t),se=(e,t)=>{let r=oe(e);if(!r.length)return;let a=t(r);for(let t of ae)e(i.getY(w[t]))&&(k[t*3+1]=a-(ee[t]?0:.001*n.height))},ce=e=>e<.45*n.height+u;f===`shorts`&&(se(ce,e=>e[0]),se(e=>!ce(e),e=>e[e.length>>1])),f===`socks`&&se(()=>!0,e=>e[e.length>>1]);let le=f===`shirt`&&h?new Float32Array(O*4).fill(1):null;le&&w.forEach((e,t)=>{le[t*4+3]=.5+Math.max(-.025,Math.min(.025,m[e]))*20});let ue=new wo;le&&ue.setAttribute(`color`,new co(le,4)),ue.setAttribute(`position`,new co(k,3)),ue.setAttribute(`normal`,new co(A,3)),ue.setAttribute(`skinIndex`,new co(te,4)),ue.setAttribute(`skinWeight`,new co(j,4)),M&&ue.setAttribute(`uv`,new co(M,2)),ue.setAttribute(`srcIndex`,new co(ne,1)),ue.setIndex(E),ue.addGroup(0,D,0),ue.addGroup(D,E.length-D,1),ue.userData.garment=f;let de=E3(f);de.side=2,le&&(de.vertexColors=!0,de.alphaTest=.5,de.alphaToCoverage=!0);let fe=de.clone();fe.side=2,fe.userData={};let pe=new uc(ue,[de,fe]);pe.name=f,pe.frustumCulled=!1,pe.castShadow=!0,pe.receiveShadow=!0,pe.bind(e.skeleton,e.bindMatrix),d.push(pe)}return d}function t6(e,t){let n=e.geometry;if(!n.index)return;let r=(e,t,n)=>[e,t,n].sort((e,t)=>e-t).join(),i=n.getAttribute(`position`),a=e=>`${i.getX(e)},${i.getY(e)},${i.getZ(e)}`,o=new Set;for(let e of t){let t=e.geometry.index.array,n=e.geometry.getAttribute(`srcIndex`),[i,s]=e.geometry.groups,c=e.geometry.getAttribute(`color`),l=new Set;for(let e=s.start;e<s.start+s.count;e++)l.add(a(n.getX(t[e])));for(let e=0;e<i.count;e+=3){let i=[0,1,2].map(r=>n.getX(t[e+r]));c&&[0,1,2].some(n=>c.getW(t[e+n])<.6)||i.some(e=>l.has(a(e)))||o.add(r(...i))}}let s=n.index.array,c=[];for(let e=0;e<s.length;e+=3)o.has(r(s[e],s[e+1],s[e+2]))||c.push(s[e],s[e+1],s[e+2]);n.setIndex(c)}var n6=.265;function r6(e,t){if(t<=e[0][0])return e[0][1];let n=e.length-1;if(t>=e[n][0])return e[n][1];let r=0;for(;t>e[r+1][0];)r++;let i=t=>(e[t+1][1]-e[t][1])/(e[t+1][0]-e[t][0]),a=e=>{if(e===0)return i(0);if(e===n)return i(n-1);let t=i(e-1),r=i(e);return t*r<=0?0:2*t*r/(t+r)},o=e[r+1][0]-e[r][0],s=(t-e[r][0])/o;return(2*s**3-3*s*s+1)*e[r][1]+(s**3-2*s*s+s)*o*a(r)+(3*s*s-2*s**3)*e[r+1][1]+(s**3-s*s)*o*a(r+1)}var i6=-.154,a6=.143,o6=[[-.154,.034],[-.1,.036],[-.03,.034],[.05,.042],[.1,.041],[.143,.034]],s6=[[-.154,.042],[-.1,.046],[-.03,.056],[.03,.068],[.06,.067],[.1,.058],[.143,.044]],c6=[[-.16,.36],[-.03,.118],[-.02,.109],[.01,.091],[.04,.074],[.07,.062],[.1,.056],[.125,.049],[.143,.034]],l6=[[0,-.15],[.02,-.153],[.045,-.152],[.08,-.1445],[.1,-.142],[.115,-.1415]],u6=.11,d6=-.026,f6=.024,p6=[[-.154,.031],[-.05,.026],[.05,.021],[.143,.022]];function m6(e,t,n=0){let r=Math.max(0,Math.min(1,(e-(t-n))/.05)),i=Math.max(0,Math.min(1,(a6+n-e)/.055)),a=Math.max(0,1-(1-r)**2.3)**.5*Math.max(0,1-(1-i)**2.5)**.5;return[(r6(o6,e)+n)*a,(r6(s6,e)+n)*a]}var h6=e=>Math.max(0,1-Math.min(1,e)**3)**.5,g6=64;function _6(){let e=[],t={upper:[],sole:[],lace:[]},n=(t,n,r)=>(e.push(t,n,r),e.length/3-1),r=e=>Array.from({length:g6},(t,r)=>{let i=r/g6*2*Math.PI,{z:a,y:o,w:s}=e((1-Math.cos(i))/2);return n(Math.sin(i)>=0?s[1]:-s[0],o,a)}),i=(e,n,r)=>{for(let i=0;i<n.length;i++){let a=(i+1)%n.length;t[e].push(n[i],r[i],n[a],n[a],r[i],r[a])}},a=e=>.005*Math.max(0,(e-.085)/.058)**2,o=[[0,-.0035],[.004,0],[.45,-4e-4],[.9,4e-4],[1,-.0016]].map(([e,t])=>r(n=>{let r=i6-t,i=r+(a6+t-r)*n;return{z:i,y:a(i)+(e===.004?.004:e*r6(p6,i)),w:m6(i,i6,t)}}));for(let e=1;e<o.length;e++)i(`sole`,o[e-1],o[e]);let s=o[0].map(t=>n(e[t*3],e[t*3+1],e[t*3+2]));for(let e=0;e<g6/2;e++){let n=s[e],r=s[e+1],i=s[(g6-e)%g6],a=s[g6-e-1];t.sole.push(n,r,i,r,a,i)}let c=[[0,.139],[.12,.1385],[.25,.128],[.4,.103],[.6,.06],[.8,.015],[1,d6]],l=Array.from({length:17},(e,t)=>{let n=t/16,i=r6(c,n),o=r6(p6,i6)-.004,s=o+(u6-o)*n,l=r6(l6,s),u=t===0?r6(p6,a6)-.003:Math.max(r6(c6,i)*Math.min(1,.55+n*3.7),.02);return r(e=>{let r=l+(i-l)*e,o=t===0?r6(p6,r)-.004:s+(u-s)*e-(f6*n**2+.006*Math.min(1,n*4)*(1-n))*Math.sin(Math.PI*e)**1.4,c=Math.min(o,r6(c6,r)),[d,f]=m6(r,l,-.002),p=h6(c/r6(c6,r));return{z:r,y:c+a(r)*(1-n),w:[d*p,f*p]}})});for(let e=1;e<=16;e++)i(`upper`,l[e-1],l[e]);let u=l[16],d=[0,1,2].map(t=>u.reduce((n,r)=>n+e[r*3+t],0)/u.length),f=(t,r)=>u.map(i=>{let a=[d[0]-e[i*3],d[2]-e[i*3+2]],o=Math.hypot(a[0],a[1])||1;return n(e[i*3]+a[0]/o*t,e[i*3+1]-r,e[i*3+2]+a[1]/o*t)}),p=f(.003,-.0015),m=f(.0065,.004),h=f(.007,.022);i(`upper`,u,p),i(`upper`,p,m),i(`upper`,m,h);for(let e=0;e<5;e++){let r=-.012+e*.0135,i=.5-e*.012,a=[[-.0034,-.001],[-.0022,.0022],[.0022,.0022],[.0034,-.001]].map(([e,t])=>Array.from({length:11},(a,o)=>{let s=i*(o/5-1),c=r+e,[l,u]=m6(c,i6,-.002),d=(1-s*s)**(1/3),f=Math.abs(o-5)===5?-.0015:t;return n(s*(s<0?l:u)*(1+f*8),d*r6(c6,c)+f,c)}));for(let e=1;e<a.length;e++)for(let n=1;n<11;n++)t.lace.push(a[e-1][n-1],a[e][n-1],a[e-1][n],a[e][n-1],a[e][n],a[e-1][n])}return{pos:e,idx:t}}var v6={upper:1973795,sole:0xe2e2e4,lace:9079440};function y6(e){let t=e.geometry.getAttribute(`position`),n=e.skeleton.bones.map(e=>e.name),r=e.geometry.getAttribute(`skinIndex`),i=e.geometry.getAttribute(`skinWeight`),a=1/0;for(let e=0;e<t.count;e++)a=Math.min(a,t.getY(e));let o=[],s=[],c=[],l={upper:[],sole:[],lace:[]},u=_6();for(let d of[`l`,`r`]){let f=n.indexOf(`foot_${d}`),p=n.indexOf(`ball_${d}`);if(f<0||p<0)return null;let m=1/0,h=-1/0;for(let e=0;e<t.count;e++){let n=0;for(let t=1;t<4;t++)i.getComponent(e,t)>i.getComponent(e,n)&&(n=t);let a=r.getComponent(e,n);(a===f||a===p)&&(m=Math.min(m,t.getZ(e)),h=Math.max(h,t.getZ(e)))}if(!(h>m))return null;let g=t=>e.skeleton.boneInverses[t].clone().invert().elements,_=g(f)[12],v=Math.sign(_)||1,y=(h-m)/n6,b=m+.142*y,x=g(p)[14],S=o.length/3;for(let e=0;e<u.pos.length;e+=3){let t=b+u.pos[e+2]*y;o.push(_+v*u.pos[e]*y,a-x6*y+u.pos[e+1]*y,t);let n=Math.min(1,Math.max(0,(t-x+.022)/.044)),r=n*n*(3-2*n);s.push(f,p,0,0),c.push(1-r,r,0,0)}for(let e of[`upper`,`sole`,`lace`])for(let t=0;t<u.idx[e].length;t+=3){let[n,r,i]=u.idx[e].slice(t,t+3);l[e].push(S+n,S+(v>0?r:i),S+(v>0?i:r))}}let d=new wo;d.setAttribute(`position`,new co(new Float32Array(o),3)),d.setAttribute(`skinIndex`,new co(new Uint16Array(s),4)),d.setAttribute(`skinWeight`,new co(new Float32Array(c),4));let f=[`upper`,`sole`,`lace`];d.setIndex(f.flatMap(e=>l[e]));let p=0;f.forEach((e,t)=>{d.addGroup(p,l[e].length,t),p+=l[e].length}),d.computeVertexNormals(),d.userData.garment=`shoes`;let m=new uc(d,f.map(e=>new vu({color:v6[e],roughness:e===`upper`?.88:.7,metalness:0,name:`shoe_${e}`})));return m.name=`shoes`,m.frustumCulled=!1,m.castShadow=!0,m.receiveShadow=!0,m.bind(e.skeleton,e.bindMatrix),m}function b6(e,t){let n=e.geometry,r=n.getAttribute(`position`),i=n.index.array,a=1/0;for(let e=0;e<r.count;e++)a=Math.min(a,r.getY(e));let[o,s]=n.groups,c=[];for(let e=0;e<o.count;e+=3)[0,1,2].some(n=>r.getY(i[e+n])>a+.042*t)&&c.push(i[e],i[e+1],i[e+2]);let l=Array.from(i.slice(s.start,s.start+s.count));n.setIndex([...c,...l]),n.clearGroups(),n.addGroup(0,c.length,0),n.addGroup(c.length,l.length,1)}var x6=.002,S6=new Cn;function C6(e,t){let n=new Cn().setFromUnitVectors(t,t.clone().applyQuaternion(e).normalize()),r=n.clone().invert().multiply(e).normalize();return r.w<0&&r.set(-r.x,-r.y,-r.z,-r.w),{swing:n,twist:r}}var w6=(e,t)=>S6.clone().slerp(e,t),T6=(e,t)=>2*Math.atan2(e.x*t.x+e.y*t.y+e.z*t.z,e.w),E6=(e,t)=>new Cn().setFromAxisAngle(e,t),eb=e=>e-2*Math.PI*Math.round(e/(2*Math.PI)),tb=1.8,nb=e=>Math.abs(e)<=tb?e:Math.sign(e)*tb*(Math.PI-Math.abs(e))/(Math.PI-tb);function rb(e,t,n,r){let{swing:i,twist:a}=C6(e,t),o=t.clone().applyQuaternion(e).normalize(),s=new Cn().setFromUnitVectors(n,o).multiply(new Cn().setFromUnitVectors(t,n)).multiply(E6(t,r)),c=r+function(e,t,n){return 2*Math.atan2(e.dot(t.clone().cross(n)),1+e.dot(t)+t.dot(n)+n.dot(e))}(t,n,o),l=eb(T6(a,t)-c);return{swing:i,byMiddle:s,twist:c+l,extra:l}}var ib=(e,t,n)=>Math.min(1,Math.max(0,(n-e)/(t-e))),ab=.35;function ob(e){let t=e.skeleton.bones,n=e.skeleton.boneInverses,r=new Map(t.map((e,t)=>[e.name,t]));e.updateWorldMatrix(!0,!0);let i=e=>e.getWorldQuaternion(new Cn),a=e=>e.getWorldPosition(new L),o=new Map(t.map(e=>[e,i(e).invert()])),s=e=>i(e).multiply(o.get(e)),c=[...t],l=[...n],u=[],d=(e,t,i)=>{let a=new dc;a.name=t,a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),e.parent.add(a);let s=o.get(e).clone().invert();return u.push({bone:a,pose:()=>{a.position.copy(e.position);let t=e.parent.getWorldQuaternion(new Cn);a.quaternion.copy(t.invert().multiply(i()).multiply(s)),a.updateMatrixWorld(!0)}}),c.push(a),l.push(n[r.get(e.name)].clone()),c.length-1},f=e.geometry.getAttribute(`position`),p=e.geometry.getAttribute(`skinIndex`),m=e.geometry.getAttribute(`skinWeight`),h=Array.from({length:f.count},(e,t)=>{let n=new Map;for(let e=0;e<4;e++){let r=m.getComponent(t,e);r>0&&n.set(p.getComponent(t,e),(n.get(p.getComponent(t,e))??0)+r)}return n}),g=(e,t,n)=>{n>1e-5&&e.set(t,(e.get(t)??0)+n)},_=e=>{let t=n[e].clone().invert().elements;return new L(t[12],t[13],t[14])},v=(e,n,i,o,c)=>{let l=r.get(e),u=r.get(i),p=r.get(o);if(l===void 0||u===void 0||p===void 0)return;let m=t[l],v=t[u],y=t[p],b=a(y).sub(a(v)).normalize(),x=()=>s(m).invert().multiply(s(v)),S=e===`pelvis`?{dir:[.2,-.6,.77],twist:0}:{dir:[.35,-.45,.82],twist:-.7},C=b.x===0?1:Math.sign(a(v).x)||1,w=new L(S.dir[0]*C,S.dir[1],S.dir[2]).normalize(),ee=(t,n)=>{let r=rb(x(),b,w,S.twist*C);if(e===`pelvis`)return s(m).multiply(w6(r.byMiddle,t)).multiply(E6(b,nb(r.extra)*n));let i=ib(.3,.8,-b.clone().applyQuaternion(x()).normalize().dot(b)),a=(r.twist-r.extra)*(n+(1-n)*i);return s(m).multiply(w6(r.swing,t)).multiply(E6(b,a+nb(r.extra)*n))},T=d(v,`${i}_half`,()=>{if(c===`root`)return ee(.5,ab/2);let{swing:e,twist:t}=C6(x(),b);return s(m).multiply(w6(e,.5)).multiply(w6(t,.5))}),E=_(u),D=_(p).sub(E),O=D.lengthSq(),k=-1,A=-1;if(c===`root`)k=d(v,`${i}_swing`,()=>ee(1,ab)),A=d(v,`${i}_turn`,()=>ee(1,.675));else if(c===`end`){let e=()=>nb(eb(T6(C6(s(v).invert().multiply(s(y)),b).twist,b)));k=d(v,`${i}_turn`,()=>s(v).multiply(E6(b,e()*.45))),A=d(v,`${i}_wrist`,()=>s(v).multiply(E6(b,e()*.9)))}h.forEach((e,r)=>{let i=e.get(u)??0;if(i<=0)return;let a=[...e].filter(([e])=>e<t.length&&e!==u&&n.test(t[e].name)),o=a.reduce((e,[,t])=>e+t,0),s=Math.min(i,o)*.95;if(s>0){for(let[t,n]of a)e.set(t,n-s*n/o);g(e,T,s*2)}let l=i-s;if(e.delete(u),c===null){g(e,u,l);return}let d=new L(f.getX(r),f.getY(r),f.getZ(r)).sub(E).dot(D)/O,[p,m,h]=c===`root`?[k,A,u]:[u,k,A],[_,v,y]=c===`root`?[.1,.5,.88]:[.2,.55,.92],b=ib(_,v,d),x=ib(v,y,d);g(e,p,l*(1-b)),g(e,m,l*b*(1-x)),g(e,h,l*x)})};for(let e of[`l`,`r`])v(`upperarm_${e}`,RegExp(`^upperarm_${e}$`),`lowerarm_${e}`,`hand_${e}`,`end`),v(`clavicle_${e}`,RegExp(`^(clavicle_${e}|spine_0[123]|neck_01)$`),`upperarm_${e}`,`lowerarm_${e}`,`root`),v(`thigh_${e}`,RegExp(`^thigh_${e}$`),`calf_${e}`,`foot_${e}`,null),v(`pelvis`,/^(pelvis|spine_01)$/,`thigh_${e}`,`calf_${e}`,`root`);let y=new Uint16Array(f.count*4),b=new Float32Array(f.count*4);return h.forEach((e,t)=>{let n=[...e].sort((e,t)=>t[1]-e[1]).slice(0,4),r=n.reduce((e,[,t])=>e+t,0)||1;n.forEach(([e,n],i)=>{y[t*4+i]=e,b[t*4+i]=n/r})}),e.geometry.setAttribute(`skinIndex`,new co(y,4)),e.geometry.setAttribute(`skinWeight`,new co(b,4)),e.bind(new hc(c,l),e.bindMatrix),()=>{for(let e of u)e.pose()}}var sb=e=>[e,{...e,bone:e.bone.replace(/_l$/,`_r`),toward:e.toward?.replace(/_l$/,`_r`),offset:[-e.offset[0],e.offset[1],e.offset[2]]}],cb=(e,t,n)=>[{bone:e,offset:t,radius:n},{bone:e,offset:[-t[0],t[1],t[2]],radius:n}],lb={chest:cb(`spine_03`,[.055,.045,.07],.065),upperChest:cb(`spine_03`,[.055,.08,.06],.05),frontDelts:sb({bone:`upperarm_l`,offset:[.005,-.01,.03],radius:.04}),sideDelts:sb({bone:`upperarm_l`,offset:[.03,-.01,0],radius:.04}),rearDelts:sb({bone:`upperarm_l`,offset:[.01,-.01,-.035],radius:.04}),lats:[...cb(`spine_03`,[.095,.01,-.035],.05),...cb(`spine_02`,[.07,.02,-.055],.05)],upperBack:cb(`spine_03`,[.045,.045,-.075],.05),traps:cb(`neck_01`,[.045,-.03,-.03],.05),biceps:sb({bone:`upperarm_l`,toward:`lowerarm_l`,t:.55,offset:[0,0,.025],radius:.045}),triceps:sb({bone:`upperarm_l`,toward:`lowerarm_l`,t:.5,offset:[0,0,-.03],radius:.045}),forearms:sb({bone:`lowerarm_l`,toward:`hand_l`,t:.35,offset:[0,0,0],radius:.045}),quads:sb({bone:`thigh_l`,toward:`calf_l`,t:.45,offset:[0,0,.045],radius:.075}),hamstrings:sb({bone:`thigh_l`,toward:`calf_l`,t:.5,offset:[0,0,-.05],radius:.07}),glutes:cb(`pelvis`,[.065,-.04,-.08],.08),calves:sb({bone:`calf_l`,toward:`foot_l`,t:.3,offset:[0,0,-.04],radius:.055}),abs:[{bone:`spine_01`,offset:[0,.005,.09],radius:.055},{bone:`spine_02`,offset:[0,-.02,.095],radius:.055}],obliques:cb(`spine_01`,[.1,.02,.04],.06),lowerBack:[...cb(`spine_01`,[.03,.005,-.08],.045),...cb(`spine_02`,[.03,-.035,-.08],.04)],hipFlexors:[...cb(`pelvis`,[.06,-.045,.065],.04),...sb({bone:`thigh_l`,toward:`calf_l`,t:.14,offset:[0,0,.05],radius:.04})],adductors:[...sb({bone:`thigh_l`,toward:`calf_l`,t:.36,offset:[-.045,0,0],radius:.045}),...sb({bone:`thigh_l`,toward:`calf_l`,t:.63,offset:[-.04,0,0],radius:.04})]},ub={chest:cb(`spine_03`,[.05,.085,.045],.058)},db=(e,t)=>(t===`female`?ub[e]:void 0)??lb[e]??[],fb=12;function pb(e,t,n=1){let r=e.userData.glow;if(!r){r={uGlowPos:{value:Array.from({length:fb},()=>new L)},uGlowR:{value:Array(fb).fill(0)},uGlowN:{value:0},uGlowK:{value:n}},e.userData.glow=r;let t=r;e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=`varying vec3 vRW;
${e.vertexShader.replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
  vRW = (modelMatrix * vec4(transformed, 1.0)).xyz;`)}`,e.fragmentShader=`varying vec3 vRW;
uniform vec3 uGlowPos[${fb}];
uniform float uGlowR[${fb}];
uniform int uGlowN;
uniform float uGlowK;
${e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
  float glow = 0.0;
  for (int i = 0; i < ${fb}; i++) {
    if (i >= uGlowN) break;
    glow = max(glow, 1.0 - smoothstep(uGlowR[i] * 0.3, uGlowR[i], distance(vRW, uGlowPos[i])));
  }
  glow *= uGlowK;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.02, 0.04), glow * 0.8);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3(0.35, 0.0, 0.02) * glow;`)}`},e.needsUpdate=!0}let i=Math.min(fb,t.length);for(let e=0;e<i;e++)r.uGlowPos.value[e].copy(t[e].pos),r.uGlowR.value[e]=t[e].radius;r.uGlowN.value=i,r.uGlowK.value=n}var mb=new Cn,hb=new Cn,gb=new Cn,_b=new L,vb=new L;function yb(e,t,n){e.getWorldPosition(_b),t.getWorldPosition(vb);let r=vb.sub(_b),i=n.clone().sub(_b);r.lengthSq()<1e-12||i.lengthSq()<1e-12||(mb.setFromUnitVectors(r.normalize(),i.normalize()),e.getWorldQuaternion(hb).premultiply(mb),e.parent?e.parent.getWorldQuaternion(gb):gb.identity(),e.quaternion.copy(gb.invert().multiply(hb)),e.updateMatrixWorld(!0))}function bb(e,t,n,r,i){let a=t.clone().sub(e),o=Math.max(1e-6,Math.min(a.length(),n+r-1e-4));a.normalize();let s=(n*n-r*r+o*o)/(2*o),c=Math.sqrt(Math.max(n*n-s*s,0)),l=i.clone().sub(a.clone().multiplyScalar(i.dot(a)));return l.lengthSq()<1e-10&&(l=new L(1,0,0).sub(a.clone().multiplyScalar(a.x))),l.normalize(),e.clone().add(a.multiplyScalar(s)).add(l.multiplyScalar(c))}var xb=[[20,10,10],[24,34,20],[29,39,23],[33,43,25],[37,46,27]],Sb=[[50,30,20],[65,85,50],[65,85,50],[65,85,50],[65,85,50]];function Cb(e,t){let n=Math.min(1,Math.max(0,e)),r=xb[t],i=Sb[t];return[r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n,r[2]+(i[2]-r[2])*n]}function wb(e,t){let n=new L(...t).normalize(),r=new L(...e);r.sub(n.clone().multiplyScalar(r.dot(n))),r.lengthSq()<1e-10&&r.set(1,0,0).sub(n.clone().multiplyScalar(n.x)),r.normalize();let i=new Cn().setFromUnitVectors(new L(0,1,0),n),a=new L(1,0,0).applyQuaternion(i),o=Math.atan2(n.dot(a.clone().cross(r)),a.dot(r)),s=new Cn().setFromAxisAngle(n,o).multiply(i);return[s.x,s.y,s.z,s.w]}var Tb=new L,Eb=new L,e8=new L,t8=new Cn;function n8(e,t,n,r,i,a){e.getWorldPosition(Tb),t.getWorldPosition(Eb),n.getWorldPosition(e8);let o=bb(Tb,r,Tb.distanceTo(Eb),Eb.distanceTo(e8),i);yb(e,t,o);let s=o.clone().sub(Tb).normalize(),c=s.clone().cross(r.clone().sub(o));if(c.lengthSq()<1e-10&&(c=i.clone().cross(s)),c.lengthSq()<1e-10){yb(t,n,r);return}c.sub(s.clone().multiplyScalar(c.dot(s))).normalize();let l=a.clone().applyQuaternion(e.getWorldQuaternion(hb));if(l.sub(s.clone().multiplyScalar(l.dot(s))),l.lengthSq()>1e-10){l.normalize();let t=Math.atan2(s.dot(l.clone().cross(c)),l.dot(c));t8.setFromAxisAngle(s,t),e.getWorldQuaternion(hb).premultiply(t8),e.parent?e.parent.getWorldQuaternion(gb):gb.identity(),e.quaternion.copy(gb.invert().multiply(hb)),e.updateMatrixWorld(!0)}yb(t,n,r)}var r8={spine:.2049,shoulder:[.0858,.074,-.05],hip:[.063,.013,.002],upperArm:z.upperArm,foreArm:z.foreArm,thigh:z.thigh,shin:z.shin,ankle:.048},i8=[.55,-1,-.35],a8=[.15,0,1],o8=e=>e===0?1:-1;function s8(e,t,n,r){let i=r?.[t]??e.elbows??i8;return p2(n,[i[0]*o8(t),i[1],i[2]])}function c8(e,t,n,r,i,a){let o=(i??e.knees)?.[n],s=o??a8,c=p2(r,[s[0]*o8(n),s[1],s[2]]);if(o||!a||Math.hypot(...a)<1e-6)return c;let l=r2.norm(a),u=r2.scale(r.up,-1);return r2.dot(l,u)<-.999?c:u8(l8(c).applyQuaternion(new Cn().setFromUnitVectors(l8(u),l8(l))))}var l8=e=>new L(e[0],e[1],e[2]),u8=e=>[e.x,e.y,e.z],d8=.02;function f8(e,t,n,r,i,a=0){let o=bb(e,t,n,r,i);if(o.y>=a)return i;let s=t.clone().sub(e);if(s.length()<1e-6)return i;s.normalize();let c=e.clone().add(s.clone().multiplyScalar(o.clone().sub(e).dot(s))),l=o.distanceTo(c);if(l<1e-6)return i;let u=o.clone().sub(c).divideScalar(l),d=s.clone().cross(u),f=Math.hypot(u.y,d.y);if(f<1e-9)return i;let p=Math.atan2(d.y,u.y),m=(a-c.y)/(l*f),h;if(m>=1)h=p;else{let e=Math.acos(Math.max(-1,m)),t=e=>Math.atan2(Math.sin(e),Math.cos(e)),n=t(p-e),r=t(p+e);h=Math.abs(n)<Math.abs(r)?n:r}return u.multiplyScalar(Math.cos(h)).add(d.multiplyScalar(Math.sin(h)))}function p8(e,t,n=z){let r=m2(e,t,n),i=(e,t,n)=>u8(l8(e).add(new L(.05*n,-1,0).normalize().multiplyScalar(t))),a=[0,1].map(e=>{let a=r.hands?.[e]??i(r.shoulders[e],(n.upperArm+n.foreArm)*.97,o8(e)),o=l8(r.shoulders[e]),s=l8(a);return u8(bb(o,s,n.upperArm,n.foreArm,f8(o,s,n.upperArm,n.foreArm,l8(r.elbowBend?.[e]??s8(t,e,r.upper,r.elbowPoles)),d8)))}),o=[0,1].map(a=>{let o=r.feet?.[a]??i(r.hipJoints[a],(n.thigh+n.shin)*.98,0),s=l8(r.hipJoints[a]),c=l8(o);return u8(bb(s,c,n.thigh,n.shin,f8(s,c,n.thigh,n.shin,l8(r.kneeBend?.[a]??c8(e,t,a,r.lower,r.knees,r2.sub(o,r.hipJoints[a]))))))});return{...r,elbows:a,knees:o}}var{sub:m8,add:h8,scale:g8,dot:_8,norm:v8}=r2,y8=.7,b8=.008,x8=.024;function S8(e,t,n,r,i,a,o,s){if(e===`auto`||e===`relaxed`)return null;e===`soles`&&(e=`flexed`);let c=v8(m8(t,n)),l=e=>m8(e,g8(c,_8(e,c))),u=c[1]>(e===`toes`?.8:0)?-1:1,d=r.forward[1]<-.7||e===`toes`&&r.forward[1]<-.3&&r.up[1]<0?g8(r.up,u):r.forward[1]>.7?g8(r.up,-u):r.forward,f=l(e===`flexed`&&o?o:d);if(Math.hypot(...f)<.3&&(f=l(r.up)),f=v8(f),e===`flexed`&&Math.abs(c[1])<.5&&!o&&(f=v8(l([0,1,0]))),s&&!o&&(e===`flexed`||e===`pointed`)&&(f=v8(l(s))),e===`flexed`){let e=10*Math.PI/180;return h8(t,g8(v8(m8(g8(f,Math.cos(e)),g8(c,Math.sin(e)))),i))}if(e===`pointed`){let e=s?f:v8(l([0,-1,0])),n=e[1]<-.3&&c[1]>-.7;if(s&&!n){let n=n=>h8(t,g8(v8(h8(g8(c,Math.cos(n)),g8(e,Math.sin(n)))),i)),r=y8;if(c[1]<-.7)for(;r<Math.PI/2&&n(r)[1]<a+b8;)r+=.01;return n(r)}let r=t[1]-(a+x8);if(t[1]+c[1]*i<=a+x8||Math.hypot(...e)<1e-6)return h8(t,g8(c,i));let o=0,u=s?y8:Math.PI/2,d=n=>h8(t,g8(v8(h8(g8(c,Math.cos(n)),g8(e,Math.sin(n)))),i));for(let e=0;e<40;e++){let e=(o+u)/2;t[1]-d(e)[1]<r?o=e:u=e}return d(o)}let p=r.up[1]>-.4&&Math.hypot(...l(d))<.5&&Math.hypot(d[0],d[2])>.3,m=o?[o[0],0,o[2]]:p?[d[0],0,d[2]]:[f[0],0,f[2]];Math.hypot(...m)<.001&&(m=[r.forward[0],0,r.forward[2]]),m=v8(m);let h=Math.min(i*.98,Math.max(0,t[1]-(a+b8))),g=Math.sqrt(i**2-h**2);return[t[0]+m[0]*g,t[1]-h,t[2]+m[2]*g]}var C8=2*Math.PI,w8=e=>(e%C8+C8)%C8;function T8(e){if(!e.length)return Math.PI;let t=e.map(w8).sort((e,t)=>e-t),n=-1,r=Math.PI;return t.forEach((e,i)=>{let a=(i+1<t.length?t[i+1]:t[0]+C8)-e;a>n&&(n=a,r=e+a/2)}),(r=w8(r))>Math.PI?r-C8:r}var E8=e=>new L(e[0],e[1],e[2]),ex=e=>[e.x,e.y,e.z];function tx(e,t,n,r){let i=m2(e,t),a=n===`knee`,o=a?i.feet?.[r]:i.hands?.[r];if(!o)return null;let s=E8(a?i.hipJoints[r]:i.shoulders[r]),c=E8(o),[l,u]=a?[z.thigh,z.shin]:[z.upperArm,z.foreArm],d=f8(s,c,l,u,E8(a?c8(e,t,r,i.lower,i.knees,ex(c.clone().sub(s))):s8(t,r,i.upper,i.elbowPoles)),a?void 0:d8),f=c.clone().sub(s).normalize(),p=d.clone().addScaledVector(f,-d.dot(f));p.lengthSq()<1e-10&&(p=new L(1,0,0).addScaledVector(f,-f.x));let m=r===0?1:-1;return{d:f,bend:p.normalize(),joint:bb(s,c,l,u,d).sub(s),prefer:E8(p2(a?i.lower:i.upper,a?[.4*m,0,1]:[m,0,-.2]))}}var nx=(e,t,n)=>e.clone().applyQuaternion(new Cn().setFromUnitVectors(t,n)),rx=(e,t,n)=>Math.atan2(e.clone().cross(t).dot(n),e.dot(t)),ix=24,ax=.035,ox=.35;function sx(e,t,n,r,i,a){let o=tx(t,e,i,a),s=tx(n,e,i,a);if(!o||!s)return null;let c=o,l=!1;for(let t=1;t<=ix&&!l;t++){let n=t===ix?s:tx(r(t/ix),e,i,a);if(!n)return null;let o=n.joint.clone().addScaledVector(n.d,-n.joint.dot(n.d)).length(),u=nx(c.bend,c.d,n.d).angleTo(n.bend);l=2*o*Math.sin(u/2)>ax||i===`knee`&&u>ox,c=n}if(!l)return null;let u=tx(r(.5),e,i,a);if(!u)return null;let d=nx(o.bend,o.d,u.d),f=rx(d,nx(s.bend,s.d,u.d),u.d);return Math.abs(f)>1.8&&d.clone().applyAxisAngle(u.d,f/2).dot(u.prefer)<0&&(f-=Math.sign(f)*2*Math.PI),{a:o,b:s,theta:f}}var cx=[`knee`,`elbow`],lx=new WeakMap;function ux(e,t,n,r,i){let a=r(i),o=lx.get(t);o||lx.set(t,o=new WeakMap);let s=o.get(n);if(!s||s.def!==e){let i=i=>[sx(e,t,n,r,i,0),sx(e,t,n,r,i,1)];s={def:e,plans:{knee:i(`knee`),elbow:i(`elbow`)}},o.set(n,s)}for(let t of cx){let n=s.plans[t];if(!n[0]&&!n[1])continue;let r=[0,1].map(r=>{let o=n[r],s=o&&tx(a,e,t,r);return!o||!s?null:ex(i<.5?nx(o.a.bend,o.a.d,s.d).applyAxisAngle(s.d,o.theta*i):nx(o.b.bend,o.b.d,s.d).applyAxisAngle(s.d,-o.theta*(1-i)))}),o=m2(a,e).swapped?[r[1],r[0]]:r;t===`knee`?a.kneeBend=o:a.elbowBend=o}return a}var dx={entry:1.6,inhale:2,exhale:3,rise:.006,sway:.002},fx=.16,px=e=>fx*(e+.2),mx=[0,.02,1.05],hx=1.18,gx={front:[0,.15,1],side:[1,.12,.1],threeQuarter:[.7,.28,.85],low:[.55,.02,.85],rear:[-.6,.25,-.8],high:[.45,1.05,.55]};function _x(e){let[t,n,r]=gx[e.camera];return e.mirrored?[-t,n,r]:[t,n,r]}var vx={up:1,down:2,pause:.4};vx.up+vx.down+2*vx.pause;var yx=e=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,e))),bx=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],xx=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Sx=e=>Math.hypot(e[0],e[1],e[2]);function Cx(e,t,n){let r=Sx(e),i=Sx(t),a=r+(i-r)*n;if(r<1e-6||i<1e-6)return bx(e,t,n);let o=[e[0]/r,e[1]/r,e[2]/r],s=[t[0]/i,t[1]/i,t[2]/i],c=Math.min(1,Math.max(-1,o[0]*s[0]+o[1]*s[1]+o[2]*s[2])),l=Math.acos(c),u=Math.sin(l);if(u<1e-4){let e=bx(o,s,n),t=Sx(e)||1;return[e[0]/t*a,e[1]/t*a,e[2]/t*a]}let d=Math.sin((1-n)*l)/u,f=Math.sin(n*l)/u;return[(o[0]*d+s[0]*f)*a,(o[1]*d+s[1]*f)*a,(o[2]*d+s[2]*f)*a]}var wx=e=>({...vx,...e.tempo}),Tx=e=>e??0;function Ex(e){let t=wx(e);return e.cycle&&e.times?.length?e.times.reduce((e,t)=>e+t,0):e.cycle?t.up+t.down:t.up+t.down+2*t.pause}var e5=e=>[-e[0],e[1],e[2]],t5=(e,t)=>e?[t(e[1]),t(e[0])]:void 0,n5=e=>e===void 0?void 0:-e;function r5(e){let t={...e};for(let n of[`hips`,`chest`,`head`])e[n]&&(t[n]=e5(e[n]));for(let n of[`hands`,`feet`])e[n]&&(t[n]=t5(e[n],e5));e.knees&&(t.knees=t5(e.knees,e=>e)),e.soles&&(t.soles=t5(e.soles,e=>e)),e.solesFrom&&(t.solesFrom=t5(e.solesFrom,e=>e)),e.solesTo&&(t.solesTo=t5(e.solesTo,e=>e)),e.elbows&&(t.elbows=t5(e.elbows,e=>e)),e.toes&&(t.toes=t5(e.toes,e5)),e.wrist&&(t.wrist=t5(e.wrist,e=>e)),e.pitch&&(t.pitch=t5(e.pitch,e=>e)),e.palm&&(t.palm=t5(e.palm,e5)),e.item&&(t.item=e5(e.item));for(let n of[`kneeBend`,`elbowBend`])e[n]&&(t[n]=t5(e[n],e=>e&&e5(e)));for(let n of[`yaw`,`lean`,`turn`,`tilt`,`look`,`twist`,`roll`])e[n]!==void 0&&(t[n]=n5(e[n]));return t}function i5(e){let t={...e,frames:e.frames.map(r5)};return e.entry&&(t.entry=r5(e.entry)),e.held!==void 0&&(t.held=+(e.held===0)),e.free!==void 0&&(t.free=+(e.free===0)),e.pulleyAt&&(t.pulleyAt=e5(e.pulleyAt)),e.wallAt&&(t.wallAt={p:e5(e.wallAt.p),n:e5(e.wallAt.n)}),e.left&&(t.left=[e.left[0],-e.left[1],-e.left[2]]),e.mirrored?delete t.mirrored:t.mirrored=!0,t}var a5=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i),o5=(e,t,n,r,i)=>[a5(e[0],t[0],n[0],r[0],i),a5(e[1],t[1],n[1],r[1],i),a5(e[2],t[2],n[2],r[2],i)];function s5(e,t,n){let r=Math.hypot(e[0]-t[0],e[2]-t[2]);return Math.max(e[1],t[1])>=.12||r<=.06?0:Math.min(.1,.35*r)*Math.sin(Math.PI*n)}var c5=[`hands`,`feet`,`knees`,`soles`,`solesFrom`,`solesTo`,`elbows`,`toes`,`wrist`,`palm`,`pitch`];function l5(e,t,n,r){!t||!n||t[0]===n[0]&&t[1]===n[1]||r<=0||r>=1||(e.solesFrom=t,e.solesTo=n,e.soleMix=r*r*(3-2*r))}function u5(e){let t={...e};for(let n of c5){let r=e[n];r&&(t[n]=[r[1],r[0]])}return t}function d5(e,t,n){let r=e.length,i=(t%1+1)%1*r,a=Math.floor(i)%r;return ux(n,e[a],e[(a+1)%r],t=>f5(e,a,t,n),i-Math.floor(i))}function f5(e,t,n,r){let i=e.length,a=n=>e[(t+n+i)%i],o=r&&[a(-1),a(0),a(1),a(2)].map(e=>m2(e,r)),[s,c,l,u]=[a(-1),a(0),a(1),a(2)].map((e,t)=>o?.[t].swapped?u5(e):e),d={...c};for(let e of[`hips`,`chest`,`head`])c[e]&&l[e]&&(d[e]=o5(s[e]??c[e],c[e],l[e],u[e]??l[e],n));for(let e of[`grip`,`yaw`,`bend`,`lean`,`turn`,`nod`,`tilt`,`look`,`twist`,`roll`,`shrug`,`retract`,`release`])(c[e]!==void 0||l[e]!==void 0)&&(d[e]=a5(s[e]??c[e]??0,c[e]??0,l[e]??0,u[e]??l[e]??0,n));if(n>=.5&&l.soles&&(d.soles=l.soles),l5(d,c.soles,l.soles,n),(Tx(c.release)>0||Tx(l.release)>0)&&(d.release=Math.min(1,Math.max(0,d.release??0))),(c.wrist||l.wrist)&&(d.wrist=[0,1].map(e=>(c.wrist?.[e]??0)+((l.wrist?.[e]??0)-(c.wrist?.[e]??0))*n)),(c.pitch||l.pitch)&&(d.pitch=[0,1].map(e=>a5(s.pitch?.[e]??0,c.pitch?.[e]??0,l.pitch?.[e]??0,u.pitch?.[e]??0,n))),(c.palm||l.palm)&&(d.palm=[0,1].map(e=>bx(c.palm?.[e]??[0,0,0],l.palm?.[e]??[0,0,0],n))),c.item||l.item){let e=c.item??l.item,t=l.item??c.item;d.item=[0,1,2].map(r=>e[r]+(t[r]-e[r])*n)}let f=r&&m2(d,r);for(let e of[`hands`,`feet`])c[e]&&l[e]&&(d[e]=[0,1].map(t=>{let i=(s[e]??c[e])[t],a=c[e][t],d=l[e][t],p=(u[e]??l[e])[t],m=o5(i,a,d,p,n);if(!o||!f)return m;let h=Sx(xx(a,d))<.01,g=r.steps&&!h?s5(a,d,n):0,_=Math.abs(a[1]-d[1])<.005&&Math.max(a[1],d[1])<.1;if(h)return a;if(g||_)return[m[0],Math.max(Math.min(a[1],d[1]),m[1])+g,m[2]];let v=n=>(e===`hands`?n.restShoulders:n.hipJoints)[t],y=[i,a,d,p].map((e,t)=>xx(e,v(o[t]))),b=y.map(e=>Sx(e)),x=y.map((e,t)=>b[t]>1e-6?[e[0]/b[t],e[1]/b[t],e[2]/b[t]]:e),S=x[1][0]*x[2][0]+x[1][1]*x[2][1]+x[1][2]*x[2][2]<0?Cx(x[1],x[2],n):o5(...x,n),C=a5(b[0],b[1],b[2],b[3],n),w=Sx(S)||1,ee=v(f),T=Math.min(a[1],d[1],e===`hands`?.025:.04);return[ee[0]+S[0]/w*C,Math.max(T,ee[1]+S[1]/w*C),ee[2]+S[2]/w*C]}));return f?.swapped?u5(d):d}function p5(e,t,n,r,i,a,o){let s=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],c=(e,t)=>[s(e,t.left),s(e,t.up),s(e,t.forward)],l=c(e,n),u=c(t,r),d=Sx(l)*Sx(u);if(l[1]>=0||u[1]<=0)return Cx(e,t,o);let f=s(l,u)<-.85*d,p=Cx(l,u,.5);if(!f&&p[2]>-.25*Sx(p))return Cx(e,t,o);let m=(Sx(l)+Sx(u))/2,h=[a*.5*m,0,.85*m];return p2(i,Cx(Cx(l,h,o),Cx(h,u,o),o))}function m5(e,t,n,r,i=!1){let a={};for(let r of[`hips`,`chest`,`head`]){let i=e[r]??t[r],o=t[r]??e[r];i&&o&&(a[r]=bx(i,o,n))}for(let r of[`yaw`,`bend`,`lean`,`turn`,`nod`,`tilt`,`look`,`twist`,`roll`,`shrug`,`retract`])(e[r]!==void 0||t[r]!==void 0)&&(a[r]=(e[r]??0)+((t[r]??0)-(e[r]??0))*n);let o=n<.5?e:t,s=(e,t,n)=>i?e:e??t??n,c=o.knees;c&&(a.knees=c),(o.soles??e.soles??t.soles)&&(a.soles=o.soles??e.soles??t.soles),l5(a,e.soles,t.soles,n);let l=s(o.elbows,e.elbows,t.elbows);if(l&&(a.elbows=l),o.kneeBend&&(a.kneeBend=o.kneeBend),o.elbowBend&&(a.elbowBend=o.elbowBend),e.toes??t.toes){let r=e.toes??t.toes,i=t.toes??e.toes,o=(e,t)=>{let r=bx(e,t,n);if(Math.min(e[1],t[1])>.7){let e=Math.hypot(...r);return[r[0]/e,r[1]/e,r[2]/e]}let i=Math.hypot(r[0],r[2])||1;return i<.001?n<.5?e:t:[r[0]/i,0,r[2]/i]};a.toes=[o(r[0],i[0]),o(r[1],i[1])]}(e.release!==void 0||t.release!==void 0)&&(a.release=(e.release??0)+((t.release??0)-(e.release??0))*n),(e.wrist||t.wrist)&&(a.wrist=[0,1].map(r=>(e.wrist?.[r]??0)+((t.wrist?.[r]??0)-(e.wrist?.[r]??0))*n)),(e.pitch||t.pitch)&&(a.pitch=[0,1].map(r=>(e.pitch?.[r]??0)+((t.pitch?.[r]??0)-(e.pitch?.[r]??0))*n)),(e.palm||t.palm)&&(a.palm=[0,1].map(r=>bx(e.palm?.[r]??[0,0,0],t.palm?.[r]??[0,0,0],n))),(e.item||t.item)&&(a.item=bx(e.item??t.item,t.item??e.item,n)),(e.grip!==void 0||t.grip!==void 0)&&(a.grip=(e.grip??t.grip)+((t.grip??e.grip)-(e.grip??t.grip))*n);let u=r&&m2(e,r),d=r&&m2(t,r),f=r&&m2(a,r);for(let i of[`hands`,`feet`]){let o=e[i]??t[i],s=t[i]??e[i];o&&s&&(a[i]=[0,1].map(e=>{let t=Sx(xx(o[e],s[e]))<.01,a=Math.abs(o[e][1]-s[e][1])<.005&&Math.max(o[e][1],s[e][1])<.1,c=r?.steps&&!t?s5(o[e],s[e],n):0;if(c){let t=bx(o[e],s[e],n);return[t[0],t[1]+c,t[2]]}if(!u||!d||!f||t||a)return bx(o[e],s[e],n);let l=t=>(i===`hands`?t.restShoulders:t.hipJoints)[t.swapped?1-e:e],p=xx(o[e],l(u)),m=xx(s[e],l(d)),h=i===`hands`?p5(p,m,u.upper,d.upper,f.upper,(f.swapped?1-e:e)===0?1:-1,n):Cx(p,m,n),g=l(f),_=Math.min(o[e][1],s[e][1],i===`hands`?.025:.04);return[g[0]+h[0],Math.max(_,g[1]+h[1]),g[2]+h[2]]}))}return a}var h5=new WeakMap;function g5(e,t,n,r=!1){let i=h5.get(e);i||h5.set(e,i=new WeakMap);let a=i.get(t);return a||i.set(t,a=[m5(e,t,0,n,r),m5(e,t,1,n,r)]),a}function _5(e,t){let n=e.frames;if(n.length===1)return m5(n[0],n[0],0);let r=t*(n.length-1),i=Math.min(n.length-2,Math.floor(r)),a=n[i],o=n[i+1],[s,c]=g5(a,o,e);return ux(e,s,c,t=>m5(a,o,t,e),r-i)}var v5=(e,t,n,r)=>m5(e,t,n,r);function y5(e,t){if(e.hold)return x5(e,t);let n=Ex(e);if(e.alternate){let r=Math.floor(t/n),i=C5(e,t-r*n,n);return r%2?r5(i):i}let r=C5(e,t,n);return e.palms===`ends`?b5(r,e):r}function b5(e,t){let n=t.frames[0].hands;if(!e.hands||!n)return e;let[r,i]=e.hands,a=xx(r,i),o=Sx(a)||1,s=(Sx(xx(n[0],n[1]))/o-1)/2,c=[a[0]/o,a[1]/o,a[2]/o];return{...e,hands:[0,1].map(t=>e.hands[t].map((e,n)=>e+(t?-1:1)*a[n]*s)),palm:[c.map(e=>-e),c]}}function x5(e,t){let n=e.frames[0],r=e.frames[1]??n,i=Math.max(0,t);if(e.entry&&i<dx.entry){let[t,r]=g5(e.entry,n,e,!0);return ux(e,t,r,t=>m5(e.entry,n,t,e,!0),yx(i/dx.entry))}let a=e.entry?i-dx.entry:i,o=a%(dx.inhale+dx.exhale),s=o<dx.exhale?yx(o/dx.exhale):1-yx((o-dx.exhale)/dx.inhale),c=m5(n,r,s,e),l=dx.rise*(.5-s),u=dx.sway*Math.sin(2*Math.PI*a/7);return c.chest&&=[c.chest[0]+u,c.chest[1]+l,c.chest[2]],c.hips&&=[c.hips[0]+u*.5,c.hips[1],c.hips[2]],c}var S5=e=>e.hold?1/30:0;function C5(e,t,n){let r=wx(e),i=(t%n+n)%n,a;if(e.cycle&&e.times?.length===e.frames.length){let t=0,n=0;for(;t<e.times.length-1&&i>=n+e.times[t];)n+=e.times[t++];let r=e.times[t]>0?Math.min(1,(i-n)/e.times[t]):1;return d5(e.frames,(t+r)/e.frames.length,e)}return e.cycle?d5(e.frames,i/n,e):(a=i<r.up?yx(i/r.up):i<r.up+r.pause?1:i<r.up+r.pause+r.down?1-yx((i-r.up-r.pause)/r.down):0,_5(e,a))}var w5=.058,T5=.25,E5=.26,e7={r:.028,half:.07,shift:.008},t7=.035,n7=new vu({color:0x9a9aa2,metalness:.9,roughness:.3}),r7=new vu({color:1315862,roughness:.55}),i7=new vu({color:1776414,roughness:.7}),a7=new vu({color:3421242,metalness:.3,roughness:.65}),o7=new vu({color:2500139,metalness:0,roughness:.9}),s7=new vu({color:4864556,roughness:.65}),c7=new vu({color:0xb3121c,roughness:.6}),l7=new vu({color:4868688,emissive:1579035,metalness:0,roughness:.95}),u7=new vu({color:0xa8a8ae,roughness:1}),d7=new vu({color:6052962,metalness:0,roughness:.85}),f7=new vu({color:0xe6e6e8,roughness:.7}),p7=new vu({color:2763310,roughness:.8}),m7=new vu({color:2302758,roughness:.9}),h7=new vu({color:1842208,metalness:0,roughness:1}),Y=(e,t,n,r=i7)=>new Ts(new nu(e,t,n),r),X=(e,t,n=n7)=>new Ts(new ru(e,e,t,16),n),Z=(e,t,n,r)=>(e.position.set(t,n,r),e),Q=(e,t,n)=>(e.name=t,n&&(e.userData.align=n),e),g7=(e,...t)=>{let n=Q(new bi,e);return t.forEach(e=>n.add(e)),n};function _7(e,t,n,r=a7){let i=Z(Y(n,n,Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]),r),(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2);return i.lookAt(new L(...t)),i}function v7(e,t){let n=X(.009,.08);n.rotation.z=Math.PI/2;let r=g7(e,n);for(let e of[-1,1]){let t=X(.036,.03,r7);t.rotation.z=Math.PI/2,t.position.x=e*.055,r.add(t)}return r.userData.align=t,r}function y7(e){let t=X(.009,.07,r7);return t.rotation.z=Math.PI/2,Q(g7(e,t,new Ts(new ou(.035,.005,6,18,Math.PI),a7)),e,`hand`)}function b7(e,t=1.2,n=!0){let r=X(.008,t);r.rotation.z=Math.PI/2;let i=g7(e,r);if(n)for(let e of[-1,1]){let n=X(.12,.03,r7);n.rotation.z=Math.PI/2,n.position.x=e*(t/2-.08),i.add(n)}return i.userData.align=`line`,i}function x7(){let e=Q(new bi,`bar`,`line`);for(let t of[-1,1]){let n=X(.009,.1);n.rotation.x=Math.PI/2,e.add(Z(n,t*.19,0,0));let r=X(.009,.34);r.rotation.x=Math.PI/2,e.add(Z(r,t*.26,0,0));let i=X(.008,.15);i.rotation.z=Math.PI/2,e.add(Z(i,t*.335,0,0));let a=X(.12,.03,r7);a.rotation.z=Math.PI/2,e.add(Z(a,t*.39,0,0));let o=X(.009,.52);o.rotation.z=Math.PI/2,e.add(Z(o,0,0,t*.17))}return e}function S7(){let e=Q(new bi,`bar`,`line`),t=[[-.3,0,0],[-.105,0,0],[-.085,0,.012],[-.05,0,-.012],[-.03,0,0],[.03,0,0],[.05,0,-.012],[.085,0,.012],[.105,0,0],[.3,0,0]];for(let n=0;n<t.length-1;n++){let r=X(.008,1);h9(r,t[n],t[n+1]),e.add(r)}for(let t of[-1,1]){let n=X(.075,.025,r7);n.rotation.z=Math.PI/2,n.position.x=t*.24,e.add(n);let r=X(.014,.02);r.rotation.z=Math.PI/2,r.position.x=t*.215,e.add(r)}return e}function C7(e){let t=Q(new bi,`bar`,`line`),n=X(.01,2*e+.06);n.rotation.z=Math.PI/2,n.position.y=.05,t.add(n);for(let n of[-1,1]){let r=X(.012,.11,r7);r.rotation.x=Math.PI/2,t.add(Z(r,n*e,0,0));for(let r of[-.055,.055])t.add(_7([n*e,0,r],[n*(e+.01),.05,r*.6],.012,n7))}return t.add(Z(X(.008,.04),0,.07,0)),t}function w7(){let e=Q(new bi,`towel`,`line`);return e.userData.axis=`y`,e.userData.stretch=!0,e.add(new Ts(new nu(.014,1.16,.05),u7)),e}var T7=.125;function E7(e,t){let n=e.hands??[[.05,.7,.3],[-.05,.7,.3]],r=t9(n[0],n[1]),i=xS([r[0]-t[0],0,r[2]-t[2]]),a=Math.max(.06,...(e.feet??[]).map(e=>(e[0]-r[0])*i[0]+(e[2]-r[2])*i[2]+T7)),o=r[1]-.08,s=g7(`door`,Q(Z(Y(cS,lS,.035,l7),-(cS/2-.07),lS/2,-.0175),`door_leaf`),Z(Y(.02,.02,.045,n7),0,o,.02),Z(Y(.1,.018,.018,n7),-.03,o,.042));s.position.set(r[0]+i[0]*a,0,r[2]+i[2]*a),s.rotation.y=Math.atan2(i[0],i[2])+Math.PI;let c=[r[0]+i[0]*(a-.045),o,r[2]+i[2]*(a-.045)],l=[0,1].map(e=>{let t=Q(new Ts(new nu(.032,1,.012),u7),`towel`,`cable`);return t.userData.anchor=bS(c,[Math.sign(n[e][0]-r[0])*.014,0,0]),t.userData.hand=e,t});return[s,Z(Y(.06,.034,.03,u7),...c),...l]}function e9(e){let t=e.feet??[[.1,.078,0],[-.1,.078,0]],n=t9(t[0],t[1])[2],r=t9(t[0],t[1])[0],i=Math.abs(t[0][0]-t[1][0])+.16,a=Math.max(.015,Math.min(...t.map(e=>e[1]))-.048),o=n-.07,s=n+.14,c=Math.atan2(a,s-o),l=Z(Y(i,.01,Math.hypot(a,s-o)+.01,o7),r,a/2-.004,(o+s)/2);return l.rotation.x=c,g7(`wedge`,l,Z(Y(i,a,.02,o7),r,a/2,o+.008))}var t9=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2];function n9(e,t){let n=e.hips??[0,.5,0],r=e=>e<n[2]?-1:1,i=e=>Math.hypot(e[0]-n[0],e[1]-n[1],e[2]-n[2])>.22||e[2]<n[2]-.05;if(e.hands&&(e.grip??0)<.5&&e.hands.every(e=>e[1]>.2&&e[1]<.42&&i(e))){let t=t9(e.hands[0],e.hands[1]);return{x:0,z:t[2],away:r(t[2])}}let a=e.feet?.find(e=>e[1]>.22&&e[1]<.44);return a&&t===`prone`&&e.feet.every(e=>e[1]>.22&&e[1]<.44)?{x:0,z:a[2]-.075,away:r(a[2])}:a?{x:a[0]*.6,z:a[2],away:r(a[2])}:t===`lying`&&e.chest&&e.chest[1]>.27&&e.chest[1]<.45?{x:0,z:e.chest[2],away:r(e.chest[2])}:{x:0,z:.32,away:0}}var r9=.095;function i9(e){let t=[];for(let n of e){n.hands?.forEach(e=>t.push({p:e,kind:`hand`})),n.feet?.forEach(e=>t.push({p:e,kind:`foot`}));for(let e of[n.hips,n.chest,n.head])e&&t.push({p:e,kind:`body`})}return t}var a9=.47,o9=-.0035;function s9(e,t){let n=i9(e).filter(({p:e,kind:t})=>e[1]<(t===`body`?.2:.12)).map(({p:e})=>e);if(!n.length)return Q(Z(Y(.36,.008,1,h7),t[0],o9,t[2]),`mat`);let r=.05,i=Math.min(...n.map(e=>e[0]))-r,a=Math.max(...n.map(e=>e[0]))+r,o=Math.min(...n.map(e=>e[2]))-r,s=Math.max(...n.map(e=>e[2]))+r,c=a-i>s-o,l=(e,t,n)=>t-e>=n?[e,t]:[(e+t)/2-n/2,(e+t)/2+n/2];return[i,a]=l(i,a,c?1:.36),[o,s]=l(o,s,c?.36:1),Q(Z(Y(a-i,.008,s-o,h7),(i+a)/2,o9,(o+s)/2),`mat`)}function c9(e,t){let n=i9(e).filter(({p:e,kind:t})=>t!==`body`&&e[1]>.15),r=e=>Math.hypot(e.p[0]-t[0],e.p[2]-t[2]),i=Math.max(0,...n.map(r)),a=n.filter(e=>r(e)>=.8*i),o=a.length?a.reduce((e,t)=>[e[0]+t.p[0]/a.length,e[1]+t.p[1]/a.length,e[2]+t.p[2]/a.length],[0,0,0]):null,s=o&&Math.abs(o[0]-t[0])>Math.abs(o[2]-t[2])?0:2,c=o?Math.sign(o[s]-t[s])||(s?-1:1):-1,l=n.reduce((e,t)=>!e||c*t.p[s]>c*e.p[s]?t:e,null),u=l?s?[o[0],l.p[1],l.p[2]]:[l.p[0],l.p[1],o[2]]:[t[0],.6,t[2]-.4],d=s?0:u[0]-t[0],f=s?u[2]-t[2]:0,p=.04,m=1.3,h=1.2;if(Math.abs(d)>Math.abs(f)){let e=Math.sign(d)||1;return Q(Z(Y(p,m,h,l7),u[0]+e*.035,m/2,u[2]),`wall`)}let g=Math.sign(f)||-1;return Q(Z(Y(h,m,p,l7),u[0],m/2,u[2]+g*.035),`wall`)}function l9({p:e,n:t}){let n=.04,r=1.3,i=1.2,a=Math.abs(t[0])>Math.abs(t[2]);return Q(Z(a?Y(n,r,i,l7):Y(i,r,n,l7),e[0]+(a?Math.sign(t[0])*n/2:0),r/2,e[2]+(a?0:Math.sign(t[2])*n/2)),`wall`)}function u9(e,t){let n=e.hands??[[.3,.8,0],[-.3,.8,0]],r=n[0][1]>=n[1][1]?n[0]:n[1],i=Math.sign(r[0]-t[0])||1,a=r[0]+i*.03,o=a-i*.47,s=1.14,c=.08,l=.04;return g7(`doorway`,Q(Z(Y(l,s,c,d7),a+l/2*i,s/2,r[2]),`jamb_a`),Q(Z(Y(l,s,c,d7),o-l/2*i,s/2,r[2]),`jamb_b`),Z(Y(.5499999999999999,l,c,d7),(a+o)/2+l/2*i*0,1.16,r[2]))}function d9(e,t){let n=e.map(e=>e.hips??t),r=e=>Math.max(...n.map(t=>t[e]))-Math.min(...n.map(t=>t[e])),i=r(0)>r(2)?0:2,a=r(i)>.1?Math.min(...n.map(e=>e[i]))-.225:t[i]-.5,o=r(i)>.1?Math.max(...n.map(e=>e[i]))+.225:t[i]+.5,s=(e,n)=>{let r=new Ts(new ru(.006,.04,.11,20),f7);r.position.y=.055;let a=new Ts(new ru(.024,.028,.018,20),p7);a.position.y=.05;let o=new Ts(new nu(.09,.006,.09),f7);o.position.y=.003;let s=g7(e,r,a,o);return s.position.set(i===0?n:t[0]-.36,0,i===2?n:t[2]-.36),s},c=e=>Z(i===2?Y(.66,.002,.014,f7):Y(.014,.002,.66,f7),i===0?e:t[0],.002,i===2?e:t[2]);return g7(`cones`,c(a),c(o),s(`cone_a`,a),s(`cone_b`,o))}function f9(e,t){let n=Math.max(...e.flatMap(e=>e.hands??[]).map(e=>e[2]),t[2]+.2)+.22,r=g7(`skierg`,Z(Y(.16,1.25,.1,a7),t[0],.625,n),Z(Y(.42,.03,.5,a7),t[0],.015,n-.1),Z(Y(.2,.05,.08,r7),t[0],1.2,n-.06)),i=e=>Q(g7(e,X(.011,.09,r7)),e,`hand`),a=[0,1].map(e=>{let r=Q(X(.004,1,r7),`cable_line`,`cable`);return r.userData.anchor=[t[0]+(e===0?.05:-.05),1.18,n-.08],r.userData.hand=e,r});return[r,i(`held_l`),i(`held_r`),...a]}function p9(e,t){let n=e.hands??[[.12,.55,.5],[-.12,.55,.5]],r=(n[0][2]+n[1][2])/2,i=e=>e[1]+.15,a=(e,t)=>Q(Z(X(.016,i(t),n7),t[0],i(t)/2,t[2]+.038),e);return g7(`sled`,Z(Y(Math.abs(n[0][0]-n[1][0])+.16,.05,.45,a7),(n[0][0]+n[1][0])/2,.025,r+.16),Z(X(.12,.08,r7),(n[0][0]+n[1][0])/2,.09,r+.22),a(`post_l`,n[0]),a(`post_r`,n[1]),_7([n[0][0],.05,r+.05],[n[1][0],.05,r+.05],.03))}function m9(e,t,n,r){let i=Q(new bi,e);for(let a=0;a<40;a++){let o=a/40,s=(a+1)/40,c=[t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o,t[2]+(n[2]-t[2])*o],l=[t[0]+(n[0]-t[0])*s,t[1]+(n[1]-t[1])*s,t[2]+(n[2]-t[2])*s],u=new Ts(new ru(r,r,1,8),m7);u.name=`${e}_${a}`,h9(u,c,l),i.add(u)}return i}function h9(e,t,n){let r=new L(n[0]-t[0],n[1]-t[1],n[2]-t[2]),i=r.length()||1e-6;e.position.set((t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2),e.quaternion.setFromUnitVectors(new L(0,1,0),r.divideScalar(i)),e.scale.set(1,i,1)}var g9=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],_9=.012;function v9(e,t,n,r){let i=.05+.08*Math.min(1,Math.max(0,e[1]-.25)/.35),a=[];for(let o=0;o<r;o++){let s=o/(r-1),c=g9(e,t,s);c[1]=t[1]+(e[1]-t[1])*(1-s)**3;let l=(1-s)*Math.min(1,s/.08);c[1]+=i*l*Math.sin(2*Math.PI*(2.5*s-n)),o>0&&o<r-1&&(c[1]=Math.max(_9,c[1])),a.push(c)}return a}function y9(e,t,n){let[r,i]=e,a=new L(i[0]-r[0],i[1]-r[1],i[2]-r[2]).normalize(),o=new L(0,1,0).addScaledVector(a,-a.y).normalize(),s=o.clone().cross(a).normalize(),c=(r[1]+i[1])/2,l=2*Math.PI*t,u=o.clone().multiplyScalar(Math.cos(l)).addScaledVector(s,Math.sin(l)),d=Math.max(.3,1.08-c),f=Math.max(.1,c-_9),p=d*(1+Math.cos(l))/2+f*(1-Math.cos(l))/2,m=[];for(let e=0;e<n;e++){let t=e/(n-1),a=g9(r,i,t),o=p*Math.sin(Math.PI*t)**.7;m.push([a[0]+u.x*o,Math.max(0,a[1]+u.y*o),a[2]+u.z*o])}return m}function b9(e,t){let n=e.hands??[[.15,.45,.3],[-.15,.45,.3]],r=[t[0],.06,t[2]+1.5],i=g7(`battleRopes`,Q(Z(Y(.12,.12,.12,a7),r[0],.06,r[2]+.06),`anchor`));return i.userData.anchor=r,[i,m9(`rope_l`,n[0],r,.012),m9(`rope_r`,n[1],r,.012)]}function x9(e){let t=e.hands??[[.2,.45,.08],[-.2,.45,.08]],n=e=>Q(g7(e,X(.01,.07,r7)),e,`hand`);return[g7(`jumpRope`,m9(`jump_rope`,t[0],t[1],.004)),n(`held_l`),n(`held_r`)]}function S9(e,t){let n=e.flatMap(e=>e.feet??[]),r=n.length?n.map(e=>e[2]):[t[2]],i=Math.min(...r)-.35,a=Math.max(...r)+.3,o=(i+a)/2,s=-Math.atan(fx),c=(a-i)/Math.cos(s),l=px(a),u=(e,t,n)=>(Z(e,t,px(o)+n,o),e.rotation.x=s,e),d=g7(`treadmill`,Q(u(Y(.32,.006,c,r7),t[0],.003),`belt`),u(Y(.44,.05,c+.06,a7),t[0],-.026));for(let e of[-1,1])d.add(u(Y(.05,.03,c,a7),t[0]+e*.19,.015)),d.add(_7([t[0]+e*.19,-.04,a-.06],[t[0]+e*.19,l,a-.06],.04)),d.add(_7([t[0]+e*.2,l,a],[t[0]+e*.2,l+.6,a+.04],.035)),d.add(_7([t[0]+e*.2,l+.5,a+.02],[t[0]+e*.2,l+.5,a-.25],.025));return d.add(Z(Y(.42,.1,.06,a7),t[0],l+.64,a+.05)),d}function C9(e,t){let n=e.flatMap(e=>e.feet??[]);if(!n.length)return[t[0],.16,t[2]+.28];let r=n.map(e=>e[1]),i=n.map(e=>e[2]);return[t[0],(Math.min(...r)+Math.max(...r))/2,(Math.min(...i)+Math.max(...i))/2]}function w9(e,t,n){let r=C9(e,n),i=t.hands??[[.12,n[1]+.12,n[2]+.3],[-.12,n[1]+.12,n[2]+.3]],a=[n[0],(i[0][1]+i[1][1])/2,(i[0][2]+i[1][2])/2],o=n[1]-.04,s=g7(`bike`,Z(Y(.42,.03,.12,a7),n[0],.015,n[2]-.12),Z(Y(.42,.03,.12,a7),n[0],.015,a[2]+.12),_7([n[0],.03,n[2]-.12],[n[0],o-.03,n[2]-.02],.045),_7([n[0],.03,a[2]+.12],[n[0],a[1]-.02,a[2]+.02],.045),_7([n[0],r[1],r[2]],[n[0],.03,a[2]+.12],.04),_7([n[0],r[1],r[2]],[n[0],o-.1,n[2]-.04],.04),Q(Z(Y(.12,.03,.2,i7),n[0],o-.015,n[2]-.01),`saddle`)),c=X(.12,.04,a7);c.rotation.z=Math.PI/2,s.add(Z(c,n[0],Math.max(.14,r[1]),a[2]+.06));let l=e.flatMap(e=>e.hands?[e.hands[0][2]]:[]),u=l.length>1&&Math.max(...l)-Math.min(...l)>.05;if(u)for(let[e,t]of[[`l`,0],[`r`,1]]){let n=Q(new bi,`lever_${e}`);n.position.set(i[t][0],Math.max(.14,r[1])+.02,a[2]+.06);let o=Math.hypot(a[1]-n.position.y,.06)+.05;n.add(Z(X(.011,o,a7),0,o/2,0),Z(X(.015,.11,r7),0,o-.05,0)),s.add(n)}let d=X(.012,Math.max(.3,Math.abs(i[0][0]-i[1][0])+.08),r7);d.rotation.z=Math.PI/2,u||s.add(Z(d,a[0],a[1]-.012,a[2]));for(let[e,t]of[[`l`,1],[`r`,-1]]){let i=Q(new bi,`crank_${e}`);i.position.set(n[0]+t*.07,r[1],r[2]);let a=Z(Y(.018,r9,.02,n7),0,-.0475,0);i.add(a);let o=Q(Z(Y(.08,.015,.05,r7),t*.04,-.095,0),`pedal_${e}`);i.add(o),s.add(i)}return s}function T9(e,t){let n=e.feet??[[.08,.15,t[2]+.4],[-.08,.15,t[2]+.4]],r=(n[0][2]+n[1][2])/2,i=t[1]-.04,a=Math.max(.03,i-.08),o=[t[0],Math.max(a+.06,.16),r+.22],s=g7(`rower`,Z(Y(.08,.03,r-t[2]+1,a7),t[0],a,(t[2]-.6+r+.3)/2),_7([t[0],0,t[2]-.55],[t[0],a,t[2]-.55],.04),Z(Y(.46,.03,.08,a7),t[0],.015,t[2]-.55),Z(Y(.46,.03,.08,a7),t[0],.015,r+.3),_7([t[0],0,r+.26],[o[0],o[1],o[2]],.05),Z(X(.11,.08,a7),o[0],o[1],o[2]+.02));s.children[s.children.length-1].rotation.z=Math.PI/2;for(let e of n)s.add(Z(Y(.09,.14,.02,i7),e[0],Math.max(.07,e[1]),e[2]+.045));let c=Q(Z(Y(.18,.04,.2,i7),t[0],i-.02,t[2]),`seat`);c.userData.follow=`hips`;let l=e.hands??[[.1,.3,.35],[-.1,.3,.35]],u=t9(l[0],l[1]),d=Q(X(.012,.24,r7),`handle`);d.rotation.z=Math.PI/2,d.position.set(...u);let f=Q(new Ts(new ru(.004,.004,1,6),n7),`chain`);return h9(f,o,u),d.userData.follow=`hands`,f.userData.housing=o,[s,c,d,f]}var E9=1.22,eS=.06;function tS(e,t,n,r,i,a=[t]){let o=t.hands,s=n.last?.hands?n.last:t;if(!o||!s.hands)return[];let c=e===`cable`&&n.held===void 0?[{hand:0,p0:o[0],p1:s.hands[0]},{hand:1,p0:o[1],p1:s.hands[1]}]:e===`cable`?[{hand:`held`,p0:o[n.held],p1:s.hands[n.held]}]:[{hand:`mid`,p0:t9(o[0],o[1]),p1:t9(s.hands[0],s.hands[1])}],l=_x({camera:n.camera??`threeQuarter`,mirrored:n.mirrored}),u=(()=>{let e=Math.hypot(l[0],l[2])||1;return[l[0]/e,l[2]/e]})(),d=t9(o[0],o[1]),f=(()=>{let e=Math.hypot(i[0],i[2]);if(e>.3)return[i[0]/e,i[2]/e];let t=[d[0]-r[0],d[2]-r[2]],n=Math.hypot(t[0],t[1]);return n>.05?[t[0]/n,t[1]/n]:[0,1]})(),p=[],m=[];for(let e of c){let i=[e.p0[0]-e.p1[0],e.p0[1]-e.p1[1],e.p0[2]-e.p1[2]],o=Math.hypot(...i);i=o<.05?[f[0],0,f[1]]:[i[0]/o,i[1]/o,i[2]/o];let c=e.p0,l=n.pulley!==`overhead`&&i[1]>.5&&r[1]<.4&&e.p0[1]>(t.chest?.[1]??.6)+.15,d=n.pulley===`overhead`||Math.abs(i[1])>.85||l;if(n.pulleyAt)c=n.pulleyAt;else if(d){let t=n.pulley===`overhead`||i[1]>0,r=l?.03:t?.14:.32;c=[e.p0[0]+f[0]*r,t?E9:eS,e.p0[2]+f[1]*r]}else for(let t=0;t<=3&&(c=[e.p0[0]+i[0]*t,e.p0[1]+i[1]*t,e.p0[2]+i[2]*t],!(Math.hypot(c[0]-r[0],c[2]-r[2])>=.5||c[1]>=E9||c[1]<=eS));t+=.01);c=[c[0],Math.min(E9,Math.max(eS,c[1])),c[2]],!l&&!n.pulleyAt&&n.pulley!==`overhead`&&(c=aS(c,i,e,[...new Set([t,s,...a])],r,f,d,n.held));let h=[c[0],c[2]],g=[h[0]-r[0],h[1]-r[2]],_=Math.hypot(g[0],g[1]);if(_<.45){let e=_>.05&&g[0]*f[0]+g[1]*f[1]<-.5*_,t=_>.2&&!d||e?[g[0]/_,g[1]/_]:f;h=[r[0]+t[0]*.5,r[2]+t[1]*.5],g=[h[0]-r[0],h[1]-r[2]],_=.5}if((g[0]*u[0]+g[1]*u[1])/_>.6){let e=[-u[1],u[0]],t=(c[0]-r[0])*e[0]+(c[2]-r[2])*e[1]>=0?1:-1;h=[r[0]+e[0]*t*.55-u[0]*.1,r[2]+e[1]*t*.55-u[1]*.1]}let v=m.find(e=>Math.hypot(e[0]-h[0],e[1]-h[1])<.25);v?h=v:(m.push(h),p.push(Q(Z(Y(.12,1.3,.12,a7),h[0],.65,h[1]),`column`))),Math.hypot(c[0]-h[0],c[2]-h[1])>.07&&p.push(Q(_7([h[0],c[1],h[1]],c,.035),`pulley_arm`)),p.push(Q(Z(X(.028,.025,n7),...c),`pulley`));let y=Q(X(.005,1,n7),`cable_line`,`cable`);y.userData.anchor=c,y.userData.hand=e.hand,p.push(y)}return p}function nS(e,t){let n=e.hips??[0,.5,0],r=e.chest??bS(n,[0,.2,0]),i=e.head??bS(r,xS(yS(r,n)),.16),a=[{a:n,b:r,r:.12},{a:r,b:i,r:.1}];return(e.feet??[[.09,.05,n[2]],[-.09,.05,n[2]]]).forEach((e,r)=>{let i=[n[0]+(r?-.085:.085),n[1]-.03,n[2]],o=Math.hypot(...yS(e,i)),s=g9(i,e,.5),c=Math.sqrt(Math.max(0,.235**2-(o/2)**2)),l=xS(yS(e,i)),u=[t[0],0,t[1]],d=u[0]*l[0]+u[2]*l[2];u=xS([u[0]-l[0]*d,-l[1]*d,u[2]-l[2]*d]);let f=bS(s,u,c);a.push({a:i,b:f,r:.07},{a:f,b:e,r:.05})}),a}function rS(e,t,n,r){let i=1/0;for(let a=0;a<=24;a++){let o=g9(e,t,a/24),s=yS(r,n),c=yS(o,n),l=Math.max(0,Math.min(1,(s[0]*c[0]+s[1]*c[1]+s[2]*c[2])/(s[0]**2+s[1]**2+s[2]**2||1)));i=Math.min(i,Math.hypot(...yS(o,bS(n,s,l))))}return i}function iS(e,t,n,r,i){let a=0;for(let o of n){if(!o.hands)continue;let n=t.hand===`mid`?t9(o.hands[0],o.hands[1]):o.hands[t.hand===`held`?r??0:t.hand],s=bS(n,xS(yS(e,n)),.07);for(let t of nS(o,i))a=Math.max(a,t.r+.01-rS(s,e,t.a,t.b))}return a}function aS(e,t,n,r,i,a,o,s){if(iS(e,n,r,s,a)<=0)return e;let c=e,l=-1/0;for(let u of[eS,.3,.55,.8,1,E9])for(let d=u<.2?.45:.3;d<=.85;d+=.05)for(let f=0;f<360;f+=10){let p=[i[0]+d*Math.cos(f*Math.PI/180),u,i[2]+d*Math.sin(f*Math.PI/180)],m=xS(yS(p,n.p0)),h=m[0]*t[0]+m[1]*t[1]+m[2]*t[2];if(h<.6)continue;let g=(p[0]-i[0])*a[0]+(p[2]-i[2])*a[1];if(o&&g<.15||iS(p,n,r,s,a)>0)continue;let _=h-.4*d-.3*Math.hypot(...yS(p,e))+(o?.3*g:0);_>l&&(l=_,c=p)}return c}function oS(e,t){if(e===`door`)return t.anchor;if(e===`foot`){let e=t.ankle,n=t.ball;if(n[1]<=e[1]+.02)return[e[0]+(n[0]-e[0])*.45,.012,e[2]+(n[2]-e[2])*.45];let r=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],i=Math.hypot(...r)||1,a=Math.hypot(r[0],r[2])||1,o=r[1]/i,s=a/i,c=[r[0]/a,r[2]/a],l=[c[0]*o,-s,c[1]*o],u=g9(e,n,.8);return[u[0]+l[0]*.03,u[1]+l[1]*.03,u[2]+l[2]*.03]}let n=t.shoulders[t.side??0],r=t.up,i=t.forward;return[n[0]-i[0]*.035-r[0]*.06,n[1]-i[1]*.035-r[1]*.06,n[2]-i[2]*.035-r[2]*.06]}function sS(e,t,n){let r=Q(X(.008,1,c7),`band_line`,`band`);return Object.assign(r.userData,{band:!0,from:e,hand:t,...n?{anchor:n}:{}}),r}var cS=.5,lS=1.32;function uS(e,t,n,r){let i;if(t.bandTo===`feet`){let n=e.feet??[[.1,.06,-.7],[-.1,.06,-.7]],r=t.last?.feet??n,a=t9(n[0],n[1]),o=t9(r[0],r[1]),s=[a[0]-o[0],a[2]-o[2]],c=Math.hypot(s[0],s[1])||1;s=[s[0]/c,s[1]/c],i=[a[0]+s[0]*.3,.08,a[2]+s[1]*.3]}else{let a=e.hands??[[.15,.8,.4],[-.15,.8,.4]],o=t.last?.hands??a,s=t9(a[0],a[1]),c=t9(o[0],o[1]),l=[s[0]-c[0],s[1]-c[1],s[2]-c[2]],u=Math.hypot(...l)||1;i=[s[0]+l[0]/u*.45,Math.min(1.26,s[1]+l[1]/u*.45),s[2]+l[2]/u*.45];let d=Math.hypot(r[0],r[2]),f=d>.3?[r[0]/d,r[2]/d]:[0,1],p=(i[0]-n[0])*f[0]+(i[2]-n[2])*f[1];p<.4&&(i[0]+=f[0]*(.4-p),i[2]+=f[1]*(.4-p))}let a=n[0]-i[0],o=n[2]-i[2],s=Math.atan2(a,o),c=g7(`bandDoor`,Q(Z(Y(cS,lS,.035,l7),0,lS/2,-.03),`door`),Q(Z(Y(.05,.03,.05,p7),0,i[1],0),`anchor`));return c.position.set(i[0],0,i[2]),c.rotation.y=s,[c,sS(`door`,t.bandTo===`feet`?`feet`:0,i),...t.bandTo===`feet`?[]:[sS(`door`,1,i)]]}function dS(e,t,n,r){if(n.held!==void 0||!e.hands)return v7(`held_c`,`long`);let i=t9(e.hands[0],e.hands[1]);if(t===`lying`&&Math.hypot(i[0]-r[0],i[2]-r[2])<.15){let e=X(.011,.11);e.rotation.z=Math.PI/2;let t=g7(`held_c`,e);for(let e of[-1,1]){let n=X(.05,.05,r7);n.rotation.z=Math.PI/2,n.position.x=e*.08,t.add(n)}return t.userData.align=`line`,t}if(t===`standing`){let e=v7(`held_c`,`long`);for(let t of e.children)t.position.x+=.025;return e}return v7(`held_c`,`long`)}function fS(){let e=Q(new bi,`held_c`,`up`),t=.052,n=-.07;e.add(Z(new Ts(new au(t,22,16,0,Math.PI*2,0,Math.PI*.8),r7),0,n,0));let r=n+t*Math.cos(Math.PI*.8),i=t*Math.sin(Math.PI*.8);e.add(Z(new Ts(new ru(i,i,.004,22),r7),0,r+.002,0)),e.add(Z(new Ts(new ou(.034,.0075,8,22,Math.PI),r7),0,-.032,0));for(let t of[-1,1])e.add(Z(X(.0075,.02,r7),t*.034,-.042,0));return e}function pS(e,t=.5,n=1.18){return[Z(Y(2*t+.05,.045,.045,a7),0,n,e),...[-t,t].flatMap(t=>[Z(X(.014,n),t,n/2,e),Z(Y(.05,.03,.6,a7),t,.015,e),Z(Y(.045,n,.045,a7),t,n/2,e-.06)])]}function mS(e){let t=e.hips,n=e.feet[0],r=xS([0,t[1]-n[1],t[2]-n[2]]),i=[0,-r[2],r[1]],a=(e,t,n)=>[0,n[1]+r[1]*e+i[1]*t,n[2]+r[2]*e+i[2]*t],o=e=>(e.rotation.x=Math.atan2(r[2],r[1]),e),s=a(-.13,.095,t),c=a(-.055,.01,n),l=a(.045,-.06,n),u=g7(`backExtension`,o(Z(Y(.27,.17,.055),...s)),o(Z(Y(.3,.02,.2,a7),...c))),d=X(.032,.32,i7);d.rotation.z=Math.PI/2,u.add(Z(d,...l));let f=[0,.02,s[2]+.1],p=[0,.02,c[2]-.12];return u.add(_7(p,f,.045),_7([0,c[1]-.005,c[2]],s,.04),_7([0,.02,c[2]],[0,c[1],c[2]],.04),_7(f,s,.045),_7([-.2,.02,f[2]],[.2,.02,f[2]],.04),_7([-.2,.02,p[2]],[.2,.02,p[2]],.04)),u.add(_7([.16,l[1],l[2]],[.16,c[1],c[2]],.02),_7([-.16,l[1],l[2]],[-.16,c[1],c[2]],.02)),u}function hS(e){let t=e.chest,n=xS([0,-.72,.7]),r=[0,n[2],-n[1]],i=[0,t[1]+.045,t[2]+.005],a=[0,i[1]+n[1]*.12-r[1]*.07,i[2]+n[2]*.12-r[2]*.07],o=Z(Y(.36,.2,.05),...a);return o.rotation.x=Math.atan2(n[2],n[1]),g7(`preacher`,o,_7([0,.02,a[2]],[0,a[1],a[2]],.05),_7([-.18,.02,a[2]],[.18,.02,a[2]],.04))}function gS(){let e=new Ts(new ou(.092,.014,8,28),r7);e.rotation.x=Math.PI/2,e.scale.set(1.08,.85,1.6);let t=-.29,n=.115,r=X(.085,.03,r7);r.rotation.x=Math.PI/2;let i=X(.018,.034);i.rotation.x=Math.PI/2;let a=g7(`dipBelt`,Z(e,0,.03,0),Z(r,0,t,n),Z(i,0,t,n));for(let e of[-1,1]){let t=X(.005,1);h9(t,[e*.075,.025,.055],[0,-.21499999999999997,n]),a.add(t)}return a.userData.follow=`belt`,a}function _S(e){let t=Q(new bi,`held_c`,`up`),n=e?.045:.022;t.add(Z(new Ts(new ou(n,.006,6,18,Math.PI),p7),0,-n,0));let r=-n-.004;t.add(Z(Y(.15,.2,.08,r7),0,r-.1,0));let i=X(.04,.15,r7);i.rotation.z=Math.PI/2,i.scale.set(.35,1,1),t.add(Z(i,0,r-.004,0)),t.add(Z(Y(.11,.08,.025,p7),0,r-.14,.05));for(let e of[-1,1])t.add(Z(Y(.025,.17,.012,p7),e*.045,r-.1,-.045));return t}function vS(e,t){let n=Q(new bi,`held_c`,`line`);n.userData.axis=`y`,n.userData.stretch=!0;let r=e.hands??[[.1,.8,.2],[-.1,.8,.2]],i=t9(r[0],r[1]),a=Math.sign(r[0][0]-r[1][0])||1,o=t?[t[0]-i[0],t[1]-i[1],t[2]-i[2]]:[0,0,1],s=Math.hypot(o[1],o[2])||1;o=[0,o[1]/s,o[2]/s];let c=[-a*o[1]*.16,0,o[2]*.16];for(let e of[-.5,.5]){let t=new Ts(new ru(.008,.008,1,10),m7);h9(t,c,[0,e,0]),n.add(t);let r=X(.012,.03,r7);r.position.set(0,e*1.02,0),n.add(r)}let l=new Ts(new au(.016,12,10),n7);return l.position.set(...c),l.scale.y=1/.3,n.add(l),n}var yS=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],bS=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],xS=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function SS(e){let t=X(.012,.1,r7);return t.rotation.z=Math.PI/2,Q(g7(e,t),e,`hand`)}function CS(e,t){let n=Q(X(.009,1,a7),`lever`,`cable`);return n.userData.anchor=e,n.userData.hand=t,[n,Q(Z(X(.02,.04,n7),...e),`pivot`)]}function wS(e,t,n){let r=[e[0],e[1]-t7*.6,e[2]],i=X(.012,.15,r7);return t===`x`?i.rotation.z=Math.PI/2:i.rotation.x=Math.PI/2,[Z(i,...r),_7(r,n,.02)]}function TS(e,t,n,r,i=.46,a=.02,o=.2){let s=a+i/2,c=Q(Y(o,i,.05),`pad`);return c.position.set(e[0]+t[0]*s-n[0]*r,e[1]+t[1]*s-n[1]*r,e[2]+t[2]*s-n[2]*r),c.rotation.x=Math.atan2(t[2],t[1]),c}function ES(e,t,n,r,i,a,o,s){if(e.some(e=>e===`cable`||e===`cableBar`||e===`cableRope`))return[];let c=[],l=i===`prone`?eC(s,i):[0,-s[2],s[1]],u=n.hands,d=r.hands??n.hands,f=n.feet,p=r.feet??n.feet,m=(e,t)=>e&&t?Math.max(...e.map((e,n)=>Math.hypot(...yS(e,t[n])))):0,h=m(u,d)>.06,g=m(f,p)>.04,_=Math.hypot(...yS(r.hips??a,a))>.03,v=bS(o,s,.06),y=(e,t,n=1.05,r=.34)=>Q(Z(Y(r,n,.16,a7),e,n/2,t),`stack`),b=()=>u?u.flatMap(e=>wS(e,`z`,[a[0]+Math.sign(e[0]-a[0])*.1,e[1]-.06,e[2]])):[];if(i===`prone`){let e=n.head??o,t=Math.min(e[2],...(u??[]).map(e=>e[2]))-.32*Math.sign(a[2]-e[2]||1);c.push(y(a[0],t,.9));let r=g9(a,f?t9(f[0],f[1]):bS(a,[0,0,.45]),.5),i=a[0]-.19;if(c.push(Z(Y(.06,.12,.12,a7),i,r[1],r[2]),_7([i,r[1]-.06,r[2]],[i,0,r[2]],.05),_7([i,.02,r[2]],[a[0],.02,t],.05)),u)for(let e of u)c.push(...wS(e,`z`,[a[0]+Math.sign(e[0]-a[0])*.07,e[1],e[2]]));return c}let x=!!f&&!!p&&f.every((e,t)=>{let n=p[t];return n[1]-e[1]>.02&&n[1]-e[1]<.12&&Math.hypot(n[0]-e[0],n[2]-e[2])<.02});if(x&&i===`standing`&&u){let e=t9(u[0],u[1]),t=Q(new bi,`carriage`,`up`),n=t=>yS(t,e);for(let e of[-1,1]){t.add(Z(Y(.09,.05,.13),...n([a[0]+e*.1,v[1]+.045,v[2]])));let r=X(.012,.1,r7);r.rotation.x=Math.PI/2,t.add(Z(r,...n([u[+(e<0)][0],u[0][1]-.02,u[0][2]]))),t.add(_7(n([u[+(e<0)][0],u[0][1]-.02,u[0][2]-.04]),n([a[0]+e*.1,v[1]+.03,v[2]-.07]),.025))}let r=v[2]-.3;t.add(_7(n([a[0]-.12,v[1]+.03,v[2]-.07]),n([a[0]+.12,v[1]+.03,v[2]-.07]),.035)),t.add(_7(n([a[0],v[1]+.03,v[2]-.07]),n([a[0],v[1]+.03,r]),.04)),c.push(t,y(a[0],r-.06,1.1,.3));let i=t9(f[0],f[1])[2];return c.push(Q(Z(Y(.5,.012,.42,a7),a[0],.006,(i+r)/2+.05),`base`)),c}if(x){let e=t9(f[0],f[1])[2];c.push(Q(Z(Y(.36,.012,.3,a7),a[0],.006,e+.02),`base`));let t=a[2]+(e-a[2])*.85,n=a[1]+.06;for(let e of[-1,1])c.push(_7([a[0]+e*.21,.01,t+.13],[a[0]+e*.21,n+.02,t+.13],.04),_7([a[0]+e*.21,n+.02,t+.13],[a[0]+e*.21,n+.02,t-.02],.035));return c.push(...b()),c}if(i===`standing`&&_&&u){let e=t9(u[0],u[1]),t=t=>yS(t,e),n=Q(new bi,`carriage`,`up`),i=TS(a,s,l,.11,.5,0,.26);i.position.set(...t(i.position.toArray())),n.add(i);for(let e of[-1,1]){let r=bS(bS(v,[e*.11,0,0]),s,.05);n.add(Z(Y(.08,.05,.12),...t(bS(r,l,-.01)))),n.add(_7(t(bS(r,l,-.07)),t(bS(bS(a,s,.3),l,-.14)),.03));let i=u[+(e<0)],o=X(.012,.1,r7);o.rotation.x=Math.PI/2,n.add(Z(o,...t([i[0],i[1]-.02,i[2]]))),n.add(_7(t([i[0],i[1]-.02,i[2]-.05]),t(bS(bS(bS(a,s,.25),l,-.14),[e*.12,0,0])),.025))}c.push(n);let o=xS(yS(r.hips??a,a)),d=bS(bS(a,s,.1),l,-.17);for(let e of[-1,1]){let t=[a[0]+e*.12,0,d[2]-o[2]*(d[1]/(o[1]||1))],n=bS(bS(d,[e*.12,0,0]),o,.75);c.push(_7(t,n,.045))}if(f){let e=t9(f[0],f[1])[2];c.push(Q(Z(Y(.5,.01,.34,a7),a[0],.005,e+.02),`platform`));let t=Z(Y(.5,.012,.1,a7),a[0],.035,e+.22);t.rotation.x=-.75,c.push(t),c.push(_7([a[0],.004,e-.15],[a[0],.004,d[2]],.05))}return c}let S=!!f&&f.every(e=>e[1]>a[1]+.05),C=TS(a,s,l,.105,S?.5:.46);c.push(C);let w=bS(bS(a,s,.2),l,-.15);if(c.push(_7(w,[w[0],.02,w[2]],.05)),S&&f&&p){let e=t9(f[0],f[1]),t=t9(p[0],p[1]),n=xS(yS(t,e)),r=xS(yS(e,a)),i=xS([0,-r[2],r[1]]),o=bS(bS(bS(e,r,.05),i,.2),n,-.06),s=bS(bS(bS(t,r,.05),i,.2),n,.12);for(let e of[-1,1]){let t=bS(o,[e*.24,0,0]),n=bS(s,[e*.24,0,0]);c.push(_7(t,n,.04),_7(n,[n[0],0,n[2]],.045),_7(t,[t[0],0,t[2]],.035))}let l=Q(new bi,`sled`,`feet`);l.add(Z(Y(.52,.05,.05,a7),0,-.19,.04),Z(Y(.52,.05,.05,a7),0,.16,.04));for(let e of[-1,1])l.add(Z(Y(.04,.4,.05,a7),e*.24,-.02,.04));return c.push(l),c.push(_7([a[0],.02,w[2]],[a[0],.02,s[2]],.06)),c.push(...b()),c}if(c.push(y(a[0],w[2]-.12)),!h){if(c.push(...b()),g&&f){let e=t9(f[0],f[1]),t=[a[0],a[1]+.01,a[2]+Math.max(.2,Math.min(.26,Math.hypot(e[2]-a[2],e[1]-a[1])*.55))],n=a[0]-.2;c.push(Z(Y(.06,.12,.12,a7),n,t[1],t[2]),_7([n,t[1]-.06,t[2]],[n,0,t[2]],.05),_7([n,.02,t[2]],[a[0],.02,w[2]],.05))}return c}if(!u||!d)return c;c.push(SS(`held_l`),SS(`held_r`));let ee=t9(u[0],u[1])[2]>o[2]+.12&&Math.abs(d[0][0]-d[1][0])>Math.abs(u[0][0]-u[1][0])+.2,T=u.every((e,t)=>Math.abs(e[1]-d[t][1])<.06),E=!T&&u.every((e,t)=>d[t][1]-e[1]>.06)&&Math.min(...u.map(e=>e[1]))>o[1],D=e=>Math.sign(u[e][0]-a[0])||(e?-1:1),O=a[2]-.36;if(T){let e=Math.max(...u.map(e=>e[1]),...d.map(e=>e[1]))+.24,t=ee?.12:-.12,n=n=>[a[0]+D(n)*.28,e,v[2]+t];if(c.push(...CS(n(0),0),...CS(n(1),1)),c.push(_7(n(0),n(1),.035),_7([a[0],e,v[2]+t],[a[0],e,O],.04),_7([a[0],e,O],[a[0],.9,O],.05)),ee){c.splice(c.indexOf(C),1);let e=Q(Y(.22,.3,.05),`pad`),t=bS(bS(o,l,.135),s,.02);e.position.set(...t),e.rotation.x=Math.atan2(s[2],s[1]);let n=bS(bS(t,s,-.13),l,.03);c.push(e,_7(bS(t,l,.03),n,.035),_7(n,[n[0],.02,n[2]+.03],.035),Z(Y(.2,.03,.2,a7),n[0],.015,n[2]+.03))}}else if(E){let e=(Math.min(...u.map(e=>e[1]))+Math.max(...d.map(e=>e[1])))/2,t=t=>[a[0]+D(t)*.29,e,O-.08];c.push(...CS(t(0),0),...CS(t(1),1),_7(t(0),t(1),.035))}else{let e=e=>[a[0]+D(e)*.15,v[1]+.02,v[2]-.12];for(let t of[0,1]){let[n,r]=CS(e(t),t);n.userData.align=`armLever`;let i=Q(X(.026,.12,r7),`arm_pad`,`armPad`);i.userData.hand=t,c.push(n,r,i)}c.push(_7(e(0),e(1),.035),_7([a[0],v[1]+.02,v[2]-.12],[a[0],v[1]+.02,O],.04))}return c}function eC(e,t){let n=[0,-e[2],e[1]];return(t===`prone`&&n[1]>0||t!==`prone`&&n[1]<0)&&(n=[0,-n[1],-n[2]]),n}function tC(e,t,n,r={}){let i=new bi;i.name=`kit`;let a=t.hips??[0,.5,0],o=t.chest??[a[0],a[1]+.2,a[2]],s=t.hands,c=s?Math.max(s[0][1],s[1][1]):1,l=r.frames?.length?r.frames:[t,...r.last?[r.last]:[]],u=e=>{e.traverse(t=>{t.isMesh&&(t.castShadow=t.name!==`wall`&&e.name!==`cones`,t.receiveShadow=t.name!==`wall`)}),i.add(e)},d=(()=>{let e=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]})();for(let i of e)switch(i){case`benchFlat`:{let e=n===`lying`||n===`prone`,i=(n===`kneeling`||n===`quadruped`)&&s&&Math.abs(s[0][1]-s[1][1])<.03&&Math.abs(s[0][0]+s[1][0])<.03,c=i?T5:Math.min(T5,a[1]-.04),l=i?(s[0][0]+s[1][0])/2:!e&&s?s[0][0]:0,d=s?(s[0][2]+s[1][2])/2:0,f=Math.sign(a[2]-o[2])||1,p=!e&&!i&&s&&r.held!==void 0?s[1-r.held]:null,m=p?p[0]:l,h=p&&t.feet?.find(e=>e[1]>.25&&e[1]<.36),g=h?(p[2]+h[2])/2+.02:p?p[2]+Math.sign(p[2]-a[2]||1)*(.31-.08):i?d+Math.sign(d-a[2])*(.31-.08):e?a[2]+f*(n===`prone`?.2:.1)-f*.31:s?(s[0][2]+a[2])/2:a[2],_=g7(`benchFlat`,Z(Y(.16,.03,.62),m,c-.015,g));for(let e of[-.25,.25])_.add(Z(Y(.03,c-.03,.03,a7),m,(c-.03)/2,g+e));u(_);break}case`benchIncline`:case`benchUpright`:{let e=Math.min(T5,a[1]-.04),t=g7(i,Z(Y(.17,.04,.24),0,e-.02,a[2]));t.add(Z(Y(.05,e-.04,.05,a7),0,(e-.04)/2,a[2]));let r=eC(d,n),o=n===`prone`?1:-1,s=(e,t)=>[a[0]+d[0]*e+r[0]*t*o,a[1]+d[1]*e+r[1]*t*o,a[2]+d[2]*e+r[2]*t*o],c=Q(Y(.17,.52,.045),`pad`);c.position.set(...s(.25,.075)),c.rotation.x=Math.atan2(d[2],d[1]),t.add(c);let l=s(.4,.11),f=[0,.015,l[2]];t.add(_7(s(.02,.11),l,.03),_7(l,f,.035),_7([0,.015,a[2]],f,.04)),u(t);break}case`box`:{let e=n9(t,n);u(Q(Z(Y(n===`lying`&&s&&s[0][0]>.17&&Math.abs(c-.26)<.06?.9:.34,E5,.34,o7),e.x,E5/2,e.z+e.away*.12),`box`));break}case`dumbbells`:u(v7(`held_l`,`hand`)),u(v7(`held_r`,`hand`));break;case`dumbbell`:u(dS(t,n,r,a));break;case`kettlebell`:u(fS());break;case`barbell`:u(n===`lying`&&s&&Math.abs(s[0][0]-s[1][0])<.2?S7():b7(`bar`));break;case`towel`:e.includes(`door`)||u(w7());break;case`door`:for(let e of E7(t,a))u(e);break;case`wedge`:u(e9(t));break;case`footplate`:u(Q(Y(.42,.36,.025,a7),`footplate`,`feet`));break;case`bandThighs`:{let e=c7.clone();e.side=2;let t=Q(new bi,`bandThighs`,`thighBand`);for(let n of[1,-1])t.add(Q(new Ts(new ru(w5,w5,.03,20,1,!0,n>0?0:Math.PI,Math.PI),e),n>0?`cap_l`:`cap_r`));for(let n of[1,-1])t.add(Q(Z(Y(1,.03,.003,e),0,0,n*w5),`run`));u(t);break}case`thighPad`:case`shinPad`:case`heelPad`:{let e=X(.04,i===`thighPad`?.36:.3,i7);e.rotation.z=Math.PI/2;let t=Q(g7(i,e),i,i===`thighPad`?`thighs`:`roller`);t.userData.side=i===`heelPad`?`back`:`front`,u(t);break}case`abwheel`:{let e=X(.012,.26,r7);e.rotation.z=Math.PI/2;let t=Q(X(.052,.05,r7),`wheel`);t.rotation.z=Math.PI/2,u(Q(g7(`held_c`,e,t),`held_c`,`line`));break}case`landmine`:{let e=!!s&&t9(s[0],s[1])[1]<a[1]-.04,t=e?[a[0],mx[1],a[2]-.95]:mx,n=e?Math.hypot(...[0,1,2].map(e=>t9(s[0],s[1])[e]-t[e])):hx,r=n+(e?.16:.05),i=X(.012,r);i.rotation.z=Math.PI/2,i.position.x=r/2;let o=X(.02,.26);o.rotation.z=Math.PI/2,o.position.x=r-.13;let c=e?n+.09:n-.17,l=X(e?.12:.1,.03,r7);l.rotation.z=Math.PI/2,l.position.x=c;let d=X(.026,.02);d.rotation.z=Math.PI/2,d.position.x=c+.025;let f=Q(g7(`bar`,i,o,l,d),`bar`,`pivot`);if(e){let e=t9(s[0],s[1]),r=Math.hypot(e[1]-t[1],e[2]-t[2])||1,i=(e[1]-t[1])/r,a=(e[2]-t[2])/r,o=(e,t,n)=>[e,t*i+n*-a,t*a+n*i];for(let e of[-1,1]){let t=X(.011,.09,r7);t.rotation.z=Math.PI/2,f.add(Z(t,...o(n,e*.045,0))),f.add(_7(o(n-.045,e*.045,0),o(n-.02,0,.03),.012,n7)),f.add(_7(o(n+.045,e*.045,0),o(n+.02,0,.03),.012,n7))}}f.userData.pivot=t,u(f),u(Q(Z(Y(.1,.04,.1,a7),t[0],.02,t[2]),`landmine_base`));break}case`trapbar`:u(x7());break;case`backpack`:u(_S(r.held===void 0));break;case`medball`:u(Q(new Ts(new au(.06,20,14),r7),`held_c`,`up`));break;case`rack`:u(g7(`rack`,...[-.5,.5].map(e=>Z(Y(.04,1.15,.04,a7),e,.575,a[2]-.12))));break;case`cable`:case`cableRope`:case`cableBar`:case`cableHandle`:{let e=tS(i,t,r,a,[0,-d[2],d[1]],l);if(e.forEach(u),i===`cable`)u(y7(`held_l`)),u(y7(`held_r`));else if(i===`cableHandle`){let e=Q(X(.012,.11,r7),`bar`,`line`);e.userData.axis=`y`,u(e)}else i===`cableRope`?u(vS(t,e.find(e=>e.name===`cable_line`)?.userData.anchor)):n===`seated`&&s&&r.last?.hands&&c>o[1]+.15&&Math.abs(s[0][0]-s[1][0])<.32?u(C7((Math.abs(s[0][0]-s[1][0])+Math.abs(r.last.hands[0][0]-r.last.hands[1][0]))/4)):u(b7(`bar`,.55,!1));break}case`machine`:u(g7(`machine`,...ES(e,l,t,r.last??t,n,a,o,d)));break;case`pullupBar`:{let e=s?.[0][2]??0,t=c+t7,n=Q(X(.012,.9),`pullupBar`);n.rotation.z=Math.PI/2,u(Z(n,0,t,e));for(let n of[-.45,.45])u(Z(Y(.04,t+.04,.04,a7),n,(t+.04)/2,e-.05));break}case`table`:{let e=s?.[0][2]??0,t=a9,n=r.palms===`under`?-1:1,i=g7(`table`,Z(Y(.7,.018,.52,s7),0,.46099999999999997,n*.26));for(let e of[-.32,.32])for(let t of[.03,.49])i.add(Z(Y(.03,.45199999999999996,.03,s7),e,.22599999999999998,n*t));i.position.set(0,c+.06-t,e),i.userData.way=n,u(i);break}case`post`:{let e=[0,.6,.3];s&&(e=Math.abs(s[0][0])<.15&&Math.abs(s[1][0])<.15?bS(t9(s[0],s[1]),[0,0,t7]):s[0][1]>s[1][1]?s[0]:s[1]),u(Q(Z(X(.02,1.2,a7),e[0],.6,e[2]),`post`));break}case`band`:{let e=Q(X(.005,1,c7),`band`,`line`);e.userData.axis=`y`,e.userData.stretch=!0,u(e);break}case`bandDoor`:uS(t,r,a,[0,-d[2],d[1]]).forEach(u);break;case`smith`:u(g7(`smith`,...pS(s?.[0][2]??a[2]))),u(b7(`bar`,1.24));break;case`smithBar`:{let e=s?.[0][2]??0,t=c+t7,n=X(.012,1.1);n.rotation.z=Math.PI/2,u(g7(`smithBar`,Z(n,0,t,e),...pS(e,.52,t+.28),...[-.52,.52].map(n=>Z(Y(.06,.06,.06,a7),n,t,e))));break}case`dipBars`:{let e=Q(new bi,`dipBars`),t=c-t7;for(let[n,r]of[1,-1].entries()){let i=s?.[n][0]??r*.15,a=s?.[n][2]??0,o=X(.013,.42,r7);o.rotation.x=Math.PI/2,e.add(Z(o,i,t,a-.04)),e.add(_7([i,t,a-.25],[r*.27,t,a-.38],.035),Z(Y(.045,t+.03,.045,a7),r*.27,(t+.03)/2,a-.38)),e.add(Z(Y(.05,.03,.5,a7),r*.27,.015,a-.25))}e.add(Z(Y(.54,.04,.04,a7),0,t,(s?.[0][2]??0)-.38)),u(e);break}case`backExtension`:u(mS(r.last??t));break;case`preacher`:s&&u(hS(r.last??t));break;case`ezBar`:u(S7());break;case`dumbbellEnds`:{let e=X(.011,.09);e.rotation.z=Math.PI/2;let t=Q(g7(`held_c`,e),`held_c`,`line`);for(let e of[-1,1]){let n=X(e7.r,.04,r7);n.rotation.z=Math.PI/2,n.position.x=e*(e7.half-.02),t.add(n)}u(t);break}case`dipBelt`:u(gS());break;case`bandAssist`:{let e=s?.[0][2]??0;for(let t of[-1,1]){let n=sS(`door`,`knee`,[t*.012,c+t7+.012,e+.014]);n.userData.dx=t*.035,u(n)}break}case`bandFeet`:for(let e of[0,1]){let t=sS(`foot`,e);r.bandFoot!==void 0&&(t.userData.foot=r.bandFoot),u(t)}break;case`bandBack`:u(sS(`back`,0)),u(sS(`back`,1)),u(sS(`back`,`across`));break;case`mat`:u(s9(l,a));break;case`bike`:u(w9(l,t,a));break;case`rower`:T9(t,a).forEach(u);break;case`wall`:u(r.wallAt?l9(r.wallAt):c9(l,a));break;case`doorway`:u(u9(t,a));break;case`treadmill`:u(S9(l,a));break;case`cones`:u(d9(l,a));break;case`skierg`:f9(l,a).forEach(u);break;case`sled`:u(p9(t,a));break;case`battleRopes`:b9(t,a).forEach(u);break;case`jumpRope`:x9(t).forEach(u)}if(n===`seated`&&a[1]>=.2&&!nC(i,[a[0],a[1]-.06,a[2]])){let e=a[1]-.04;u(g7(`seat`,Z(Y(.3,.04,.3,i7),a[0],e-.02,a[2]-.03),Z(Y(.05,e-.04,.05,a7),a[0],(e-.04)/2,a[2]-.03)))}return i}function nC(e,t){let n=!1,r=t=>!!t&&t!==e&&(!!t.userData.align||!!t.userData.follow||!!t.userData.housing||r(t.parent));return e.traverse(e=>{e.isMesh&&!r(e)&&new _a().setFromObject(e).expandByScalar(.03).containsPoint(new L(...t))&&(n=!0)}),n}var{add:rC,sub:iC,scale:aC,norm:oC}=r2;function sC(e,t,n=.2){let r=S4(e);if(t===30){let t=G(W([0,.32,.06],55),`inclined`);return J(e,`inclined`,`threeQuarter`,[q(t,{hands:i4(t,[0,.02,.1]).map((e,t)=>[t?-n:n,e[1],e[2]]),feet:c3,grip:r}),q(t,{hands:K(t,[.18,.3,1],.96),feet:c3,grip:r})])}let i=o3();return J(e,`lying`,`threeQuarter`,[q(i,{hands:T2(n,.385,-.13),feet:s3,grip:r}),q(i,{hands:K(i,[.25,.12,1],.96),feet:s3,grip:r})])}function cC(e,t=!1){let n=i3(6);return J(e,`seated`,`threeQuarter`,[q(n,{hands:t?K(n,[.15,.3,1],.48):r4(n,[.13,.075,.04]),feet:a3,grip:1}),q(n,{hands:K(n,[.22,1,.05],.96),feet:a3,grip:1})])}function lC(e,t=`strict`){let n=w4(),r=r3(.1);if(t===`landmine`){let t=G(W([0,.512,.06],-5),`standing`),n=[[.1,V,-.06],[-.1,V,.16]],r=.1,i=Math.sqrt(hx**2-r**2),a=e=>rC(mx,[r,i*Math.sin(e),-i*Math.cos(e)]),o=r4(t,[-.017,-.05,.1])[0],s=Math.atan2(o[1]-mx[1],mx[2]-o[2]),c=v4(s,s+.8,e=>y4(a(e),t.sh[0])-B*H(.97)),l=p4(t)[1];return J(e,`standing`,`side`,[q(t,{hands:[a(s),l],feet:n,grip:1}),q(t,{hands:[a(c),l],feet:n,grip:1})],{palms:`neutral`,held:0,elbows:[.25,-1,-.1]})}let i=r4(n,[.045,0,.082]),a=K(n,[.2,1,.03],.96);if(t===`push`){let t=G(W([0,.47,.02],-2),`standing`),o=G(W([0,.555,-.01],1),`standing`),s=r3(.1,-.02,V+.035),c={knees:T4(-2,.15)};return J(e,`standing`,`threeQuarter`,[q(n,{hands:i,feet:r,grip:1}),q(n,{hands:i,feet:r,grip:1}),q(t,{hands:r4(t,[.045,0,.082]),feet:r,grip:1,...c}),q(o,{hands:r4(o,[.04,.1,.07]),feet:s,soles:[`toes`,`toes`],grip:1,nod:C2(-10)}),q(n,{hands:a,feet:r,grip:1}),q(n,{hands:a,feet:r,grip:1})],{cycle:!0,times:[.4,.55,.2,.3,.45,1.3]})}return J(e,`standing`,`threeQuarter`,[q(n,{hands:i,feet:r,grip:1}),q(n,{hands:a,feet:r,grip:1})])}function uC(e,t){let n=S4(e);switch(t){case`flat`:{let t=o3();return J(e,`lying`,`threeQuarter`,[q(t,{hands:K(t,[1,.05,.02],.84),feet:s3,grip:n}),q(t,{hands:K(t,[-.27,.05,1],.95),feet:s3,grip:n})],{palms:`neutral`,handle:[0,1,0]})}case`incline`:{let t=G(W([0,.32,.06],55),`inclined`);return J(e,`inclined`,`threeQuarter`,[q(t,{hands:K(t,[1,.1,0],.86),feet:c3,grip:n}),q(t,{hands:K(t,[-.3,.3,1],.95),feet:c3,grip:n})],{palms:`neutral`,handle:[0,1,0]})}case`cable`:{let t=G(W([0,.5,.02],-12),`standing`),n=[[.1,V,.12],[-.1,V,-.14]];return J(e,`standing`,`threeQuarter`,[q(t,{hands:K(t,[1,.12,.12],.9),feet:n,grip:1}),q(t,{hands:K(t,[-.24,-.12,1],.92),feet:n,grip:1})],{palms:`neutral`,handle:[0,1,0]})}case`lowHigh`:{let t=G(W([0,.505,.02],-6),`standing`),n=[[.1,V,.12],[-.1,V,-.14]];return J(e,`standing`,`threeQuarter`,[q(t,{hands:K(t,[.8,-.8,.2],.94),feet:n,grip:1}),q(t,{hands:K(t,[-.12,.2,1],.94),feet:n,grip:1})],{palms:`under`})}case`deck`:{let t=i3(2);return J(e,`seated`,`threeQuarter`,[q(t,{hands:K(t,[1,-.02,.1],.85),feet:a3,grip:1}),q(t,{hands:K(t,[-.3,-.02,1],.85),feet:a3,grip:1})],{palms:`neutral`,handle:[0,1,0]})}}}function dC(e,t,n,r,i,a=60,o=0){let s=[0,t,.42],c=G(_4(s,v4(-30,a,t=>G(_4(s,t,`prone`),`prone`).sh[0][1]-(e+B*H(.95))),`prone`),`prone`),l=[[n,e,c.sh[0][2]+o],[-n,e,c.sh[0][2]+o]],u=b4(s,l,.96,`prone`,`above`),d=b4(s,l,r,`prone`,`above`),f=T2(.07,t,.42),p=C2(-32);return J(i,`prone`,`side`,[q(d,{hands:l,feet:f,nod:p}),q(u,{hands:l,feet:f,nod:p})],{elbows:[.5,-.6,-.3]})}function fC(){let e=(e,t)=>G(m4([0,e,t],173,`standing`),`standing`),t=T2(.19,U,0),n=e=>[0,1].map(t=>{let n=e.hj[t],r=.05500000000000001-n[2];return[n[0]*.8,n[1]+Math.sqrt((y2*H(.985))**2-r*r),.05500000000000001]}),r=e(v4(.2,.37,n=>l4(e(n,.005),t[0])-B*H(.99)),.005),i=e(.212,-.02),a=e=>q(e,{hands:t,feet:n(e),soles:[`flexed`,`flexed`]});return J([`mat`,`wall`],`standing`,`rear`,[a(r),a(i)],{cycle:!0,times:[4,1.4],elbows:[.8,0,1],wallAt:{p:[0,0,.1],n:[0,0,1]}})}function pC(e){switch(e){case`handstand`:return fC();case`incline`:return{...dC(x2+U,b2,.17,.5,[`box`],60,-.045),elbows:[.5,-.6,-.15]};case`decline`:return dC(U,x2+.085,.17,.62,[`box`]);case`diamond`:return{...dC(U,b2,.05,.58,[],60,.06),elbows:[.1,-1,-.1],camera:`threeQuarter`};case`pike`:case`elevatedPike`:{let t=e===`elevatedPike`?x2+.085:b2,n=e===`elevatedPike`?165:157,r=K(G(m4([0,U+B*H(.92),-.2],n,`prone`),`prone`),[.2,1,.05],.95).map(e=>[e[0],U,e[2]]),i=e=>G(m4([0,e,-.2],n,`prone`),`prone`),a=i(v4(U+.1,U+B,e=>l4(i(e),r[0])-B*H(.96))),o=(e=>{let n=e.hj[0][2]+Math.sqrt(Math.max(0,(y2*H(.985))**2-(e.hj[0][1]-t)**2));return T2(.07,t,n)})(a),s=e===`elevatedPike`?.05:.04,c=e=>G(m4([0,U+B*.53,r[0][2]-s],e,`prone`),`prone`),l=c(v4(90,179,e=>y4(c(e).hj[0],o[0])-y2*H(.985)));return J(e===`elevatedPike`?[`box`]:[],`prone`,`side`,[q(l,{hands:r,feet:o}),q(a,{hands:r,feet:o})],{elbows:[.45,-.3,1]})}case`explosive`:case`clap`:{let t=e===`clap`,n=dC(U,b2,.17,.42,[]),[r,i]=n.frames,a=[0,b2,.42],o=G({hips:i.hips,chest:i.chest},`prone`).sh[0][1],s=t?.1:.06,c=G(_4(a,v4(0,70,e=>G(_4(a,e,`prone`),`prone`).sh[0][1]-(o+s)),`prone`),`prone`),l=e=>rC(e,[0,.06,0]),u=c.sh[0][2]+.05,d=t?[[.015,.235,u],[-.015,.235,u]]:[l(i.hands[0]),l(i.hands[1])],f=[[0,0,1],[0,0,1]],p=q(c,{hands:d,feet:i.feet,nod:i.nod,grip:0,...t?{palm:[[-1,0,0],[1,0,0]],wrist:[-.74,-.74]}:{}}),m=e=>t?{...e,palm:f,wrist:[0,0]}:e;return{...n,frames:[m(r),m(i),p,m(i)],cycle:!0,times:[.27,.16,.24,1.05]}}case`scapular`:{let e=dC(U,b2,.17,.62,[]),t=e.frames[1].hands,n=[0,b2,.42],{feet:r,nod:i}=e.frames[1],a=b4(n,t,.96-.02/B,`prone`,`above`),o=b4(n,t,.96+.02/B,`prone`,`above`);return{...e,camera:`side`,frames:[q(a,{hands:t,feet:r,nod:i,retract:.02}),q(o,{hands:t,feet:r,nod:i,retract:-.02})]}}default:return dC(U,b2,.17,.4,[])}}function mC(e,t=`standing`){let n=S4(e);if(t===`seated`){let t=i3(3),n=e=>{let n=Math.hypot(...e);return T2(0,0,0).map((r,i)=>rC(rC(t.sh[i],aC([e[0]*(i?-1:1),e[1],e[2]],z.upperArm*.98/n)),aC([0,.06,1],z.foreArm*.96)))};return J(e,`seated`,`threeQuarter`,[q(t,{hands:n([.28,-1,.05]),feet:a3,grip:1,elbows:[[.28,-1,0],[.28,-1,0]]}),q(t,{hands:n([1,-.06,.1]),feet:a3,grip:1,elbows:[[1,.05,0],[1,.05,0]]})],{palms:`neutral`})}if(t===`leanAway`){let t=G(W([.06,.475,0],0,23),`standing`),n=[[-.06,V,0],[-.165,V,0]],r=t4(t,1,[1,-.35,.1],.93);return J([...e,`post`],`standing`,`front`,[q(t,{hands:[n4(t,[.06,-1,.14],.96)[0],r],feet:n,grip:1}),q(t,{hands:[t4(t,0,[1,.1,.12],.94),r],feet:n,grip:1})],{palms:`neutral`,held:0})}let r=w4(),i=r3();if(e[0]===`cable`){let t=p4(r)[1];return J(e,`standing`,`front`,[q(r,{hands:[t4(r,0,[-.3,-1,.85],.93),t],feet:i,grip:1}),q(r,{hands:[t4(r,0,[1,.04,.3],.93),t],feet:i,grip:1})],{palms:`neutral`,held:0,pulleyAt:[-.42,.12,.2]})}if(t===`oneArm`){let t=p4(r)[1];return J(e,`standing`,`front`,[q(r,{hands:[t4(r,0,[.4,-1,.12],.95),t],feet:i,grip:1}),q(r,{hands:[t4(r,0,[1,.04,.12],.93),t],feet:i,grip:1})],{palms:`neutral`,held:0})}return J(e,`standing`,`front`,[q(r,{hands:K(r,[.25,-1,.12],.95),feet:i,grip:n}),q(r,{hands:K(r,[1,.04,.12],.93),feet:i,grip:n})],{palms:`neutral`})}function hC(e,t){let n=S4(e);if(t===`incline`){let t=G(W([0,.33,-.1],-45),`prone`),r=T2(.14,V,-.42);return J(e,`prone`,`threeQuarter`,[q(t,{hands:n4(t,[.15,-1,.05],.94),feet:r,grip:n}),q(t,{hands:n4(t,[1,-.05,0],.94),feet:r,grip:n})],{palms:`neutral`})}if(t===`deck`){let t=i3(-4);return J(e,`seated`,`threeQuarter`,[q(t,{hands:K(t,[-.25,-.02,1],.9),feet:a3,grip:1}),q(t,{hands:K(t,[1,-.02,.05],.9),feet:a3,grip:1})],{palms:`neutral`,handle:[0,1,0]})}let r=G(W([0,.465,-.115],-68),`standing`),i=r3(.1,0),a=C2(-12),o=T4(-68,.2);if(t===`bentOne`){let t=u4(r.hj[1],i[1],[0,0,1]),n=rC(rC(r.hj[1],aC(iC(t,r.hj[1]),.78)),[-.01,.07,.02]);return J(e,`standing`,`threeQuarter`,[q(r,{hands:[n4(r,[.12,-1,.02],.94)[0],n],feet:i,grip:1,nod:a,knees:o,palm:[[0,0,0],[0,-.6,-.8]]}),q(r,{hands:[n4(r,[1,-.08,0],.93)[0],n],feet:i,grip:1,nod:a,knees:o,palm:[[0,0,0],[0,-.6,-.8]]})],{palms:`neutral`,handle:[0,1,0],held:0})}return J(e,`standing`,`threeQuarter`,[q(r,{hands:n4(r,[.12,-1,.02],.94),feet:i,grip:n,nod:a,knees:o}),q(r,{hands:n4(r,[1,-.08,0],.9),feet:i,grip:n,nod:a,knees:o})],{palms:`neutral`,handle:[0,1,0]})}function gC(e=[`cableRope`]){let t=G(W([0,.505,.02],4),`standing`),n=[[.1,V,.1],[-.1,V,-.12]];return J(e,`standing`,e.includes(`bandDoor`)?`side`:`threeQuarter`,[q(t,{hands:K(t,[-.1,.22,1],.96),feet:n,grip:1}),q(t,{hands:r4(t,[.085,.1,.035]),feet:n,grip:1})],{palms:`neutral`,elbows:[1,.45,-.6]})}function _C(e){let t=w4(),n=r3();if(e===`db9090`)return J([`dumbbells`],`standing`,`front`,[q(t,{hands:r4(t,[.139,0,.13]),feet:n,grip:1}),q(t,{hands:r4(t,[.139,.13,-.01]),feet:n,grip:1})],{palms:`over`,elbows:[1,-.1,-.2]});if(e===`band`)return J([`band`],`standing`,`front`,[q(t,{hands:r4(t,[-.025,-.135,.13]),feet:n,grip:1}),q(t,{hands:r4(t,[.1,-.135,.075]),feet:n,grip:1})],{palms:`under`,elbows:[.1,-1,0]});let r=t4(t,1,[.15,-1,.02],.95);return J([`cable`],`standing`,`threeQuarter`,[q(t,{hands:[r4(t,[-.08,-.135,.11])[0],r],feet:n,grip:1}),q(t,{hands:[r4(t,[.11,-.135,.08])[0],r],feet:n,grip:1})],{palms:`neutral`,elbows:[.1,-1,0],held:0})}function vC(e){if(e===`wallSlide`){let e=G(W([0,C4,-.02],2),`standing`),t=r3(.09,.06);return J([`wall`],`standing`,`front`,[q(e,{hands:r4(e,[.135,.125,-.04]),feet:t}),q(e,{hands:K(e,[.4,1,-.15],.95),feet:t})],{elbows:[1,0,-.2]})}let t=u3(),n={feet:T2(.1,V,.58),nod:C2(-18),soles:[`pointed`,`pointed`]},r=q(t,{hands:K(t,[.55,1,-.25],.96),elbows:[[1,0,-.3],[1,0,-.3]],...n}),i=q(t,{hands:K(t,[1,0,-.25],.96),elbows:[[0,-1,-.3],[0,-1,-.3]],...n}),a=q(t,{hands:r4(t,[.14,-.02,-.08]),elbows:[[.3,-1,-.3],[.3,-1,-.3]],...n});return J([`mat`],`prone`,`high`,[r,r,i,i,a,a],{palms:`neutral`,cycle:!0,times:[.8,.7,.8,.7,.8,.7]})}function yC(e,t){return{...e,frames:e.frames.map(n=>{let r=p8(n,e).elbows,i=[0,1].map(i=>e.free===i?0:-t*Math.atan2(n.hands[i][2]-r[i][2],n.hands[i][1]-r[i][1]));return{...n,wrist:i}})}}function bC(e,t){switch(t){case`floorSeated`:{let t=G(W([0,.1,0],-12),`floorSit`),n=G(W([0,.1,0],2),`floorSit`),r=[o4(n,0,[.05,-.1,1],.98),o4(n,1,[.05,-.1,1],.98)],i=i4(n,[.05,-.06,.1]).map((e,t)=>[t?-.1:.1,e[1],e[2]]);return J(e,`floorSit`,`side`,[q(t,{hands:K(t,[.05,-.45,1],.96),feet:r,grip:1}),q(n,{hands:i,feet:r,grip:1,retract:.02})],{palms:`neutral`})}case`bent`:case`tbar`:case`backpack`:{let n=G(W([0,.46,-.13],-70),`standing`),r=r3(.1,0),i=C2(-12),a=T4(-70,.2),o=t===`bent`?.17:.06,s=n4(n,[o-.117,-1,.04],.96),c=i4(n,[o-.117+.12,-.04,.075]).map((e,t)=>[t?-o:o,e[1],e[2]]);return J(e,`standing`,`side`,[q(n,{hands:s,feet:r,grip:1,nod:i,knees:a}),q(n,{hands:c,feet:r,grip:1,nod:i,knees:a,retract:.02})],{palms:t===`bent`?`over`:`neutral`})}case`seatedCable`:{let t=T2(.12,.13,.42),n=[`flexed`,`flexed`],r=G(W([0,.32,0],-14),`seated`),i=G(W([0,.32,0],-2),`seated`),a=i4(i,[.05,-.04,.09]).map((e,t)=>[t?-.1:.1,e[1],e[2]]);return J(e,`seated`,`side`,[q(r,{hands:K(r,[-.15,-.5,1],.96),feet:t,soles:n,grip:1}),q(i,{hands:a,feet:t,soles:n,grip:1,retract:.02})],{palms:`neutral`})}case`chestSupported`:{let t=G(W([0,.33,-.1],-45),`prone`),n=T2(.14,V,-.465);return J(e,`prone`,`side`,[q(t,{hands:n4(t,[.1,-1,.06],.95),feet:n,grip:1}),q(t,{hands:n4(t,[.2,-.75,-.55],.58),feet:n,grip:1})],{palms:`neutral`})}case`single`:{let t=.25,n=[0,.28+z.thigh*.97,-.06],r=e=>G(W(n,e),`standing`),i=v4(-120,-60,e=>r(e).sh[1][1]-(t+U+B*H(.97))),a=r(i),o=[a.sh[1][0]+.02,t+U,a.sh[1][2]+.02],s=[[a.hj[0][0]+.11,V,a.hj[0][2]-.09],[a.hj[1][0],.28500000000000003,a.hj[1][2]-z.shin*.93]],c=C2(-i),l=[T4(i,.1)[0],[0,-Math.cos(c)+.5*Math.sin(c),Math.sin(c)+.5*Math.cos(c)]],u={feet:s,grip:1,nod:C2(-24),knees:l,soles:[`flat`,`pointed`]};return J(e,`standing`,`side`,[q(a,{hands:[n4(a,[.02,-1,.03],.97)[0],o],...u}),q(a,{hands:[rC(a.sh[0],[.02,-.11,-.13]),o],...u})],{palms:`neutral`,held:0})}case`table`:case`underTable`:case`singleTable`:case`feetUpTable`:{let e=.41,n=[0,t===`feetUpTable`?x2+.045:V-.005,.42],r=G(_4(n,v4(-30,60,t=>G(_4(n,t,`lying`),`lying`).sh[0][1]-(e-B*H(.95))),`lying`),`lying`).sh[0][2],i=t===`underTable`,a=T2(i?.14:.17,e,r+(i?.1:.08)),o=b4(n,a,.96,`lying`,`below`),s=b4(n,a,i?.6:.5,`lying`,`below`),c=T2(.09,n[1],.42),l=t===`feetUpTable`?[`table`,`box`]:[`table`];if(t===`singleTable`){let t=[.06,e,r+.12],i=b4(n,[t,t],.96,`lying`,`below`),a=b4(n,[t,t],.52,`lying`,`below`);return yC(J(l,`lying`,`side`,[q(i,{hands:[t,i4(i,[-.03,-.1,.085])[1]],feet:c,grip:1}),q(a,{hands:[t,i4(a,[-.03,-.1,.085])[1]],feet:c,grip:1})],{edge:!0,free:1}),1)}return yC(J(l,`lying`,`side`,[q(o,{hands:a,feet:c,grip:1}),q(s,{hands:a,feet:c,grip:1})],{edge:!0,...i?{palms:`under`,elbows:[.05,-1,-.5]}:{}}),i?-1:1)}case`towelDoor`:{let e=[0,V,.18],t=T2(.05,.7,.1),n=b4(e,t,.96,`standing`,`above`),r=b4(e,t,.65,`standing`,`above`),i=T2(.09,V,.18);return J([],`standing`,`side`,[q(n,{hands:t,feet:i,grip:1}),q(r,{hands:t,feet:i,grip:1,retract:.02})],{palms:`neutral`,elbows:[.3,-1,-.4]})}}}function xC(e,t){switch(t){case`towelSlide`:{let e=(e,t)=>{let n=v4(0,85,n=>K(d3(n,-(n+e)),t,.97)[0][1]-U),r=d3(n,-(n+e));return{r,hands:K(r,t,.97).map(e=>[e[0],U,e[2]])}},t=e(12,[.1,1,.75]),n=e(40,[.1,.1,1]),r={feet:f3,soles:[`pointed`,`pointed`],nod:C2(-14)};return J([],`kneeling`,`side`,[q(t.r,{hands:t.hands,...r}),q(n.r,{hands:n.hands,...r})])}case`kneeling`:{let t=d3(0,6),n=K(t,[.35,1,.35],.96),r=i4(t,[0,0,.08]).map((e,t)=>[t?-.2:.2,e[1],e[2]]);return J(e,`kneeling`,`side`,[q(t,{hands:n,feet:f3,grip:1,soles:[`pointed`,`pointed`]}),q(t,{hands:r,feet:f3,grip:1,soles:[`pointed`,`pointed`]})],{palms:`over`})}case`single`:{let t=i3(4),n=rC(t.hj[1],[-.02,.09,.09]);return J(e,`seated`,`side`,[q(t,{hands:[t4(t,0,[.2,1,.08],.96),n],feet:a3,grip:1,palm:[[0,0,0],[0,-1,0]]}),q(t,{hands:[r4(t,[.04,-.13,.04])[0],n],feet:a3,grip:1,palm:[[0,0,0],[0,-1,0]]})],{palms:`neutral`,held:0})}case`straightArm`:{let t=G(W([0,.5,-.03],-18),`standing`),n=r3(.1,0);return J(e,`standing`,`side`,[q(t,{hands:K(t,[.08,.75,1],.96),feet:n,grip:1}),q(t,{hands:K(t,[.08,-1,.55],.96),feet:n,grip:1})])}case`proneFloor`:{let e=u3(),t={feet:T2(.1,V,.58),soles:[`pointed`,`pointed`],grip:1,bend:-.15,nod:C2(-14)};return J([`mat`],`prone`,`side`,[q(e,{hands:K(e,[.45,1,-.2],.95),...t}),q(e,{hands:r4(e,[.21,-.01,-.08]),...t})],{elbows:[.6,-1,-.4]})}default:{let n=i3(10),r=t===`neutral`?.09:.25,i=K(n,[r>.2?.5:.05,1,.08],.96),a=i4(n,[0,.045,.085]).map((e,t)=>[t?-r:r,e[1],e[2]]);return J(e,`seated`,`threeQuarter`,[q(n,{hands:i,feet:a3,grip:1}),q(n,{hands:a,feet:a3,grip:1,retract:.015})],{palms:t===`neutral`?`neutral`:`over`,pulley:`overhead`,elbows:[.6,-1,-.3]})}}}function SC(e,t,n=4){let r=T2(e,S2,0);return{r:G(m4([0,v4(.5,1.2,e=>l4(G(m4([0,e,-.02],n,`hanging`),`hanging`),r[0])-B*H(t)),-.02],n,`hanging`),`hanging`),hands:r}}var CC=e=>[o4(e,0,[0,-1,.12],.95),o4(e,1,[0,-1,.12],.95)],wC=e=>[o4(e,0,[-.16,-.95,-.3],.93),o4(e,1,[-.13,-.95,-.17],.94)];function TC(e,t=[`pullupBar`]){let n=e===`under`?.13:.22,r={palms:e===`under`?`under`:`over`};if(e===`hang`){let e=SC(n,.96);return J(t,`hanging`,`threeQuarter`,[q(e.r,{hands:e.hands,feet:wC(e.r),grip:1})],{hold:!0,...r})}if(e===`scapular`){let e=SC(n,.97),i={r:G({...e.r.t,hips:rC(e.r.t.hips,[0,.035,0]),chest:rC(e.r.t.chest,[0,.035,0])},`hanging`),hands:e.hands};return J(t,`hanging`,`threeQuarter`,[q(e.r,{hands:e.hands,feet:wC(e.r),grip:1}),q(i.r,{hands:i.hands,feet:wC(i.r),grip:1,shrug:-.034})],r)}let i=SC(n,.96),a=G(m4([0,S2-.035,-.105],14,`hanging`),`hanging`);return J(t,`hanging`,`threeQuarter`,[q(i.r,{hands:i.hands,feet:wC(i.r),grip:1}),q(a,{hands:i.hands,feet:wC(a),grip:1,nod:C2(-14)})],r)}function EC(e,t=`standing`){if(t===`bar`){let t=w4(),n=r3();return J(e,`standing`,`threeQuarter`,[q(t,{hands:K(t,[.02,-1,.36],.96),feet:n,grip:1}),q(t,{hands:r4(t,[0,-.04,.13]),feet:n,grip:1})],{palms:`under`,elbows:[.1,-1,-.2]})}if(t===`incline`){let t=G(W([0,.32,.06],50),`inclined`);return J(e,`inclined`,`side`,[q(t,{hands:n4(t,[.08,-1,-.06],.96),feet:c3,grip:1}),q(t,{hands:[rC(t.sh[0],[.04,0,.16]),rC(t.sh[1],[-.04,0,.16])],feet:c3,grip:1})],{palms:`under`,elbows:[.1,-.35,-1]})}let n=w4(),r=e.includes(`bandFeet`),i=r?r3(.15):r3(),a=t===`together`,o=a?e.includes(`backpack`)?-.6:0:.12;return J(e,`standing`,`side`,[q(n,{hands:K(n,a?[e.includes(`backpack`)?-.2:-.02,-1,.5]:[o,-1,.12],.96),feet:i,grip:1}),q(n,{hands:r4(n,[o*.1,-.03,r?.16:.1]),feet:i,grip:1})],{palms:`under`})}function ew(e){let t=G(W([0,C4-.004,-.01],-9),`standing`),n=r3();return J(e,`standing`,`side`,[q(t,{hands:r4(t,[-.03,-.045,.14]),feet:n,grip:1}),q(t,{hands:K(t,[-.08,-1,.6],.96),feet:n,grip:1})],{elbows:[.05,-1,-.15]})}function tw(e,t){if(t===`band`){let t=G(W([0,.5,0],-6),`standing`),n=[[.1,V,.13],[-.1,V,-.15]];return J(e,`standing`,`side`,[q(t,{hands:r4(t,[-.08,.06,-.06]),feet:n,grip:1}),q(t,{hands:K(t,[-.1,1,-.02],.96),feet:n,grip:1})],{palms:`neutral`,elbows:[0,1,.3],bandFoot:1})}if(t===`bodyweight`){let e=T2(.08,x2+U,-.28),t=[0,b2,.42],n=b4(t,e,.96,`prone`,`above`),r=b4(t,e,.42,`prone`,`above`),i=T2(.07,b2,.42);return J([`box`],`prone`,`side`,[q(r,{hands:e,feet:i}),q(n,{hands:e,feet:i})],{elbows:[.05,.4,1],fingers:[-.12,0,-1]})}if(t===`cable`){let t=G(W([0,.505,0],-10),`standing`),n=[[.1,V,.12],[-.1,V,-.12]];return J(e,`standing`,`side`,[q(t,{hands:r4(t,[-.08,.06,-.06]),feet:n,grip:1}),q(t,{hands:K(t,[-.1,1,.14],.985),feet:n,grip:1})],{palms:`neutral`,elbows:[0,1,.45],pulleyAt:[0,.12,-.5]})}let n=i3(4);return J(e,`seated`,`side`,[q(n,{hands:r4(n,[-.07,.05,-.085]),feet:a3,grip:1}),q(n,{hands:K(n,[-.24,1,.05],.96),feet:a3,grip:1})],{palms:`cup`,elbows:[0,1,.3]})}function nw(e){let t=o3();return J(e,`lying`,`side`,[q(t,{hands:r4(t,[-.05,.17,.07]),feet:s3,grip:1}),q(t,{hands:K(t,[-.18,.3,1],.96),feet:s3,grip:1})],{elbows:[.1,.6,1]})}function rw(e,t){if(t===`pause`){let t=rw(e,`none`),[n,r]=t.frames;return{...t,frames:[n,n,r,r],cycle:!0,times:[1.5,1,.4,2]}}let n=S4(e),r=t===`heels`?.03:0,i=r3(t===`back`||t===`front`?.13:.12,-.01,V+r),a={back:-40,front:-20,goblet:-24,heels:-14,none:-32,assisted:-24,sissy:24,sides:-28}[t],o=G(W({back:[0,.255,-.14],front:[0,.237,-.088],goblet:[0,.245,-.1],heels:[0,.278,-.06],none:[0,.255,-.12],sides:[0,.26,-.1],assisted:[0,.245,-.08],sissy:[0,.33,.04]}[t],a),`standing`),s=G(W([0,C4-.004+r,.005],t===`back`?-9:-2),`standing`),c=e=>{switch(t){case`back`:return i4(e,[.24,.1,-.08]);case`front`:return g3.hands(e);case`goblet`:case`heels`:return i4(e,[.062,.06,.1]);case`sides`:return n4(e,[.2,-1,.04],.96);default:return n4(e,[.08,0,1],.96)}};if(t===`assisted`||t===`sissy`){let e=t===`sissy`?[[.27,.62,0],p4(o)[1]]:[[.025,.665,.15],[-.025,.61,.15]],n=t===`sissy`?r3(.1,.02,V+.04):i,r=t===`assisted`?n3(a):{},c=t===`assisted`?G(W([0,C4-.004,.02],-2),`standing`):s;return J([`post`],`standing`,`threeQuarter`,[q(o,{hands:t===`assisted`?e.map(e=>rC(e,[0,-.15,0])):e,feet:n,grip:1,...r}),q(c,{hands:t===`sissy`?[e[0],p4(c)[1]]:e,feet:n,grip:1,...r})],{palms:`neutral`,handle:[0,1,0],...t===`sissy`?{free:1}:{}})}let l={feet:i,toes:e3,knees:t3(a,1.3),...t===`front`?{wrist:g3.wrist}:{}},u=C2(a*.55);return J(e,`standing`,`threeQuarter`,[q(o,{hands:c(o),...l,grip:n,nod:u}),q(s,{hands:c(s),...l,grip:n})],t===`sides`?{palms:`neutral`}:t===`back`?{elbows:[.4,-1,-.6]}:t===`front`?{elbows:g3.elbow}:t===`goblet`||t===`heels`?{elbows:[.2,-1,.3],palms:`neutral`,handle:[0,1,0]}:{})}function iw(e,t){let n=S4(e),r=w4(),i=r3(.1,0);switch(t){case`deadlift`:{let t=e=>G(W([0,e,.055-G(W([0,e,0],-72),`standing`).sh[0][2]],-72),`standing`),a=e=>n4(e,[.1,-1,-.06],.97),o=t(v4(.15,.5,e=>a(t(e))[0][1]-.153)),s=G(W([0,.45,-.115],-46),`standing`),c=(e,t)=>[0,1].map(n=>{let r=e.sh[n],i=(n?-1:1)*.145;return[i,r[1]-Math.sqrt((B*.994)**2-(r[2]-t)**2-(r[0]-i)**2),t]}),l={toes:e3,knees:t3(-72,1)};return J(e,`standing`,`side`,[q(o,{hands:a(o),feet:i,grip:n,nod:C2(-14),...l}),q(s,{hands:c(s,.075),feet:i,grip:n,nod:C2(-14),toes:e3,knees:t3(-46,1)}),q(r,{hands:c(r,.085),feet:i,grip:n,toes:e3,knees:t3(0,1)})])}case`trapBar`:{let t=G(W([0,.37,-.12],-40),`standing`),n={toes:e3,knees:t3(-40,.2)};return J(e,`standing`,`side`,[q(t,{hands:n4(t,[.25,-1,0],.97),feet:r3(.085,0),grip:1,nod:C2(-18),...n}),q(r,{hands:n4(r,[.25,-1,0],.97),feet:r3(.085,0),grip:1,toes:e3,knees:t3(0,.2)})],{palms:`neutral`})}case`goodMorning`:{let t=G(W([0,.46,-.17],-78),`standing`),n=e=>i4(e,[.24,.1,-.08]);return J(e,`standing`,`side`,[q(t,{hands:n(t),feet:i,grip:1,nod:C2(-22),knees:T4(-78,.12)}),q(r,{hands:n(r),feet:i,grip:1,knees:T4(0,.15)})],{elbows:[.4,-1,-.6]})}case`pullThrough`:{let t=r3(.17,0),n=G(W([0,.44,-.16],-72),`standing`);return J(e,`standing`,`side`,[q(n,{hands:n4(n,[-.42,-1,-.75],.97),feet:t,grip:1,nod:C2(-20),knees:T4(-72,.45)}),q(r,{hands:K(r,[-.3,-1,.62],.95),feet:t,grip:1,knees:T4(0,.45)})],{palms:`neutral`})}case`singleLeg`:{let t=G(W([0,.5,-.04],-80),`standing`),i=[[.07,V,0],o4(t,1,[0,-.2,-1],.95)],a=[[.07,V,0],[-.075,V+.04,-.06]],o=n||.45;return J(e,`standing`,`side`,[q(t,{hands:n4(t,[.02,-1,.04],.96),feet:i,grip:o,nod:C2(-24),knees:T4(-80,.1)}),q(r,{hands:K(r,[.1,-1,.08],.96),feet:a,grip:o,knees:T4(0,.15),soles:[`flat`,`flat`]})])}case`swing`:{let t=r3(.15,0),n=G(W([0,.43,-.18],-70),`standing`),r=G(W([0,C4,0],3),`standing`),i=G(W([0,C4,0],1),`standing`),a=K(i,[-.1,-1,.42],.96),o=q(n,{hands:n4(n,[-.25,-.75,-.6],.96),feet:t,grip:1,...n3(-70),nod:C2(-14)}),s=q(i,{hands:a,feet:t,grip:1});return J(e,`standing`,`side`,[o,s,q(r,{hands:K(r,[-.35,.05,1],.96),feet:t,grip:1}),s],{palms:`neutral`,cycle:!0,times:[.3,.32,.36,.3]})}default:{let t=G(W([0,.45,-.18],-84),`standing`);return J(e,`standing`,`side`,[q(t,{hands:n4(t,[.04,-1,.04],.97),feet:i,grip:n,nod:C2(-24),knees:T4(-84,.15)}),q(r,{hands:K(r,[.08,-1,.08],.97),feet:i,grip:n,knees:T4(0,.15)})])}}}function aw(e,t){let n=t===`bench`||t===`singleBench`,r=n?[0,x2+.075,-.1]:[0,.075,-.12],i=e=>{let t=C2(e),n=[0,Math.cos(t),-Math.sin(t)];return G(W(iC(r,aC(n,z.spine)),e),`lying`)},a=e=>G(m4([0,.035,-.19],e,`lying`),`lying`),o=n?i(32):a(90),s=n?i(86):a(112),c=t===`singleFloor`||t===`singleBench`,l=n?.32:.3,u=(e,t)=>rC(e.hj[1],aC(oC([0,1,-t]),z.thigh)),d=(e,t)=>{let n=rC(rC(aC(e.hj[1],.14),aC(u(e,t),.86)),[0,.01,.045]);return[rC(n,[.052,0,0]),rC(n,[-.052,-.02,0])]},f=e=>n?-.05:v4(.2,4,t=>Math.max(...d(e,t).map((t,n)=>y4(t,e.sh[n])))-B*H(.97)),p=e=>u(e,f(e)),m=e=>rC(p(e),aC(oC([0,n?-.3:.3,1]),z.shin*.98)),h=e=>c?[[.1,V,l],m(e)]:T2(.13,V,l),g=S4(e),_=e.includes(`dumbbell`),v=T2(.36,x2+U,-.15),y=r4(o,[.03,-.2,-.005]),b=e=>d(e,f(e)),x=e=>g?a4(e,_?[.1,.08,.07]:[.12,.05,.1]):n?v:c?b(e):y,S=e=>C2(n?e?22:45:e?0:22),C=t===`singleFloor`&&!g?{palm:[[-1,0,0],[1,0,0]],wrist:[1.3,1.3],grip:.4}:{grip:g},w=c?[`flat`,`auto`]:[`flat`,`flat`];return J([...e,n?`box`:`mat`],`lying`,`side`,[q(o,{hands:x(o),feet:h(o),...C,nod:S(!0),soles:w}),q(s,{hands:x(s),feet:h(s),...C,nod:S(!1),soles:w})],{palms:`over`,...!g&&n?{elbows:[.3,1,-.6],fingers:[1,0,.25]}:{}})}var ow=[.014,.1,.155],sw=[1,-.4,.25];function cw(e,t){let n=S4(e),r=!e.length&&(t===`split`||t===`reverse`),i=t=>e.includes(`barbell`)?i4(t,[.24,.1,-.08]):n?n4(t,[.12,-1,.02],.96):r?i4(t,ow):p4(t),a=r?{palms:`clasp`,elbows:sw}:e.includes(`dumbbells`)?{palms:`neutral`}:{};if(t===`step`){let t=G(W([0,C4-.008,-.05],-14),`standing`),r=G(W([0,x2+C4-.004,.2],-6),`standing`),o=[.09,x2+V,.24],s=G(W([0,.655,.1],-30),`standing`),c=t=>n||e.length?i(t):n4(t,[.14,-1,.18],.93);return J([...e,`box`],`standing`,`threeQuarter`,[q(t,{hands:c(t),feet:[o,[-.09,V,-.06]],grip:n}),q(s,{hands:c(s),feet:[o,[-.09,.2,.04]],grip:n}),q(r,{hands:c(r),feet:[o,[-.09,x2+V,.2]],grip:n})],a)}if(t===`lateral`){let t=e=>G(W([e,.3,-.1],-36),`standing`),n=t(v4(.1,.5,e=>y4(t(e).hj[1],[-.06,V,0])-y2*H(.985))),r=[n.hj[0][0]+.03,V,.02],i=w4(),a=G(W([n.t.hips[0]*.55,.43,-.03],-14),`standing`),o=e=>i4(e,[.012,.03,.14]),s=[-.06,V,0],c=[`flat`,`flat`];return J(e,`standing`,`front`,[q(i,{hands:o(i),feet:[[.06,V,0],s],soles:c}),q(a,{hands:o(a),feet:[r,s],soles:c}),q(n,{hands:o(n),feet:[r,s],soles:c,knees:[[.15,.55,1],[.15,0,1]],nod:C2(-16)})],{alternate:!0,steps:!0,palms:`clasp`,elbows:[.7,-1,0],tempo:{up:1.5,down:1.3,pause:.4}})}if(t===`cossack`){let t=r3(.3,0),r=e=>G(W([e,.27,-.09],-26),`standing`),i=r(v4(.05,.4,e=>y4(r(e).hj[1],t[1])-y2*H(.985))),a=e=>G(W([0,e,-.01],-5),`standing`),o=a(v4(.35,C4,e=>y4(a(e).hj[0],t[0])-y2*H(.985))),s=e=>i4(e,[.012,.06,.14]),c=[`flat`,`flat`];return J(e,`standing`,`front`,[q(o,{hands:s(o),feet:t,soles:c,grip:n}),q(i,{hands:s(i),feet:t,soles:c,grip:n,knees:[t3(-26,1.6)[0],[.15,0,1]]})],{alternate:!0,palms:`clasp`,elbows:[.7,-1,0],tempo:{up:1.8,down:1.3,pause:.3}})}let o=t===`bulgarian`,s=[.09,V,o?.17:.22],c=o?[-.09,x2+.05,-.32]:[-.09,.09,-.26],l=G(W(o?[0,.28,-.05]:[0,.3,-.03],o?-20:-8),`standing`),u=G(W(o?[0,.485,0]:[0,.45,-.03],o?-14:-5),`standing`),d=o?[...e,`box`]:e;if(t===`walking`){let e=(e,t,n=0)=>G(W([0,e,t],n),`standing`);return J(d,`standing`,`threeQuarter`,[[e(C4,-.2),T2(.09,V,-.22)],[e(.47,-.02,-4),[[.09,V,.2],[-.09,V,-.22]]],[e(.3,-.03,-6),[[.09,V,.2],[-.09,.09,-.25]]],[e(.47,.12,-6),[[.09,V,.2],[-.09,.15,.06]]],[e(C4,.22),T2(.09,V,.2)],[e(.505,.1),[[.09,V,0],[-.09,V,.2]]],[e(.505,-.1),[[.09,V,0],[-.09,V,-.22]]]].map(([e,t])=>q(e,{hands:i(e),feet:t,grip:n})),{...a,cycle:!0,steps:!0,alternate:!0,times:[.6,.75,.5,.4,.45,.45,.45]})}if(t===`reverse`){let e=G(W([0,C4,.07],0),`standing`),t=G(W([0,.46,-.02],-4),`standing`),r=[-.09,.09,-.3],o=G(W([0,.3,-.07],-6),`standing`),s=[.09,V,.15];return J(d,`standing`,`threeQuarter`,[q(o,{hands:i(o),feet:[s,r],grip:n}),q(t,{hands:i(t),feet:[s,[-.09,.16,-.1]],grip:n}),q(e,{hands:i(e),feet:[s,[-.09,V,.12]],grip:n})],a)}if(o){let e=[[.15,0,1],[0,-1,.15]],t=e=>n?n4(e,[.22,-1,.04],.96):i4(e,ow);return J(d,`standing`,`threeQuarter`,[q(l,{hands:t(l),feet:[s,c],grip:n,knees:e}),q(u,{hands:t(u),feet:[s,c],grip:n,knees:e})],n?a:{palms:`clasp`,elbows:sw})}return J(d,`standing`,`threeQuarter`,[q(l,{hands:i(l),feet:[s,c],grip:n}),q(u,{hands:i(u),feet:[s,c],grip:n})],a)}function lw(e){switch(e){case`band`:{let e=u3(),t=[[e.sh[0][0]-.02,U,e.sh[0][2]-.16],[e.sh[1][0]+.02,U,e.sh[1][2]-.16]],n=t=>{let n=e.hj[t],r=n[1]-.035;return[n[0]*1.1,.035,n[2]+Math.sqrt((y2*H(.97))**2-r*r)]},r=t=>{let n=e.hj[t],r=C2(100),i=[n[0]*1.05,.045,n[2]+z.thigh*.98];return[i[0],i[1]+z.shin*.97*Math.sin(r),i[2]+z.shin*.97*Math.cos(r)]};return J([`bandDoor`,`mat`],`prone`,`side`,[q(e,{hands:t,feet:[n(0),n(1)],soles:[`pointed`,`pointed`]}),q(e,{hands:t,feet:[r(0),r(1)],soles:[`flexed`,`flexed`]})],{bandTo:`feet`})}case`seated`:{let e=i3(-2),t=a4(e,[.14,.05,.03]);return J([`machine`],`seated`,`side`,[q(e,{hands:t,feet:[s4(e,0,[0,-.05,1],.97),s4(e,1,[0,-.05,1],.97)],soles:[`flexed`,`flexed`],grip:1}),q(e,{hands:t,feet:[s4(e,0,[0,-1.1,.6],.6),s4(e,1,[0,-1.1,.6],.6)],soles:[`flexed`,`flexed`],grip:1})])}case`slider`:{let e=[0,.035,-.16],t=t=>G(m4(e,t,`lying`),`lying`),n=e=>t(v4(90,170,n=>t(n).t.hips[1]-e)),r=n(.15),i=n(.205),a=r4(r,[.05,-.24,0]).map(e=>[e[0],U,e[2]]),o=(e,t)=>T2(.08,V,e.hj[0][2]+Math.sqrt((y2*H(t))**2-(e.hj[0][1]-V)**2)),s={hands:a,elbows:[[1,-.2,0],[1,-.2,0]],soles:[`flexed`,`flexed`]};return J([],`lying`,`side`,[q(r,{...s,feet:o(r,.95),nod:.25}),q(i,{...s,feet:o(i,.62),nod:.5})],{tempo:{up:1.4,down:2.2,pause:.4}})}case`nordic`:{let e=e=>{let t=C2(e);return G(W(iC([0,.03+z.thigh*Math.cos(t),z.thigh*Math.sin(t)],[0,.013,0]),-e),`kneeling`)},t=e(0),n=e(76),r=T2(.08,.05,-.235),i=e=>[n.sh[e][0]+(e?-.04:.04),U,n.sh[e][2]+.06],a=[`pointed`,`pointed`];return J([`mat`,`heelPad`],`kneeling`,`side`,[q(n,{hands:[i(0),i(1)],feet:r,soles:a,nod:C2(-20)}),q(t,{hands:i4(t,[.12,.04,.2]),feet:r,soles:a})],{tempo:{up:1.5,down:4,pause:.4},elbows:[.3,-1,-.3]})}default:{let e=G(W([0,.32,.05],90),`prone`),t=n4(e,[.12,-1,-.12],.45);return J([`benchFlat`,`machine`],`prone`,`side`,[q(e,{hands:t,feet:[o4(e,0,[0,0,1],.97),o4(e,1,[0,0,1],.97)],grip:1}),q(e,{hands:t,feet:[o4(e,0,[0,1.2,.62],.62),o4(e,1,[0,1.2,.62],.62)],grip:1})])}}}function uw(e,t){let n=S4(e),r=.06;if(t===`seated`){let t=i3(-10),n=[rC(t.hj[0],[.03,.08,.13]),rC(t.hj[1],[-.03,.08,.13])];return J([...e,`machine`],`seated`,`side`,[q(t,{hands:n,feet:T2(.1,V,.25),grip:1}),q(t,{hands:n,feet:T2(.1,V+r,.25),grip:1})])}let i=w4(),a=G(W([0,C4+r,0],0),`standing`),o=r=>t===`single`?[t4(r,0,[.25,.1,1],.95),n?t4(r,1,[.1,-1,.05],.96):p4(r)[1]]:e.includes(`machine`)?r4(r,[.12,.02,0]):K(r,[.1,-1,.05],.96),s=(e,n)=>t===`single`?[[.08,n,-.02],s4(e,1,[.06,-1,-.6],.87)]:r3(.09,-.02,n);return J(t===`single`?[...e,`post`]:e,`standing`,`side`,[q(i,{hands:o(i),feet:s(i,V),grip:1}),q(a,{hands:o(a),feet:s(a,V+r),grip:1})],t===`single`?{palms:`neutral`,handle:[0,1,0],...n?{}:{free:1}}:e.includes(`dumbbells`)?{palms:`neutral`}:{})}var dw={up:.55,down:.55,pause:0};function fw(e){let t=w4();if(e===`front`){let e=[t4(t,0,[1,-.1,.1],.95),p4(t)[1]];return J([`wall`],`standing`,`side`,[q(t,{hands:e,feet:[[.08,V,0],o4(t,1,[0,-.85,-.5],.96)],soles:[`flat`,`flexed`]}),q(t,{hands:e,feet:[[.08,V,0],o4(t,1,[0,-.15,1],.96)],soles:[`flat`,`flexed`]})],{tempo:dw,mirrored:!0,wallAt:{p:[e[0][0]+.015,0,0],n:[1,0,0]}})}let n=K(t,[0,-.2,1],.92);return J([`wall`],`standing`,`rear`,[q(t,{hands:n,feet:[[.08,V,0],o4(t,1,[-.42,-.88,.22],.94)],soles:[`flat`,`flexed`]}),q(t,{hands:n,feet:[[.08,V,0],o4(t,1,[.6,-.8,.05],.96)],soles:[`flat`,`flexed`]})],{tempo:dw,wallAt:{p:[0,0,n[0][2]+.015],n:[0,0,1]}})}function pw(e){if(e===`lateralWalk`){let e=e=>G(W([e,.44,-.06],-26),`standing`),t=-.02,n=(n,r)=>{let i=e((n+r)/2);return q(i,{hands:i4(i,ow),feet:[[n,V,t],[r,V,t]],...n3(-26,n-r>.3?3:1.8)})};return J([`bandThighs`],`standing`,`front`,[n(-.06999999999999999,-.29),n(.11,-.29),n(.11,-.06999999999999999),n(.29,-.06999999999999999),n(.29,.11),n(.29,-.06999999999999999),n(.11,-.06999999999999999),n(.11,-.29)],{cycle:!0,steps:!0,times:[.55,.55,.55,.55,.55,.55,.55,.55],palms:`clasp`,elbows:sw})}if(e===`tandem`){let e=.15,t=(e,t)=>{let n=G(W([0,C4,(e+t)/2],0),`standing`);return q(n,{hands:K(n,[1,-.35,0],.95),feet:[[.035,V,e],[-.035,V,t]]})};return J([],`standing`,`threeQuarter`,[t(-.075,-1.5*e),t(-.075,e/2),t(1.5*e,e/2),t(-.075,e/2)],{cycle:!0,steps:!0,times:[1,1,1,1]})}let t=[.055,V,0],n=(e,n,r,i,a,o)=>{let s=G(W([.035,e,n],r),`standing`);return q(s,{hands:p4(s),feet:[t,i.length===3?i:((e,t)=>{let n=a===`toes`?b2:V,r=Math.sqrt((y2*H(.95))**2-(s.hj[1][1]-n)**2);return[s.hj[1][0]+e*r,n,s.hj[1][2]+t*r]})(...i)],soles:[`flat`,a],knees:[[.1,0,1],o]})},r=n(.515,0,0,[-.045,.13,-.03],`auto`,[0,0,1]);return J([],`standing`,`threeQuarter`,[r,n(.465,-.03,-5,[.05,1],`flat`,[0,.2,1]),r,n(.465,-.015,-5,[-1,.05],`flat`,[-.3,0,1]),r,n(.47,.01,-12,[0,-1],`toes`,[0,-.3,1])],{cycle:!0,times:[.8,.8,.8,.8,.8,.8]})}function mw(e){if(e===`hangingKnee`){let e=SC(.2,.96,4),t=SC(.2,.96,10),n=(e,t)=>rC(rC(e.hj[t],aC(e.fwd,z.thigh*.98)),aC(e.up,-z.shin*.95));return J([`pullupBar`],`hanging`,`side`,[q(e.r,{hands:e.hands,feet:CC(e.r),grip:1}),q(t.r,{hands:t.hands,feet:[n(t.r,0),n(t.r,1)],grip:1,knees:[[0,.3,1],[0,.3,1]]})])}if(e===`hanging`){let e=SC(.2,.96,4),t=SC(.2,.96,12);return J([`pullupBar`],`hanging`,`side`,[q(e.r,{hands:e.hands,feet:CC(e.r),grip:1}),q(t.r,{hands:t.hands,feet:[o4(t.r,0,[0,-.05,1],.96),o4(t.r,1,[0,-.05,1],.96)],grip:1})])}let t=l3(.1),n=r4(t,[.04,-.21,-.005]);if(e===`reverse`){let e=G(W([0,.16,.06],112),`lying`);return J([`mat`],`lying`,`side`,[q(t,{hands:n,feet:[o4(t,0,[0,.25,.97],.72),o4(t,1,[0,.25,.97],.72)]}),q(e,{hands:n,feet:[o4(e,0,[0,1,-.3],.6),o4(e,1,[0,1,-.3],.6)],bend:.4})])}return J([`mat`],`lying`,`side`,[q(t,{hands:n,feet:[o4(t,0,[0,-.06,1],.97),o4(t,1,[0,-.06,1],.97)]}),q(t,{hands:n,feet:[o4(t,0,[0,1,.1],.96),o4(t,1,[0,1,.1],.96)]})])}function hw(e){if(e===`side`||e===`copenhagen`){let t=[0,-1,0],n=e===`copenhagen`,r=[0,n?x2+.07:.06,.42],i=G(_4(r,v4(-20,60,e=>G(_4(r,e,`prone`,t),`prone`,t).sh[0][1]-(.03+z.upperArm*.98)),`prone`,t),`prone`,t),a=i.sh[0],o=[a[0]+z.foreArm*.99,U,a[2]],s=n?[[.04,.1,.3],[.12,r[1],.42]]:[[0,.05,.42],[0,.108,.42]];return J(n?[`box`,`mat`]:[`mat`],`prone`,`side`,[q(i,{hands:[o,rC(i.t.hips,[.035,.125,-.03])],feet:s,soles:[`flexed`,`flexed`],toes:[[1,0,0],[1,0,0]],elbows:[[r2.dot(i.out[0],[0,-1,0]),-i.up[1],-i.fwd[1]],[1,0,0]]})],{hold:!0,left:t})}let t=[0,b2,.42],n=e===`longLever`?.07:0,r=G(_4(t,v4(-20,60,e=>G(_4(t,e,`prone`),`prone`).sh[0][1]-(.03+z.upperArm*(n?.9:.98))),`prone`),`prone`),i=[[r.sh[0][0]-.03,U,r.sh[0][2]-.12-n],[r.sh[1][0]+.03,U,r.sh[1][2]-.12-n]],a=n?{nod:-.25,shrug:-.01}:{};return J([`mat`],`prone`,`side`,[q(r,{hands:i,feet:T2(.07,b2,.42),...a})],{hold:!0,elbows:[.1,-.2,1]})}function gw(e){let t=(e,t,n,r=-32)=>G(W([e,t,n-.1],r),`standing`),n=e=>n4(e,[.06,-.85,-.5],.96),r=e=>K(e,[.15,1,.15],.96),i=(e,t,n=V)=>[[e+.11,n,t-.01],[e-.11,n,t-.01]],a=t(0,.37,0),o=n3(-32),s=w4(),c=e=>K(e,[.12,-1,.02],.97),l={soles:[`pointed`,`pointed`]},u={soles:[`toes`,`toes`]},d=(e=0,t=-4,n=[.12,.45,1])=>{let r=G(W([0,.555,e],t),`standing`);return q(r,{hands:K(r,n,.96),feet:i(0,e+.01,V+.035),...u})},f=(e=0,n=0)=>{let r=t(0,.42+n,e+.06,-22);return q(r,{hands:K(r,[.15,-.1,1],.95),feet:i(0,e,V+n),...n3(-22)})};switch(e){case`squatJump`:{let e=G(W([0,C4+.12,0],0),`standing`);return J([],`standing`,`threeQuarter`,[q(a,{hands:n(a),feet:i(0,0),...o}),d(),q(e,{hands:r(e),feet:i(0,0,V+.12),...l}),d(0,-4,[.15,.4,1]),f(),q(s,{hands:c(s),feet:i(0,0)})],{cycle:!0,times:[.2,.2,.2,.15,.55,.55]})}case`tuckJump`:{let e=G(W([0,.66,.02],-12),`standing`),t=C2(22),r=n=>rC(e.hj[n],[0,z.thigh*Math.sin(t),z.thigh*Math.cos(t)]),u=[0,1].map(e=>rC(r(e),aC(oC([0,-1,0]),z.shin*.98))),p=[0,1].map(e=>rC(r(e),[0,.045,.02])),m=G(W([0,.6,0],-2),`standing`);return J([],`standing`,`threeQuarter`,[q(a,{hands:n(a),feet:i(0,0),...o}),d(),q(e,{hands:p,feet:u,knees:[[.1,1,1],[.1,1,1]],...l}),q(m,{hands:K(m,[.2,-.3,1],.9),feet:i(0,0,V+.07),...l}),f(),q(s,{hands:c(s),feet:i(0,0)})],{cycle:!0,times:[.2,.22,.14,.12,.55,.55]})}case`boxJump`:{let e=G(W([0,.68,.16],-14),`standing`),r=[rC(e.hj[0],[.01,-.27,.03]),rC(e.hj[1],[-.01,-.27,.03])],u=t(0,.37+x2,.3,-28),f=G(W([0,C4+x2,.3],0),`standing`),p=x2+V,m=G(W([0,.72,.27],-6),`standing`),h=G(W([0,.5,.12],-8),`standing`),g=G(W([0,.52,-.04],-4),`standing`);return J([`box`],`standing`,`threeQuarter`,[q(s,{hands:c(s),feet:i(0,0)}),q(a,{hands:n(a),feet:i(0,0),...o}),d(.03,-8),q(e,{hands:K(e,[.15,.3,1],.95),feet:r,knees:[[.1,.6,1],[.1,.6,1]],...l}),q(u,{hands:K(u,[.15,-.2,1],.95),feet:i(0,.3,p),...o}),q(f,{hands:c(f),feet:i(0,.3,p)}),q(m,{hands:c(m),feet:[[.11,V+.3,.05],[-.11,p,.29]]}),q(h,{hands:c(h),feet:[[.11,V,-.01],[-.11,p,.29]]}),q(g,{hands:c(g),feet:[[.11,V,-.01],[-.11,.3,.1]]})],{cycle:!0,times:[.5,.2,.2,.2,.55,.4,.35,.4,.35]})}case`broadJump`:{let e=.95,r=G(W([0,.46,.14],-45),`standing`),d=i(0,.01,V+.035),f=G(W([0,.6,.5],-22),`standing`),p=[.1,.5,1],m=[o4(f,0,[0,-.55,.85],.62),o4(f,1,[0,-.55,.85],.62)],h=t(0,.35,.9099999999999999,-38),g=G(W([0,C4,.97],0),`standing`),_=(e,t,n)=>{let r=G(W([0,.49,e],0),`standing`);return q(r,{hands:c(r),feet:[[.11,V,t],[-.11,V,n]]})};return J([],`standing`,`side`,[q(s,{hands:c(s),feet:i(0,0)}),q(a,{hands:n(a),feet:i(0,0),...o}),q(r,{hands:K(r,[.15,.9,1],.96),feet:d,...u,knees:t3(-45,1.3)}),q(f,{hands:K(f,[.15,.3,1],.96),feet:m,knees:[p,p],...l}),q(h,{hands:K(h,[.15,-.1,1],.95),feet:i(0,e),...n3(-38)}),q(g,{hands:c(g),feet:i(0,e)}),_(e*.8,e*.62,.94),_(e*.48,e*.62,e*.32),_(e*.16,-.01,e*.32)],{cycle:!0,steps:!0,times:[.45,.2,.2,.25,.55,.4,.42,.42,.42]})}case`bounds`:{let e=G(W([.07,.38,-.08],-30,8),`standing`),t=G(W([-.15,.58,-.02],-12,-6),`standing`),n=G(W([-.15,.58,-.02],-12,6),`standing`),r=G(W([-.37,.38,-.08],-30,-8),`standing`),i=e=>K(e,[.05,-.15,1],.88),a=q(e,{hands:n4(e,[.3,-.85,-.5],.96),feet:[[.1,V,0],o4(e,1,[.35,-.7,-.3],.62)],knees:[t3(-30,1.6)[0],[.15,0,1]]}),o=q(r,{hands:n4(r,[.3,-.85,-.5],.96),feet:[o4(r,0,[.35,-.7,-.3],.62),[-.42,V,0]],knees:[[.15,0,1],t3(-30,1.6)[1]]});return J([],`standing`,`front`,[a,a,q(t,{hands:i(t),feet:[o4(t,0,[.1,-1,-.1],.8),o4(t,1,[.1,-1,0],.9)],...l}),o,o,q(n,{hands:i(n),feet:[o4(n,0,[.1,-1,0],.9),o4(n,1,[.1,-1,-.1],.8)],...l})],{cycle:!0,times:[.3,.28,.24,.3,.28,.24]})}case`hops`:{let e=G(W([.02,.4,-.08],-26),`standing`),t=G(W([.02,.64,-.01],-10),`standing`);return J([],`standing`,`side`,[q(e,{hands:n(e),feet:[[.08,V,0],o4(e,1,[0,-.6,-.6],.6)],soles:[`flat`,`auto`]}),q(t,{hands:K(t,[.15,.4,1],.95),feet:[o4(t,0,[0,-1,-.05],.95),o4(t,1,[0,-.6,-.6],.6)],...l})],{cycle:!0,times:[.32,.3]})}case`splitJump`:{let e=G(W([0,.32,-.03],-6),`standing`),t=G(W([0,.58,-.02],-2),`standing`),n=K(e,[.3,-.6,.6],.9),r=e=>q(e,{hands:K(e,[.25,-.1,1],.9),feet:[o4(e,0,[0,-1,.05],.9),o4(e,1,[0,-1,.05],.9)],...l});return J([],`standing`,`threeQuarter`,[q(e,{hands:n,feet:[[.09,V,.22],[-.09,.1,-.26]]}),r(t),q(e,{hands:n,feet:[[.09,.1,-.26],[-.09,V,.22]]}),r(t)],{cycle:!0,times:[.3,.26,.3,.26]})}case`kneelingJump`:{let e=d3(0,-4),t=d3(-28,-30),r=G(W([0,.27,-.06],-24),`kneeling`),a=[[.11,.075,-.13],[-.11,.075,-.13]],o=G(W([0,.34,-.15],-34),`kneeling`),s=G(W([0,C4,-.04],0),`kneeling`),l=G(W([0,.34,-.1],-4),`kneeling`),u=[-.09,.05,-.25],d={soles:[`pointed`,`pointed`]};return J([`mat`],`kneeling`,`side`,[q(e,{hands:c(e),feet:f3,...d}),q(t,{hands:n(t),feet:f3,...d}),q(r,{hands:K(r,[.15,.3,1],.95),feet:a,knees:[[.1,.3,1],[.1,.3,1]]}),q(o,{hands:K(o,[.15,0,1],.95),feet:i(0,-.04),soles:[`flat`,`flat`],...n3(-34)}),q(s,{hands:c(s),feet:i(0,-.04),soles:[`flat`,`flat`]}),q(l,{hands:c(l),feet:[i(0,-.04)[0],u],soles:[`flat`,`pointed`]})],{cycle:!0,steps:!0,times:[.55,.2,.18,.6,.7,.75]})}case`trapBarJump`:{let e=(e,t,n=V)=>T2(.085,n,t-.01),n=G(W([0,C4+.1,0],-2),`standing`),r=e=>n4(e,[.25,-1,0],.96),i=G(W([0,.555,0],-2),`standing`),o=t(0,.43,.06,-22);return J([`trapbar`],`standing`,`side`,[q(a,{hands:r(a),feet:e(0,0),grip:1,...n3(-32,.2)}),q(i,{hands:r(i),feet:e(0,.01,V+.035),grip:1,...u}),q(n,{hands:r(n),feet:e(0,0,V+.1),grip:1,...l}),q(i,{hands:r(i),feet:e(0,.01,V+.035),grip:1,...u}),q(o,{hands:r(o),feet:e(0,0),grip:1,...n3(-22,.2)}),q(s,{hands:r(s),feet:e(0,0),grip:1})],{palms:`neutral`,cycle:!0,times:[.2,.2,.2,.15,.55,.6]})}case`chestPass`:{let e=G(W([0,.47,-.03],-12),`standing`),t=G(W([0,.45,-.05],-14),`standing`),n=G(W([0,.54,.04],-16),`standing`),r=r3(.14,-.01),i=r3(.14,0,V+.035),a=[0,.62,1.45],o=e=>i4(e,[.06,.06,.13]),s=K(n,[-.3,.1,1],.97);return J([`medball`],`standing`,`side`,[q(e,{hands:o(e),feet:r,grip:.6,release:0,item:a}),q(t,{hands:o(t),feet:r,grip:.6,release:0,item:a,...n3(-14)}),q(n,{hands:s,feet:i,...u,grip:.3,release:0,item:a}),q(n,{hands:s,feet:i,...u,grip:.1,release:1,item:a}),q(e,{hands:K(e,[-.3,.05,1],.9),feet:r,grip:.4,release:.6,item:a}),q(e,{hands:o(e),feet:r,grip:.6,release:0,item:a})],{palms:`neutral`,cycle:!0,times:[.3,.22,.2,.55,.4,.15]})}case`rotational`:{let e=r3(.17,-.01),t=G(W([0,.48,-.02],-8,0,.15),`standing`),n=G(W([0,.47,-.03],-10,0,.7),`standing`),r=G(W([0,.49,-.01],-4,0,-.7),`standing`),i=[-1.4,.6,.25],a=[[.17,V+.03,-.01],e[1]],o={soles:[`toes`,`flat`],toes:[[-.45,0,.9],[0,0,1]]},s=[t4(r,0,[-.35,0,1],.96),t4(r,1,[-.35,0,1],.96)];return J([`medball`],`standing`,`front`,[q(t,{hands:i4(t,[.05,.02,.15]),feet:e,grip:.6,release:0,item:i}),q(n,{hands:[t4(n,0,[.2,-.6,.6],.9),t4(n,1,[-.5,-.6,.6],.9)],feet:e,grip:.6,release:0,item:i}),q(r,{hands:s,feet:a,...o,grip:.3,release:0,item:i}),q(r,{hands:s,feet:a,...o,grip:.1,release:1,item:i}),q(t,{hands:K(t,[-.3,0,1],.9),feet:e,grip:.4,release:.6,item:i})],{palms:`neutral`,cycle:!0,times:[.45,.25,.2,.55,.4]})}case`slam`:{let e=G(W([0,C4+.03,0],6),`standing`),t=G(W([0,.47,-.05],-22),`standing`),n=G(W([0,.36,-.16],-58),`standing`),r=G(W([0,.33,-.17],-62),`standing`),i=G(W([0,.505,0],-2),`standing`),a=r3(.13,0),o=[0,.06,.1],s=n4(r,[-.3,-1,.3],.96),c={feet:r3(.13,0,V+.03),soles:[`toes`,`toes`]};return J([`medball`],`standing`,`side`,[q(e,{hands:K(e,[-.3,1,.15],.96),...c,grip:.6,release:0,item:o}),q(e,{hands:K(e,[-.3,1,.15],.96),...c,grip:.6,release:0,item:o}),q(t,{hands:K(t,[-.3,-.3,1],.96),feet:a,grip:.4,release:0,item:o,...n3(-22)}),q(n,{hands:n4(n,[-.3,-1,.3],.96),feet:a,grip:.1,release:1,item:o,...n3(-58)}),q(r,{hands:s,feet:a,grip:.6,release:0,item:o,nod:C2(-14),...n3(-62)}),q(i,{hands:K(i,[-.3,.2,1],.78),feet:a,grip:.6,release:0,item:o})],{palms:`neutral`,cycle:!0,times:[.3,.2,.15,.4,.5,.5]})}case`snatch`:{let e=r3(.13,0),t=G(W([0,.38,-.14],-55),`standing`),n=G(W([0,.535,0],0),`standing`),r=G(W([0,C4,0],-2),`standing`),i={feet:r3(.13,0,V+.03),soles:[`toes`,`toes`]},a=q(r,{hands:[t4(r,0,[.1,1,.02],.96),p4(r)[1]],feet:e,grip:1});return J([`dumbbell`],`standing`,`side`,[q(t,{hands:[n4(t,[-.4,-1,.1],.96)[0],a4(t,[.1,.1,.1])[1]],feet:e,grip:1,nod:C2(-14),...n3(-55)}),q(n,{hands:[r4(n,[.06,0,.08])[0],p4(n)[1]],...i,grip:1}),a,a,q(r,{hands:[r4(r,[.03,.02,.1])[0],p4(r)[1]],feet:e,grip:1})],{elbows:[1,.2,-.2],held:0,cycle:!0,times:[.3,.3,.45,.7,.9]})}}}var{add:_w,sub:vw,scale:yw,norm:bw}=r2,xw=(e,t)=>_w(e,t),Sw=[`mat`],Cw=(e,t)=>vw(e,[t?-z.hip[0]:z.hip[0],z.hip[1],z.hip[2]]),ww=(e,t)=>_w(e,[t?-z.hip[0]:z.hip[0],z.hip[1],z.hip[2]]);function Tw(e,t,n,r=.98){let i=Math.sqrt(Math.max(0,(y2*H(r))**2-(e[1]-t)**2)),a=Math.hypot(n[0],n[1])||1;return[e[0]+n[0]/a*i,t,e[2]+n[1]/a*i]}function Ew(e,t,n){let r=t*Math.PI/180,i=xw(e,[0,z.shin,0]),a=Math.hypot(n[0],n[1]);return xw(i,[n[0]/a*z.thigh*Math.cos(r),z.thigh*Math.sin(r),n[1]/a*z.thigh*Math.cos(r)])}var eT=(e,t,n)=>[r2.dot(n,e.out[t]),r2.dot(n,e.up),r2.dot(n,e.fwd)],tT=(e,t)=>{let n=[0,-t,0],r=e.hands&&e.hands.map(e=>e[1]>.1?xw(e,n):e);return{...e,hips:xw(e.hips,n),chest:xw(e.chest,n),head:e.head&&xw(e.head,n),hands:r}};function nT(e,t,n,r=.995){let i=n=>{let r=m2(e,{kit:[],start:t,camera:`side`,frames:[]},n);return r.swapped?[r.shoulders[1],r.shoulders[0]]:r.shoulders},a=i(z),o=i(r8),s=bw(vw(e.chest,e.hips)),c=(r8.upperArm+r8.foreArm)*1.05;return[0,1].map(t=>{if(!n[t])return e.hands[t];let i=bw(n[t]),l=vw(a[t],o[t]),u=r2.dot(i,l),d=-u+Math.sqrt(Math.max(0,u*u-r2.dot(l,l)+c*c));return _w(_w(a[t],yw(s,l2(r2.dot(i,s),1))),yw(i,Math.min(B*H(r),d)))})}var rT=[.08,1,.03],iT=e=>[E2(e,0,rT),E2(e,1,rT)],aT=e=>{let t=_w(e.chest,_w(yw(e.fwd,.12),yw(e.up,-.01)));return[xw(t,[.012,0,0]),xw(t,[-.012,0,0])]},oT=[0,0,1],sT=[bw([-.26,0,.97]),[-1,0,0]];function cT(e){let t=[-e.width,V,.3],n=Cw(Ew(t,e.deg,[0,-1]),1),r=ww(n,0),i=Tw(r,e.backY,[e.width-r[0],-1]),a=G(W(n,e.torsoDeg??0),`standing`),o=q(a,{feet:[i,t],soles:[e.back,`flat`],bend:e.bend,toes:e.toes});return{...o,hands:nT(o,`standing`,iT(a))}}var lT=()=>{let e=cT({deg:12,backY:.105,width:.075,back:`toes`,torsoDeg:3});return h3([...Sw],`standing`,`side`,e,tT(e,.012))},uT=()=>{let e=cT({deg:14,backY:V,width:.095,back:`flat`,torsoDeg:6,bend:-.12,toes:[bw([.7,0,.7]),oT]});return h3([...Sw],`standing`,`threeQuarter`,e,tT(e,.012))};function dT(e,t,n=0){let r=[-t,V,.01],i=vw(Ew(r,e,[1,0]),vw(G(W([0,.4,0],0,n),`standing`).hj[1],[0,.4,0])),a=G(W(i,0,n),`standing`);return{hips:i,r:a,feet:[Tw(a.hj[0],V,[1,-.11]),r]}}var fT=()=>{let{r:e,feet:t}=dT(15,.272),n=q(e,{feet:t,soles:[`flat`,`flat`],toes:sT,knees:[[.15,0,1],[1,0,0]],look:-1.25,elbows:[[0,.2,-1],[0,.2,-1]]}),r={...n,hands:nT(n,`standing`,[E2(e,0,[1,0,0]),E2(e,1,[1,0,0])])};return h3([...Sw],`standing`,`front`,r,tT(r,.012))},pT=()=>{let{r:e,feet:t}=dT(6,.3,-58),n=xw(_w(yw(_w(t[1],[0,z.shin,0]),.65),yw(e.hj[1],.35)),[0,.045,.04]),r=bw(vw(e.sh[0],t[0])),i=bw([r[0],r[1]*.72,r[2]]),a=q(e,{hands:[n,n],feet:t,soles:[`flat`,`flat`],toes:sT,knees:[[.15,0,1],eT(e,1,[-1,0,.1])],elbows:[eT(e,0,[0,.3,-1]),eT(e,1,[-1,-.4,.2])],lean:-.1,look:.5,palm:[[-.4,-1,0],[0,-1,0]]}),o={...a,hands:nT(a,`standing`,[i,null])};return h3([...Sw],`standing`,`front`,o,tT(o,.01))};function mT(e){let t=[[.36,V,-.03],[-.4,V,.01]],n=(n,r)=>{let i=G(W([n,r,0],0,e),`standing`);return[Math.hypot(...vw(t[0],i.hj[0])),Math.hypot(...vw(t[1],i.hj[1]))]},r=0,i=.45;for(let e=0;e<4;e++)r=v4(-.15,.2,e=>{let t=n(e,i);return t[1]-t[0]}),i=v4(.3,.55,e=>Math.max(...n(r,e))-y2*H(.985));return{r:G(W([r,i,0],0,e),`standing`),feet:t}}var hT=()=>{let{r:e,feet:t}=mT(-60),n=_w(t[1],[0,z.shin,0]),r=e=>xw(_w(yw(t[1],1-e),yw(n,e)),[0,0,.015]),i=r(v4(.15,1,t=>B*H(.95)-Math.hypot(...vw(r(t),e.sh[1])))),a=q(e,{hands:[i,i],feet:t,soles:[`flat`,`flat`],toes:sT,lean:-.12,look:-.35,tilt:.2}),o={...a,hands:nT(a,`standing`,[[0,1,0],null])};return h3([...Sw],`standing`,`front`,o)},gT=()=>{let e=G(W([0,.37,-.13],-32),`standing`),t=q(e,{feet:[[.05,V,.02],[-.05,V,.02]],soles:[`flat`,`flat`],nod:-.25}),n={...t,hands:nT(t,`standing`,[E2(e,0,[.08,1,.12]),E2(e,1,[.08,1,.12])])};return h3([...Sw],`standing`,`side`,n,tT(n,.012))},_T=()=>{let e=G(W([.025,C4,0],0),`standing`),t=q(e,{hands:aT(e),feet:[[.075,V,0],[.012,.425,.012]],soles:[`flat`,`auto`],knees:[[.15,0,1],[1,-.5,.15]]});return h3([...Sw],`standing`,`front`,t,void 0,{palms:`together`,elbows:[.6,-1,.1]})},vT=()=>{let e=G(W([0,.19,-.06],-12),`standing`),t=q(e,{hands:aT(e),feet:[[.19,V,.06],[-.19,V,.06]],soles:[`flat`,`flat`],toes:[bw([.6,0,.8]),bw([-.6,0,.8])],knees:[[1,.2,.8],[1,.2,.8]]});return h3([...Sw],`standing`,`front`,t,tT(t,.008),{palms:`together`,elbows:[1,-.35,.2]})},yT=()=>{let e=[[.32,V,0],[-.32,V,0]],t=G(W([0,v4(.3,.55,t=>Math.hypot(...vw(e[0],G(W([0,t,-.05],-140),`standing`).hj[0]))-y2*H(.98)),-.05],-140),`standing`),n=q(t,{hands:[[t.sh[0][0]*1.15,U,t.sh[0][2]+.03],[t.sh[1][0]*1.15,U,t.sh[1][2]+.03]],feet:e,soles:[`flat`,`flat`],bend:.3,nod:.3,knees:T4(-140,0),elbows:[[.15,-1,0],[.15,-1,0]]});return h3([...Sw],`standing`,`threeQuarter`,n,tT(n,.01))},bT=()=>{let e=e=>{let t=G(W([.012*e,.5,-.055],-140,6*e),`standing`),n=(t.sh[0][0]+t.sh[1][0])/2,r=(t.sh[0][1]+t.sh[1][1])/2,i=[[n-.052,r-.172,t.sh[0][2]+.03],[n+.052,r-.172,t.sh[1][2]-.005]],a=e=>eT(t,e,[0,-1,0]);return q(t,{hands:i,feet:[[.08,V,0],[-.08,V,0]],soles:[`flat`,`flat`],bend:.3,nod:.25,grip:.35,elbows:[a(0),a(1)],knees:T4(-140)})};return J([...Sw],`standing`,`side`,[e(1),e(-1)],{tempo:{up:2.4,down:2.4,pause:.3}})},xT=()=>{let e=q(G(W([0,C4,0],0),`standing`),{retract:-.03,hands:[[-.02,.91,.165],[.012,.915,.185]],feet:[[.09,V,-.02],[-.09,V,-.02]],soles:[`flat`,`flat`],elbows:[[-1,-1.2,.6],[-1,-.8,.8]]});return h3([...Sw],`standing`,`threeQuarter`,e,void 0,{palms:`together`})},ST=()=>{let e=q(G(W([0,C4,0],0),`standing`),{hands:[[.015,.715,-.115],[-.01,.81,-.12]],feet:[[.09,V,-.02],[-.09,V,-.02]],soles:[`flat`,`flat`],elbows:[[.3,-1,-.2],[.3,1,-.1]],grip:.4,palm:[[0,0,-1],[0,0,1]]});return h3([...Sw],`standing`,`rear`,e)};function CT(e,t,n){let r=m2(e,{kit:[],start:t,camera:`side`,frames:[],left:n}),i=e=>r.swapped?[e[1],e[0]]:e;return{sh:i(r.shoulders),hj:i(r.hipJoints),p:r}}function wT(e,t,n,r,i=U){let a=(B*H(n))**2-(e[1]-i)**2-(t-e[0])**2;return[t,i,e[2]+r*Math.sqrt(Math.max(0,a))]}var TT=(e,t)=>({...e,hips:xw(e.hips,t),chest:xw(e.chest,t),head:e.head&&xw(e.head,t)}),ET=[`pointed`,`pointed`],eE=e=>[Tw(e[0],.035,[.02,1],.97),Tw(e[1],.035,[-.02,1],.97)],tE=()=>{let e=e=>G(W([0,e,.12],149),`quadruped`),t=(e,t)=>_w(e.sh[t],yw(bw(vw(e.sh[t],e.hj[t])),B*H(.993)+l2(1,1))),n=e(v4(.2,.7,n=>t(e(n),0)[1]-U)),r=[Tw(n.hj[0],.06,[.09-n.hj[0][0],1],.995),Tw(n.hj[1],.06,[-.09-n.hj[1][0],1],.995)],i=q(n,{hands:[t(n,0),t(n,1)],feet:r,soles:[`flat`,`flat`],toes:[[0,0,-1],[0,0,-1]],nod:-.2});return h3([...Sw],`quadruped`,`side`,i,TT(i,[0,.004,0]))},nE=()=>{let e=G(W([0,.118,-.2],-96),`kneeling`),t=q(e,{soles:ET,bend:.6,nod:.22}),{sh:n,hj:r,p:i}=CT(t,`kneeling`),a=e=>_w(e,yw(i.upper.up,l2(1,1))),o=[[.04,.035,r[0][2]-.045],[-.04,.035,r[1][2]-.045]],s={...t,feet:o,knees:[eT(e,0,[.42,-.35,1]),eT(e,1,[-.42,-.35,1])],hands:[wT(a(n[0]),n[0][0],.99,1),wT(a(n[1]),n[1][0],.99,1)],elbows:[[1,0,-.3],[1,0,-.3]]},c=q(G(W([0,.125,-.2],-2),`kneeling`),{feet:o,soles:ET,knees:[[.42,0,1],[.42,0,1]],hands:[[.095,.13,-.03],[-.095,.13,-.03]],palm:[[0,-1,0],[0,-1,0]],elbows:[[.5,-.3,-1],[.5,-.3,-1]]});return h3([...Sw],`kneeling`,`side`,s,{...TT(s,[0,-.004,-.003]),bend:.63},{entry:c})};function rE(e,t,n,r,i,a){let o=G(W(n,e),`prone`),s=q(o,{feet:eE(o.hj),soles:ET,bend:t,nod:a,elbows:i(o)}),{sh:c}=CT(s,`prone`);return{...s,hands:r(c)}}var iE=e=>[eT(e,0,[.25,-.1,1]),eT(e,1,[-.25,-.1,1])],aE=()=>{let e=e=>[[e[0][0]+.03,U,e[0][2]+.03],[e[1][0]-.03,U,e[1][2]+.03]],t=rE(75,-.6,[0,.085,.1],e,iE,-.35),n=rE(72,-.68,[0,.085,.1],e,iE,-.4);return h3([...Sw],`prone`,`side`,t,{...n,hands:t.hands})},oE=()=>{let e=rE(v4(55,89,e=>CT(q(G(W([0,.085,.1],e),`prone`),{bend:-.38}),`prone`).sh[0][1]-(.035+z.upperArm)),-.38,[0,.085,.1],e=>[[e[0][0]-.01,U,e[0][2]-z.foreArm*.95],[e[1][0]+.01,U,e[1][2]-z.foreArm*.95]],e=>[eT(e,0,[.05,-1,.15]),eT(e,1,[-.05,-1,.15])],-.4);return h3([...Sw],`prone`,`side`,e)},sE=()=>{let e=-.8,t=.142,n=.13,r=r=>CT(q(G(W([0,t,n],r),`prone`),{bend:e}),`prone`).sh[0][1],i=U+B*H(.99),a=v4(30,85,e=>i-r(e)),o=G(W([0,t,n],a),`prone`),s=q(o,{feet:[Tw(o.hj[0],.035,[.02,1],.995),Tw(o.hj[1],.035,[-.02,1],.995)],soles:ET,bend:e,nod:-.45}),{sh:c}=CT(s,`prone`),l=[[c[0][0]+.02,U,c[0][2]],[c[1][0]-.02,U,c[1][2]]];return h3([...Sw],`prone`,`side`,{...s,hands:l})};function cE(e,t,n,r,i){let a=G(W(e,t),`kneeling`),o=a.hj[0],s=[o[0]+.012,.03,o[2]-Math.sqrt(Math.max(0,z.thigh**2-(o[1]-.03)**2))];return{r:a,knee:s,k:q(a,{feet:[[s[0],.035,s[2]-z.shin*.99],n],soles:[`pointed`,`flat`],knees:[eT(a,0,[0,-1,.15]),i??[.15,0,1]],...r})}}var lE=()=>{let{r:e,k:t}=cE([0,.215,.06],4,[-.085,V,.33],{}),n={...t,bend:-.15},r={...n,hands:nT(n,`kneeling`,iT(e))};return h3([...Sw],`kneeling`,`side`,r,tT(r,.01))},uE=()=>{let e=[0,.2,.04],t=v4(-120,-50,t=>G(W(e,t),`kneeling`).sh[0][1]-(.035+z.upperArm)),{k:n}=cE(e,t,[-.135,V,.34],{bend:.1,nod:-.15}),{sh:r}=CT(n,`kneeling`),i=[[r[0][0]-.05,U,r[0][2]+z.foreArm*.95],[r[1][0]+.03,U,r[1][2]+z.foreArm*.95]],a=G(W(e,t),`kneeling`);return h3([...Sw],`kneeling`,`side`,{...n,hands:i,knees:[n.knees[0],eT(a,1,[-.7,0,1])],elbows:[eT(a,0,[0,-1,-.1]),eT(a,1,[0,-1,-.1])]})},dE=()=>{let e=e=>{let t=G(W([0,.12,0],e),`floorSit`),n=q(t,{feet:[Tw(t.hj[0],.035,[.02,-1],.97),[.07,.045,.2]],soles:[`pointed`,`pointed`],knees:[eT(t,0,[0,-1,0]),eT(t,1,[-1,0,.3])]}),{sh:r}=CT(n,`floorSit`);return{...n,hands:[wT(r[0],r[0][0]+.02,.93,1),wT(r[1],r[1][0]-.02,.93,1)]}},t=e=>CT(q(G(W([0,.12,0],e),`floorSit`),{}),`floorSit`).sh[0][1],n=e=>v4(-95,0,n=>t(n)-(U+B*e)),r=()=>{let e=[0,.03+z.thigh,-.02],t=t=>CT(q(G(W(e,t),`floorSit`),{}),`floorSit`).sh[0][1],n=G(W(e,v4(-120,-60,e=>t(e)-(U+B*H(.97)))),`floorSit`),r=q(n,{feet:[[n.hj[0][0],.045,e[2]-z.shin*.98],[n.hj[1][0],.045,e[2]-z.shin*.98]],soles:ET,knees:[eT(n,0,[0,-1,0]),eT(n,1,[0,-1,0])],nod:-.1}),{sh:i}=CT(r,`floorSit`);return{...r,hands:[[i[0][0],U,i[0][2]],[i[1][0],U,i[1][2]]]}};return h3([...Sw],`floorSit`,`threeQuarter`,e(n(.86)),e(n(.72)),{entry:r()})},fE=()=>{let e=e=>{let t=G(W([.02*e,.085,.1],96),`lying`),n=q(t,{bend:.3}),{sh:r,hj:i}=CT(n,`lying`),a=e=>_w(i[e],yw(bw([e?-.62:.62,.06,-.8]),z.thigh)),o=t=>xw(a(t),[.03*e,z.shin*.985,.02]),s=[o(0),o(1)],c=e=>{let t=t=>xw(_w(yw(a(e),1-t),yw(s[e],t)),[e?-.03:.03,0,-.01]);return t(v4(.2,1,n=>B*H(.97)-Math.hypot(...vw(t(n),r[e]))))},l=[c(0),c(1)];return{...n,hands:l,feet:s,knees:[eT(t,0,[.62,-.3,-.8]),eT(t,1,[-.62,-.3,-.8])],soles:[`flexed`,`flexed`],grip:.8}};return J([...Sw],`lying`,`side`,[e(1),e(-1)],{tempo:{up:1.4,down:1.4,pause:.2},handle:[0,0,1]})},pE=85*Math.PI/180,mE=()=>{let e=[Math.cos(pE),Math.sin(pE),0],t=[0,.1,.1],n=W(t,90),r={hips:t,chest:n.chest,twist:pE,look:1},{sh:i,hj:a,p:o}=CT(r,`lying`,e),s=bw(_w(yw(o.lower.forward,.8),[0,0,-.25])),c=e=>_w(a[e],yw(s,z.thigh)),l=yw(bw(_w([0,0,1],yw(s,.35))),z.shin*.98),u=[_w(c(0),l),_w(c(1),l)],d=e=>[i[e][0]+(e?-1:1)*B*H(.95),U,i[e][2]-.01],f=G(n,`lying`,e),p={...r,head:_w(n.chest,[0,.01,-.16]),hands:[d(0),d(1)],feet:u,knees:[eT(f,0,s),eT(f,1,s)]};return h3([...Sw],`lying`,`high`,p,void 0,{left:e,entry:void 0})},hE=()=>{let e=e=>{let t=G(W([0,.1,-.02],e),`floorSit`),n=[Tw(t.hj[0],.05,[.05-t.hj[0][0],1],.98),Tw(t.hj[1],.05,[-.05-t.hj[1][0],1],.98)],r=q(t,{feet:n,soles:[`flexed`,`flexed`],bend:.35,nod:.25}),{sh:i,hj:a}=CT(r,`floorSit`),o=e=>{let t=_w(yw(a[e],.5),yw(n[e],.5)),r=r=>xw(_w(yw(t,1-r),yw(n[e],r)),[e?-.03:.03,.04,0]);return r(v4(0,1,t=>B*H(.95)-Math.hypot(...vw(r(t),i[e]))))};return{...r,hands:[o(0),o(1)]}};return h3([...Sw],`floorSit`,`side`,e(-55),e(-62))},gE=()=>{let e=[[.09,V,.32],[-.09,V,.32]],t=t=>xw(e[t],[0,z.shin,0]),n=.258,r=G(W([0,n,t(0)[2]-Math.sqrt(z.thigh**2-(t(0)[1]-n-z.hip[1])**2)],125),`lying`),i=q(r,{feet:e,soles:[`flat`,`flat`],nod:.5,knees:[eT(r,0,[.05,1,.2]),eT(r,1,[-.05,1,.2])]}),{sh:a}=CT(i,`lying`),o=[wT(a[0],a[0][0]+.05,.97,1),wT(a[1],a[1][0]-.05,.97,1)],s={...i,hands:o,elbows:[[1,-.2,0],[1,-.2,0]]},c=G(W([0,.075,.04],90),`lying`),l=CT(q(c,{}),`lying`).sh,u=q(c,{feet:e,soles:[`flat`,`flat`],knees:[eT(c,0,[.05,1,.2]),eT(c,1,[-.05,1,.2])],elbows:[[1,-.2,0],[1,-.2,0]],hands:[wT(l[0],l[0][0]+.05,.97,1),wT(l[1],l[1][0]-.05,.97,1)]});return h3([...Sw],`lying`,`side`,s,TT(s,[0,.008,0]),{entry:u})},_E=()=>{let e=G(W([0,.255,.16],125),`quadruped`),t=eT(e,0,[0,-1,-.3]),n=q(e,{feet:[[.08,.035,.41],[-.08,.035,.41]],soles:ET,bend:-.15,nod:-.25,knees:[t,t]}),{sh:r}=CT(n,`quadruped`),i={...n,hands:[xw(wT(r[0],r[0][0]+.02,.97,-1),[0,0,-s2]),xw(wT(r[1],r[1][0]-.02,.97,-1),[0,0,-s2])]};return h3([...Sw],`quadruped`,`side`,i,TT(i,[0,-.006,0]))},vE=()=>{let e=15*Math.PI/180,t=G(W(vw([0,.03+z.thigh*Math.cos(e),z.thigh*Math.sin(e)],[0,z.hip[1],0]),28),`kneeling`),n=q(t,{hands:a4(t,[.07,.04,-.09]),feet:f3,soles:ET,bend:-.7,nod:-.5,elbows:[eT(t,0,[.6,-.3,-1]),eT(t,1,[-.6,-.3,-1])]});return h3([...Sw],`kneeling`,`side`,n,{...n,bend:-.78})},yE=()=>{let e=e=>{let t=G(W([0,.254,0],e),`kneeling`),n=q(t,{feet:[[.07,.035,-.25],Tw(t.hj[1],.062,[-.01,1],.98)],soles:[`pointed`,`flexed`],bend:.12,knees:[eT(t,0,[0,-1,0]),eT(t,1,[0,1,.3])]}),{sh:r}=CT(n,`kneeling`);return{...n,hands:[wT(r[0],.04,.95,1,.07),wT(r[1],-.17,.95,1,.07)]}},t=e=>CT(q(G(W([0,.254,0],e),`kneeling`),{bend:.12}),`kneeling`).sh[0][1],n=e=>v4(-120,-30,n=>t(n)-(.07+B*e));return h3([...Sw],`kneeling`,`side`,e(n(.86)),e(n(.8)))},bE=()=>{let e=xE(),{sh:t}=CT(q(e,{}),`lying`),n=q(e,{feet:[[.052,.06,.37],[-.052,.06,.37]],soles:[`soles`,`soles`],toes:[[-.14,.05,1],[.14,.05,1]],knees:[eT(e,0,[1,.3,.2]),eT(e,1,[-1,.3,.2])],hands:[_w(t[0],yw(bw([.42,0,.91]),B*H(.96))),_w(t[1],yw(bw([-.42,0,.91]),B*H(.96)))],elbows:[[1,0,-.3],[1,0,-.3]]});return h3([...Sw],`lying`,`high`,n)},xE=()=>G(W([0,.075,.1],90),`lying`),SE=()=>{let e=xE(),t=7*Math.PI/180,n=(e,n)=>[n,e[1]+y2*H(.97)*Math.cos(t),e[2]+y2*H(.97)*Math.sin(t)],{sh:r}=CT(q(e,{}),`lying`),i=[_w(r[0],yw(bw([.8,0,.6]),B*H(.96))),_w(r[1],yw(bw([-.8,0,.6]),B*H(.96)))],a=q(e,{feet:[n(e.hj[0],.07),n(e.hj[1],-.07)],soles:[`flexed`,`flexed`],hands:i,elbows:[[1,0,-.3],[1,0,-.3]]}),o=t=>eT(e,t,[0,1,-.35]),s=q(e,{feet:[[.07,.3,.13],[-.07,.3,.13]],hands:i,elbows:[[1,0,-.3],[1,0,-.3]],knees:[o(0),o(1)]});return h3([...Sw,`wall`],`lying`,`rear`,a,void 0,{entry:s})},CE=()=>{let e=xE(),{sh:t}=CT(q(e,{}),`lying`),n=q(e,{hands:[_w(t[0],yw(bw([.42,0,.91]),B*H(.96))),_w(t[1],yw(bw([-.42,0,.91]),B*H(.96)))],elbows:[[1,0,-.3],[1,0,-.3]],feet:[wE(e,0,[.12,-.04,1]),wE(e,1,[.12,-.04,1])]});return h3([...Sw],`lying`,`high`,n)},wE=(e,t,n)=>_w(e.hj[t],yw(bw(t?[-n[0],n[1],n[2]]:n),y2*H(.98)));function TE(){let e=[0,b2,0],t=y2*H(.997),n=U+B*H(.993),r=(e,t)=>Math.hypot(e[1]-t[1],e[2]-t[2]),i=(e,t)=>G(m4(e,t,`standing`),`standing`).hj[0],a=r(i([0,n,0],-90),[0,n,0]),o=[0,n,Math.sqrt((t+a)**2-(n-e[1])**2)],s=bw(vw(o,e));return{r:G(m4(o,v4(-130,-50,t=>{let n=vw(i(o,t),e);return n[1]*s[2]-n[2]*s[1]}),`standing`),`standing`),handZ:o[2]}}var EE={"high-plank":(()=>{let{r:e,handZ:t}=TE(),n=q(e,{hands:[[.12,U,t],[-.12,U,t]],feet:[[.06,b2,0],[-.06,b2,0]],soles:[`toes`,`toes`],nod:-.2});return h3([...Sw],`standing`,`side`,n)})(),"high-lunge":lT(),"warrior-one":uT(),"warrior-two":fT(),triangle:hT(),"extended-side-angle":pT(),"chair-pose":gT(),"tree-pose":_T(),"garland-squat":vT(),"wide-leg-forward-fold":yT(),"standing-forward-fold":bT(),"eagle-arms":xT(),"cow-face-arms":ST(),"downward-dog":tE(),"childs-pose":nE(),cobra:aE(),"upward-dog":sE(),"low-lunge":lE(),pigeon:dE(),lizard:uE(),"happy-baby":fE(),"supine-twist":mE(),"seated-forward-fold":hE(),"bridge-pose":gE(),"puppy-pose":_E(),"camel-pose":vE(),"half-splits":yE(),"reclined-bound-angle":bE(),sphinx:oE(),"legs-up-the-wall":SE(),savasana:CE()},{add:eD,sub:tD,scale:nD,norm:rD,dot:iD}=r2,aD=(e,t)=>eD(e,t),oD=[[.09,V,-.02],[-.09,V,-.02]],sD=[`flat`,`flat`];function cD(e,t,n,r,i){let a=Math.min(Math.hypot(...tD(t,e)),r+i-1e-6),o=rD(tD(t,e)),s=(r*r-i*i+a*a)/(2*a),c=Math.sqrt(Math.max(0,r*r-s*s)),l=rD(tD(n,nD(o,iD(n,o))));return eD(eD(e,nD(o,s)),nD(l,c))}var lD=(e,t,n)=>cD(e,t,n,z.upperArm,z.foreArm),uD=(e,t)=>t4(e,t,[.12,-1,.04],.96),dD={"doorway-chest-stretch":(()=>{let e=G(W([0,.49,.03],-6),`standing`),t=aD(aD(e.sh[1],[-z.upperArm*.94,-.01,-.09]),[0,z.foreArm*.95,0]),n=q(e,{hands:[uD(e,0),t],feet:[[.08,V,.18],[-.09,V,-.12]],soles:sD,elbows:[[.1,-1,-.1],eT(e,1,[-.7,-.7,-.1])]});return h3([`doorway`],`standing`,`threeQuarter`,n,{...n,hips:aD(n.hips,[0,-.004,.015]),chest:aD(n.chest,[0,-.004,.03])})})(),"kneeling-lat-stretch":(()=>{let e=62*Math.PI/180,t=tD([z.hip[0],.03+z.thigh*Math.sin(e),-z.thigh*Math.cos(e)],[z.hip[0],z.hip[1],z.hip[2]]),n=e=>{let n=q(G(W(t,-92),`kneeling`),{feet:f3,soles:ET,bend:e,nod:-.3+e*.5}),{sh:r}=CT(n,`kneeling`);return{...n,hands:[aD(wT(r[0],.06,.95,1,.275),[0,0,s2*.9]),aD(wT(r[1],-.06,.95,1,.275),[0,0,s2*.9])]}},r=n(-.2);return h3([`benchFlat`],`kneeling`,`side`,r,{...n(-.3),hands:r.hands})})(),"standing-quad-stretch":(()=>{let e=G(W([.025,.505,0],-4),`standing`),t=[-.035,.52,-.13];return h3([`post`],`standing`,`side`,q(e,{hands:[t4(e,0,[.8,-.35,.3],.94),aD(t,[-.005,.025,-.03])],grip:.7,feet:[[.05,V,0],t],soles:[`flat`,`pointed`],knees:[[.05,0,1],eT(e,1,[.2,-1,-.08])]}),void 0,{mirrored:!0,palms:`neutral`,handle:[0,1,0],entry:{...m3(`standing`),grip:0}})})(),"seated-hamstring-stretch":(()=>{let e=e=>{let t=G(W([0,.1,-.02],e),`floorSit`),n=Tw(t.hj[1],.05,[0,1],.98),r=q(t,{feet:[[-.005,.06,.2],n],soles:[`auto`,`flexed`],bend:.12,nod:.15,knees:[eT(t,0,[1,-.15,.2]),eT(t,1,[0,1,0])]}),{sh:i,hj:a}=CT(r,`floorSit`),o=eD(nD(a[1],.5),nD(n,.5)),s=e=>{let t=t=>aD(eD(nD(o,1-t),nD(n,t)),[e?-.035:.035,.045,0]);return t(v4(0,1,n=>B*H(.95)-Math.hypot(...tD(t(n),i[e]))))};return{...r,hands:[s(0),s(1)]}};return h3([...Sw],`floorSit`,`threeQuarter`,e(-50),e(-58))})(),"figure-four-stretch":(()=>{let e=xE(),{hj:t}=CT(q(e,{bend:.25}),`lying`),n=rD([.02,.65,-.76]),r=eD(t[0],nD(n,z.thigh)),i=eD(r,nD(rD([0,.5,1]),z.shin*.98)),a=aD(r,[-.02,.04,0]),o=rD([0,.76,.65]),s=eD(eD(nD(t[0],.35),nD(r,.65)),nD(o,.035)),c=q(e,{bend:.25,nod:.25,feet:[i,a],soles:[`flexed`,`flexed`],knees:[eT(e,0,[0,.5,-1]),eT(e,1,[-1,.25,0])],hands:[aD(s,[.055,0,0]),aD(s,[-.06,-.018,0])],palm:[[-1,0,0],[1,0,0]],wrist:[1.2,1.2],grip:.4});return h3([...Sw],`lying`,`threeQuarter`,c)})(),"hip-flexor-stretch":(()=>{let{r:e,knee:t,k:n}=cE([0,.225,.05],2,[-.085,V,.33],{bend:-.08}),r={...n,hands:p4(e)},i=e.hj[0],a=i[2]+.05,o=[0,t[1]+Math.sqrt(z.thigh**2-(i[0]-t[0])**2-(a-t[2])**2)-i[1],a-i[2]],s={...TT(r,o),hands:[aD(r.hands[0],o),aD(r.hands[1],o)]};return h3([...Sw],`kneeling`,`side`,r,s)})(),"wall-calf-stretch":(()=>{let e=G(W([0,.48,0],-18),`standing`),t=Tw(e.hj[1],V,[0,-1],.99),n=t=>aD(e.sh[t],[t?-.02:.02,0,B*H(.92)]),r=q(e,{hands:[n(0),n(1)],feet:[[.085,V,.14],t],soles:sD});return h3([`wall`],`standing`,`side`,r,TT(r,[0,-.004,.012]),{mirrored:!0})})(),"cross-body-shoulder-stretch":(()=>{let e=G(W([0,C4,0],0),`standing`),t=eD(e.sh[1],nD(rD([1,.02,.72]),B*H(.95))),n=lD(e.sh[1],t,[0,-1,0]);return h3([],`standing`,`front`,q(e,{hands:[eD(eD(nD(e.sh[1],.2),nD(n,.8)),[-.02,.025,.05]),t],feet:oD,soles:sD,look:-.3,retract:-.02,elbows:[[0,-1,.5],[0,-1,0]],palm:[[0,0,-1],[0,0,-1]]}))})(),"overhead-triceps-stretch":(()=>{let e=G(W([0,C4,0],0),`standing`),t=[-.03,.8,-.11],n=[0,1,.05];return h3([],`standing`,`rear`,q(e,{hands:[aD(lD(e.sh[1],t,rD(E2(e,1,n))),[.055,.035,-.03]),t],palm:[[0,-1,.3],[0,0,1]],wrist:[.55,0],grip:.25,feet:oD,soles:sD,nod:.08,elbows:[[1,.6,-.2],n]}))})(),"behind-back-clasp":(()=>{let e=e=>{let t=q(G(W([0,C4,0],0),`standing`),{feet:oD,soles:sD,bend:-.12,nod:-.1,elbows:[[1,0,-.3],[1,0,-.3]]}),{sh:n}=CT(t,`standing`),r=e*Math.PI/180,i=e=>{let t=e?-.012:.012,i=Math.sqrt((B*H(.97))**2-(n[e][0]-t)**2);return[t,n[e][1]-Math.cos(r)*i,n[e][2]-Math.sin(r)*i]};return{...t,hands:[i(0),i(1)]}};return h3([],`standing`,`side`,e(35),e(42),{palms:`clasp`})})(),"knees-to-chest":(()=>{let e=e=>{let t=G(W([0,.09+.02*e,.1-.02*e],90),`lying`),{hj:n}=CT(q(t,{}),`lying`),r=(36-12*e)*Math.PI/180,i=e=>eD(n[e],nD(rD([e?.06:-.06,Math.sin(r),-Math.cos(r)]),z.thigh)),a=rD([0,.12,1]),o=[eD(i(0),nD(a,z.shin*.98)),eD(i(1),nD(a,z.shin*.98))],s=e=>eD(eD(i(e),nD(a,e?.075:.05)),[e?-.05:.05,.027,0]);return q(t,{feet:o,soles:[`relaxed`,`relaxed`],hands:[s(0),s(1)],grip:.4,wrist:[1.35,1.35],palm:[[-1,0,0],[1,0,0]],knees:[eT(t,0,[0,1,-.5]),eT(t,1,[0,1,-.5])],elbows:[[.6,-1,-.2],[.6,-1,-.2]]})};return J([...Sw],`lying`,`side`,[e(0),e(1)],{tempo:{up:1.6,down:1.6,pause:.3}})})(),"biceps-wall-stretch":(()=>{let e={...q(G(W([0,C4,0],0),`standing`),{feet:oD,soles:sD}),twist:.22,look:.35},{sh:t}=CT(e,`standing`),n=eD(t[1],nD(rD([-.75,-.05,-.65]),B*H(.96))),r={...e,hands:[aD(t[0],[.04,-B*H(.95),.03]),n],elbows:[[.1,-1,-.1],[0,-1,0]]};return h3([`wall`],`standing`,`front`,r,{...r,twist:.28,look:.42})})(),"butterfly-stretch":(()=>{let e=[0,.1,-.05],t=[[.052,.05,.178],[-.052,.05,.178]],n=[aD(t[0],[.03,.055,0]),aD(t[1],[-.03,.055,0])],r=t=>CT(q(G(W(e,t),`floorSit`),{}),`floorSit`).sh[0],i=G(W(e,v4(-60,0,e=>Math.hypot(...tD(r(e),n[0]))-B*H(.95))),`floorSit`),a=q(i,{hands:n,feet:t,soles:[`soles`,`soles`],toes:[[-.14,-.05,1],[.14,-.05,1]],nod:-.05,grip:.4,palm:[[-.6,-.8,0],[.6,-.8,0]],knees:[eT(i,0,[1,-.3,.2]),eT(i,1,[-1,-.3,.2])]});return h3([...Sw],`floorSit`,`front`,a,tT(a,.006))})(),"upper-trap-stretch":(()=>{let e=G(W([0,C4,0],0),`standing`),t=t=>{let n=q(e,{hands:[uD(e,0),t4(e,1,[.14,-1,.02],.98)],feet:oD,soles:sD,tilt:t}),r=m2(n,{kit:[],start:`standing`,camera:`front`,frames:[]}),i=eD(r.chest,nD(r.upper.up,.115)),a=rD(r2.cross(r.neck,r.upper.forward)),o=eD(i,eD(nD(r.neck,.165),nD(a,.075)));return{...n,hands:[o,n.hands[1]],wrist:[.9,0],palm:[nD(a,-1),[0,0,0]],grip:.1,elbows:[[1,.8,0],[0,-1,0]]}};return h3([],`standing`,`front`,t(.62),t(.68),{handle:[1,0,0]})})(),"forearm-stretch":(()=>{let e=q(G(W([0,C4,0],0),`standing`),{feet:oD,soles:sD,retract:-.025}),{sh:t}=CT(e,`standing`),n=eD(t[1],nD(rD([.42,-.1,.9]),B*H(.975))),r=eD(n,[.045,-.055,0]),i=(t,i,a)=>({...e,hands:[aD(r,a),n],wrist:[.35,i],palm:[[-.2,0,-1],t?[0,t,0]:[1,0,0]],elbows:[[.5,-1,0],[0,-1,0]]});return J([],`standing`,`threeQuarter`,[i(1,-1.2,[0,0,0]),i(0,0,[.05,-.03,-.03]),i(-1,1.2,[0,0,0])],{mirrored:!0,frame:`upper`,tempo:{up:1.6,down:1.6,pause:1.6}})})(),"cobra-stretch":EE.cobra},{add:fD,sub:pD,scale:mD,norm:hD}=r2,gD=(e,t)=>fD(e,t),_D=[`flat`,`flat`],vD={up:2.4,down:2.4,pause:.5},yD=()=>{let e=G(W([0,C4,0],0),`standing`);return q(e,{hands:K(e,[.12,-1,.02],.97),feet:r3(),soles:_D})},bD=(e,t,n)=>cD(e,t,n,z.thigh,z.shin),xD=[[0,0,1],[0,0,1]],SD=()=>({...m3(`quadruped`),knees:xD}),CD={"cat-cow":(()=>{let e=SD();return J([...Sw],`quadruped`,`side`,[{...e,bend:.5,nod:.45},{...e,chest:gD(e.chest,[0,-.026,0]),bend:-1,nod:-.8}],{tempo:vD})})(),"worlds-greatest-stretch":(()=>{let e=[-.1,V,.34],t=Cw(Ew(e,-4,[0,-1]),1),n=ww(t,0),r=Tw(n,.1,[.09-n[0],-1]),i=G(W(t,-90),`standing`),a=q(i,{feet:[r,e],soles:[`toes`,`flat`],toes:[[0,0,1],[0,0,1]],knees:[eT(i,0,[0,-.5,.4]),eT(i,1,[-.12,.8,1])],bend:.15,nod:-.45}),{sh:o}=CT(a,`standing`),s=wT(o[0],o[0][0],.93,1),c=[[1,-.4,-.3],[.3,-1,1.2]],l={...a,elbows:c,hands:[s,wT(o[1],o[1][0]+.04,.93,1)]},u={...a,elbows:c,chest:gD(a.chest,[0,.075,0]),twist:-1.1,look:-1.4,nod:0},d=CT(u,`standing`).sh,f={...u,hands:[s,fD(d[1],[0,B*H(.96),0])]};return J([...Sw],`standing`,`threeQuarter`,[{...yD(),knees:[[0,0,1],[0,0,1]],toes:[[0,0,1],[0,0,1]]},l,f],{alternate:!0,steps:!0,tempo:{up:3,down:3,pause:.8}})})(),"hip-90-90":(()=>{let e=e=>[wT(e[0],e[0][0]+.05,.96,-1),wT(e[1],e[1][0]-.05,.96,-1)],t=G(W([0,.1,0],27),`floorSit`),n=q(t,{feet:[[.2,V,.25],[-.2,V,.25]],soles:_D,hands:e(t.sh),knees:[eT(t,0,[.2,1,.3]),eT(t,1,[-.2,1,.3])]}),r=G(W([0,.1,0],29),`floorSit`),{hj:i}=CT(q(r,{}),`floorSit`),a=fD(i[1],mD(hD([-.15,-.25,.95]),z.thigh)),o=fD(a,mD(hD([.97,0,-.25]),z.shin*.98)),s=fD(i[0],mD(hD([.95,-.25,-.15]),z.thigh)),c=fD(s,mD(hD([.2,0,-.98]),z.shin*.98)),l=(e,t,n)=>hD(pD(n,mD(fD(e,t),.5))),u=q(r,{feet:[c,o],soles:[`auto`,`auto`],knees:[eT(r,0,l(i[0],c,s)),eT(r,1,l(i[1],o,a))],twist:-.2}),{sh:d}=CT(u,`floorSit`),f={...u,hands:e(d)};return J([...Sw],`floorSit`,`high`,[n,f],{alternate:!0,elbows:[.2,-.3,-1],tempo:vD})})(),"open-book":(()=>{let e=[0,-1,0],t={hips:[0,.1,.05],chest:[0,.15,-.15],twist:.25},{hj:n,sh:r}=CT(t,`sideLying`,e),i=fD(n[0],mD(hD([1,0,.1]),z.thigh)),a=gD(i,[0,.11,0]),o=mD(hD([0,0,1]),z.shin*.98),s=[fD(i,o),fD(a,o)],c=[[0,0,1],[0,0,1]],l=[`auto`,`auto`],u=[r[0][0]+B*H(.9),U,r[0][2]],d=U+.052,f=[r[1][0]+Math.sqrt(Math.max(0,(B*H(.95))**2-(r[1][1]-d)**2-(r[1][2]-u[2])**2)),d,u[2]],p={...t,feet:s,knees:c,soles:l,hands:[u,f]},m={...t,feet:s,knees:c,soles:l,twist:-.5,look:-.45},h=CT(m,`sideLying`,e).sh[1],g={...t,feet:s,knees:c,soles:l,twist:-1.25,look:-1.1},_=CT(g,`sideLying`,e).sh[1],v=[_[0]-Math.sqrt(Math.max(0,(B*H(.95))**2-(_[1]-U)**2)),U,_[2]];return J([...Sw],`sideLying`,`high`,[p,{...m,hands:[u,gD(h,[0,B*H(.95),0])]},{...g,hands:[u,v]}],{left:e,tempo:vD})})(),"arm-circles":(()=>{let e=G(W([0,C4,0],0),`standing`),t=t=>gD(e.sh[t],[(t?-1:1)*B*.955,.02,0]),n=.075;return J([],`standing`,`front`,[0,1,2,3,4,5].map(r=>{let i=r/6*2*Math.PI,a=[0,n*Math.cos(i),n*Math.sin(i)];return q(e,{hands:[gD(t(0),a),gD(t(1),a)],feet:r3(),soles:_D})}),{cycle:!0,tempo:{up:.8,down:.8}})})(),"shoulder-cars":(()=>{let e=G(W([0,C4,0],0),`standing`),t=yD(),n=n=>({...t,hands:[t.hands[0],fD(e.sh[1],mD(hD(n),B*H(.96)+l2(hD(n)[1],1)*Math.max(0,hD(n)[1])))]}),r=[[-.12,-1,.02],[-.05,-.2,1],[-.1,1,.25],[-.55,.7,-.35],[-.9,-.15,-.3],[-.4,-.9,-.15]];return J([],`standing`,`threeQuarter`,[t,...r.flatMap((e,t)=>[hD(e),hD(fD(hD(e),hD(r[(t+1)%r.length])))]).slice(1).map(n)],{cycle:!0,alternate:!0,tempo:{up:3,down:3}})})(),"deep-squat-hold":(()=>{let e=G(W([0,.18,-.08],-16),`standing`),t=fD(e.chest,fD(mD(e.fwd,.13),mD(e.up,-.02))),n=q(e,{hands:[gD(t,[.012,0,0]),gD(t,[-.012,0,0])],feet:[[.17,V,.06],[-.17,V,.06]],soles:_D,toes:[hD([.5,0,.87]),hD([-.5,0,.87])],knees:[[1,.2,.8],[1,.2,.8]]});return h3([],`standing`,`threeQuarter`,n,{...n,hips:gD(n.hips,[0,-.006,0]),chest:gD(n.chest,[0,-.004,0])},{palms:`clasp`,elbows:[1,-.4,.2]})})(),"ankle-rocks":(()=>{let e=[-.085,V,.16],{r:t,knee:n,k:r}=cE([0,.225,0],2,e,{bend:-.04}),i=t.hj[0],a=i[2]+.065,o=[0,n[1]+Math.sqrt(z.thigh**2-(i[0]-n[0])**2-(a-n[2])**2)-i[1],a-i[2]],s=t=>{let n=CT(t,`kneeling`).hj[1],r=bD(n,e,[0,.3,1]),i=e=>fD(mD(n,1-e),mD(r,e));return[gD(i(.5),[.03,.066,0]),gD(i(.44),[-.02,.066,0])]},c=[[0,-1,0],[0,-1,0]],l={...r,hands:s(r),palm:c,grip:0},u={...r,hips:gD(r.hips,o),chest:gD(r.chest,o)},d={...u,hands:s(u),palm:c,grip:0};return J([...Sw],`kneeling`,`side`,[l,d],{tempo:vD})})(),"hip-cars":(()=>{let e=G(W([.02,C4,0],0),`standing`),t=gD(e.sh[0],[B*H(.9),-.06,0]),n=e.hj[1],r=e=>fD(n,mD(hD(e),z.thigh)),i=(n,i=[0,-1,-.05])=>{let a=r(n);return q(e,{hands:[t,p4(e)[1]],feet:[[.07,V,0],fD(a,mD(hD(i),z.shin*.98))],soles:[`flat`,`pointed`],knees:[[.15,0,1],eT(e,1,hD(n))]})};return J([`wall`],`standing`,`high`,[i([0,-.1,1]),i([-.7,-.1,.7]),i([-1,-.15,0]),i([-.75,-.45,-.45],[-.3,.1,-1]),i([-.1,-.95,-.3],[0,-.4,-1]),i([0,-.85,.5])],{cycle:!0,mirrored:!0,wallAt:{p:[t[0]+.015,0,0],n:[1,0,0]},tempo:{up:2.5,down:2.5}})})(),inchworm:(()=>{let e=y2*H(.97),t=(e,t)=>Math.hypot(e[1]-t[1],e[2]-t[2]),n=(e,t)=>G(m4(e,t,`standing`),`standing`).hj[0],r=(e,t=0)=>{let n=Math.abs(e[0]-e[1])/2;return[0,U+Math.sqrt((B*H(.94)+s2*.2)**2-n*n-t*t),(e[0]+e[1])/2-t]},i=(i,a,o=0)=>{let s=r(a,o),c=[0,V,Math.min(i[0],i[1])];return G(m4(s,v4(-178,-60,r=>t(n(s,r),c)-e),`standing`),`standing`)},a=x4(0),o=a.handZ,s=()=>a.r,c=(e,t,n=!1,r=0)=>{let a=n?s():i(e,t,r);return q(a,{hands:[[.12,U,t[0]],[-.12,U,t[1]]],feet:[[.05,n&&e[0]===e[1]?b2:V,e[0]],[-.05,n?b2:V,e[1]]],toes:[[0,0,1],[0,0,1]],soles:n&&e[0]===e[1]?[`toes`,`toes`]:n?[`flat`,`toes`]:_D,...n?{}:{knees:[eT(a,0,[.1,0,1]),eT(a,1,[-.1,0,1])]}})},l=.17,u=o-.17,d=(l+o)/2,f=u/6;return J([...Sw],`standing`,`side`,[c([0,0],[l,l]),c([0,0],[d,l]),c([0,0],[d,o]),c([0,0],[o,o],!0),c([f,0],[o,o],!1,.09),c([f,2*f],[o,o],!1,.09),c([3*f,2*f],[o,o],!1,.07),c([3*f,4*f],[o,o],!1,.06),c([5*f,4*f],[o,o],!1,.04),c([5*f,u],[o,o],!1,.03),c([u,u],[o,o])],{steps:!0,tempo:{up:5,down:5,pause:.6}})})(),"thread-the-needle":(()=>{let e=SD(),t=t=>({...e,chest:[e.chest[0]+.02,t,e.chest[2]+.03],twist:.95,look:.75,nod:.1}),n=t(v4(.06,.22,e=>CT(t(e),`quadruped`).sh[0][1]-.058)),{sh:r}=CT(n,`quadruped`),i=wT(r[0],r[0][0]-.24,.95,-1),a={...n,hands:[i,e.hands[1]]};return h3([...Sw],`quadruped`,`side`,a,{...a,twist:1})})(),"quadruped-rock-back":(()=>{let e=SD(),t={...e,hands:[gD(e.hands[0],[0,0,-.06]),gD(e.hands[1],[0,0,-.06])]},{hj:n}=CT(t,`quadruped`),r=33*Math.PI/180,i=[n[0][0],.03,n[0][2]],a=pD([i[0],i[1]+z.thigh*Math.sin(r),i[2]+z.thigh*Math.cos(r)],n[0]),o=gD(t.hips,a),s=v4(60,118,e=>Math.hypot(...pD(G(W(o,e),`quadruped`).sh[0],t.hands[0]))-B*H(.985)),c={...t,hips:o,chest:G(W(o,s),`quadruped`).chest,nod:-.3},l=60*Math.PI/180,u=gD(t.hips,pD([i[0],i[1]+z.thigh*Math.sin(l),i[2]+z.thigh*Math.cos(l)],n[0])),d=v4(60,118,e=>Math.hypot(...pD(G(W(u,e),`quadruped`).sh[0],t.hands[0]))-B*H(.97)),f={...t,hips:u,chest:G(W(u,d),`quadruped`).chest,nod:-.42};return J([...Sw],`quadruped`,`side`,[{...t,nod:-.55},f,c],{tempo:vD})})(),"walking-knee-hug":(()=>{let e=G(W([0,.535,.01],-4),`standing`),t=e.hj[1],n=hD([0,.9,.45]),r=fD(t,mD(n,z.thigh)),i=fD(r,mD(hD([0,-1,.15]),z.shin*.98)),a=e=>fD(r,mD(hD([0,-1,.15]),e)),o=q(e,{hands:[gD(a(.05),[.05,0,.022]),gD(a(.075),[-.05,0,.022])],grip:.4,wrist:[1.35,1.35],palm:[[-1,0,0],[1,0,0]],feet:[[.07,.07,0],i],soles:[`toes`,`pointed`],knees:[[.15,0,1],eT(e,1,n)]});return J([],`standing`,`side`,[{...yD(),grip:0},o],{alternate:!0,tempo:vD})})(),"frankenstein-walk":(()=>{let e=G(W([0,C4,0],0),`standing`),t=K(e,[-.05,0,1],.96),n=fD(e.hj[1],mD(hD([.12,-.1,1]),y2*H(.98))),r=q(e,{hands:t,feet:[[.08,V,-.02],n],soles:[`flat`,`flexed`]});return J([],`standing`,`side`,[{...yD(),hands:t},r],{alternate:!0,tempo:{up:1.2,down:1.2,pause:.3}})})(),"glute-bridge-march":(()=>{let e=[[.09,V,.32],[-.09,V,.32]],t=t=>gD(e[t],[0,z.shin,0]),n=.195,r=G(W([0,n,t(0)[2]-Math.sqrt(z.thigh**2-(t(0)[1]-n-z.hip[1])**2)],116),`lying`),i=q(r,{feet:e,soles:_D,nod:.5,knees:[eT(r,0,[.05,1,.2]),eT(r,1,[-.05,1,.2])]}),{sh:a,hj:o}=CT(i,`lying`),s={...i,hands:[wT(a[0],a[0][0]+.06,.9,1),wT(a[1],a[1][0]-.06,.9,1)]},c=fD(o[1],mD(hD([0,.83,.55]),z.thigh)),l={...s,feet:[e[0],fD(c,mD(hD([0,-.86,.5]),z.shin*.98))],soles:[`flat`,`auto`],knees:[s.knees[0],eT(r,1,[0,1,-.1])]};return J([...Sw],`lying`,`side`,[s,l],{alternate:!0,tempo:{up:1.2,down:1.2,pause:.4}})})(),"wrist-circles":(()=>{let e=G(W([0,C4,0],0),`standing`),t=fD(e.chest,fD(mD(e.fwd,.08),mD(e.up,-.08))),n=.012;return J([],`standing`,`front`,[0,1,2,3,4,5].map(r=>{let i=r/6*2*Math.PI,a=gD(t,[.7*n*Math.cos(i),n*Math.sin(i),0]);return q(e,{hands:[gD(a,[.012,0,0]),gD(a,[-.012,0,0])],wrist:[.75*Math.cos(i),-.75*Math.cos(i)],feet:r3(),soles:_D,elbows:[[.6,-1,0],[.6,-1,0]]})}),{cycle:!0,frame:`upper`,palms:`clasp`,tempo:{up:.9,down:.9}})})()},{add:wD,scale:TD}=r2,ED=(e,t)=>wD(e,t),eO=[`flat`,`flat`],tO=[`toes`,`toes`],nO=.095;function rO(e,t,n){let r=Math.cos(t),i=Math.sin(t),a=e=>[e[0]*r+e[2]*i,e[1],-e[0]*i+e[2]*r+n],o=e=>e&&r<-.5?[e[1],e[0]]:e;return{...e,turn:t,hips:a(e.hips),chest:a(e.chest),head:e.head&&a(e.head),hands:o(e.hands&&[a(e.hands[0]),a(e.hands[1])]),feet:o(e.feet&&[a(e.feet[0]),a(e.feet[1])]),soles:o(e.soles),knees:o(e.knees),elbows:o(e.elbows),toes:o(e.toes)}}function iO(e,t,n,r=!1){let i=G(W([0,.5,0],e),`seated`),a=TD(wD(i.hj[0],i.hj[1]),.5),o=72*Math.PI/180,s=wD(a,TD([0,-Math.sin(o),Math.cos(o)],.36)),c=(e,t)=>[e,s[1]-nO*Math.cos(t),s[2]-nO*Math.sin(t)],l=n4(i,n,.92),u=Array.from({length:8},(e,t)=>{let n=t/8*2*Math.PI,a=.075*Math.sin(n),o=r?[wD(l[0],[0,0,-.07-a]),wD(l[1],[0,0,-.07+a])]:l;return q(i,{hands:o,feet:[c(.1,n+Math.PI),c(-.1,n)],grip:1,pitch:[-.16+.1*Math.cos(n+Math.PI),-.16+.1*Math.cos(n)]})});return r?J([`bike`],`seated`,`side`,u,{cycle:!0,palms:`neutral`,handle:[0,1,0],elbows:[.5,-1,-.3],tempo:{up:t/2,down:t/2}}):J([`bike`],`seated`,`side`,u,{cycle:!0,palms:`over`,tempo:{up:t/2,down:t/2}})}function aO(e){let t=[[.09,.13,.6],[-.09,.13,.6]],n=.34,r=[[.1,1,.2],[.1,1,.2]],i=(e,i,a)=>{let o=G(W([0,.2,e],i),`seated`),s=q(o,{feet:t,soles:[`flexed`,`flexed`],knees:r,grip:1}),{sh:c}=CT(s,`seated`),l=e=>[e?-.1:.1,n,c[e][2]+Math.sqrt(Math.max(0,(B*H(.97))**2-(c[e][1]-n)**2-(c[e][0]-(e?-.1:.1))**2))],u=e=>[e?-.1:.1,.38,o.chest[2]+.13];return a===`long`?{...s,hands:[l(0),l(1)]}:{...s,hands:[u(0),u(1)],elbows:[[.5,-.6,-1],[.5,-.6,-1]]}},a=.14;return J([`rower`],`seated`,`side`,[i(.36,-28,`long`),i(.165,-26,`long`),i(a,20,`long`),i(a,22,`in`),i(a,21,`long`),i(a,-26,`long`),i(.22,-28,`long`),i(.28,-28,`long`),i(.33,-28,`long`)],{cycle:!0,palms:`over`,tempo:{up:e/2,down:e/2}})}var oO=(e,t)=>[t[0],t[1]*e.up[1]+t[2]*e.up[2],t[1]*e.fwd[1]+t[2]*e.fwd[2]];function sO(e){return J([`jumpRope`],`standing`,`threeQuarter`,[0,1,2,3].map(e=>{let t=e/4*2*Math.PI,n=.04*(1-Math.cos(t))/2,r=G(W([0,.518+n,-.012],-8),`standing`),i=[0,.02*Math.cos(t),.02*Math.sin(t)];return q(r,{hands:[ED([.2,.6+n,.07],i),ED([-.2,.6+n,.07],i)],feet:r3(.07,0,.065+n),soles:n>.02?[`pointed`,`pointed`]:tO,grip:1,elbows:[[.3,-1,-.4],[.3,-1,-.4]]})}),{cycle:!0,palms:`neutral`,tempo:{up:e/2,down:e/2}})}var cO=[.02,0,1],lO=[.14,-.85,-.55],uO=.6;function dO(e){let t=e=>[e[0],e[1],-e[2]],n=Math.PI-(e.turn??0),r=Math.cos(n)>=-.5,i=e=>e&&r?[e[1],e[0]]:e,a=e=>i(e&&[t(e[0]),t(e[1])]);return{...e,turn:n,hips:t(e.hips),chest:t(e.chest),head:e.head&&t(e.head),hands:a(e.hands),feet:a(e.feet),toes:a(e.toes),soles:i(e.soles),knees:i(e.knees),elbows:i(e.elbows),lean:-(e.lean??0),twist:-(e.twist??0)}}function fO(e,t,n){let r=G(W([0,C4,-.01],-10),`standing`),i=q(r,{hands:K(r,[.15,-.9,.3],.66),feet:r3(.08,-.01,.065),soles:tO,grip:.75}),a=G(W([0,.525+t,-.01],-12),`standing`);return J([],`standing`,e,[i,q(a,{hands:[t4(a,0,cO,uO),t4(a,1,lO,uO)],grip:.75,feet:[[.08,.065+t,-.01],o4(a,1,[0,-.73,.68],.71)],soles:[t?`pointed`:`toes`,`pointed`]})],{alternate:!0,tempo:n})}function pO(e,t,n,r=[],i=.185,a=!1,o=!1){let s=[[1,.056,20],[.5,V,0],[0,V,0],[-.5,V+.004,-3],[-.98,.088,-32],[-.8,.14,-58],[.05,.115,-24],[.8,.068,10]],c=Math.sqrt((y2*.995)**2-i**2)+.056-z.hip[1],l=[c,c+.012,C4-.004,C4-.006],u=e=>o?px(e):0,d=o?Math.atan(fx):0;return J(r,`standing`,`side`,s.map((t,r)=>{let c=G(W([0,l[r%4]+u(0)-(o?.012:0),a?.012:0],e),`standing`),[f,p,m]=s[r],[h,g,_]=s[(r+4)%8],v=e=>[.12-.1*Math.max(0,-e),-1,e<0?-e*n*1.05:-e*n*.75],y=e=>.955-.085*Math.max(0,-e),b=(e,t)=>{let n=(1-t)/2;return t4(c,e,[.14-.16*n,-.95+.4*n,-.3+1.15*n],.68)},x=(e,t)=>a?b(e,t):t4(c,e,v(t),y(t));return q(c,{feet:[[.05,g+u(h*i),h*i],[-.05,p+u(f*i),f*i]],pitch:[C2(_)+d,C2(m)+d],hands:[x(0,mO[r]),x(1,mO[(r+4)%8])],...a?{grip:.7}:{},twist:C2(5)*mO[r]})}),{cycle:!0,tempo:{up:t/2,down:t/2}})}var mO=[-1,-.75,-.05,.7,1,.75,.05,-.7],hO={"easy-bike":iO(-24,.9,[.08,-.62,1]),"easy-row":aO(2.8),"incline-walk":pO(-19,1.2,.4,[`treadmill`],.17,!1,!0),"jumping-jacks":function(){let e=G(W([0,.505,0],0),`standing`),t=q(e,{hands:K(e,[.12,-1,.02],.96),feet:r3(.07,0,V+.012),soles:tO}),n=G(W([0,.535,0],0),`standing`),r=q(n,{hands:K(n,[1,.05,.08],.96),feet:r3(.15,0,.085),soles:[`pointed`,`pointed`]}),i=G(W([0,.49,0],0),`standing`);return J([],`standing`,`front`,[t,r,q(i,{hands:K(i,[-.35,1,.06],.95),feet:r3(.23,0,V+.012),soles:tO})],{palms:`neutral`,tempo:{up:.35,down:.35,pause:.05}})}(),"jog-in-place":function(){let e=e=>{let t=G(W([0,.5,-.012],-14),`standing`),n=1-e,r=[];r[e]=[e?-.08:.08,V+.012,.02],r[n]=[n?-.08:.08,.2,-.11];let i=[];return i[n]=t4(t,n,[.1,-.45,.75],.6),i[e]=t4(t,e,[.1,-.85,-.4],.66),q(t,{hands:i,feet:r,soles:e?[`pointed`,`toes`]:[`toes`,`pointed`]})},t=e=>{let t=G(W([0,.525,-.012],-14),`standing`),n=1-e,r=[];r[e]=[e?-.08:.08,.085,-.03],r[n]=[n?-.08:.08,.12,-.02];let i=[];return i[n]=t4(t,n,[.1,-.7,.2],.62),i[e]=t4(t,e,[.1,-.7,.2],.62),q(t,{hands:i,feet:r,soles:[`pointed`,`pointed`]})};return J([],`standing`,`threeQuarter`,[e(1),t(1),e(0),t(0)],{cycle:!0,tempo:{up:.36,down:.36}})}(),"jump-rope-easy":sO(.62),"brisk-walk":pO(-14,.95,.5,[],.195,!0),"bike-intervals":iO(-20,.6,[.1,-.3,1],!0),"rower-intervals":aO(2),"sled-push":function(){let e=G(W([0,.43,0],-58),`standing`),t=n4(e,[.06,-.16,1],.95),n=[.09,-.09],r=(r,i)=>{let a=1-r,o=[];i===`drive`?(o[a]=[n[a],.08,-.33],o[r]=[n[r],.07,.1]):(o[r]=[n[r],.07,-.08],o[a]=[n[a],.16,.03]);let s=i===`pass`?.012:0,c=q(e,{hands:t,feet:o,soles:[`toes`,`toes`],grip:1});return{...c,hips:wD(c.hips,[0,s,0]),chest:wD(c.chest,[0,s,0]),head:wD(c.head,[0,s,0])}};return J([`sled`],`standing`,`side`,[r(1,`drive`),r(1,`pass`),r(0,`drive`),r(0,`pass`)],{cycle:!0,palms:`neutral`,times:[.32,.32,.32,.32]})}(),"battle-ropes":function(){let e=G(W([0,.4,-.06],-22),`standing`),t=r3(.14,0),n=n3(-22,1.6);return J([`battleRopes`],`standing`,`threeQuarter`,[q(e,{hands:K(e,[.12,-.6,1],.9),feet:t,soles:eO,grip:1,...n}),q(e,{hands:[t4(e,0,[.12,-1,.55],.92),t4(e,1,[.12,-.1,1],.7)],feet:t,soles:eO,grip:1,...n})],{alternate:!0,palms:`neutral`,tempo:{up:.18,down:.18,pause:0}})}(),"ski-erg-intervals":function(){let e=r3(.11,0),t=G(W([0,.52,0],2),`standing`),n=G(W([0,.43,-.08],-45),`standing`),r=G(W([0,.485,-.03],-18),`standing`),i={elbows:[[.35,-1,-.2],[.35,-1,-.2]]},a=q(r,{hands:n4(r,[.02,.05,1],.72),feet:e,soles:eO,grip:1,...i});return J([`skierg`],`standing`,`side`,[q(t,{hands:K(t,[.12,1,.4],.96),feet:e,soles:eO,grip:1,...i}),a,q(n,{hands:n4(n,[.08,-.85,-.3],.96),feet:e,soles:eO,grip:1,elbows:[[.5,-.5,-1],[.5,-.5,-1]]}),a],{palms:`neutral`,cycle:!0,times:[.24,.24,.4,.4]})}(),burpees:function(){let e=.33,t=e-x4(0).handZ,n=x4(t),r=[[.15,U,e],[-.15,U,e]],i=q(G(W([0,.29,0],-105),`standing`),{hands:r,feet:r3(.1,.06),soles:eO,...n3(-105)}),a=q(n.r,{hands:r,feet:[[.05,b2,t],[-.05,b2,t]],soles:tO}),o=G(W([0,C4+.075,0],0),`standing`),s=q(o,{hands:K(o,[.15,1,.15],.96),feet:r3(.1,0,V+.065),soles:[`pointed`,`pointed`]}),c=G(W([0,.47,-.03],-14),`standing`),l=q(c,{hands:K(c,[.12,-.7,.7],.96),feet:r3(.1,.02),soles:eO}),u=G(m4([0,U+B*H(.94),e],-118,`standing`),`standing`),d=q(u,{hands:r,feet:r3(.07,.015+t*.75,.12),soles:tO,knees:[oO(u,[.15,-.1,1]),oO(u,[.15,-.1,1])]});return J([],`standing`,`side`,[l,i,d,a,q(x4(t,.11).r,{hands:r,feet:[[.05,b2,t],[-.05,b2,t]],soles:tO,elbows:[[.5,-1,-1],[.5,-1,-1]]}),a,d,i,s],{cycle:!0,steps:!0,times:[.34,.26,.18,.28,.28,.18,.24,.4,.36]})}(),"mountain-climbers":function(){let{r:e,handZ:t}=x4(0),n=[[.12,U,t],[-.12,U,t]],r=q(e,{hands:n,feet:[[.06,b2,0],[-.06,b2,0]],soles:tO}),i=q(e,{hands:n,hips:wD(e.t.hips,[0,.018,0]),feet:[[.06,b2,0],[-.07,.12,e.hj[1][2]-.02]],soles:tO,knees:[[.15,0,1],[.1,1,.5]]}),a=q(e,{hands:n,hips:wD(e.t.hips,[0,.018,0]),feet:[[.06,b2,0],[-.068,.17,e.hj[1][2]*.5]],soles:tO,knees:[[.15,0,1],[.6,1,.8]]});return J([],`standing`,`side`,[r,a,i,a],{cycle:!0,alternate:!0,tempo:{up:.22,down:.22,pause:.02}})}(),"jump-rope-intervals":sO(.5),"shuttle-runs":function(){let e=.5499999999999999,t=-.15,n=Math.PI/180,r=(e,t,r,i,a,o,s,c,l={})=>{let u=G(W([0,t,0],r),`standing`);return{...rO(q(u,{hands:c(u),soles:o,grip:.6,...l}),i*n,e),feet:a,toes:s.map(e=>[Math.sin(e*n),0,Math.cos(e*n)])}},i=(e,t=1)=>n=>{let r=1-e,i=[.12,-.75,.15],a=e=>wD(TD(e,t),TD(i,1-t)),o=[];return o[e]=t4(n,e,a(cO),uO),o[r]=t4(n,r,a(lO),uO),o},a=(e,t,n)=>r(-.7149999999999999,e,t,90,[[.03,V,-.8799999999999999],[.03,V,-.5499999999999999]],[`flat`,`flat`],[90,90],n,{nod:-.25,lean:.2,knees:[[.42,1,0],[.42,1,0]],grip:.1}),o=[.2250000000000001,.08,.21],s=(e,t)=>wD(e.sh[t],TD(r2.norm([t?-.1:.1,-.9,-.12]),B*.72)),c=(e,t)=>{let n=a(e,t,e=>[o,s(e,1)]);return y4(CT(n,`standing`).sh[0],n.hands[0])},l=[a(v4(.2,.46,e=>c(e,-88)-B*H(.97)),-88,e=>[o,s(e,1)]),r(-.66,.43,-44,48,[[.03,.06,-.8799999999999999],[.02,.13,-.46]],[`toes`,`pointed`],[60,40],i(0,.5)),r(-.585,.475,-34,6,[[.03,.09,-.8599999999999999],[-.03,.24,-.4]],[`toes`,`pointed`],[25,5],i(0)),r(-.4,.515,-26,0,[[.04,.24,-.74],[-.04,.12,-.2]],[`pointed`,`flexed`],[0,0],i(0,.7)),r(-.25,.495,-22,0,[[.05,.27,-.42],[-.04,.06,t]],[`pointed`,`toes`],[0,0],i(0,.2)),r(-.06,.5,-22,0,[[.05,.24,0],[-.04,.065,t]],[`pointed`,`toes`],[0,0],i(1,.4)),r(.085,.502,-20,0,[[.04,.23,.32],[-.04,.09,t]],[`pointed`,`toes`],[0,0],i(1)),r(.26,.515,-14,3,[[.04,.13,.47],[-.04,.24,-.06]],[`flexed`,`pointed`],[12,0],i(1,.7)),r(.36,.475,-6,16,[[.04,V,e],[-.05,.2,.24]],[`flat`,`pointed`],[35,10],i(1,.2)),r(.52,.42,-22,52,[[.04,V,e],[-.01,.085,.7]],[`flat`,`flat`],[62,45],i(0,.3)),r(.67,.39,-54,80,[[.035,V,e],[.03,V,.8799999999999999]],[`flat`,`flat`],[85,85],e=>[s(e,0),t4(e,1,[.15,-.6,.7],.9)],{knees:[[.5,1,.6],[.5,1,.6]],lean:-.1,grip:.25})],u=[.3,.16,.13,.1,.11,.1,.12,.1,.17,.18,.26];return J([`cones`],`standing`,`side`,[...l,...l.map(dO)],{cycle:!0,palms:`neutral`,times:[...u,...u]})}(),"sprint-intervals":function(){let e=[.08,-.08],t=e=>G(W([0,e,0],-22),`standing`),n=(n,r)=>{let i=1-n,a=t(r===`land`?.5:r===`drive`?.52:.545),o=[],s=[],c=[];return r===`land`?(o[n]=[e[n],.065,.05],o[i]=[e[i],.26,-.08],s[n]=t4(a,n,[.12,-.75,.15],uO),s[i]=t4(a,i,[.12,-.75,.15],uO),c[n]=`toes`,c[i]=`pointed`):r===`drive`?(o[n]=o4(a,n,[0,-.88,-.48],.96),o[i]=o4(a,i,[0,-.62,.78],.6),s[n]=t4(a,n,cO,uO),s[i]=t4(a,i,lO,uO),c[n]=`toes`,c[i]=`flexed`):(o[n]=[e[n],.2,-.26],o[i]=[e[i],.13,.07],s[n]=t4(a,n,[.06,0,1],uO),s[i]=t4(a,i,[.14,-.9,-.35],uO),c[n]=`pointed`,c[i]=`flexed`),q(a,{hands:s,feet:o,soles:c,grip:.75})};return J([],`standing`,`side`,[n(0,`land`),n(0,`drive`),n(0,`fly`),n(1,`land`),n(1,`drive`),n(1,`fly`)],{cycle:!0,times:[.11,.1,.09,.11,.1,.09]})}(),"bear-crawl":function(){let e=m3(`quadruped`),t={...e,hips:ED(e.hips,[0,.09,0]),knees:[[0,0,1],[0,0,1]],nod:-.3},{hj:n}=CT(t,`quadruped`),r=e=>[n[e][0],.08,n[e][2]+.215],i=n=>{let i=-.1*n,a=n%2?-.05:.05,o=-a;return{...t,hips:ED(t.hips,[0,0,i]),chest:ED(t.chest,[0,0,i]),hands:[ED(e.hands[0],[0,0,i+a]),ED(e.hands[1],[0,0,i+o])],feet:[ED(r(0),[0,0,i+o]),ED(r(1),[0,0,i+a])],soles:tO}},a=Array.from({length:9},(e,t)=>i(t));return J([],`quadruped`,`side`,[...a,...a.slice(1,-1).reverse()],{cycle:!0,steps:!0,tempo:{up:2.4,down:2.4}})}(),"high-knees":fO(`threeQuarter`,0,{up:.2,down:.2,pause:.02}),"db-thruster":function(){let e=r3(.12,-.01),t=G(W([0,.28,-.1],-18),`standing`),n=G(W([0,C4,0],-2),`standing`);return J([`dumbbells`],`standing`,`threeQuarter`,[q(t,{hands:r4(t,[0,.03,.09]),feet:e,soles:eO,grip:1,elbows:[[.4,-.5,1],[.4,-.5,1]],...n3(-18)}),q(n,{hands:K(n,[.22,1,.05],.96),feet:e,soles:eO,grip:1})],{tempo:{up:.8,down:1,pause:.1}})}(),"plank-shoulder-tap":function(){let{r:e,handZ:t}=x4(0),n=[[.12,U,t],[-.12,U,t]],r=[[.15,b2,0],[-.15,b2,0]],i=[.3,-.2,-1];return J([],`standing`,`threeQuarter`,[q(e,{hands:n,feet:r,soles:tO,elbows:[i,i]}),q(e,{hands:[n[0],ED(e.sh[0],[-.05,-.05,.035])],feet:r,soles:tO,elbows:[i,oO(e,[-.35,-1,.1])],palm:[[0,0,0],[.3,.6,-.8]],grip:0})],{alternate:!0,tempo:{up:.35,down:.35,pause:.1}})}(),"a-skips":fO(`side`,.03,{up:.25,down:.25,pause:.05}),"pogo-hops":function(){let e=e=>{let t=G(W([0,.53+e,-.014],-9),`standing`);return q(t,{hands:K(t,[.15,-1,.15],.9),feet:r3(.08,0,.065+e),soles:e>.02?[`pointed`,`pointed`]:tO})};return J([],`standing`,`side`,[e(0),e(.025),e(.05),e(.025)],{cycle:!0,tempo:{up:.2,down:.2}})}()},{add:gO,sub:_O,scale:vO,norm:yO}=r2,bO=[`flat`,`flat`],xO=[`toes`,`toes`],SO=[`pointed`,`pointed`],CO=.07,wO=e=>K(e,[.1,-1,.04],.96),TO=e=>i4(e,[.05,-.04,.15]);function EO(e,t=0){let n=y2*H(.995),r=(e,t)=>Math.hypot(e[1]-t[1],e[2]-t[2]),i=(e,t)=>G(m4(e,t,`standing`),`standing`).hj[0],a=r(i([0,e,0],-90),[0,e,0]),o=[0,e,t+Math.sqrt((n+a)**2-(e-b2)**2)],s=yO(_O(o,[0,b2,t]));return{r:G(m4(o,v4(-130,-50,e=>{let n=_O(i(o,e),[0,b2,t]);return n[1]*s[2]-n[2]*s[1]}),`standing`),`standing`),shZ:o[2]}}function ek(e){let t=t=>e?K(t,[.17,-1,.04],.96):TO(t),n=G(W([0,C4,0],0),`standing`),r=r3(.1,0),i=[.1,V,.02],a=G(W([.05,.31,-.08],-10,0,.18),`standing`),o=q(a,{hands:t(a),feet:[i,[.14,.07,-.3]],soles:[`flat`,`toes`],grip:+!!e,knees:[[.15,0,1],[-.1,-.6,.6]],toes:[[0,0,1],[.2,0,1]]}),s=G(W([.03,.43,-.04],-6,0,.1),`standing`),c=q(s,{hands:t(s),feet:[i,[.06,.13,-.16]],soles:[`flat`,`toes`],grip:+!!e});return J(e?[`dumbbells`]:[],`standing`,`front`,[q(n,{hands:t(n),feet:r,soles:bO,grip:+!!e}),c,o],{alternate:!0,steps:!0,tempo:{up:.7,down:.7,pause:.05},...e?{palms:`neutral`}:{palms:`clasp`,elbows:[.7,-1,0]}})}var tk=.23,nk=.1,rk=.215,ik=e=>{let t=[e,rk,-.07];return G(W(t,v4(-89,-40,e=>G(W(t,e),`standing`).sh[0][1]-(U+B*H(.95)))),`standing`)},ak=e=>[[e+nk,U,tk],[e-nk,U,tk]];function ok(e=0){let t=ik(e),n=-Math.atan2(t.chest[2]-t.t.hips[2],t.chest[1]-t.t.hips[1])*180/Math.PI;return q(t,{hands:ak(e),feet:[[e+.2,V,.07],[e-.2,V,.07]],soles:bO,nod:-.7,...n3(n,1.9)})}function sk(e=0,t=ak(e),n=e){let r=gO(d4(ik(e).sh),[0,-.005,.03]),i=e=>G(m4(r,e,`standing`),`standing`).t.hips[1],a=v4(-100,-60,e=>i(e)-(r[1]-.01));return q(G(m4(r,a,`standing`),`standing`),{hands:t,feet:[[n+.19,V+.045,.06],[n-.19,V+.045,.06]],soles:xO,nod:-.6,...n3(a,1.9)})}function ck(e=0){let t=[e,.322,0],n=G(W(t,v4(-150,-90,e=>G(W(t,e),`standing`).sh[0][1]-(U+B*H(.95)))),`standing`);return q(n,{hands:[[n.sh[0][0],U,n.sh[0][2]],[n.sh[1][0],U,n.sh[1][2]]],feet:[[n.hj[0][0],.07,n.hj[0][2]-.24],[n.hj[1][0],.07,n.hj[1][2]-.24]],soles:xO})}function lk(e,t){let n=m2(e,{kit:[],start:t,camera:`side`,frames:[]});return{sh:n.shoulders,hj:n.hipJoints,up:n.frame.up,fwd:n.frame.forward,world:e=>n.swapped?[e[1],e[0]]:e}}var uk={"devil-press":function(){let e=EO(U+B*H(.94),-.05),t=-.05,n=e.shZ,r=[[.12,CO,n],[-.12,CO,n]],i=[[.06,b2,t],[-.06,b2,t]],a=q(e.r,{hands:r,feet:i,soles:xO,grip:1}),o=q(EO(.17,t).r,{hands:r,feet:i,soles:xO,grip:1,elbows:[[.35,-.2,-1],[.35,-.2,-1]]}),s=G(W([0,.3,n-.33],-100),`standing`),c=r3(.15,n-.27),l=q(s,{hands:r,feet:c,soles:bO,grip:1,...n3(-100,1.5)}),u=G(W([0,.4,n-.36],-62),`standing`),d=q(u,{hands:n4(u,[.04,-.75,-.62],.95),feet:c,soles:bO,grip:1,...n3(-62,1.3)}),f=G(W([0,.5,n-.27],-4),`standing`),p=q(f,{hands:K(f,[.2,.6,1],.8),feet:c,soles:bO,grip:1,elbows:[[1,.2,-.2],[1,.2,-.2]]}),m=G(W([0,C4,n-.27],0),`standing`);return J([`dumbbells`],`standing`,`side`,[q(m,{hands:K(m,[.15,1,.05],.97),feet:c,soles:bO,grip:1}),l,a,o,a,l,d,p],{cycle:!0,steps:!0,tempo:{up:1.6,down:1.6}})}(),"db-curtsy-lunge":ek(!0),"curtsy-lunge":ek(!1),"db-jump-lunge":function(e){let t=e=>wO(e),n=G(W([0,.3,-.03],-6),`standing`),r=G(W([0,.58,-.02],-2),`standing`);return J([`dumbbells`],`standing`,`side`,[q(n,{hands:t(n),feet:[[.09,V,.22],[-.09,.09,-.26]],soles:[`flat`,`toes`],grip:1}),q(r,{hands:t(r),feet:[o4(r,0,[0,-1,.05],.9),o4(r,1,[0,-1,.05],.9)],soles:SO,grip:1}),q(n,{hands:t(n),feet:[[.09,.09,-.26],[-.09,V,.22]],soles:[`toes`,`flat`],grip:1})],{palms:`neutral`,tempo:{up:.55,down:.55,pause:.08}})}(!0),"skater-hop":function(){let e=.22,t=G(W([e,.39,-.06],-30,6),`standing`),n=q(t,{hands:[t4(t,0,[-.2,-.5,-.8],.9),t4(t,1,[.3,-.3,1],.85)],feet:[[.32,V,0],o4(t,1,[-.45,-.75,-.5],.62)],soles:[`flat`,`pointed`],knees:[t3(-30,1.6)[0],[.15,-.3,1]]}),r=G(W([e,.5,-.04],-16,4),`standing`),i=q(r,{hands:[t4(r,0,[.1,-.4,.8],.85),t4(r,1,[.1,-.6,-.6],.85)],feet:[[.32,V+.06,.01],o4(r,1,[-.35,-.75,-.5],.66)],soles:[`pointed`,`pointed`]}),a={...n,hips:gO(n.hips,[0,.01,0])},o=G(W([0,.56,-.02],-12),`standing`),s=q(o,{hands:K(o,[.25,-.4,.6],.85),feet:[o4(o,0,[.5,-1,-.05],.93),o4(o,1,[.5,-1,-.05],.93)],soles:SO}),c=r5(s);return J([],`standing`,`front`,[n,i,a,s,r5(n),r5(i),r5(a),c],{cycle:!0,tempo:{up:1.3,down:1.3}})}(),"squat-switch":function(){let e=G(W([0,.3,-.1],-32),`standing`),t=q(e,{hands:TO(e),feet:r3(.13,0),soles:bO,...n3(-32)}),n=G(W([0,.6,-.02],-2),`standing`),r=q(n,{hands:K(n,[.3,-.6,.6],.9),feet:[o4(n,0,[0,-1,.05],.88),o4(n,1,[0,-1,.05],.88)],soles:SO}),i=G(W([0,.3,-.03],-6),`standing`),a=e=>q(i,{hands:K(i,[.3,-.6,.6],.9),feet:e===0?[[.09,V,.22],[-.09,.09,-.26]]:[[.09,.09,-.26],[-.09,V,.22]],soles:e===0?[`flat`,`toes`]:[`toes`,`flat`]});return J([],`standing`,`side`,[t,t,r,a(0),a(0),r,a(1),a(1),r],{cycle:!0,times:[.22,.24,.34,.2,.24,.34,.2,.24,.34]})}(),"stationary-ape":J([],`standing`,`threeQuarter`,[ok(),sk()],{tempo:{up:.35,down:.35,pause:.12}}),"ape-push-up":function(){let e=U+B*H(.94),t=tk-EO(e,0).shZ,n=ak(0),r=[[.06,b2,t],[-.06,b2,t]],i=q(EO(e,t).r,{hands:n,feet:r,soles:xO});return J([],`standing`,`side`,[i,q(EO(.14,t).r,{hands:n,feet:r,soles:xO,elbows:[[.4,-.2,-1],[.4,-.2,-1]]}),i,ok(),sk(),ok()],{cycle:!0,steps:!0,tempo:{up:1.5,down:1.5}})}(),"lateral-ape-jump":function(){let e=.2,t=e=>sk(e*.63,ak(e),-e*.65),n=e=>{let t=ok(-e),n=ik(-e*.35),r=G(W(gO(n.t.hips,[0,.02,0]),-Math.atan2(n.chest[2]-n.t.hips[2],n.chest[1]-n.t.hips[1])*180/Math.PI),`standing`),i=yO([Math.sign(e)*.45,-.72,.15]);return{...t,...q(r,{hands:[gO(r.sh[0],vO(i,B*.89)),gO(r.sh[1],vO(i,B*.89))],feet:t.feet,soles:bO,nod:-.7}),knees:t.knees,toes:t.toes}},r=e=>{let t=G(W([e,.5,.03],-6),`standing`);return q(t,{hands:K(t,[.1,-.5,1],.85),feet:[[e+.13,V,.06],[e-.13,V,.06]],soles:bO})},i=e=>{let t=G(W([e,C4+.1,.03],0),`standing`);return q(t,{hands:K(t,[.15,1,.35],.96),feet:[[e+.11,V+.1,.05],[e-.11,V+.1,.05]],soles:SO})},a=e=>{let t=G(W([e,.32,-.02],-70),`standing`);return q(t,{hands:K(t,[.15,-.6,1],.95),feet:[[e+.15,V,.06],[e-.15,V,.06]],soles:bO,...n3(-70,1.5)})};return J([],`standing`,`threeQuarter`,[ok(-.2),n(e),t(e),ok(e),r(e),i(e),a(e),ok(e),n(-.2),t(-.2),ok(-.2),r(-.2),i(-.2),a(-.2)],{cycle:!0,tempo:{up:2.4,down:2.4}})}(),"pike-pulse":function(){let e=.7,t=(t,n)=>{let r=t=>m2({hips:t.hips,chest:t.chest,bend:e},{kit:[],start:`prone`,camera:`side`,frames:[]}),i=W(_O(t,d4(r(W([0,0,0],n)).restShoulders)),n);return{t:i,r:G(i,`prone`),hip:r(i).hipJoints[0],sh:t}},n=t([0,U+B*H(.92),-.2],142),r=T2(.15,U,n.sh[2]-.17),i=n.hip[2]+Math.sqrt(Math.max(0,(y2*H(.985))**2-(n.hip[1]-b2)**2)),a=T2(.07,b2,i),o=e=>Math.hypot(e[1]-b2,e[2]-i),s=e=>t([0,U+B*.74,-.19],e),c=s(v4(142,179,e=>o(s(e).hip)-o(n.hip))),l=[[0,0,-1],[0,0,-1]],u=t=>({...q(t.r,{hands:r,feet:a,toes:l,soles:xO}),bend:e});return J([],`prone`,`side`,[u(n),u(c)],{elbows:[.45,-.3,1],tempo:{up:.22,down:.22,pause:.02}})}(),"plank-knee-drop":function(){let{r:e,shZ:t}=EO(U+B*H(.94),0),n=[[.13,U,t],[-.13,U,t]],r=[[.06,b2,0],[-.06,b2,0]],i=[0,.034,Math.sqrt(z.shin**2-(b2-.034)**2)],a=40*Math.PI/180,o=gO(i,vO([0,Math.sin(a),Math.cos(a)],z.thigh*.99)),s=yO(_O(gO(d4(e.sh),[0,-.05,.02]),o)),c=G(W(o,Math.atan2(-s[2],s[1])*180/Math.PI),`standing`);return J([],`standing`,`side`,[q(e,{hands:n,feet:r,soles:xO}),q(c,{hands:n,feet:r,soles:xO})],{tempo:{up:.45,down:.45,pause:.1}})}(),"side-crawl":function(){let e=ck(),t=.06,n=(e,t)=>[e[0]+t,e[1],e[2]],r=r=>{let i=t*r,a=r%2?-.03:t/2,o=-a;return{...e,hips:n(e.hips,i),chest:n(e.chest,i),head:n(e.head,i),hands:[n(e.hands[0],i+a),n(e.hands[1],i+o)],feet:[n(e.feet[0],i+o),n(e.feet[1],i+a)]}},i=Array.from({length:9},(e,t)=>r(t));return J([],`standing`,`threeQuarter`,[...i,...i.slice(1,-1).reverse()],{cycle:!0,steps:!0,tempo:{up:2.4,down:2.4}})}(),"kick-through":function(){let e={...ck(),knees:[[.15,.1,1],[.15,.1,1]],elbows:[[.4,-.3,-1],[.4,-.3,-1]],toes:[[0,0,1],[0,0,1]]},t=e.hands[0],n=e.feet[1],r=[-.05,.23,.02],i=e=>({hips:r,chest:W(r,e).chest,roll:-1.35}),a=i(v4(-140,-40,e=>y4(lk(i(e),`standing`).sh[0],t)-B*H(.95))),o=lk(a,`standing`),s=m2(a,{kit:[],start:`standing`,camera:`side`,frames:[]}).lower,c=yO([-.7,1,.1]),l=[-r2.dot(c,s.left),r2.dot(c,s.up),r2.dot(c,s.forward)],u=yO(gO(vO(s.up,.45),[0,1,0])),d=[r2.dot(u,s.left),r2.dot(u,s.up),r2.dot(u,s.forward)],f=gO(o.hj[0],vO(yO([-1,-.12,.45]),y2*H(.97))),p=yO(gO(o.sh[0],vO(o.sh[1],-1))),m=gO(gO(gO(o.sh[1],vO(o.fwd,.13)),vO(o.up,-.1)),vO(p,.035));return J([],`standing`,`threeQuarter`,[e,{...a,head:gO(a.chest,vO(o.up,.16)),tilt:0,nod:-.1,grip:.8,palm:[[0,0,0],p],hands:o.world([t,m]),feet:o.world([[f[0],Math.max(.07,f[1]),f[2]],n]),soles:[`relaxed`,`toes`],toes:[[-1,0,0],[-.86,0,.5]],elbows:[[.4,-.3,-1],[.3,-.3,-1]],knees:[d,l]}],{alternate:!0,tempo:{up:.55,down:.55,pause:.15}})}(),"side-roll":function(){let e=(e,t,n)=>{let r=[t,n,.1],i={hips:r,chest:W(r,90).chest,roll:e},a=lk(i,`lying`),o=e=>[e[0],Math.max(.035,e[1]),e[2]-(B*H(.985)+s2)],s=t=>Math.max(e>2?.085:.06,t[1]),c=e=>[e[0],s(e),e[2]+Math.sqrt((y2*H(.97))**2-(e[1]-s(e))**2)],l=[o(a.sh[0]),o(a.sh[1])],u=[c(a.hj[0]),c(a.hj[1])],d=(e,t,n,r)=>{let i=e[0][1]<=e[1][1]?0:1,a=1-i;if(e[a][1]-e[i][1]<.05)return e;let o=[e[0],e[1]],s=e[i][1]+r,c=e[i][0],l=t[a],u=Math.sqrt(Math.max(0,n*n-(l[1]-s)**2-(l[0]-c)**2));return o[a]=[c,s,l[2]+Math.sign(e[a][2]-l[2])*u],o};return l=d(l,a.sh,B*H(.985)+s2,.06),u=d(u,a.hj,y2*H(.97),.075),{...i,head:gO(i.chest,vO(a.up,.16)),hands:a.world(l),feet:a.world(u),soles:SO}},t=e(0,0,.075),n=e(Math.PI/2,.13,.135);return J([`mat`],`lying`,`high`,[n,e(Math.PI,.26,.085),n,t],{cycle:!0,tempo:{up:1.6,down:1.6}})}(),"cherry-pickers":function(){let e=r3(.2,0),t=G(W([0,.5,0],0),`standing`),n=q(t,{hands:K(t,[.15,1,.05],.96),feet:e,soles:bO}),r=G(W([-.02,.5,0],0,15),`standing`),i=q(r,{hands:[t4(r,0,[.4,-.6,.1],.9),t4(r,1,[-.5,1,.05],.96)],feet:e,soles:bO}),a=G(W([.02,.48,-.05],-45,10),`standing`),o=q(a,{hands:[gO(a.sh[0],vO(yO([.45,-.3,-.3]),B*.85)),gO(a.sh[1],vO(yO([.2,-.7,.7]),B*H(.96)))],feet:e,soles:bO,twist:.35}),s=gO(e[0],[-.05,.1,.1]),c=e=>({hips:[.04,e,-.1],chest:W([.04,e,-.1],-100,20).chest,twist:.7}),l=c(v4(.34,.52,e=>B*H(.96)-y4(lk(c(e),`standing`).sh[1],s))),u=lk(l,`standing`),d={...l,head:gO(l.chest,vO(u.up,.16)),nod:-.2,hands:[gO(u.sh[0],vO(yO([.55,.35,-.55]),B*H(.92))),s],feet:e,soles:bO},f=G(W([.01,.49,-.04],-30,6),`standing`);return J([],`standing`,`front`,[n,i,o,d,d,q(f,{hands:K(f,[.15,-.25,1],.95),feet:e,soles:bO})],{alternate:!0,cycle:!0,times:[.35,.35,.35,.2,.45,.4]})}(),"shoulder-rolls":function(){let e=G(W([0,C4,0],0),`standing`);return J([],`standing`,`threeQuarter`,Array.from({length:8},(t,n)=>{let r=n/8*2*Math.PI,i=Math.sin(r)>0?.026*Math.sin(r):.008*Math.sin(r),a={...q(e,{feet:r3(),soles:bO}),shrug:i,retract:-.016*Math.cos(r)},{sh:o}=lk(a,`standing`);return{...a,hands:[gO(o[0],[.03,-B*H(.96),.02]),gO(o[1],[-.03,-B*H(.96),.02])]}}),{cycle:!0,frame:`upper`,tempo:{up:1.2,down:1.2}})}(),"slow-breathing":function(){let e=q(G(W([0,.1,0],-6),`floorSit`),{hands:[[.18,.148,.085],[-.18,.148,.085]],feet:[[-.05,.062,.13],[.05,.06,.175]],soles:[`auto`,`auto`],knees:[[1,-.1,.45],[1,-.1,.45]],palm:[[0,-1,0],[0,-1,0]],nod:.12});return h3([`mat`],`floorSit`,`front`,e,{...e,chest:gO(e.chest,[0,-.006,0]),head:gO(e.head,[0,-.006,0]),shrug:-.004})}()},{add:dk,sub:fk,norm:pk,scale:mk,dot:hk}=r2,gk=(e,t,n)=>[hk(e.out[t],n),hk(e.up,n),hk(e.fwd,n)];function _k(e,t=.985){let n=e.frames.map(n=>{let r=n.hands;for(let i=0;i<60;i++){let i=m2({...n,hands:r},e),a=[0,1].map(e=>Math.hypot(...fk(i.hands[e],i.shoulders[e]))-B*H(t)),o=a[0]>a[1]?0:1;if(a[o]<=1e-4)break;let s=mk(pk(fk(i.shoulders[o],i.hands[o])),a[o]);r=[dk(r[0],s),dk(r[1],s)]}return{...n,hands:r}});return{...e,frames:n}}var vk=[`flat`,`flat`];function yk(e){let t=[.035,V,0],n=G(W([0,.165,e?-.12:-.13],e?-28:-44),`standing`),r=G(W([0,C4-.003,e?.03:0],e?-6:-3),`standing`),i=e=>[[.022,e+.05,.225],[-.022,e,.225]],a=(n,r,a)=>q(n,{hands:e?i(a):n4(n,[.02,.05,1],.96),grip:+!!e,feet:[t,dk(n.hj[1],mk(pk(r),y2*H(.975)))],soles:[`flat`,`flexed`],knees:[gk(n,0,[.12,.7,1]),gk(n,1,[0,1,.1])]});return J(e?[`post`]:[],`standing`,`side`,[{...a(n,[-.16,0,1],e?.4:0),bend:.25,nod:-.4},a(r,[-.08,-.9,.42],.68)],{palms:`neutral`,handle:[0,1,0],tempo:{up:1.3,down:2.4,pause:.4}})}function bk(e=0){let t=.035,n=G(W([0,t+z.thigh-z.hip[1],0],e),`kneeling`),r=[n.hj[0][0],t,n.hj[0][2]];return{r:n,legs:{feet:[[r[0],.035,r[2]-z.shin*.99],[-.08,V,n.hj[1][2]+z.thigh*.98]],soles:[`pointed`,`flat`],knees:[gk(n,0,[0,-.6,1]),gk(n,1,[0,1,.6])]}}}function xk(e){let t=[[.1,V],[.05,V],[0,V],[-.05,V],[-.1,V+.012],[-.04,.08],[.035,.09],[.09,.066]],n=[.51,.513,.516,.513,.51,.513,.516,.513],r=t.map((r,i)=>{let a=G(W([0,n[i],0],0),`standing`),[o,s]=t[i],[c,l]=t[(i+4)%8],u=K(a,[.24,-1,.03],.97);return q(a,{feet:[[.07,l,c],[-.07,s,o]],soles:[i===0?`toes`:`flat`,i===4?`toes`:`flat`],grip:1,hands:e?u:[u[0],t4(a,1,[.14,-1,c/.1*-.12],.95)]})});return J([e?`dumbbells`:`dumbbell`],`standing`,`threeQuarter`,r,{cycle:!0,tempo:{up:.45,down:.45},palms:`neutral`,...e?{}:{held:0}})}var Sk={"smith-squat":function(){let e=r3(.13,.08),t=e=>i4(e,[.24,.1,-.08]),n=G(W([0,.505,0],-4),`standing`),r=t(n)[0][2],i=e=>G(W([0,.25,e],-22),`standing`),a=i(v4(-.4,.2,e=>t(i(e))[0][2]-r)),o={feet:e,...n3(-22),grip:1};return J([`smith`],`standing`,`threeQuarter`,[q(a,{hands:t(a),...o,nod:-.2}),q(n,{hands:t(n),...o})],{elbows:[.4,-1,-.6]})}(),"assisted-pistol-squat":yk(!0),"pistol-squat":yk(!1),"shrimp-squat":function(){let e=[.03,V,.06],t=(t,n)=>{let r=dk(t.hj[1],n);return q(t,{hands:[n4(t,[.02,.02,1],.96)[0],dk(r,[-.015,.1,.01])],feet:[e,r],soles:[`flat`,`pointed`],grip:.25,knees:[gk(t,0,[.1,.4,1]),gk(t,1,[0,-1,.05])],elbows:[[.4,-1,0],[.6,0,-1]]})},n=[0,-.02,-.15],r=e=>G(W([0,e,-.08],-31),`standing`),i=v4(.15,.4,e=>{let t=r(e);return u4(t.hj[1],dk(t.hj[1],n),[0,-1,.05])[1]-.04}),a=G(W([0,C4-.003,.03],-8),`standing`);return J([],`standing`,`side`,[{...t(r(i),n),nod:-.4},t(a,n)],{mirrored:!0,tempo:{up:1.2,down:2.4,pause:.4}})}(),"back-extension":function(){let e=Math.SQRT1_2,t=[0,.5,.05],n=t=>[0,1].map(n=>dk(t.hj[n],[n?-.01:.01,-e*y2*H(.99),-e*y2*H(.99)])),r=G(W(t,-46),`standing`),i=G(W(t,-122),`standing`),a=n(r),o=e=>q(e,{hands:[i4(e,[-.065,.09,.046])[0],i4(e,[-.055,.065,.065])[1]],wrist:[.55,.45],feet:a,soles:[`flexed`,`flexed`],toes:[[0,0,1],[0,0,1]],palm:[mk(e.fwd,-1),mk(e.fwd,-1)],knees:[gk(e,0,[0,-1,1]),gk(e,1,[0,-1,1])]});return J([`backExtension`],`standing`,`side`,[o(i),o(r)],{elbows:[.55,-1,.35]})}(),dips:function(){let e=.64,t=T2(.15,e,0),n=(e,t,n)=>{let r=G(W([0,0,0],e),`standing`).sh[0];return G(W([0,t-r[1],n-r[2]],e),`standing`)},r=e=>[0,1].map(t=>dk(e.hj[t],[t?.075:-.075,-.3,t?-.2:-.23])),i=e=>q(e,{hands:t,feet:r(e),grip:1,soles:[`pointed`,`pointed`],knees:[gk(e,0,[.1,-.6,1]),gk(e,1,[-.1,-.6,1])]});return J([`dipBars`],`standing`,`threeQuarter`,[i(n(-26,.755,.085)),i(n(-9,e+B*H(.965),.01))],{palms:`neutral`,elbows:[.12,.1,-1]})}(),"archer-push-up":function(){let e=[0,b2,.42],t=t=>{let n=v4(-30,60,n=>G(_4(e,n,`prone`),`prone`).sh[0][1]-t);return G(_4(e,n,`prone`),`prone`)},n=.31,r=n-z.shoulder[0],i=t(U+Math.sqrt((B*H(.97))**2-r**2)),a=t(.12),o=T2(n,U,i.sh[0][2]-.01),s=Math.sqrt((B*H(.985))**2-(a.sh[1][1]-U)**2)-r,c={hands:o,feet:T2(.115,b2,.395),nod:-.55},l=q(a,c);return J([],`prone`,`rear`,[q(i,c),{...l,hips:dk(l.hips,[s*.35,0,0]),chest:dk(l.chest,[s*.74,0,0])}],{alternate:!0,mirrored:!0,elbows:[.6,-.5,-.5],tempo:{up:1.8,down:1.1,pause:.3}})}(),"one-arm-push-up-negative":function(){let e=[0,b2,.42],t=G(_4(e,v4(-30,60,t=>G(_4(e,t,`prone`),`prone`).sh[0][1]-(U+B*H(.96))),`prone`),`prone`).sh[0][2]-.01,n=T2(.1,U,t),r=b4(e,n,.96,`prone`,`above`),i=b4(e,n,.42,`prone`,`above`),a=[-.17,U,t],o={feet:T2(.19,b2,.4),nod:-.55},s=e=>dk(e.t.hips,dk(dk(mk(e.out[1],.01),mk(e.up,.09)),mk(e.fwd,-.1))),c=e=>q(e,{...o,hands:[n[0],s(e)],elbows:[[.4,-1,-.3],[1,-.4,-.6]]}),l=e=>q(e,{...o,hands:[n[0],a],elbows:[[.4,-1,-.3],[.6,-.8,-.3]]});return J([],`prone`,`threeQuarter`,[c(r),c(i),l(i),l(r)],{cycle:!0,steps:!0,times:[4,.8,1.2,.8]})}(),"half-kneeling-db-press":function(){let{r:e,legs:t}=bk(),n=p4(e)[1];return J([`mat`,`dumbbell`],`kneeling`,`threeQuarter`,[q(e,{...t,hands:[r4(e,[.045,.02,.085])[0],n],grip:1}),q(e,{...t,hands:[t4(e,0,[.04,1,.03],.97),n],grip:1})],{held:0,palms:`neutral`,elbows:[.4,-1,.35]})}(),"half-kneeling-db-chop":function(){let{r:e,legs:t}=bk(-3),n=(n,r)=>{let i={...q(e,{...t,grip:1}),twist:n},{shoulders:a,upper:o}=m2(i,{kit:[],start:`kneeling`,camera:`front`,frames:[]}),s=dk(dk(dk(d4(a),mk(o.left,r[0])),mk(o.up,r[1])),mk(o.forward,r[2]));return{...i,hands:[dk(s,mk(o.left,.094)),dk(s,mk(o.left,-.094))],palm:[mk(o.left,-1),o.left]}};return _k(J([`mat`,`dumbbellEnds`],`kneeling`,`threeQuarter`,[n(-.85,[.03,-.15,.25]),n(.6,[.05,.31,.13])],{palms:`ends`,elbows:[.35,-1,0],tempo:{up:1.2,down:1.2,pause:.35}}))}(),"inverted-row":function(){let e=[0,V+.01,.46],t=T2(.165,.41,G(_4(e,v4(-60,80,t=>G(_4(e,t,`lying`),`lying`).sh[0][1]-.2),`lying`),`lying`).sh[0][2]+.06),n=b4(e,t,.97,`lying`,`below`),r=b4(e,t,.46,`lying`,`below`),i={hands:t,feet:T2(.07,e[1],e[2]),soles:[`flexed`,`flexed`],grip:1,nod:.15};return J([`smithBar`],`lying`,`threeQuarter`,[q(n,i),{...q(r,i),retract:.02}],{elbows:[.7,-1,-.5]})}(),"pallof-press":function(){let e=G(W([0,.51,-.01],-5),`standing`),t=r3(.11,0),n=e.sh[0][1]-.05,r=e=>[[.024,n,e],[-.024,n,e+.006]],i=e.sh[0][2]+Math.sqrt((B*H(.97))**2-(e.sh[0][0]+.024)**2-.05**2),a={feet:t,soles:vk,grip:1};return _k(J([`cableHandle`],`standing`,`threeQuarter`,[q(e,{...a,hands:r(e.chest[2]+.1)}),q(e,{...a,hands:r(i)})],{mirrored:!0,pulleyAt:[.75,n,.12],elbows:[.9,-1,0],tempo:{up:1.2,down:1.6,pause:.8}}))}(),"cable-woodchop":function(){let e=e=>[dk(e,[.022,.012,0]),dk(e,[-.022,-.012,0])],t=G(W([.02,.5,0],-3),`standing`),n=G(W([-.05,.43,-.04],-24),`standing`),r=[[.15,V,0],[-.15,V,0]];return _k(J([`cableHandle`],`standing`,`threeQuarter`,[{...q(t,{hands:e([.2,.9,.16]),feet:r,soles:vk,toes:[[.15,0,1],[-.15,0,1]],knees:[[.15,0,1],[.15,0,1]],grip:1}),twist:.7,turn:.15},{...q(n,{hands:e([-.25,.47,.15]),feet:[[.15,V+.03,-.01],r[1]],soles:[`toes`,`flat`],toes:[[-.75,0,.7],[-.2,0,1]],knees:[[-.5,0,1],[.15,0,1]],grip:1}),twist:-.6,turn:-.3}],{mirrored:!0,pulleyAt:[.62,1.16,.12],elbows:[.5,-1,0],tempo:{up:1.1,down:1.8,pause:.4}}))}(),"hollow-hold":function(){let e=l3(),t={...q(e,{feet:[o4(e,0,[-.06,.42,1],.985),o4(e,1,[-.06,.42,1],.985)],soles:[`pointed`,`pointed`]}),chest:dk(e.chest,[0,.045,.004]),bend:.45,nod:.35},n=K(e,[-.12,1,.62],.97),r={...t,hands:[0,1].map(t=>dk(n[t],mk(pk(fk(n[t],e.sh[t])),s2*.9))),elbows:[[1,0,0],[1,0,0]]},i=m3(`lying`);return J([`mat`],`lying`,`side`,[r,{...r,chest:dk(r.chest,[0,-.003,0])}],{hold:!0,entry:i})}(),"bird-dog":function(){let e=m3(`quadruped`),t=G({hips:e.hips,chest:e.chest},`quadruped`),n={...e,hands:[dk(t.sh[0],mk(pk([.05,.02,-1]),B*H(.97)+s2)),e.hands[1]],feet:[e.feet[0],dk(t.hj[1],mk(pk([0,.02,1]),y2*H(.98)))],soles:[`pointed`,`flexed`],nod:-.15,knees:[e.knees?.[0]??gk(t,0,[0,-1,-.3]),gk(t,1,[0,-1,0])],palm:[[-1,0,0],[0,0,0]]},r={...e,nod:-.15,knees:[gk(t,0,[0,-1,-.3]),gk(t,1,[0,-1,-.3])]};return J([`mat`],`quadruped`,`side`,[r,{...n,knees:[r.knees[0],n.knees[1]]}],{alternate:!0,tempo:{up:1.3,down:1.3,pause:.7}})}(),"farmer-carry":xk(!0),"suitcase-carry":xk(!1),"preacher-curl":function(){let e=G(W([0,.32,0],-14),`seated`),t=pk([0,-.72,.7]),n=n=>dk(dk(e.sh[n],mk(t,z.upperArm)),[n?.02:-.02,0,0]),r=e=>[0,1].map(t=>dk(n(t),mk(pk([t?.1:-.1,e[1],e[2]]),z.foreArm*.985))),i={feet:T2(.15,V,.27),soles:vk,grip:1,elbows:[gk(e,0,[0,-1,.3]),gk(e,1,[0,-1,.3])],nod:.2},a=r([0,-.55,.83]),o=r([0,1,-.12]);return J([`ezBar`,`preacher`],`seated`,`threeQuarter`,[q(e,{...i,hands:a}),q(e,{...i,hands:o})],{palms:`under`})}(),"db-shrug":function(){let e=w4(),t=.042,n=K(e,[.24,-1,.02],.97),r=r3();return J([`dumbbells`],`standing`,`front`,[{...q(e,{hands:n,feet:r,grip:1}),shrug:-.008},{...q(e,{hands:n.map(e=>dk(e,[0,t,0])),feet:r,grip:1}),shrug:t}],{palms:`neutral`,tempo:{up:.9,down:1.6,pause:.8}})}(),"hang-power-clean":function(){let e=r3(.1,-.01),t=e=>e.map((e,t)=>[t?-.16:.16,e[1],e[2]]),n=G(W([0,.468,-.08],-34),`standing`),r=G(W([0,.555,.015],5),`standing`),i=G(W([0,.52,0],-2),`standing`),a=G(W([0,.4,-.06],-12),`standing`),o=G(W([0,C4-.003,0],-2),`standing`),s=e=>t(g3.hands(e)),c=[[.5,-1,0],[.5,-1,0]],l=[g3.elbow,g3.elbow],u=[[1,.8,-.1],[1,.8,-.1]],d={knees:n3(-20).knees,toes:n3(-20).toes},f=(e,t,n)=>n4(e,[.17,-1,n],t),p=q(n,{hands:f(n,.97,-.02),feet:e,soles:vk,grip:1,elbows:c,nod:-.35,...d}),m={...q(r,{hands:f(r,.96,.32).map(e=>dk(e,[0,.03,0])),feet:r3(.1,-.01,V+.045),soles:[`toes`,`toes`],grip:1,elbows:c,...d}),shrug:.03},h={...q(i,{hands:t(i4(i,[.1,-.03,.12])),feet:r3(.11,-.01,V+.03),soles:[`toes`,`toes`],grip:1,elbows:u,...d}),shrug:.02},g=q(a,{hands:s(a),feet:r3(.13,-.01),soles:vk,grip:1,elbows:l,wrist:g3.wrist,...d}),_=q(o,{hands:s(o),feet:r3(.13,-.01),soles:vk,grip:1,elbows:l,wrist:g3.wrist,...d}),v=q(o,{hands:f(o,.96,.3),feet:e,soles:vk,grip:1,elbows:c,...d});return J([`barbell`],`standing`,`threeQuarter`,[p,m,h,g,g,_,_,{...q(o,{hands:t(i4(o,[.1,-.05,.13])),feet:e,soles:vk,grip:1,elbows:u,...d})},v],{cycle:!0,times:[.34,.2,.2,.25,.6,.5,.4,.4,.8]})}()},Ck=(e,...t)=>({...e,kit:[...e.kit,...t]}),wk={"bench-press":sC([`benchFlat`,`barbell`,`rack`],0,.24),"db-bench-press":sC([`benchFlat`,`dumbbells`],0),"incline-bench-press":sC([`benchIncline`,`barbell`,`rack`],30),"incline-db-press":sC([`benchIncline`,`dumbbells`],30),"db-floor-press":function(e){let t=l3(),n=T2(.15,V,.42);return J([...e,`mat`],`lying`,`threeQuarter`,[q(t,{hands:T2(.21,.165,-.12),feet:n,grip:1}),q(t,{hands:K(t,[.2,.1,1],.96),feet:n,grip:1})])}([`dumbbells`]),"db-fly":uC([`benchFlat`,`dumbbells`],`flat`),"incline-db-fly":uC([`benchIncline`,`dumbbells`],`incline`),"cable-fly":uC([`cable`],`cable`),"low-to-high-cable-fly":uC([`cable`],`lowHigh`),"pec-deck":uC([`machine`],`deck`),"push-up":pC(`floor`),"incline-push-up":pC(`incline`),"decline-push-up":pC(`decline`),"diamond-push-up":pC(`diamond`),"pike-push-up":pC(`pike`),"elevated-pike-push-up":pC(`elevatedPike`),"handstand-push-up-negative":pC(`handstand`),"explosive-push-up":pC(`explosive`),"clap-push-up":pC(`clap`),"scapular-push-up":pC(`scapular`),"bench-dip":function(){let e=T2(.15,x2+U,-.12),t=t=>G(m4([0,v4(e[0][1]+.02,.75,n=>y4(G(m4([0,n,-.08],2,`seated`),`seated`).sh[0],e[0])-B*H(t)),-.08],2,`seated`),`seated`),n=t(.96),r=t(.55),i=T2(.1,V,.36);return J([`box`],`seated`,`threeQuarter`,[q(r,{hands:e,feet:i}),q(n,{hands:e,feet:i})],{elbows:[.1,-.3,-1],palms:`neutral`})}(),"overhead-press":lC([`barbell`,`rack`]),"push-press":lC([`barbell`,`rack`],`push`),"landmine-press":lC([`landmine`],`landmine`),"seated-db-press":cC([`benchUpright`,`dumbbells`]),"arnold-press":cC([`benchUpright`,`dumbbells`],!0),"machine-shoulder-press":cC([`machine`]),"db-lateral-raise":mC([`dumbbells`]),"cable-lateral-raise":mC([`cable`]),"machine-lateral-raise":mC([`machine`],`seated`),"lean-away-lateral-raise":mC([`dumbbells`],`leanAway`),"backpack-lateral-raise":mC([`backpack`],`oneArm`),"db-rear-delt-fly":hC([`dumbbells`],`bent`),"backpack-rear-delt-fly":hC([`backpack`],`bentOne`),"reverse-pec-deck":hC([`machine`],`deck`),"face-pull":gC(),"prone-ytw":vC(`proneYTW`),"wall-slides":vC(`wallSlide`),"barbell-row":bC([`barbell`],`bent`),"t-bar-row":bC([`landmine`],`tbar`),"chest-supported-db-row":bC([`benchIncline`,`dumbbells`],`chestSupported`),"seated-cable-row":Ck(bC([`cable`,`machine`],`seatedCable`),`footplate`),"single-arm-db-row":bC([`benchFlat`,`dumbbell`],`single`),"backpack-row":bC([`backpack`],`backpack`),"table-row":bC([],`table`),"underhand-table-row":bC([],`underTable`),"single-arm-table-row":bC([],`singleTable`),"feet-elevated-table-row":bC([],`feetUpTable`),"towel-door-row":Ck(bC([],`towelDoor`),`towel`,`door`),"lat-pulldown":Ck(xC([`cableBar`,`machine`],`wide`),`thighPad`),"neutral-grip-pulldown":Ck(xC([`cableBar`,`machine`],`neutral`),`thighPad`),"single-arm-cable-pulldown":Ck(xC([`cable`,`machine`],`single`),`thighPad`),"straight-arm-pulldown":xC([`cableBar`],`straightArm`),"prone-towel-pulldown":Ck(xC([],`proneFloor`),`towel`),"towel-floor-pulldown":Ck(xC([],`towelSlide`),`towel`),"pull-up":TC(`wide`),"weighted-pull-up":TC(`wide`,[`pullupBar`,`dipBelt`]),"chin-up":TC(`under`),"scapular-pull-up":TC(`scapular`),"dead-hang":TC(`hang`),"db-pullover":function(){let e=o3();return J([`benchFlat`,`dumbbell`],`lying`,`side`,[q(e,{hands:K(e,[-.24,1,.12],.9),feet:s3,grip:1}),q(e,{hands:K(e,[-.24,.08,1],.9),feet:s3,grip:1})],{palms:`cup`,elbows:[.6,.3,.6]})}(),"db-curl":EC([`dumbbells`]),"cable-curl":EC([`cableBar`],`together`),"incline-db-curl":EC([`benchIncline`,`dumbbells`],`incline`),"backpack-curl":EC([`backpack`],`together`),"triceps-pushdown":ew([`cableBar`]),"overhead-cable-extension":tw([`cableRope`],`cable`),"db-overhead-extension":tw([`benchFlat`,`dumbbell`],`db`),"bodyweight-triceps-extension":tw([],`bodyweight`),"ez-bar-skull-crusher":nw([`benchFlat`,`barbell`]),"back-squat":rw([`barbell`,`rack`],`back`),"front-squat":rw([`barbell`,`rack`],`front`),"goblet-squat":rw([`kettlebell`],`goblet`),"heel-elevated-goblet-squat":Ck(rw([`kettlebell`],`heels`),`wedge`),"air-squat":rw([],`none`),"pause-air-squat":rw([],`pause`),"assisted-squat":rw([],`assisted`),"assisted-sissy-squat":rw([],`sissy`),"hack-squat":function(){let e=r3(.12,.12),t=G(W([0,.26,-.06],22),`standing`),n=G(W([0,.47,-.06],22),`standing`);return J([`machine`],`standing`,`threeQuarter`,[q(t,{hands:r4(t,[.04,.02,.08]),feet:e,grip:1}),q(n,{hands:r4(n,[.04,.02,.08]),feet:e,grip:1})])}(),"leg-press":Ck(function(){let e=G(W([0,.3,0],42),`seated`),t=a4(e,[.15,.03,.02]),n=t=>[o4(e,0,[.12,.55,.83],t),o4(e,1,[.12,.55,.83],t)],r=C2(30),i=oC([0,.55,.83]),a=oC(rC(aC([0,i[2],-i[1]],.88),aC(i,.47))),o={soles:[`soles`,`soles`],toes:[a,a]};return J([`machine`],`seated`,`side`,[q(e,{hands:t,feet:n(.55),...o,grip:1,nod:r}),q(e,{hands:t,feet:n(.95),...o,grip:1,nod:r})])}(),`footplate`),"leg-extension":Ck(function(){let e=i3(-2),t=a4(e,[.14,.05,.03]);return J([`machine`],`seated`,`side`,[q(e,{hands:t,feet:[s4(e,0,[0,-.9,.95],.72),s4(e,1,[0,-.9,.95],.72)],soles:[`relaxed`,`relaxed`],grip:1}),q(e,{hands:t,feet:[s4(e,0,[0,.05,1],.97),s4(e,1,[0,.05,1],.97)],soles:[`relaxed`,`relaxed`],grip:1})])}(),`shinPad`),deadlift:iw([`barbell`],`deadlift`),"romanian-deadlift":iw([`barbell`],`rdl`),"db-romanian-deadlift":iw([`dumbbells`],`rdl`),"single-leg-rdl":iw([`dumbbells`],`singleLeg`),"bw-single-leg-rdl":iw([],`singleLeg`),"kettlebell-swing":iw([`kettlebell`],`swing`),"db-swing":iw([`dumbbell`],`swing`),"hip-thrust":aw([`barbell`],`bench`),"db-hip-thrust":aw([`dumbbell`],`bench`),"elevated-single-leg-hip-thrust":aw([],`singleBench`),"glute-bridge":aw([],`floor`),"single-leg-glute-bridge":aw([],`singleFloor`),"split-squat":cw([],`split`),"bulgarian-split-squat":cw([],`bulgarian`),"db-bulgarian-split-squat":cw([`dumbbells`],`bulgarian`),"reverse-lunge":cw([],`reverse`),"db-reverse-lunge":cw([`dumbbells`],`reverse`),"db-walking-lunge":cw([`dumbbells`],`walking`),"step-up":cw([],`step`),"lateral-lunge":cw([],`lateral`),"cossack-squat":cw([],`cossack`),"lying-leg-curl":Ck(lw(`lying`),`heelPad`),"seated-leg-curl":Ck(lw(`seated`),`heelPad`,`thighPad`),"slider-leg-curl":lw(`slider`),"nordic-curl-negative":lw(`nordic`),"standing-calf-raise":uw([`machine`],`standing`),"db-calf-raise":uw([`dumbbells`],`standing`),"single-leg-calf-raise":uw([],`single`),"seated-calf-raise":uw([`thighPad`],`seated`),"cable-crunch":function(){let e=d3(0,-12),t=d3(-10,-74),n=e=>r4(e,[-.08,.07,.12]);return J([`cableRope`],`kneeling`,`side`,[q(e,{hands:n(e),feet:f3,grip:1}),q(t,{hands:n(t),feet:f3,grip:1,bend:.6})],{palms:`neutral`,elbows:[.2,-.2,1],pulley:`overhead`})}(),"hanging-leg-raise":mw(`hanging`),"lying-leg-raise":mw(`lying`),"reverse-crunch":mw(`reverse`),"ab-wheel-rollout":function(){let e=(e,t)=>{let n=v4(0,85,n=>K(d3(n,-(n+e)),t,.96)[0][1]-.082),r=d3(n,-(n+e));return{r,hands:K(r,t,.96)}},t=e(15,[.02,1,.9]),n=e(62,[.02,.42,1]);return J([`mat`,`abwheel`],`kneeling`,`side`,[q(t.r,{hands:t.hands,feet:f3,grip:1}),q(n.r,{hands:n.hands,feet:f3,grip:1,bend:.35})])}(),plank:hw(`front`),"long-lever-plank":hw(`longLever`),"side-plank":hw(`side`),"copenhagen-plank":hw(`copenhagen`),"box-jump":gw(`boxJump`),"broad-jump":gw(`broadJump`),"squat-jump":gw(`squatJump`),"tuck-jump":gw(`tuckJump`),"kneeling-jump":gw(`kneelingJump`),"lateral-bounds":gw(`bounds`),"single-leg-hops":gw(`hops`),"split-squat-jump":gw(`splitJump`),"trap-bar-jump":gw(`trapBarJump`),"med-ball-chest-pass":gw(`chestPass`),"med-ball-rotational-throw":gw(`rotational`),"med-ball-slam":gw(`slam`),"db-snatch":gw(`snatch`),"cable-external-rotation":_C(`cable`),"band-external-rotation":_C(`band`),"db-90-90-external-rotation":_C(`db9090`),"band-pull-apart":function(){let e=w4(),t=r3();return J([`band`],`standing`,`front`,[q(e,{hands:K(e,[-.12,0,1],.96),feet:t,grip:1}),q(e,{hands:K(e,[1,0,.1],.96),feet:t,grip:1})])}(),"band-seated-row":bC([`bandFeet`],`floorSeated`),"band-pulldown":xC([`bandDoor`],`kneeling`),"band-face-pull":gC([`bandDoor`]),"banded-push-up":Ck(pC(`floor`),`bandBack`),"band-overhead-press":lC([`bandFeet`]),"band-lateral-raise":mC([`bandFeet`]),"band-curl":EC([`bandFeet`]),"band-triceps-pushdown":ew([`bandDoor`]),"band-overhead-extension":tw([`bandFeet`],`band`),"band-leg-curl":lw(`band`),"banded-lateral-walk":pw(`lateralWalk`),"single-leg-stand-reach":pw(`reach`),"tandem-walk":pw(`tandem`),"leg-swings-front":fw(`front`),"leg-swings-side":fw(`side`),...EE,...dD,...CD,...hO,...uk,...Sk,"barbell-reverse-lunge":{...cw([`barbell`],`reverse`),elbows:[.4,-1,-.6]},"close-grip-bench-press":sC([`benchFlat`,`barbell`,`rack`],0,.15),"assisted-pull-up":function(){let e=TC(`wide`,[`pullupBar`,`bandAssist`]),t=e.frames.map(e=>{let t=G({hips:e.hips,chest:e.chest},`hanging`),n=rC(t.hj[1],aC(oC([.03,-.62,.78]),z.thigh)),r=[o4(t,0,[0,-1,.02],.96),rC(n,aC(oC([0,-.45,-1]),z.shin*.98))];return{...e,feet:r,knees:[[.1,0,1],[0,.3,1]]}});return{...e,frames:t}}(),"negative-pull-up":(e=>({...e,frames:[e.frames[1],e.frames[0]],cycle:!0,times:[3.6,1.1]}))(TC(`wide`)),"barbell-curl":EC([`barbell`],`bar`),"trap-bar-deadlift":iw([`trapbar`],`trapBar`),"good-morning":iw([`barbell`],`goodMorning`),"cable-pull-through":iw([`cableRope`],`pullThrough`),"db-step-up":cw([`dumbbells`],`step`),"machine-chest-press":function(){let e=i3(-8);return J([`machine`],`seated`,`side`,[q(e,{hands:r4(e,[.095,-.045,.095]),feet:a3,grip:1}),q(e,{hands:K(e,[.06,-.06,1],.96),feet:a3,grip:1})],{elbows:[1,-.45,-.3]})}(),"hanging-knee-raise":mw(`hangingKnee`),"hammer-curl":{...EC([`dumbbells`]),palms:`neutral`},"db-squat":rw([`dumbbells`],`sides`),"dead-bug":function(){let e=l3(.1),t=t=>t4(e,t,[0,.05,1],.96),n=t=>t4(e,t,[0,1,.12],.96),r=t=>rC(rC(e.hj[t],aC(e.fwd,z.thigh)),aC(e.up,-z.shin*.97)),i=t=>s4(e,t,[0,-1,.14],.97),a=q(e,{hands:[t(0),t(1)],feet:[r(0),r(1)],knees:[[0,.2,1],[0,.2,1]]});return J([`mat`],`lying`,`threeQuarter`,[a,q(e,{hands:[t(0),n(1)],feet:[i(0),r(1)],knees:[[0,.2,1],[0,.2,1]]}),a,q(e,{hands:[n(0),t(1)],feet:[r(0),i(1)],knees:[[0,.2,1],[0,.2,1]]})],{palms:`neutral`,cycle:!0,times:[.5,1.3,.5,1.3]})}(),"db-skull-crusher":{...nw([`benchFlat`,`dumbbells`]),palms:`neutral`}},Tk=1.6,Ek=.5,eA=[.2,.35,.45],tA=.3,nA=[[`standing`],[`kneeling`,`quadruped`,`prone`],[`floorSit`,`lying`,`sideLying`,`seated`]];function rA(e,t){return e===t||nA.some(n=>n.includes(e)&&n.includes(t))}function iA(e,t){if(!rA(e.start,t.start))return!1;let n=e.left??[1,0,0],r=t.left??[1,0,0];return Math.hypot(n[0]-r[0],n[1]-r[1],n[2]-r[2])<.001}var aA={standing:[0,.515,0],seated:[0,.32,0],inclined:[0,.32,.06],lying:[0,.32,.1],prone:[0,.2,.1],kneeling:[0,.25,.05],quadruped:[0,.3,0],hanging:[0,.7,0],floorSit:[0,.1,0],sideLying:[0,.12,.05]},oA={standing:[[-.3,0,-.15],[.3,1,.2]],seated:[[-.3,0,-.15],[.3,.75,.35]],inclined:[[-.3,0,-.25],[.3,.7,.45]],lying:[[-.3,0,-.45],[.3,.55,.5]],prone:[[-.3,0,-.5],[.3,.4,.45]],kneeling:[[-.3,0,-.3],[.3,.75,.3]],quadruped:[[-.3,0,-.4],[.3,.45,.4]],hanging:[[-.3,.15,-.15],[.3,1.25,.2]],floorSit:[[-.3,0,-.15],[.3,.55,.55]],sideLying:[[-.3,0,-.45],[.3,.35,.5]]},sA=30,cA=.08,lA=.27;function uA(e){let t=[],n=e.kit.includes(`barbell`)?.6:e.kit.includes(`trapbar`)?.42:e.kit.includes(`cableBar`)?.28:0;for(let r of e.alternate?[...e.frames,...e.frames.map(r5)]:e.frames){for(let e of[r.hips,r.chest,r.head,...r.hands??[],...r.feet??[]])e&&t.push(e);if(r.hips&&r.chest){let e=new L(r.chest[0]-r.hips[0],r.chest[1]-r.hips[1],r.chest[2]-r.hips[2]);e.lengthSq()>1e-6&&t.push(new L(...r.chest).addScaledVector(e.normalize(),lA).toArray())}if(n&&r.hands){let[e,i]=r.hands,a=new L(e[0]-i[0],e[1]-i[1],e[2]-i[2]);if(a.lengthSq()<1e-6)continue;a.normalize().multiplyScalar(n);let o=new L((e[0]+i[0])/2,(e[1]+i[1])/2,(e[2]+i[2])/2);t.push(o.clone().add(a).toArray(),o.clone().sub(a).toArray())}}return t}function dA(e,t){if(e.frame!==`upper`)return t;let n=Math.min(...e.frames.map(t=>(t.hips??aA[e.start])[1]));return t.filter(e=>e[1]>=n-.05)}function fA(e,t,n=2.2,r,i=!1){let a=r?.length?r:mA(oA[t]),o=new L(..._x({camera:e,mirrored:i})).normalize(),s=new L(0,1,0).cross(o).normalize(),c=o.clone().cross(s).normalize(),l=a.reduce((e,t)=>e.add(new L(...t)),new L).divideScalar(a.length),u=1/0,d=-1/0,f=1/0,p=-1/0;for(let e of a){let t=new L(...e).sub(l);u=Math.min(u,t.dot(s)-cA),d=Math.max(d,t.dot(s)+cA),f=Math.min(f,t.dot(c)-cA),p=Math.max(p,t.dot(c)+cA)}let m=l.clone().addScaledVector(s,(u+d)/2).addScaledVector(c,(f+p)/2),h=Math.tan(sA*Math.PI/360)*.92,g=h*n,_=.5;for(let e of a){let t=new L(...e).sub(m),n=t.dot(o);_=Math.max(_,n+(Math.abs(t.dot(s))+cA)/g,n+(Math.abs(t.dot(c))+cA)/h)}return{pos:m.clone().addScaledVector(o,_).toArray(),target:m.toArray(),fov:sA}}function pA(e,t,n){let r=(e,t)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];return{pos:r(e.pos,t.pos),target:r(e.target,t.target),fov:e.fov+(t.fov-e.fov)*n}}function mA([e,t]){let n=[];for(let r of[e[0],t[0]])for(let i of[e[1],t[1]])for(let a of[e[2],t[2]])n.push([r,i,a]);return n}function hA(e){let t=_x(e),n=Math.hypot(t[0],t[2])||1,r=t[0]/n,i=t[2]/n;return[-r*1.6-i*1.6,1.3,-i*1.6+r*1.6]}var gA=e=>e.hold?.7:1;function _A(e){return e.filter(e=>e.name!==`socks`).flatMap(e=>Array.isArray(e.material)?e.material:[e.material])}var vA={kit:[],start:`standing`,camera:`front`,hold:!0,frames:[{hips:[0,.515,0],chest:[0,.717,0],hands:[[.15,.53,.02],[-.15,.53,.02]],feet:[[.09,z.ankle,-.02],[-.09,z.ankle,-.02]]}]},yA=[`l`,`r`],bA=[45,70,40],xA=.0075,SA=.028,CA=.034,wA=[42,52,8],TA={flat:[[.8,.12,.58],[.93,.03,.36],[.98,0,.18]],ends:[[.45,.5,.75],[.5,.85,-.1],[.45,.85,-.35]],rest:[[.86,.36,.36],[.94,.3,.12],[.97,.22,0]],grip:[[.5,.85,.15],[.6,.65,-.45],[.5,.1,-.86]]},EA=.35,ej=10,tj=14,nj=12,rj=7031350,ij=[`thumb`,`index`,`middle`,`ring`,`pinky`],$=e=>new L(...e),aj=e=>new L(e.x,0,e.z);function oj(e,t){let n=e.getObjectByName(`wall`);if(!n)return null;let r=new _a().setFromObject(n),i=r.getSize(new L),a=r.getCenter(new L),o=i.x<i.z?`x`:`z`,s=Math.sign(a[o]-t[o===`x`?0:2])||1,c=o===`x`?new L(s,0,0):new L(0,0,s),l=a.clone();return l[o]-=s*i[o]/2,{n:c,at:l}}var sj=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};async function cj(t,n){let r=t.getContext(`webgl2`,{antialias:!0,alpha:!0});if(!r)throw Error(`WebGL2 is not available`);let i=new y0({canvas:t,context:r,antialias:!0,alpha:!0});i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.toneMapping=4,i.outputColorSpace=ht,i.shadowMap.enabled=!0,i.shadowMap.type=2,i.setClearColor(0,0);let a=new na;a.add(new of(0xffffff,2763310,1.1));let o=new Tf(0xffffff,2.4);o.position.set(1.4,2.6,2),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-1.2,right:1.2,top:1.4,bottom:-.6,near:.1,far:6}),o.shadow.bias=-5e-4,o.shadow.normalBias=.02,o.target.position.set(0,.4,0),a.add(o,o.target);let s=new Tf(0xe50914,1.8);s.position.set(...hA({camera:`front`,mirrored:!1}));let c=new Tf(0xffffff,.55);c.position.set(-1.4,.8,1.3),a.add(s,c);let l=new Ts(new iu(5,5),new su({opacity:.3}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,a.add(l);let u=new vf(sA,2.2,.05,30),d=(await new C0().loadAsync(`/forge/demo/${n.sex}/body.gltf`)).scene,f=[];d.traverse(e=>{e.isSkinnedMesh&&f.push(e)});let p=f.reduce((e,t)=>t.geometry.getAttribute(`position`).count>e.geometry.getAttribute(`position`).count?t:e);p.geometry.computeBoundingBox();let m=p.geometry.boundingBox.max.y-p.geometry.boundingBox.min.y,h=new bi;h.scale.setScalar(1/m),h.add(d),a.add(h);for(let e of f){e.frustumCulled=!1,e.castShadow=!0;let t=e.material;t.vertexColors=!1,/hair/i.test(t.name)&&t.color.set(rj)}let g=p.material,_=p.skeleton.bones.map(e=>e.name),v=S3(p.geometry.getAttribute(`position`).array,p.geometry.getAttribute(`skinIndex`).array,p.geometry.getAttribute(`skinWeight`).array,_,m,n.sex),y=ob(p),b=e6(p,v,{height:m,armhole:n.sex===`female`?.07:.086});for(let e of b)e.frustumCulled=!1,e.castShadow=!0,p.parent.add(e);t6(p,b);let x=y6(p),S=b.find(e=>e.name===`socks`);x&&S&&(p.parent.add(x),b6(S,m));let C=_A(b),w=e=>{let t=p.skeleton.bones.find(t=>t.name===e);if(!t)throw Error(`model is missing bone ${e}`);return t};for(let e of yA){let t=[[`upperarm_${e}`,`lowerarm_${e}`,z.upperArm],[`lowerarm_${e}`,`hand_${e}`,z.foreArm],[`thigh_${e}`,`calf_${e}`,z.thigh],[`calf_${e}`,`foot_${e}`,z.shin]];for(let[e,n,r]of t){d.updateMatrixWorld(!0);let t=w(e).getWorldPosition(new L).distanceTo(w(n).getWorldPosition(new L));t>1e-6&&w(n).position.multiplyScalar(r/t)}}d.updateMatrixWorld(!0);let ee=new Map(p.skeleton.bones.map(e=>[e,e.quaternion.clone()])),T=e=>e.getWorldQuaternion(new Cn),E=e=>e.getWorldPosition(new L),D=w(`pelvis`),O=T(D),k=lj(function(e,t){let n=t.clone().sub(e).normalize(),r=new L(1,0,0).sub(n.clone().multiplyScalar(n.x)).normalize(),i=r.clone().cross(n);return{up:n.toArray(),left:r.toArray(),forward:i.toArray()}}(E(D),E(w(`spine_03`)))),A=yA.map(e=>({upper:w(`upperarm_${e}`),lower:w(`lowerarm_${e}`),hand:w(`hand_${e}`)})),te=yA.map(e=>p.skeleton.bones.find(t=>t.name===`clavicle_${e}`)),j=yA.map(e=>({upper:w(`thigh_${e}`),lower:w(`calf_${e}`),foot:w(`foot_${e}`),ball:w(`ball_${e}`),toe:p.skeleton.bones.find(t=>t.name===`ball_leaf_${e}`)})),M=new L(0,0,1),ne=A.map(e=>uj(e.upper,e.lower,M)),N=j.map(e=>uj(e.upper,e.lower,new L(0,0,-1))),re=j.map(e=>E(e.foot).distanceTo(E(e.ball))),ie=j.map(e=>{let t=e.toe?E(e.toe).sub(E(e.ball)):new L(0,0,1);return{slope:t.clone().normalize().y,len:t.length()}}),ae=j.map(e=>T(e.lower).invert()),oe=j.map(e=>new L(0,1,0).applyQuaternion(T(e.foot).invert())),se=[`spine_01`,`spine_02`,`spine_03`].map(w),ce=w(`neck_01`),le=[E(D).distanceTo(E(se[0])),E(se[0]).distanceTo(E(se[1])),E(se[1]).distanceTo(E(se[2]))],ue=le[0]+le[1]+le[2],de=[le[0]/2/ue,(le[0]+le[1]/2)/ue,(le[0]+le[1]+le[2]/2)/ue,1],fe=[],pe=[];yA.forEach((e,t)=>{let n=A[t].hand,r=E(w(`middle_01_${e}`)).sub(E(n)).normalize(),i=E(w(`pinky_01_${e}`)).sub(E(w(`index_01_${e}`))).normalize(),a=t===0?1:-1,o=i.clone().cross(r).multiplyScalar(a).normalize();fe.push({cInv:new Cn(...wb(i.toArray(),r.toArray())).invert(),restWorld:T(n),palmSign:a}),ij.forEach((n,i)=>{for(let a=1;a<=3;a++){let s=w(`${n}_0${a}_${e}`),c=p.skeleton.bones.find(t=>t.name===`${n}_0${a+1}_${e}`)??s.children[0],l=(c?E(c).sub(E(s)):r.clone()).clone().cross(o).normalize(),u=T(s).invert();pe.push({bone:s,rest:s.quaternion.clone(),axis:l.clone().applyQuaternion(u),finger:i,joint:a-1,side:t})}})});let me=yA.map(e=>[`thumb_01`,`thumb_02`,`thumb_03`,`thumb_04_leaf`].map(t=>w(`${t}_${e}`))),P=vA,he=[],ge=new bi,_e=null,ve=0,ye=[null,null],be=0,xe=[null,null],Se=[null,null],Ce=[Math.PI,Math.PI],we=null,Te=!1,Ee=!1,et=0,tt=0,nt=!1,rt=0,it=0,at=!0,ot=fA(`front`,`standing`),st=null,F=[],ct=null,lt=0,ut=null,I=0;function dt(){let e=ge.getObjectByName(`post`),t=ge.getObjectByName(`table`);if(e||t){if(gt(P.frames[0]),e){let t=F.reduce((e,t,n)=>n!==(P.free??-1)&&(P.held===void 0?t.P.y:n===P.held?0:9)>(P.held===void 0?F[e].P.y:e===P.held?0:9)?n:e,+(P.free===0)),n=P.free===void 0&&P.held===void 0&&F[0].P.distanceTo(F[1].P)<.12?F[0].P.clone().add(F[1].P).multiplyScalar(.5):F[t].P;e.position.x=n.x,e.position.z=n.z}if(t){let e=P.free===0?`r`:`l`,n=t.userData.way,r=E(w(`middle_01_${e}`)),i=E(w(`middle_02_${e}`));t.scale.y=(i.y-xA)/a9,t.position.y=0,t.position.z=(r.z+i.z)/2+n*xA}}}function ft(){let e=[],t=new L,n=Ex(P)*(P.alternate?2:1),r=P.hold?[0,dx.entry*.25,dx.entry*.5,dx.entry*.75,dx.entry,dx.entry+dx.exhale].slice(P.entry?0:4):Array.from({length:P.alternate?32:16},(e,t)=>t/(P.alternate?32:16)*n);we=[[],[]];for(let n of r)gt(y5(P,n)),d.traverse(n=>{n.isBone&&e.push(n.getWorldPosition(t).toArray())});Ce=we.map(T8),we=null;let i=new _a;return ge.traverse(t=>{(t.name===`box`||t.name===`landmine_base`)&&(i.setFromObject(t),e.push(...mA([i.min.toArray(),i.max.toArray()])))}),e}function pt(){let e=t.clientWidth&&t.clientHeight?t.clientWidth/t.clientHeight:2.2;ot=fA(P.camera,P.start,e,P===vA?void 0:dA(P,[...uA(P),...ft()]),P.mirrored),u.fov=ot.fov,u.aspect=e,u.updateProjectionMatrix()}function mt(e,t,n){let r=e.parent;n&&e.position.copy(r.worldToLocal(n.clone())),e.quaternion.copy(T(r).invert().multiply(t)),e.updateMatrixWorld(!0)}function gt(e){for(let[e,t]of ee)e.quaternion.copy(t);let t=m2(e,P),{axis:n,angle:r}=o2(e,t.frame),i=de.map(e=>r*(e-.5)),a=lj(r?a2(t.frame,n,i[0]):t.frame).multiply(k.clone().invert());if(mt(D,a.clone().multiply(O),$(e.hips??aA[P.start])),r&&se.forEach((e,t)=>mt(e,new Cn().setFromAxisAngle($(n),i[t+1]-i[t]).multiply(T(e)))),e.twist&&se.forEach((n,r)=>mt(n,new Cn().setFromAxisAngle($(t.upper.up),e.twist*eA[r]).multiply(T(n)))),e.nod||e.tilt||e.look){let n=T(ce);e.nod&&(n=new Cn().setFromAxisAngle($(t.upper.left),e.nod).multiply(n)),e.tilt&&(n=new Cn().setFromAxisAngle($(t.upper.forward),-e.tilt).multiply(n)),e.look&&(n=new Cn().setFromAxisAngle($(t.upper.up),e.look).multiply(n)),mt(ce,n)}d.updateMatrixWorld(!0),te.forEach((n,r)=>{let i=$(t.shoulders[r]).sub($(t.restShoulders[r])).addScaledVector($(t.upper.up),e.shrug??0).addScaledVector($(t.upper.forward),-(e.retract??0));n&&i.lengthSq()>1e-8&&yb(n,A[r].upper,E(A[r].upper).add(i))});let o=e.grip??0,s=[!1,!1],c=[!1,!1],l=[];for(let n=0;n<2;n++){let r=n===0?1:-1,i=E(A[n].upper),a=t.hands?$(t.hands[n]):i.clone().add(new L(.05*r,-1,0).normalize().multiplyScalar((z.upperArm+z.foreArm)*.97)),u=f8(i,a,z.upperArm,z.foreArm,$(t.elbowBend?.[n]??s8(P,n,t.upper,t.elbowPoles)),d8);n8(A[n].upper,A[n].lower,A[n].hand,a,Tt(n,i,a,u),ne[n]);let d=an(t,n);c[n]=(d||o<.3)&&bt(n,a,t),s[n]=!P.kit.some(e=>e!==`mat`)&&a.y<.06,l.push(xt(n,a,d||s[n]?Math.min(o,.1):o,t,e.wrist?.[t.swapped?1-n:n]??0,e.palm?.[t.swapped?1-n:n]))}let u=[0,1].map(e=>{let t=E(A[e].hand).sub(E(A[e].upper)),n=t.length()/(z.upperArm+z.foreArm);return sj((t.y/t.length()+.6)/.4)*sj((n-.8)/.12)}),f=[],p=e.palm;for(let e of pe){let n=an(t,e.side),r=P.palms===`clasp`?.6:P.palms===`cup`?.12:n||s[e.side]?Math.min(o,.1):o,i=l[e.side]?.flat,a=!P.palms&&!P.held&&r<.5&&Math.hypot(...p?.[t.swapped?1-e.side:e.side]??[0,0,0])>0||c[e.side],d=P.palms===`together`?.35:i?e.finger===0?0:.15:a&&r<.2&&P.start===`prone`?.15:r<.2?1-.75*u[e.side]:1,m=(P.edge&&!n&&e.finger?wA[e.joint]:Cb(r,e.finger)[e.joint]*d)*Math.PI/180;e.finger===0?e.joint===0&&(f[e.side]={g:P.palms===`together`?0:r,flat:i||a||P.palms===`together`||P.palms===`cup`}):P.palms===`ends`?vt(e,l):e.bone.quaternion.copy(e.rest).multiply(new Cn().setFromAxisAngle(e.axis,m))}f.forEach((e,t)=>yt(t,e.g,e.flat,l[t]));for(let n=0;n<2;n++){let r=E(j[n].upper),i=t.feet?$(t.feet[n]):r.clone().add(new L(0,-1,0).multiplyScalar((z.thigh+z.shin)*.98)),a=f8(r,i,z.thigh,z.shin,$(t.kneeBend?.[n]??c8(e,P,n,t.lower,t.knees,i.clone().sub(r).toArray())));n8(j[n].upper,j[n].lower,j[n].foot,i,a,N[n]);let o=t.swapped?1-n:n,s=e.pitch?.[o],c=t.toes?.[n],l=e.solesFrom?.[o],u=e.solesTo?.[o];if(l&&u&&l!==u&&s===void 0){let r=j[n].foot.quaternion.clone();St(n,i,t.lower,u,c);let a=j[n].foot.quaternion.clone();j[n].foot.quaternion.copy(r),j[n].foot.updateMatrixWorld(!0),St(n,i,t.lower,l,c),j[n].foot.quaternion.slerp(a,e.soleMix??0),j[n].foot.updateMatrixWorld(!0)}else St(n,i,t.lower,t.soles?.[n],c,s);en(n),nn(n)}be=ve,d.updateMatrixWorld(!0),y(),rn(t.lower),F=l,sn(l,t),e.release&&e.item&&function(e,t){ge.traverse(n=>{(n.name===`held_c`||n.userData.align===`up`||n.userData.align===`long`)&&n.position.lerp(e,t)})}($(e.item),Math.min(1,e.release)),cn(l,t),ln(t.frame)}function _t(e){return{at:e[0].P.clone().add(e[1].P).multiplyScalar(.5).addScaledVector(e[0].A.clone().add(e[1].A),e7.shift/2),line:e[0].P.clone().sub(e[1].P).normalize()}}function vt(e,t){let{at:n,line:r}=_t(t),i=e.bone.children.find(e=>e.isBone),a=()=>{if(!i)return!0;let t=E(e.bone),a=E(i);return[.5,1].every(e=>{let i=t.clone().lerp(a,e).sub(n),o=i.dot(r);return Math.abs(o)>e7.half+xA||i.addScaledVector(r,-o).length()>e7.r+xA})},o=t=>(e.bone.quaternion.copy(e.rest).multiply(new Cn().setFromAxisAngle(e.axis,t*Math.PI/180)),a()),s=bA[e.joint];for(;!o(s)&&s>-20;)s-=5;if(s===bA[e.joint])return;let c=s+5;for(let e=0;e<5;e++){let e=(s+c)/2;o(e)?s=e:c=e}o(s)}function yt(e,t,n,r){let i=r.A.clone().cross(r.L).multiplyScalar(fe[e].palmSign),a=P.palms===`ends`?TA.ends:n?TA.flat:TA.rest,o=n||P.palms===`ends`?0:Math.min(1,Math.max(0,t)),s=me[e];for(let e=0;e<3;e++){let t=[0,1,2].map(t=>a[e][t]+(TA.grip[e][t]-a[e][t])*o),n=r.L.clone().multiplyScalar(t[0]).addScaledVector(i,t[1]).addScaledVector(r.A,-t[2]);yb(s[e],s[e+1],E(s[e]).add(n))}}function bt(e,t,n){let r=t.clone().sub($(n.spine[0])),i=[r.dot($(n.lower.left))*(e===0?1:-1),r.dot($(n.lower.up)),r.dot($(n.lower.forward))];return Math.hypot(i[0]-f4[0],i[1]-f4[1],i[2]-f4[2])<.03}function xt(e,t,n,r,i=0,a){let o=A[e].hand,s=E(o),c=s.clone().sub(E(A[e].lower)).normalize(),l=$(r.upper.left).multiplyScalar(e===0?1:-1),{palmSign:u}=fe[e],d=t.y<.06||P.start===`prone`&&!P.palms&&t.y<.14||P.kit.some(e=>e===`box`||e===`benchFlat`)&&t.y>.25&&t.y<.32,f=P.start===`prone`?.14:.06,p=!d&&t.y<.24?1-sj((t.y-f)/.07):0,m=!!_e&&n<.3&&P.palms!==`together`&&P.palms!==`clasp`&&t.clone().sub(_e.at).dot(_e.n)>-.06,h=i=>{let o,s,d=!1;if(m){let e=_e.n.clone(),t=Math.abs(c.dot(e))<.5?c.clone():new L(0,1,0);o=t.sub(e.clone().multiplyScalar(t.dot(e))).normalize(),s=u>0?o.clone().cross(e):e.clone().cross(o),d=!0}else if(P.palms===`together`||P.palms===`clasp`){o=P.palms===`together`?$(r.upper.up):c;let e=l.clone().negate();e.sub(o.clone().multiplyScalar(e.dot(o))).normalize(),s=o.clone().cross(e).multiplyScalar(u)}else if(P.palms===`cup`)o=aj(c.clone().cross($(r.upper.left))).add(aj(c)).normalize().addScaledVector(l,-.5).normalize(),s=o.clone().cross(new L(0,1,0)).multiplyScalar(u);else if(n<.3&&i){(o=Math.abs(c.y)<.5?aj(c):r.upper.up[1]<-.9?aj($(r.upper.forward)).negate():aj($(r.upper.up))).lengthSq()<1e-4&&(o=aj($(r.upper.forward))),P.fingers&&(o=aj($([P.fingers[0]*Math.sign(t.x||1),0,P.fingers[2]]))),o.normalize();let e=new L(0,-1,0);s=u>0?o.clone().cross(e):e.clone().cross(o),d=!0}else{o=c;let i=n>=.3?P.palms??`over`:`neutral`;if(s=i===`over`?l:i===`under`?l.clone().negate():function(e,t,n){let r=$(t.upper.left),i=e.dot(n),a=sj((i-.65)/.2),o=sj((-i-.65)/.25);return r.cross(e).multiplyScalar((1-a)*(1-o)).addScaledVector($(t.upper.forward),-a).addScaledVector($(t.upper.up),-o)}(c,r,l),n<.3&&!P.palms&&c.dot($(r.upper.up))<-.6&&s.addScaledVector(l,.45).normalize(),i===`neutral`&&P.handle){let[e,t,n]=P.handle,i=$(r.upper.left).multiplyScalar(e).addScaledVector($(r.upper.up),t).addScaledVector($(r.upper.forward),n);i.addScaledVector(c,-i.dot(c)),i.lengthSq()>1e-4&&(s=i.normalize().negate())}if(!a&&n<.3&&bt(e,t,r)&&(a=$(r.lower.left).multiplyScalar(e===0?-1:1).addScaledVector($(r.lower.forward),-.45).toArray()),a&&Math.hypot(...a)>.001){let e=$(a).normalize();e.addScaledVector(o,-e.dot(o)),e.lengthSq()>.001&&(s=o.clone().cross(e.normalize()).multiplyScalar(u))}}return{L:o,A:s,flat:d}},g=h(d),_=g.flat,{L:v,A:y}=g,b=t.y<f+.17?1-sj((t.y-f-.06)/.11):0;if(b>0&&n<.3&&!_&&(!a||P.start===`prone`)&&!bt(e,t,r)&&!P.palms&&!P.kit.some(e=>e!==`mat`)){let e=h(!0),t=e.L.clone().negate().add(new L(0,-.3,0));t.addScaledVector(v,-t.dot(v)),!a&&t.lengthSq()>.02&&(y=y.clone().lerp(v.clone().cross(t.normalize()).multiplyScalar(u),b).normalize()),v=v.clone().lerp(e.L,p).normalize(),(y=y.clone().lerp(e.A,p)).addScaledVector(v,-y.dot(v)).normalize()}if(i){let e=y.clone().cross(v).multiplyScalar(u).normalize();v=v.clone().multiplyScalar(Math.cos(i)).addScaledVector(e,Math.sin(i)).normalize()}let x=new Cn(...wb(y.toArray(),v.toArray())),S=x.clone().multiply(fe[e].cInv).multiply(fe[e].restWorld),C=T(A[e].lower).multiply(ee.get(o)),w=S.clone().multiply(C.invert()),D=function(e,t){let n=t>0?t-Math.PI:t+Math.PI;return n-Math.PI+w8(e-n+Math.PI)}(2*Math.atan2(w.x*c.x+w.y*c.y+w.z*c.z,w.w),Ce[e]);we?.[e].push(D);let O=T(A[e].lower),k=e=>new Cn().setFromAxisAngle(c,e),te=O.clone().multiply(ee.get(o)),j=te.clone().invert().multiply(k(-D)).multiply(S),M=xe[e],ne=ve-be;if(Te&&M&&ne>0&&ne<.1){let t=tj*Et()*ne,n=M.bent.angleTo(j);n>t&&j.copy(M.bent.clone().slerp(j,t/n)),D=M.turn+Math.max(-t,Math.min(t,D-M.turn)),S=k(D).multiply(te).multiply(j),x.copy(S).multiply(fe[e].restWorld.clone().invert()).multiply(fe[e].cInv.clone().invert())}xe[e]={turn:D,bent:j},mt(A[e].lower,new Cn().setFromAxisAngle(c,D*Ek).multiply(T(A[e].lower))),mt(o,S);let N=new L(0,1,0).applyQuaternion(x),re=new L(1,0,0).applyQuaternion(x),ie=re.clone().cross(N).multiplyScalar(u);return{P:s.clone().addScaledVector(N,t7).addScaledVector(ie,.012),A:re,L:N,flat:_}}function St(e,t,n,r=`auto`,i,a){let o=j[e].foot,s=o.quaternion.clone();if(wt(e,t,n,r,i,a),a!==void 0||r!==`auto`&&r!==`flat`||P.start!==`standing`&&P.start!==`lying`&&P.start!==`seated`)return;let c=sj((E(o).y-Ct(t)-.095)/.055);c<=0||(o.quaternion.slerp(s,c),o.updateMatrixWorld(!0))}function Ct(e){let t=e.y>.25&&e.y<.36;return t&&P.kit.includes(`box`)?E5:t&&P.kit.includes(`benchFlat`)&&P.start===`standing`?T5:0}function wt(e,t,n,r=`auto`,i,a){let o=j[e].foot,s=E(o);if(r===`relaxed`){let t=$([1,0,0]).applyQuaternion(T(j[e].lower).multiply(ae[e]));mt(o,new Cn().setFromAxisAngle(t,EA).multiply(T(o)));return}if(a!==void 0){let t=aj($(i||n.forward)).normalize(),r=a-Math.asin(Math.min(1,(z.ankle-.008)/re[e])),c=E(j[e].ball).sub(s).normalize(),l=t.multiplyScalar(Math.cos(r)).add(new L(0,Math.sin(r),0));mt(o,new Cn().setFromUnitVectors(c,l).multiply(T(o))),tn(e);return}let c=Ct(t),l=S8(r,s.toArray(),E(j[e].lower).toArray(),n,re[e],c,i,$([0,0,1]).applyQuaternion(T(j[e].lower).multiply(ae[e])).toArray());if(l){let t=E(j[e].ball).sub(s).normalize(),n=$(l).sub(s).normalize();if(mt(o,new Cn().setFromUnitVectors(t,n).multiply(T(o))),(r===`flat`||r===`toes`)&&tn(e),r===`soles`&&i){let t=E(j[e].ball).sub(s).normalize();mt(o,new Cn().setFromUnitVectors(t,$(i).normalize()).multiply(T(o)))}return}let u=s.y-c;if(u>.13)return;let d=E(j[e].lower).y-s.y>.12,f=P.start===`standing`&&E(j[e].lower).sub(s).dot(aj($(n.forward)).normalize())>.12;if(!d&&!f&&P.start!==`prone`&&P.start!==`kneeling`||d&&P.start===`kneeling`&&u>.06)return;let p,m=c+.008;if(P.start===`kneeling`&&!d?(p=aj($(n.forward)).negate(),m=c+.02):P.start===`prone`?p=aj($(n.up)):i?p=aj($(i)):(p=aj($(n.forward))).lengthSq()<.001&&(p=aj($(n.up)).negate()),p.lengthSq()<1e-6)return;p.normalize();let h=Math.min(re[e]*.98,Math.max(0,s.y-m)),g=Math.sqrt(re[e]**2-h**2),_=new L(s.x+p.x*g,s.y-h,s.z+p.z*g),v=E(j[e].ball).sub(s).normalize(),y=_.sub(s).normalize();mt(o,new Cn().setFromUnitVectors(v,y).multiply(T(o))),d&&tn(e)}function Tt(e,t,n,r){let i=n.clone().sub(t).normalize(),a=e=>e.addScaledVector(i,-e.dot(i)).normalize(),o=a(r.clone()),s=ve-be,c=Se[e]&&a(Se[e].clone());if(Se[e]=o,!Te||!c||s<=0||s>=.1||c.lengthSq()<.5||o.lengthSq()<.5)return r;let l=Math.atan2(c.clone().cross(o).dot(i),c.dot(o)),u=nj*s;return Math.abs(l)<=u?r:(Se[e]=c.applyAxisAngle(i,Math.sign(l)*u)).clone()}let Et=()=>P.hold||Ex(P)>1.5?.55:1;function en(e){let t=j[e].foot,n=ye[e],r=ve-be;if(Te&&n&&r>0&&r<.1){let e=n.angleTo(t.quaternion),i=ej*Et()*r;e>i&&(t.quaternion.copy(n.clone().slerp(t.quaternion,i/e)),t.updateMatrixWorld(!0))}ye[e]=t.quaternion.clone()}function tn(e){let{foot:t,ball:n}=j[e],r=E(n).sub(E(t)).normalize(),i=e=>e.addScaledVector(r,-e.dot(r)).normalize(),a=i(oe[e].clone().applyQuaternion(T(t))),o=i(new L(0,1,0)),s=Math.atan2(new L().crossVectors(a,o).dot(r),a.dot(o));Math.abs(s)<.001||mt(t,new Cn().setFromAxisAngle(r,Math.max(-.8,Math.min(.8,s))).multiply(T(t)))}function nn(e){let{foot:t,ball:n,toe:r}=j[e];if(!r)return;let i=E(n),a=E(r).sub(i),o=a.length();if([0,...P.kit.includes(`benchFlat`)?[.25]:[],...P.kit.includes(`box`)?[.26]:[]].find(e=>Math.abs(i.y-e)<.035&&E(t).y>e+.02)===void 0||a.y/o>ie[e].slope-.05)return;let s=aj(a),c=aj(i.clone().sub(E(t)));s.dot(c)<0&&oe[e].clone().applyQuaternion(T(t)).y>-.5&&s.copy(c),s.lengthSq()<1e-6||(s.normalize().multiplyScalar(Math.sqrt(1-ie[e].slope**2)),s.y=ie[e].slope,yb(n,r,i.addScaledVector(s,o)))}function rn(e){let t=e=>E(j[0][e]).add(E(j[1][e])).multiplyScalar(.5);ge.traverse(n=>{let r=n.userData.align;if(r!==`feet`&&r!==`thighs`&&r!==`roller`&&r!==`thighBand`)return;let i=t(`upper`),a=t(`lower`),o=t(`foot`),s=t(`ball`);if(r===`thighBand`){let[e,t]=[0,1].map(e=>E(j[e].upper).lerp(E(j[e].lower),.84)),r=e.clone().sub(t),o=r.length();r.normalize();let s=i.clone().sub(a);s.addScaledVector(r,-s.dot(r)).normalize(),n.position.copy(e).add(t).multiplyScalar(.5),n.quaternion.setFromRotationMatrix(new yr().makeBasis(r,s,r.clone().cross(s)));for(let e of n.children)e.name===`cap_l`?e.position.x=o/2:e.name===`cap_r`?e.position.x=-o/2:e.scale.x=o}else if(r===`feet`){if(!P.kit.includes(`cable`)){let e=o.clone().sub(i).normalize(),t=o.clone().lerp(s,.4).addScaledVector(e,.052);n.position.copy(t),n.lookAt(t.clone().add(e));return}let e=new L;j.forEach((t,n)=>e.sub(oe[n].clone().applyQuaternion(T(t.foot)))),e.normalize();let t=s.clone().sub(o);t.addScaledVector(e,-t.dot(e));let r=s.clone().addScaledVector(t,-.45).addScaledVector(e,.03);n.position.copy(r),n.lookAt(r.clone().add(e))}else if(r===`thighs`)n.position.copy(i.clone().lerp(a,.85)).add(new L(0,.075,0));else{let t=o.clone().sub(a).normalize(),r=$(e.forward).add($(e.up));P.start===`kneeling`?r.set(0,-1,0):P.start===`prone`&&r.copy($(e.forward)).sub($(e.up)),r.addScaledVector(t,-r.dot(t)).normalize(),n.position.copy(a.clone().lerp(o,.86)).addScaledVector(r,n.userData.side===`back`?-.055:.055)}})}function an(e,t){return P.free===void 0?P.held!==void 0&&on(e)!==t&&!P.kit.includes(`post`):t===(e.swapped?1-P.free:P.free)}function on(e){return P.held===void 0?-1:e.swapped?1-P.held:P.held}function sn(e,t){let n=on(t),r=e[0].P.clone().add(e[1].P).multiplyScalar(.5);ge.traverse(i=>{let a=i.userData.align;if(!a||a===`feet`||a===`thighs`||a===`roller`||a===`thighBand`)return;if(i.name===`held_l`||i.name===`held_r`){let t=i.name===`held_l`?0:1;i.visible=n<0||n===t,i.position.copy(e[t].P),i.quaternion.set(...wb(e[t].A.toArray(),e[t].L.toArray()));return}let o=n>=0?e[n]:null;if(a===`pivot`){let e=$(i.userData.pivot);i.position.copy(e),i.quaternion.setFromUnitVectors(new L(1,0,0),(o?o.P:r).clone().sub(e).normalize())}else if(a===`band`){let n=i.userData.hand,r=typeof n==`number`?t.swapped?1-n:n:0,a=i.userData.foot,o=a===void 0?r:t.swapped?1-a:a,s=E(j[0].foot).add(E(j[1].foot)).multiplyScalar(.5),c=i.userData.from,l=[0,1].map(e=>E(A[e].upper).toArray()),u=e=>{let t=[0,1].reduce((e,t)=>E(j[t].foot).z<E(j[e].foot).z?t:e,0);return E(j[t].lower).lerp(E(j[t].foot),.2).add(new L(e,-.03,.01))},d=e=>$(oS(c,{anchor:i.userData.anchor,ankle:E(j[o].foot).toArray(),ball:E(j[o].ball).toArray(),shoulders:l,up:t.upper.up,forward:t.upper.forward,side:e})),f=e[r].P,p=f.distanceTo($(l[0]))<=f.distanceTo($(l[1]))?0:1,m=d(n===`across`?0:p),h=(n===`feet`?s:n===`knee`?u(i.userData.dx):n===`across`?d(1):f).clone().sub(m);i.position.copy(m).addScaledVector(h,.5),i.quaternion.setFromUnitVectors(new L(0,1,0),h.clone().normalize()),i.scale.set(1,Math.max(.01,h.length()),1)}else if(a===`armPad`||a===`armLever`){let e=i.userData.hand,t=E(A[e].lower),n=E(A[e].hand).sub(t),r=n.clone().cross(t.clone().sub(E(A[e].upper))).normalize().multiplyScalar(e===0?1:-1),o=t.clone().addScaledVector(n,.32).addScaledVector(r,.052);if(a===`armPad`){i.position.copy(o),i.quaternion.setFromUnitVectors(new L(0,1,0),n.normalize());return}let s=$(i.userData.anchor),c=o.clone().sub(s);i.position.copy(s).addScaledVector(c,.5),i.quaternion.setFromUnitVectors(new L(0,1,0),c.clone().normalize()),i.scale.set(1,Math.max(.01,c.length()),1)}else if(a===`cable`){let n=i.userData.hand,a=n===`mid`?r:n===`held`?(o??e[0]).P:e[t.swapped?1-n:n].P,s=$(i.userData.anchor),c=a.clone().sub(s);i.position.copy(s).addScaledVector(c,.5),i.quaternion.setFromUnitVectors(new L(0,1,0),c.clone().normalize()),i.scale.set(1,Math.max(.01,c.length()),1)}else if(a===`hand`||a===`long`&&o){let t=o??e[0];i.position.copy(t.P),i.quaternion.set(...wb(t.A.toArray(),t.L.toArray()))}else if(a===`long`&&P.palms===`cup`)i.position.copy(r).setY(r.y-CA),i.quaternion.setFromUnitVectors(new L(1,0,0),new L(0,1,0));else if(a===`long`)i.position.copy(r),i.quaternion.setFromUnitVectors(new L(1,0,0),e[0].L.clone().add(e[1].L).normalize());else if(a===`up`)i.position.copy(o?o.P:r),!o&&P.palms===`neutral`&&(i.position.y+=SA),o&&i.userData.hang&&(i.position.y-=i.userData.hang),i.quaternion.identity();else{let t=e[0].P.clone().sub(e[1].P),n=t.length();i.position.copy(P.palms===`ends`?_t(e).at:r),i.quaternion.setFromUnitVectors(i.userData.axis===`y`?new L(0,1,0):new L(1,0,0),t.normalize()),i.userData.stretch&&i.scale.set(1,Math.max(.05,n),1)}})}function cn(e,t){let n=Ex(P)||1,r=n=>e[t.swapped?1-n:n].P,i=(e,t)=>e.children.forEach((e,n)=>{t[n+1]&&h9(e,t[n],t[n+1])});ge.traverse(e=>{if(e.name===`crank_l`||e.name===`crank_r`){let t=function(e,t){return Math.atan2(-(e[2]-t[2]),-(e[1]-t[1]))}([0,1].map(e=>E(j[e].foot).lerp(E(j[e].ball),.5)).reduce((t,n)=>Math.abs(n.x-e.position.x)<Math.abs(t.x-e.position.x)?n:t).toArray(),e.position.toArray());e.rotation.x=t;let n=e.getObjectByName(e.name===`crank_l`?`pedal_l`:`pedal_r`);n&&(n.rotation.x=-t)}else if(e.name===`lever_l`||e.name===`lever_r`){let t=[r(0),r(1)].reduce((t,n)=>Math.abs(n.x-e.position.x)<Math.abs(t.x-e.position.x)?n:t);e.rotation.x=Math.atan2(t.z-e.position.z,t.y-e.position.y)}else if(e.userData.follow===`hips`)e.position.z=E(D).z;else if(e.userData.follow===`belt`)e.position.copy(E(D));else if(e.userData.follow===`hands`)e.position.copy(r(0)).add(r(1)).multiplyScalar(.5);else if(e.userData.housing)h9(e,e.userData.housing,r(0).clone().add(r(1)).multiplyScalar(.5).toArray());else if(e.name===`rope_l`||e.name===`rope_r`){let t=e.name===`rope_l`?0:1,a=ge.getObjectByName(`battleRopes`)?.userData.anchor??[0,.06,1.5];i(e,v9(r(t).toArray(),a,ve/n+(t?.5:0),e.children.length+1))}else if(e.name===`jump_rope`){let t=((ve/n+I)%1+1)%1;i(e,y9([r(0).toArray(),r(1).toArray()],t,e.children.length+1))}})}function ln(e){let t=[];for(let r of he)for(let i of db(r,n.sex)){if(t.length>=12)break;let n=p.skeleton.bones.find(e=>e.name===i.bone);if(!n)continue;let r=E(n);if(i.toward){let e=p.skeleton.bones.find(e=>e.name===i.toward);e&&r.lerp(E(e),i.t??.5)}t.push({pos:r.add($(p2(e,i.offset))),radius:i.radius})}let r=gA(P);pb(g,t,r);for(let e of C)pb(e,t,.7*r)}function un(){let e=t.clientWidth,n=t.clientHeight;if(!e||!n)return;let r=i.getPixelRatio();(t.width!==Math.round(e*r)||t.height!==Math.round(n*r))&&(i.setSize(e,n,!1),pt(),at=!0)}function dn(){un();let e=ct?Math.min(1,lt/Tk):1,t=.5-.5*Math.cos(Math.PI*e),n=ut&&e<1?pA(ut,ot,t):ot,r=$(n.target),o=$(n.pos).sub(r).applyAxisAngle(new L(0,1,0),et);u.position.copy(r).add(o),u.lookAt(r),h.rotation.y=tt;let s=y5(P,ve);ct&&e<1?s=v5(ct,s,t,P):(ct=null,ut=null),gt(s),st=s,i.render(a,u),at=!1}function fn(e){rt=requestAnimationFrame(fn);let t=it?Math.min(.05,(e-it)/1e3):0;it=e,Te&&(ve+=t,lt+=t,P===vA&&(tt+=.25*t)),Ee&&(et+=.35*t);let n=S5(P);!at&&!Ee&&n&&e-pn<n*1e3-2||(Te||Ee||at)&&(dn(),pn=e)}let pn=0,mn=null,hn=e=>{Ee&&(mn=e.clientX)},gn=e=>{mn!==null&&(et+=(e.clientX-mn)*.01,mn=e.clientX,at=!0)},_n=()=>{mn=null},vn=e=>{e.preventDefault(),nt=!0,cancelAnimationFrame(rt),n.onfail?.()},yn=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>{at=!0});return yn?.observe(t),t.addEventListener(`pointerdown`,hn),window.addEventListener(`pointermove`,gn),window.addEventListener(`pointerup`,_n),t.addEventListener(`webglcontextlost`,vn),rt=requestAnimationFrame(fn),{show:function(n,r={}){let i=P,o=function(e){return wk[e]??null}(n)??vA;ye.fill(null),xe.fill(null),Se.fill(null),Ce=[Math.PI,Math.PI],P=r.mirror&&o!==vA?i5(o):o;let c=i!==vA&&P!==vA&&!!st,l=!!r.blend&&c&&iA(i,P);ct=l?st:null,lt=0,ut=l?ot:null,r.blend&&c&&!l&&typeof t.animate==`function`&&t.animate([{opacity:0,offset:0}],{duration:tA*1e3,easing:`ease-out`});try{he=e(n).primary}catch{he=[]}if(s.position.set(...hA(P)),a.remove(ge),dj(ge),ge=tC(P.kit,P.frames[0],P.start,{last:P.frames[P.frames.length-1],held:P.held,palms:P.palms,camera:P.camera,mirrored:P.mirrored,pulley:P.pulley,bandTo:P.bandTo,bandFoot:P.bandFoot,wallAt:P.wallAt,pulleyAt:P.pulleyAt,frames:[...P.frames,...P.entry?[P.entry]:[]]}),a.add(ge),_e=oj(ge,P.frames[0].hips??aA[P.start]),P.kit.includes(`jumpRope`)){let e=Ex(P)||1,t=0,n=-1/0;for(let r=0;r<24;r++){let i=(y5(P,r/24*e).hips??[0,0,0])[1];i>n&&(n=i,t=r/24)}I=.5-t}return ve=l&&P.hold&&P.entry?dx.entry:0,tt=0,et=0,pt(),dt(),at=!0,P!==vA},play(){Te=!0,it=0},pause(){Te=!1,at=!0},seek(e){ve=e,dn()},still(){var e;Te=!1,ct=null,ut=null,ve=(e=P).hold?e.entry?dx.entry:0:Ex(e)/4,dn()},setOrbit(e){Ee=e,at=!0},dispose(){cancelAnimationFrame(rt),yn?.disconnect(),t.removeEventListener(`pointerdown`,hn),window.removeEventListener(`pointermove`,gn),window.removeEventListener(`pointerup`,_n),t.removeEventListener(`webglcontextlost`,vn),dj(a),i.dispose(),i.forceContextLoss()},get failed(){return nt}}}function lj(e){return new Cn().setFromRotationMatrix(new yr().makeBasis($(e.left),$(e.up),$(e.forward)))}function uj(e,t,n){let r=e.getWorldPosition(new L);return t.getWorldPosition(new L).sub(r).normalize().cross(n).normalize().applyQuaternion(e.getWorldQuaternion(new Cn).invert())}function dj(e){e.traverse(e=>{let t=e;if(t.isMesh){t.geometry?.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material]){for(let t of Object.values(e))t?.isTexture&&t.dispose();e.dispose()}}})}export{Tk as BLEND,tA as FADE,aA as START_HIPS,iA as canBlend,cj as createDemoPlayer,dA as framePoints,_A as garmentGlowMaterials,gA as glowStrength,uA as motionBounds,fA as pickCamera,hA as rimPosition,rA as sameBase};