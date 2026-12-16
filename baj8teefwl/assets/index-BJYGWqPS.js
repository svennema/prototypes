var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1012,d=1014,f=1015,p=1016,m=1017,h=1018,g=1020,_=1023,v=1026,y=1027,b=1028,x=1029,S=1030,C=1031,w=1033,T=2201,E=2300,D=2301,O=2302,k=2303,A=2400,j=2401,M=2402,N=2500,P=`srgb`,F=`srgb-linear`,I=`linear`,L=`srgb`,ee=7680,R=35044,te=2e3;function ne(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function re(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ie(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ae(){let e=ie(`canvas`);return e.style.display=`block`,e}var oe={};function se(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ce(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=ce(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=ce(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function le(...e){let t=e.join(` `);t in oe||(oe[t]=!0,z(...e))}function ue(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var de={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pe=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),me=1234567,he=Math.PI/180,ge=180/Math.PI;function _e(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pe[e&255]+pe[e>>8&255]+pe[e>>16&255]+pe[e>>24&255]+`-`+pe[t&255]+pe[t>>8&255]+`-`+pe[t>>16&15|64]+pe[t>>24&255]+`-`+pe[n&63|128]+pe[n>>8&255]+`-`+pe[n>>16&255]+pe[n>>24&255]+pe[r&255]+pe[r>>8&255]+pe[r>>16&255]+pe[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function ve(e,t){return(e%t+t)%t}function ye(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function be(e,t,n){return e===t?0:(n-e)/(t-e)}function xe(e,t,n){return(1-n)*e+n*t}function Se(e,t,n,r){return xe(e,t,1-Math.exp(-n*r))}function Ce(e,t=1){return t-Math.abs(ve(e,t*2)-t)}function we(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Te(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ee(e,t){return e+Math.floor(Math.random()*(t-e+1))}function De(e,t){return e+Math.random()*(t-e)}function Oe(e){return e*(.5-Math.random())}function ke(e){e!==void 0&&(me=e);let t=me+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ae(e){return e*he}function je(e){return e*ge}function Me(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ne(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Pe(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function H(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Fe(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ie(e,t){if(t.constructor===Float32Array)return e;let n=Fe(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Le(e,t){if(t.constructor===Float32Array)return e;let n=Fe(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var U={DEG2RAD:he,RAD2DEG:ge,generateUUID:_e,clamp:V,euclideanModulo:ve,mapLinear:ye,inverseLerp:be,lerp:xe,damp:Se,pingpong:Ce,smoothstep:we,smootherstep:Te,randInt:Ee,randFloat:De,randFloatSpread:Oe,seededRandom:ke,degToRad:Ae,radToDeg:je,isPowerOfTwo:Me,ceilPowerOfTwo:Ne,floorPowerOfTwo:Pe,setQuaternionFromProperEuler:H,normalize:Le,denormalize:Ie},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},G=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ze.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ze.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Re.copy(this).projectOnVector(e),this.sub(Re)}reflect(e){return this.sub(Re.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Re=new K,ze=new G,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return le(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Be.makeScale(e,t)),this}rotate(e){return le(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Be.makeRotation(-e)),this}translate(e,t){return le(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Be.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Be=new q,Ve=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),He=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ue(){let e={enabled:!0,workingColorSpace:F,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ge(e.r),e.g=Ge(e.g),e.b=Ge(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ke(e.r),e.g=Ke(e.g),e.b=Ke(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?I:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[F]:{primaries:t,whitePoint:r,transfer:I,toXYZ:Ve,fromXYZ:He,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:P},outputColorSpaceConfig:{drawingBufferColorSpace:P}},[P]:{primaries:t,whitePoint:r,transfer:L,toXYZ:Ve,fromXYZ:He,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:P}}}),e}var We=Ue();function Ge(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ke(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var qe,Je=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qe===void 0&&(qe=ie(`canvas`)),qe.width=e.width,qe.height=e.height;let t=qe.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=qe}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ie(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ge(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ge(t[e]/255)*255):t[e]=Ge(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ye=0,Xe=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ye++}),this.uuid=_e(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ze(r[t].image)):e.push(Ze(r[t]))}else e=Ze(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ze(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Je.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Qe=0,$e=new K,et=class r extends fe{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=_,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qe++}),this.uuid=_e(),this.name=``,this.source=new Xe(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($e).x}get height(){return this.source.getSize($e).y}get depth(){return this.source.getSize($e).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};et.DEFAULT_IMAGE=null,et.DEFAULT_MAPPING=300,et.DEFAULT_ANISOTROPY=1;var tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nt=class extends fe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new et({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Xe(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rt=class extends nt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},it=class extends et{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},at=class extends et{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ot.setFromMatrixColumn(e,0).length(),i=1/ot.setFromMatrixColumn(e,1).length(),a=1/ot.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ct,e,lt)}lookAt(e,t,n){let r=this.elements;return ft.subVectors(e,t),ft.lengthSq()===0&&(ft.z=1),ft.normalize(),ut.crossVectors(n,ft),ut.lengthSq()===0&&(Math.abs(n.z)===1?ft.x+=1e-4:ft.z+=1e-4,ft.normalize(),ut.crossVectors(n,ft)),ut.normalize(),dt.crossVectors(ft,ut),r[0]=ut.x,r[4]=dt.x,r[8]=ft.x,r[1]=ut.y,r[5]=dt.y,r[9]=ft.y,r[2]=ut.z,r[6]=dt.z,r[10]=ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ot.set(r[0],r[1],r[2]).length(),o=ot.set(r[4],r[5],r[6]).length(),s=ot.set(r[8],r[9],r[10]).length();i<0&&(a=-a),st.copy(this);let c=1/a,l=1/o,u=1/s;return st.elements[0]*=c,st.elements[1]*=c,st.elements[2]*=c,st.elements[4]*=l,st.elements[5]*=l,st.elements[6]*=l,st.elements[8]*=u,st.elements[9]*=u,st.elements[10]*=u,t.setFromRotationMatrix(st),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=te,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=te,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ot=new K,st=new J,ct=new K(0,0,0),lt=new K(1,1,1),ut=new K,dt=new K,ft=new K,pt=new J,mt=new G,ht=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mt.setFromEuler(this),this.setFromQuaternion(mt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ht.DEFAULT_ORDER=`XYZ`;var gt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_t=0,vt=new K,yt=new G,bt=new J,xt=new K,St=new K,Ct=new K,wt=new G,Tt=new K(1,0,0),Et=new K(0,1,0),Dt=new K(0,0,1),Ot={type:`added`},kt={type:`removed`},At={type:`childadded`,child:null},jt={type:`childremoved`,child:null},Mt=class e extends fe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_t++}),this.uuid=_e(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new ht,r=new G,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new q}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yt.setFromAxisAngle(e,t),this.quaternion.multiply(yt),this}rotateOnWorldAxis(e,t){return yt.setFromAxisAngle(e,t),this.quaternion.premultiply(yt),this}rotateX(e){return this.rotateOnAxis(Tt,e)}rotateY(e){return this.rotateOnAxis(Et,e)}rotateZ(e){return this.rotateOnAxis(Dt,e)}translateOnAxis(e,t){return vt.copy(e).applyQuaternion(this.quaternion),this.position.add(vt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tt,e)}translateY(e){return this.translateOnAxis(Et,e)}translateZ(e){return this.translateOnAxis(Dt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xt.copy(e):xt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),St.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bt.lookAt(St,xt,this.up):bt.lookAt(xt,St,this.up),this.quaternion.setFromRotationMatrix(bt),r&&(bt.extractRotation(r.matrixWorld),yt.setFromRotationMatrix(bt),this.quaternion.premultiply(yt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ot),At.child=e,this.dispatchEvent(At),At.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kt),jt.child=e,this.dispatchEvent(jt),jt.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bt.multiply(e.parent.matrixWorld)),e.applyMatrix4(bt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ot),At.child=e,this.dispatchEvent(At),At.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(St,e,Ct),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(St,wt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Mt.DEFAULT_UP=new K(0,1,0),Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=class extends Mt{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Pt={type:`move`},Ft=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pt)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},It={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Lt={h:0,s:0,l:0},Rt={h:0,s:0,l:0};function zt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=P){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=We.workingColorSpace){if(e=ve(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=zt(i,r,e+1/3),this.g=zt(i,r,e),this.b=zt(i,r,e-1/3)}return We.colorSpaceToWorking(this,r),this}setStyle(e,t=P){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=P){let n=It[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ge(e.r),this.g=Ge(e.g),this.b=Ge(e.b),this}copyLinearToSRGB(e){return this.r=Ke(e.r),this.g=Ke(e.g),this.b=Ke(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=P){return We.workingToColorSpace(Bt.copy(this),e),Math.round(V(Bt.r*255,0,255))*65536+Math.round(V(Bt.g*255,0,255))*256+Math.round(V(Bt.b*255,0,255))}getHexString(e=P){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,r=Bt.g,i=Bt.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=P){We.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,r=Bt.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Lt),this.setHSL(Lt.h+e,Lt.s+t,Lt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Lt),e.getHSL(Rt);let n=xe(Lt.h,Rt.h,t),r=xe(Lt.s,Rt.s,t),i=xe(Lt.l,Rt.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new Y;Y.NAMES=It;var Vt=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Y(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ht=class extends Mt{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ht,this.environmentIntensity=1,this.environmentRotation=new ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ut=new K,Wt=new K,Gt=new K,Kt=new K,qt=new K,Jt=new K,Yt=new K,Xt=new K,Zt=new K,Qt=new K,$t=new tt,en=new tt,tn=new tt,nn=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ut.subVectors(e,t),r.cross(Ut);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ut.subVectors(r,t),Wt.subVectors(n,t),Gt.subVectors(e,t);let a=Ut.dot(Ut),o=Ut.dot(Wt),s=Ut.dot(Gt),c=Wt.dot(Wt),l=Wt.dot(Gt),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Kt)!==null&&Kt.x>=0&&Kt.y>=0&&Kt.x+Kt.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Kt)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Kt.x),s.addScaledVector(a,Kt.y),s.addScaledVector(o,Kt.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return $t.setScalar(0),en.setScalar(0),tn.setScalar(0),$t.fromBufferAttribute(e,t),en.fromBufferAttribute(e,n),tn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($t,i.x),a.addScaledVector(en,i.y),a.addScaledVector(tn,i.z),a}static isFrontFacing(e,t,n,r){return Ut.subVectors(n,t),Wt.subVectors(e,t),Ut.cross(Wt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ut.subVectors(this.c,this.b),Wt.subVectors(this.a,this.b),Ut.cross(Wt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;qt.subVectors(r,n),Jt.subVectors(i,n),Xt.subVectors(e,n);let s=qt.dot(Xt),c=Jt.dot(Xt);if(s<=0&&c<=0)return t.copy(n);Zt.subVectors(e,r);let l=qt.dot(Zt),u=Jt.dot(Zt);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(qt,a);Qt.subVectors(e,i);let f=qt.dot(Qt),p=Jt.dot(Qt);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Jt,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Yt.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Yt,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(qt,a).addScaledVector(Jt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,on):on.fromBufferAttribute(r,t),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sn.copy(e.boundingBox)),sn.applyMatrix4(e.matrixWorld),this.union(sn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mn),hn.subVectors(this.max,mn),cn.subVectors(e.a,mn),ln.subVectors(e.b,mn),un.subVectors(e.c,mn),dn.subVectors(ln,cn),fn.subVectors(un,ln),pn.subVectors(cn,un);let t=[0,-dn.z,dn.y,0,-fn.z,fn.y,0,-pn.z,pn.y,dn.z,0,-dn.x,fn.z,0,-fn.x,pn.z,0,-pn.x,-dn.y,dn.x,0,-fn.y,fn.x,0,-pn.y,pn.x,0];return!vn(t,cn,ln,un,hn)||(t=[1,0,0,0,1,0,0,0,1],!vn(t,cn,ln,un,hn))?!1:(gn.crossVectors(dn,fn),t=[gn.x,gn.y,gn.z],vn(t,cn,ln,un,hn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(an)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},an=[new K,new K,new K,new K,new K,new K,new K,new K],on=new K,sn=new rn,cn=new K,ln=new K,un=new K,dn=new K,fn=new K,pn=new K,mn=new K,hn=new K,gn=new K,_n=new K;function vn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_n.fromArray(e,a);let o=i.x*Math.abs(_n.x)+i.y*Math.abs(_n.y)+i.z*Math.abs(_n.z),s=t.dot(_n),c=n.dot(_n),l=r.dot(_n);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var yn=new K,bn=new W,xn=0,Sn=class extends fe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=R,this.updateRanges=[],this.gpuType=f,this.version=0,this._normalizationScale=e===void 0?void 0:Fe(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXY(t,bn.x,bn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ie(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Le(e,this.array):Math.round(e*t)}},Cn=class extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wn=class extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Tn=class extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},En=new rn,Dn=new K,On=new K,kn=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?En.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dn.subVectors(e,this.center);let t=Dn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Dn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(On.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dn.copy(e.center).add(On)),this.expandByPoint(Dn.copy(e.center).sub(On))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},An=0,jn=new J,Mn=new Mt,Nn=new K,Pn=new rn,Fn=new rn,In=new K,Ln=class e extends fe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:An++}),this.uuid=_e(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ne(e)?wn:Cn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return Mn.lookAt(e),Mn.updateMatrix(),this.applyMatrix4(Mn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nn).negate(),this.translate(Nn.x,Nn.y,Nn.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Tn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Pn.setFromBufferAttribute(n),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Fn.setFromBufferAttribute(n),this.morphTargetsRelative?(In.addVectors(Pn.min,Fn.min),Pn.expandByPoint(In),In.addVectors(Pn.max,Fn.max),Pn.expandByPoint(In)):(Pn.expandByPoint(Fn.min),Pn.expandByPoint(Fn.max))}Pn.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(In));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)In.fromBufferAttribute(a,t),o&&(Nn.fromBufferAttribute(e,t),In.add(Nn)),r=Math.max(r,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new W,p=new W,m=new W,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sn(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Rn=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=R,this.updateRanges=[],this.version=0,this.uuid=_e()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zn(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zn(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zn(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=_e()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Bn=new K,Vn=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Fe(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){se(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Sn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){se(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ie(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Le(e,this.data.array):Math.round(e*t)}},Hn=new K,Un=new K,Wn=new q,Gn=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Hn.subVectors(n,t).cross(Un.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Hn),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wn.getNormalMatrix(e),r=this.coplanarPoint(Hn).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kn=0,qn=class extends fe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kn++}),this.uuid=_e(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ee,this.stencilZFail=ee,this.stencilZPass=ee,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Gn().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Jn=new K,Yn=new K,Xn=new K,Zn=new K,Qn=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Yn.copy(e).add(t).multiplyScalar(.5),Xn.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(Yn);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Xn),o=Zn.dot(this.direction),s=-Zn.dot(Xn),c=Zn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yn).addScaledVector(Xn,d),f}intersectSphere(e,t){if(e.radius<0)return null;Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),r=Jn.dot(Jn)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,R=O-P*A,te=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*te-re*R,ae=L*re-ee*ne,oe=R*ee-te*L;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let se=ie+ae+oe;if(se===0)return null;let ce=I*(ie*D+ae*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ht,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},er=new J,tr=new Qn,nr=new kn,rr=new K,ir=new K,ar=new K,or=new K,sr=new K,cr=new K,lr=new K,ur=new K,dr=class extends Mt{constructor(e=new Ln,t=new $n){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){cr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(sr.fromBufferAttribute(s,e),a?cr.addScaledVector(sr,r):cr.addScaledVector(sr.sub(t),r))}t.add(cr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(i),tr.copy(e.ray).recast(e.near),nr.containsPoint(tr.origin)===!1&&(tr.intersectSphere(nr,rr)===null||tr.origin.distanceToSquared(rr)>(e.far-e.near)**2)||(er.copy(i).invert(),tr.copy(e.ray).applyMatrix4(er),(n.boundingBox===null||tr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=pr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=pr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=pr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=pr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ur.copy(s),ur.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ur);return l<n.near||l>n.far?null:{distance:l,point:ur.clone(),object:e}}function pr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ir),e.getVertexPosition(c,ar),e.getVertexPosition(l,or);let u=fr(e,t,n,r,ir,ar,or,lr);if(u){let e=new K;nn.getBarycoord(lr,ir,ar,or,e),i&&(u.uv=nn.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=nn.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=nn.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};nn.getNormal(ir,ar,or,t.normal),u.face=t,u.barycoord=e}return u}var mr=new tt,hr=new tt,gr=new tt,_r=new tt,vr=new J,yr=new K,br=new kn,xr=new J,Sr=new Qn,Cr=class extends dr{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,yr),this.boundingBox.expandByPoint(yr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,yr),this.boundingSphere.expandByPoint(yr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(r),e.ray.intersectsSphere(br)!==!1&&(xr.copy(r).invert(),Sr.copy(e.ray).applyMatrix4(xr),(this.boundingBox===null||Sr.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Sr)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;hr.fromBufferAttribute(r.attributes.skinIndex,e),gr.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(mr.copy(t),t.set(0,0,0,0)):(mr.set(t.x,t.y,t.z,1),t.set(0,0,0)),mr.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=gr.getComponent(e);if(r!==0){let i=hr.getComponent(e);vr.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(_r.copy(mr).applyMatrix4(vr),r)}}return t.isVector4&&(t.w=mr.w),t.applyMatrix4(this.bindMatrixInverse)}},wr=class extends Mt{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Tr=class extends et{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Er=new J,Dr=new J,Or=class e{constructor(e=[],t=[]){this.uuid=_e(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Dr;Er.multiplyMatrices(i,t[r]),Er.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Tr(t,e,e,_,f);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new wr),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},kr=class extends Sn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new J,jr=new J,Mr=[],Nr=new rn,Pr=new J,Fr=new dr,Ir=new kn,Lr=class extends dr{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Pr)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Nr.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Nr)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Ir.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ar),jr.multiplyMatrices(n,Ar),Fr.matrixWorld=jr,Fr.raycast(e,Mr);for(let e=0,n=Mr.length;e<n;e++){let n=Mr[e];n.instanceId=i,n.object=this,t.push(n)}Mr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(r*this.count),r,this.count,b,f));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rr=new kn,zr=new W(.5,.5),Br=new K,Vr=class{constructor(e=new Gn,t=new Gn,n=new Gn,r=new Gn,i=new Gn,a=new Gn){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=te,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){return Rr.center.set(0,0,0),Rr.radius=.7071067811865476+zr.distanceTo(e.center),Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Br.x=r.normal.x>0?e.max.x:e.min.x,Br.y=r.normal.y>0?e.max.y:e.min.y,Br.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hr=new J,Ur=class e{constructor(){this.coordinateSystem=te,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Hr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Vr),n[e].setFromProjectionMatrix(Hr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Vr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Wr=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gr=new K,Kr=new K,qr=new J,Jr=new Qn,Yr=new kn,Xr=new K,Zr=new K,Qr=class extends Mt{constructor(e=new Ln,t=new Wr){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Gr.fromBufferAttribute(t,e-1),Kr.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Gr.distanceTo(Kr);e.setAttribute(`lineDistance`,new Tn(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),Yr.radius+=i,e.ray.intersectsSphere(Yr)===!1)return;qr.copy(r).invert(),Jr.copy(e.ray).applyMatrix4(qr);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=$r(this,e,Jr,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=$r(this,e,Jr,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=$r(this,e,Jr,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=$r(this,e,Jr,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function $r(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Gr.fromBufferAttribute(s,i),Kr.fromBufferAttribute(s,a),n.distanceSqToSegment(Gr,Kr,Xr,Zr)>r)return;Xr.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Xr);if(!(c<t.near||c>t.far))return{distance:c,point:Zr.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ei=new K,ti=new K,ni=class extends Qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ei.fromBufferAttribute(t,e),ti.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ei.distanceTo(ti);e.setAttribute(`lineDistance`,new Tn(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ri=class extends Qr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ii=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ai=new J,oi=new Qn,si=new kn,ci=new K,li=class extends Mt{constructor(e=new Ln,t=new ii){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),si.copy(n.boundingSphere),si.applyMatrix4(r),si.radius+=i,e.ray.intersectsSphere(si)===!1)return;ai.copy(r).invert(),oi.copy(e.ray).applyMatrix4(ai);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ci.fromBufferAttribute(l,n),ui(ci,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ci.fromBufferAttribute(l,a),ui(ci,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ui(e,t,n,r,i,a,o){let s=oi.distanceSqToPoint(e);if(s<n){let n=new K;oi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var di=class extends et{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fi=class extends et{constructor(e,t,n=d,i,a,o,s=r,c=r,l,u=v,f=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xe(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pi=class extends fi{constructor(e,t=d,n=301,i,a,o=r,s=r,c,l=v){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mi=class extends et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class e extends Ln{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Tn(c,3)),this.setAttribute(`normal`,new Tn(l,3)),this.setAttribute(`uv`,new Tn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gi=class e extends Ln{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new K,g=new K;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Tn(o,3)),this.setAttribute(`normal`,new Tn(s,3)),this.setAttribute(`uv`,new Tn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_i=class e extends Ln{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Tn(a,3)),this.setAttribute(`normal`,new Tn(o,3)),this.setAttribute(`uv`,new Tn(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vi=class e extends Ln{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Tn(u,3)),this.setAttribute(`normal`,new Tn(d,3)),this.setAttribute(`uv`,new Tn(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yi=class e extends Ln{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Tn(i,3)),this.setAttribute(`normal`,new Tn(i.slice(),3)),this.setAttribute(`uv`,new Tn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new K,t=new K,n=new K,r=new K,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},bi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xi=class extends bi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Si=class extends xi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ci(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wi=new K,Ti=new K,Ei=new Ci,Di=new Ci,Oi=new Ci,ki=class extends bi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ti.subVectors(r[0],r[1]).add(r[0]),c=Ti);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(wi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=wi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ei.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Di.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Oi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ei.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Di.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Oi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ei.calc(s),Di.calc(s),Oi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ai(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ji(e,t){let n=1-e;return n*n*t}function Mi(e,t){return 2*(1-e)*e*t}function Ni(e,t){return e*e*t}function Pi(e,t,n,r){return ji(e,t)+Mi(e,n)+Ni(e,r)}function Fi(e,t){let n=1-e;return n*n*n*t}function Ii(e,t){let n=1-e;return 3*n*n*e*t}function Li(e,t){return 3*(1-e)*e*e*t}function Ri(e,t){return e*e*e*t}function zi(e,t,n,r,i){return Fi(e,t)+Ii(e,n)+Li(e,r)+Ri(e,i)}var Bi=class extends bi{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(zi(e,r.x,i.x,a.x,o.x),zi(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vi=class extends bi{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(zi(e,r.x,i.x,a.x,o.x),zi(e,r.y,i.y,a.y,o.y),zi(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hi=class extends bi{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ui=class extends bi{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wi=class extends bi{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Pi(e,r.x,i.x,a.x),Pi(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gi=class extends bi{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Pi(e,r.x,i.x,a.x),Pi(e,r.y,i.y,a.y),Pi(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ki=Object.freeze({__proto__:null,ArcCurve:Si,CatmullRomCurve3:ki,CubicBezierCurve:Bi,CubicBezierCurve3:Vi,EllipseCurve:xi,LineCurve:Hi,LineCurve3:Ui,QuadraticBezierCurve:Wi,QuadraticBezierCurve3:Gi,SplineCurve:class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ai(o,s.x,c.x,l.x,u.x),Ai(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}}}),qi=class e extends yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ji=class e extends Ln{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new W,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Tn(a,3)),this.setAttribute(`uv`,new Tn(o,2)),this.setAttribute(`normal`,new Tn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Yi=class e extends Ln{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Tn(p,3)),this.setAttribute(`normal`,new Tn(m,3)),this.setAttribute(`uv`,new Tn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Xi=class e extends Ln{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Tn(p,3)),this.setAttribute(`normal`,new Tn(m,3)),this.setAttribute(`uv`,new Tn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Zi=class e extends Ln{constructor(e=new Gi(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new W,l=new K,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Tn(u,3)),this.setAttribute(`normal`,new Tn(d,3)),this.setAttribute(`uv`,new Tn(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ki[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Qi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ea(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ea(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function $i(e){let t={};for(let n=0;n<e.length;n++){let r=Qi(e[n]);for(let e in r)t[e]=r[e]}return t}function ea(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ta(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function na(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var ra={clone:Qi,merge:$i},ia=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oa=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ia,this.fragmentShader=aa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=ta(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sa=class extends oa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ca=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},la=class extends ca{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return le(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){le(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ua=class extends qn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},da=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fa=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ma(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ha(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function ga(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function _a(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var va=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ya=class extends va{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:A,endingEnd:A}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case j:i=e,o=2*t-n;break;case M:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case j:a=e,s=2*n-t;break;case M:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ba=class extends va{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},xa=class extends va{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sa=class extends va{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ta(n,t,g,y,r);i[p]=Ca(x,o,_,b,m)}return i}};function Ca(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function wa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ta(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ca(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=wa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ea=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pa(t,this.TimeBufferType),this.values=pa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pa(e.times,Array),values:pa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ma(e.settings)&&(n.settings={inTangents:pa(e.settings.inTangents,Array),outTangents:pa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case E:t=this.InterpolantFactoryMethodDiscrete;break;case D:t=this.InterpolantFactoryMethodLinear;break;case O:t=this.InterpolantFactoryMethodSmooth;break;case k:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return E;case this.InterpolantFactoryMethodLinear:return D;case this.InterpolantFactoryMethodSmooth:return O;case this.InterpolantFactoryMethodBezier:return k}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ma(this.settings)&&(Da(this.settings.inTangents,e),Da(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ma(this.settings)&&(Oa(this.settings.inTangents,e),Oa(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&re(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===O,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ma(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Da(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Oa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ea.prototype.ValueTypeName=``,Ea.prototype.TimeBufferType=Float32Array,Ea.prototype.ValueBufferType=Float32Array,Ea.prototype.DefaultInterpolation=D;var ka=class extends Ea{constructor(e,t,n){super(e,t,n)}};ka.prototype.ValueTypeName=`bool`,ka.prototype.ValueBufferType=Array,ka.prototype.DefaultInterpolation=E,ka.prototype.InterpolantFactoryMethodLinear=void 0,ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}};Aa.prototype.ValueTypeName=`color`;var ja=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}};ja.prototype.ValueTypeName=`number`;var Ma=class extends va{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)G.slerpFlat(i,0,a,c-o,a,c,s);return i}},Na=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}};Na.prototype.ValueTypeName=`quaternion`,Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Ea{constructor(e,t,n){super(e,t,n)}};Pa.prototype.ValueTypeName=`string`,Pa.prototype.ValueBufferType=Array,Pa.prototype.DefaultInterpolation=E,Pa.prototype.InterpolantFactoryMethodLinear=void 0,Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}};Fa.prototype.ValueTypeName=`vector`;var Ia=class{constructor(e=``,t=-1,n=[],r=N){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=_e(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Ra(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Ea.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=ha(o);o=ga(o,1,c),s=ga(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new ja(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function La(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return ja;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Fa;case`color`:return Aa;case`quaternion`:return Na;case`bool`:case`boolean`:return ka;case`string`:return Pa}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Ra(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=La(e.type);if(e.times===void 0){let t=[],n=[];_a(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),ma(e.settings)&&(n.settings={inTangents:pa(e.settings.inTangents,Float32Array),outTangents:pa(e.settings.outTangents,Float32Array)}),n}var za={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ba(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ba(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ba(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Va=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Ha=class{constructor(e){this.manager=e===void 0?Va:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ua={},Wa=class extends Error{constructor(e,t){super(e),this.response=t}},Ga=class extends Ha{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=za.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Ua[e]!==void 0){Ua[e].push({onLoad:t,onProgress:n,onError:r});return}Ua[e]=[],Ua[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Ua[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Wa(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{za.add(`file:${e}`,t);let n=Ua[e];delete Ua[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Ua[e];if(n===void 0)throw this.manager.itemError(e),t;delete Ua[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ka=new WeakMap,qa=class extends Ha{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=za.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ka.get(a);e===void 0&&(e=[],Ka.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ie(`img`);function s(){l(),t&&t(this);let n=Ka.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ka.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),za.remove(`image:${e}`);let n=Ka.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ka.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),za.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Ja=class extends Ha{constructor(e){super(e)}load(e,t,n,r){let i=new et,a=new qa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Ya=class extends Mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xa=class extends Ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Za=new J,Qa=new K,$a=new K,eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qa.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qa),$a.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($a),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Za,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Za)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},to=new K,no=new G,ro=new K,io=class extends Mt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=te,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(to,no,ro),ro.x===1&&ro.y===1&&ro.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,ro.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(to,no,ro),ro.x===1&&ro.y===1&&ro.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,ro.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ao=new K,oo=new W,so=new W,co=class extends io{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ge*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(he*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ge*2*Math.atan(Math.tan(he*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ao.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ao.x,ao.y).multiplyScalar(-e/ao.z),ao.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ao.x,ao.y).multiplyScalar(-e/ao.z)}getViewSize(e,t){return this.getViewBounds(e,oo,so),t.subVectors(so,oo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(he*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lo=class extends eo{constructor(){super(new co(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ge*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},uo=class extends Ya{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new lo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fo=class extends eo{constructor(){super(new co(90,1,.5,500)),this.isPointLightShadow=!0}},po=class extends Ya{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new fo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mo=class extends io{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ho=class extends eo{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new ho}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_o=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},vo=new WeakMap,yo=class extends Ha{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=za.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{vo.has(a)===!0?(r&&r(vo.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return za.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),vo.set(s,t),za.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});za.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},bo=-90,xo=1,So=class extends Mt{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new co(bo,xo,e,t);r.layers=this.layers,this.add(r);let i=new co(bo,xo,e,t);i.layers=this.layers,this.add(i);let a=new co(bo,xo,e,t);a.layers=this.layers,this.add(a);let o=new co(bo,xo,e,t);o.layers=this.layers,this.add(o);let s=new co(bo,xo,e,t);s.layers=this.layers,this.add(s);let c=new co(bo,xo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Co=class extends co{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=To.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function To(){this._document.hidden===!1&&this.reset()}var Eo=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){G.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;G.multiplyQuaternionsFlat(e,a,e,t,e,n),G.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Do=`\\[\\]\\.:\\/`,Oo=RegExp(`[\\[\\]\\.:\\/]`,`g`),ko=`[^\\[\\]\\.:\\/]`,Ao=`[^`+Do.replace(`\\.`,``)+`]`,jo=`((?:WC+[\\/:])*)`.replace(`WC`,ko),Mo=`(WCOD+)?`.replace(`WCOD`,Ao),No=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ko),Po=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ko),Fo=RegExp(`^`+jo+Mo+No+Po+`$`),Io=[`material`,`materials`,`bones`,`map`],Lo=class{constructor(e,t,n){let r=n||Ro.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ro=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Oo,``)}static parseTrackName(e){let t=Fo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Io.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ro.Composite=Lo,Ro.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ro.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ro.prototype.GetterByBindingType=[Ro.prototype._getValue_direct,Ro.prototype._getValue_array,Ro.prototype._getValue_arrayElement,Ro.prototype._getValue_toArray],Ro.prototype.SetterByBindingTypeAndVersioning=[[Ro.prototype._setValue_direct,Ro.prototype._setValue_direct_setNeedsUpdate,Ro.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ro.prototype._setValue_array,Ro.prototype._setValue_array_setNeedsUpdate,Ro.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ro.prototype._setValue_arrayElement,Ro.prototype._setValue_arrayElement_setNeedsUpdate,Ro.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ro.prototype._setValue_fromArray,Ro.prototype._setValue_fromArray_setNeedsUpdate,Ro.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zo=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:A,endingEnd:A};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=T,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case 2501:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case N:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===2202;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=j,r.endingEnd=j):(r.endingStart=e?this.zeroSlopeAtStart?j:A:M,r.endingEnd=t?this.zeroSlopeAtEnd?j:A:M)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},Bo=new Float32Array(1),Vo=class extends fe{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if(u=a[e],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new Eo(Ro.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ba(new Float32Array(2),new Float32Array(2),1,Bo),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?Ia.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?N:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new zo(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?Ia.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Ho=class extends ni{constructor(e=10,t=10,n=4473924,r=8947848){n=new Y(n),r=new Y(r);let i=t/2,a=e/t,o=e/2,s=[],c=[];for(let e=0,l=0,u=-o;e<=t;e++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);let t=e===i?n:r;t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3}let l=new Ln;l.setAttribute(`position`,new Tn(s,3)),l.setAttribute(`color`,new Tn(c,3));let u=new Wr({vertexColors:!0,toneMapped:!1});super(l,u),this.type=`GridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Uo=class extends ni{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Ln;r.setAttribute(`position`,new Tn(t,3)),r.setAttribute(`color`,new Tn(n,3));let i=new Wr({vertexColors:!0,toneMapped:!1});super(r,i),this.type=`AxesHelper`}setColors(e,t,n){let r=new Y,i=this.geometry.attributes.color.array;return r.set(e),r.toArray(i,0),r.toArray(i,3),r.set(t),r.toArray(i,6),r.toArray(i,9),r.set(n),r.toArray(i,12),r.toArray(i,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Wo(e,t,n,r){let i=Go(r);switch(n){case 1021:return e*t;case b:case x:return e*t/i.components*i.byteLength;case S:case C:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case _:case w:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Go(e){switch(e){case l:case 1010:return{byteLength:1,components:1};case u:case 1011:case p:return{byteLength:2,components:1};case m:case h:return{byteLength:2,components:4};case d:case 1013:case f:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ko(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function qo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Jo={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},Yo={basic:{uniforms:$i([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Jo.meshbasic_vert,fragmentShader:Jo.meshbasic_frag},lambert:{uniforms:$i([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Jo.meshlambert_vert,fragmentShader:Jo.meshlambert_frag},phong:{uniforms:$i([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jo.meshphong_vert,fragmentShader:Jo.meshphong_frag},standard:{uniforms:$i([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jo.meshphysical_vert,fragmentShader:Jo.meshphysical_frag},toon:{uniforms:$i([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new Y(0)}}]),vertexShader:Jo.meshtoon_vert,fragmentShader:Jo.meshtoon_frag},matcap:{uniforms:$i([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Jo.meshmatcap_vert,fragmentShader:Jo.meshmatcap_frag},points:{uniforms:$i([X.points,X.fog]),vertexShader:Jo.points_vert,fragmentShader:Jo.points_frag},dashed:{uniforms:$i([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jo.linedashed_vert,fragmentShader:Jo.linedashed_frag},depth:{uniforms:$i([X.common,X.displacementmap]),vertexShader:Jo.depth_vert,fragmentShader:Jo.depth_frag},normal:{uniforms:$i([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Jo.meshnormal_vert,fragmentShader:Jo.meshnormal_frag},sprite:{uniforms:$i([X.sprite,X.fog]),vertexShader:Jo.sprite_vert,fragmentShader:Jo.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jo.background_vert,fragmentShader:Jo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Jo.backgroundCube_vert,fragmentShader:Jo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jo.cube_vert,fragmentShader:Jo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jo.equirect_vert,fragmentShader:Jo.equirect_frag},distance:{uniforms:$i([X.common,X.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jo.distance_vert,fragmentShader:Jo.distance_frag},shadow:{uniforms:$i([X.lights,X.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Jo.shadow_vert,fragmentShader:Jo.shadow_frag}};Yo.physical={uniforms:$i([Yo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Jo.meshphysical_vert,fragmentShader:Jo.meshphysical_frag};var Xo={r:0,b:0,g:0},Zo=new J,Qo=new q;Qo.set(-1,0,0,0,1,0,0,0,1);function $o(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new dr(new hi(1,1,1),new oa({name:`BackgroundCubeMaterial`,uniforms:Qi(Yo.backgroundCube.uniforms),vertexShader:Yo.backgroundCube.vertexShader,fragmentShader:Yo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qo),l.material.toneMapped=We.getTransfer(i.colorSpace)!==L,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new dr(new Yi(2,2),new oa({name:`BackgroundMaterial`,uniforms:Qi(Yo.background.uniforms),vertexShader:Yo.background.vertexShader,fragmentShader:Yo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=We.getTransfer(i.colorSpace)!==L,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Xo,na(e)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function es(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ts(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ns(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function rs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Gn,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var is=class extends rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new di(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hi(5,5,5),i=new oa({name:`CubemapFromEquirect`,uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new dr(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new So(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},as=256,os=3,ss=20,cs=256,ls=16,us=3,ds=new K,fs=new Y,ps=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new So(1,10,null),this._boxMesh=new dr(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ds}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fs));let h=new So(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ys(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(as,Pe(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?as:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ms(e,!1,!1),n=Math.log2(e)-os;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ms(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bs()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ys()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gs(),this._integrationMaterial=_s());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ls);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-us)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vs());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ms(e,t,n){return new is(e,{minFilter:c,generateMipmaps:t,type:p,colorSpace:F,depthBuffer:n})}function hs(e,t,n){return new oa({name:e,uniforms:t,vertexShader:Jo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gs(){return hs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cs}u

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
	`)}function _s(){return hs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ls}},`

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
	`)}function vs(){return hs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ss}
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
	`)}function ys(){return hs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bs(){return hs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new is(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ps(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ps(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ss(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&le(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?wn:Cn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function ws(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ts(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Es(e,t,n){let r=new WeakMap,i=new tt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new it(g,m,h,u);_.type=f,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new W(m,h)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ds(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Os={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ks(e,t,n,r,i,a){let o=new rt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ln;u.setAttribute(`position`,new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Tn([0,2,0,0,2,0],2));let d=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dr(u,d),m=new mo(-1,1,1,-1,0,1),h=null,_=null,v=!1,b,x=null,S=[],C=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new rt(t,n,{type:p,depthBuffer:!1,stencilBuffer:!1}),c=new rt(t,n,{type:p,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fi(t,n),a===!0&&(l.format=y,l.type=g)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(v||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e,t){e.toneMapping=b,v=!0;let n=o,r=s;for(let i=0;i<S.length;i++){let a=S[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||_!==e.toneMapping){h=e.outputColorSpace,_=e.toneMapping,d.defines={},We.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Os[_];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(x),e.render(f,m),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var As=new et,js=new fi(1,1),Ms=new pi(1),Ns=new it,Ps=new at,Fs=new di,Is=[],Ls=[],Rs=new Float32Array(16),zs=new Float32Array(9),Bs=new Float32Array(4);function Vs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Is[i];if(a===void 0&&(a=new Float32Array(i),Is[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Us(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ws(e,t){let n=Ls[t];n===void 0&&(n=new Int32Array(t),Ls[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hs(n,t))return;e.uniform2fv(this.addr,t),Us(n,t)}}function qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hs(n,t))return;e.uniform3fv(this.addr,t),Us(n,t)}}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hs(n,t))return;e.uniform4fv(this.addr,t),Us(n,t)}}function Ys(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Us(n,t)}else{if(Hs(n,r))return;Bs.set(r),e.uniformMatrix2fv(this.addr,!1,Bs),Us(n,r)}}function Xs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Us(n,t)}else{if(Hs(n,r))return;zs.set(r),e.uniformMatrix3fv(this.addr,!1,zs),Us(n,r)}}function Zs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Us(n,t)}else{if(Hs(n,r))return;Rs.set(r),e.uniformMatrix4fv(this.addr,!1,Rs),Us(n,r)}}function Qs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hs(n,t))return;e.uniform2iv(this.addr,t),Us(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hs(n,t))return;e.uniform3iv(this.addr,t),Us(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hs(n,t))return;e.uniform4iv(this.addr,t),Us(n,t)}}function nc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hs(n,t))return;e.uniform2uiv(this.addr,t),Us(n,t)}}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hs(n,t))return;e.uniform3uiv(this.addr,t),Us(n,t)}}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hs(n,t))return;e.uniform4uiv(this.addr,t),Us(n,t)}}function oc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?oc(js):As,n.setTexture2D(t||a,i)}function cc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ps,i)}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?oc(Ms):Fs,n.setTextureCube(t||a,i)}function uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ns,i)}function dc(e){switch(e){case 5126:return Gs;case 35664:return Ks;case 35665:return qs;case 35666:return Js;case 35674:return Ys;case 35675:return Xs;case 35676:return Zs;case 5124:case 35670:return Qs;case 35667:case 35671:return $s;case 35668:case 35672:return ec;case 35669:case 35673:return tc;case 5125:return nc;case 36294:return rc;case 36295:return ic;case 36296:return ac;case 35678:case 36198:case 36298:case 36306:case 35682:return sc;case 35679:case 36299:case 36307:return cc;case 35680:case 36300:case 36308:case 36293:return lc;case 36289:case 36303:case 36311:case 36292:return uc}}function fc(e,t){e.uniform1fv(this.addr,t)}function pc(e,t){let n=Vs(t,this.size,2);e.uniform2fv(this.addr,n)}function mc(e,t){let n=Vs(t,this.size,3);e.uniform3fv(this.addr,n)}function hc(e,t){let n=Vs(t,this.size,4);e.uniform4fv(this.addr,n)}function gc(e,t){let n=Vs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _c(e,t){let n=Vs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vc(e,t){let n=Vs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yc(e,t){e.uniform1iv(this.addr,t)}function bc(e,t){e.uniform2iv(this.addr,t)}function xc(e,t){e.uniform3iv(this.addr,t)}function Sc(e,t){e.uniform4iv(this.addr,t)}function Cc(e,t){e.uniform1uiv(this.addr,t)}function wc(e,t){e.uniform2uiv(this.addr,t)}function Tc(e,t){e.uniform3uiv(this.addr,t)}function Ec(e,t){e.uniform4uiv(this.addr,t)}function Dc(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?oc(js):As;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Oc(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ps,a[e])}function kc(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?oc(Ms):Fs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ac(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ns,a[e])}function jc(e){switch(e){case 5126:return fc;case 35664:return pc;case 35665:return mc;case 35666:return hc;case 35674:return gc;case 35675:return _c;case 35676:return vc;case 5124:case 35670:return yc;case 35667:case 35671:return bc;case 35668:case 35672:return xc;case 35669:case 35673:return Sc;case 5125:return Cc;case 36294:return wc;case 36295:return Tc;case 36296:return Ec;case 35678:case 36198:case 36298:case 36306:case 35682:return Dc;case 35679:case 36299:case 36307:return Oc;case 35680:case 36300:case 36308:case 36293:return kc;case 36289:case 36303:case 36311:case 36292:return Ac}}var Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dc(t.type)}},Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jc(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function Ic(e,t){e.seq.push(t),e.map[t.id]=t}function Lc(e,t,n){let r=e.name,i=r.length;for(Fc.lastIndex=0;;){let a=Fc.exec(r),o=Fc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ic(n,l===void 0?new Mc(s,e,t):new Nc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Pc(s),Ic(n,e)),n=e}}}var Rc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Lc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Bc=37297,Vc=0;function Hc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Uc=new q;function Wc(e){We._getMatrix(Uc,We.workingColorSpace,e);let t=`mat3( ${Uc.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(e)){case I:return[t,`LinearTransferOETF`];case L:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Gc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Hc(e.getShaderSource(t),r)}return i}function Kc(e,t){let n=Wc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var qc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Jc(e,t){let n=qc[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yc=new K;function Xc(){return We.getLuminanceCoefficients(Yc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yc.x.toFixed(4)}, ${Yc.y.toFixed(4)}, ${Yc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(el).join(`
`)}function Qc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $c(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function el(e){return e!==``}function tl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rl=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(e){return e.replace(rl,al)}function al(e,t){let n=Jo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return il(n)}var ol=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(e){return e.replace(ol,cl)}function cl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ll(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ul={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function dl(e){return ul[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fl={302:`ENVMAP_MODE_REFRACTION`};function pl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:fl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ml={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ml[e.combine]||`ENVMAP_BLENDING_NONE`}function gl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=dl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=pl(n),d=hl(n),f=Zc(n),p=Qc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(el).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(el).join(`
`),g.length>0&&(g+=`
`)):(h=[ll(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(el).join(`
`),g=[ll(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Jo.tonemapping_pars_fragment,n.toneMapping===0?``:Jc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Jo.colorspace_pars_fragment,Kc(`linearToOutputTexel`,n.outputColorSpace),Xc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(el).join(`
`)),o=il(o),o=tl(o,n),o=nl(o,n),s=il(s),s=tl(s,n),s=nl(s,n),o=sl(o),s=sl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=zc(i,i.VERTEX_SHADER,v),x=zc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Gc(i,b,`vertex`),n=Gc(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Rc(i,m),w=$c(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Bc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _l=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yl(e),t.set(e,n)),n}},yl=class{constructor(e){this.id=_l++,this.code=e,this.usedTimes=0}};function bl(e){return e===1030||e===37490||e===36285}function xl(e,t,n,r,i,a){let o=new gt,s=new vl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Yo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,ee=!!i.aoMap,R=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,B=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=se&&!!i.anisotropyMap,he=ce&&!!i.clearcoatMap,ge=ce&&!!i.clearcoatNormalMap,_e=ce&&!!i.clearcoatRoughnessMap,V=B&&!!i.diffuseRoughnessMap,ve=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,be=fe&&!!i.sheenColorMap,xe=fe&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=pe&&!!i.transmissionMap,Ee=pe&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let Ne=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?Ne.length-1:null,envMapSize:L?Ne[0].width:null,aoMap:ee,lightMap:R,bumpMap:te,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&bl(i.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:me,clearcoat:ce,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:B,diffuseRoughnessMap:V,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:pe,transmissionMap:Te,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:Oe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Oe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&We.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&We.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Yo[t];n=ra.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new gl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Sl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Cl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Cl),r.length>1&&r.sort(t||wl),i.length>1&&i.sort(t||wl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function El(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Tl,e.set(t,[i])):n>=r.length?(i=new Tl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Dl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function Ol(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var kl=0;function Al(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function jl(e){let t=new Dl,n=Ol(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new J,o=new J;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Al);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=kl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ml(e){let t=new jl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Nl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ml(e),t.set(n,[a])):r>=i.length?(a=new Ml(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fl=`uniform sampler2D shadow_pass;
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
}`,Il=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Ll=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Rl=new J,zl=new K,Bl=new K;function Vl(e,t,n){let i=new Vr,a=new W,s=new W,c=new tt,l=new da,u=new fa,m={},h=n.maxTextureSize,g={0:1,1:0,2:2},_=new oa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Pl,fragmentShader:Fl}),y=_.clone();y.defines.HORIZONTAL_PASS=1;let b=new Ln;b.setAttribute(`position`,new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dr(b,_),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,l){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let y=w!==this.type;y&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,m=t.length;u<m;u++){let m=t[u],g=m.shadow;if(g===void 0){z(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;a.copy(g.mapSize);let b=g.getFrameExtents();a.multiply(b),s.copy(g.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/b.x),a.x=s.x*b.x,g.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/b.y),a.y=s.y*b.y,g.mapSize.y=s.y));let x=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=x,g.map===null||y===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(m.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new rt(a.x,a.y,{format:S,type:p,minFilter:o,magFilter:o,generateMipmaps:!1}),g.map.texture.name=m.name+`.shadowMap`,g.map.depthTexture=new fi(a.x,a.y,f),g.map.depthTexture.name=m.name+`.shadowMapDepth`,g.map.depthTexture.format=v,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=r,g.map.depthTexture.magFilter=r}else m.isPointLight?(g.map=new is(a.x),g.map.depthTexture=new pi(a.x,d)):(g.map=new rt(a.x,a.y),g.map.depthTexture=new fi(a.x,a.y,d)),g.map.depthTexture.name=m.name+`.shadowMap`,g.map.depthTexture.format=v,this.type===1?(g.map.depthTexture.compareFunction=x?518:515,g.map.depthTexture.minFilter=o,g.map.depthTexture.magFilter=o):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=r,g.map.depthTexture.magFilter=r);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==a.x||g.map.height!==a.y)&&g.map.setSize(a.x,a.y);let C=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();m.isPointLight!==!0&&g.updateMatrices(m,l);let w=g.camera.layers.mask&0xfffffffe?g.camera.layers:l.layers;for(let t=0;t<C;t++){let r=g.getCamera(t);if(m.isPointLight){let e=g.camera,n=g.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),zl.setFromMatrixPosition(m.matrixWorld),e.position.copy(zl),Bl.copy(e.position),Bl.add(Il[t]),e.up.copy(Ll[t]),e.lookAt(Bl),e.updateMatrixWorld(),n.makeTranslation(-zl.x,-zl.y,-zl.z),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(Rl,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=g.getFrustum(t),D(n,l,r,m,w,this.type)}g.isPointLightShadow!==!0&&this.type===3&&T(g,l),g.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(u,m,g)};function T(n,r){let i=t.update(x);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,y.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),n.mapPass===null?n.mapPass=new rt(a.x,a.y,{format:S,type:p}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,x,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value.set(n.map.width,n.map.height),y.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,y,x,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,a,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Hl(e,t){function n(){let t=!1,n=new tt,r=null,i=new tt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=de[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},ee=e.getParameter(e.SCISSOR_BOX),R=e.getParameter(e.VIEWPORT),te=new tt().fromArray(ee),ne=new tt().fromArray(R);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ae(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),ae(e.CULL_FACE),fe(0);function ae(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function z(t){return h!==t&&(e.useProgram(t),h=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(ae(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(N&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(ae(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function V(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function ye(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function be(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))}function Pe(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function H(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ae,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:z,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:V,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:ke,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:H,uniformBlockBinding:Fe,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:Ne,viewport:Pe,reset:Ie}}function Ul(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,b=new WeakMap,x=new Set,S,C=new WeakMap,w=new Set,T=new FinalizationRegistry(e=>w.delete(e)),E=!1;try{E=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return E?new OffscreenCanvas(e,t):ie(`canvas`)}function O(e,t,n){let r=1,i=Oe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);S===void 0&&(S=D(n,a));let o=t?D(n,a):S;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?I:We.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,w.add(t),T.register(e,t,t)}function L(e){let t=f.get(e).__ref;t!==void 0&&(w.delete(t),T.unregister(t))}function ee(e){te(e.target)}function R(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,ee),L(e),re(e),e.isVideoTexture&&b.delete(e),e.isHTMLTexture&&x.delete(e)}function ne(e){e.removeEventListener(`dispose`,R),L(e),oe(e)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=C.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&C.delete(n)}f.remove(e)}function ae(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=C.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&te(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(e,t){let n=f.get(e);if(e.isVideoTexture&&Ee(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{V(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let de={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},fe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},pe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function me(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,de[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,de[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,de[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,fe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,fe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,pe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function he(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ee),F(t));let r=t.source,i=C.get(r);i===void 0&&(i={},C.set(r,i));let a=ce(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ae(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ge(r.start,t.width,4),c=ge(n.start,t.width,4);r.start<=o+1&&s===c&&ge(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function V(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=he(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=We.getPrimaries(We.workingColorSpace),n=t.colorSpace===``?null:We.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=De(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=M(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);me(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,b=P(t,e);if(t.isDepthTexture)u=N(t.format===y,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,b,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,b,u,e.width,e.height),v&&_e(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,b,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Wo(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,b,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,b,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Wo(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,b,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,b,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<b;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),x.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of x)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Oe(h[0]);d.texStorage2D(l.TEXTURE_2D,b,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Oe(e);d.texStorage2D(l.TEXTURE_2D,b,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n){if(t.image.length!==6)return;let r=he(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=We.getPrimaries(We.workingColorSpace),o=t.colorSpace===``?null:We.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=De(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=P(t,h);me(l.TEXTURE_CUBE_MAP,t);let w;if(t.isDepthTexture){if(v=N(t.format===y,t.type),x){if(b)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){b&&x&&d.texStorage2D(l.TEXTURE_CUBE_MAP,C,v,h.width,h.height);for(let e=0;e<6;e++){w=f[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=Oe(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,C,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){b?S&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{b?S&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,we(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function be(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function xe(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ue(t.depthTexture,0):le(t.depthTexture,0);let o=i.__webglTexture,s=we(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)xe(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?xe(t.__webglFramebuffer[0],e,0):xe(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),be(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),be(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(p.maxSamples,e.samples)}function Te(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e){let t=h.render.frame;b.get(e)!==t&&(b.set(e,t),e.update())}function De(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(We.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=se;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=le,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?V(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?V(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ue,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ye(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Se(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,R),F(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Te(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=we(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),be(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),me(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ye(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),me(o,r),ye(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),me(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ye(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Se(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Te(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ce.length=0,Ce.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ce.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ce))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of w){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}w.clear(),x.clear()}}function Wl(e,t){function n(n,r=``){let i,a=We.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Gl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kl=`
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

}`,ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oa({vertexShader:Gl,fragmentShader:Kl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dr(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends fe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,f=null,p=null,m=null,h=null,b=typeof XRWebGLBinding<`u`,x=new ql,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new W,k=null,A=null,j=new co;j.viewport=new tt;let M=new co;M.viewport=new tt;let N=[j,M],P=new Co,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new Ft,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new Ft,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new Ft,E[e]=t),t.getHandSpace()};function L(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,R);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}F=null,I=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),m=null,p=null,f=null,r=null,T=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,R),C.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?y:v,a=C.stencil?g:d);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(s),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new rt(p.textureWidth,p.textureHeight,{format:_,type:l,depthTexture:new fi(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new rt(m.framebufferWidth,m.framebufferHeight,{format:_,type:l,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function R(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;te(P,i);for(let e=0;e<a.length;e++)te(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,P,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ge*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(p!==null||m!==null)return s},this.setFoveation=function(e){s=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(e){return S[e]};let re=null;function ie(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=N[n];o===void 0&&(o=new co,o.layers.enable(n),o.viewport=new tt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new mi,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let ae=new Ko;ae.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},Yl=new J,Xl=new q;Xl.set(-1,0,0,0,1,0,0,0,1);function Zl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,na(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Yl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Xl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ql(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var $l=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),eu=null;function tu(){return eu===null&&(eu=new Tr($l,16,16,S,p),eu.name=`DFG_LUT`,eu.minFilter=o,eu.magFilter=o,eu.wrapS=t,eu.wrapT=t,eu.generateMipmaps=!1,eu.needsUpdate=!0),eu}var nu=class{constructor(e={}){let{canvas:t=ae(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:f=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let T=b,E=new Set([w,C,x]),D=new Set([l,d,u,g,m,h]),O=new Uint32Array(4),k=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},j=null,M=null,N=[],F=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,ee=!1,R=null,ne=null,re=null,ie=null;this._outputColorSpace=P;let oe=0,ce=0,le=null,de=-1,fe=null,pe=new tt,me=new tt,he=null,ge=new Y(0),_e=0,V=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new tt(0,0,V,ve),Ce=new tt(0,0,V,ve),we=!1,Te=new Vr,Ee=new Ur,De=!1,Oe=!1,ke=new J,Ae=new K,je=new tt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return le===null?ye:1}let H=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,U,W,G,Re,ze,q,Be,Ve,He,Ue,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:f,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),H===null){let t=`webgl2`;if(H=Fe(t,e),H===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),B(`WebGLRenderer: `+e.message),e}function it(){Ie=new Ss(H),Ie.init(),$e=new Wl(H,Ie),Le=new ns(H,Ie,e,$e),U=new Hl(H,Ie),Le.reversedDepthBuffer&&y&&U.buffers.depth.setReversed(!0),ne=H.createFramebuffer(),re=H.createFramebuffer(),ie=H.createFramebuffer(),W=new Ts(H),G=new Sl,Re=new Ul(H,Ie,U,G,Le,$e,W),ze=new xs(L),q=new qo(H),et=new es(H,q),Be=new Cs(H,q,W,et),Ve=new Ds(H,Be,q,et,W),Xe=new Es(H,Le,Re),qe=new rs(G),He=new xl(L,ze,Ie,Le,et,qe),Ue=new Zl(L,G),Ge=new El,Ke=new Nl(Ie),Ye=new $o(L,ze,U,Ve,S,s),Je=new Vl(L,Ve,Le),nt=new Ql(H,W,Le,U),Ze=new ts(H,Ie,W),Qe=new ws(H,Ie,W),W.programs=He.programs,L.capabilities=Le,L.extensions=Ie,L.properties=G,L.renderLists=Ge,L.shadowMap=Je,L.state=U,L.info=W}T!==1009&&(I=new ks(T,t.width,t.height,o,r,i));let at=new Jl(L,H);this.xr=at,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(V,ve,!1))},this.getSize=function(e){return e.set(V,ve)},this.setSize=function(e,n,r=!0){at.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(V=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(V*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){V=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}I.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),U.viewport(pe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),U.scissor(me.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){U.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=E.has(t)}if(e){let e=le.texture.type,t=D.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(O[0]=i,O[1]=a,O[2]=o,O[3]=r,H.clearBufferuiv(H.COLOR,0,O)):(k[0]=i,k[1]=a,k[2]=o,k[3]=r,H.clearBufferiv(H.COLOR,0,k))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Ye.dispose(),Ge.dispose(),Ke.dispose(),Re.dispose(),G.dispose(),ze.dispose(),Ve.dispose(),Be.dispose(),et.dispose(),nt.dispose(),He.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,ht),at.removeEventListener(`sessionend`,gt),_t.stop()};function ot(e){e.preventDefault(),se(`WebGLRenderer: Context Lost.`),ee=!0}function st(){se(`WebGLRenderer: Context Restored.`),ee=!1;let e=W.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;it(),W.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function ct(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),G.remove(e)}function dt(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=q.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?q.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),De===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),M=Ke.get(n),M.init(t),F.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),Oe=this.localClippingEnabled,De=qe.init(this.clippingPlanes,Oe),De===!0&&qe.setGlobalState(this.clippingPlanes,t),R!==null&&Je.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),M=F.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new Ko;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,at.setAnimationLoop(e),e===null?_t.stop():_t.start()},at.addEventListener(`sessionstart`,ht),at.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;R!==null&&R.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=I!==null&&(le===null||n)&&I.begin(L,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(L,e,t,le),M=Ke.get(e,F.length),M.init(t),M.state.textureUnits=Re.getTextureUnits(),F.push(M),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,te,t.reversedDepth),Oe=this.localClippingEnabled,De=qe.init(this.clippingPlanes,Oe),j=Ge.get(e,N.length),j.init(),N.push(j),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=L.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,L.sortObjects)}vt(e,t,0,L.sortObjects),j.finish(),R!==null&&R.updateLights(M.state.lightsArray),L.sortObjects===!0&&j.sort(be,xe),Ne=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ne&&Ye.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&qe.beginShadows();let i=M.state.shadowsArray;if(Je.render(i,e,t),De===!0&&qe.endShadows(),(r&&I.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bt(n,r,e,i[t]);Ne&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(j,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Ne&&Ye.render(e),yt(j,e,t)}le!==null&&ce===0&&(Re.updateMultisampleRenderTarget(le),Re.updateRenderTargetMipmap(le)),r&&I.end(L),e.isScene===!0&&e.onAfterRender(L,e,t),et.resetDefaultState(),de=-1,fe=null,F.pop(),F.length>0?(M=F[F.length-1],Re.setTextureUnits(M.state.textureUnits),De===!0&&qe.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,N.pop(),j=N.length>0?N[N.length-1]:null,R!==null&&R.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ve.update(e),a=e.material;a.visible&&j.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,je.z,s,t)}}else a.visible&&j.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),De===!0&&qe.setGlobalState(L.clippingPlanes,n),r&&U.viewport(pe.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new rt(1,1,{generateMipmaps:!0,type:e?p:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*L.transmissionResolutionScale,o.w*L.transmissionResolutionScale);let s=L.getRenderTarget(),u=L.getActiveCubeFace(),d=L.getActiveMipmapLevel();L.setRenderTarget(a),L.getClearColor(ge),_e=L.getClearAlpha(),_e<1&&L.setClearColor(0xffffff,.5),L.clear(),Ne&&Ye.render(n);let f=L.toneMapping;L.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),De===!0&&qe.setGlobalState(L.clippingPlanes,r),xt(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}L.setRenderTarget(s,u,d),L.setClearColor(ge,_e),m!==void 0&&(r.viewport=m),L.toneMapping=f}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(L,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(L,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=2):L.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(L,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=Me);let r=G.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=He.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,L),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Dt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Rc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=Me),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?L.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:We.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=L.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),y=M.state.lights;if(De===!0&&(Oe===!0||e!==fe)){let t=e===fe&&r.id===de;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tt(r,t,i,s,h):wt(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(U.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(H,`projectionMatrix`,e.projectionMatrix),E.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(H,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(H,`sunShadowMap`,y.state.sunShadowMap,Re),y.state.directionalShadowMap.length>0&&E.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,Re),y.state.spotShadowMap.length>0&&E.setValue(H,`spotShadowMap`,y.state.spotShadowMap,Re),y.state.pointShadowMap.length>0&&E.setValue(H,`pointShadowMap`,y.state.pointShadowMap,Re)),i.isSkinnedMesh){E.setOptional(H,i,`bindMatrix`),E.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(H,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(E.setOptional(H,i,`batchingTexture`),E.setValue(H,`batchingTexture`,i._matricesTexture,Re),E.setOptional(H,i,`batchingIdTexture`),E.setValue(H,`batchingIdTexture`,i._indirectTexture,Re),E.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(H,`batchingColorTexture`,i._colorsTexture,Re));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&Xe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=tu()),w){if(E.setValue(H,`toneMappingExposure`,L.toneMappingExposure),v.needsLights&&kt(D,T),a&&r.fog===!0&&Ue.refreshFogUniforms(D,a),Ue.refreshMaterialUniforms(D,r,ye,ve,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=A,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}Rc.upload(H,Et(v),D,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Rc.upload(H,Et(v),D,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(H,`center`,i.center),E.setValue(H,`modelViewMatrix`,i.modelViewMatrix),E.setValue(H,`normalMatrix`,i.normalMatrix),E.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,S),nt.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,oe=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,U.viewport(pe),U.scissor(me),U.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Se).multiplyScalar(ye).floor(),me.copy(Ce).multiplyScalar(ye).floor(),he=we;if(n!==0&&(r=ne),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(pe),U.scissor(me),U.setScissorTest(he),i){let r=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}de=-1};function jt(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){U.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=le===null?null:G.get(le).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=le===null?null:G.get(le).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ue(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,re),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){oe=0,ce=0,le=null,U.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return te}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}},ru=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},iu=new mo(-1,1,1,-1,0,1),au=new class extends Ln{constructor(){super(),this.setAttribute(`position`,new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Tn([0,2,0,0,2,0],2))}},ou=class{constructor(e){this._mesh=new dr(au,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},su={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new W},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new J},cameraProjectionMatrixInverse:{value:new J},cameraWorldMatrix:{value:new J},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new K(-1,-1,-1)},sceneBoxMax:{value:new K(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},cu={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},lu={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function uu(t=5){let n=Math.floor(t)%2==0?Math.floor(t)+1:Math.floor(t),r=du(n),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=r[e],n=2*Math.PI*t/i,o=new K(Math.cos(n),Math.sin(n),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new Tr(a,n,n);return o.wrapS=e,o.wrapT=e,o.needsUpdate=!0,o}function du(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var fu={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:pu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new W},cameraProjectionMatrixInverse:{value:new J},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function pu(e,t,n){let r=mu(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function mu(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new K(Math.cos(a),Math.sin(a),o))}return r}var hu={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},gu=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,M=_-1+3*d,N=v-1+3*d,P=c&255,F=l&255,I=u&255,L=this.perm[P+this.perm[F+this.perm[I]]]%12,ee=this.perm[P+y+this.perm[F+b+this.perm[I+x]]]%12,R=this.perm[P+S+this.perm[F+C+this.perm[I+w]]]%12,te=this.perm[P+1+this.perm[F+1+this.perm[I+1]]]%12,ne=.6-g*g-_*_-v*v;ne<0?r=0:(ne*=ne,r=ne*ne*this._dot3(this.grad3[L],g,_,v));let re=.6-T*T-E*E-D*D;re<0?i=0:(re*=re,i=re*re*this._dot3(this.grad3[ee],T,E,D));let ie=.6-O*O-k*k-A*A;ie<0?a=0:(ie*=ie,a=ie*ie*this._dot3(this.grad3[R],O,k,A));let ae=.6-j*j-M*M-N*N;return ae<0?o=0:(ae*=ae,o=ae*ae*this._dot3(this.grad3[te],j,M,N)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,M=T>D?2:0,N=+(E>D),P=O+k+A+j+M+N,F=+(a[P][0]>=3),I=+(a[P][1]>=3),L=+(a[P][2]>=3),ee=+(a[P][3]>=3),R=+(a[P][0]>=2),te=+(a[P][1]>=2),ne=+(a[P][2]>=2),re=+(a[P][3]>=2),ie=+(a[P][0]>=1),ae=+(a[P][1]>=1),oe=+(a[P][2]>=1),se=+(a[P][3]>=1),ce=w-F+c,z=T-I+c,B=E-L+c,le=D-ee+c,ue=w-R+2*c,de=T-te+2*c,fe=E-ne+2*c,pe=D-re+2*c,me=w-ie+3*c,he=T-ae+3*c,ge=E-oe+3*c,_e=D-se+3*c,V=w-1+4*c,ve=T-1+4*c,ye=E-1+4*c,be=D-1+4*c,xe=h&255,Se=g&255,Ce=_&255,we=v&255,Te=o[xe+o[Se+o[Ce+o[we]]]]%32,Ee=o[xe+F+o[Se+I+o[Ce+L+o[we+ee]]]]%32,De=o[xe+R+o[Se+te+o[Ce+ne+o[we+re]]]]%32,Oe=o[xe+ie+o[Se+ae+o[Ce+oe+o[we+se]]]]%32,ke=o[xe+1+o[Se+1+o[Ce+1+o[we+1]]]]%32,Ae=.6-w*w-T*T-E*E-D*D;Ae<0?l=0:(Ae*=Ae,l=Ae*Ae*this._dot4(i[Te],w,T,E,D));let je=.6-ce*ce-z*z-B*B-le*le;je<0?u=0:(je*=je,u=je*je*this._dot4(i[Ee],ce,z,B,le));let Me=.6-ue*ue-de*de-fe*fe-pe*pe;Me<0?d=0:(Me*=Me,d=Me*Me*this._dot4(i[De],ue,de,fe,pe));let Ne=.6-me*me-he*he-ge*ge-_e*_e;Ne<0?f=0:(Ne*=Ne,f=Ne*Ne*this._dot4(i[Oe],me,he,ge,_e));let Pe=.6-V*V-ve*ve-ye*ye-be*be;return Pe<0?p=0:(Pe*=Pe,p=Pe*Pe*this._dot4(i[ke],V,ve,ye,be)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},_u=class t extends ru{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=uu(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new rt(this.width,this.height,{type:p,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new oa({defines:Object.assign({},su.defines),uniforms:ra.clone(su.uniforms),vertexShader:su.vertexShader,fragmentShader:su.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ua,this.normalMaterial.blending=0,this.pdMaterial=new oa({defines:Object.assign({},fu.defines),uniforms:ra.clone(fu.uniforms),vertexShader:fu.vertexShader,fragmentShader:fu.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new oa({defines:Object.assign({},cu.defines),uniforms:ra.clone(cu.uniforms),vertexShader:cu.vertexShader,fragmentShader:cu.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new oa({uniforms:ra.clone(hu.uniforms),vertexShader:hu.vertexShader,fragmentShader:hu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new oa({uniforms:ra.clone(lu.uniforms),vertexShader:lu.vertexShader,fragmentShader:lu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new ou(null),this._originalClearColor=new Y,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new fi;e.format=y,e.type=g,this.normalRenderTarget=new rt(this.width,this.height,{minFilter:r,magFilter:r,type:p,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=pu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case t.OUTPUT.Off:break;case t.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(t=64){let n=new gu,r=t*t*4,i=new Uint8Array(r);for(let e=0;e<t;e++)for(let r=0;r<t;r++){let a=e,o=r;i[(e*t+r)*4]=(n.noise(a,o)*.5+.5)*255,i[(e*t+r)*4+1]=(n.noise(a+t,o)*.5+.5)*255,i[(e*t+r)*4+2]=(n.noise(a,o+t)*.5+.5)*255,i[(e*t+r)*4+3]=(n.noise(a+t,o+t)*.5+.5)*255}let a=new Tr(i,t,t,_,l);return a.wrapS=e,a.wrapT=e,a.needsUpdate=!0,a}};_u.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var vu=class extends ru{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof oa?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ra.clone(e.uniforms),this.material=new oa({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ou(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},yu=class extends ru{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},bu=class extends ru{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},xu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new rt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:p}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vu(hu),this.copyPass.material.blending=0,this.timer=new wo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}yu!==void 0&&(r instanceof yu?n=!0:r instanceof bu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Su=class extends ru{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Y}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Cu={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},wu=class e extends ru{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new Y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rt(i,a,{type:p,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new rt(i,a,{type:p,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new rt(i,a,{type:p,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Cu;this.highPassUniforms=ra.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new oa({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ra.clone(hu.uniforms),this.blendMaterial=new oa({uniforms:this.copyUniforms,vertexShader:hu.vertexShader,fragmentShader:hu.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Y,this._oldClearAlpha=1,this._basic=new $n,this._fsQuad=new ou(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new oa({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new oa({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};wu.BlurDirectionX=new W(1,0),wu.BlurDirectionY=new W(0,1);var Tu={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Eu=class extends ru{constructor(){super(),this.isOutputPass=!0,this.uniforms=ra.clone(Tu.uniforms),this.material=new sa({name:Tu.name,uniforms:this.uniforms,vertexShader:Tu.vertexShader,fragmentShader:Tu.fragmentShader}),this._fsQuad=new ou(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},We.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Du={morgen:{id:`morgen`,name:`Morgen`,himmel:`himmel_morgen`,farben:{zenit:`#5e4c78`,horizont:`#f3a88a`,nebel:`#b8939c`,sonne:`#ffa46e`,himmelLicht:`#bcb3c8`,bodenLicht:`#6a5a52`,scheibe:`#ffd9a0`,laterne:`#ffc070`,regen:`#c8c8d8`,unkraut:`#d9cfa0`,futter:`#ffb860`},zahlen:{sonneAzimut:34,sonneHoehe:8,sonneStaerke:2.8,himmelStaerke:1.75,umgebung:1.2,nebelDichte:.0098,belichtung:.82,himmelHell:1,scheibe:1,horizontNebel:.42,naesse:.75,pfuetzen:.85,laternen:.55,regen:0,wind:.25,boeen:.2,bloom:.42,bloomSchwelle:.9,bloomRadius:.45,vignette:.34,schattenStaerke:.9,sattheit:1.12}},nacht:{id:`nacht`,name:`Sturmnacht`,himmel:`himmel_nacht`,farben:{zenit:`#0d1426`,horizont:`#3b4a66`,nebel:`#2a3550`,sonne:`#a8bfff`,himmelLicht:`#5a6f9e`,bodenLicht:`#1c2030`,scheibe:`#dfe8ff`,laterne:`#ffae55`,regen:`#a9b9d9`,unkraut:`#9fb0a0`,futter:`#ffb050`},zahlen:{sonneAzimut:30,sonneHoehe:62,sonneStaerke:.9,himmelStaerke:.75,umgebung:.75,nebelDichte:.0125,belichtung:1.15,himmelHell:.9,scheibe:0,horizontNebel:.55,naesse:1,pfuetzen:1,laternen:1,regen:1,wind:.7,boeen:1,bloom:.85,bloomSchwelle:.6,bloomRadius:.6,vignette:.42,schattenStaerke:.7,sattheit:1}},tag:{id:`tag`,name:`Tag`,himmel:`himmel_tag`,farben:{zenit:`#3d7fd6`,horizont:`#dfeaf5`,nebel:`#b9cde0`,sonne:`#fff1dc`,himmelLicht:`#a9c8ee`,bodenLicht:`#6d6450`,scheibe:`#ffffff`,laterne:`#ffc070`,regen:`#ffffff`,unkraut:`#e0e8a8`,futter:`#ffc060`},zahlen:{sonneAzimut:145,sonneHoehe:44,sonneStaerke:4,himmelStaerke:1.15,umgebung:1,nebelDichte:.0072,belichtung:.9,himmelHell:1,scheibe:0,horizontNebel:.35,naesse:.4,pfuetzen:.62,laternen:0,regen:0,wind:.35,boeen:.25,bloom:.3,bloomSchwelle:.95,bloomRadius:.4,vignette:.26,schattenStaerke:1,sattheit:1.25}}},Ou=[`morgen`,`nacht`,`tag`];function ku(e){let t={};for(let n of Object.keys(e.farben))t[n]=new Y(e.farben[n]);return{farben:t,zahlen:{...e.zahlen}}}function Au(e,t,n,r){for(let i of Object.keys(e.farben))e.farben[i].copy(t.farben[i]).lerp(n.farben[i],r);for(let i of Object.keys(e.zahlen))if(i===`sonneAzimut`){let a=n.zahlen[i]-t.zahlen[i];a>180&&(a-=360),a<-180&&(a+=360),e.zahlen[i]=t.zahlen[i]+a*r}else e.zahlen[i]=t.zahlen[i]+(n.zahlen[i]-t.zahlen[i])*r}function ju(e,t){for(let n of Object.keys(e.farben))e.farben[n].copy(t.farben[n]);Object.assign(e.zahlen,t.zahlen)}var Mu=150*Math.PI/180,Nu=Mu/(2048/1158),Pu=`
varying vec3 vRichtung;
void main() {
  vRichtung = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww; // immer ganz hinten
}`,Fu=`
uniform sampler2D tA;
uniform sampler2D tB;
uniform float uMisch;
uniform float uTexturen;
uniform vec3 uZenit;
uniform vec3 uHorizont;
uniform vec3 uNebel;
uniform vec3 uSonneRichtung;
uniform vec3 uScheibenFarbe;
uniform float uScheibe;
uniform float uHell;
uniform float uSpanne;
uniform float uVSpanne;
uniform float uRueck;
varying vec3 vRichtung;

float dreieck(float f) { return 1.0 - abs(mod(f, 2.0) - 1.0); }

vec3 himmelsfarbe(vec3 d) {
  float hoehe = asin(clamp(d.y, -1.0, 1.0));
  float az = atan(d.x, -d.z);
  float u = dreieck(az / uSpanne + 0.5);
  float kante = 0.5 * uSpanne;
  if (uRueck > 0.5 && abs(az) > kante) {
    // hinten: von der Spiegelkante (u = 1 rechts, 0 links) zur Bildmitte, beide Seiten treffen sich bei 180°
    float t = (abs(az) - kante) / (3.14159265 - kante);
    u = az > 0.0 ? 1.0 - 0.5 * t : 0.5 * t;
  }
  float v = hoehe / uVSpanne;
  vec2 uv = vec2(u, clamp(v, 0.004, 0.996));
  vec3 bild = mix(texture2D(tA, uv).rgb, texture2D(tB, uv).rgb, uMisch);
  vec3 verlauf = mix(uHorizont, uZenit, smoothstep(0.0, 1.0, v));
  vec3 c = mix(verlauf, bild, uTexturen);
  // oben in die Zenitfarbe
  c = mix(c, uZenit, smoothstep(0.82, 1.35, v));
  c *= uHell;
  // unten in den Horizontdunst und die Nebelfarbe
  c = mix(c, uHorizont, (1.0 - smoothstep(-0.01, 0.09, hoehe)) * 0.55);
  c = mix(c, uNebel, 1.0 - smoothstep(-0.03, 0.035, hoehe));
  // Sonne: Scheibe und Schein
  float s = max(dot(d, uSonneRichtung), 0.0);
  float scheibe = smoothstep(0.99990, 0.99995, s);
  float schein = pow(s, 1400.0) * 2.0 + pow(s, 90.0) * 0.28 + pow(s, 10.0) * 0.08;
  c += uScheibenFarbe * uScheibe * (scheibe * 14.0 + schein);
  return c;
}

void main() {
  vec3 d = normalize(vRichtung);
  gl_FragColor = vec4(himmelsfarbe(d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Iu(){return new oa({uniforms:{tA:{value:null},tB:{value:null},uMisch:{value:0},uTexturen:{value:1},uZenit:{value:new Y},uHorizont:{value:new Y},uNebel:{value:new Y},uSonneRichtung:{value:new K(0,.1,-1).normalize()},uScheibenFarbe:{value:new Y},uScheibe:{value:1},uHell:{value:1},uSpanne:{value:Mu},uVSpanne:{value:Nu},uRueck:{value:0}},vertexShader:Pu,fragmentShader:Fu,side:1,depthWrite:!1,depthTest:!0,fog:!1})}function Lu(e,t,n){let r=e.uniforms;r.uZenit.value.copy(t.farben.zenit),r.uHorizont.value.copy(t.farben.horizont),r.uNebel.value.copy(t.farben.nebel),r.uScheibenFarbe.value.copy(t.farben.scheibe),r.uSonneRichtung.value.copy(n),r.uScheibe.value=t.zahlen.scheibe,r.uHell.value=t.zahlen.himmelHell}var Ru=`
varying vec2 vUv;
varying float vHoehe;
void main() {
  vUv = uv;
  vHoehe = position.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,zu=`
uniform sampler2D tBild;
uniform vec3 uNebel;
uniform float uNebelMisch;
uniform float uTexturen;
uniform float uWiederholung;
varying vec2 vUv;
void main() {
  vec4 b = texture2D(tBild, vec2(vUv.x * uWiederholung, vUv.y));
  if (b.a < 0.02) discard;
  // nach unten zunehmend Dunst, insgesamt Nebelfarbe der Stimmung
  float dunst = uNebelMisch + (1.0 - uNebelMisch) * (1.0 - smoothstep(0.0, 0.42, vUv.y)) * 0.9;
  vec3 c = mix(b.rgb * mix(vec3(1.0), uNebel * 1.6, 0.35), uNebel, clamp(dunst, 0.0, 1.0));
  gl_FragColor = vec4(c, b.a * uTexturen);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Bu=class{kuppel;streifen;streifenHinten;material;streifenMaterial;texturen=new Map;umgebungen=new Map;aktuellesBild=``;sonne=new K(0,.1,-1);constructor(){this.material=Iu(),this.kuppel=new dr(new Xi(900,48,24),this.material),this.kuppel.renderOrder=-10,this.kuppel.frustumCulled=!1;let e=230*Math.PI/180,t=3.4,n=e*700/t*(216/2048),r=new vi(700,700,n,72,1,!0,Math.PI-e/2,e);r.translate(0,n/2-9,0),this.streifenMaterial=new oa({uniforms:{tBild:{value:null},uNebel:{value:new Y},uNebelMisch:{value:.4},uTexturen:{value:1},uWiederholung:{value:t}},vertexShader:Ru,fragmentShader:zu,side:2,transparent:!0,depthWrite:!1,fog:!1}),this.streifen=new dr(r,this.streifenMaterial),this.streifen.renderOrder=-9,this.streifen.frustumCulled=!1;let i=Math.PI*2-e,a=new vi(700,700,n,41,1,!0,Math.PI+e/2,i);a.translate(0,n/2-9,0);let o=a.attributes.uv;for(let e=0;e<o.count;e++)o.setX(e,1-o.getX(e));this.streifenHinten=new dr(a,this.streifenMaterial),this.streifenHinten.renderOrder=-9,this.streifenHinten.frustumCulled=!1,this.streifenHinten.visible=!1}fehlteBild=!1;setzeTextur(e,t){this.texturen.set(e,t)}setzeHorizontBild(e){this.streifenMaterial.uniforms.tBild.value=e}setzeRueckblick(e){this.material.uniforms.uRueck.value=+!!e}setzeTexturen(e){this.material.uniforms.uTexturen.value=+!!e,this.streifenMaterial.uniforms.uTexturen.value=+!!e,this.streifen.visible=e,e||(this.streifenHinten.visible=!1)}setzeBilder(e,t,n){let r=this.material.uniforms;r.tA.value=this.texturen.get(e)??null,r.tB.value=this.texturen.get(t)??this.texturen.get(e)??null,r.uMisch.value=n,this.aktuellesBild=n<.5?e:t}get bild(){return this.aktuellesBild}aktualisiere(e,t){let n=e.zahlen,r=n.sonneAzimut*Math.PI/180,i=n.sonneHoehe*Math.PI/180;this.sonne.set(Math.sin(r)*Math.cos(i),Math.sin(i),-Math.cos(r)*Math.cos(i)).normalize(),Lu(this.material,e,this.sonne),this.kuppel.position.copy(t.position),this.streifen.position.set(t.position.x,0,t.position.z),this.streifenHinten.position.copy(this.streifen.position);let a=this.streifenMaterial.uniforms;a.uNebel.value.copy(e.farben.nebel),a.uNebelMisch.value=n.horizontNebel}umgebung(e,t,n,r,i){let a=t+(i?``:`-flach`),o=this.umgebungen.get(a);if(o)return o;let s=new Ht,c=Iu();c.uniforms.tA.value=this.texturen.get(n)??null,c.uniforms.tB.value=this.texturen.get(n)??null,c.uniforms.uTexturen.value=+!!i;let l=r.zahlen,u=l.sonneAzimut*Math.PI/180,d=l.sonneHoehe*Math.PI/180;Lu(c,r,new K(Math.sin(u)*Math.cos(d),Math.sin(d),-Math.cos(u)*Math.cos(d)).normalize()),c.uniforms.uScheibe.value=l.scheibe*.5;let f=new dr(new Xi(100,48,24),c);s.add(f);let p=new $n({color:r.farben.nebel.clone().multiplyScalar(.28)}),m=new dr(new _i(90,32),p);m.rotation.x=-Math.PI/2,m.position.y=-2,s.add(m);let h=new ps(e),g=h.fromScene(s,0,.1,300,{size:256});return h.dispose(),f.geometry.dispose(),c.dispose(),m.geometry.dispose(),p.dispose(),this.texturen.get(n)?this.umgebungen.set(a,g.texture):this.fehlteBild=!0,g.texture}vergissUmgebungen(){for(let e of this.umgebungen.values())e.dispose();this.umgebungen.clear()}};function Vu(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Hu(e,t){let n=(e^0x9e3779b9)>>>0;return n=Math.imul(n^t+0x7f4a7c15,0x85ebca6b)>>>0,n=Math.imul(n^n>>>13,0xc2b2ae35)>>>0,(n^n>>>16)>>>0}var Uu=class{r;constructor(e){this.r=Vu(e)}zahl(){return this.r()}zwischen(e,t){return e+(t-e)*this.r()}ganz(e,t){return Math.floor(this.zwischen(e,t+1))}chance(e){return this.r()<e}eins(e){return e[Math.floor(this.r()*e.length)%e.length]}vorzeichen(){return this.r()<.5?-1:1}},Wu=3e3,Gu=64,Ku=Math.ceil(3008/Gu),qu=new Float32Array(6016),Ju=new Tr(qu,Gu,Ku,S,f);Ju.magFilter=r,Ju.minFilter=r,Ju.generateMipmaps=!1,Ju.needsUpdate=!0;var Yu={tGelaende:{value:Ju},uGelaendeFaktor:{value:1},uGelaendeBasis:{value:0}},Xu=`an`,Zu={fuss:25,mitte:50,kuppe:90,gefaelle:120,hoechsteSteigung:0,hoeheMin:0,hoeheMax:0},Qu=1,$u=2.2,ed=.08,td=4;function nd(e,t,n=[]){let r=new Uu(Hu(e,3301)),i=t===`an`?[.1,.11]:[.11,.13],a=t===`an`?[.1,.11]:[.13,.16],o=[[0,0]],s=25,c=300*ed+Math.max(0,($u-ed*ed*150)/ed),l=[...n].sort((e,t)=>e.s0-t.s0).map(e=>({von:e.s0-td-c,z:e})),u=e=>{let t=l[0];return!t||s+e<=t.von?!1:(l.shift(),s=Math.max(s,t.von),f(-2.2,ed),s=t.z.s1+td,f($u,ed),s+=20,!0)},d={fuss:25,mitte:0,kuppe:0,gefaelle:0,hoechsteSteigung:0,hoeheMin:0,hoeheMax:0},f=(e,t)=>{let n=Math.sign(e)*t,r=Math.max(0,(Math.abs(e)-t*t*150)/t);o.push([s,0]),s+=150*t,o.push([s,n]);let i=s+r/2;return s+=r,o.push([s,n]),s+=150*t,o.push([s,0]),{mitte:i,ende:s}},p=(e,t)=>300*t+Math.max(0,(Math.abs(e)-t*t*150)/t),m=!0;for(;;){let e=m||r.chance(.65),t=e?m?7:r.zwischen(5.5,8.5):r.zwischen(5,7),n=m?i[1]:r.zwischen(i[0],i[1]),o=m?(a[0]+a[1])/2:r.zwischen(a[0],a[1]),c=e?m||r.chance(.5)?0:r.zwischen(4,14):r.zwischen(8,25),h=r.zwischen(30,70),g=p(t,n)+p(t,o)+c+h;if(u(g-h))m=!1;else{if(s+g>2970){for(;u(1/0););break}if(e){let e=f(t,n);m&&(d.fuss=e.ende-p(t,n),d.mitte=e.mitte,d.kuppe=e.ende),s+=c;let r=f(-t,o);m&&(d.gefaelle=r.mitte)}else f(-t,o),s+=c,f(t,n);s+=h,l[0]&&s>l[0].von&&(s=l[0].von),m=!1}}return o.push([Wu,0]),{punkte:o,m:d}}function rd(e,t,n){for(;n.i<e.length-2&&e[n.i+1][0]<=t;)n.i++;let[r,i]=e[n.i],[a,o]=e[n.i+1];if(a<=r)return o;let s=Math.min(1,Math.max(0,(t-r)/(a-r)));return i+(o-i)*s}var id=[],ad=null,od=0;function sd(e){id=e}function cd(e){if(Xu===`aus`||Yu.uGelaendeFaktor.value===0){id=e;let t=Qu;ld(od,Xu),Qu=t}else ad={seed:od,senken:e},Qu=0}function ld(e,t){Xu=t,od=e;let{punkte:n,m:r}=nd(e,t===`aus`?`an`:t,id),i=.02,a={i:0},o=0,s=0,c=new Float64Array(3001),l=new Float64Array(3001);for(let e=0;e<=Wu;e++){if(e>0)for(let t=1;t<=50.000000001;t++){let r=rd(n,e-1+t*i,a);o+=(r+s)/2*i,s=r}else s=rd(n,0,a);c[e]=o,l[e]=s}let u=c[Wu],d=0,f=0,p=0;for(let e=0;e<3008;e++){let t=e%Wu,n=c[t]-u*t/Wu;qu[e*2]=n,qu[e*2+1]=l[t],e<=3e3&&(d=Math.min(d,n),f=Math.max(f,n),p=Math.max(p,Math.abs(l[t])))}r.hoechsteSteigung=p,r.hoeheMin=d,r.hoeheMax=f,Zu=r,Ju.needsUpdate=!0,Qu=t===`aus`?0:1}function ud(){Yu.uGelaendeFaktor.value=Qu}function dd(e){let t=Yu.uGelaendeFaktor,n=Qu-t.value;n!==0&&(t.value=Math.abs(n)<e?Qu:t.value+Math.sign(n)*e),ad&&t.value===0&&(id=ad.senken,ad=null,ld(od,Xu))}function fd(){return Xu}function pd(){return Zu}function md(){return Xu===`stark`?.16:.11}function hd(e){Yu.uGelaendeBasis.value=(e%Wu+Wu)%Wu}function gd(e){return e*2}function _d(e,t){let n=Yu.uGelaendeFaktor.value;if(n===0){t.h=0,t.g=0;return}let r=(e%Wu+Wu)%Wu,i=Math.floor(r),a=r-i,o=gd(i),s=gd(i+1),c=qu[o],l=qu[o+1],u=qu[s],d=qu[s+1],f=a*a,p=f*a;t.h=((2*p-3*f+1)*c+(p-2*f+a)*l+(-2*p+3*f)*u+(p-f)*d)*n,t.g=((6*f-6*a)*c+(3*f-4*a+1)*l+(-6*f+6*a)*u+(3*f-2*a)*d)*n}var vd={h:0,g:0};function yd(e){return _d(e,vd),vd.h}function bd(e){return _d(e,vd),vd.g}function xd(e,t){return(yd(t)-yd(e))/Math.max(.01,t-e)}function Sd(e,t){let n=1/0,r=-1/0;for(let i=e;i<=t+.01;i+=3){let e=yd(i);e<n&&(n=e),e>r&&(r=e)}return{min:n,max:r}}function Cd(e,t){for(let n=e;n<=t;n+=1)if(_d(n,vd),Math.abs(vd.g)<.02)return vd.h;return yd(e)}var wd=`
uniform sampler2D tGelaende;
uniform float uGelaendeFaktor;
uniform float uGelaendeBasis;
vec2 gelaendeKnoten(int k) {
  return texelFetch(tGelaende, ivec2(k - (k / ${Gu}) * ${Gu}, k / ${Gu}), 0).rg;
}
// Höhe (x) und Steigung je Meter in Laufrichtung (y) an der Weltlage z (s = Basis - z)
vec2 gelaendeBei(float z) {
  if (uGelaendeFaktor <= 0.0) return vec2(0.0);
  float s = mod(uGelaendeBasis - z, ${Wu.toFixed(1)});
  float i = floor(s);
  float t = s - i;
  int k = int(i);
  vec2 a = gelaendeKnoten(k);
  vec2 b = gelaendeKnoten(k + 1);
  float t2 = t * t;
  float t3 = t2 * t;
  float h = (2.0 * t3 - 3.0 * t2 + 1.0) * a.x + (t3 - 2.0 * t2 + t) * a.y + (-2.0 * t3 + 3.0 * t2) * b.x + (t3 - t2) * b.y;
  float g = (6.0 * t2 - 6.0 * t) * a.x + (3.0 * t2 - 4.0 * t + 1.0) * a.y + (-6.0 * t2 + 6.0 * t) * b.x + (3.0 * t2 - 2.0 * t) * b.y;
  return vec2(h, g) * uGelaendeFaktor;
}
`,Td=`
vec4 gWelt = vec4(transformed, 1.0);
#ifdef USE_BATCHING
  gWelt = batchingMatrix * gWelt;
#endif
#ifdef USE_INSTANCING
  gWelt = instanceMatrix * gWelt;
  vec3 gMitte = (modelMatrix * instanceMatrix[3]).xyz;
#else
  vec3 gMitte = modelMatrix[3].xyz;
#endif
gWelt = modelMatrix * gWelt;
vec2 gHier = gelaendeBei(gWelt.z);
// starr (Gebäude, Bäume, Futter): oberhalb des Sockels auf der Höhe der Mitte
float gStarr = uSockel > 0.0 ? smoothstep(0.0, uSockel, gWelt.y) : 0.0;
vec2 gMitteH = gStarr > 0.0 ? gelaendeBei(gMitte.z) : gHier;
float gVersatz = mix(gHier.x, gMitteH.x, gStarr);
float gNeigung = gHier.y * (1.0 - gStarr);
gWelt.y += gVersatz;
vec4 mvPosition = viewMatrix * gWelt;
gl_Position = projectionMatrix * mvPosition;
`,Ed=`
{
  vec3 gObenV = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
  vec3 gHintenV = (viewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz;
  vNormal = normalize(vNormal + gNeigung * dot(vNormal, gObenV) * gHintenV);
}
`,Dd=`
#include <worldpos_vertex>
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
  worldPosition.y += gVersatz;
#endif
`,Od=`__gelaende`;function kd(e,t=0){let n=e.userData;if(n[Od])return n[Od].value=t,e;let r={value:t};n[Od]=r;let i=e.onBeforeCompile,a=Object.prototype.hasOwnProperty.call(e,`customProgramCacheKey`),o=e.customProgramCacheKey,s=i.toString();return e.onBeforeCompile=(t,n)=>{i.call(e,t,n),Object.assign(t.uniforms,Yu,{uSockel:r});let a=t.vertexShader.replace(`#include <common>`,`#include <common>
`+wd+`
uniform float uSockel;
`),o=a.includes(`#include <normal_vertex>`);a=a.replace(`#include <project_vertex>`,Td+(o?`
#ifndef FLAT_SHADED
`+Ed+`
#endif
`:``)),a=a.replace(`#include <worldpos_vertex>`,Dd),t.vertexShader=a},e.customProgramCacheKey=()=>(a?o.call(e):s)+`|gelaende-v1`,e.needsUpdate=!0,e}var Ad=new WeakMap;function jd(e){let t=Ad.get(e);if(!t){t=new da;let n=e;e.alphaTest>0&&(t.map=n.map??null,t.alphaMap=n.alphaMap??null,t.alphaTest=e.alphaTest,t.side=e.side);let r=e.userData[Od];kd(t,r?.value??0),Ad.set(e,t)}return t}function Md(e){e.traverse(e=>{let t=e;if(!t.isMesh||Array.isArray(t.material))return;let n=t.material;n.userData[Od]&&n.type!==`ShaderMaterial`&&(t.customDepthMaterial=jd(n))})}var Nd=3e3,Pd=[-1.6,0,1.6],Z={HOEHE:2,RAMPE:8,RUND:.5,CONT_H:1.95,CONT_B:1.445,CONT_L:4.365,BAND:.78,GELAENDER:1,GELAENDER_X:.72,MIN_CONT:11,MAX_CONT:13},Q={HALB:3.2,HOEHE:2.7,LAENGE:26,WAND:.35,DAMM:4.5,STIRN_DICKE:.45,STIRN_HALB:5.6,STIRN_HOCH:3.55,NEIGUNG:1/1.2,FLUEGEL_WINKEL:30,WEITE:160,TAPER:120},Fd=Q.STIRN_HOCH/Q.NEIGUNG,Id=Math.tan(Q.FLUEGEL_WINKEL*Math.PI/180);function Ld(e){return Q.STIRN_HALB+Math.max(0,e)*Id}function Rd(e,t){if(t<=0)return 0;let n=Q.DAMM,r=Q.NEIGUNG,i=.8,a=n/r,o;if(t<a-i)o=r*t;else if(t>a+i)o=n;else{let e=(t-(a-i))/(2*i);o=r*(a-i)+r*2*i*(e-e*e/2),o=Math.min(n,o)}let s=Math.abs(e);if(s>Q.TAPER){let e=Math.min(1,(s-Q.TAPER)/(Q.WEITE-Q.TAPER));o*=1-e*e*(3-2*e)}return o}function zd(e,t,n){let r=n.s0-Fd,i=n.s1+Fd,a=Math.min(t-r,i-t);if(a<=0)return-1;let o=Rd(e,a),s=Q.STIRN_DICKE/2,c=t<(n.s0+n.s1)/2?n.s0-s-t:t-(n.s1+s),l=Hd(Math.abs(e),c),u=Math.min(1,Math.max(0,(l+.15)/.3));return u<=0?-1:o*u}var Bd=Math.cos(Q.FLUEGEL_WINKEL*Math.PI/180),Vd=Math.sin(Q.FLUEGEL_WINKEL*Math.PI/180);function Hd(e,t){let n=Q.STIRN_HALB;if(t>0){let n=(e-Ld(t))*Bd;return n>=0?n:-Math.min(t,-n)}if(e<=n)return-t;let r=e-n;return r*Vd+t*Bd<=0?Math.hypot(r,t):Math.abs(r*Bd-t*Vd)}var Ud={TIEFE:2.2,STEIGUNG:.08,RAND:4};function Wd(){let e=Ud.STEIGUNG;return 300*e+Math.max(0,(Ud.TIEFE-e*e*150)/e)}var Gd=[],Kd=0,qd=0,Jd=!0;function Yd(e){return e.art===`steg`?e.s3:e.s1+Ud.RAND+Wd()}function Xd(e){return e.art===`steg`?e.s0:e.s0-Ud.RAND-Wd()}function Zd(e){let t=new Uu(Hu(e,5501)),n=[],r=`steg`,i=t.zwischen(110,150),a=i,o=0,s=0;for(;;){let e;if(r===`steg`){let n=t.ganz(Z.MIN_CONT,Z.MAX_CONT),r=o%2==0?2:0,a=i+Z.RAMPE,s=a+n*Z.CONT_L;e={art:`steg`,nr:o,bahn:r,x:Pd[r],seite:r===2?1:-1,s0:i,s1:a,s2:s,s3:s+Z.RAMPE,container:n}}else e={art:`unterfuehrung`,nr:s,s0:i,s1:i+Q.LAENGE};if(Yd(e)+150>Nd+a||Yd(e)>2960)break;n.push(e),r===`steg`?o++:s++;let c=e;r=r===`steg`?`unterfuehrung`:`steg`;let l=n.length===1?t.zwischen(300,380):c.s0+t.zwischen(420,540),u=r===`unterfuehrung`?Ud.RAND+Wd():0;l=Math.max(l,Yd(c)+150+u),i=l}for(;n.length&&n[n.length-1].art===`steg`;)n.pop();Gd=n,Kd=n.filter(e=>e.art===`steg`).length,qd=n.filter(e=>e.art===`unterfuehrung`).length,nf.clear()}function Qd(e){Jd=e}function $d(){return Jd}function ef(){return Gd}function tf(){return Gd.filter(e=>e.art===`unterfuehrung`).map(e=>({s0:e.s0,s1:e.s1}))}var nf=new Map;function rf(e){let t=nf.get(e);if(!t){let n=e*Nd;t=Gd.map(t=>t.art===`steg`?{...t,nr:t.nr+e*Kd,s0:t.s0+n,s1:t.s1+n,s2:t.s2+n,s3:t.s3+n}:{...t,nr:t.nr+e*qd,s0:t.s0+n,s1:t.s1+n}),nf.size>16&&nf.clear(),nf.set(e,t)}return t}function af(e,t,n=!1){if(!Jd&&!n||!Gd.length)return[];let r=[];for(let n=Math.floor((e-400)/Nd);n<=Math.floor((t+400)/Nd);n++)for(let i of rf(n))Yd(i)>=e&&Xd(i)<=t&&r.push(i);return r}function of(e,t=0){for(let n of af(e-t-1,e+t+1))if(n.art===`steg`&&e>=n.s0-t&&e<=n.s3+t)return n;return null}function sf(e,t=0){for(let n of af(e-t-1,e+t+1))if(n.art===`unterfuehrung`&&e>=n.s0-t&&e<=n.s1+t)return n;return null}function cf(e,t,n=0,r=3200){for(let i of af(t-n,t+r))if(i.art===e&&(i.art===`steg`?i.s3:i.s1)>=t-n)return i;return null}function lf(e){let t=Z.RAMPE,n=Z.RUND,r=Z.HOEHE,i=r/(t-n);return e<=0?0:e>=t?r:e<n?i*e*e/(2*n):e>t-n?r-i*(t-e)*(t-e)/(2*n):i*(e-n/2)}function uf(e){let t=Z.RAMPE,n=Z.RUND,r=Z.HOEHE/(t-n);return e<=0||e>=t?0:e<n?r*e/n:e>t-n?r*(t-e)/n:r}Z.HOEHE/(Z.RAMPE-Z.RUND);var df=.45;function ff(e,t){let n=of(t);if(!n)return 0;let r=pf(n,t),i=Math.abs(e-n.x)-Z.BAND;if(r<=df){let e=Math.min(1,Math.max(0,(.35-i)/.7));return r*e*e*(3-2*e)}return i<=0?r:0}function pf(e,t){return t<=e.s0||t>=e.s3?0:t<e.s1?lf(t-e.s0):t>e.s2?lf(e.s3-t):Z.HOEHE}function mf(e,t){return t<=e.s0||t>=e.s3?0:t<e.s1?uf(t-e.s0):t>e.s2?-uf(e.s3-t):0}function hf(e,t){let n=of(t);return!n||Math.abs(e-n.x)>Z.BAND?0:pf(n,t)}function gf(e,t){let n=of(t);return!n||Math.abs(e-n.x)>Z.BAND?0:mf(n,t)}function _f(e,t){return sf(t)?Math.abs(e)<Q.HALB?Q.HOEHE:0:1/0}function vf(e,t,n){let r=1/0;for(let i of af(t-3,t+3))if(i.art===`steg`){let a=Math.max(i.s0-t,t-i.s3,0),o=Math.max(Math.abs(e-i.x)-Z.BAND,0),s=pf(i,Math.min(i.s3,Math.max(i.s0,t)));r=a===0&&o===0?n<s?Math.min(r,-Math.min(s-n,Z.BAND-Math.abs(e-i.x),t-i.s0+.001,i.s3-t+.001)):Math.min(r,n-s):Math.min(r,Math.hypot(a,o,Math.max(0,n-s)));let c=i.x+i.seite*Z.GELAENDER_X,l=Math.max(Math.abs(e-c)-.03,0),u=Math.max(s-n,n-(s+Z.GELAENDER),0);r=a===0&&l===0&&u===0?Math.min(r,-Math.min(.03-Math.abs(e-c)+.001,n-s,s+Z.GELAENDER-n)):Math.min(r,Math.hypot(a,l,u))}else r=Math.min(r,bf(i,e,t,n));return r}function yf(e,t,n){let r=Math.abs(t),i=Math.max(0,zd(t,n,e)),a=Q.STIRN_DICKE;n>=e.s0-a&&n<=e.s1+a&&r<=Q.HALB+Q.WAND&&(i=Math.max(i,Q.HOEHE+Q.WAND));let o=n<(e.s0+e.s1)/2?e.s0-a/2-n:n-(e.s1+a/2);return Math.abs(o)<=a/2&&r<=Q.STIRN_HALB&&(i=Math.max(i,Q.STIRN_HOCH)),o>0&&o<=Fd+.3&&Math.abs((r-Ld(o))*Bd)<=a/2&&(i=Math.max(i,Math.min(Q.STIRN_HOCH,Rd(t,Fd-o+a/2)+.12))),i}function bf(e,t,n,r){let i=e.s0-Fd-1,a=e.s1+Fd+1;if(n<i||n>a)return Math.min(Math.abs(n-i),Math.abs(n-a));let o=Math.abs(t),s=Q.STIRN_DICKE;if(n>=e.s0-s&&n<=e.s1+s&&o<Q.HALB&&r<Q.HOEHE)return Math.min(Q.HALB-o,Q.HOEHE-r);let c=yf(e,t,n);return r>=c?r-c:-Math.max(.001,Math.min(c-r,n-i,a-n))}var xf={uTunnel:{value:[0,0,0,0]},uTunnelDunkel:{value:.3},uTunnelLampe:{value:[1,.85,.65]}},Sf=`
uniform vec4 uTunnel;
uniform float uTunnelDunkel;
uniform vec3 uTunnelLampe;
float tunnelInnen(vec3 w) {
  if (uTunnel.w < 0.5) return 0.0;
  // längs: Einfahrt bei z = uTunnel.x, Ausfahrt bei uTunnel.y (z nimmt in Laufrichtung ab); an den Portalen weich
  float laengs = smoothstep(uTunnel.x + 0.6, uTunnel.x - 2.5, w.z) * smoothstep(uTunnel.y - 0.6, uTunnel.y + 2.5, w.z);
  float quer = 1.0 - smoothstep(${(Q.HALB+.05).toFixed(2)}, ${(Q.HALB+.4).toFixed(2)}, abs(w.x));
  float hoch = 1.0 - smoothstep(uTunnel.z + ${(Q.HOEHE+.05).toFixed(2)}, uTunnel.z + ${(Q.HOEHE+.4).toFixed(2)}, w.y);
  return laengs * quer * hoch;
}
float tunnelLicht(vec3 w) {
  // Leuchten in der Mitte der Decke bei 3, 8, 13, 18, 23 m nach der Einfahrt
  float s = uTunnel.x - w.z - 3.0;
  float k = clamp(floor(s / 5.0 + 0.5), 0.0, 4.0);
  float d = s - 5.0 * k;
  float dy = uTunnel.z + ${(Q.HOEHE-.05).toFixed(2)} - w.y;
  float r2 = d * d * 0.55 + w.x * w.x * 0.4 + dy * dy * 0.35;
  return 1.6 / (1.0 + r2 * 1.4);
}
`;function Cf(e,t=`1.0`){return`
  {
    float tInnen = tunnelInnen(${e}) * ${t};
    if (tInnen > 0.0) {
      outgoingLight = outgoingLight * mix(1.0, uTunnelDunkel, tInnen) + diffuseColor.rgb * uTunnelLampe * tunnelLicht(${e}) * tInnen;
    }
  }
  #include <opaque_fragment>`}var wf=3e3,Tf=`
uniform sampler2D tAsphalt; uniform sampler2D tAsphaltN;
uniform sampler2D tSchotter; uniform sampler2D tSchotterN;
uniform sampler2D tGras; uniform sampler2D tGrasN;
uniform sampler2D tBeton; uniform sampler2D tBetonN;
uniform sampler2D tMaske; uniform sampler2D tStrich;
uniform sampler2D tAbschnitte;
uniform float uBasis;
uniform float uNaesse;
uniform float uPfuetzen;
uniform float uRegen;
uniform float uZeit;
uniform float uTexturen;
uniform vec3 uFlachAsphalt; uniform vec3 uFlachSchotter; uniform vec3 uFlachGras; uniform vec3 uFlachBeton;
uniform sampler2D tSpiegel;
uniform mat4 uSpiegelMatrix;
uniform float uSpiegelAn;
uniform vec3 uUnkraut;
uniform float uPruefSpiegel;
uniform float uSpiegelHoehe;
varying vec3 vBodenWelt;
varying float vBodenSteigung;
varying float vBodenKuppe;

float bodenPfuetze;
float bodenAsphalt;
vec3 bodenNormaleT;
float bodenRauheit;

// Gewicht der Bodenart "Hof" (Beton) links (x) und rechts (y) an Streckenstand s
vec2 hofGewicht(float s) {
  float i = floor(s / ${30 .toFixed(1)});
  float f = fract(s / ${30 .toFixed(1)});
  vec2 a = texture2D(tAbschnitte, vec2((mod(i, ${32 .toFixed(1)}) + 0.5) / ${32 .toFixed(1)}, 0.5)).rg;
  vec2 b = texture2D(tAbschnitte, vec2((mod(i + 1.0, ${32 .toFixed(1)}) + 0.5) / ${32 .toFixed(1)}, 0.5)).rg;
  vec2 c = texture2D(tAbschnitte, vec2((mod(i - 1.0, ${32 .toFixed(1)}) + 0.5) / ${32 .toFixed(1)}, 0.5)).rg;
  vec2 g = mix(a, b, smoothstep(0.82, 1.0, f));
  return mix(c, g, smoothstep(0.0, 0.18, f));
}

vec3 normaleAus(sampler2D t, vec2 uv) {
  return texture2D(t, uv).xyz * 2.0 - 1.0;
}

// Fahrbahnstrich an Querposition x0, gestrichelt (strich) oder durchgehend abgenutzt
float strichMaske(float x, float s, float x0, float breite, float gestrichelt, out vec3 farbe) {
  float u = (x - x0) / breite + 0.5;
  float v = s / 3.0;
  vec4 t = texture2D(tStrich, vec2(u, v));
  farbe = t.rgb;
  float phase = fract(s / 6.0);
  float w = fwidth(s / 6.0) * 1.5 + 0.002;
  float strich = smoothstep(0.0, w + 0.02, phase) * (1.0 - smoothstep(0.5 - w - 0.02, 0.5, phase));
  return t.a * mix(1.0, strich, gestrichelt);
}
`,Ef=`
varying vec3 vBodenWelt;
varying float vBodenSteigung;
varying float vBodenKuppe;
`,Df=`
#include <project_vertex>
vBodenWelt = gWelt.xyz;
vBodenSteigung = gNeigung;
// Krümmung: Steigung 6 m voraus minus 6 m zurück (negativ auf Kuppen, dort bleibt kein Wasser stehen)
vBodenKuppe = gelaendeBei(gWelt.z - 6.0).y - gelaendeBei(gWelt.z + 6.0).y;
`,Of=`
{
  vec3 w = vBodenWelt;
  float x = w.x;
  float s = uBasis - w.z;           // Streckenstand, wächst nach vorn
  vec2 p = vec2(x, -s);              // Bodenkoordinaten in Metern
  float ax = abs(x);
  float n1 = texture2D(tMaske, p / 25.0).r;
  float n2 = texture2D(tMaske, p / 6.0 + vec2(0.37, 0.11)).r;
  float n3 = texture2D(tMaske, p / 60.0 + vec2(0.61, 0.23)).r;
  float kante = (n1 - 0.5) * 1.3 + (n2 - 0.5) * 0.55;

  float asph = 1.0 - smoothstep(3.2, 3.5, ax + kante * 0.6);
  // schmaler Schotterstreifen (0,6 bis 1 m) zwischen Asphalt und Gras bzw. Hof
  float schot = 1.0 - smoothstep(3.95, 4.35, ax + kante * 0.7 + (n3 - 0.5) * 0.5);
  vec2 hof = hofGewicht(s + (n2 - 0.5) * 4.0);
  float hofW = (x < 0.0 ? hof.x : hof.y) * smoothstep(3.9, 4.9, ax + kante * 1.0);
  hofW *= smoothstep(0.25, 0.45, n1 * 0.7 + n3 * 0.5);
  hofW = clamp(hofW * 1.6, 0.0, 1.0);
  // auf Gras gelegentlich Schotterflecken
  float schotFleck = smoothstep(0.62, 0.7, n3 * 0.6 + n2 * 0.5) * (1.0 - hofW);
  schot = max(schot, schotFleck * 0.85);

  vec2 uvA = p / 4.0;
  vec2 uvS = p / 3.0;
  vec2 uvG = p / 5.0;
  vec2 uvB = p / 4.0;

  vec3 farbe; vec3 nT; float rau;
  // Gras als Grund
  vec3 cG = mix(uFlachGras, texture2D(tGras, uvG).rgb, uTexturen) * mix(vec3(1.0), uUnkraut, 0.35);
  farbe = cG; nT = normaleAus(tGrasN, uvG); rau = 0.92;
  if (hofW > 0.001) {
    vec3 cB = mix(uFlachBeton, texture2D(tBeton, uvB).rgb, uTexturen);
    farbe = mix(farbe, cB, hofW);
    nT = mix(nT, normaleAus(tBetonN, uvB), hofW);
    rau = mix(rau, 0.86, hofW);
  }
  if (schot > 0.001) {
    vec3 cS = mix(uFlachSchotter, texture2D(tSchotter, uvS).rgb, uTexturen);
    farbe = mix(farbe, cS, schot);
    nT = mix(nT, normaleAus(tSchotterN, uvS), schot);
    rau = mix(rau, 0.9, schot);
  }
  if (asph > 0.001) {
    vec3 cA = mix(uFlachAsphalt, texture2D(tAsphalt, uvA).rgb, uTexturen);
    // großflächige Helligkeitsunterschiede gegen sichtbare Wiederholung
    cA *= mix(0.82, 1.12, n3) * mix(0.94, 1.04, n1);
    // neutral: Farbstich der Textur zurücknehmen, ganz leicht grauviolett
    float lum = dot(cA, vec3(0.299, 0.587, 0.114));
    cA = mix(vec3(lum) * vec3(0.97, 0.96, 1.03), cA, 0.35);
    farbe = mix(farbe, cA, asph);
    // Detailnormale im Nahbereich: dieselbe Karte vierfach feiner, blendet bis 14 m aus
    float nahD = 1.0 - smoothstep(4.0, 14.0, length(vViewPosition));
    vec3 nA = normaleAus(tAsphaltN, uvA);
    if (nahD > 0.01) nA = normalize(vec3(nA.xy + normaleAus(tAsphaltN, p / 0.95 + vec2(0.41, 0.17)).xy * 0.55 * nahD, nA.z));
    nT = mix(nT, nA, asph);
    // großflächig wechselnde Rauheit (geflickte, abgefahrene, stumpfe Stellen) gegen sichtbares Kacheln
    rau = mix(rau, 0.82 * mix(0.86, 1.1, n3) * mix(0.95, 1.04, n1), asph);
    // Fahrbahnstriche: gestrichelt zwischen den Bahnen, abgenutzt am Rand
    vec3 sf;
    float st = 0.0;
    vec3 strichFarbe = vec3(0.0);
    float m;
    // schmal (12 cm) und stark abgenutzt: feines Rauschen frisst die Farbe, längere Stücke fehlen
    float abrieb = smoothstep(0.32, 0.62, texture2D(tMaske, p / 1.3 + vec2(0.13, 0.71)).r * 0.6 + n2 * 0.55);
    m = strichMaske(x, s, -0.8, 0.12, 1.0, sf); st += m; strichFarbe += sf * m;
    m = strichMaske(x, s, 0.8, 0.12, 1.0, sf); st += m; strichFarbe += sf * m;
    m = strichMaske(x, s + 1.7, -2.65, 0.13, 0.0, sf) * smoothstep(0.3, 0.6, n2); st += m; strichFarbe += sf * m;
    m = strichMaske(x, s + 3.1, 2.65, 0.13, 0.0, sf) * smoothstep(0.3, 0.6, n1); st += m; strichFarbe += sf * m;
    st = clamp(st, 0.0, 1.0) * asph * uTexturen * abrieb * 0.8;
    if (st > 0.001) {
      farbe = mix(farbe, strichFarbe / max(st, 0.001) * 0.85 * asph, st);
      rau = mix(rau, 0.7, st);
    }
  }
  bodenAsphalt = asph;
  // Schmutz und Feuchte an der Asphaltkante: dunkler, erdiger, glatter (Wasser läuft dorthin)
  float kanteA = smoothstep(2.6, 3.25, ax + kante * 0.35) * (1.0 - smoothstep(3.35, 3.9, ax + kante * 0.35));
  float schmutz = kanteA * mix(0.55, 1.0, n2);
  farbe = mix(farbe, farbe * vec3(0.78, 0.72, 0.64), schmutz * 0.55 * uTexturen);
  rau = mix(rau, rau * 0.8, schmutz * uNaesse);
  // großflächige Tönung auch auf Gras und Schotter (nicht nur Asphalt)
  farbe *= mix(vec3(1.0), mix(vec3(0.9, 0.93, 0.86), vec3(1.06, 1.02, 0.96), n3), (1.0 - asph) * uTexturen);

  // Pfützen: vor allem auf dem Asphalt, mehr am Rand und in Senken
  float m1 = texture2D(tMaske, p / 10.0).r;
  float m2 = texture2D(tMaske, p / 4.0 + vec2(0.5, 0.2)).r;
  // Senken: vor allem an den Rändern der Fahrbahn und in den Fahrspurmitten weniger
  float senke = smoothstep(1.7, 3.0, ax) * 0.2 - (1.0 - smoothstep(0.0, 0.5, abs(abs(x) - 1.6))) * 0.05;
  float mm = m1 * 0.8 + m2 * 0.22 + senke;
  float schwelle = mix(0.98, 0.6, uPfuetzen);
  // weicher, unregelmäßiger Rand
  // Wasser bleibt nur auf ebenen Stücken stehen (|Steigung| < 0,02); am Hang nur nasser Glanz
  float ebenG = (1.0 - smoothstep(0.008, 0.02, abs(vBodenSteigung))) * smoothstep(-0.03, -0.012, vBodenKuppe);
  float pf = smoothstep(schwelle, schwelle + 0.08, mm) * (asph + schot * 0.6 * (1.0 - asph)) * uTexturen * ebenG;
  if (uPruefSpiegel > 0.5) pf = asph * ebenG;
  // dunkler, feuchter Saum um die Pfütze
  float rand = smoothstep(schwelle - 0.12, schwelle, mm) * (1.0 - pf) * (asph + schot * 0.5) * ebenG;
  // am Hang: ablaufendes Wasser, etwas glatter und dunkler in Längsstreifen
  float hang = (1.0 - ebenG) * smoothstep(0.55, 0.85, texture2D(tMaske, vec2(x / 2.5, -s / 18.0)).r) * asph;
  bodenPfuetze = pf;

  // Nässe: dunkler und glatter, an Pfützenrändern noch mehr
  float nass = clamp(uNaesse * (0.75 + 0.25 * n2) + rand * 0.35 * uNaesse, 0.0, 1.0);
  farbe *= mix(1.0, mix(0.52, 0.7, 1.0 - asph), nass);
  farbe *= 1.0 - rand * 0.35 * uNaesse;
  rau = mix(rau, rau * mix(0.62, 0.8, 1.0 - asph), nass);
  rau = mix(rau, rau * 0.55, hang * uNaesse);
  farbe *= 1.0 - hang * 0.18 * uNaesse;
  // Wasser in der Pfütze: tiefdunkel, spiegelglatt
  farbe = mix(farbe, farbe * 0.3, pf);
  rau = mix(rau, 0.035, pf);
  vec3 eben = vec3(0.0, 0.0, 1.0);
  // Regenkräuseln in den Pfützen (Version 0.7: nicht im Durchlass, dort regnet es nicht)
  float kraeuseln = (0.12 + uRegen) * (1.0 - tunnelInnen(vBodenWelt));
  if (pf > 0.01) {
    vec2 q1 = p * 1.7 + vec2(uZeit * 0.31, uZeit * 0.47);
    vec2 q2 = p * 2.3 - vec2(uZeit * 0.43, uZeit * 0.29);
    float e = 0.02;
    float h0 = texture2D(tMaske, q1).r + texture2D(tMaske, q2).r;
    float hx = texture2D(tMaske, q1 + vec2(e, 0.0)).r + texture2D(tMaske, q2 + vec2(e, 0.0)).r;
    float hy = texture2D(tMaske, q1 + vec2(0.0, e)).r + texture2D(tMaske, q2 + vec2(0.0, e)).r;
    eben = normalize(vec3((h0 - hx) * 0.35 * kraeuseln, (h0 - hy) * 0.35 * kraeuseln, 1.0));
  }
  nT = mix(nT, eben, pf);
  // Normalenstärke etwas zurück, auf nassem Grund flacher
  nT.xy *= mix(1.0, 0.65, nass) * uTexturen;
  bodenNormaleT = normalize(nT);
  bodenRauheit = clamp(rau, 0.03, 1.0);
  diffuseColor.rgb *= farbe;
}
`,kf=`
{
  // Tangente +X, Bitangente längs der Straße bergauf (-Z mit Steigung), Normale senkrecht dazu
  vec3 bT = vec3(1.0, 0.0, 0.0);
  vec3 bB = normalize(vec3(0.0, vBodenSteigung, -1.0));
  vec3 bN = normalize(vec3(0.0, 1.0, vBodenSteigung));
  vec3 nWelt = normalize(bT * bodenNormaleT.x + bB * bodenNormaleT.y + bN * bodenNormaleT.z);
  normal = normalize((viewMatrix * vec4(nWelt, 0.0)).xyz);
}
`,Af=`
float roughnessFactor = bodenRauheit;
`,jf=`
#include <aomap_fragment>
// Spiegelbild nur, wo die Pfütze auf der Höhe der Spiegelebene liegt (ebenes Stück bei der Kamera)
float spiegelPasst = 1.0 - smoothstep(0.04, 0.15, abs(vBodenWelt.y - uSpiegelHoehe));
if (uSpiegelAn > 0.5 && bodenPfuetze > 0.01 && spiegelPasst > 0.01) {
  vec4 sp = uSpiegelMatrix * vec4(vBodenWelt, 1.0);
  vec2 suv = sp.xy / sp.w + bodenNormaleT.xy * 0.03;
  vec3 spiegelBild = texture2D(tSpiegel, suv).rgb;
  float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
  // nah (steiler Blick) wenig, weiter vorn (flacher Blick) fast ganz gespiegelt, wie bei Wasser
  // hell und klar: Pfützen spiegeln den Himmel kräftig (wie im Leitbild), am flachen Blick fast ganz
  float f = mix(0.55, 1.0, fresnel);
  reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular * mix(1.0, 5.0, bodenPfuetze), spiegelBild * f, bodenPfuetze * spiegelPasst);
} else if (bodenPfuetze > 0.01) {
  // ohne Spiegelbild: Umgebung (Himmel) in den Pfützen verstärken
  reflectedLight.indirectSpecular *= mix(1.0, 5.0, bodenPfuetze);
}
`;function Mf(e=!1){let t=[];if(e){for(let e=700;e>460;e-=5)t.push(e);for(let e=460;e>340;e-=2)t.push(e);for(let e=340;e>220;--e)t.push(e)}else for(let e=300;e>220;e-=5)t.push(e);for(let e=220;e>60;--e)t.push(e);for(let e=60;e>-60;e-=2)t.push(e);for(let e=-60;e>=-300;e-=5)t.push(e);let n=[-300,-80,-25,-9,0,9,25,80,300],r=[],i=[],a=[];for(let e of t)for(let t of n)r.push(t,0,e),i.push(0,1,0);let o=n.length;for(let e=0;e<t.length-1;e++)for(let t=0;t<o-1;t++){let n=e*o+t,r=n+1,i=n+o,s=i+1;a.push(n,r,i,r,s,i)}let s=new Ln;return s.setAttribute(`position`,new Tn(r,3)),s.setAttribute(`normal`,new Tn(i,3)),s.setIndex(a),s}var Nf=class{netz;material;geoVorn;geoRueck;abschnittDaten;abschnittTextur;uniforms={};constructor(n,i){this.abschnittDaten=new Uint8Array(128),this.abschnittTextur=new Tr(this.abschnittDaten,32,1,_),this.abschnittTextur.magFilter=r,this.abschnittTextur.minFilter=r,this.abschnittTextur.needsUpdate=!0;for(let t of[`asphalt`,`asphaltN`,`schotter`,`schotterN`,`gras`,`grasN`,`beton`,`betonN`,`maske`])n[t].wrapS=e,n[t].wrapT=e;n.strich.wrapS=t,n.strich.wrapT=e,this.uniforms={tAsphalt:{value:n.asphalt},tAsphaltN:{value:n.asphaltN},tSchotter:{value:n.schotter},tSchotterN:{value:n.schotterN},tGras:{value:n.gras},tGrasN:{value:n.grasN},tBeton:{value:n.beton},tBetonN:{value:n.betonN},tMaske:{value:n.maske},tStrich:{value:n.strich},tAbschnitte:{value:this.abschnittTextur},uBasis:{value:0},uNaesse:{value:.7},uPfuetzen:{value:.8},uRegen:{value:0},uZeit:{value:0},uTexturen:{value:1},uFlachAsphalt:{value:i.asphalt},uFlachSchotter:{value:i.schotter},uFlachGras:{value:i.gras},uFlachBeton:{value:i.beton},tSpiegel:{value:null},uSpiegelMatrix:{value:new J},uSpiegelAn:{value:0},uSpiegelHoehe:{value:0},uUnkraut:{value:new Y(1,1,1)},uPruefSpiegel:{value:+(new URLSearchParams(location.search).get(`pruef`)===`spiegel`)}},this.material=new ca({color:0xffffff,roughness:1,metalness:0,envMapIntensity:.6}),this.material.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms,xf),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+Ef).replace(`#include <project_vertex>`,Df),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+Sf+Tf).replace(`#include <map_fragment>`,Of).replace(`#include <normal_fragment_maps>`,kf).replace(`#include <roughnessmap_fragment>`,Af).replace(`#include <aomap_fragment>`,jf).replace(`#include <opaque_fragment>`,Cf(`vBodenWelt`))},this.material.customProgramCacheKey=()=>`boden-v3`,kd(this.material),this.geoVorn=Mf(),this.geoRueck=Mf(!0),this.netz=new dr(this.geoVorn,this.material),this.netz.receiveShadow=!0,this.netz.frustumCulled=!1,this.netz.renderOrder=-5}setzeAbschnitt(e,t,n){let r=(e%32+32)%32;this.abschnittDaten[r*4]=Math.round(t*255),this.abschnittDaten[r*4+1]=Math.round(n*255),this.abschnittDaten[r*4+3]=255,this.abschnittTextur.needsUpdate=!0}setzeRueckblick(e){let t=e?this.geoRueck:this.geoVorn;this.netz.geometry!==t&&(this.netz.geometry=t)}setzeBasis(e){this.uniforms.uBasis.value=e}setzeSpiegel(e,t,n=0){this.uniforms.uSpiegelHoehe.value=n,this.uniforms.tSpiegel.value=e,this.uniforms.uSpiegelAn.value=+!!e,t&&this.uniforms.uSpiegelMatrix.value.copy(t)}setzeBilder(t){let n={asphalt:`tAsphalt`,asphaltN:`tAsphaltN`,schotter:`tSchotter`,schotterN:`tSchotterN`,gras:`tGras`,grasN:`tGrasN`,beton:`tBeton`,betonN:`tBetonN`};for(let r of Object.keys(t)){let i=t[r];i&&(i.wrapS=e,i.wrapT=e,i.needsUpdate=!0,this.uniforms[n[r]].value=i)}}setzeTexturen(e){this.uniforms.uTexturen.value=+!!e}aktualisiere(e,t,n,r,i,a){this.uniforms.uZeit.value=e,this.uniforms.uNaesse.value=n,this.uniforms.uPfuetzen.value=r,this.uniforms.uRegen.value=i,this.uniforms.uUnkraut.value.copy(a),this.netz.position.set(0,0,Math.round(t)-200)}},Pf=class e{static spiegelKamera=null;netz;n=0;kapazitaet;ueberlauf=!1;hatFarbe=!1;schattenAnzahl=1/0;spiegelAnzahl=1/0;hauptAnzahl=1/0;weite=1/0;spiegeln=!0;ruht=!1;gemerkt=0;constructor(t,n,r,i,a=!0){this.kapazitaet=r,this.netz=new Lr(t,n,r),this.netz.count=0,this.netz.castShadow=i,this.netz.receiveShadow=a,this.netz.frustumCulled=!1,this.netz.onBeforeShadow=()=>{this.gemerkt=this.netz.count,this.netz.count=this.ruht?0:Math.min(this.gemerkt,this.schattenAnzahl)},this.netz.onAfterShadow=()=>{this.netz.count=this.gemerkt},this.netz.onBeforeRender=(t,n,r)=>{this.gemerkt=this.netz.count,this.netz.count=this.ruht?0:Math.min(this.gemerkt,r===e.spiegelKamera?this.spiegeln?this.spiegelAnzahl:0:this.hauptAnzahl)},this.netz.onAfterRender=()=>{this.netz.count=this.gemerkt}}beginne(){this.n=0,this.schattenAnzahl=1/0,this.spiegelAnzahl=1/0,this.hauptAnzahl=1/0}fuege(e,t){return this.n>=this.kapazitaet?(this.ueberlauf||console.info(`Grafikdemo: Instanzliste ${this.netz.name||`?`} voll (${this.kapazitaet})`),this.ueberlauf=!0,-1):(this.netz.setMatrixAt(this.n,e),t&&(this.netz.setColorAt(this.n,t),this.hatFarbe=!0),this.n++)}abstand(e,t,n){e>t&&this.schattenAnzahl===1/0&&(this.schattenAnzahl=this.n),e>n&&this.spiegelAnzahl===1/0&&(this.spiegelAnzahl=this.n),e>this.weite&&this.hauptAnzahl===1/0&&(this.hauptAnzahl=this.n)}beende(){this.netz.count=this.n,this.gemerkt=this.n,this.netz.instanceMatrix.needsUpdate=!0,this.hatFarbe&&this.netz.instanceColor&&(this.netz.instanceColor.needsUpdate=!0)}get anzahl(){return this.n}},Ff={faesser:[1.15621,.95,1.14224],container:[1.92713,2.6,5.82047],lieferwagen:[1.92903,2,4.12345],muellcontainer:[1.67397,1.45,1.08049],baum:[6.9818,7.5,4.64599],paletten:[.93476,.8,.74249],halle:[7.73722,6.5,15.39691],schuppen:[2.21553,3,3.17931],betonsperre:[2.6003,.8,.65367],reifen:[.90798,.9,.63794],napf:[.3415,.14,.34113],kisten:[1.75243,1.5,1.23147],kabeltrommel:[1.29619,1.3,.72723],wohnblock:[17.50249,32,13.13419]},If={hund_idol:{name:`hund_idol`,hoehe:.66,drehung:0,schatten:!0,hoechstzahl:1,verwendung:`Tier: Hund mit Skelett (run, walk, jump, idle)`},katze_idol:{name:`katze_idol`,hoehe:.36,drehung:0,schatten:!0,hoechstzahl:1,verwendung:`Tier: Katze mit Skelett (run, walk, jump, idle)`},hund_idol2:{name:`hund_idol2`,hoehe:.66,drehung:0,schatten:!0,hoechstzahl:1,verwendung:`Tier: Hund, neue Version (feineres Netz, Rauheitskarte, 32 Knochen)`},katze_idol2:{name:`katze_idol2`,hoehe:.36,drehung:0,schatten:!0,hoechstzahl:1,verwendung:`Tier: Katze, neue Version (feineres Netz, Rauheitskarte, 29 Knochen, Laufschleife 0,54 s)`},lieferwagen_rodin:{name:`lieferwagen_rodin`,hoehe:2,drehung:90,schatten:!0,hoechstzahl:1,verwendung:`Nur Vergleich (?galerie=vergleich): Lieferwagen aus Hyper3D Rodin 2.5`},lieferwagen_tripo:{name:`lieferwagen_tripo`,hoehe:2,drehung:0,schatten:!0,hoechstzahl:1,verwendung:`Nur Vergleich (?galerie=vergleich): Lieferwagen aus Tripo 3.1`},faesser:{name:`faesser`,hoehe:.95,drehung:0,schatten:!0,hoechstzahl:110,verwendung:`Fassgruppe: Lagerhof, Rand, Hindernis`},container:{name:`container`,hoehe:2.6,drehung:90,schatten:!0,hoechstzahl:90,verwendung:`Seecontainer: Lagerhof und Steg (Version 0.7, darum 90 statt 50)`},lieferwagen:{name:`lieferwagen`,hoehe:2,drehung:90,schatten:!0,hoechstzahl:30,verwendung:`Alter Lieferwagen: Zaunstrecke`,tripo:{drehung:270}},muellcontainer:{name:`muellcontainer`,hoehe:1.45,drehung:0,schatten:!0,hoechstzahl:60,verwendung:`Müllcontainer: Zaunstrecke`,tripo:{drehung:90}},baum:{name:`baum`,hoehe:7.5,drehung:0,schatten:!0,hoechstzahl:90,verwendung:`Kahler Baum: Brache, hinter dem Zaun, Ferne`,tripo:{drehung:90}},paletten:{name:`paletten`,hoehe:.8,drehung:0,schatten:!0,hoechstzahl:160,verwendung:`Palettenstapel: Lagerhof, Hindernis`,tripo:{aus:!0}},halle:{name:`halle`,hoehe:6.5,drehung:90,schatten:!0,hoechstzahl:20,verwendung:`Wellblechhalle: Lagerhof, hinten`},schuppen:{name:`schuppen`,hoehe:3,drehung:90,schatten:!0,hoechstzahl:24,verwendung:`Schuppen: Lagerhof, Brache`,tripo:{drehung:0}},betonsperre:{name:`betonsperre`,hoehe:.8,drehung:0,schatten:!0,hoechstzahl:80,verwendung:`Betonsperre: Brache, Hindernis auf der Bahn`,tripo:{drehung:270}},reifen:{name:`reifen`,hoehe:.9,drehung:0,schatten:!0,hoechstzahl:120,verwendung:`Altreifen: Rand, Hindernis`,tripo:{drehung:90}},napf:{name:`napf`,hoehe:.14,drehung:0,schatten:!1,hoechstzahl:20,verwendung:`Napf als Futterstelle am Rand`},kisten:{name:`kisten`,hoehe:1.5,drehung:0,schatten:!0,hoechstzahl:90,verwendung:`Kistenstapel: Lagerhof`,tripo:{drehung:90}},kabeltrommel:{name:`kabeltrommel`,hoehe:1.3,drehung:0,schatten:!0,hoechstzahl:80,verwendung:`Kabeltrommel: Lagerhof`},wohnblock:{name:`wohnblock`,hoehe:32,drehung:0,schatten:!1,hoechstzahl:40,verwendung:`Plattenbau: weit hinten im Dunst`,tripo:{drehung:270,aus:!0},nurFern:!0}},Lf=[`hund_idol`,`katze_idol`,`hund_idol2`,`katze_idol2`],Rf=Object.keys(If).filter(e=>!Lf.includes(e)&&e!==`lieferwagen_rodin`&&e!==`lieferwagen_tripo`);function zf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ln;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Bf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Bf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Bf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Sn(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Vf(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var Hf={uZeit:{value:0},uWind:{value:.2},uBoe:{value:0},uNebelDichte:{value:.01},uNebelFarbe:{value:new Y}};function Uf(e,t,n,r){let i=new hi(e,t,n),a=i.attributes.uv,o=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t;a.setXY(n,a.getX(n)*o[e][0]/r+e*.37,a.getY(n)*o[e][1]/r)}return i}var Wf=1.9;function Gf(t,n,r){let i=Uf(.17,2.2,.17,1.2);i.translate(0,1.1,0);let a=i.attributes.position;for(let e=0;e<a.count;e++)a.getY(e)>2.15&&a.setXYZ(e,a.getX(e)*.8,a.getY(e),a.getZ(e)*.8);i.computeVertexNormals();let o=new ca({map:t,normalMap:n,color:0xcfc6b8,roughness:.9,metalness:0});o.normalScale.set(1.2,1.2);let s=new Yi(3,Wf,1,1);s.translate(0,1.0699999999999998,0);let c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setXY(e,c.getX(e)*3/.42,c.getY(e)*Wf/.42);let l=s.attributes.normal;for(let e=0;e<l.count;e++)l.setXYZ(e,0,.6,.8);r.wrapS=e,r.wrapT=e;let u=new ca({map:r,color:0xb8b0a4,roughness:.55,metalness:.55,alphaTest:.35,side:2}),d=new vi(.025,.025,3,6,1);d.rotateZ(Math.PI/2),d.translate(0,2,0);let f=new ca({color:7169372,roughness:.5,metalness:.7});return{pfosten:{geo:i,mat:o},maschen:{geo:s,mat:u},rohr:{geo:d,mat:f}}}var Kf=6.4,qf=1.45;function Jf(e,t){let n=[],r=new vi(.065,.095,Kf,10,1);r.translate(0,Kf/2,0),n.push(r);let i=new vi(.13,.15,.5,10,1);i.translate(0,.25,0),n.push(i);let a=new vi(.085,.085,.12,10,1);a.translate(0,Kf*.62,0),n.push(a);let o=new Gi(new K(0,6.15,0),new K(0,6.95,0),new K(-1.45,6.65,0));n.push(new Zi(o,16,.045,7,!1));let s=new Ji([new W(.02,.16),new W(.1,.13),new W(.24,.02),new W(.3,-.06),new W(.29,-.08)],14);s.translate(-1.45,6.48,0),n.push(s);let c=n.map(e=>e.index?e:e.toNonIndexed());for(let e of c){e.deleteAttribute(`uv`);let t=new Float32Array(e.attributes.position.count*2),n=e.attributes.position;for(let e=0;e<n.count;e++)t[e*2]=(n.getX(e)+n.getZ(e))*1.3,t[e*2+1]=n.getY(e)*.9;e.setAttribute(`uv`,new Tn(t,2))}return{geo:zf(c,!1),mat:new ca({map:e,normalMap:t,color:6968646,roughness:.55,metalness:.65,side:2}),lampe:new K(-1.45,6.380000000000001,0)}}function Yf(){return{geo:new Xi(.12,10,6,0,Math.PI*2,Math.PI*.45,Math.PI*.55),mat:new ca({color:0,emissive:0xffffff,emissiveIntensity:1,roughness:.3})}}var Xf=`
uniform float uNebelDichte;
float nebelDurchlass(float d) { float f = uNebelDichte * d; return exp(-f * f); }
`;function Zf(){return new oa({uniforms:{uStaerke:{value:1},uNebelDichte:Hf.uNebelDichte,...Yu},vertexShader:`
      ${wd}
      varying vec2 vUv;
      varying vec3 vFarbe;
      varying float vTiefe;
      void main() {
        vUv = uv * 2.0 - 1.0;
        vec4 mitte = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        mitte.y += gelaendeBei(mitte.z).x;
        float groesse = length(instanceMatrix[0].xyz);
        vec3 rechts = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 oben = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 p = mitte.xyz + (rechts * position.x + oben * position.y) * groesse;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        vTiefe = -mv.z;
        #ifdef USE_INSTANCING_COLOR
          vFarbe = instanceColor;
        #else
          vFarbe = vec3(1.0);
        #endif
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uStaerke;
      ${Xf}
      varying vec2 vUv;
      varying vec3 vFarbe;
      varying float vTiefe;
      void main() {
        float r = length(vUv);
        float a = exp(-r * r * 5.0) * 0.8 + exp(-r * r * 40.0) * 1.2;
        a *= 1.0 - smoothstep(0.85, 1.0, r);
        // ganz nah an der Kamera (und im Spiegelbild direkt vor ihr) ausblenden: sonst blendet der Schein
        float nah = smoothstep(3.0, 12.0, vTiefe);
        gl_FragColor = vec4(vFarbe * a * uStaerke * nah * nebelDurchlass(vTiefe), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,blending:2,depthWrite:!1,fog:!1})}function Qf(){return new oa({uniforms:{uStaerke:{value:1},uFarbe:{value:new Y(1,.7,.4)},uNebelDichte:Hf.uNebelDichte,...Yu},vertexShader:`
      ${wd}
      varying vec2 vUv;
      varying float vTiefe;
      void main() {
        vUv = uv * 2.0 - 1.0;
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        w.y += gelaendeBei(w.z).x;
        vec4 mv = viewMatrix * w;
        vTiefe = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uStaerke;
      uniform vec3 uFarbe;
      ${Xf}
      varying vec2 vUv;
      varying float vTiefe;
      void main() {
        float r = length(vUv);
        // klar begrenzt: flacher Kern, rascher Abfall zum Rand
        float a = (1.0 - smoothstep(0.35, 0.95, r)) * (0.7 + 0.3 * exp(-r * r * 6.0));
        gl_FragColor = vec4(uFarbe * a * uStaerke * nebelDurchlass(vTiefe), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,blending:2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,fog:!1})}function $f(){let e=new Yi(1,1,1,8);return e.rotateX(-Math.PI/2),e.translate(0,.02,0),e}function ep(){return new Yi(2,2)}function tp(t){let n=[],r=new gi(.045,.15,3,8);r.rotateZ(Math.PI/2),n.push(r);for(let e of[-1,1])for(let t of[-1,1]){let r=new Xi(.055,8,5);r.translate(e*.1,t*.04,0),n.push(r)}let i=zf(n.map(e=>e.index?e:e.toNonIndexed()),!1);i.scale(1,1,.8);let a=t.clone();a.wrapS=e,a.wrapT=e,a.repeat.set(.35,.35),a.needsUpdate=!0;let o=new ca({color:0xc98a3e,roughness:.62,metalness:0,normalMap:a,emissive:0xff9a40,emissiveIntensity:.35});return o.normalScale.set(1.6,1.6),{geo:i,mat:o}}function np(){let e=new Yi(1,1);e.translate(0,.5,0);let t=e.clone();t.rotateY(Math.PI/2);let n=e.clone();n.rotateY(Math.PI/4),n.scale(.8,.85,.8);let r=zf([e,t,n],!1),i=r.attributes.normal;for(let e=0;e<i.count;e++)i.setXYZ(e,0,1,0);return r}function rp(e){let t=new ca({map:e,alphaTest:.45,side:2,roughness:.85,metalness:0,color:0xffffff});return t.onBeforeCompile=e=>{e.uniforms.uZeit=Hf.uZeit,e.uniforms.uWind=Hf.uWind,e.uniforms.uBoe=Hf.uBoe,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uZeit;
uniform float uWind;
uniform float uBoe;`).replace(`#include <project_vertex>`,`
        vec4 mvPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
          float hoeheU = length(instanceMatrix[1].xyz);
          vec2 ort = instanceMatrix[3].xz;
        #else
          float hoeheU = 1.0;
          vec2 ort = vec2(0.0);
        #endif
        float bieg = position.y * position.y * hoeheU;
        float phase = ort.x * 0.37 + ort.y * 0.23;
        float wellen = sin(uZeit * 2.1 + phase) * 0.6 + sin(uZeit * 4.7 + phase * 1.9) * 0.25;
        float druck = uWind * 0.18 + uBoe * 0.45;
        mvPosition.x += (druck + wellen * (0.05 + uBoe * 0.16 + uWind * 0.05)) * bieg;
        mvPosition.z += wellen * 0.03 * bieg;
        // Gelände (gelaende.ts): Weltlage anheben
        vec4 gWelt = modelMatrix * mvPosition;
        float gVersatz = gelaendeBei(gWelt.z).x;
        gWelt.y += gVersatz;
        mvPosition = viewMatrix * gWelt;
        gl_Position = projectionMatrix * mvPosition;
        `)},t.customProgramCacheKey=()=>`unkraut-v2`,t}function ip(){let e=new Yi(1,1,1,6);e.rotateX(-Math.PI/2);let t=new dr(e,new oa({uniforms:{uStaerke:{value:.6},...Yu},vertexShader:`
      ${wd}
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        vec4 w = modelMatrix * vec4(position, 1.0);
        w.y += gelaendeBei(w.z).x;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform float uStaerke;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        float a = (1.0 - smoothstep(0.0, 1.0, r)) ;
        a = a * a * uStaerke;
        gl_FragColor = vec4(0.0, 0.0, 0.0, a);
      }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-16}));return t.renderOrder=2,t}function ap(e,t){e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`
      #include <uv_vertex>
      #if defined( USE_MAP ) && defined( USE_INSTANCING )
        {
          vec2 ort = instanceMatrix[3].xz;
          float k = floor(fract(sin(dot(ort, vec2(12.9898, 78.233))) * 43758.5453) * 4.0);
          vMapUv = vMapUv * 0.5 + vec2(mod(k, 2.0), floor(k / 2.0)) * 0.5;
        }
      #endif`)},e.customProgramCacheKey=()=>t}function op(e){let t=new Yi(1,1,1,2);t.rotateX(-Math.PI/2),t.translate(0,.006,0);let n=t.attributes.normal;for(let e=0;e<n.count;e++)n.setXYZ(e,0,1,0);let r=new ca({map:e,transparent:!0,depthWrite:!1,roughness:.75,metalness:0,color:0xffffff,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6});return ap(r,`aufkleber-v1`),{geo:t,mat:r}}function sp(e){let t=new Yi(1,1);t.rotateX(-Math.PI/2),t.translate(0,.012,0);let n=new ca({map:e,alphaTest:.5,side:2,roughness:.8,metalness:0});return ap(n,`laub-v1`),{geo:t,mat:n}}function cp(){let e=new qi(.5,0);return e.scale(1,.55,.8),e.translate(0,.1,0),{geo:e,mat:new ca({color:0xffffff,roughness:.95,metalness:0,flatShading:!0,envMapIntensity:.5})}}var lp={bohlen:1.6,beton:4,riffel:.45,gras:5,kies:3},up=class{pos=[];nor=[];uv=[];farbe=[];idx=[];viereck(e,t,n=1){let[r,i,a]=e,o=i[0]-r[0],s=i[1]-r[1],c=i[2]-r[2],l=a[0]-r[0],u=a[1]-r[1],d=a[2]-r[2],f=s*d-c*u,p=c*l-o*d,m=o*u-s*l,h=Math.hypot(f,p,m)||1;f/=h,p/=h,m/=h;let g=this.pos.length/3;for(let r=0;r<4;r++)this.pos.push(e[r][0],e[r][1],e[r][2]),this.nor.push(f,p,m),this.uv.push(t[r][0],t[r][1]),this.farbe.push(n,n,n);this.idx.push(g,g+1,g+2,g,g+2,g+3)}prisma(e,t,n,r,i=1,a=!0){this.viereck([0,1,2,3].map(t=>[e[t][0],n[t],e[t][1]]),[0,1,2,3].map(t=>[e[t][0]/r,-e[t][1]/r]),i);let o=0;for(let a=0;a<4;a++){let s=e[a],c=e[(a+1)%4],l=Math.hypot(c[0]-s[0],c[1]-s[1]),u=n[a],d=n[(a+1)%4];this.viereck([[s[0],t,s[1]],[c[0],t,c[1]],[c[0],d,c[1]],[s[0],u,s[1]]],[[o/r,t/r],[(o+l)/r,t/r],[(o+l)/r,d/r],[o/r,u/r]],i),o+=l}a||this.viereck([3,2,1,0].map(n=>[e[n][0],t,e[n][1]]),[3,2,1,0].map(t=>[e[t][0]/r,e[t][1]/r]),i)}kasten(e,t,n,r,i,a,o,s=1){this.prisma([[e,a],[t,a],[t,i],[e,i]],n,[r,r,r,r],o,s,!1)}geometrie(e=!1){let t=new Ln;return t.setAttribute(`position`,new Tn(this.pos,3)),t.setAttribute(`normal`,new Tn(this.nor,3)),t.setAttribute(`uv`,new Tn(this.uv,2)),e&&t.setAttribute(`color`,new Tn(this.farbe,3)),t.setIndex(this.idx),t.computeBoundingBox(),t.computeBoundingSphere(),t}};function dp(){let e=new up,t=Z.CONT_L/2;return e.kasten(-Z.BAND,Z.BAND,Z.CONT_H,Z.HOEHE,-t,t,lp.bohlen),e.geometrie()}function fp(){let e=new up;return e.kasten(-.5,.5,-.5,.5,-.5,.5,1),e.geometrie()}function pp(e){return pf({art:`steg`,nr:0,bahn:2,x:0,seite:1,s0:0,s1:Z.RAMPE,s2:Z.RAMPE+1,s3:Z.RAMPE*2+1,container:0},e)}function mp(){let e=[];for(let t=0;t<Z.RAMPE-1e-6;t+=.2)e.push(t);return e.push(Z.RAMPE),e}function hp(){let e=new up,t=Z.BAND,n=lp.riffel,r=mp();for(let i=0;i<r.length-1;i++){let a=r[i],o=r[i+1],s=pp(a),c=pp(o);e.viereck([[-t,s,-a],[t,s,-a],[t,c,-o],[-t,c,-o]],[[-t/n,a/n],[t/n,a/n],[t/n,o/n],[-t/n,o/n]],1),yp(e,t+_p,a,o,Math.max(-.05,s-.1),s,c,n,vp,Math.max(-.05,c-.1)),s>.2&&yp(e,t+_p,a,o,-.05,.06,.06,n,vp)}for(let r=1;r<Z.RAMPE-.2;r+=1){let i=r-.05,a=r+.05,o=pp(i)-.1,s=pp(a)-.1;Math.min(o,s)>.12&&yp(e,t+_p,i,a,.06,o,s,n,vp)}return e.geometrie(!0)}function gp(){let e=new up,t=Z.BAND,n=lp.beton,r=mp();for(let i=0;i<r.length-1;i++){let a=r[i],o=r[i+1];yp(e,t,a,o,-.05,pp(a)-.01,pp(o)-.01,n,1)}let i=Z.HOEHE,a=Z.RAMPE;return e.viereck([[t,-.05,-a],[-t,-.05,-a],[-t,i,-a],[t,i,-a]],[[0,0],[2*t/n,0],[2*t/n,i/n],[0,i/n]],1),e.geometrie()}var _p=.03,vp=.8;function yp(e,t,n,r,i,a,o,s,c,l=i){e.viereck([[t,i,-n],[t,l,-r],[t,o,-r],[t,a,-n]],[[n/s,i/s],[r/s,l/s],[r/s,o/s],[n/s,a/s]],c),e.viereck([[-t,l,-r],[-t,i,-n],[-t,a,-n],[-t,o,-r]],[[r/s,l/s],[n/s,i/s],[n/s,a/s],[r/s,o/s]],c)}function bp(e){let t=[],n=e.x+e.seite*Z.GELAENDER_X,r=[];for(let t=1.2;t<Z.RAMPE-.3;t+=1.35)r.push(e.s0+t);let i=Math.round((e.s2-e.s1)/(Z.CONT_L/3));for(let t=0;t<=i;t++)r.push(e.s1+(e.s2-e.s1)*t/i);for(let t=Z.RAMPE-.3-1.35*Math.floor((Z.RAMPE-1.5)/1.35);t<=Z.RAMPE-.3+1e-6;t+=1.35)r.push(e.s3-t);r.sort((e,t)=>e-t);let a=t=>pf(e,t);for(let e of r)t.push({x:n,y:a(e)+.52,s:e,sx:.05,sy:1.04,sz:.05,neigung:0});for(let e=0;e<r.length-1;e++){let i=r[e],o=r[e+1],s=a(i),c=a(o),l=Math.hypot(o-i,c-s),u=Math.atan2(c-s,o-i);for(let e of[Z.GELAENDER,.5])t.push({x:n,y:(s+c)/2+e,s:(i+o)/2,sx:.045,sy:e===Z.GELAENDER?.05:.035,sz:l+.04,neigung:u})}return t}function xp(){let e=new up,t=lp.beton,n=Q.HALB,r=Q.WAND,i=Q.STIRN_DICKE,a=Q.LAENGE,o=Q.HOEHE,s=Q.STIRN_HOCH,c=Q.STIRN_HALB;e.kasten(-n-r,-n,-.3,o,-a,0,t),e.kasten(n,n+r,-.3,o,-a,0,t),e.kasten(-n-r,n+r,o,o+r,-a,0,t);for(let[r,l]of[[0,i],[-a-i,-a]])e.kasten(-c,-n,-.3,s,r,l,t),e.kasten(n,c,-.3,s,r,l,t),e.kasten(-n,n,o,s,r,l,t);let l=Q.FLUEGEL_WINKEL*Math.PI/180,u=(Fd+.25)/Math.cos(l),d={art:`unterfuehrung`,nr:0,s0:0,s1:a};for(let n of[0,1]){let r=n===0?1:-1,o=n===0?i/2:-a-i/2;for(let f of[-1,1]){let p=f*Math.sin(l),m=r*Math.cos(l),h=-m,g=p,_=[f*(c-.2),o],v=[f*c+p*u,o+m*u],y=[[_[0]-h*i/2,_[1]-g*i/2],[v[0]-h*i/2,v[1]-g*i/2],[v[0]+h*i/2,v[1]+g*i/2],[_[0]+h*i/2,_[1]+g*i/2]],b=y.map(([,e])=>{let t=-e,r=n===0?-i/2-t:t-(a+i/2),o=r<=0?s:Math.max(0,zd(f*(Ld(r)+.3),t,d));return Math.min(s,Math.max(.15,o+.12))});(y[1][0]-y[0][0])*(y[2][1]-y[0][1])-(y[2][0]-y[0][0])*(y[1][1]-y[0][1])<0?e.prisma(y,-.3,b,t):e.prisma([y[3],y[2],y[1],y[0]],-.3,[b[3],b[2],b[1],b[0]],t)}}return e.geometrie()}var Sp=[3,8,13,18,23];function Cp(){let e=new up,t=Q.HOEHE+.001;for(let n of Sp)e.kasten(-.12,.12,t-.045,t,-n-.6,-n+.6,1);return e.geometrie()}function wp(){let e=Q.LAENGE,t={art:`unterfuehrung`,nr:0,s0:0,s1:e},n=[],r=(e,t,r)=>{for(let i=e;i<t-1e-6;i+=r)n.push(i)};r(0,10.6,.2),r(10.6,20,.5),r(20,60,2),r(60,Q.WEITE,5),n.push(Q.WEITE);let i=[...n.slice(1).map(e=>-e).reverse(),...n],a=[],o=-Fd-.4,s=e+Fd+.4;for(let e=o;e<1.2;e+=.2)a.push(e);for(let t=1.2;t<e-1.2;t+=.8)a.push(t);for(let t=e-1.2;t<=s+1e-6;t+=.2)a.push(t);let c=i.length,l=[],u=[],d=Q.STIRN_DICKE;for(let n of a)for(let r of i){let i=zd(r,n,t),a=n<e/2?-d/2-n:n-(e+d/2);i>=0&&Math.abs(a)<=d/2+1e-6&&Math.abs(r)<=Q.STIRN_HALB&&(i=Math.max(i,Q.STIRN_HOCH-.02)),u.push(i),l.push(r,Math.max(0,i),-n)}let f=Q.DAMM-.03,p=[],m=[];for(let e=0;e<a.length-1;e++)for(let t=0;t<c-1;t++){let n=e*c+t,r=n+1,i=n+c,a=i+1;for(let e of[[n,r,i],[r,a,i]]){let t=e.map(e=>u[e]);t.every(e=>e<=.002)||t.some(e=>e<0)||(t.every(e=>e>=f)?m.push(e[0],e[1],e[2]):p.push(e[0],e[1],e[2]))}}let h=(e,t)=>{let n=new Map,r=[],i=[],a=[];for(let o of e){let e=n.get(o);e===void 0&&(e=r.length/3,n.set(o,e),r.push(l[3*o],l[3*o+1],l[3*o+2]),i.push(l[3*o]/t,l[3*o+2]/t)),a.push(e)}let o=new Ln;return o.setAttribute(`position`,new Tn(r,3)),o.setAttribute(`uv`,new Tn(i,2)),o.setIndex(a),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o};return{gras:h(p,lp.gras),kies:h(m,lp.kies)}}var Tp=1.6,Ep=[-1.6,0,Tp],Dp=1,Op=2,kp=95,Ap=120,jp=35,Mp=0,Np=3,Pp=.55,Fp=5.2,Ip=new Set([`belag`,`gelaender`,`rampe`,`rampeWange`,`durchlass`,`leuchte`,`damm`,`kies`]),Lp=new J,Rp=new G,zp=new ht,Bp=new K,Vp=new K,Hp=new K,Up=class{seed;modelle=new Map;listen=new Map;fernStufen=new Map;alleListen=[];bausteine=[];artenCache=[[],[]];artWuerfel;basis=0;dichte=1;kleinteileAn=!0;geaendert=!0;sAktuell=0;nahErsatz=new Map;detail=new Map;schritt=-1;gefressen=new Set;rueck=!1;sKamera=0;xKamera=0;kameraVersatz=0;beiAbschnitt=null;constructor(e){this.seed=e,this.artWuerfel=[new Uu(Hu(e,101)),new Uu(Hu(e,202))]}setzeNahErsatz(e,t){let n=this.nahErsatz.get(e);n&&!t&&(n.liste.beginne(),n.liste.beende()),t?(this.alleListen.includes(t.liste)||this.alleListen.push(t.liste),this.nahErsatz.set(e,t)):this.nahErsatz.delete(e),this.geaendert=!0}setzeDetail(e,t){let n=this.detail.get(e);if(n&&!t)for(let e of[n.liste,n.spiegel])e.beginne(),e.beende();if(t){for(let e of[t.liste,t.spiegel])this.alleListen.includes(e)||this.alleListen.push(e);this.detail.set(e,t)}else this.detail.delete(e);this.geaendert=!0;for(let t of this.bausteine)for(let n of t.hindernisse)n.art===e&&this.hindernisQuader(n,t.s0)}setzeDetailWeite(e){Mp=e,this.geaendert=!0}plan(e){let t=Ff[e.name];return e.datei===e.name||!t?e.groesse:Hp.set(t[0],t[1],t[2])}setzeModell(e,t){this.modelle.set(e.name,e),this.listen.set(e.name,t),this.alleListen.push(t),t.netz.name=e.name;let n=If[e.name];if(n.hoehe<2&&(t.weite=250),e.fern){t.netz.castShadow=!1;let r=new Pf(e.fern.geometrie,e.fern.material??e.material,n.hoechstzahl,!1);r.netz.name=e.name+` (fern)`,n.hoehe<2&&(r.weite=250);let i=null;n.schatten&&(i=new Pf(e.fern.geometrie,e.fern.material??e.material,n.hoechstzahl,!0,!1),i.netz.name=e.name+` (Schatten)`,i.netz.layers.set(2),this.alleListen.push(i)),this.alleListen.push(r);let a=e.basis.clone().invert().multiply(e.fern.basis),o=.5*Math.hypot(e.groesse.x,e.groesse.z);this.fernStufen.set(e.name,{fern:r,schatten:i,korrektur:a,halb:o})}this.geaendert=!0}setzeBauteil(e,t){this.listen.set(e,t),this.alleListen.push(t),t.netz.name=e,e===`unkraut`&&(t.weite=150),(e===`aufkleber`||e===`laub`||e===`steinchen`)&&(t.weite=70),(e===`pfosten`||e===`maschen`||e===`rohr`)&&(t.weite=240)}setzeNahWeite(e){jp=e,this.geaendert=!0}setzeKleinteile(e){e!==this.kleinteileAn&&(this.kleinteileAn=e,this.geaendert=!0)}setzeDichte(e){this.dichte=e,this.geaendert=!0}setzeBlick(e,t,n){e!==this.rueck&&(this.geaendert=!0),this.rueck=e,this.sKamera=t,this.xKamera=n}get rueckblick(){return this.rueck}merkeGefressen(e){e.weg=!0,this.gefressen.add(e.id)}get aktuelleBasis(){return this.basis}setzeBasis(e){this.basis=e,this.geaendert=!0}neuAufbauen(){this.bausteine=[],this.geaendert=!0}art(e,t){let n=this.artenCache[t],r=this.artWuerfel[t];for(;n.length<=e;){let e=n.length;if(e<3){n.push(t===0?`lagerhof`:`zaun`);continue}let i=n[e-1],a=1;for(;a<e&&n[e-1-a]===i;)a++;if(!(a>=3||a>=1&&r.chance(a===1?.3:.6))){n.push(i);continue}let o=[`lagerhof`,`zaun`,`brache`].filter(e=>e!==i);n.push(r.eins(o))}return n[e]}aktualisiere(e){this.sAktuell=e;let t=Math.floor(e/30),n=Math.max(0,this.rueck?Math.floor((e-300)/30):t-Dp),r=t+12,i=this.bausteine.filter(e=>e.k>=n&&e.k<=r);i.length!==this.bausteine.length&&(this.geaendert=!0);let a=this.bausteine.length===0;for(let e=n;e<=r;e++)!i.some(t=>t.k===e)&&e>=t-Dp&&(i.push(this.baue(e)),this.geaendert=!0);let o=0;for(let e=t-Dp-1;e>=n&&(a||o<Op);e--)i.some(t=>t.k===e)||(i.push(this.baue(e)),this.geaendert=!0,o++);i.sort((e,t)=>e.k-t.k),this.bausteine=i;let s=Math.floor(e/Np);return s!==this.schritt&&(this.schritt=s,this.fernStufen.size&&(this.geaendert=!0)),this.rueck&&Math.abs(this.sKamera-e-this.kameraVersatz)>1&&(this.geaendert=!0),this.geaendert?(this.schreibe(),this.geaendert=!1,!0):!1}schreibe(){for(let e of this.alleListen)e.beginne();let e=this.rueck;this.kameraVersatz=this.sKamera-this.sAktuell;let t=e=>Math.max(0,Math.abs(e.s0+15-this.sKamera)-15),n=e?[...this.bausteine].sort((e,n)=>t(e)-t(n)):this.bausteine;for(let r of n){let n=e?t(r):r.s0-this.sAktuell;for(let e of this.alleListen)e.abstand(n,kp,Ap);let i=n<kp,a=this.basis-r.s0;Lp.makeTranslation(0,0,a);for(let t of r.eintraege){let a=this.listen.get(t.ziel);if(!a||t.dichteWert!==void 0&&t.dichteWert>this.dichte||t.klein&&!this.kleinteileAn)continue;let o=new J().multiplyMatrices(Lp,t.m),s=this.fernStufen.get(t.ziel);if(!s){a.fuege(o,t.f);continue}let c=o.clone().multiply(s.korrektur),l=n-t.m.elements[14],u;if(e){let e=r.s0-t.m.elements[14]-this.sKamera,n=e>0?Math.max(0,e-Np-1):Math.max(0,-e-1);u=Math.hypot(n,t.m.elements[12]-this.xKamera)-s.halb}else u=Math.hypot(Math.max(0,l-Np),t.m.elements[12])-s.halb;if(u<jp){let e=u<Mp?this.nahErsatz.get(t.ziel):void 0,n=u<Mp&&!e?this.detail.get(t.ziel):void 0;n&&n.spiegel.fuege(o,t.f);let r=e??n;r?r.liste.fuege(o.clone().multiply(r.korrektur),t.f):a.fuege(o,t.f)}else s.fern.fuege(c,t.f);i&&s.schatten&&s.schatten.fuege(c,t.f)}this.beiAbschnitt?.(r.k,r.arten[0],r.arten[1])}for(let e of this.alleListen)e.beende();for(let e of this.detail.values())e.liste.spiegelAnzahl=0,e.spiegel.hauptAnzahl=0}hindernisse(e,t){let n=[];for(let r of this.bausteine)for(let i of r.hindernisse)i.s>=e&&i.s<=t&&n.push(i);return n}futterIm(e,t){let n=[];for(let r of this.bausteine)for(let i of r.futter)!i.weg&&i.s>=e&&i.s<=t&&n.push(i);return n}*allesFutter(){for(let e of this.bausteine)for(let t of e.futter)t.weg||(yield t)}baue(e){let t=new Uu(Hu(this.seed,e*7919+13)),n=e*30,r={k:e,s0:n,arten:[this.art(e,0),this.art(e,1)],eintraege:[],hindernisse:[],futter:[]},i=[[],[]];for(let a of[0,1]){let o=a===0?-1:1,s=r.arten[a],c=this.art(e+1,a),l=e>0?this.art(e-1,a):s,u={b:r,w:t,vz:o,belegt:i[a],s0:n};s===`lagerhof`?this.lagerhof(u):s===`zaun`?this.zaunstrecke(u,c!==`zaun`,l!==`zaun`):this.brache(u),this.kleinteile(u,s),this.ferne(u),this.randUnkraut(u,s)}return e>=2?(this.bahnen(r,t),e>=3&&r.hindernisse.length===0&&this.hoheHindernisse(r,new Uu(Hu(this.seed,e*7919+9001)))):this.futterReihe(r,t,1,n+14,8),this.nahKleinteile({b:r,w:new Uu(Hu(this.seed,e*7919+4711)),vz:1,belegt:[],s0:n}),this.ebenenBauen(r),r}eintragS(e,t){let n=this.listen.get(t.ziel)?.netz.geometry;if(n&&(n.boundingBox||n.computeBoundingBox(),n.boundingBox)){let r=new rn().copy(n.boundingBox).applyMatrix4(t.m);return{s0:e.s0-r.max.z,s1:e.s0-r.min.z,x0:r.min.x,x1:r.max.x}}let r=t.m.elements[14],i=t.m.elements[12];return{s0:e.s0-r-1,s1:e.s0-r+1,x0:i-1,x1:i+1}}entferneHindernis(e,t){e.hindernisse=e.hindernisse.filter(e=>e!==t),e.eintraege=e.eintraege.filter(e=>e.m!==t.m),e.futter=e.futter.filter(e=>!(Math.abs(e.x-Ep[t.bahn])<.4&&Math.abs(e.s-t.s)<4.6&&e.y>.6))}ebenenBauen(e){let t=e.s0,n=e.s0+30,r=af(t-80,n+80);if(!r.length)return;let i=new Set(e.hindernisse.map(e=>e.m));for(let a of r)if(a.art===`unterfuehrung`){let t=a.s0-Fd-2,n=a.s1+Fd+2;e.eintraege=e.eintraege.filter(r=>{if(i.has(r.m))return!0;let a=this.eintragS(e,r);return a.s1<t||a.s0>n||(r.ziel===`unkraut`||r.ziel===`aufkleber`||r.ziel===`laub`||r.ziel===`steinchen`)&&Math.max(Math.abs(a.x0),Math.abs(a.x1))<Q.HALB-.2});for(let t of[...e.hindernisse])t.hoch&&t.s1>a.s0-35&&t.s0<a.s1+2&&this.entferneHindernis(e,t)}else{let r=a;for(let t of[...e.hindernisse])(t.bahn===r.bahn&&t.s1>r.s0-12&&t.s0<r.s3+8||t.bahn===1&&t.s1>r.s2-20&&t.s0<r.s3+8)&&this.entferneHindernis(e,t);let i=e.hindernisse.filter(e=>e.bahn!==r.bahn&&e.s1>r.s0-4&&e.s0<r.s3+4);for(let t of i){if(!e.hindernisse.includes(t))continue;let n=e.hindernisse.find(e=>e!==t&&e.bahn!==r.bahn&&e.bahn!==t.bahn&&Math.abs(e.s-t.s)<10);n&&this.entferneHindernis(e,t.bahn===1?n:t)}e.futter=e.futter.filter(e=>!(Math.abs(e.x-r.x)<.4&&e.s>r.s0-12&&e.s<r.s3+8));let o=0;for(let i=r.s0-5.1;i<=r.s1+15;i+=1.7,o++){if(i<t||i>=n)continue;let a=e.k*100+60+o;e.futter.push({id:a,x:r.x,s:i,y:.42+pf(r,i),phase:o*.9,weg:this.gefressen.has(a)})}this.stegTeile(e,r)}for(let t of r)t.art===`unterfuehrung`&&this.durchlassTeile(e,t)}stegTeile(e,t){let n=e.s0,r=e.s0+30,i=(t,n,r)=>Bp.set(t,n,-(r-e.s0)),a=this.modelle.get(`container`);for(let o=0;o<t.container;o++){let s=t.s1+(o+.5)*Z.CONT_L;if(!(s<n||s>=r)){if(a){let n=a.groesse,r=n.z>=n.x,o=r?0:Math.PI/2,c=r?n.x:n.z,l=r?n.z:n.x,u=new J().makeTranslation(i(t.x,0,s)).multiply(new J().makeScale(Z.CONT_B/c,Z.CONT_H/n.y,(Z.CONT_L-.03)/l)).multiply(new J().makeRotationY(o)).multiply(a.basis);e.eintraege.push({ziel:`container`,m:u})}e.eintraege.push({ziel:`belag`,m:new J().makeTranslation(i(t.x,0,s))})}}for(let a of[`rampe`,`rampeWange`])t.s0>=n&&t.s0<r&&e.eintraege.push({ziel:a,m:new J().makeTranslation(i(t.x,0,t.s0))}),t.s3>=n&&t.s3<r&&e.eintraege.push({ziel:a,m:new J().makeTranslation(i(t.x,0,t.s3)).multiply(new J().makeRotationY(Math.PI))});for(let a of bp(t))a.s<n||a.s>=r||(zp.set(a.neigung,0,0),Rp.setFromEuler(zp),e.eintraege.push({ziel:`gelaender`,m:new J().compose(i(a.x,a.y,a.s).clone(),Rp,Vp.set(a.sx,a.sy,a.sz))}))}durchlassTeile(e,t){if(t.s0<e.s0||t.s0>=e.s0+30)return;let n=new J().makeTranslation(0,0,-(t.s0-e.s0));for(let t of[`durchlass`,`leuchte`,`damm`,`kies`])e.eintraege.push({ziel:t,m:n.clone()})}setze(e,t,n,r,i={}){let a=this.modelle.get(t);if(!a)return!1;let o=(i.skala??1)*e.w.zwischen(.96,1.04),s=(i.dreh??0)+e.w.zwischen(-4,4),c=this.plan(a).x*o/2+(i.rand??.15),l=this.plan(a).z*o/2+(i.rand??.15),u=Math.abs(s%180-90)<45?[l,c]:[c,l],d={d0:n-u[0],d1:n+u[0],z0:r-u[1],z1:r+u[1]};if(!i.frei){if(d.d0<2.75)return!1;for(let t of e.belegt)if(d.d0<t.d1&&d.d1>t.d0&&d.z0<t.z1&&d.z1>t.z0)return!1;e.belegt.push(d)}zp.set(i.neigung??0,s*Math.PI/180,0),Rp.setFromEuler(zp),Vp.setScalar(o),Bp.set(e.vz*n,i.y??0,-r);let f=new J().compose(Bp,Rp,Vp).multiply(a.basis);return e.b.eintraege.push({ziel:t,m:f}),!0}streue(e,t,n,r,i,a={}){for(let o=0;o<n;o++)for(let n=0;n<7;n++){let n=e.w.zwischen(r,i),o=e.w.zwischen(1,29);if(this.setze(e,t,n,o,{dreh:a.dreh?a.dreh():e.w.zwischen(0,360),skala:a.skala})){this.unkrautBei(e,n,o,3);break}}}bauteil(e,t,n,r,i,a,o,s,c,l=0){zp.set(l,a,0),Rp.setFromEuler(zp),Bp.set(n,r,-i),e.b.eintraege.push({ziel:t,m:new J().compose(Bp,Rp,o.clone()),f:s,dichteWert:c})}unkraut(e,t,n,r){let i=e.w,a=r*i.zwischen(.7,1.25),o=new Y().setHSL(i.zwischen(.14,.24),i.zwischen(.25,.55),i.zwischen(.55,.85));this.bauteil(e,`unkraut`,e.vz*t,0,n,i.zwischen(0,Math.PI),new K(a*i.zwischen(.9,1.3),a,a*i.zwischen(.9,1.3)),o,i.zahl())}unkrautBei(e,t,n,r){for(let i=0;i<r;i++)this.unkraut(e,Math.max(2.9,t+e.w.zwischen(-1.4,1.4)),n+e.w.zwischen(-1.6,1.6),e.w.zwischen(.35,.8))}randUnkraut(e,t){let n=t===`brache`?34:t===`zaun`?26:20;for(let t=0;t<n;t++){let t=e.w.zwischen(0,30),n=3.05+e.w.zahl()**1.5*2.4;this.unkraut(e,n,t,n<3.6?e.w.zwischen(.25,.55):e.w.zwischen(.4,.95))}for(let t=0;t<3;t++)this.unkraut(e,e.w.zwischen(2.6,3.1),e.w.zwischen(0,30),e.w.zwischen(.15,.3))}laterne(e,t,n){let r=e.vz>0?0:Math.PI,i=e.vz*t;this.bauteil(e,`laterne`,i,0,n,r,new K(1,1,1));let a=i-e.vz*qf;this.bauteil(e,`birne`,a,Kf-.02,n,0,new K(1,1,1)),this.bauteil(e,`schein`,a,Kf-.1,n,0,new K(1.5,1.5,1.5)),this.bauteil(e,`pfuetze`,a+e.vz*.3,0,n,0,new K(4.6,1,4.6)),e.belegt.push({d0:t-.3,d1:t+.3,z0:n-.4,z1:n+.4})}palettenStapel(e,t,n,r){let i=e.w,a=i.eins([0,90])+i.zwischen(-8,8);if(!this.setze(e,`paletten`,t,n,{dreh:a,rand:.08}))return!1;let o=i.ganz(0,r-1);for(let r=1;r<=o;r++)this.setze(e,`paletten`,t+i.zwischen(-.08,.08),n+i.zwischen(-.08,.08),{dreh:a+i.zwischen(-6,6),y:r*.79,frei:!0});return this.unkrautBei(e,t,n,2),!0}mittleres(e,t,n,r,i){let a=e.w;for(let o=0;o<n;o++){let n=a.eins(t);for(let t=0;t<8;t++){let t=n===`container`||n===`lieferwagen`?a.eins([0,180]):n===`schuppen`?90+a.eins([0,180]):a.eins([0,90,180,270]),o=this.modelle.get(n),s=o?(Math.abs(t%180-90)<45?this.plan(o).z:this.plan(o).x)/2:1,c=a.zwischen(r,i)+s,l=a.zwischen(2,28);if(this.setze(e,n,c,l,{dreh:t,rand:.1})){n===`container`&&a.chance(.3)&&this.setze(e,`container`,c+a.zwischen(-.15,.15),l+a.zwischen(-.3,.3),{dreh:t,y:2.6,frei:!0}),this.unkrautBei(e,c,l,3);break}}}}lagerhof(e){let t=e.w;if(t.chance(.7)){let n=this.modelle.get(`halle`),r=n?this.plan(n).x/2:4;this.setze(e,`halle`,t.zwischen(8.5,12)+r,t.zwischen(9,21),{dreh:t.eins([0,180])})}else this.mittleres(e,[`schuppen`],1,6,9);this.mittleres(e,[`container`,`container`,`muellcontainer`,`lieferwagen`],t.ganz(3,4),4.4,6.5);for(let n=0,r=t.ganz(2,3);n<r;n++)for(let n=0;n<6&&!this.palettenStapel(e,t.zwischen(3.1,4.6),t.zwischen(1,29),3);n++);this.streue(e,`faesser`,t.ganz(2,3),3.1,5.2),this.streue(e,`kisten`,t.ganz(1,2),3.2,5.4),this.streue(e,`kabeltrommel`,t.ganz(0,1),3.4,6,{dreh:()=>t.zwischen(0,360)}),t.chance(.5)&&this.laterne(e,3.3,t.zwischen(4,26));for(let n=0;n<t.ganz(0,2);n++)this.setze(e,`baum`,t.zwischen(16,30),t.zwischen(0,30),{dreh:t.zwischen(0,360),skala:t.zwischen(.85,1.2)})}zaunstrecke(e,t,n){let r=e.w,i=Fp,a=e.vz*i;for(let n=0;n<=10;n++){let i=n*3;if(n===10&&!t)break;let o=r.zwischen(-.025,.025);if(this.bauteil(e,`pfosten`,a,0,i,r.zwischen(-.08,.08),new K(1,r.zwischen(.97,1.03),1),void 0,void 0,o),n<10&&!r.chance(.06)){let t=i+1.5,n=Math.PI/2+r.zwischen(-.015,.015);this.bauteil(e,`maschen`,a,0,t,n,new K(1,r.zwischen(.97,1),1),void 0,void 0,r.zwischen(-.03,.03)),this.bauteil(e,`rohr`,a,0,t,n,new K(1,1,1))}}e.belegt.push({d0:4.95,d1:5.45,z0:-1,z1:31}),this.laterne(e,3.3,r.zwischen(4,9)),r.chance(.6)&&this.laterne(e,3.3,r.zwischen(19,25)),r.chance(.55)?this.setze(e,`lieferwagen`,4,r.zwischen(11.5,16.5),{dreh:r.eins([0,0,180]),rand:.04}):this.mittleres(e,[`muellcontainer`],1,3.2,3.5),this.streue(e,`muellcontainer`,r.ganz(0,1),3.9,4.1,{dreh:()=>e.vz>0?270:90}),this.streue(e,`reifen`,r.ganz(1,3),3,4.4),this.streue(e,`faesser`,r.ganz(0,2),3,4.4);for(let t=0,n=r.ganz(1,2);t<n;t++)for(let t=0;t<6&&!this.palettenStapel(e,r.zwischen(3.1,4.3),r.zwischen(1,29),3);t++);for(let t=0;t<16;t++)this.unkraut(e,i+r.zwischen(-.6,.5),r.zwischen(0,30),r.zwischen(.4,1));for(let t=0;t<r.ganz(1,3);t++)this.setze(e,`baum`,r.zwischen(7,16),r.zwischen(0,30),{dreh:r.zwischen(0,360),skala:r.zwischen(.8,1.15)});r.chance(.45)&&this.mittleres(e,[`schuppen`,`container`],1,6.2,9),this.streue(e,`kabeltrommel`,r.ganz(0,1),6.5,9);for(let t=0;t<14;t++)this.unkraut(e,r.zwischen(5.8,14),r.zwischen(0,30),r.zwischen(.5,1.1))}brache(e){let t=e.w;for(let n=0;n<t.ganz(2,4);n++)this.setze(e,`baum`,t.zwischen(5.5,14),t.zwischen(0,30),{dreh:t.zwischen(0,360),skala:t.zwischen(.75,1.2)});for(let n=0;n<t.ganz(1,3);n++)this.setze(e,`baum`,t.zwischen(14,26),t.zwischen(0,30),{dreh:t.zwischen(0,360),skala:t.zwischen(.75,1.2)});this.streue(e,`reifen`,t.ganz(2,4),3,5),this.streue(e,`betonsperre`,t.ganz(1,2),3.1,5,{dreh:()=>t.zwischen(0,360)}),this.mittleres(e,[`schuppen`,`muellcontainer`,`container`,`lieferwagen`],1,4.5,7.5),t.chance(.4)&&this.streue(e,`kabeltrommel`,1,3.2,5),t.chance(.35)&&this.laterne(e,3.3,t.zwischen(6,24)),t.chance(.3)&&this.setze(e,`napf`,3,t.zwischen(4,26),{dreh:t.zwischen(0,360),rand:.05});for(let n=0;n<46;n++)this.unkraut(e,t.zwischen(4.5,22),t.zwischen(0,30),t.zwischen(.45,1.25))}kleinteile(e,t){let n=e.w,r=t===`lagerhof`?[`paletten`,`faesser`,`kisten`,`kabeltrommel`,`reifen`,`faesser`]:t===`zaun`?[`reifen`,`faesser`,`kisten`,`paletten`]:[`reifen`,`betonsperre`,`faesser`,`kabeltrommel`,`paletten`],i=t===`zaun`?4.6000000000000005:5,a=n.ganz(6,9);for(let t=0;t<a;t++){let t=n.eins(r);for(let r=0;r<6;r++){let r=n.zwischen(2.95,i),a=n.zwischen(.5,29.5);if(t===`paletten`?this.palettenStapel(e,r,a,2):this.setze(e,t,r,a,{dreh:n.zwischen(0,360),rand:.08})){this.unkrautBei(e,r,a,2);break}}}}nahKleinteile(e){let t=e.w,n=(n,r,i,a,o,s=t.zwischen(0,Math.PI*2))=>{zp.set(0,s,0),Rp.setFromEuler(zp),Bp.set(r,0,-i),e.b.eintraege.push({ziel:n,m:new J().compose(Bp,Rp,new K(a,1,a*t.zwischen(.8,1.2))),f:o,klein:!0})};for(let e=0,r=t.ganz(3,5);e<r;e++){let e=t.zwischen(-3,3),r=Math.abs(e)>2,i=r?Math.sign(e)*(2.5+(Math.abs(e)-2)*.4):(e<0?-.8:.8)+e*.12,a=t.zwischen(.85,1.1),o=t.zwischen(0,30),s=t.zwischen(.7,1.9);n(`aufkleber`,i,o,r?s:Math.min(s,.9),new Y(a,a,a))}for(let e=0;e<34;e++){let e=t.chance(.75)?t.vorzeichen()*(2.55+t.zahl()**1.6*1.2):t.zwischen(-2.6,2.6),r=new Y().setHSL(t.zwischen(.06,.1),t.zwischen(.5,.7),t.zwischen(.45,.6));n(`laub`,e,t.zwischen(0,30),t.zwischen(.2,.32),r)}for(let n=0;n<70;n++){let n=t.vorzeichen()*t.zwischen(2.6,3.9);t.chance(.06)&&(n=t.zwischen(-2.6,2.6),(Math.abs(Math.abs(n)-1.6)<.5||Math.abs(n)<.5)&&(n=t.vorzeichen()*t.zwischen(2.6,2.9)));let r=t.zwischen(.015,.04),i=t.zwischen(.2,.34);zp.set(t.zwischen(-.3,.3),t.zwischen(0,Math.PI*2),t.zwischen(-.3,.3)),Rp.setFromEuler(zp),Bp.set(n,-r*.04,-t.zwischen(0,30)),e.b.eintraege.push({ziel:`steinchen`,m:new J().compose(Bp,Rp,new K(r,r,r)),f:new Y(i*.97,i*.95,i*1.02),klein:!0})}for(let n=0;n<14;n++){let n=t.zwischen(2.55,3.05),r=t.zwischen(.14,.32),i=new Y().setHSL(t.zwischen(.15,.24),t.zwischen(.3,.55),t.zwischen(.5,.8));zp.set(0,t.zwischen(0,Math.PI),0),Rp.setFromEuler(zp),Bp.set(t.vorzeichen()*n,0,-t.zwischen(0,30)),e.b.eintraege.push({ziel:`unkraut`,m:new J().compose(Bp,Rp,new K(r*1.2,r,r*1.2)),f:i,klein:!0})}}ferne(e){let t=e.w;t.chance(.55)&&this.setze(e,`wohnblock`,t.zwischen(50,95),t.zwischen(5,25),{dreh:t.eins([0,0,90]),skala:t.zwischen(.85,1.1),frei:!0}),t.chance(.4)&&this.setze(e,`baum`,t.zwischen(30,50),t.zwischen(0,30),{dreh:t.zwischen(0,360),skala:t.zwischen(.9,1.3),frei:!0})}bahnen(e,t){let n=e.s0,r=t.chance(.62),i=[0,1,2];if(r){let r=n+t.zwischen(9,21),a=t.chance(.25)?2:1,o=[0,1,2].sort(()=>t.zahl()-.5).slice(0,a);for(let n of o){i.splice(i.indexOf(n),1);let a=t.eins([`betonsperre`,`paletten`,`reifen`,`faesser`]);this.hindernis(e,t,a,n,r)}t.chance(.5)?this.futterBogen(e,o[0],r):this.futterReihe(e,t,t.eins(i),r-7,t.ganz(6,8)),t.chance(.3)&&this.futterReihe(e,t,t.eins(i),n+1,5)}else this.futterReihe(e,t,t.ganz(0,2),n+t.zwischen(3,8),t.ganz(6,9))}hindernis(e,t,n,r,i){let a=this.modelle.get(n);if(!a)return;let o=n===`betonsperre`?t.zwischen(-4,4):t.zwischen(0,360),s=n===`faesser`?.95:1;zp.set(0,o*Math.PI/180,0),Rp.setFromEuler(zp),Vp.setScalar(s*t.zwischen(.97,1.03)),Bp.set(Ep[r]+t.zwischen(-.1,.1),0,-(i-e.s0));let c=new J().compose(Bp,Rp,Vp).multiply(a.basis);e.eintraege.push({ziel:n,m:c});let l=Math.max(a.groesse.x,this.plan(a).x)*Vp.x,u=Math.max(a.groesse.z,this.plan(a).z)*Vp.x,d=Math.abs(Math.cos(zp.y))*l+Math.abs(Math.sin(zp.y))*u,f={bahn:r,s:i,laenge:Math.max(this.plan(a).z,.8),hoehe:If[n].hoehe,breite:d,art:n,hoch:!1,x0:0,x1:0,s0:i,s1:i,oben:0,m:c};this.hindernisQuader(f,e.s0),e.hindernisse.push(f)}hoheHindernisse(e,t){if(!t.chance(Pp))return;let n=e.s0+t.zwischen(10,20),r=t.chance(.2)?2:1,i=t.eins([`muellcontainer`,`kisten`,`kabeltrommel`]),a=[0,1,2].filter(t=>!e.futter.some(e=>Math.abs(e.x-Ep[t])<.4&&Math.abs(e.s-n)<2.5)).sort(()=>t.zahl()-.5).slice(0,Math.min(r,2)),o=this.modelle.get(i);if(o)for(let r of a){let a=(t.chance(.5)?0:180)+t.zwischen(-3,3);zp.set(0,a*Math.PI/180,0),Rp.setFromEuler(zp),Vp.setScalar(t.zwischen(.97,1.03)),Bp.set(Ep[r]+t.zwischen(-.06,.06),0,-(n-e.s0));let s=new J().compose(Bp,Rp,Vp).multiply(o.basis);e.eintraege.push({ziel:i,m:s});let c=Math.max(o.groesse.x,this.plan(o).x)*Vp.x,l=Math.max(o.groesse.z,this.plan(o).z)*Vp.x,u=Math.abs(Math.cos(zp.y))*c+Math.abs(Math.sin(zp.y))*l,d=Math.abs(Math.sin(zp.y))*c+Math.abs(Math.cos(zp.y))*l,f={bahn:r,s:n,laenge:Math.max(d,.8),hoehe:If[i].hoehe*Vp.x,breite:u,art:i,hoch:!0,x0:0,x1:0,s0:n,s1:n,oben:0,m:s};this.hindernisQuader(f,e.s0),e.hindernisse.push(f)}}hindernisQuader(e,t){let n=this.listen.get(e.art),r=new rn,i=n?.netz.geometry;i&&(i.boundingBox||i.computeBoundingBox(),i.boundingBox&&r.copy(i.boundingBox).applyMatrix4(e.m));let a=this.detail.get(e.art);if(a){let t=a.liste.netz.geometry;t.boundingBox||t.computeBoundingBox(),t.boundingBox&&r.union(new rn().copy(t.boundingBox).applyMatrix4(new J().multiplyMatrices(e.m,a.korrektur)))}if(r.isEmpty()){let n=Ep[e.bahn];r.set(new K(n-e.breite/2,0,-(e.s-t)-e.laenge/2),new K(n+e.breite/2,e.hoehe,-(e.s-t)+e.laenge/2))}e.x0=r.min.x,e.x1=r.max.x,e.s0=t-r.max.z,e.s1=t-r.min.z,e.oben=Math.max(r.max.y,.05)}futterReihe(e,t,n,r,i){for(let a=0;a<i;a++)this.futterStueck(e,{x:Ep[n],s:r+a*1.7,y:.42,phase:t.zahl()*6.28})}futterStueck(e,t){let n=e.k*100+e.futter.length;e.futter.push({...t,id:n,weg:this.gefressen.has(n)})}futterBogen(e,t,n){for(let r=-3;r<=3;r++){let i=r*1.25,a=i/4.2;this.futterStueck(e,{x:Ep[t],s:n+i,y:.45+1.25*Math.max(0,1-a*a),phase:r})}}objekte(e){let t=this.modelle.get(e);if(!t)return[];t.geometrie.computeBoundingBox();let n=t.geometrie.boundingBox;if(!n)return[];let r=n.getCenter(new K),i=[];for(let n of this.bausteine){Lp.makeTranslation(0,0,this.basis-n.s0);for(let a of n.eintraege){if(a.ziel!==e)continue;let n=r.clone().applyMatrix4(new J().multiplyMatrices(Lp,a.m)),o=this.basis-n.z;i.push({s:o,x:n.x,y:n.y+yd(o),hoehe:t.groesse.y})}}return i.sort((e,t)=>e.s-t.s)}randQuader(e,t){let n=[];for(let r of this.bausteine)if(!(r.s0+30+10<e||r.s0-10>t)){r.rand||=this.rechneRand(r);for(let i of r.rand)i.s1>=e&&i.s0<=t&&n.push(i)}return n}rechneRand(e){let t=[],n=new Set([`unkraut`,`aufkleber`,`laub`,`steinchen`,`schein`,`pfuetze`,`birne`,`laterne`]),r=new rn,i=new J;for(let a of e.eintraege){if(a.ziel===`laterne`){r.set(new K(-qf-.35,Kf-.45,-.35),new K(.12,Kf+.35,.35)).applyMatrix4(i.copy(a.m)),t.push({s0:e.s0-r.max.z,s1:e.s0-r.min.z,x0:r.min.x,x1:r.max.x,y0:r.min.y,y1:r.max.y});continue}if(n.has(a.ziel)||Ip.has(a.ziel))continue;let o=this.listen.get(a.ziel);if(!o)continue;let s=o.netz.geometry;if(s.boundingBox||s.computeBoundingBox(),!s.boundingBox)continue;r.copy(s.boundingBox).applyMatrix4(i.copy(a.m));let c=(r.min.x+r.max.x)/2;Math.abs(c)<2.6||(c>0?r.min.x:-r.max.x)>3.2||t.push({s0:e.s0-r.max.z,s1:e.s0-r.min.z,x0:r.min.x,x1:r.max.x,y0:r.min.y,y1:r.max.y})}return t}quader(e,t){let n=[],r=new Set([`unkraut`,`aufkleber`,`laub`,`steinchen`,`schein`,`pfuetze`]),i=new rn,a=new J,o=(e,t)=>{let r=this.basis-t.max.z,i=this.basis-t.min.z,a=1/0,o=-1/0;for(let e=r;e<=i+.25;e+=.25){let t=yd(Math.min(e,i));a=Math.min(a,t),o=Math.max(o,t)}n.push({name:e,min:new K(t.min.x,t.min.y+a,t.min.z),max:new K(t.max.x,t.max.y+o,t.max.z)})};for(let n of this.bausteine)if(!(n.s0+30<e||n.s0>t)){Lp.makeTranslation(0,0,this.basis-n.s0);for(let s of n.eintraege){if(r.has(s.ziel)||Ip.has(s.ziel))continue;let n=this.listen.get(s.ziel);if(!n)continue;if(a.multiplyMatrices(Lp,s.m),s.ziel===`laterne`){o(`laterne (Mast)`,i.set(new K(-.12,0,-.12),new K(.12,Kf,.12)).applyMatrix4(a)),o(`laterne (Kopf)`,i.set(new K(-qf-.35,Kf-.45,-.35),new K(.12,Kf+.35,.35)).applyMatrix4(a));continue}let c=n.netz.geometry;if(c.boundingBox||c.computeBoundingBox(),!c.boundingBox)continue;i.copy(c.boundingBox).applyMatrix4(a);let l=this.basis-(i.min.z+i.max.z)/2;l<e||l>t||o(s.ziel,i)}}return n}zaehle(){let e={};for(let t of this.alleListen)e[t.netz.name]=t.anzahl;return e}hinzufuegen(e){for(let t of this.alleListen)e.add(t.netz)}},Wp=[`hinten`,`nah`,`weit`,`oben`,`seite`,`vorn`,`kreis`],Gp={nah:{titel:`nah`,azimut:0,erhebung:10,entfernung:2.5,drehpunkt:.5,zoom:1.2,tierImBild:.6,seitlich:1,blickSeitlich:1,quer:1,hang:.35,sprung:.95},weit:{titel:`weit`,azimut:0,erhebung:24,entfernung:7.2,drehpunkt:.5,zoom:1,tierImBild:.7,seitlich:.55,blickSeitlich:.5,quer:0,hang:.3,sprung:.6},oben:{titel:`von oben`,azimut:0,erhebung:70,entfernung:5.6,drehpunkt:.4,zoom:1,tierImBild:.72,seitlich:.75,blickSeitlich:0,quer:0,hang:.15,sprung:.45},seite:{titel:`von der Seite`,azimut:80,erhebung:20,entfernung:4.2,drehpunkt:.45,zoom:1,tierImBild:.6,seitlich:0,blickSeitlich:1,quer:1,hang:.3,sprung:.7,seitenwahl:!0},vorn:{titel:`von vorn`,azimut:180,erhebung:30,entfernung:3.8,drehpunkt:.5,zoom:1.25,tierImBild:.42,tierImBildQuer:.4,seitlich:.9,blickSeitlich:1,quer:1,hang:.35,sprung:.85}},Kp={hinten:`hinten`,nah:`nah`,weit:`weit`,oben:`von oben`,seite:`von der Seite`,vorn:`von vorn`,kreis:`Kamerafahrt`,frei:`frei`},qp={ERHEBUNG_MIN:4,ERHEBUNG_MAX:85,ABSTAND_MIN:.45,ABSTAND_MAX:2.6,BILDWINKEL_MIN:.6,BILDWINKEL_MAX:1.8,ZOOM_MIN:.45,ZOOM_MAX:2.6,NAEHE_HOCH:.75,NAEHE_QUER:.5,ABSTAND_MIN_HOCH:.55,FERNE:1.7,GRAD_JE_PX:.5,HOEHE_JE_PX:.3},Jp=1,Yp=1.7,Xp=1.2,Zp=1.9,Qp=2.45,$p=.45,em=25,tm=1,nm=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)},rm=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},im=Math.PI/180,am=e=>{let t=(e%360+360)%360;return t>180&&(t-=360),t};function om(e){return{...e}}var sm=(e,t,n)=>Math.min(n,Math.max(t,e));function cm(e){let t=.2;return e>-3*t?(e+Math.sqrt(e*e+t*t))/2-(-3*t+Math.sqrt(.4))/2*(1-rm(-3*t,0,e)):0}var lm=class{kamera;basisFov=84;ruhig=!1;pruefSprungY=null;kameraX=0;kameraXVor=0;blickX=0;tierX=0;kameraY=2;blickSteigung=0;grundA=0;grundB=0;sichtHub=0;ebenenVerschoben=0;nach=`hinten`;von=null;fahrtT=1;fahrtDauer=Xp;bogenRichtung=1;kreis=null;kreisAusstehend=!1;schritte=[];halten=0;seitenWahl=1;jetzt;stoss={megasprung:99,anprall:99};dauerhaft={turbo:{u:0,an:!1},sammeln:{u:0,an:!1}};sprungSeite=1;reinHinten=!0;blick=new K(0,0,-1);ziel=new K;tmpC=new K;tmpP=new K;tmpT=new K;altC=new K;altT=new K;genC=new K;genT=new K;anhebung=0;ausweichen=0;seitNichtHinten=0;einstellen=!1;zoomZiel=1;zoomGrenze=[qp.ZOOM_MIN,qp.ZOOM_MAX];zoomJetzt=1;freiZiel={azimut:0,erhebung:23,abstand:1,bildwinkel:1,erhebungVorgabe:!0};freiIst={azimut:0,erhebung:23,abstand:1,bildwinkel:1};freiRest={drehpunkt:.5,tierImBild:.6,seitlich:1,blickSeitlich:1,hang:.35,sprung:1};freiHinten=0;freiHintenT=1;freiGang0=1;basisJetzt=null;hJetzt=null;erhebungMinJetzt=0;freiAzWirksam=0;freiErWirksam=0;zoomWirksam=1;lage={azimut:0,erhebung:23,abstand:1,bildwinkel:1};constructor(e){this.kamera=e,this.jetzt={azimut:0,erhebung:20,entfernung:2,drehpunkt:.5,zoom:1,tierImBild:.7,seitlich:1,blickSeitlich:1,quer:1,hang:.35,sprung:1,hinten:1,frei:0,freiGang:0}}get aktuell(){return this.kreis||this.kreisAusstehend?`kreis`:this.nach}get freiLage(){let e=this.freiZiel;return{azimut:(e.azimut%360+360)%360,erhebung:e.erhebung,abstand:e.abstand,bildwinkel:e.bildwinkel,wirksam:{...this.lage,azimut:(this.lage.azimut%360+360)%360},zoomFaktor:this.zoomZiel,zoomWirksam:this.zoomWirksam,aktiv:this.nach===`frei`&&!this.kreis&&!this.kreisAusstehend,erhebungMin:this.erhebungMinJetzt}}get naehe(){return this.basisFov<70?qp.NAEHE_QUER:qp.NAEHE_HOCH}get abstandMin(){return this.basisFov<70?qp.ABSTAND_MIN:qp.ABSTAND_MIN_HOCH}freiAusnahme={qMin:1/0,qMax:0,abstandMin:1/0};ausnahmeAus(){this.freiAusnahme={qMin:1/0,qMax:0,abstandMin:1/0}}ausnahmeEinengen(){let e=this.freiZiel,t=this.freiAusnahme,n=e.abstand*e.bildwinkel;n>t.qMin&&(t.qMin=n),n<t.qMax&&(t.qMax=n),e.abstand>t.abstandMin&&(t.abstandMin=e.abstand)}koppeln(e){let t=this.freiZiel,n=this.freiAusnahme,r=Math.min(this.naehe,n.qMin),i=Math.max(qp.FERNE,n.qMax),a=Math.min(this.abstandMin,n.abstandMin);e===`abstand`?t.abstand=sm(t.abstand,Math.max(a,r/t.bildwinkel),Math.min(qp.ABSTAND_MAX,i/t.bildwinkel)):(t.bildwinkel=sm(t.bildwinkel,Math.max(qp.BILDWINKEL_MIN,r/t.abstand),Math.min(qp.BILDWINKEL_MAX,i/t.abstand)),t.abstand<a&&(t.abstand=a))}uebernimm(){if(this.nach===`frei`&&!this.von&&!this.kreis&&!this.kreisAusstehend)return;let e=this.basisJetzt,t=this.hJetzt;if(this.schritte=[],this.halten=0,this.kreis=null,this.kreisAusstehend=!1,this.von=null,this.fahrtT=1,this.nach=`frei`,!e||!t){this.freiZiel={azimut:0,erhebung:23,abstand:1,bildwinkel:1,erhebungVorgabe:!0},this.freiIst={azimut:0,erhebung:23,abstand:1,bildwinkel:1},this.freiHinten=1,this.freiHintenT=1,this.freiGang0=1,this.ausnahmeAus();return}let n=this.zoomWirksam**(1-e.frei),r=e.entfernung*n*this.formatFaktor(e)/t.entfernung,i={azimut:e.azimut,erhebung:e.erhebung,abstand:r,bildwinkel:1/e.zoom};this.freiIst={...i},this.freiZiel={...i,erhebungVorgabe:!1},this.freiRest={drehpunkt:e.drehpunkt,tierImBild:e.tierImBild,seitlich:e.seitlich,blickSeitlich:e.blickSeitlich,hang:e.hang,sprung:e.sprung},this.freiHinten=e.hinten,this.freiGang0=e.freiGang,this.freiHintenT=0,this.freiZiel.erhebung=sm(this.freiZiel.erhebung,qp.ERHEBUNG_MIN,qp.ERHEBUNG_MAX),this.freiZiel.abstand=sm(this.freiZiel.abstand,qp.ABSTAND_MIN,qp.ABSTAND_MAX),this.freiZiel.bildwinkel=sm(this.freiZiel.bildwinkel,qp.BILDWINKEL_MIN,qp.BILDWINKEL_MAX);let a=this.freiZiel.abstand*this.freiZiel.bildwinkel;this.freiAusnahme={qMin:a,qMax:a,abstandMin:this.freiZiel.abstand},this.koppeln(`abstand`)}frei(e={},t={}){this.uebernimm();let n=this.freiZiel;t.vorgabe&&(n.azimut=0,n.abstand=1,n.bildwinkel=1,n.erhebungVorgabe=!0,this.freiRest={drehpunkt:.5,tierImBild:this.hJetzt?.tierImBild??.6,seitlich:1,blickSeitlich:1,hang:.35,sprung:1},this.hJetzt&&(n.erhebung=this.hJetzt.erhebung)),e.azimut!==void 0&&Number.isFinite(e.azimut)&&(n.azimut+=am(e.azimut-n.azimut)),e.erhebung!==void 0&&Number.isFinite(e.erhebung)&&(n.erhebung=sm(e.erhebung,qp.ERHEBUNG_MIN,qp.ERHEBUNG_MAX),n.erhebungVorgabe=!1),t.vorgabe&&this.ausnahmeAus(),e.bildwinkel!==void 0&&Number.isFinite(e.bildwinkel)&&(n.bildwinkel=sm(e.bildwinkel,qp.BILDWINKEL_MIN,qp.BILDWINKEL_MAX),this.ausnahmeEinengen(),this.koppeln(`bildwinkel`)),e.abstand!==void 0&&Number.isFinite(e.abstand)&&(n.abstand=sm(e.abstand,qp.ABSTAND_MIN,qp.ABSTAND_MAX),this.ausnahmeEinengen(),this.koppeln(`abstand`)),t.sofort&&(this.freiIst={azimut:n.azimut,erhebung:n.erhebung,abstand:n.abstand,bildwinkel:n.bildwinkel},t.vorgabe&&(this.freiHinten=0,this.freiGang0=1,this.freiHintenT=1))}drehen(e,t){this.uebernimm();let n=this.freiZiel;if(n.azimut-=e*qp.GRAD_JE_PX,t!==0){let e=n.erhebung,r=sm(e+t*qp.HOEHE_JE_PX,qp.ERHEBUNG_MIN,qp.ERHEBUNG_MAX);t<0&&(r=Math.max(r,Math.min(e,this.erhebungMinJetzt))),n.erhebung=r,n.erhebungVorgabe=!1}}setzeErhebung(e){this.uebernimm();let t=this.freiZiel,n=t.erhebung,r=sm(e,qp.ERHEBUNG_MIN,qp.ERHEBUNG_MAX);r<n&&(r=Math.max(r,Math.min(n,this.erhebungMinJetzt))),t.erhebung=r,t.erhebungVorgabe=!1}zoomen(e){if(!(!Number.isFinite(e)||e<=0)){if(this.einstellen&&this.uebernimm(),this.nach===`frei`&&!this.kreis&&!this.kreisAusstehend){let t=this.freiZiel;t.abstand=sm(t.abstand*e,qp.ABSTAND_MIN,qp.ABSTAND_MAX),this.ausnahmeEinengen(),this.koppeln(`abstand`)}else{let t=sm(this.zoomZiel*e,Math.max(qp.ZOOM_MIN,this.zoomGrenze[0]),Math.min(qp.ZOOM_MAX,this.zoomGrenze[1]));this.zoomZiel=e>1?Math.max(this.zoomZiel,t):Math.min(this.zoomZiel,t)}}}setzeZoom(e,t=!1){this.zoomZiel=sm(e,qp.ZOOM_MIN,qp.ZOOM_MAX),t&&(this.zoomJetzt=this.zoomZiel)}zuruecksetzen(){this.zoomZiel=1;let e=this.freiZiel;e.azimut=0,e.abstand=1,e.bildwinkel=1,e.erhebungVorgabe=!0,this.ausnahmeAus(),this.setze(`hinten`)}formatFaktor(e){return 1+((Math.tan(84*im/2)/Math.tan(this.basisFov*im/2))**(.6*e.quer)-1)*(1-e.hinten)}get azimutJetzt(){return(this.jetzt.azimut%360+360)%360}get spiegeltSeiten(){let e=this.azimutJetzt;return e>90&&e<270}get siehtZurueck(){return this.kreis||this.kreisAusstehend||this.nach===`frei`||this.einstellen||Math.abs(am(this.jetzt.azimut))>em||this.von&&Math.abs(am(this.zielWerte(this.nach,null).azimut))>em?!0:this.nach===`seite`||this.nach===`vorn`}get istHinten(){return this.reinHinten}get blickRichtung(){return{x:this.blick.x,z:this.blick.z}}setze(e,t={}){this.schritte=[],this.halten=0,this.starte(e,t.dauer??1.2,t.sofort??!1)}fahrt(e){this.schritte=e.map(e=>({...e})),this.naechsterSchritt()}ereignis(e,t=!0){this.ruhig||(e===`megasprung`?(this.stoss.megasprung=0,this.sprungSeite=this.kameraX>.3?-1:1):e===`anprall`?this.stoss.anprall=0:this.dauerhaft[e].an=t)}starte(e,t,n){if(e===`frei`)n?this.frei({},{sofort:!0,vorgabe:!0}):this.uebernimm();else if(e===`kreis`){if(this.ruhig){this.starte(`hinten`,t,n);return}this.kreis=null,this.reinHinten||n?(this.nach=`hinten`,this.von=null,this.fahrtT=1,this.kreis={t:0,dauer:6,richtung:this.blickX>.3?-1:1},this.kreisAusstehend=!1):(this.kreisAusstehend=!0,this.fahreZu(`hinten`,t))}else this.kreis=null,this.kreisAusstehend=!1,e===`seite`&&(this.seitenWahl=this.blickX>.3?-1:this.blickX<-.3?1:this.seitenWahl),n?(this.nach=e,this.von=null,this.fahrtT=1):this.fahreZu(e,t)}fahreZu(e,t){let n=om(this.basisJetzt??this.jetzt);n.azimut=am(n.azimut),this.von=n,this.nach=e,this.fahrtT=0,this.fahrtDauer=Math.max(.05,t),this.bogenRichtung=this.blickX>.3?-1:1}naechsterSchritt(){let e=this.schritte.shift();e&&(this.halten=e.halten,e.name===`kreis`?(this.starte(`kreis`,e.dauer,!1),this.kreis&&(this.kreis.dauer=e.dauer>=2?e.dauer:6)):this.starte(e.name,e.dauer,!1))}zielWerte(e,t){if(e===`hinten`||e===`kreis`)return t?om(t):{...this.jetzt,azimut:0,hinten:1,frei:0,freiGang:0};if(e===`frei`){let e=this.freiIst,n=this.freiRest,r=(t??this.hJetzt)?.entfernung??2.77;return{azimut:e.azimut,erhebung:e.erhebung,entfernung:e.abstand*r,drehpunkt:n.drehpunkt,zoom:1/e.bildwinkel,tierImBild:n.tierImBild,seitlich:n.seitlich,blickSeitlich:n.blickSeitlich,quer:0,hang:n.hang,sprung:n.sprung,hinten:this.freiHinten*(1-nm(this.freiHintenT)),frei:1,freiGang:this.freiGang0+(1-this.freiGang0)*nm(this.freiHintenT)}}let n=Gp[e];return{azimut:n.seitenwahl?n.azimut*this.seitenWahl:n.azimut,erhebung:n.erhebung,entfernung:n.entfernung,drehpunkt:n.drehpunkt,zoom:this.basisFov<70&&n.zoomQuer!==void 0?n.zoomQuer:n.zoom,tierImBild:this.basisFov<70&&n.tierImBildQuer!==void 0?n.tierImBildQuer:n.tierImBild,seitlich:n.seitlich,blickSeitlich:n.blickSeitlich,quer:n.quer,hang:n.hang,sprung:n.sprung,hinten:0,frei:0,freiGang:0}}fuehreFreiNach(e,t){let n=this.freiZiel;n.erhebungVorgabe&&(n.erhebung=sm(t.erhebung,qp.ERHEBUNG_MIN,qp.ERHEBUNG_MAX)),this.nach===`frei`&&this.koppeln(`abstand`);let r=this.freiIst,i=1-Math.exp(-e*16),a=1-Math.exp(-e*9);if(r.azimut+=(n.azimut-r.azimut)*i,r.erhebung+=(n.erhebung-r.erhebung)*i,r.abstand*=Math.exp(Math.log(n.abstand/r.abstand)*a),r.bildwinkel*=Math.exp(Math.log(n.bildwinkel/r.bildwinkel)*a),Math.abs(n.azimut-r.azimut)<1e-4&&(r.azimut=n.azimut),Math.abs(n.erhebung-r.erhebung)<1e-4&&(r.erhebung=n.erhebung),Math.abs(Math.log(n.abstand/r.abstand))<1e-5&&(r.abstand=n.abstand),Math.abs(Math.log(n.bildwinkel/r.bildwinkel))<1e-5&&(r.bildwinkel=n.bildwinkel),Math.abs(n.azimut)>3600){let e=Math.round(n.azimut/360)*360;n.azimut-=e,r.azimut-=e}this.freiHintenT<1&&(this.freiHintenT=Math.min(1,this.freiHintenT+e/tm)),this.zoomJetzt*=Math.exp(Math.log(this.zoomZiel/this.zoomJetzt)*a),Math.abs(Math.log(this.zoomZiel/this.zoomJetzt))<1e-5&&(this.zoomJetzt=this.zoomZiel)}aktualisiere(e){let t=e.dt,n=e.gr,r=this.pruefSprungY??e.tierY,i=1-Math.exp(-t*15/n);this.kameraXVor+=(e.tierX*.92-this.kameraXVor)*i,this.kameraX+=(this.kameraXVor-this.kameraX)*i,this.blickX+=(e.tierX-this.blickX)*(1-Math.exp(-t*30)),this.tierX=e.tierX;let a=Math.tan(this.basisFov*Math.PI/360),o=Math.atan(.24*a),s=o+Math.atan(.4*a),c=n*1.59,l=c/Math.tan(s);this.kameraY+=(c+r*.75-this.kameraY)*(1-Math.exp(-t*6)),this.stoss.megasprung<2.1&&(this.kameraY=Math.min(this.kameraY,c+r*.75+.08*n));let u=Math.sin(e.phase*Math.PI*4)*.006*n,d=xd(e.s-2,e.s+16);this.blickSteigung+=(d-this.blickSteigung)*(1-Math.exp(-t*2.2));let f=Math.atan(this.blickSteigung)*.35,p=Math.cos(f),m=Math.sin(f),h=1-Math.exp(-t*7);this.grundA+=((e.grund??0)-this.grundA)*h,this.grundB+=(this.grundA-this.grundB)*h;let g=yd(e.s)+this.grundB,_=this.kameraY+u,v=l,y=this.kameraY-Math.tan(o)*8,b=l-8,x=g+_*p-v*m,S=e.zTier+_*m+v*p;x=Math.max(x,yd(e.basis-S)+$p),this.altC.set(this.kameraX,x,S),this.altT.set(this.kameraX*.15+this.blickX*.85,g+y*p-b*m,e.zTier+y*m+b*p);let C=.5,w=c-C*n,T=Math.atan2(w,l),E={azimut:0,erhebung:T/im,entfernung:Math.hypot(l,w)/n,drehpunkt:C,zoom:1,tierImBild:.5+.5*Math.tan(T-o)/a,seitlich:1,blickSeitlich:1,quer:1,hang:.35,sprung:1,hinten:1,frei:0,freiGang:0},D=this.kameraY-c;this.hJetzt=E,this.fuehreFreiNach(t,E),this.schreibeFahrt(t,e);let O=this.mische(E);this.basisJetzt=om(O);let k=O.entfernung*this.formatFaktor(O)/E.entfernung,A=k/O.zoom;this.zoomGrenze=[Math.min(1,Math.max(this.naehe/A,this.abstandMin/k)),Math.max(1,qp.FERNE/A)];let j=sm(this.zoomJetzt,this.zoomGrenze[0],this.zoomGrenze[1]);this.zoomWirksam=j,O.entfernung*=j**(1-O.frei);let M=O.entfernung*this.formatFaktor(O)/E.entfernung,N=this.zugaben(t);O.entfernung*=N.entfernung,O.erhebung+=N.erhebung,O.azimut+=N.azimut,this.jetzt=O,this.reinHinten=!this.von&&!this.kreis&&!this.kreisAusstehend&&this.nach===`hinten`&&N.null&&j===1,this.erhebungMinJetzt=0;let P=this.basisFov;if(this.reinHinten)this.tmpC.copy(this.altC),this.ziel.copy(this.altT),this.anhebung=cm(this.hindernisHoehe(this.tmpC,e)-this.tmpC.y),this.tmpC.y+=this.anhebung,this.ziel.y+=this.anhebung,this.ausweichen=0,this.seitNichtHinten=0;else{this.seitNichtHinten+=t;let r=a/O.zoom;P=2*Math.atan(r)*N.bildwinkel/im;let i=Math.tan(P*im/2),o={gr:n,boden:g,c:Math.cos(Math.atan(this.blickSteigung)*O.hang),sn:Math.sin(Math.atan(this.blickSteigung)*O.hang),sprungY:D,wippen:u,zTier:e.zTier};if(this.roh(O,o,this.tmpC,this.tmpP,!0),O.hinten>0){let e={...o,c:p,sn:m};this.roh(E,e,this.genC,this.genT),this.tmpC.x+=(this.altC.x-this.genC.x)*O.hinten,this.tmpC.y+=(this.altC.y-this.genC.y)*O.hinten,this.tmpC.z+=(this.altC.z-this.genC.z)*O.hinten}this.tmpC.x=O.freiGang>0?um(this.tmpC.x)*(1-O.freiGang)+sm(this.tmpC.x,-2.45,Qp)*O.freiGang:um(this.tmpC.x),this.tmpC.y=Math.max(this.tmpC.y,yd(e.basis-this.tmpC.z)+$p);let s=Math.min(1,this.seitNichtHinten/.3,this.bisHinten(N.rest)/.3),c=this.tmpC.x;if(this.tmpC.x=this.randAusweichen(this.tmpC,e,s),this.ausweichen=Math.abs(this.tmpC.x-c),this.anhebung=cm(this.hindernisHoehe(this.tmpC,e)-this.tmpC.y),this.tmpC.y+=this.anhebung,this.zielen(this.tmpC,this.tmpP,O.tierImBild,i,this.ziel),O.hinten>0){this.zielen(this.altC,this.genT,E.tierImBild,a,this.tmpT);let e=Math.atan2(this.altT.x-this.altC.x,-(this.altT.z-this.altC.z)),t=Math.atan2(this.tmpT.x-this.altC.x,-(this.tmpT.z-this.altC.z)),n=Math.atan2(this.altT.y-this.altC.y,Math.hypot(this.altT.x-this.altC.x,this.altT.z-this.altC.z)),r=Math.atan2(this.tmpT.y-this.altC.y,Math.hypot(this.tmpT.x-this.altC.x,this.tmpT.z-this.altC.z)),i=e-t;i-=Math.round(i/(2*Math.PI))*2*Math.PI;let o=this.ziel.x-this.tmpC.x,s=this.ziel.y-this.tmpC.y,c=this.ziel.z-this.tmpC.z,l=Math.atan2(o,-c)+i*O.hinten,u=Math.atan2(s,Math.hypot(o,c))+(n-r)*O.hinten;this.ziel.set(this.tmpC.x+Math.sin(l)*Math.cos(u)*8,this.tmpC.y+Math.sin(u)*8,this.tmpC.z-Math.cos(l)*Math.cos(u)*8)}}let F=this.basisJetzt;if(this.lage.azimut=F.azimut,this.lage.erhebung=F.erhebung,!this.reinHinten&&O.freiGang>0){let e=this.freiAzWirksam-O.azimut;e-=Math.round(e/360)*360,this.lage.azimut=F.azimut+e,this.lage.erhebung=F.erhebung+(this.freiErWirksam-O.erhebung),this.lage.erhebung-F.erhebung>.2&&(this.erhebungMinJetzt=this.lage.erhebung)}this.lage.abstand=M,this.lage.bildwinkel=1/F.zoom,this.ebenenGrenze(this.tmpC,e);let I=this.kamera;I.fov!==P&&(I.fov=P,I.updateProjectionMatrix()),I.position.copy(this.tmpC),I.lookAt(this.ziel);let L=this.ziel.x-this.tmpC.x,ee=this.ziel.z-this.tmpC.z,R=Math.hypot(L,ee);this.reinHinten||R<1e-6?this.blick.set(0,0,-1):this.blick.set(L/R,0,ee/R)}ebenenGrenze(e,t){let n=e.x,r=e.y,i=t.basis-e.z,a=yd(i),o=e.y-a,s=e.x,c=-1/0;for(let e of af(i-30,i+30))if(e.art===`unterfuehrung`){let t=Q.STIRN_DICKE,n=Math.max(0,e.s0-t-i,i-(e.s1+t));if(n>25)continue;let r=Q.HALB-.3+.2*n,a=Q.HOEHE-.3+.2*n;s=sm(s,-r,r),o=Math.min(o,a)}else{if(i<e.s0-.5||i>e.s3+.5)continue;let n=pf(e,sm(i,e.s0,e.s3)),r=Math.max(0,Math.abs(s-e.x)-Z.BAND);o=Math.max(o,n+.3-3*r);let a=e.x+e.seite*Z.GELAENDER_X;i>e.s0&&i<e.s3&&(o=Math.max(o,n+Z.GELAENDER+.15-3*Math.max(0,Math.abs(s-a)-.15)));let l=t.tierX;if(Math.abs(l-e.x)>Z.BAND){let n=(t.grund??0)+t.tierY+.5*t.gr,r=pf(e,sm(.5*(i+t.s),e.s0,e.s3)),a=Math.sign(e.x-l);for(let[t,i]of[[e.x-a*Z.BAND,r+.15],[e.x+a*Z.BAND,r+(Math.sign(e.seite)===a?Z.GELAENDER+.1:.15)]]){let e=(s-l)/(t-l);if(e>1&&i>n){let t=n+(i-n)*e;c=Math.max(c,o+(t-o)*Math.min(1,(e-1)/.2))}}}}let l=Math.max(0,c-o);this.sichtHub+=(l-this.sichtHub)*(1-Math.exp(-t.dt*3.5)),o+=this.sichtHub,e.x=s,e.y=a+o,this.ebenenVerschoben=Math.hypot(e.x-n,e.y-r)}schreibeFahrt(e,t){if(this.von&&(this.fahrtT=Math.min(1,this.fahrtT+e/this.fahrtDauer),this.fahrtT>=1&&(this.von=null,this.kreisAusstehend&&(this.kreisAusstehend=!1,this.kreis={t:0,dauer:6,richtung:this.blickX>.3?-1:1}))),this.kreis&&(this.ruhig?this.kreis=null:(this.kreis.t+=e,this.kreis.t>=this.kreis.dauer&&(this.kreis=null))),this.nach===`seite`&&!this.von){let e=this.seitenWahl;t.zielX*this.seitenWahl>.8&&(e=-this.seitenWahl);for(let n of af(t.s-5,t.s+35))n.art===`steg`&&n.s3>t.s-5&&Math.abs(t.zielX-n.x)>Z.BAND&&Math.sign(e)===Math.sign(n.x)&&(e=-Math.sign(n.x));e!==this.seitenWahl&&(this.seitenWahl=e,this.fahreZu(`seite`,1.1))}!this.von&&!this.kreis&&!this.kreisAusstehend&&this.schritte.length&&(this.halten-=e,this.halten<=0&&this.naechsterSchritt())}mische(e){let t=this.zielWerte(this.nach,e),n=t;if(this.von){let e=nm(this.fahrtT),r=this.von,i=am(t.azimut-r.azimut);Math.abs(Math.abs(i)-180)<1e-6&&(i=180*this.bogenRichtung*(Math.cos(r.azimut*im)>=0?1:-1));let a={...t};for(let n of[`erhebung`,`entfernung`,`drehpunkt`,`tierImBild`,`seitlich`,`blickSeitlich`,`quer`,`hang`,`sprung`,`hinten`,`frei`,`freiGang`])a[n]=r[n]+(t[n]-r[n])*e;a.zoom=r.zoom*(t.zoom/r.zoom)**+e,a.azimut=r.azimut+i*e;let o=Math.sin(Math.PI*e)*Math.min(1,Math.abs(i)/180);a.erhebung+=14*o,a.entfernung*=1+.12*o,n=a}if(this.kreis){let e=nm(this.kreis.t/this.kreis.dauer),t={...n},r=this.kreis.richtung*360*e;t.azimut+=r;let i=Math.sin(Math.PI*e);t.erhebung+=14*i,t.entfernung*=1+.5*i;let a=(1+Math.cos(r*im))/2;t.hinten=n.hinten*a*a,n=t}return n}zugaben(e){let t={entfernung:1,erhebung:0,azimut:0,bildwinkel:1,null:!0,rest:0},n=this.stoss.megasprung;if(n<Yp){this.stoss.megasprung=n+e;let r=n<.35?nm(n/.35):n<Jp?1:1-nm((n-Jp)/.7);t.entfernung*=1+.38*r,t.erhebung+=9*r,t.azimut+=12*r*this.sprungSeite,t.bildwinkel*=1+.04*r,r>0&&(t.null=!1),t.rest=Math.max(t.rest,Yp-this.stoss.megasprung)}let r=this.stoss.anprall;if(r<.4){this.stoss.anprall=r+e;let n=Math.sin(Math.PI*Math.min(r,.4)/.4),i=n*n;t.entfernung*=1-.16*i,t.erhebung-=4*i,i>0&&(t.null=!1),t.rest=Math.max(t.rest,.4-this.stoss.anprall)}let i=this.dauerhaft.turbo;if(i.u=Math.min(1,Math.max(0,i.u+(i.an&&!this.ruhig?e:-e)/.5)),i.u>0){let e=nm(i.u);t.bildwinkel*=1+.12*e,t.entfernung*=1-.14*e,t.erhebung-=4*e,t.null=!1,t.rest=Math.max(t.rest,i.an?1/0:i.u*.5)}let a=this.dauerhaft.sammeln;if(a.u=Math.min(1,Math.max(0,a.u+(a.an&&!this.ruhig?e:-e)/1.5)),a.u>0){let e=nm(a.u);t.bildwinkel*=1-.12*e,t.entfernung*=1-.18*e,t.erhebung-=2*e,t.null=!1,t.rest=Math.max(t.rest,a.an?1/0:a.u*1.5)}return this.ruhig&&(this.stoss.megasprung=99,this.stoss.anprall=99),t}roh(e,t,n,r,i=!1){let a=e.azimut*im,o=e.erhebung*im,s=(Math.tan(84*im/2)/Math.tan(this.basisFov*im/2))**(.6*e.quer),c=e.entfernung*t.gr*(1+(s-1)*(1-e.hinten)),l=e.drehpunkt*t.gr+e.sprung*t.sprungY,u=Math.sin(a)*Math.sin(a),d=e.seitlich*(this.kameraX+(this.tierX-this.kameraX)*e.freiGang*u),f=c*Math.sin(a)*Math.cos(o),p=c*Math.sin(o),m=c*Math.cos(a)*Math.cos(o);if(e.freiGang>0){let t=um(d+f)-d,n=Math.sqrt(Math.max(p*p,c*c-t*t-m*m));f+=(t-f)*e.freiGang,p+=(n-p)*e.freiGang,i&&(this.freiAzWirksam=Math.atan2(f,m)/im,this.freiErWirksam=Math.atan2(p,Math.hypot(f,m))/im)}let h=l+p+t.wippen;n.set(d+f,t.boden+h*t.c-m*t.sn,t.zTier+h*t.sn+m*t.c);let g=this.blickX+(this.tierX-this.blickX)*e.freiGang*u;r.set(d+(g-d)*e.blickSeitlich+f*(1-e.blickSeitlich),t.boden+l*t.c,t.zTier+l*t.sn)}zielen(e,t,n,r,i){let a=t.x-e.x,o=t.y-e.y,s=t.z-e.z,c=Math.hypot(a,o,s)||1,l=Math.hypot(a,s)||1e-6,u=Math.atan2(o,l)+Math.atan((2*n-1)*r);i.set(e.x+Math.cos(u)*a/l*c,e.y+Math.sin(u)*c,e.z+Math.cos(u)*s/l*c)}bisHinten(e){let t;if(this.kreisAusstehend||this.schritte.length)return 1/0;if(this.kreis)t=this.kreis.dauer-this.kreis.t;else if(this.nach!==`hinten`)return 1/0;else t=this.von?(1-this.fahrtT)*this.fahrtDauer:0;if(this.zoomZiel!==1)return 1/0;let n=Math.abs(Math.log(this.zoomJetzt));return n>1e-5&&(t=Math.max(t,Math.log(n/1e-5)/9)),Math.max(t,e)}randAusweichen(e,t,n){if(n<=0)return e.x;let r=t.basis-e.z,i=Math.sign(e.x)||1,a=Math.abs(e.x),o=a;for(let s of t.randQuader(r-6,r+6)){let t=i>0?s.x0:-s.x1;if((i>0?s.x1:-s.x0)<0||t-.3>=a)continue;let c=yd(s.s0),l=yd(s.s1),u=yd(sm(r,s.s0,s.s1)),d=e.y-Math.max(c,l,u),f=e.y-Math.min(c,l,u),p=(1-rm(s.y1+.3,s.y1+.6,d))*(s.y0>.5?rm(s.y0-.6,s.y0-.3,f):1)*(r<s.s0?1-rm(.3,3.3,s.s0-r):r>s.s1?1-rm(.3,2.3,r-s.s1):1)*n;p<=0||(o=Math.min(o,a+(Math.max(0,t-.3)-a)*p))}return i*o}hindernisHoehe(e,t){let n=t.basis-e.z,r=-1/0;for(let i of t.hindernisse(n-6,n+6)){let t=i.laenge/2+.6,a=i.breite/2+.3,o=i.s-n,s=(o>=0?1-rm(t,t+3,o):1-rm(t,t+2,-o))*(1-rm(a,a+.6,Math.abs(Ep[i.bahn]-e.x)));if(s<=0)continue;let c=yd(i.s);r=Math.max(r,c+(i.hoehe*1.04+.25)*s)}return r}};function um(e){let t=Math.abs(e);return t<=Zp?e:Math.sign(e)*(Zp+.5500000000000003*Math.tanh((t-Zp)/.5500000000000003))}function dm(e){let t=new Map,n=new Map,r=e.clone();return fm(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function fm(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)fm(e.children[r],t.children[r],n)}var pm=class extends Ha{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new bm(e)}),this.register(function(e){return new xm(e)}),this.register(function(e){return new Sm(e)}),this.register(function(e){return new jm(e)}),this.register(function(e){return new Mm(e)}),this.register(function(e){return new Nm(e)}),this.register(function(e){return new wm(e)}),this.register(function(e){return new Tm(e)}),this.register(function(e){return new Em(e)}),this.register(function(e){return new Dm(e)}),this.register(function(e){return new ym(e)}),this.register(function(e){return new Om(e)}),this.register(function(e){return new Cm(e)}),this.register(function(e){return new Am(e)}),this.register(function(e){return new km(e)}),this.register(function(e){return new _m(e)}),this.register(function(e){return new Pm(e,gm.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Pm(e,gm.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Fm(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=_o.extractUrlBase(e);a=_o.resolveURL(t,this.path)}else a=_o.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Ga(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Im){try{a[gm.KHR_BINARY_GLTF]=new zm(e)}catch(e){r&&r(e);return}i=JSON.parse(a[gm.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new dh(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case gm.KHR_MATERIALS_UNLIT:a[t]=new vm;break;case gm.KHR_DRACO_MESH_COMPRESSION:a[t]=new Bm(i,this.dracoLoader);break;case gm.KHR_TEXTURE_TRANSFORM:a[t]=new Vm;break;case gm.KHR_MESH_QUANTIZATION:a[t]=new Hm;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function mm(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function hm(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var gm={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},_m=class{constructor(e){this.parser=e,this.name=gm.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Y(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],F);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new go(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new po(s),o.distance=c;break;case`spot`:o=new uo(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),rh(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},vm=class{constructor(){this.name=gm.KHR_MATERIALS_UNLIT}getMaterialType(){return $n}extendParams(e,t,n){let r=[];e.color=new Y(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],F),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,P))}return Promise.all(r)}},ym=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bm=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},xm=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Sm=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_DISPERSION}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Cm=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},wm=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_SHEEN}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Y(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],F)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,P)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Tm=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Em=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_VOLUME}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Y().setRGB(i[0],i[1],i[2],F),Promise.all(r)}},Dm=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_IOR}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Om=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_SPECULAR}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Y().setRGB(i[0],i[1],i[2],F),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,P)),Promise.all(r)}},km=class{constructor(e){this.parser=e,this.name=gm.EXT_MATERIALS_BUMP}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Am=class{constructor(e){this.parser=e,this.name=gm.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return hm(this.parser,e,this.name)===null?null:la}extendMaterialParams(e,t){let n=hm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},jm=class{constructor(e){this.parser=e,this.name=gm.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Mm=class{constructor(e){this.parser=e,this.name=gm.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Nm=class{constructor(e){this.parser=e,this.name=gm.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Pm=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Fm=class{constructor(e){this.name=gm.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Km.TRIANGLES&&e.mode!==Km.TRIANGLE_STRIP&&e.mode!==Km.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new J,n=new K,a=new G,s=new K(1,1,1),c=new Lr(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new kr(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Ln,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new kr(t.array,t.itemSize,t.normalized))}Mt.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Im=`glTF`,Lm=12,Rm={JSON:0x4e4f534a,BIN:5130562},zm=class{constructor(e){this.name=gm.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lm),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Im)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Lm,i=new DataView(e,Lm),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Rm.JSON){let r=new Uint8Array(e,Lm+a,t);this.content=n.decode(r)}else if(r===Rm.BIN){let n=Lm+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Bm=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=gm.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Zm[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Zm[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=qm[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,F,n)})})}},Vm=class{constructor(){this.name=gm.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hm=class{constructor(){this.name=gm.KHR_MESH_QUANTIZATION}},Um=class extends va{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Wm=new G,Gm=class extends Um{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Wm.fromArray(i).normalize().toArray(i),i}},Km={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qm={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jm={9728:r,9729:o,9984:i,9985:s,9986:a,9987:c},Ym={33071:t,33648:n,10497:e},Xm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zm={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Qm={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},$m={CUBICSPLINE:void 0,LINEAR:D,STEP:E},eh={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function th(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ca({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function nh(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function rh(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ih(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function ah(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function oh(e){let t,n=e.extensions&&e.extensions[gm.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+sh(n.attributes):e.indices+`:`+sh(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+sh(e.targets[n]);return t}function sh(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function ch(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function lh(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var uh=new J,dh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Ja(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new yo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ga(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return nh(i,a,r),rh(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gm.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(_o.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Xm[r.type],t=qm[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Sn(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Xm[r.type],o=qm[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Rn(f,u/s),t.cache.add(n,c)),p=new Vn(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Sn(f,a,d);if(r.sparse!==void 0){let t=Xm.SCALAR,n=qm[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Sn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Jm[n.magFilter]||1006,t.minFilter=Jm[n.minFilter]||1008,t.wrapS=Ym[n.wrapS]||1e3,t.wrapT=Ym[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new et(e);t.needsUpdate=!0,n(t)}),t.load(_o.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),rh(e,a),e.userData.mimeType=a.mimeType||lh(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[gm.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[gm.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[gm.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ii,qn.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Wr,qn.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ca}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[gm.KHR_MATERIALS_UNLIT]){let e=r[gm.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Y(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],F),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,P)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||eh.OPAQUE;if(l===eh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===eh.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==$n&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==$n&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==$n){let e=i.emissiveFactor;o.emissive=new Y().setRGB(e[0],e[1],e[2],F)}return i.emissiveTexture!==void 0&&a!==$n&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,P)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),rh(n,i),t.associations.set(n,{materials:e}),i.extensions&&nh(r,n,i),n})}createUniqueName(e){let t=Ro.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[gm.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return ph(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=oh(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[gm.KHR_DRACO_MESH_COMPRESSION]?i(o):ph(new Ln,o,t),o.mode===Km.TRIANGLE_STRIP?e=e.then(e=>Vf(e,1)):o.mode===Km.TRIANGLE_FAN&&(e=e.then(e=>Vf(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?th(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Km.TRIANGLES||u.mode===Km.TRIANGLE_STRIP||u.mode===Km.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Cr(l,f):new dr(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Km.LINES)d=new ni(l,f);else if(u.mode===Km.LINE_STRIP)d=new Qr(l,f);else if(u.mode===Km.LINE_LOOP)d=new ri(l,f);else if(u.mode===Km.POINTS)d=new li(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&ah(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),rh(d,i),u.extensions&&nh(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&nh(r,c[0],i),c[0];let l=new Nt;i.extensions&&nh(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new co(U.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new mo(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rh(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new J;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Or(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Ia(i,void 0,l);return rh(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,uh)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new K().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new wr:t.length>1?new Nt:t.length===1?t[0]:new Mt,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),rh(o,i),i.extensions&&nh(n,o,i),i.matrix!==void 0){let e=new J;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Nt;n.name&&(i.name=r.createUniqueName(n.name)),rh(i,n),n.extensions&&nh(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(dm(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof qn||e instanceof et)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Qm[i.path]===Qm.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Qm[i.path]){case Qm.weights:l=ja;break;case Qm.rotation:l=Na;break;case Qm.translation:case Qm.scale:l=Fa;break;default:l=n.itemSize===1?ja:Fa}let u=r.interpolation===void 0?D:$m[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Qm[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=ch(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Na?Gm:Um)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fh(e,t,n){let r=t.attributes,i=new rn;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new K(t[0],t[1],t[2]),new K(a[0],a[1],a[2])),e.normalized){let t=ch(qm[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new K,t=new K;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=ch(qm[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new kn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function ph(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Zm[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return We.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`),rh(e,t),fh(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:ih(e,t.targets,n)})}var mh=`baum.baum_tripo.betonsperre.betonsperre_tripo.container.container_tripo.faesser.faesser_tripo.halle.halle_tripo.hund_idol.hund_idol2.hund_meshy.kabeltrommel.kabeltrommel_tripo.katze_idol.katze_idol2.kisten.kisten_tripo.lieferwagen.lieferwagen_rodin.lieferwagen_tripo.muellcontainer.muellcontainer_tripo.napf.napf_tripo.paletten.paletten_tripo.reifen.reifen_tripo.schuppen.schuppen_tripo.wohnblock.wohnblock_tripo`.split(`.`),hh=`baum.baum_tripo.betonsperre.betonsperre_tripo.container.container_tripo.faesser.faesser_tripo.halle_tripo.hund_meshy.kabeltrommel.kabeltrommel_tripo.kisten.kisten_tripo.lieferwagen.lieferwagen_tripo.muellcontainer.muellcontainer_tripo.napf_tripo.paletten.paletten_tripo.reifen.reifen_tripo.schuppen.schuppen_tripo.wohnblock.wohnblock_tripo`.split(`.`),gh=`baum.baum_tripo.betonsperre.betonsperre_tripo.container.container_tripo.faesser.faesser_tripo.halle.halle_tripo.hund_idol.hund_idol2.hund_meshy.kabeltrommel.kabeltrommel_tripo.katze_idol.katze_idol2.kisten.kisten_tripo.lieferwagen.lieferwagen_tripo.muellcontainer.muellcontainer_tripo.napf.napf_tripo.paletten.paletten_tripo.reifen.reifen_tripo.schuppen.schuppen_tripo.wohnblock.wohnblock_tripo`.split(`.`),_h={baum:{normal:732662,max:2260588},baum_tripo:{normal:486533,max:970668},betonsperre:{normal:246769,max:0xfbfdf},betonsperre_tripo:{normal:267031,max:603350},container:{normal:454280,max:1263606},container_tripo:{normal:525787,max:990886},faesser:{normal:378826,max:1256610},faesser_tripo:{normal:352115,max:0xf8a1a},halle:{normal:1115833,max:2665611},halle_tripo:{normal:631037,max:1356846},hund_idol:{normal:2165812,max:2527431},hund_idol2:{normal:2524268,max:2862388},hund_meshy:{normal:630315,max:1776337},kabeltrommel:{normal:589407,max:1792861},kabeltrommel_tripo:{normal:349646,max:809343},katze_idol:{normal:2086472,max:2444017},katze_idol2:{normal:2500561,max:2820542},kisten:{normal:519819,max:1887277},kisten_tripo:{normal:512126,max:1216501},lieferwagen:{normal:775275,max:1753541},lieferwagen_rodin:{normal:2529848,max:0},lieferwagen_tripo:{normal:461724,max:882213},muellcontainer:{normal:420895,max:1382983},muellcontainer_tripo:{normal:287137,max:675412},napf:{normal:374474,max:1619130},napf_tripo:{normal:147690,max:642329},paletten:{normal:634453,max:1758259},paletten_tripo:{normal:297487,max:608332},reifen:{normal:614823,max:1783349},reifen_tripo:{normal:276894,max:675831},schuppen:{normal:873211,max:2205535},schuppen_tripo:{normal:582234,max:983939},wohnblock:{normal:679397,max:1952427},wohnblock_tripo:{normal:516533,max:1109616}},vh=new Ja,yh=new pm,bh=8;function xh(e){bh=e}function Sh(){return bh}var Ch=new Map;function wh(t,n={}){let r=t+JSON.stringify(n),i=Ch.get(r);return i||(i=vh.loadAsync(`./texturen/${t}.webp`).then(r=>(r.colorSpace=n.farbe===!1?``:P,n.kacheln&&(r.wrapS=e,r.wrapT=e),r.generateMipmaps=!0,r.minFilter=c,r.magFilter=o,r.anisotropy=n.aniso===!1?1:bh,r.name=t,r)),Ch.set(r,i)),i}var Th=new WeakMap,Eh=null;function Dh(e){let t=e.image,n=Th.get(t);if(n)return n.clone();Eh??=document.createElement(`canvas`),Eh.width=8,Eh.height=8;let r=Eh.getContext(`2d`,{willReadFrequently:!0}),i=new Y(.5,.5,.5);if(r&&t)try{r.clearRect(0,0,8,8),r.drawImage(t,0,0,8,8);let e=r.getImageData(0,0,8,8).data,n=0,a=0,o=0,s=0;for(let t=0;t<e.length;t+=4)e[t+3]/255<.3||(n+=e[t],a+=e[t+1],o+=e[t+2],s++);s>0&&i.setRGB(n/s/255,a/s/255,o/s/255,P)}catch{}return Th.set(t,i),i.clone()}var Oh=[],kh=[],Ah=!0;function jh(e){if(Oh.some(t=>t.m===e))return;let t=e.color.clone(),n=e.map?t.clone().multiply(Dh(e.map)):t.clone();Oh.push({m:e,map:e.map,normalMap:e.normalMap,roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,aoMap:e.aoMap,farbe:t,flach:n}),Ah||Nh(Oh[Oh.length-1],!1)}function Mh(e){kh.push(e),e(Ah)}function Nh(e,t){let n=e.m;n.map=t?e.map:null,n.normalMap=t?e.normalMap:null,n.roughnessMap=t?e.roughnessMap:null,n.metalnessMap=t?e.metalnessMap:null,n.aoMap=t?e.aoMap:null,n.color.copy(t?e.farbe:e.flach),n.needsUpdate=!0}function Ph(e,t,n,r){let i=Oh.find(t=>t.m===e);i&&(t&&(i.map=t),n&&(i.normalMap=n),r&&(i.roughnessMap=r)),Ah&&(t&&(e.map=t),n&&(e.normalMap=n),r&&(e.roughnessMap=r),e.needsUpdate=!0)}function Fh(e){Ah=e;for(let t of Oh)Nh(t,e);for(let t of kh)t(e)}function Ih(){return Ah}var Lh=`neu`;function Rh(e){Lh=e}function zh(e,t=Lh){return t===`alt`||!Rf.includes(e)||!Hh.has(e+`_tripo`)||t===`neu`&&If[e].tripo?.aus?e:e+`_tripo`}function Bh(e){return e.datei.endsWith(`_tripo`)&&e.name!==`wohnblock`}async function Vh(e){if(!Bh(e))return null;try{let t=await yh.loadAsync(`./modelle/${e.datei}/${e.datei}_nah.gltf`);t.scene.updateMatrixWorld(!0);let n=null;if(t.scene.traverse(e=>{!n&&e.isMesh&&(n=e)}),!n)return null;let r=n;return{geometrie:r.geometry,basis:e.ohneKnoten.clone().multiply(r.matrixWorld)}}catch(t){return console.warn(`Grafikdemo: Nahstufe von ${e.datei} ließ sich nicht laden`,t),null}}var Hh=new Set(mh),Uh=new Set(hh),Wh=new Set(gh);async function Gh(t){let n=zh(t);if(!Wh.has(n))return null;try{let t=await fetch(`./modelle/${n}/${n}_max.gltf`);if(!t.ok)return null;let r=await t.json(),i=e=>{if(!e)return null;let t=r.textures[e.index],n=t?.extensions?.EXT_texture_webp?.source??t?.source,i=n===void 0?null:r.images[n]?.uri;return i&&i.endsWith(`_max.webp`)?i:null},a=r.materials[0],o=async(t,r)=>{if(!t)return null;let i=await vh.loadAsync(`./modelle/${n}/${t}`);return i.flipY=!1,i.wrapS=e,i.wrapT=e,i.colorSpace=r?P:``,i.anisotropy=bh,i.minFilter=c,i},[s,l]=await Promise.all([o(i(a?.pbrMetallicRoughness?.baseColorTexture),!0),o(i(a?.normalTexture),!1)]);return{map:s,normalMap:l}}catch(e){return console.warn(`Grafikdemo: Bilder "maximal" für ${n} ließen sich nicht laden`,e),null}}var Kh=!1;function qh(){if(Kh)return;Kh=!0;let e=Object.keys(If).filter(e=>!Hh.has(e));e.length&&console.info(`Grafikdemo: Diese Modelle fehlen noch und werden ausgelassen: ${e.join(`, `)}`)}async function Jh(e,t=Lh,n=!1){qh();let r=zh(e,t);if(!Hh.has(r))return null;let i=If[e],a=n&&i.nurFern===!0&&Uh.has(r),o=r===e?i:{...i,...i.tripo};try{let n=await yh.loadAsync(`./modelle/${r}/${r}${a?`_fern`:``}.gltf`);n.scene.updateMatrixWorld(!0);let i=null;if(n.scene.traverse(e=>{!i&&e.isMesh&&(i=e)}),!i)return null;let s=i,c=s.geometry,l=Array.isArray(s.material)?s.material[0]:s.material;if(a&&!l.map)return Jh(e,t,!1);let u=s.matrixWorld.clone();c.computeBoundingBox();let d=c.boundingBox.clone().applyMatrix4(u),f=d.max.y-d.min.y,p=o.hoehe/f,m=d.getCenter(new K),h=new J().makeRotationY(o.drehung*Math.PI/180).multiply(new J().makeScale(p,p,p)).multiply(new J().makeTranslation(-m.x,-d.min.y,-m.z)).multiply(u),g=d.getSize(new K).multiplyScalar(p);Math.abs(o.drehung%180)===90&&g.set(g.z,g.y,g.x),Zh(l);let _=null;if(Uh.has(r)&&!a){let e=await yh.loadAsync(`./modelle/${r}/${r}_fern.gltf`);e.scene.updateMatrixWorld(!0);let t=null;if(e.scene.traverse(e=>{!t&&e.isMesh&&(t=e)}),t){let e=t,n=h.clone().multiply(u.clone().invert()).multiply(e.matrixWorld),r=Array.isArray(e.material)?e.material[0]:e.material,i=r?.isMeshStandardMaterial&&r.map?r:null;i&&Zh(i),_={geometrie:e.geometry,basis:n,material:i}}}return{name:e,geometrie:c,material:l,basis:h,groesse:g,fern:_,datei:r,ohneKnoten:h.clone().multiply(u.clone().invert())}}catch(t){return console.warn(`Grafikdemo: Modell ${e} ließ sich nicht laden`,t),null}}async function Yh(e){if(qh(),!Hh.has(e))return null;try{let t=await yh.loadAsync(`./modelle/${e}/${e}.gltf`);return t.scene.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0,t.frustumCulled=!1,t.material=Xh(t.material),Zh(t.material))}),{name:e,szene:t.scene,clips:t.animations}}catch(t){return console.warn(`Grafikdemo: Tier ${e} ließ sich nicht laden`,t),null}}function Xh(e){if(!e.isMeshStandardMaterial)return e;let t=new la;ca.prototype.copy.call(t,e),t.defines={STANDARD:``,PHYSICAL:``},t.sheen=1,t.sheenRoughness=.55;let n=e.map?Dh(e.map):e.color.clone();return t.sheenColor.copy(n).lerp(new Y(1,.92,.8),.45).multiplyScalar(.9),t.name=e.name,t}function Zh(e){let t=e;if(t.isMeshStandardMaterial){for(let e of[t.map,t.normalMap,t.roughnessMap,t.metalnessMap,t.aoMap])e&&(e.anisotropy=bh,e.minFilter=c);$h(t),jh(t)}}var Qh=`64.0`;function $h(e){let t=e.userData;if(t.__ausgabeSchutz)return;t.__ausgabeSchutz=!0;let n=e.onBeforeCompile,r=Object.prototype.hasOwnProperty.call(e,`customProgramCacheKey`),i=e.customProgramCacheKey;e.onBeforeCompile=(t,r)=>{n.call(e,t,r),t.fragmentShader=t.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
      {
        vec3 c = gl_FragColor.rgb;
        // NaN: jeder Vergleich ist falsch; Unendlich: über jeder Grenze
        bool gut = all(greaterThanEqual(c, vec3(-1e20))) && all(lessThanEqual(c, vec3(1e20)));
        gl_FragColor.rgb = gut ? clamp(c, 0.0, ${Qh}) : vec3(0.0);
        float a = gl_FragColor.a;
        gl_FragColor.a = (a >= 0.0 && a <= 1.0) ? a : 1.0;
      }`)},e.customProgramCacheKey=()=>(r?i.call(e):n.toString())+`|schutz-v1`,e.needsUpdate=!0}var eg=64;function tg(e,t){let n=[];e.traverse(e=>{e.isBone&&n.push(e)});let r=n.length;if(r<8)return null;let i=new Map;n.forEach((e,t)=>i.set(e,t));let a=new Int16Array(r).fill(-1),o=n.map(()=>[]);n.forEach((e,t)=>{let n=e.parent;n&&i.has(n)&&(a[t]=i.get(n),o[a[t]].push(t))});let s=n.map((e,t)=>{let n=0;for(let e=a[t];e>=0;e=a[e])n++;return n}),c=n.map(e=>e.quaternion.clone()),l=n.map(e=>e.position.clone()),u=n.map(e=>e.scale.clone());e.updateMatrixWorld(!0);let d=new J().copy(e.matrixWorld).invert(),f=new J,p=(e,t)=>t.setFromMatrixPosition(f.multiplyMatrices(d,e.matrixWorld)),m=n.map(e=>p(e,new K)),h=n.map((e,t)=>{let n=new G;return a[t]<0&&e.parent&&(f.multiplyMatrices(d,e.parent.matrixWorld),f.decompose(new K,n,new K)),n}),g=new Vo(e),_=g.clipAction(t);_.play();let v=[],y=new G,b=[];for(let r=0;r<eg;r++)g.setTime(t.duration*r/eg),e.updateMatrixWorld(!0),v.push(n.map(e=>p(e,new K))),b.push(n.map(e=>new J().multiplyMatrices(d,e.matrixWorld)));_.stop(),g.uncacheRoot(e),n.forEach((e,t)=>{e.quaternion.copy(c[t]),e.position.copy(l[t]),e.scale.copy(u[t])}),e.updateMatrixWorld(!0);let x=n.map((e,t)=>t).filter(e=>o[e].length===0);if(x.length<4)return null;let S=e=>Math.min(m[e].y,...v.map(t=>t[e].y)),C=x.map(e=>[S(e),e]).sort((e,t)=>e[0]-t[0]).slice(0,4).map(e=>e[1]),w=(e,t)=>{for(;s[e]>s[t];)e=a[e];for(;s[t]>s[e];)t=a[t];for(;e!==t;)if(e=a[e],t=a[t],e<0||t<0)return-1;return e},[T,E,D,O]=C,k=[[T,E,D,O],[T,D,E,O],[T,O,E,D]],A=k[0],j=-1/0;for(let e of k){let t=w(e[0],e[1]),n=w(e[2],e[3]);if(t<0||n<0)continue;let r=m[e[0]].clone().add(m[e[1]]).multiplyScalar(.5),i=m[e[2]].clone().add(m[e[3]]).multiplyScalar(.5),a=s[t]+s[n]+.01*Math.hypot(r.x-i.x,r.z-i.z);a>j&&(j=a,A=e)}let M=w(A[0],A[1]),N=w(A[2],A[3]),P=[A[0],A[1]],F=[A[2],A[3]],I=new K(m[N].x-m[M].x,0,m[N].z-m[M].z);I.length()<1e-4&&I.set((m[F[0]].x+m[F[1]].x-m[P[0]].x-m[P[1]].x)/2,0,(m[F[0]].z+m[F[1]].z-m[P[0]].z-m[P[1]].z)/2),I.normalize();let L=e=>{let t=0;for(let n of e){let e=v.map(e=>e[n].y),r=Math.min(...e),i=Math.max(...e),a=r+Math.max(.004,.15*(i-r));for(let r=0;r<eg;r++){let i=(r+1)%eg;e[r]<=a&&e[i]<=a&&(t+=(v[i][n].x-v[r][n].x)*I.x+(v[i][n].z-v[r][n].z)*I.z)}}return t},ee=L(P),R=L(F),te=ee*R>0&&Math.min(Math.abs(ee),Math.abs(R))>.25*Math.max(Math.abs(ee),Math.abs(R)),ne=(te?ee+R>0:I.z>0)?I.clone().negate():I.clone(),re=te?`Füße am Boden`:`Annahme „Modell schaut nach −Z“ (Füße uneinig)`,ie=new K(0,1,0),ae=new K().crossVectors(ne,ie).normalize(),oe=e=>e.x*ne.x+e.z*ne.z,se=e=>-(e.x*ae.x+e.z*ae.z);oe(m[M])>oe(m[N])&&([M,N]=[N,M],[P,F]=[F,P]);let ce=M,z=N,B=Math.max(.001,oe(m[z])-oe(m[ce])),le=w(ce,z),ue=[];for(let e=ce;e!==le&&e>=0;e=a[e])ue.push(e);let de=[];for(let e=z;e!==le&&e>=0;e=a[e])de.push(e);let fe=[],pe=[];for(let e of ue)fe.push(e),pe.push(-1);for(let e of de.reverse())fe.push(e),pe.push(1);let me=new Set([le,...ue,...de]),he=new Set;for(let e=le;e>=0;e=a[e])he.add(e);let ge=(e,t)=>{let n=[];for(let r=e;r!==t&&r>=0;r=a[r])n.push(r);return n.reverse()},_e=new Set,V=(e,t,n,r)=>{let i=ge(e,t);i.forEach(e=>_e.add(e));let a=se(m[e].clone().sub(m[t])),o=se(m[r].clone().sub(m[t])),s=a===o?a>0:a>o,c=0;for(let e=1;e<i.length;e++)c+=m[i[e]].distanceTo(m[i[e-1]]);return{name:(n?`v`:`h`)+(s?`l`:`r`),idx:i,vorn:n,links:s,laenge:c,laengs:oe(m[i[0]]),beugung:rg(i.map(e=>m[e]),oe)}},ve=V(F[0],z,!0,F[1]),ye=V(F[1],z,!0,F[0]),be=V(P[0],ce,!1,P[1]),xe=V(P[1],ce,!1,P[0]),Se=ve.links?ve:ye,Ce=ve.links?ye:ve,we=be.links?be:xe,Te=be.links?xe:be,Ee=e=>{let t=[],n=[e];for(;n.length;){let e=n.pop();t.push(e),n.push(...o[e])}return t},De=[];for(let e=0;e<r;e++){let t=a[e];t<0||me.has(e)||he.has(e)||_e.has(e)||(me.has(t)||he.has(t))&&De.push(e)}let Oe=e=>{let t=0;for(let n of Ee(e))t=Math.max(t,m[n].distanceTo(m[e]));return t},ke=e=>{let t=[e],n=e;for(;o[n].length;){let e=o[n][0],r=-1;for(let t of o[n]){let i=Oe(t)+m[t].distanceTo(m[n]);i>r&&(r=i,e=t)}n=e,t.push(n)}return t},Ae=-1,je=.1*B,Me=-1,Ne=.1*B;for(let e of De){let t=Ee(e),n=Math.max(...t.map(e=>oe(m[e])-oe(m[z])));n>je&&(je=n,Ae=e)}for(let e of De){if(e===Ae)continue;let t=Ee(e),n=Math.max(...t.map(e=>oe(m[ce])-oe(m[e])));n>Ne&&(Ne=n,Me=e)}let Pe=[],H=-1,Fe=[];if(Ae>=0){let e=[Ae],t=Ae;for(;;){let n=o[t];if(!n.length)break;if(n.length>=2){let e=[];for(let r=0;r<n.length;r++)for(let i=r+1;i<n.length;i++){let a=n[r],o=n[i],s=se(m[a].clone().sub(m[t])),c=se(m[o].clone().sub(m[t])),l=m[a].y>m[t].y&&m[o].y>m[t].y,u=Math.min(Math.abs(s),Math.abs(c))>.02*B;s*c<0&&l&&u&&Math.abs(m[a].y-m[o].y)<.15*B&&e.push([a,o])}if(e.length){for(let t of e[0])Fe.push(ke(t));H=t;break}}let r=n[0],i=-1;for(let e of n){let n=Oe(e)+m[e].distanceTo(m[t]);n>i&&(i=n,r=e)}t=r,e.push(t)}H<0&&(H=e.length>=2?e[e.length-2]:e[0]),Pe=e.slice(0,e.indexOf(H))}let Ie=Me>=0?ke(Me):[],Le=n.map(()=>new G(0,0,0,0));{let e=new K,t=new K,i=n.map(()=>new G);for(let n=0;n<eg;n++)for(let a=0;a<r;a++){b[n][a].decompose(e,y,t),n===0&&i[a].copy(y);let r=i[a].dot(y)<0?-1:1,o=Le[a];o.set(o.x+y.x*r,o.y+y.y*r,o.z+y.z*r,o.w+y.w*r)}for(let e of Le)e.normalize()}let U=a.indexOf(-1),{abdruck:W,aufsetzen:Re}=ig(v,[Se,Ce],[we,Te],ne),ze=[Se,Ce,we,Te].map(e=>e.idx[e.idx.length-1]),q=new Float32Array(eg);for(let e=0;e<eg;e++)q[e]=Math.min(...ze.map(t=>v[e][t].y));let Be=e=>n[e]?.name??`–`,Ve=[`vorn (Modell) ${ne.toArray().map(e=>e.toFixed(2)).join(` `)} nach ${re} · Becken ${Be(ce)} · Schulter ${Be(z)} · Rumpf ${B.toFixed(3)}`,`Wirbelsäule (gebogen): ${fe.map((e,t)=>`${Be(e)}${pe[t]>0?``:`(hinten)`}`).join(` → `)}`,`Hals: ${Pe.map(Be).join(` → `)||`–`} · Kopf: ${Be(H)}`,`Ohren: ${Fe.length?Fe.map(e=>e.map(Be).join(`→`)).join(` | `):`keine erkannt`}`,`Rute: ${Ie.map(Be).join(` → `)||`–`}`,...[Se,Ce,we,Te].map(e=>`Bein ${e.name}: ${e.idx.map(Be).join(` → `)} (Länge ${e.laenge.toFixed(3)}, Beugung bis ${e.beugung.verkuerzung[e.beugung.schritte-1].toFixed(3)})`),`Laufschleife: Abdruck hinten bei Phase ${W.toFixed(3)}, Aufsetzen vorn bei ${Re.toFixed(3)}`];return{knochen:n,eltern:a,basis:h,ruhe:c,ruhePos:l,vorn:ne,rechts:ae,oben:ie,wirbel:fe,wirbelVorz:pe,hals:Pe,kopf:H,ohren:Fe,rute:Ie,beine:{vl:Se,vr:Ce,hl:we,hr:Te},rumpf:B,abdruck:W,aufsetzen:Re,mittel:Le,wurzel:U,pfoten:ze,pfotenTief:q,bericht:Ve}}function ng(e,t,n){let r=n.knochen.map(e=>[e.position.clone(),e.quaternion.clone(),e.scale.clone()]);e.updateMatrixWorld(!0);let i=new J().copy(e.matrixWorld).invert(),a=new J,o=new K,s=new Vo(e),c=s.clipAction(t);c.play();let l=new Float32Array(eg);for(let r=0;r<eg;r++){s.setTime(t.duration*r/eg),e.updateMatrixWorld(!0);let c=1/0;for(let e of n.pfoten)c=Math.min(c,o.setFromMatrixPosition(a.multiplyMatrices(i,n.knochen[e].matrixWorld)).y);l[r]=c}return c.stop(),s.uncacheRoot(e),n.knochen.forEach((e,t)=>{e.position.copy(r[t][0]),e.quaternion.copy(r[t][1]),e.scale.copy(r[t][2])}),e.updateMatrixWorld(!0),l}function rg(e,t){let n=e.length,r=-.3,i=[];for(let r=0;r<n-1;r++)i.push({x:t(e[r+1])-t(e[r]),y:e[r+1].y-e[r].y});let a=i.map(e=>Math.hypot(e.x,e.y)),o=Math.max(...a,1e-6),s=new Float32Array(n),c=-1;for(let e=1;e<n-1;e++){let t=i[e-1],n=i[e],r=a[e-1],l=a[e];if(r<.25*o||l<.25*o){s[e]=0;continue}let u=(t.x*n.y-t.y*n.x)/(r*l),d=Math.abs(u)<Math.sin(6*Math.PI/180)?-c:Math.sign(u);s[e]=d,c=d}let l=new Float32Array(31*n),u=new Float32Array(31),d=i.reduce((e,t)=>e+t.x,0),f=i.reduce((e,t)=>e+t.y,0),p=(e,t)=>{let r=e,a=0,o=0;for(let e=0;e<n-1;e++){e>0&&(r+=s[e]*t);let n=Math.cos(r),c=Math.sin(r);a+=i[e].x*n-i[e].y*c,o+=i[e].x*c+i[e].y*n}return{x:a,y:o}};for(let e=0;e<31;e++){let t=r+1.5*e/30,i=-1.6,a=1.6,o=e=>p(e,t).x-d,c=o(i);for(let e=0;e<40;e++){let e=(i+a)/2,t=o(e);Math.sign(t)===Math.sign(c)?(i=e,c=t):a=e}let m=(i+a)/2;l[e*n]=m;for(let r=1;r<n-1;r++)l[e*n+r]=s[r]*t;u[e]=p(m,t).y-f}return{kMin:r,kMax:1.2,schritte:31,winkel:l,verkuerzung:u}}function ig(e,t,n,r){let i=e=>e.x*r.x+e.z*r.z,a=e=>e.idx[e.idx.length-1],o=t=>{let n=a(t),r=e.map(e=>e[n].y),i=Math.min(...r)+Math.max(.006,.06*t.laenge);return r.map(e=>e<=i)},s=t.map(o),c=n.map(o),l=e=>s.some(t=>t[e%eg]),u=e=>c.some(t=>t[e%eg]),d=r=>{let o=e[r%eg];return t.reduce((e,t)=>e+i(o[a(t)]),0)/t.length-n.reduce((e,t)=>e+i(o[a(t)]),0)/n.length},f=-1;for(let e=0;e<eg;e++)l(e)&&!l(e+1)&&(f=e+1);if(f<0)return{abdruck:.85,aufsetzen:.12};let p=-1/0,m={abdruck:.85,aufsetzen:.12};for(let e=f;e<f+eg;){if(l(e)){e++;continue}let t=e;for(;!l(t)&&t<e+eg;)t++;let n=e;for(let r=e;r<t;r++)u(r)&&(n=r+1);let r=0,i=0;for(let e=n;e<t;e++)r+=d(e),i++;let a=i?r/i:d(e)-1;a>p&&t>e&&(p=a,m={abdruck:(i?n:e)%eg/eg,aufsetzen:t%eg/eg}),e=t}return m}var ag=e=>e?.userData?.veto??{},og=.78,sg=1.15,cg=.12,lg=.32,ug=2.2,dg=.7,fg=1.2,pg=.4,mg=1.6,hg=2.5,gg=.6,_g=2.3,vg=1.25,yg=.2,bg=.36,xg=4.5,Sg=.25,Cg=.7,wg=.25,Tg=.14,Eg=.3,Dg=.35,Og=[`lauf`,`sprung`,`ducken`,`bahn_links`,`bahn_rechts`,`start`,`stehen`,`bergauf`,`bergab`,`rolle_links`,`rolle_rechts`,`megasprung`,`sprung_mega`,`turbo`,`bremsen`,`sammeln`,`draengen`],kg=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Ag=(e,t)=>e<=0?0:(e/t)**2*Math.exp(2*(1-e/t)),jg=(e,t,n)=>Math.min(n,Math.max(t,e)),Mg=class{omega;daempfung;grenze;w=0;v=0;constructor(e,t,n=1.2){this.omega=e,this.daempfung=t,this.grenze=n}schritt(e,t,n){let r=e;for(;r>1e-6;){let e=Math.min(r,1/120);r-=e;let i=-this.omega*this.omega*(this.w-t)-2*this.daempfung*this.omega*this.v+n;this.v+=i*e,this.w+=this.v*e}return this.grenze*Math.tanh(this.w/this.grenze)}null(){this.w=0,this.v=0}};function Ng(e){let t=e,n=t._bindings,r=t._accuIndex;if(!n||r===void 0)return;let i=t._nActiveBindings??n.length;for(let e=0;e<i;e++){let t=n[e];t.binding.setValue(t.buffer,r*t.valueSize+t.valueSize)}}var Pg=class{gruppe=new Nt;kipp=new Nt;huelle=new Nt;modell=null;mixer=null;lauf=[];geh=null;steh=null;laufClip=null;gehClip=null;stehClip=null;skelett=null;kennwerte=null;neu=!1;duckAkt=null;sprungAkt=[];sprungT=[99,99];sprungAktiv=0;sprungDaten={abheben:cg,aufsetzen:.9,ende:1.2,anschluss:0};schrittlaenge=0;duckTief=null;rolleAkt=[null,null];rolleT=99;rolleR=-1;rolleDaten={ende:gg,anschluss:0,aufkommen:.48};megaAkt=null;megaT=99;megaAuf=!1;megaBT=0;megaVersatz=0;megaDaten={abheben:yg,aufsetzen:1.45,ende:1.9,anschluss:0};megaLuft=!1;turboAkt=null;turboAn=!1;turboLin=0;turboSchritt=0;turboTief=null;sammelAkt=null;sammelAn=!1;sammelLin=0;sammelTief=null;bremsAkt=null;bremsT=99;bremsEnde=Cg;draengT=99;draengR=1;rolleW=0;netz=null;bildNr=0;obenBild=-1;obenWert=0;x=0;xTempo=0;xBeschl=0;zielX=0;wechselDauer=lg;kurve={p0:0,v0:0,a0:0,c3:0,c4:0,c5:0,h:0,T:1,t:1};querF=0;querVorF=0;y=0;yOhne=0;springt=!1;anhebung=0;zeitFaktor=1;phase=0;steigung=0;duckt=!1;pruefwerte={soll:0,ist:0};laufTempo=9;letzteRate=1;skala=1;hoehe=.6;mitteHoehe=.3;mitteLaengs=0;laufZeit=[0,0];haupt=0;blende=0;gehZeit=0;stehZeit=0;gw={steh:0,geh:0,lauf:1};stufe=0;sprungZeit=0;flug={vNat:5,vLangsam:.1,rho:.05,weg:.3};landZeit=99;neigungFlugEnde=0;duckZeit=99;anlaufZeit=99;stehModus=!1;umsehZeit=0;steigungF=0;hangSchnell=!1;get haltungSteigung(){return this.steigungF}freudeZeit=99;ruteNick=new Mg(7,.6,.55);ruteSeite=new Mg(6.5,.65,.5);ohr=new Mg(9,.55,.7);hVorher=0;vVorher=0;aVert=0;aQuer=0;erstesBild=!0;wm=[];zusatz=[];aktiv=new Uint8Array;q1=new G;q2=new G;q3=new G;v1=new K;mInv=new J;beinSchwung=new Float32Array(4);beinBeuge=new Float32Array(4);beine=[];constructor(){this.gruppe.add(this.kipp),this.kipp.add(this.huelle)}setze(e,t){let n=this.modell!==null;this.modell&&this.huelle.remove(this.modell),this.mixer?.stopAllAction(),this.laufTempo=t;let r=If[e.name];this.modell=e.szene,e.szene.removeFromParent(),e.szene.updateMatrixWorld(!0);let i=new rn().setFromObject(e.szene,!0),a=i.max.y-i.min.y,o=r.hoehe/a;this.skala=o,this.hoehe=r.hoehe,this.huelle.scale.setScalar(o),this.mixer=new Vo(e.szene);let s=e.clips.find(e=>e.name===`galopp`),c=e.clips.find(e=>e.name===`ducken`),l=e.clips.find(e=>e.name===`sprung`),u=new URLSearchParams(location.search),d=u.get(`fassung`)??u.get(`bewegung`);this.neu=d!==`alt`&&!!s&&!!c&&!!l;let f=(this.neu?s:void 0)??e.clips.find(e=>e.name===`run`)??e.clips.find(e=>e.name===`walk`)??e.clips[0];this.laufClip=f,this.schrittlaenge=this.neu?ag(s).schrittlaenge??0:0,this.gehClip=e.clips.find(e=>e.name===`walk`)??null,this.stehClip=e.clips.find(e=>e.name===`idle`)??null,this.skelett=tg(e.szene,f);let p=this.skelett;this.duckTief=this.neu&&p&&c?ng(e.szene,c,p):null;let m=t=>this.neu?e.clips.find(e=>e.name===t):void 0,h=m(`rolle_links`),g=m(`rolle_rechts`),_=m(`megasprung`),v=m(`turbo`),y=m(`bremsen`),b=m(`sammeln`);this.turboTief=p&&v?ng(e.szene,v,p):null,this.sammelTief=p&&b?ng(e.szene,b,p):null,this.netz=null,e.szene.traverse(e=>{e.isSkinnedMesh&&!this.netz&&(this.netz=e)}),this.beine=p?[p.beine.vl,p.beine.vr,p.beine.hl,p.beine.hr]:[],this.kennwerte=this.vermesse(e,f,o),this.letzteRate=this.laufRate(t),this.huelle.add(e.szene),this.mitteLaengs=p?(p.beine.vl.laengs+p.beine.hl.laengs)/2*o:0,this.mitteHoehe=.55*r.hoehe,this.huelle.rotation.y=-this.kennwerte.schraeg*Math.PI/180,this.lauf=[this.mixer.clipAction(f),this.mixer.clipAction(f.clone())];for(let e of this.lauf)e.setLoop(T,1/0),e.timeScale=0,e.play();if(this.geh=this.gehClip?this.mixer.clipAction(this.gehClip):null,this.steh=this.stehClip?this.mixer.clipAction(this.stehClip):null,this.duckAkt=this.neu&&c?this.mixer.clipAction(c):null,this.sprungAkt=this.neu&&l?[this.mixer.clipAction(l),this.mixer.clipAction(l.clone())]:[],this.neu&&l){let e=ag(l);this.sprungDaten={abheben:e.abheben??.12,aufsetzen:e.aufsetzen??.9,ende:Math.min(l.duration,e.ende??l.duration),anschluss:e.anschluss??0}}if(this.rolleAkt=h&&g?[this.mixer.clipAction(h),this.mixer.clipAction(g)]:[null,null],h){let e=ag(h);this.rolleDaten={ende:Math.min(h.duration,e.ende??h.duration),anschluss:e.anschluss??0,aufkommen:e.aufkommen??.48}}if(this.megaAkt=_?this.mixer.clipAction(_):null,_){let e=ag(_);this.megaDaten={abheben:e.abheben??.2,aufsetzen:e.aufsetzen??1.45,ende:Math.min(_.duration,e.ende??_.duration),anschluss:e.anschluss??0}}this.turboAkt=v?this.mixer.clipAction(v):null,this.turboSchritt=v?ag(v).schrittlaenge??15/4.5:0,this.sammelAkt=b?this.mixer.clipAction(b):null,this.bremsAkt=y?this.mixer.clipAction(y):null,this.bremsEnde=y?Math.min(y.duration,ag(y).ende??y.duration):Cg;for(let e of[this.geh,this.steh,this.duckAkt,...this.sprungAkt,...this.rolleAkt,this.megaAkt,this.turboAkt,this.sammelAkt,this.bremsAkt])e&&(e.setLoop(T,1/0),e.timeScale=0,e.play());let x=p?.knochen.length??0;this.wm=Array.from({length:x},()=>new G),this.zusatz=Array.from({length:x},()=>new G),this.aktiv=new Uint8Array(x);let S=this.turboAn,C=this.sammelAn;this.zuruecksetzen(),n&&(this.turboAn=S&&!!this.turboAkt,this.turboLin=+!!this.turboAn,this.sammelAn=C&&!!this.sammelAkt,this.sammelLin=+!!this.sammelAn),this.anlaufZeit=n?99:0,console.info(`Grafikdemo: ${e.name} – ${this.neu?`Clips aus Blender (galopp, ducken, sprung${this.megaAkt?`, rolle, megasprung, turbo, bremsen, sammeln`:``})`:`errechnete Bewegungen (run)`} – Laufschleife ${this.kennwerte.laufSchleife.toFixed(2)} s, Füße am Boden ${this.kennwerte.fussTempo.toFixed(2)} m/s, Abspieltempo ${this.kennwerte.abspielTempo.toFixed(2)}, schräg im Modell ${this.kennwerte.schraeg.toFixed(1)}° (ausgeglichen), Sprungphasen ${this.kennwerte.abdruck.toFixed(2)}→${this.kennwerte.aufsetzen.toFixed(2)}`),new URLSearchParams(location.search).has(`tierpruef`)&&console.info(p?`Skelett ${e.name}:\n  `+p.bericht.join(`
  `):`Skelett ${e.name}: nicht erkannt, nur die Bewegungen aus dem Modell`),p||console.warn(`Grafikdemo: Skelett von ${e.name} nicht erkannt; errechnete Bewegungen fehlen`)}zuruecksetzen(){this.x=this.zielX=this.xTempo=this.xBeschl=0,Object.assign(this.kurve,{p0:0,v0:0,a0:0,c3:0,c4:0,c5:0,h:0,T:1,t:1}),this.y=this.yOhne=0,this.springt=!1,this.stufe=0,this.sprungZeit=0,this.landZeit=99,this.duckt=!1,this.duckZeit=99,this.stehModus=!1,this.umsehZeit=0,this.anlaufZeit=99,this.steigung=0,this.steigungF=0,this.querF=0,this.querVorF=0,this.freudeZeit=99,this.ruteNick.null(),this.ruteSeite.null(),this.ohr.null(),this.aVert=0,this.aQuer=0,this.laufZeit[0]=this.laufZeit[1]=0,this.sprungT[0]=this.sprungT[1]=99,this.sprungAktiv=0,this.haupt=0,this.blende=0,this.gehZeit=this.stehZeit=0,this.gw.steh=0,this.gw.geh=0,this.gw.lauf=1,this.erstesBild=!0,this.phase=0,this.rolleT=99,this.rolleW=0,this.megaT=99,this.megaAuf=!1,this.megaLuft=!1,this.megaVersatz=0,this.turboAn=!1,this.turboLin=0,this.sammelAn=!1,this.sammelLin=0,this.bremsT=99,this.draengT=99,this.obenBild=-1}vermesse(e,t,n){let r=this.messeClip(e,t,n,!0),i=this.gehClip?this.messeClip(e,this.gehClip,n,!1):null,a=r.median>.3?this.laufTempo/r.median:2;return a=Math.min(ug,Math.max(.5,a)),this.neu&&this.schrittlaenge>0&&(a=this.laufTempo/this.schrittlaenge*t.duration),{name:e.name,laufSchleife:t.duration,fussTempo:r.median,abspielTempo:a,bodenVersatz:r.tiefst,schraeg:r.schraeg,gehFussTempo:Math.abs(i?.median??0),abdruck:this.skelett?.abdruck??.85,aufsetzen:this.skelett?.aufsetzen??.12}}messeClip(e,t,n,r){let i=new Vo(e.szene);i.clipAction(t).play();let a=[],o=null;e.szene.traverse(e=>{e.isBone&&a.push(e),e.isSkinnedMesh&&!o&&(o=e)});let s=a.map(e=>[e.position.clone(),e.quaternion.clone(),e.scale.clone()]),c=t.duration/48,l=[],u=1/0,d=new K,f=0,p=0,m=0,h=0,g=0,_=0;for(let t=0;t<=48;t++)if(i.setTime(t*c),e.szene.updateMatrixWorld(!0),l.push(a.map(e=>e.getWorldPosition(new K).multiplyScalar(n))),o&&r){let e=o,t=e.geometry.attributes.position;for(let r=0;r<t.count;r+=7)e.getVertexPosition(r,d),d.applyMatrix4(e.matrixWorld).multiplyScalar(n),d.y<u&&(u=d.y),f++,p+=d.x,m+=d.z,h+=d.x*d.x,g+=d.z*d.z,_+=d.x*d.z}p/=Math.max(1,f),m/=Math.max(1,f);let v=h/Math.max(1,f)-p*p,y=g/Math.max(1,f)-m*m,b=_/Math.max(1,f)-p*m,x=.5*Math.atan2(2*b,y-v),S=Math.sin(x),C=Math.cos(x),w=a.map((e,t)=>Math.min(...l.map(e=>e[t].y))),T=w.map((e,t)=>[e,t]).sort((e,t)=>e[0]-t[0]).slice(0,4).map(e=>e[1]),E=[];for(let e of T){let t=w[e];for(let n=0;n<48;n++){let r=l[n][e],i=l[n+1][e];r.y<t+.025&&i.y<t+.025&&E.push(((i.x-r.x)*S+(i.z-r.z)*C)/c)}}E.sort((e,t)=>e-t);let D=E.length?E[Math.floor(E.length/2)]:0;if(r&&new URLSearchParams(location.search).has(`tierpruef`)){let t=a.findIndex(e=>!e.parent?.isBone),n=l.map(e=>e[t].z);console.info(`Prüfung ${e.name}: Wurzel ${a[t]?.name} z ${Math.min(...n).toFixed(3)}..${Math.max(...n).toFixed(3)}, y ${Math.min(...l.map(e=>e[t].y)).toFixed(3)}..${Math.max(...l.map(e=>e[t].y)).toFixed(3)}`),console.info(`  Tempi am Boden: ${E.map(e=>e.toFixed(2)).join(` `)}`)}return i.stopAllAction(),i.uncacheRoot(e.szene),a.forEach((e,t)=>{e.position.copy(s[t][0]),e.quaternion.copy(s[t][1]),e.scale.copy(s[t][2])}),e.szene.updateMatrixWorld(!0),isFinite(u)||(u=0),{median:D,tiefst:u,schraeg:x*180/Math.PI}}get hatModell(){return this.modell!==null}get bewegungen(){return Og}get tempoFaktor(){return this.stehModus?0:kg(.15,fg,this.anlaufZeit)}zuBahn(e){if(Math.abs(e-this.zielX)<1e-6)return;let t=e-this.x,n=jg(this.wechselDauer,.15,.6),r=this.xTempo,i=Math.max(0,-Math.sign(t)*r/(1.875*mg/n)),a=n*Math.sqrt(Math.max(1,Math.abs(t)/mg))*(1+.25*i);this.setzeKurve(e,a)}setzeKurve(e,t){this.zielX=e;let n=this.kurve,r=e-this.x,i=this.xTempo,a=this.xBeschl,o=t;r*i>0&&Math.abs(i)*o>1.6*Math.abs(r)&&(o=Math.max(.12,1.6*Math.abs(r)/Math.abs(i))),n.p0=this.x,n.v0=i,n.a0=a,n.h=r,n.T=o,n.t=0,n.c3=(20*r-12*i*o-3*a*o*o)/(2*o**3),n.c4=(-30*r+16*i*o+3*a*o*o)/(2*o**4),n.c5=(12*r-6*i*o-a*o*o)/(2*o**5)}get querBeschl(){return this.xBeschl}zuQuer(e,t){this.setzeKurve(e,Math.max(.08,t))}wechselZeit(e){let t=e-this.x,n=jg(this.wechselDauer,.15,.6),r=Math.max(0,-Math.sign(t)*this.xTempo/(1.875*mg/n));return n*Math.sqrt(Math.max(1,Math.abs(t)/mg))*(1+.25*r)}get rolleSeitZeit(){return .5}xNach(e,t,n){if(t===void 0){let t=this.kurve,n=Math.min(t.T,t.t+e);return n>=t.T?t.p0+t.h:t.p0+n*(t.v0+n*(t.a0/2+n*(t.c3+n*(t.c4+n*t.c5))))}let r=n??this.wechselZeit(t);if(e>=r)return t;let i=t-this.x,a=this.xTempo,o=this.xBeschl,s=(20*i-12*a*r-3*o*r*r)/(2*r**3),c=(-30*i+16*a*r+3*o*r*r)/(2*r**4),l=(12*i-6*a*r-o*r*r)/(2*r**5);return this.x+e*(a+e*(o/2+e*(s+e*(c+e*l))))}get querRest(){return Math.max(0,this.kurve.T-this.kurve.t)}get stemmt(){return this.springt?this.neu?this.megaT<99?this.megaT<this.megaDaten.abheben:this.sprungT[this.sprungAktiv]<this.sprungDaten.abheben:this.stufe===1:!1}yNach(e){if(!this.springt)return 0;let t=jg(this.zeitFaktor,.3,hg),n=(e,t)=>e>0&&e<1?4*t*e*(1-e):0;if(this.neu){let r=this.sprungDaten,i=this.megaDaten,a=this.sprungT[this.sprungAktiv]+e*t;if(this.megaT<99){let o=n((this.megaT+e*t-i.abheben)/vg,_g),s=this.megaAuf?kg(0,.15,this.megaBT+e):1,c=s<1?n((a-r.abheben)/og,sg):0;return c+(o-c)*s}return n((a-r.abheben)/og,sg)}return n((this.stufe===1?this.sprungZeit+e-cg:this.sprungZeit+e*t)/og,sg)}landungIn(e=this.zeitFaktor){if(!this.springt)return 0;let t=jg(e,.3,hg);return this.neu?this.megaT<99?Math.max(0,this.megaDaten.aufsetzen-this.megaT)/t:Math.max(0,this.sprungDaten.aufsetzen-this.sprungT[this.sprungAktiv])/t:this.stufe===1?cg-this.sprungZeit+og/t:Math.max(0,og-this.sprungZeit)/t}yVorschau(e,t){let n=(e,t)=>e>0&&e<1?4*t*e*(1-e):0,r=this.sprungDaten,i=this.megaDaten;if(e===`sprung`)return n((t-(this.neu?r.abheben:cg))/og,sg);if(this.springt&&this.neu&&this.megaT>=99){let e=this.sprungT[this.sprungAktiv];if(e<=.36){let a=n((e+yg-cg+t-i.abheben)/vg,_g),o=n((e+t-r.abheben)/og,sg);return o+(a-o)*kg(0,.15,t)}}return n((t-i.abheben)/vg,_g)}vorschauLandung(e){if(e===`sprung`)return(this.neu?this.sprungDaten.abheben:cg)+og;if(this.springt&&this.neu&&this.megaT>=99){let e=this.sprungT[this.sprungAktiv];if(e<=.36)return this.megaDaten.aufsetzen-(e+yg-cg)}return this.megaDaten.aufsetzen}get kannRollen(){return!!this.rolleAkt[0]&&!!this.rolleAkt[1]&&!this.springt&&!this.rollt&&this.bremsT>=99}get kannMegaspringen(){return!this.megaAkt||!this.neu||this.rollt||this.bremsT<99||this.megaT<this.megaDaten.ende?!1:!this.springt||this.sprungT[this.sprungAktiv]<=bg}get hatSonder(){return!!this.megaAkt&&this.neu}springe(){if(this.springt||this.rollt||this.bremsT<99)return!1;if(this.springt=!0,this.stufe=1,this.sprungZeit=0,this.y=0,this.landZeit=99,this.duckt&&(this.duckZeit=Math.max(this.duckZeit,dg)),this.neu)return this.sprungT[this.sprungAktiv]<this.sprungDaten.ende&&(this.sprungAktiv=1-this.sprungAktiv),this.sprungT[this.sprungAktiv]=0,!0;let e=this.kennwerte,t=this.laufClip;if(e&&t){let n=t.duration,r=this.letzteRate,i=1-this.haupt;this.laufZeit[i]=((e.abdruck*n-cg*r)%n+n)%n,this.blende=0}return!0}rolle(e,t){return!this.rolleAkt[0]||!this.rolleAkt[1]||this.springt||this.rollt||this.bremsT<99?!1:(this.rolleR=e<0?-1:1,this.rolleT=0,this.duckt&&(this.duckZeit=Math.max(this.duckZeit,dg)),this.setzeKurve(t,.5),!0)}get rollt(){return this.rolleT<this.rolleDaten.ende}megaspringe(){if(!this.megaAkt||!this.neu||this.rollt||this.bremsT<99||this.megaT<this.megaDaten.ende)return!1;if(this.springt){let e=this.sprungT[this.sprungAktiv];if(e>.36)return!1;this.megaVersatz=.08000000000000002,this.megaT=e+this.megaVersatz,this.megaAuf=!0,this.megaBT=0}else this.springt=!0,this.stufe=1,this.y=0,this.landZeit=99,this.duckt&&(this.duckZeit=Math.max(this.duckZeit,dg)),this.megaVersatz=0,this.megaT=0,this.megaAuf=!1;return this.megaLuft=!0,!0}get megaspringt(){return this.megaLuft}sammle(e){this.sammelAn=e&&!!this.sammelAkt}get sammelt(){return this.sammelAn}turbo(e){this.turboAn=e&&!!this.turboAkt}get imTurbo(){return this.turboAn}bremse(){return!this.bremsAkt||this.springt||this.rollt||this.bremsT<99?!1:(this.bremsT=0,this.duckt&&(this.duckZeit=Math.max(this.duckZeit,dg)),!0)}get bremst(){return this.bremsT<this.bremsEnde+wg}draengeAb(e){this.draengR=e<0?-1:1,this.draengT=0}get hoeheOben(){if(this.obenBild===this.bildNr)return this.obenWert;let e=this.netz;if(!e)return this.hoehe+this.y;this.gruppe.updateMatrixWorld(!0),this.mInv.copy(this.gruppe.matrixWorld).invert();let t=e.geometry.attributes.position,n=Math.max(1,Math.floor(t.count/900)),r=-1/0;for(let i=0;i<t.count;i+=n)e.getVertexPosition(i,this.v1),this.v1.applyMatrix4(e.matrixWorld).applyMatrix4(this.mInv),this.v1.y>r&&(r=this.v1.y);return this.obenWert=r+this.y,this.obenBild=this.bildNr,this.obenWert}ducke(){return this.springt||this.duckt?!1:(this.duckt=!0,this.duckZeit=0,!0)}freue(){this.freudeZeit>.3&&(this.freudeZeit=0)}spiele(e){switch(e){case`lauf`:this.zuruecksetzen();break;case`sprung`:this.springe();break;case`ducken`:this.ducke();break;case`bahn_links`:this.zuBahn(this.zielX-mg);break;case`bahn_rechts`:this.zuBahn(this.zielX+mg);break;case`start`:this.zuruecksetzen(),this.anlaufZeit=0;break;case`stehen`:this.zuruecksetzen(),this.stehModus=!0;break;case`bergauf`:this.steigung=.16;break;case`bergab`:this.steigung=-.16;break;case`rolle_links`:this.rolle(-1,this.zielX-mg);break;case`rolle_rechts`:this.rolle(1,this.zielX+mg);break;case`megasprung`:this.megaspringe();break;case`sprung_mega`:this.springe();break;case`turbo`:this.turbo(!0);break;case`sammeln`:this.sammle(!0);break;case`bremsen`:this.bremse();break;case`draengen`:this.draengeAb(1)}}get querTempo(){return this.xTempo}get schritteJeSekunde(){return this.letzteRate/(this.laufClip?.duration??1)}pruefLage(e,t){let n=this.skelett;if(!n)return!1;let r=e===`kopf`?n.kopf:n.wirbel.length?n.wirbel[n.wirbel.length-1]:n.wurzel;return r<0?!1:(n.knochen[r].getWorldQuaternion(t),!0)}pruefPunkte(e,t,n){let r=this.skelett;if(!r)return!1;let i=r.beine;return[i.vl,i.vr,i.hl,i.hr].forEach((t,n)=>r.knochen[t.idx[t.idx.length-1]].getWorldPosition(e[n])),r.knochen[r.kopf>=0?r.kopf:r.wurzel].getWorldPosition(t),r.knochen[i.hl.idx[0]].getWorldPosition(n[0]),r.knochen[i.vl.idx[0]].getWorldPosition(n[1]),!0}get fassung(){return this.neu?`neu`:`alt`}pruefClips(){let e=[];return this.laufClip&&e.push(this.laufClip),this.duckAkt&&e.push(this.duckAkt.getClip()),this.turboAkt&&e.push(this.turboAkt.getClip()),this.sammelAkt&&e.push(this.sammelAkt.getClip()),e}pruefSonderClips(){let e=[];for(let t of[...this.rolleAkt,this.megaAkt,...this.sprungAkt.slice(0,1)]){if(!t)continue;let n=t.getClip(),r=ag(n);e.push({clip:n,ende:Math.min(n.duration,r.ende??n.duration),anschluss:r.anschluss??0})}return e}pruefHaut(e,t=0){let n=this.netz;if(!n)return 0;this.gruppe.updateMatrixWorld(!0),this.mInv.copy(this.gruppe.matrixWorld).invert();let r=n.geometry.attributes.position,i=t>0?t:Math.max(1,Math.floor(r.count/900)),a=0;for(let t=0;t<r.count;t+=i)n.getVertexPosition(t,this.v1),this.v1.applyMatrix4(n.matrixWorld).applyMatrix4(this.mInv),e[3*a]=this.v1.x,e[3*a+1]=this.v1.y+this.y,e[3*a+2]=this.v1.z,a++;return a}laufRate(e){let t=this.kennwerte;return t?t.abspielTempo*Math.max(.42,e/this.laufTempo):1}aktualisiere(e,t){e=jg(e,0,.1);let n=this.kurve;if(n.t=Math.min(n.T,n.t+e),n.t>=n.T)this.x=n.p0+n.h,this.xTempo=0,this.xBeschl=0;else{let e=n.t;this.x=n.p0+e*(n.v0+e*(n.a0/2+e*(n.c3+e*(n.c4+e*n.c5)))),this.xTempo=n.v0+e*(n.a0+e*(3*n.c3+e*(4*n.c4+e*5*n.c5))),this.xBeschl=n.a0+e*(6*n.c3+e*(12*n.c4+e*20*n.c5))}this.anlaufZeit+=e,this.stehModus&&(this.umsehZeit+=e),this.freudeZeit+=e,this.steigungF+=(jg(this.steigung,-.3,.3)-this.steigungF)*(1-Math.exp(-e*(this.hangSchnell?14:5)));let r=1.875*mg/Math.max(.15,this.wechselDauer),i=jg(this.xTempo/r,-1.3,1.3),a=jg((this.xTempo+.07*this.xBeschl)/r,-1.3,1.3),o=1-Math.exp(-e*16);this.querF+=(i-this.querF)*o,this.querVorF+=(a-this.querVorF)*o;let s=this.kennwerte,c=this.laufClip?.duration??1,l=0;this.duckt&&(this.duckZeit+=e,l=kg(0,.14,this.duckZeit)*(1-kg(.6499999999999999,.95,this.duckZeit)),this.duckZeit>=.95&&(this.duckt=!1,l=0)),this.bildNr++,this.turboLin=jg(this.turboLin+(this.turboAn?1:-1)*e/Sg,0,1),this.sammelLin=jg(this.sammelLin+(this.sammelAn?e/Tg:-e/Eg),0,1);let u=this.turboAkt?kg(0,1,this.turboLin):0,d=this.sammelAkt?kg(0,1,this.sammelLin):0;this.rolleT<99&&(this.rolleT+=e,this.rolleT>=this.rolleDaten.ende&&(this.rolleT=99)),this.bremsT<99&&(this.bremsT+=e,this.bremsT>=this.bremsEnde+.25&&(this.bremsT=99)),this.megaAuf&&(this.megaBT+=e),this.megaT<99&&(this.megaT+=e*(this.megaLuft?jg(this.zeitFaktor,.3,hg):1),this.megaT>=this.megaDaten.ende&&(this.megaT=99,this.megaAuf=!1)),this.draengT<99&&(this.draengT+=e,this.draengT>=.35&&(this.draengT=99));let f=this.steigungF,p=(1+1.1*f)*(this.neu?1:1+.12*l),m=this.schrittlaenge+(this.turboSchritt-this.schrittlaenge)*u,h=this.laufRate(t)*p*(u>0&&m>0?this.schrittlaenge/m:1);this.letzteRate=h;let g=0,_=0,v=0;this.y=this.yOhne;let y=this.springt?jg(this.zeitFaktor,.3,hg):1;if(this.neu){let t=this.sprungDaten,n=this.megaDaten;for(let t=0;t<2;t++)this.sprungT[t]<99&&(this.sprungT[t]+=e*(t===this.sprungAktiv?y:1));let r=this.sprungT[this.sprungAktiv],i=this.megaT<99?this.megaAuf?kg(0,.15,this.megaBT):1:0;if(this.springt&&this.megaT<99){let e=this.megaT,a=0;if(e>=n.abheben&&e<n.aufsetzen){let t=(e-n.abheben)/vg;a=4*_g*t*(1-t)}let o=0;if(i<1&&r>=t.abheben&&r<t.aufsetzen){let e=(r-t.abheben)/og;o=4*sg*e*(1-e)}this.y=o+(a-o)*i,e<n.abheben?this.stufe=1:e<n.aufsetzen?this.stufe=2:(this.stufe=0,this.springt=!1,this.megaLuft=!1,this.y=0)}else if(this.springt){if(r<t.abheben)this.stufe=1;else if(r<t.aufsetzen){this.stufe=2;let e=Math.min(1,(r-t.abheben)/og);this.y=4*sg*e*(1-e)}else this.stufe=0,this.springt=!1,this.y=0}this.laufZeit[this.haupt]+=e*h,!this.megaAuf&&r>=t.aufsetzen&&r<t.ende&&(this.laufZeit[this.haupt]=t.anschluss*c-(t.ende-r)*h),this.megaT<99&&this.megaT>=n.aufsetzen&&(this.laufZeit[this.haupt]=n.anschluss*c-(n.ende-this.megaT)*h);let a=this.rolleDaten;this.rolleT<99&&this.rolleT>=.15&&(this.laufZeit[this.haupt]=a.anschluss*c-(a.ende-this.rolleT)*h),g=this.sprungGewichte(1-(this.megaAuf?i:0));let o=0;this.megaAkt&&this.megaT<99&&(o=kg(0,.12,this.megaT-this.megaVersatz)*(1-kg(n.ende-.15,n.ende,this.megaT))*i,this.megaAkt.time=Math.min(this.megaT,n.ende)),this.rolleAkt[0]&&this.rolleAkt[1]&&this.rolleT<99&&(v=kg(0,.06,this.rolleT)*(1-kg(a.ende-.1,a.ende,this.rolleT)));let s=0;this.bremsAkt&&this.bremsT<99&&(s=kg(0,.1,this.bremsT)*(1-kg(this.bremsEnde,this.bremsEnde+wg,this.bremsT)),this.bremsAkt.time=Math.min(this.bremsT,this.bremsEnde)),_=g+o+v+s;let l=_>1?1/_:1;if(l<1){for(let e of this.sprungAkt)e.setEffectiveWeight(e.getEffectiveWeight()*l);g*=l,o*=l,v*=l,s*=l,_=1}this.megaAkt?.setEffectiveWeight(o),this.bremsAkt?.setEffectiveWeight(s);for(let e=0;e<2;e++){let t=this.rolleAkt[e];if(!t)continue;let n=(e===0?-1:1)===this.rolleR?v:0;t.time=Math.min(this.rolleT,a.ende),t.setEffectiveWeight(n)}}else if(this.stufe===1){let t=1-this.haupt;if(this.sprungZeit+=e,this.laufZeit[this.haupt]+=e*h,this.laufZeit[t]+=e*h,this.blende=kg(0,cg,this.sprungZeit),this.sprungZeit>=.12&&s){this.haupt=t,this.blende=0,this.stufe=2,this.sprungZeit-=cg;let e=h/c,n=((s.aufsetzen-s.abdruck)%1+1)%1||.25,r=Math.min(.07,.8*n*3/(2*e)),i=Math.max(0,(n-e*2*r/3)/(og-2*r/3));this.flug={vNat:e,vLangsam:i,rho:r,weg:n}}}else this.stufe===2&&(this.sprungZeit+=e*y);if(!this.neu){if(this.stufe===2&&s){let e=Math.min(1,this.sprungZeit/og);this.y=4*sg*e*(1-e);let n=this.flug,r=e=>e>=n.rho?n.rho/3:n.rho/3*(1-(1-e/n.rho)**3),i=Math.min(this.sprungZeit,og),a=n.vLangsam*i+(n.vNat-n.vLangsam)*(r(i)+r(og)-r(og-i));this.laufZeit[this.haupt]=(s.abdruck+a)%1*c,e>=1&&(this.stufe=0,this.springt=!1,this.y=0,this.landZeit=0,this.laufZeit[this.haupt]=s.aufsetzen%1*c+(this.sprungZeit-og)*h,this.neigungFlugEnde=this.flugNeigung(1,t))}else this.stufe===0&&(this.laufZeit[this.haupt]+=e*h,this.landZeit+=e)}this.springt||(this.zeitFaktor=1),this.yOhne=this.y,this.y=this.yOhne+Math.max(0,this.anhebung);let b=1-this.haupt;this.laufZeit[0]=(this.laufZeit[0]%c+c)%c,this.laufZeit[1]=(this.laufZeit[1]%c+c)%c,this.phase=this.laufZeit[this.haupt]/c,this.rolleW=v;let x=this.stufe>0||l>0||d>0||u>0||this.rolleT<99?1:t/this.laufTempo,S=kg(.2,.5,x),C=this.geh?kg(.015,.12,x)*(1-S):0,w=this.steh?1-S-C:0,T=this.erstesBild?1:1-Math.exp(-e*10);this.gw.lauf+=(S-this.gw.lauf)*T,this.gw.geh+=(C-this.gw.geh)*T,this.gw.steh+=(w-this.gw.steh)*T;let E=this.gw.lauf+this.gw.geh+this.gw.steh||1,D=this.gw.lauf/E,O=this.gw.geh/E,k=this.gw.steh/E;if(this.gehClip&&s){let n=s.gehFussTempo>.2?jg(t/s.gehFussTempo,.5,2.6):1+6*x;this.gehZeit=(this.gehZeit+e*n)%this.gehClip.duration}this.stehClip&&(this.stehZeit=(this.stehZeit+e)%this.stehClip.duration);let A=this.skelett;if(!this.mixer||!s)return;if(A)for(let e=0;e<A.knochen.length;e++)A.knochen[e].quaternion.copy(A.ruhe[e]);let j=this.lauf[this.haupt],M=this.lauf[b];j.time=this.laufZeit[this.haupt],M.time=this.laufZeit[b];let N=this.stufe===1&&!this.neu?this.blende:0,P=D*(1-_),F=this.neu?l:0;if(F+d>1){let e=F+d;F/=e,d/=e}let I=F+d,L=(1-I)*(1-u),ee=(1-I)*u;j.setEffectiveWeight(P*(1-N)*L),M.setEffectiveWeight(P*N*L),this.duckAkt&&(this.duckAkt.time=this.phase*this.duckAkt.getClip().duration,this.duckAkt.setEffectiveWeight(P*F)),this.turboAkt&&(this.turboAkt.time=this.phase*this.turboAkt.getClip().duration,this.turboAkt.setEffectiveWeight(P*ee)),this.sammelAkt&&(this.sammelAkt.time=this.phase*this.sammelAkt.getClip().duration,this.sammelAkt.setEffectiveWeight(P*d)),this.geh&&(this.geh.time=this.gehZeit,this.geh.setEffectiveWeight(O*(1-_))),this.steh&&(this.steh.time=this.stehZeit,this.steh.setEffectiveWeight(k*(1-_))),this.mixer.update(0),Ng(this.mixer);let R=this.neu?0:l,te=0,ne=0,re=0,ie=0,ae=0,oe=0,se=0,ce=0,z=0,B=0,le=0,ue=0,de=this.beinSchwung,fe=this.beinBeuge;de.fill(0),fe.fill(0);let pe=1,me=(e,t)=>{de[0]+=e,de[1]+=e,fe[0]+=t,fe[1]+=t},he=(e,t)=>{de[2]+=e,de[3]+=e,fe[2]+=t,fe[3]+=t};if(this.stufe===1&&!this.neu){let e=jg(this.sprungZeit/cg,0,1),t=kg(0,1,e),n=Math.sin(Math.PI*e);te+=.1*t,he(.32*n,.3*n),oe-=.08*t,B-=.1*t}if(this.stufe===2&&!this.neu){let e=jg(this.sprungZeit/og,0,1),n=Math.sin(Math.PI*e),r=this.flugNeigung(e,t);te+=r,pe=1-kg(0,.15,e)+kg(.8,1,e),ie+=.08*n,oe-=.16*n,se+=.12*n,me(.28*kg(0,.3,e)-.38*kg(.5,.92,e),-.12*n),he(-.28*(1-kg(.1,.5,e))+.6*kg(.45,.95,e),.4*kg(.45,.95,e)),B+=.5*r-.2*n,ue+=.5*n}if(this.stufe===0&&this.landZeit<pg){let e=this.landZeit,t=Ag(e,.12),n=1-kg(0,.22,e),r=1-kg(0,.3,e);te+=this.neigungFlugEnde*n-.06*t,ne-=.05*this.hoehe*t,me(-.1*n-.04*t,.45*t),he(.6*r,.4*r),oe-=.1*t,ie-=.06*t,B+=.5*this.neigungFlugEnde*n}R>0&&(ne-=.18*this.hoehe*R,te-=.04*R,oe-=.5*R,se+=.38*R,ue+=+R,B+=.35*R),this.neu&&(pe*=1-_);let ge=this.querF*(1-this.rolleW),_e=this.querVorF*(1-this.rolleW),V=this.draengT<.35?Math.sin(Math.PI*this.draengT/Dg)**2*(1-this.rolleW):0;ae-=.12*this.draengR*V,ce-=.1*this.draengR*V,z-=.06*this.draengR*V,ae-=.18*ge,ce-=.13*_e,z-=.1*_e,le-=.16*ge;let ve=this.stufe===0?.03*this.hoehe*Math.min(1,ge*ge):0;ne+=ve;let ye=Math.atan(f),be=ye+(f<0?.3*-ye:0);if(oe-=1.2*f,f>0?he(0,1.2*f):me(.8*-f,0),re+=.04*this.hoehe*Math.max(0,-f)/.16,this.freudeZeit<.8){let e=kg(0,.08,this.freudeZeit)*(1-kg(.3,.8,this.freudeZeit));le+=.32*e*Math.sin(2*Math.PI*5*this.freudeZeit),B-=.25*e,oe+=.14*e,ue-=.25*e}if(k>.01&&this.stehModus){let e=this.umsehZeit%5,t=.65*(kg(.6,1.2,e)-2*kg(2,2.8,e)+kg(3.6,4.2,e));ce+=.4*t*k,z+=.6*t*k,se+=.05*Math.abs(t)*k}let xe=A?A.knochen[0].position.y*this.skala:0,Se=this.y+ne+xe;if(e>1e-5){this.erstesBild&&(this.hVorher=Se,this.vVorher=0);let t=(Se-this.hVorher)/e,n=(t-this.vVorher)/e;this.hVorher=Se,this.vVorher=t,this.aVert+=(jg(n,-60,60)-this.aVert)*(1-Math.exp(-e*30));let r=this.xBeschl/Math.max(1,5.77*mg/Math.max(.15,this.wechselDauer)**2);this.aQuer+=(jg(r,-1.5,1.5)-this.aQuer)*(1-Math.exp(-e*20))}let Ce=this.ruteNick.schritt(e,B,.2*this.aVert),we=this.ruteSeite.schritt(e,le,-5*this.aQuer),Te=this.ohr.schritt(e,ue,.32*this.aVert);if(this.erstesBild=!1,A){let e=A.knochen.length;for(let t=0;t<e;t++){let e=A.eltern[t];this.wm[t].multiplyQuaternions(e<0?A.basis[t]:this.wm[e],A.knochen[t].quaternion),this.zusatz[t].identity(),this.aktiv[t]=0}this.q3.identity();let t=.65*R*D;t>0&&A.wurzel>=0&&(this.q1.copy(this.wm[A.wurzel]).invert().premultiply(A.mittel[A.wurzel]),this.q3.slerp(this.q1,t),this.zusatz[A.wurzel].premultiply(this.q3),this.aktiv[A.wurzel]=1);let n=this.neu?0:(.55+.35*l)*D;A.kopf>=0&&n>0&&(this.q1.multiplyQuaternions(this.q3,this.wm[A.kopf]).invert().premultiply(A.mittel[A.kopf]),this.q2.identity().slerp(this.q1,n),this.zusatz[A.kopf].premultiply(this.q2),this.aktiv[A.kopf]=1);let r=A.wirbel.length;for(let e=0;e<r;e++){let t=A.wirbel[e],n=A.wirbelVorz[e];this.dreh(t,A.rechts,n*ie/r),this.dreh(t,A.oben,n*ae/r)}let i=A.hals.length;for(let e of A.hals)this.dreh(e,A.rechts,oe/i),this.dreh(e,A.oben,ce/i);i||(se+=oe,z+=ce),this.dreh(A.kopf,A.rechts,se),this.dreh(A.kopf,A.oben,z);let a=1-this.rolleW;this.verteile(A.rute,A.rechts,Ce*a),this.verteile(A.rute,A.oben,we*a);for(let e of A.ohren)this.verteile(e,A.rechts,Te*a);for(let e=0;e<4;e++){let t=this.beine[e],n=de[e]-be,r=fe[e];if(pe>0){let e=t.laengs*this.skala-this.mitteLaengs,i=(ne+e*Math.sin(te))/this.skala;r+=pe*this.beugeFuer(t,-(t.vorn?1.25:1.6)*i),n-=pe*te}this.beinDrehen(t,n,r)}for(let t=0;t<e;t++){if(!this.aktiv[t])continue;let e=A.eltern[t],n=e<0?A.basis[t]:this.wm[e];this.q1.copy(n).invert().multiply(this.zusatz[t]).multiply(n),A.knochen[t].quaternion.premultiply(this.q1)}}if(this.kipp.rotation.z=-.12*ge-.1*this.draengR*V,this.kipp.rotation.y=-.2*ge,this.kipp.rotation.x=te+be,this.kipp.position.set(.08*this.hoehe*this.draengR*V,this.mitteHoehe+ne,-this.mitteLaengs+re),this.huelle.position.set(0,-s.bodenVersatz-this.mitteHoehe,this.mitteLaengs),A&&pe>0&&D>0){let e=ve+.065*this.hoehe*R,t=this.neu&&this.duckTief?this.pfotenBezug(this.phase)*(1-l)+this.pfotenBezug(this.phase,this.duckTief)*l+e:this.pfotenBezug(this.phase)*(1-.6*l)+e;this.neu&&this.duckTief&&(u>0||d>0)&&(t=this.pfotenBezug(this.phase)*L+this.pfotenBezug(this.phase,this.duckTief)*F+e,this.turboTief&&(t+=this.pfotenBezug(this.phase,this.turboTief)*ee),this.sammelTief&&(t+=this.pfotenBezug(this.phase,this.sammelTief)*d));let n=this.tiefstePfote(f);this.pruefwerte.soll=t,this.pruefwerte.ist=n;let r=t-n,i=r<0?r*(1-.6*R):r;this.kipp.position.y+=jg(i,-.25*this.hoehe,.25*this.hoehe)*Math.min(1,pe)*D}}pfotenBezug(e,t){let n=this.skelett,r=this.kennwerte;if(!n||!r)return 0;let i=t??n.pfotenTief,a=(e%1+1)%1*i.length,o=Math.floor(a)%i.length,s=(o+1)%i.length;return(i[o]+(i[s]-i[o])*(a-Math.floor(a)))*this.skala-r.bodenVersatz}tiefstePfote(e){let t=this.skelett;if(!t)return 0;this.kipp.updateMatrixWorld(!0),this.mInv.copy(this.gruppe.matrixWorld).invert();let n=1/0;for(let r of t.pfoten){this.v1.setFromMatrixPosition(t.knochen[r].matrixWorld).applyMatrix4(this.mInv);let i=this.v1.y+e*this.v1.z;i<n&&(n=i)}return n}sprungGewichte(e=1){let t=this.sprungDaten.ende,n=n=>n>=t?0:e*kg(0,.12,n)*(1-kg(t-.15,t,n)),r=this.sprungAktiv,i=n(this.sprungT[r]),a=n(this.sprungT[1-r])*(1-i);for(let e=0;e<2;e++){let n=this.sprungAkt[e];n&&(this.sprungT[e]>=t&&(this.sprungT[e]=99),n.time=Math.min(this.sprungT[e],t),n.setEffectiveWeight(e===r?i:a))}return i+a}flugNeigung(e,t){let n=4*sg*(1-2*e)/og,r=.6*Math.atan2(n,Math.max(t,4)),i=kg(0,.22,e);return(.1*(1-i)+r*i)*(1-.55*kg(.72,1,e))}dreh(e,t,n){e<0||n===0||(this.q2.setFromAxisAngle(t,n),this.zusatz[e].premultiply(this.q2),this.aktiv[e]=1)}verteile(e,t,n){let r=e.length;if(!r||n===0)return;let i=r*(r+1)/2;for(let a=0;a<r;a++)this.dreh(e[a],t,n*(a+1)/i)}beugeFuer(e,t){let n=e.beugung,r=n.schritte,i=Math.round((0-n.kMin)/(n.kMax-n.kMin)*(r-1)),a=e=>n.kMin+(n.kMax-n.kMin)*e/(r-1);if(Math.abs(t)<1e-5)return 0;if(t>0){for(let e=i;e<r-1;e++){let r=n.verkuerzung[e],i=n.verkuerzung[e+1];if(t<=i&&i>r)return a(e)+(t-r)/(i-r)*(a(e+1)-a(e))}return n.kMax}for(let e=i;e>0;e--){let r=n.verkuerzung[e],i=n.verkuerzung[e-1];if(t>=i&&i<r)return a(e)+(t-r)/(i-r)*(a(e-1)-a(e))}return Math.max(n.kMin,-.15)}beinDrehen(e,t,n){let r=this.skelett;if(!r)return;let i=e.beugung,a=e.idx.length,o=(jg(n,i.kMin,i.kMax)-i.kMin)/(i.kMax-i.kMin)*(i.schritte-1),s=Math.min(i.schritte-2,Math.floor(o)),c=o-s;for(let n=0;n<a-1;n++){let o=i.winkel[s*a+n],l=o+(i.winkel[(s+1)*a+n]-o)*c+(n===0?t:0);this.dreh(e.idx[n],r.rechts,l)}}},Fg=.5,Ig=.4,Lg=.7,Rg=.1;function zg(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}var Bg=class{tier;boden=0;flaeche=0;steigungVoraus=0;flug=null;sJetzt=0;pfoteVorn=.45;pfoteHinten=.4;halbJetzt=.12;seitLandung=9;vJetzt=9;zaehler={absprung:0,absprungLuft:0,aufsprung:0,stufe:0};landungen=[];constructor(e){this.tier=e}get uebergang(){return this.flug?this.flug.art:null}get hoehe(){return this.boden+this.tier.y}steg(e){let t=of(e);return t?{x:t.x,h:pf(t,e)}:null}bogen(e,t,n){let r=Math.min(1,Math.max(0,t));return e.H0+(n-e.H0)*r*r+4*e.hops*r*(1-r)}ziel(e,t){return ff(e.zielX,t)}kantenZeit(e,t,n,r){let i=this.tier,a=Z.BAND+n+.05;for(let n=0;n<=r+1e-6;n+=1/120){let r=Math.abs(i.xNach(n)-t);if(e===`ab`?r>=a:r<=a)return n}return r}hopsFuer(e,t,n,r,i,a,o){let s=Math.min(.95,Math.max(.05,i)),c=(r+.05-e-(n-e)*s*s)/(4*s*(1-s)),l=Math.max(o,t*a/4,c);return e<n&&(l=Math.max(l,.15+(n-e)*.5)),l}vorher(e,t,n,r){if(r&&(this.pfoteVorn=.88*r.vorn,this.pfoteHinten=.8*r.hinten),this.sJetzt=e,this.vJetzt=t,this.halbJetzt=Math.max(.05,n-.06),this.flug)return;let i=this.tier,a=this.steg(e);if(!a)return;let o=this.boden,s=ff(i.zielX,e),c=e=>Math.abs(e-a.x)<=Z.BAND;if(o>.45&&c(i.x)&&!c(i.zielX)&&s<o-.45){let r=i.springt,c=r?i.y:0,l=o+c,u,d=0;if(r){d=(i.yNach(1/60)-i.yNach(0))*60;let e=i.landungIn(1);u=Math.max(.45,e/2.5),e/u<.3&&(u=e/.3),i.zeitFaktor=e/u,this.zaehler.absprungLuft++}else{if(!i.springe())return;u=Fg,i.zeitFaktor=i.landungIn(1)/u}let f=this.kantenZeit(`ab`,a.x,n,u)/u,p=of(e),m=Math.max(o,p?pf(p,e+t*f*u+this.pfoteVorn):o),h=this.hopsFuer(l,d,s,m,f,u,r?Math.max(.08,Ig-.6*c):Ig);this.flug={art:`ab`,t:0,T:u,H0:l,hops:h,zielX:i.zielX,kante:m},this.zaehler.absprung++}else{if(!i.springt&&c(i.zielX)&&!c(i.x)){let n=of(e),r=Math.sign(a.x-i.x)||1,s=a.x-r*(Z.BAND+this.halbJetzt+.03);if(n&&pf(n,e+t*.3)>o+.05){this.flug={art:`stufe`,t:0,T:1,H0:o,hops:0,zielX:i.zielX,kante:0,xA:i.x,xE:s},this.zaehler.stufe++;return}}if(i.springt&&!i.stemmt&&c(i.zielX)&&!c(i.x)&&s>o+.05){let e=o+i.y,t=(i.yNach(1/60)-i.yNach(0))*60,r=Math.max(.1,i.landungIn()),c=this.kantenZeit(`auf`,a.x,n,r)/r,l=this.hopsFuer(e,t,s,s,c,r,.05);this.flug={art:`auf`,t:0,T:r,H0:e,hops:l,zielX:i.zielX,kante:s},this.zaehler.aufsprung++}}}stand(e,t,n){let r=this.halbJetzt,i=Math.max(ff(e,t),ff(e-r,t),ff(e+r,t)),a=this.pfoteVorn,o=this.pfoteHinten;if(!of(t+a)&&!of(t-o))return i;let s=e=>Math.tan(Math.atan(e)*(e<0?Lg:1)),c=s(this.tier.haltungSteigung)-s(n);return i=Math.max(i,ff(e,t+a)-a*c,ff(e,t-o)+o*c),i-Rg*Math.max(0,-c)*(this.pfoteVorn/.45)*Math.min(1,this.seitLandung/.4)}unterKoerper(e,t){let n=this.halbJetzt;return Math.max(ff(e,t),ff(e-n,t),ff(e+n,t),ff(e,t+this.pfoteVorn),ff(e,t-this.pfoteHinten))}stufeAnteil(e,t){let n=e.xA??t,r=(e.xE??t)-n;return Math.abs(r)<1e-6?1:zg((t-n)/r)}nachher(e,t,n,r=0){this.sJetzt=t,this.vJetzt=n;let i=this.tier;this.flaeche=ff(i.x,t),this.seitLandung=i.springt?0:this.seitLandung+e;let a=this.flug;if(a){a.t+=e;let n=this.ziel(a,t);if(a.art===`stufe`){let e=this.stufeAnteil(a,i.x),n=of(t),r=n?pf(n,t):0;this.boden=a.H0*(1-e)+r*e,(!n||Math.abs(i.x-n.x)<=Z.BAND||e<=0&&a.t>.1||a.t>1.5)&&(this.flug=null,this.landungen.push(a.t),this.landungen.length>50&&this.landungen.shift())}else if(a.t>=a.T||!i.springt&&a.t>=a.T-.06)this.flug=null,this.landungen.push(a.t),this.landungen.length>50&&this.landungen.shift();else{let e=this.bogen(a,a.t/a.T,n);a.art===`ab`&&(e=Math.max(e,this.unterKoerper(i.x,t))),this.boden=e-i.y}}this.flug||(this.boden=this.stand(i.x,t,r));let o=Math.max(n,1)*.07,s=of(t+1.5)?.x??of(t-1.5)?.x??99,c=Math.abs(i.x-s)<=Z.BAND,l=this.flug;if(i.hangSchnell=c||l?.art===`stufe`,l?.art===`stufe`){let e=of(t),n=e?(pf(e,t+o)-pf(e,t))/o:0;this.steigungVoraus=n*Math.min(1,2*this.stufeAnteil(l,i.x))}else this.steigungVoraus=l?l.art===`ab`?-.08:0:c?(ff(i.x,t+o)-ff(i.x,t))/o:0}bodenNach(e,t,n,r){let i=this.flug;if(i){if(i.art===`stufe`){let e=this.stufeAnteil(i,t),r=of(n);return i.H0*(1-e)+(r?pf(r,n):0)*e}let a=i.t+e;if(a<i.T)return this.bogen(i,a/i.T,this.ziel(i,n))-r}return ff(t,n)}zuruecksetzen(e=this.sJetzt){this.sJetzt=e,this.flug=null,this.boden=ff(this.tier.x,this.sJetzt)}zustand(){return{boden:+this.boden.toFixed(4),flaeche:+this.flaeche.toFixed(4),uebergang:this.uebergang,t:this.flug?+this.flug.t.toFixed(3):null,T:this.flug?+this.flug.T.toFixed(3):null,hops:this.flug?+this.flug.hops.toFixed(3):null,v:+this.vJetzt.toFixed(2)}}},$={GRUNDTEMPO:9,SAMMEL_FAKTOR:.8,SAMMEL_BLENDE:.3,TURBO_AN:.3,TURBO_AUS:.6,SAMMELN_AB:.35,LADUNG_HOECHST:2,TURBO_AB_LADUNG:.6,TURBO_GRUND:1.5,TURBO_JE_SEKUNDE:1.25,TURBO_HOECHST:4,KRAFT_HOECHST:3,KRAFT_START:3,FUTTER_JE_KRAFT:6,MEGA_KOSTEN:1,VORSPRUNG_HOECHST:3,VORSPRUNG_START:3,SAUBER_METER:300,TURBO_METER_JE_S:60,VERSTECK_DAUER:3,SCHONZEIT:1.5,BREMS_VERZOEGERUNG:22,BREMS_RAND:.3,KRIECH_TEMPO:.4,BREMS_HOECHST:34,VORBEI_AB_ANTEIL:.45,VORBEI_AB_ZEIT:.25,ANZIEHEN:1.4,ANZIEH_MIN:6.5,SCHUTZ_VERZOEGERUNG:40,SCHUTZ_RAND:.2,SEITLICH_FAKTOR:.85,STREIF_FAKTOR:.9,DELLE_DAUER:.8,ABPRALL_HOECHST:.4,ABPRALL_RAND:.1,STREIF_AB:.6,RAND_X:.06,RAND_S:.08,RAND_Y:.06,PFOTEN_UNTER_FLUGBAHN:.06,VORHERSAGE:2.2,VORHERSAGE_SCHRITT:1/60},Vg=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},Hg=class{tier;strecke;fuehrung;staub;bahnZugriff;hoehe;zusammenstoesse=!0;vorfuehrung=!1;vonHand=!1;vorsprung=$.VORSPRUNG_START;kraft=$.KRAFT_START;sauber=0;futterRest=0;versteck=0;schonzeit=0;kraftBlinken=0;turboRest=0;turboDauer=0;einblendungen=[];zaehler={frontal:0,frontalHoch:0,seitlich:0,gestreift:0,rolle:0,megasprung:0,sprung:0,ducken:0,sammeln:0,turbo:0,ohneKraft:0,versteck:0,bahnwechsel:0,schutz:0,schutzBremsung:0,schutzAnhebung:0};kleinsterAbstand=1/0;durchdringungen=0;letzteDurchdringung=null;durchdringungsListe=[];genauMessen=!1;halbJe={};diag=[];protokoll=[];grund=9;tempoJetzt=0;fSammeln=1;uTurbo=0;delle={t:99,tief:1};tempoFaktor=1;frontalM=null;abprall=null;streif=null;restA=0;frei=1/0;koerper=null;koerperVon=null;zeit=0;futterVorher=-1;stehT=0;blocker=null;warSammeln=!1;hautPuffer=[];inDurchdringung=!1;tmp=new K;constructor(e,t,n,r,i,a=null){this.tier=e,this.strecke=t,this.fuehrung=n,this.staub=r,this.bahnZugriff=i,this.hoehe=a}get obenOderAbsprung(){let e=this.hoehe;return!!e&&(e.boden>.45||e.uebergang===`ab`)}get grundlinie(){return this.hoehe?this.hoehe.boden:0}get halbQuer(){return this.halbBreite(`quer`)}ebenenMessung={kleinsterAbstand:1/0,durchdringungen:0,liste:[],pfoteMin:1/0,pfoteMax:-1/0,pfoteN:0,pfoteJetzt:NaN,hoehenSprung:0,abgewiesen:0,aufsprungErlaubt:0,deckeGesperrt:0,bilder:0};inEbenenDurchdringung=!1;hoeheVorher=null;get aktiv(){return this.vorfuehrung||this.zusammenstoesse&&this.vonHand}get querGesperrt(){return this.frontalM!==null&&this.frontalM.phase===`bremsen`}get manoever(){return this.frontalM?`frontal:${this.frontalM.phase}`:this.abprall?`seitlich`:this.streif?`gestreift`:``}get dauer(){return this.zeit}get tempo(){return this.tempoJetzt}k(){let e=this.tier.kennwerte;if(!this.koerper||this.koerperVon!==e){this.koerperVon=e;let t=this.tier.pruefHaut(this.hautPuffer),n=.3,r=.3,i=.08,a=.4;if(t>0){n=r=i=a=0;for(let e=0;e<t;e++){let t=this.hautPuffer[3*e],o=this.hautPuffer[3*e+1]-this.tier.y,s=this.hautPuffer[3*e+2];n=Math.max(n,-s),r=Math.max(r,s),i=Math.max(i,Math.abs(t)),a=Math.max(a,o)}}this.koerper={vorn:n+.03,hinten:r+.03,halb:i+.02,halbQuer:i+.08,oben:a}}return this.koerper}get laengs(){return this.k()}halbBreite(e){let t=this.k();return e===`rolle`?Math.max(t.halbQuer,.45*t.oben):e===`quer`?t.halbQuer:t.halb}halbJetzt(){let e=this.tier;return this.halbBreite(e.rollt?`rolle`:e.querRest>0||e.springt?`quer`:`lauf`)}wegJetzt(e){let t=this.tier,n=t.querRest,r=this.halbBreite(`rolle`),i=this.halbBreite(`quer`),a=this.halbBreite(`lauf`),o=t.rollt,s=t.springt?t.landungIn():0,c=this.streif,l=this.sJetzt;return{x:e=>t.xNach(e),y:n=>t.yNach(n)+(c?this.anhebungBei(c,l+e*n):this.restA),v:e,halb:e=>o&&e<n+.05?r:n>0&&e<n+.05||e<s?i:a,T:$.VORHERSAGE,basis:this.basisFuer(e,$.VORHERSAGE,e=>t.xNach(e))}}basisFuer(e,t,n){let r=this.hoehe;if(!r)return;let i=this.sJetzt;if(!of(i,2)&&!af(i,i+e*t+3).some(e=>e.art===`steg`))return;let a=this.tier;return t=>r.bodenNach(t,n(t),i+e*t,a.yNach(t))}sJetzt=0;vorhersage(e,t){let n=this.k(),r=this.sJetzt,i=t?[t]:this.strecke.hindernisse(r-4,r+e.v*e.T+n.vorn+4);if(!i.length)return null;let a=$.VORHERSAGE_SCHRITT,o=$.RAND_Y+Math.abs(bd(r))*Math.max(n.vorn,n.hinten),s=null;for(let t of i){if(t.s1<r-n.hinten-$.RAND_S)continue;let i=null;for(let c=0;c<=e.T+1e-9&&!(s&&c>=s.t);c+=a){let a=r+e.v*c;if(a-n.hinten-$.RAND_S>t.s1)break;let l=e.x(c),u=e.y(c),d=u+(e.basis?e.basis(c):0),f=e.halb(c)+$.RAND_X,p=a+n.vorn+$.RAND_S>t.s0&&a-n.hinten-$.RAND_S<t.s1,m=l+f>t.x0&&l-f<t.x1,h=d-(u>.005?$.PFOTEN_UNTER_FLUGBAHN:0),g=h-o<t.oben;if(p&&m&&g){let e=`drin`;if(i){let[t,n,r]=i;e=!n&&t?`seitlich`:n&&!t?`frontal`:n&&t&&!r?`oben`:`frontal`}s={t:c,h:t,art:e,unten:h,luft:u>.005};break}i=[p,m,g]}}return s}bremsWeg(e,t=$.BREMS_VERZOEGERUNG){return e*e/(2*t)}luecke(e){return e.s0-(this.sJetzt+this.k().vorn)}streift(e){return e.art===`oben`||e.art===`frontal`&&e.luft&&e.unten>=$.STREIF_AB*e.h.oben}querPruefen(e,t,n){if(Math.abs(e-this.tier.zielX)<1e-6&&!t)return!0;let r=this.vorhersageTempo,i=t?this.tier.rolleSeitZeit:this.tier.wechselZeit(e),a=this.streif,o=this.sJetzt,s=this.halbBreite(t||this.tier.rollt?`rolle`:`quer`),c=this.halbBreite(`lauf`),l=this.ebenenQuer(e,i,r,t);if(l!==`ja`)return this.ebenenMessung.abgewiesen++,l===`abprall`&&n&&!this.abprall&&this.stegAbprall(Math.sign(e-this.tier.x)),!1;let u=t=>this.tier.xNach(t,e,i),d={x:u,y:e=>this.tier.yNach(e)+(a?this.anhebungBei(a,o+r*e):this.restA),v:r,halb:e=>e<i+.05?s:c,T:Math.min($.VORHERSAGE,i+.6),basis:this.basisFuer(r,Math.min($.VORHERSAGE,i+.6),u)},f=this.vorhersage(d);if(f&&l===`ja`&&this.absprungGeplant(e))return n&&this.einblenden(`Unten ist kein Platz: oben bleiben`,`ebene`),!1;if(this.diag.push(`q z=${this.zeit.toFixed(3)} s=${o.toFixed(2)} x=${this.tier.x.toFixed(2)} ziel=${e} rolle=${t} T=${i.toFixed(2)} c=${f?`${f.art}@${f.t.toFixed(2)} ${f.h.art}`:`-`}`),this.diag.length>20&&this.diag.shift(),!f)return!0;let p=f.art===`seitlich`||f.art===`drin`;return f.art===`frontal`&&!this.streift(f)&&!f.luft&&this.luecke(f.h)<this.bremsWeg(this.tempoJetzt,$.BREMS_HOECHST)+$.BREMS_RAND&&(p=!0),!p||(n&&!this.abprall&&this.starteAbprall(Math.sign(e-this.tier.x)),!1)}stegNah(e){let t=this.sJetzt,n=of(t,1);if(n)return n;for(let n of af(t,t+e))if(n.art===`steg`)return n;return null}absprungGeplant(e){let t=this.hoehe,n=of(this.sJetzt);return!t||!n?!1:t.boden>.45&&Math.abs(this.tier.x-n.x)<=Z.BAND&&Math.abs(e-n.x)>Z.BAND}ebenenQuer(e,t,n,r){let i=this.hoehe;if(!i)return`ja`;let a=this.tier,o=this.sJetzt,s=this.stegNah(n*(t+.3)+1);if(!s)return`ja`;let c=e=>Math.abs(e-s.x)<=Z.BAND;if(c(a.x)&&!c(e))return i.boden>.45&&r?`nein`:`ja`;if(c(a.x)||!c(e))return`ja`;let l=this.halbBreite(r?`rolle`:`quer`),u=t;for(let n=0;n<=t+1e-6;n+=1/120)if(Math.abs(a.xNach(n,e,t)-s.x)<=Z.BAND+l){u=n;break}let d=pf(s,o+n*u),f=pf(s,o+n*.05),p=i.boden;return a.springt&&!a.stemmt&&!r?d<=p+.35&&f<=p+.35?`ja`:p+a.yNach(u)>=d-.3&&u<a.landungIn()-.08?(this.ebenenMessung.aufsprungErlaubt++,`ja`):`abprall`:a.springt?`abprall`:f<=p+.35?`ja`:`abprall`}stegAbprall(e){let t=this.stegNah(Math.max(this.tempoJetzt,2)*.8+1);if(!t)return;let n=this.tier,r=t.x-Z.BAND,i=t.x+Z.BAND,a=this.halbJetzt(),o=(e>0?r-(n.x+a):n.x-a-i)-$.ABPRALL_RAND,s={bahn:t.bahn,s:t.s0,laenge:t.s3-t.s0,hoehe:Z.HOEHE,breite:2*Z.BAND,art:`container`,hoch:!0,x0:r,x1:i,s0:t.s0,s1:t.s3,oben:Z.HOEHE,m:new J};this.starteAbprall(e,{platz:o,wen:s})}springen(){let e=this.tier;if(e.springt||e.rollt||e.bremst||e.sammelt||this.querGesperrt)return!1;if(this.aktiv){let t={x:t=>e.xNach(t),y:t=>e.yVorschau(`sprung`,t),v:Math.max(this.tempoJetzt,2),halb:()=>this.halbBreite(`quer`),T:e.vorschauLandung(`sprung`)+.1},n=this.vorhersage(t);if(n&&n.art===`frontal`&&!this.streift(n)){let t=e.vorschauLandung(`sprung`)-og/2;if(n.t<=t)return this.starteFrontal(n.h),!1}}return e.springe()?(this.zaehler.sprung++,this.streif=null,!0):!1}sprungTest(e){let t=this.tier;if(t.springt||t.rollt)return`frontal`;let n=Math.max(this.tempoJetzt,2),r=t.vorschauLandung(`sprung`)+.4,i=this.vorhersage({x:e=>t.xNach(e),y:e=>t.yVorschau(`sprung`,e),v:n,halb:()=>this.halbBreite(`quer`),T:r},e);return i?this.streift(i)?`streif`:`frontal`:`frei`}abstandZu(e){return this.luecke(e)}get koerperMasse(){return{...this.k()}}megasprung(e=!1){let t=this.tier;return t.hatSonder?!e&&this.kraft<$.MEGA_KOSTEN?(this.kraftBlinken++,this.zaehler.ohneKraft++,`ohneKraft`):!t.kannMegaspringen||t.sammelt||this.querGesperrt&&!t.springt?`nicht`:this.deckeImWeg()?(this.ebenenMessung.deckeGesperrt++,this.einblenden(`Decke zu niedrig: normaler Sprung`,`decke`),t.springt||this.springen(),`nicht`):t.megaspringe()?(e||(this.kraft-=$.MEGA_KOSTEN),this.zaehler.megasprung++,this.fuehrung.ereignis(`megasprung`),this.einblenden(`Megasprung`,`megasprung`),this.streif&&=(this.restA=this.anhebungBei(this.streif,this.sJetzt),null),`ok`):`nicht`:`nicht`}deckeImWeg(){if(!this.hoehe)return!1;let e=this.tier,t=this.k(),n=Math.max(this.tempoJetzt,2)*1.1,r=this.sJetzt,i=e.vorschauLandung(`mega`)+.1,a=r-t.hinten-.5,o=r+n*i+t.vorn+.5,s=Q.STIRN_DICKE+.3;for(let e of af(a-40,o+40))if(e.art===`unterfuehrung`&&o>e.s0-s&&a<e.s1+s)return!0;return!1}rolle(e,t){return this.tier.rolle(e,t)?(this.zaehler.rolle++,this.einblenden(`Rolle`,`rolle`),!0):!1}ducken(){let e=this.tier.ducke();return e&&this.zaehler.ducken++,e}sammeln(e){e!==this.warSammeln&&(!e||this.tier.hatSonder)&&(this.warSammeln=e,this.tier.sammle(e),this.fuehrung.ereignis(`sammeln`,e),e&&(this.zaehler.sammeln++,this.einblenden(`Kräfte sammeln …`,`sammeln`)))}get sammelt(){return this.warSammeln}turboAusLadung(e){if(e<$.TURBO_AB_LADUNG||!this.tier.hatSonder)return!1;let t=Math.min($.TURBO_HOECHST,$.TURBO_GRUND+$.TURBO_JE_SEKUNDE*Math.min(e,$.LADUNG_HOECHST));return this.turboRest=t,this.turboDauer=t,this.tier.turbo(!0),this.fuehrung.ereignis(`turbo`,!0),this.zaehler.turbo++,this.einblenden(`Turbo`,`turbo`),!0}turboEnde(){this.turboRest<=0&&!this.tier.imTurbo||(this.turboRest=0,this.tier.turbo(!1),this.fuehrung.ereignis(`turbo`,!1))}get imTurbo(){return this.turboRest>0}einblenden(e,t){this.einblendungen.push({text:e,art:t}),this.einblendungen.length>8&&this.einblendungen.shift()}ansage(e,t){this.einblenden(e,t)}tempoBerechnen(e,t,n){this.sJetzt=n,this.zeit+=e,this.grund=t;let r=this.warSammeln?$.SAMMEL_FAKTOR:1;this.fSammeln+=Math.sign(r-this.fSammeln)*Math.min(Math.abs(r-this.fSammeln),e/$.SAMMEL_BLENDE*(1-$.SAMMEL_FAKTOR)),this.turboRest>0&&(this.turboRest-=e,this.turboRest<=0&&this.turboEnde()),this.uTurbo=Math.min(1,Math.max(0,this.uTurbo+(this.turboRest>0?e/$.TURBO_AN:-e/$.TURBO_AUS)));let i=1+(15/$.GRUNDTEMPO-1)*Vg(this.uTurbo),a=1;if(this.delle.t<$.DELLE_DAUER){this.delle.t+=e;let t=this.delle.t,n=t<.12?Vg(t/.12):1-Vg((t-.12)/($.DELLE_DAUER-.12));a=1-(1-this.delle.tief)*n}let o=t*this.fSammeln*i*a,s=this.frontalM;if(s&&(s.t+=e,s.phase===`bremsen`?o=Math.min(o,Math.max($.KRIECH_TEMPO,s.v0-s.a*s.t)):(s.tA+=e,s.tA>=$.ANZIEHEN&&this.tempoJetzt>=.97*o&&(this.frontalM=null))),this.frei<1/0){let t=Math.max(0,this.frei-$.SCHUTZ_RAND),n=Math.min(Math.sqrt(2*$.SCHUTZ_VERZOEGERUNG*t),e>0?t/e:1/0);o>n+1e-6&&(!s&&o-n>.5&&this.zaehler.schutzBremsung++,o=n)}let c=this.turboRest>0&&this.uTurbo<1?25:Math.max($.ANZIEH_MIN,t/$.ANZIEHEN);return o>this.tempoJetzt+c*e&&this.zeit>.5&&(o=this.tempoJetzt+c*e),this.tempoJetzt=o,this.tempoFaktor=t>.01?o/t:1,o}pruefe(e,t,n){this.sJetzt=t;let r=this.tier;this.schonzeit>0&&(this.schonzeit=Math.max(0,this.schonzeit-e)),this.futterVorher<0&&(this.futterVorher=n);let i=Math.max(0,n-this.futterVorher);if(this.futterVorher=n,i>0&&this.kraft<$.KRAFT_HOECHST){for(this.futterRest+=i;this.futterRest>=$.FUTTER_JE_KRAFT&&this.kraft<$.KRAFT_HOECHST;)this.futterRest-=$.FUTTER_JE_KRAFT,this.kraft++;this.kraft>=$.KRAFT_HOECHST&&(this.futterRest=0)}this.versteck>0?(this.versteck-=e,this.versteck<=0&&(this.versteck=0,this.vorsprung=$.VORSPRUNG_HOECHST,this.sauber=0)):this.vorsprung<$.VORSPRUNG_HOECHST?(this.sauber+=this.tempoJetzt*e+(this.turboRest>0?$.TURBO_METER_JE_S*e:0),this.sauber>=$.SAUBER_METER&&(this.sauber-=$.SAUBER_METER,this.vorsprung++)):this.sauber=0;let a=this.abprall;if(a&&(a.t+=e,!a.gedraengt&&(a.t>=a.dauer||r.querRest<=0)&&(a.gedraengt=!0,r.draengeAb(-a.richtung),this.bahnZugriff.querZiel(null)),a.t>a.dauer+.5&&(this.abprall=null,this.bahnZugriff.querZiel(null))),this.tempoJetzt<1&&this.grund>3?this.stehT+=e:this.stehT=0,this.stehT>1.2&&this.blocker){this.stehT=0;let e=this.freieBahn(this.blocker);e!==this.bahnZugriff.bahn()&&this.bahnZugriff.setzeBahn(e),this.frontalM&&(this.frontalM.ziel=e)}let o=this.frontalM;if(o&&(!o.bremsClip&&r.bremse()&&(o.bremsClip=!0),o.phase===`bremsen`)){if(o.staubT<.4){let n=o.staubT;o.staubT+=e,(Math.floor(n/.07)!==Math.floor(o.staubT/.07)||n===0)&&this.staubAnPfoten(t,7)}!o.seitGesetzt&&(this.tempoJetzt<=$.VORBEI_AB_ANTEIL*o.v0||o.t>=$.VORBEI_AB_ZEIT)&&(o.seitGesetzt=!0,o.ziel=this.freieBahn(o.h),this.bahnZugriff.setzeBahn(o.ziel)),o.seitGesetzt&&this.querFrei(o.h)&&(o.phase=`anziehen`,o.vStart=this.tempoJetzt,o.tA=0)}if(this.restA=Math.max(0,this.restA-e*2.5),this.streif){let e=this.streif;!e.beruehrt&&t>=e.sA&&(e.beruehrt=!0,e.zaehlt?(this.zaehler.gestreift++,this.einblenden(`Gestreift`,`gestreift`),this.schonzeit=$.SCHONZEIT,this.delle={t:0,tief:$.STREIF_FAKTOR},this.protokolliere(`gestreift`,e.h,!0)):this.zaehler.schutzAnhebung++),this.anhebungBei(e,t)<=0&&t>e.sB&&(this.restA=0,this.streif=null)}r.anhebung=this.streif?this.anhebungBei(this.streif,t):this.restA;let s=this.vorhersageTempo,c=this.vorhersage(this.wegJetzt(s));if(this.frei=1/0,this.blocker=c?c.h:null,!c)return;if(this.streift(c)){this.streif&&this.streif.h===c.h||this.planeStreifen(c);return}let l=this.luecke(c.h)>-.02&&!c.luft&&!r.springt;if(c.art===`drin`){c.luft||r.springt?this.streif&&this.streif.h===c.h||this.planeStreifen(c):!this.abprall&&r.querRest>0&&this.querZurueck(c.h),l&&(this.frei=Math.max(0,this.luecke(c.h)));return}if(c.art===`seitlich`){c.t<.4&&this.querZurueck(c.h),l&&(this.frei=Math.max(0,this.luecke(c.h)));return}let u=this.luecke(c.h);if(this.frei=Math.max(0,Math.min(u,c.luft||r.springt?1/0:this.lueckeDaneben(c.h))),!this.frontalM){let t=this.tempoJetzt,n=this.bremsWeg(t)+$.BREMS_RAND+t*e*2;(u<=n||c.t*s<=n)&&this.starteFrontal(c.h)}}freieBahn(e){let t=this.bahnZugriff.bahn(),n=this.bahnZugriff.letzteSeite()||(t===0?1:t===2?-1:this.tier.x<=0?1:-1),r=[0,1,2].filter(t=>this.bahnFrei(t,e,6));return r.length||(r=[0,1,2].filter(t=>this.bahnFrei(t,e,.8))),r.length||(r=[0,1,2].filter(t=>this.bahnFrei(t,e,.8,0))),r.length?(r.sort((e,r)=>{let i=Math.abs(e-t),a=Math.abs(r-t);return i===a?+(Math.sign(r-t)===n)-(Math.sign(e-t)===n):i-a}),r[0]):this.weitesteBahn(t)}get vorhersageTempo(){return this.frontalM&&this.frontalM.phase===`bremsen`?Math.max(this.tempoJetzt,$.KRIECH_TEMPO):Math.max(this.tempoJetzt,2)}lueckeDaneben(e){let t=this.sJetzt+this.k().vorn,n=1/0;for(let r of this.strecke.hindernisse(this.sJetzt-1,e.s0+1))r===e||r.bahn===e.bahn||r.s0<t-.02||r.s0>=e.s0||(n=Math.min(n,r.s0-t));return n}querWegFrei(e,t){let n=this.k(),r=this.halbBreite(`lauf`)+t,i=Math.min(this.tier.x,Ep[e])-r,a=Math.max(this.tier.x,Ep[e])+r;for(let e of this.strecke.hindernisse(this.sJetzt-3,this.sJetzt+3))if(!(e.s1<this.sJetzt-n.hinten-.3||e.s0>this.sJetzt+n.vorn+.02)&&a>e.x0&&i<e.x1)return!1;return!0}bahnFrei(e,t,n,r=$.RAND_X){let i=this.k(),a=Ep[e],o=this.halbBreite(`lauf`)+r;if(this.bahnErhoeht(e)||!this.querWegFrei(e,r))return!1;for(let e of this.strecke.hindernisse(this.sJetzt-3,t.s1+8))if(!(e.s1<this.sJetzt-i.hinten-.3||e.s0>t.s1+i.vorn+n)&&a+o>e.x0&&a-o<e.x1)return!1;return!0}bahnErhoeht(e){if(!this.hoehe)return!1;let t=this.stegNah(10);if(!t||t.bahn!==e||Math.abs(this.tier.x-t.x)<=Z.BAND)return!1;let n=this.sJetzt;for(let e=0;e<=10;e+=1)if(pf(t,n+e)>.35)return!0;return!1}querFrei(e){let t=this.halbJetzt()+$.RAND_X,n=this.tier.x;return n+t<=e.x0||n-t>=e.x1}protokolliere(e,t,n){this.protokoll.push({art:e,s:this.sJetzt,zeit:this.zeit,hindernis:t.art,bahn:t.bahn,zaehlt:n}),this.protokoll.length>400&&this.protokoll.shift()}starteFrontal(e){let t=this.aktiv&&this.schonzeit<=0,n=Math.max(this.tempoJetzt,.5),r=Math.max(.05,this.luecke(e)-$.BREMS_RAND),i=Math.min($.SCHUTZ_VERZOEGERUNG,Math.max(8,n*n/(2*r)));this.frontalM={h:e,t:0,v0:n,a:i,phase:`bremsen`,ziel:this.bahnZugriff.bahn(),seitGesetzt:!1,vStart:0,tA:0,zaehlt:t,staubT:0,bremsClip:!1},this.frontalM.bremsClip=this.tier.bremse(),this.turboEnde(),this.sammeln(!1),this.bahnZugriff.brichSammelnAb(),this.protokolliere(`frontal`,e,t),t?(this.zaehler.frontal++,e.hoch&&this.zaehler.frontalHoch++,this.fuehrung.ereignis(`anprall`),this.schonzeit=$.SCHONZEIT,this.sauber=0,this.vorsprung>0&&this.vorsprung--,this.einblenden(`Gebremst – ein Drittel Vorsprung weg`,`frontal`),this.vorsprung<=0&&this.versteck<=0&&(this.versteck=$.VERSTECK_DAUER,this.zaehler.versteck++,this.einblenden(`Im Spiel schlüpft das Tier jetzt in ein Versteck. Die Demo füllt den Vorsprung wieder auf.`,`versteck`))):this.zaehler.schutz++}staubAnPfoten(e,t){let n=this.k(),r=this.tier.gruppe.position.z-n.vorn*.55;for(let e of[-1,1])this.tmp.set(this.tier.x+e*Math.max(.05,n.halb*.6),.04,r),this.staub.ausloesen(this.tmp,Math.ceil(t/2))}querZurueck(e){let t=this.tier,n=Math.sign(t.zielX-t.x)||Math.sign((e.x0+e.x1)/2-t.x)||1,r=this.bahnZugriff.bahn(),i=1/0;for(let e=0;e<3;e++){let a=(Ep[e]-t.x)*n;a>.05||Math.abs(a)<i&&(i=Math.abs(a),r=e)}this.bahnZugriff.setzeBahn(r),this.abprall||this.starteAbprall(n)}weitesteBahn(e){let t=this.k(),n=this.halbBreite(`lauf`)+$.RAND_X,r=e,i=-1/0;for(let a=0;a<3;a++){if(a===e||this.bahnErhoeht(a))continue;let o=Ep[a],s=60,c=!1;for(let e of this.strecke.hindernisse(this.sJetzt-3,this.sJetzt+60))!(o+n>e.x0&&o-n<e.x1)||e.s1<this.sJetzt-t.hinten-.3||(e.s0<this.sJetzt+t.vorn+.3&&(c=!0),s=Math.min(s,e.s0-this.sJetzt));this.querWegFrei(a,0)||(c=!0);let l=(c?-100:0)+s-Math.abs(a-e)*.5;l>i&&(i=l,r=a)}return r}starteAbprall(e,t){if(this.abprall)return!1;let n=this.aktiv&&this.schonzeit<=0,r=this.tier,i=this.k(),a=this.halbJetzt(),o=Math.max(this.tempoJetzt,2),s=t?t.platz:1/0,c=t?t.wen:null;if(!t)for(let t of this.strecke.hindernisse(this.sJetzt-4,this.sJetzt+o*.6+i.vorn+4)){let n=this.sJetzt-i.hinten-$.RAND_S,l=this.sJetzt+o*.5+i.vorn+$.RAND_S;if(t.s1<n||t.s0>l)continue;let u=e>0?t.x0-(r.x+a):r.x-a-t.x1;u<-.05||u-$.ABPRALL_RAND<s&&(s=u-$.ABPRALL_RAND,c=t)}if(!c)return!1;let l=Math.max(0,Math.min($.ABPRALL_HOECHST,s)),u=r.x+e*l,d=e*u+.03,f=0;for(let t of[.42,.36,.3,.25,.2,.16,.13,.1]){let n=-1/0;for(let i=0;i<=t;i+=t/24)n=Math.max(n,e*r.xNach(i,u,t));if(f=t,n<=d)break}return this.abprall={t:0,richtung:e,ziel:u,dauer:f,gedraengt:!1},l>.04?(this.bahnZugriff.querZiel(u),r.zuQuer(u,f)):(this.abprall.gedraengt=!0,r.draengeAb(-e)),this.protokolliere(`seitlich`,c,n),n?(this.zaehler.seitlich++,this.schonzeit=$.SCHONZEIT,this.delle={t:0,tief:$.SEITLICH_FAKTOR},this.einblenden(`Abgedrängt`,`seitlich`),!0):(this.zaehler.schutz++,!0)}anhebungBei(e,t){let n=Math.max(e.sB,e.h.s1+$.RAND_S+this.k().hinten+.05),r=Math.max(e.sL,n+.3);return t<=e.sStart?e.A0:t<e.sA?e.A0+(e.L-e.A0)*Vg((t-e.sStart)/Math.max(.001,e.sA-e.sStart)):t<=n?e.L:t<r?e.L*(1-Vg((t-n)/Math.max(.001,r-n))):0}planeStreifen(e){let t=this.tier,n=this.k(),r=e.h,i=this.sJetzt,a=Math.max(this.tempoJetzt,1),o=a*.88,s=this.streif?this.anhebungBei(this.streif,i):this.restA,c=r.s1+n.hinten+$.RAND_S+.2*o-i,l=t.landungIn(1),u=1;l*o<c&&(u=Math.max(.45,l*o/c)),t.zeitFaktor=u;let d=t.landungIn(u),f=r.s0-$.RAND_S-n.vorn,p=r.s1+$.RAND_S+n.hinten,m=$.RAND_Y+Math.abs(bd(i))*Math.max(n.vorn,n.hinten)+.02,h=0;for(let e of[a,o])for(let n=0;n<=d;n+=1/120){let a=i+e*n;if(a<f||a>p)continue;let o=t.xNach(n),s=this.halbBreite(t.rollt?`rolle`:`quer`)+$.RAND_X;if(!(o+s>r.x0&&o-s<r.x1))continue;let c=t.yNach(n)-$.PFOTEN_UNTER_FLUGBAHN;h=Math.max(h,r.oben+m-c)}let g=Math.max(p+.3,i+o*d),_=i;this.streif={h:r,A0:s,L:Math.max(h,s>0?s:0),sStart:_,sA:Math.max(f,i+.05),sB:p,sL:g,beruehrt:!1,zaehlt:this.aktiv&&this.schonzeit<=0},this.streif.zaehlt||this.zaehler.schutz++}messe(e,t){if(t<=0)return;this.messeEbenen(e);let n=this.k(),r=this.tier,i=this.strecke.hindernisse(e-4,e+4).filter(t=>t.s0<e+n.vorn+.6&&t.s1>e-n.hinten-.6&&t.x0<r.x+n.halb+.8&&t.x1>r.x-n.halb-.8);if(!i.length){this.inDurchdringung=!1;return}let a=r.pruefHaut(this.hautPuffer,+!!this.genauMessen),o=yd(e)+(this.hoehe?this.hoehe.boden:0),s=1/0,c=null,l=0,u=0,d=0,f=0;for(let t=0;t<a;t++){let n=this.hautPuffer[3*t],a=this.hautPuffer[3*t+1],p=this.hautPuffer[3*t+2];l=Math.max(l,-p),u=Math.max(u,p),d=Math.max(d,Math.abs(n)),f=Math.max(f,a-r.y);let m=r.x+n,h=e-p,g=o+a-yd(h);for(let e of i){let t=Math.max(e.x0-m,0,m-e.x1),n=Math.max(e.s0-h,0,h-e.s1),r=Math.max(-g,0,g-e.oben),i;i=t===0&&n===0&&r===0?-Math.min(m-e.x0,e.x1-m,h-e.s0,e.s1-h,g,e.oben-g):Math.hypot(t,n,r),i<s&&(s=i,c=e)}}let p=r.rollt?`rolle`:r.megaspringt?`mega`:r.springt?`sprung`:r.bremst?`bremsen`:r.sammelt?`sammeln`:r.duckt?`ducken`:Math.abs(r.querTempo)>.5?`wechsel`:`lauf`;if(this.halbJe[p]=Math.max(this.halbJe[p]??0,d),!r.rollt){let e=this.k();e.vorn=Math.max(e.vorn,l+.02),e.hinten=Math.max(e.hinten,u+.02),(p===`wechsel`||p===`sprung`||p===`mega`)&&(e.halbQuer=Math.max(e.halbQuer,d+.01)),e.oben=Math.max(e.oben,f)}if(s<this.kleinsterAbstand&&(this.kleinsterAbstand=s),s<0){let t={s:e,art:c?.art??`?`,tiefe:s,zustand:`y=${r.y.toFixed(2)} x=${r.x.toFixed(2)} zielX=${r.zielX.toFixed(2)} springt=${r.springt} mega=${r.megaspringt} rollt=${r.rollt} bremst=${r.bremst} v=${this.tempoJetzt.toFixed(1)} man=${this.manoever} anh=${r.anhebung.toFixed(2)} k=${r.zeitFaktor.toFixed(2)} box=${c?[c.x0,c.x1,c.s0,c.s1,c.oben].map(e=>e.toFixed(2)).join(`,`):``}`};this.inDurchdringung||(this.durchdringungen++,this.durchdringungsListe.length<30&&this.durchdringungsListe.push(t)),this.letzteDurchdringung=t;let n=this.durchdringungsListe[this.durchdringungsListe.length-1];n&&s<n.tiefe&&this.inDurchdringung&&Object.assign(n,t),this.inDurchdringung=!0}else this.inDurchdringung=!1}messeEbenen(e){let t=this.hoehe;if(!t)return;let n=this.ebenenMessung,r=this.tier,i=t.hoehe;if(!(af(e-6,e+6).length>0)&&!this.messeUeberall){this.hoeheVorher=null,this.inEbenenDurchdringung=!1,n.pfoteJetzt=NaN;return}this.hoeheVorher!==null&&!r.springt&&!t.uebergang&&(n.hoehenSprung=Math.max(n.hoehenSprung,Math.abs(i-this.hoeheVorher))),this.hoeheVorher=r.springt||t.uebergang?null:i,n.bilder++;let a=r.pruefHaut(this.hautPuffer,+!!this.genauMessen),o=yd(e),s=1/0,c=1/0;for(let n=0;n<a;n++){let i=this.hautPuffer[3*n],a=this.hautPuffer[3*n+1],l=this.hautPuffer[3*n+2],u=r.x+i,d=e-l,f=o+t.boden+a-yd(d),p=ff(u,d);c=Math.min(c,f-p);let m=vf(u,d,f);m<0&&m>-.05&&f>=p-.05&&(m=0),m<s&&(s=m)}n.pfoteJetzt=!r.springt&&!r.rollt&&!t.uebergang&&a>0?c:NaN,!r.springt&&!r.rollt&&!t.uebergang&&a>0?(n.pfoteMin=Math.min(n.pfoteMin,c),n.pfoteMax=Math.max(n.pfoteMax,c),n.pfoteN++):a>0&&(n.pfoteMin=Math.min(n.pfoteMin,c)),s<n.kleinsterAbstand&&(n.kleinsterAbstand=s),s<0?(this.inEbenenDurchdringung||(n.durchdringungen++,n.liste.length<30&&n.liste.push({s:e,tiefe:s,zustand:`x=${r.x.toFixed(2)} y=${r.y.toFixed(2)} boden=${t.boden.toFixed(2)} ${JSON.stringify(t.zustand())}`})),this.inEbenenDurchdringung=!0):this.inEbenenDurchdringung=!1}auffuellen(){this.kraft=$.KRAFT_HOECHST,this.vorsprung=$.VORSPRUNG_HOECHST,this.versteck=0,this.sauber=0}zustand(){return{vorsprung:this.vorsprung,kraft:this.kraft,futterRest:this.futterRest,sauber:Math.round(this.sauber*10)/10,versteck:this.versteck,tempo:this.tempoJetzt,grundtempo:this.grund,tempoFaktor:this.tempoFaktor,schonzeit:this.schonzeit,turboRest:this.turboRest,turboDauer:this.turboDauer,sammelt:this.warSammeln,aktiv:this.aktiv,zusammenstoesse:this.zusammenstoesse,manoever:this.manoever,anhebung:this.tier.anhebung,zeitFaktor:this.tier.zeitFaktor,zaehler:{...this.zaehler},kleinsterAbstand:this.kleinsterAbstand,durchdringungen:this.durchdringungen,letzteDurchdringung:this.letzteDurchdringung,durchdringungsListe:this.durchdringungsListe,koerper:this.koerper?{...this.koerper}:null,halbJe:{...this.halbJe},ebenen:{...this.ebenenMessung,liste:[...this.ebenenMessung.liste],hoehe:this.hoehe?{...this.hoehe.zustand(),zaehler:{...this.hoehe.zaehler},landungen:[...this.hoehe.landungen]}:null}}}messeUeberall=!1;ebenenMessungNeu(){Object.assign(this.ebenenMessung,{kleinsterAbstand:1/0,durchdringungen:0,liste:[],pfoteMin:1/0,pfoteMax:-1/0,pfoteN:0,hoehenSprung:0,abgewiesen:0,aufsprungErlaubt:0,deckeGesperrt:0,bilder:0}),this.hoeheVorher=null}static megaWeg(e){return e*(yg+vg/2)}},Ug=6,Wg=.9,Gg=1.2,Kg=22,qg=24,Jg=.35,Yg=.2,Xg=.6,Zg=.1,Qg=.7,$g=14,e_=class{flaeche;bahn=1;selbstlauf=!0;doppel=Jg;letzteEingabe=-999;zeit=0;letzterWechsel=-99;letzteRichtung=0;letzteRolle=-99;zaehler={wechsel:0,kleinsterAbstand:1/0,rollen:0,megasprung:0,gesten:0,stegOben:0,stegAbsprung:0,stegRampeHinab:0,unterfuehrungen:0};stegGezaehlt=new Set;stegVerlassen=new Map;durchlassGezaehlt=new Set;stegeGenommen=0;bisDucken=4;beruehrung=null;zeiger=new Map;ziehen=null;pinch=null;gesperrt=!1;kamera=null;kameraZaehler={pinch:0,rad:0,ziehen:0};beiEingabe=null;spiegeltSeiten=()=>!1;lauf=null;vorfuehrung=!1;gefuehrt=!1;gesten=[];vorige=null;haltenSeit=null;querZielX=null;letzteSeiteR=0;megaZiel=null;entschieden=new WeakSet;zufall=3107613;constructor(e){this.flaeche=e,window.addEventListener(`keydown`,e=>{let t=e.key.toLowerCase(),n=null;t===`arrowleft`||t===`a`?n=`links`:t===`arrowright`||t===`d`?n=`rechts`:t===`arrowup`||t===`w`||t===` `?n=`hoch`:(t===`arrowdown`||t===`s`)&&(n=`runter`),n&&(e.preventDefault(),e.repeat||this.gesten.push({art:n,hand:!0}))}),window.addEventListener(`keyup`,e=>{let t=e.key.toLowerCase();(t===`arrowdown`||t===`s`)&&(e.preventDefault(),this.gesten.push({art:`los`,hand:!0}))}),this.flaeche.addEventListener(`pointerdown`,e=>{if(e.pointerType!==`mouse`||e.button===0){this.zeiger.set(e.pointerId,{x:e.clientX,y:e.clientY});try{this.flaeche.setPointerCapture(e.pointerId)}catch{}if(this.zeiger.size>=2){if(this.beruehrung&&(this.beruehrung.zwei=!0),this.ziehen=null,this.gesperrt=!0,!this.pinch){let[e,t]=[...this.zeiger.keys()];this.pinch={a:e,b:t,d:this.fingerAbstand(e,t)}}}else this.gesperrt||(this.kamera?.ziehen()?this.ziehen={id:e.pointerId,x:e.clientX,y:e.clientY}:this.beruehrung||={id:e.pointerId,x:e.clientX,y:e.clientY,gefeuert:null,zwei:!1})}}),this.flaeche.addEventListener(`pointermove`,e=>{let t=this.zeiger.get(e.pointerId);if(!t)return;t.x=e.clientX,t.y=e.clientY;let n=this.pinch;if(n){if(e.pointerId!==n.a&&e.pointerId!==n.b)return;let t=this.fingerAbstand(n.a,n.b);t>4&&n.d>4&&(this.kamera?.zoomen(n.d/t),this.kameraZaehler.pinch++),n.d=t;return}let r=this.ziehen;if(r&&r.id===e.pointerId){this.kamera?.ziehen()&&(this.kamera.drehen(e.clientX-r.x,e.clientY-r.y),this.kameraZaehler.ziehen++),r.x=e.clientX,r.y=e.clientY;return}let i=this.beruehrung;if(!i||i.id!==e.pointerId||i.gefeuert||i.zwei)return;let a=this.wischArt(e.clientX-i.x,e.clientY-i.y);a&&(i.gefeuert=a,this.gesten.push({art:a,hand:!0}))});let t=(e,t)=>{if(!this.zeiger.delete(e.pointerId))return;if(this.pinch&&(e.pointerId===this.pinch.a||e.pointerId===this.pinch.b)&&(this.pinch=null),this.ziehen?.id===e.pointerId&&(this.ziehen=null),this.zeiger.size===0)this.gesperrt=!1;else if(!this.pinch&&this.zeiger.size>=2){let[e,t]=[...this.zeiger.keys()];this.pinch={a:e,b:t,d:this.fingerAbstand(e,t)}}let n=this.beruehrung;if(n&&n.id===e.pointerId){if(this.beruehrung=null,n.gefeuert===`runter`)this.gesten.push({art:`los`,hand:!0});else if(!n.gefeuert&&!t&&!n.zwei){let t=this.wischArt(e.clientX-n.x,e.clientY-n.y);t&&(this.gesten.push({art:t,hand:!0}),t===`runter`&&this.gesten.push({art:`los`,hand:!0}))}}};this.flaeche.addEventListener(`pointerup`,e=>t(e,!1)),this.flaeche.addEventListener(`pointercancel`,e=>t(e,!0)),this.flaeche.addEventListener(`wheel`,e=>{e.preventDefault();let t=e.deltaMode===1?16:e.deltaMode===2?400:1,n=Math.max(-300,Math.min(300,e.deltaY*t));n!==0&&(this.kamera?.zoomen(Math.exp(n*.0015)),this.kameraZaehler.rad++)},{passive:!1})}fingerAbstand(e,t){let n=this.zeiger.get(e),r=this.zeiger.get(t);return n&&r?Math.hypot(n.x-r.x,n.y-r.y):0}wischArt(e,t){return Math.max(Math.abs(e),Math.abs(t))<qg?null:Math.abs(e)>Math.abs(t)?e>0?`rechts`:`links`:t<0?`hoch`:`runter`}geste(e){this.gesten.push({art:e,hand:!1})}get vonHandAktiv(){return this.zeit-this.letzteEingabe<Ug}get spielzeit(){return this.zeit}get haelt(){return this.haltenSeit!==null}get ladung(){return this.haltenSeit===null||!this.lauf?.sammelt?0:Math.min($.LADUNG_HOECHST,this.zeit-this.haltenSeit)}setzeQuerZiel(e){this.querZielX=e}get letzteSeite(){return this.letzteSeiteR}brichSammelnAb(){this.haltenSeit=null}selbstlaufJetzt(){this.letzteEingabe=-999}verarbeite(e,t){let n=this.lauf;if(!n)return;e.hand&&(this.letzteEingabe=this.zeit,this.beiEingabe?.()),this.zaehler.gesten++;let r=this.vorige,i=r!==null&&!r.verbraucht&&this.zeit-r.zeit<=this.doppel+1e-6;if(e.art===`links`||e.art===`rechts`){let a=e.art===`links`?-1:1;if(this.spiegeltSeiten()&&(a=-a),e.hand&&(this.letzteSeiteR=a),i&&r&&(r.art===`links`||r.art===`rechts`)&&r.r===a){r.verbraucht=!0,this.doppelSeite(a,r.bahnVorher,t,n);return}let o=this.bahn;if(this.vorige={art:e.art,zeit:this.zeit,bahnVorher:o,verbraucht:!1,r:a},n.querGesperrt)return;let s=Math.max(0,Math.min(2,this.bahn+a));if(s===this.bahn)return;n.querPruefen(Ep[s],!1,!0)&&(this.bahn=s,n.zaehler.bahnwechsel++);return}if(e.art===`hoch`){if(i&&r&&r.art===`hoch`){r.verbraucht=!0,n.megasprung();return}if(this.vorige={art:`hoch`,zeit:this.zeit,bahnVorher:this.bahn,verbraucht:!1,r:0},n.sammelt||this.haltenSeit!==null)return;n.springen();return}if(e.art===`runter`){this.vorige={art:`runter`,zeit:this.zeit,bahnVorher:this.bahn,verbraucht:!1,r:0},n.ducken(),this.haltenSeit=this.zeit;return}if(this.haltenSeit===null)return;let a=Math.min($.LADUNG_HOECHST,this.zeit-this.haltenSeit);this.haltenSeit=null,n.sammelt&&(n.sammeln(!1),n.turboAusLadung(a))}doppelSeite(e,t,n,r){if(r.querGesperrt||r.obenOderAbsprung)return;let i=Math.max(0,Math.min(2,t+2*e));if(i===t)return;if(Math.abs(i-t)!==2){if(this.bahn!==i||n.querRest<Zg)return;n.kannRollen&&r.querPruefen(Ep[i],!0,!1)&&r.rolle(e,Ep[i]);return}if(n.kannRollen&&r.querPruefen(Ep[i],!0,!1)){this.bahn=i,r.rolle(e,Ep[i]);return}let a=Math.max(0,Math.min(2,this.bahn+e));a!==this.bahn&&r.querPruefen(Ep[a],!1,!0)&&(this.bahn=a,r.zaehler.bahnwechsel++)}aktualisiere(e,t,n,r,i){this.zeit+=e;let a=this.lauf;for(;this.gesten.length;)this.verarbeite(this.gesten.shift(),t);a&&this.haltenSeit!==null&&!a.sammelt&&this.zeit-this.haltenSeit>$.SAMMELN_AB&&!t.springt&&!t.rollt&&!a.querGesperrt&&a.sammeln(!0);let o=(this.selbstlauf||this.vorfuehrung||this.kamera?.ziehen()===!0)&&!this.vonHandAktiv&&!this.gefuehrt,s=n.hindernisse(r-1,r+26),c=i*og,l=i*cg;if(o&&a?this.selbstEntscheiden(e,t,n,r,s,c+2*l,i,a):this.megaZiel=null,a&&this.ebenenZaehlen(t,r,a),!o&&!this.gefuehrt&&a&&!a.aktiv)for(let e of s){let n=e.s-r;if(!(!(Math.abs(t.x-Ep[e.bahn])<1.15||Math.abs(t.zielX-Ep[e.bahn])<.2)||n<=0)){if(!e.hoch)n<c*.5+l+.2&&!t.springt&&a.springen();else if(Math.abs(t.zielX-Ep[e.bahn])<.5){let r=this.megaWeg(t,i);n<r&&t.kannMegaspringen&&!a.sammelt?a.megasprung(!0):n<r*.8&&!t.springt&&this.ausweichen(e,a)}}}t.zuBahn(this.querZielX??Ep[this.bahn])}ebenenZaehlen(e,t,n){if(!$d())return;let r=cf(`steg`,t,3,70);if(r){let i=Math.abs(e.x-r.x)<=Z.BAND;i&&n.grundlinie>Z.HOEHE-.1&&!this.stegGezaehlt.has(r.nr)&&(this.stegGezaehlt.add(r.nr),this.zaehler.stegOben++),this.stegGezaehlt.has(r.nr)&&!this.stegGezaehlt.has(-1-r.nr)&&(!i&&t<r.s3-.5&&n.grundlinie<.3&&t>r.s1?(this.stegGezaehlt.add(-1-r.nr),this.zaehler.stegAbsprung++):t>=r.s3&&i&&(this.stegGezaehlt.add(-1-r.nr),this.zaehler.stegRampeHinab++))}let i=cf(`unterfuehrung`,t,3,10);i&&t>i.s1&&!this.durchlassGezaehlt.has(i.nr)&&(this.durchlassGezaehlt.add(i.nr),this.zaehler.unterfuehrungen++)}megaWeg(e,t){let n=0,r=-1;for(let t=0;t<2;t+=1/60){let i=e.yVorschau(`mega`,t);i>r&&(r=i,n=t)}return t*n}ausweichen(e,t){for(let n of[-1,1]){let r=e.bahn+n;if(!(r<0||r>2||r===this.bahn)&&t.querPruefen(Ep[r],!1,!1))return this.bahn=Math.max(0,Math.min(2,this.bahn+Math.sign(r-this.bahn))),!0}return!1}wuerfel(){return this.zufall=Math.imul(this.zufall,1664525)+0x3c6ef35f>>>0,this.zufall/4294967296}selbstEntscheiden(e,t,n,r,i,a,o,s){let c=n.futterIm(r+.5,r+24);if(this.megaZiel&&this.megaZiel.s1<r&&(this.megaZiel=null),!this.megaZiel&&t.hatSonder)for(let e of i){let t=e.s-r;if(!(!e.hoch||t<17||t>25||this.entschieden.has(e))&&(this.entschieden.add(e),!i.some(t=>t!==e&&t.bahn===e.bahn&&Math.abs(t.s-e.s)<10)&&s.kraft>=$.MEGA_KOSTEN&&Math.abs(e.bahn-this.bahn)<=1&&this.wuerfel()<Qg)){this.megaZiel=e;break}}let l=[0,0,0];for(let e=0;e<3;e++){for(let t of i){let n=t.s-r;t!==this.megaZiel&&t.bahn===e&&n>-1&&n<Kg&&(l[e]-=(t.hoch?9:6)*(1-n/26))}for(let t of c)Math.abs(t.x-Ep[e])<.4&&(l[e]+=1.2*(1-(t.s-r)/30)+(t.y>.8?.4:0));l[e]-=Math.abs(e-this.bahn)*.35,e===1&&(l[e]+=.15)}let u=$d()?cf(`steg`,r,0,70):null;if(u){let e=u.nr%2==0,n=Math.abs(t.x-u.x)<=Z.BAND;n&&s.grundlinie>.3?(this.stegVerlassen.has(u.nr)||(this.stegeGenommen++,this.stegVerlassen.set(u.nr,this.stegeGenommen%2==1?`absprung`:`rampe`)),this.stegVerlassen.get(u.nr)===`absprung`&&r>u.s2-12&&r<u.s2-2&&pf(u,r)>1.5?l[1]+=40:l[u.bahn]+=30):e&&r>u.s0-20&&r<u.s0+1&&!i.some(e=>e.bahn===u.bahn&&e.s1>r-1&&e.s0<u.s0+1)?l[u.bahn]+=12:!n&&r>u.s0-20&&r<u.s3+1&&(l[u.bahn]-=30)}if(this.megaZiel){let e=this.megaZiel;i.some(t=>t!==e&&t.bahn===e.bahn&&t.s1>r-1&&t.s0<e.s0)?this.megaZiel=null:l[e.bahn]+=10}for(let e of i){let t=e.s-r;e.bahn===this.bahn&&t>0&&t<14&&c.some(t=>Math.abs(t.x-Ep[e.bahn])<.4&&Math.abs(t.s-e.s)<1&&t.y>1.2)&&(l[this.bahn]+=8)}let d=this.bahn;for(let e=0;e<3;e++)l[e]>l[d]+.25&&(d=e);if(d!==this.bahn&&!t.springt&&!t.rollt&&!s.sammelt){let e=Math.sign(d-this.bahn),n=this.zeit-this.letzterWechsel,a=i.some(e=>e.bahn===this.bahn&&e.s-r>0&&e.s-r<9),c=e===-this.letzteRichtung;if(n>=Wg&&(!c||n>=Gg||a)){let a=this.bahn+2*e,c=!i.some(t=>(t.bahn===a||t.bahn===this.bahn+e)&&t.s1>r-1&&t.s0<r+o*1.6+4);Math.abs(d-this.bahn)===2&&this.zeit-this.letzteRolle>=$g&&t.kannRollen&&!this.megaZiel&&c&&s.querPruefen(Ep[a],!0,!1)?(this.bahn=a,s.rolle(e,Ep[a]),this.letzteRolle=this.zeit,this.zaehler.rollen++,this.gewechselt(n,e)):!i.some(t=>t.bahn===this.bahn+e&&t.s1>r-1&&t.s0<r+o*.7+2.5)&&s.querPruefen(Ep[this.bahn+e],!1,!1)&&(this.bahn+=e,this.gewechselt(n,e))}}for(let e of i){let n=e.s-r;e.bahn!==this.bahn||n<=0||(e===this.megaZiel?Math.abs(t.x-Ep[e.bahn])<.3&&n<this.megaWeg(t,o)+.1&&t.kannMegaspringen&&(s.megasprung()===`ok`&&this.zaehler.megasprung++,this.megaZiel=null):!e.hoch&&n<a*.5+.3&&!t.springt&&s.springen())}if(this.bisDucken-=e,this.bisDucken<=0){let e=!i.some(e=>e.bahn===this.bahn&&e.s-r>-.5&&e.s-r<12),n=Math.abs(t.querTempo)<.5&&!t.springt&&!t.duckt&&!t.rollt;this.bisDucken=e&&n&&s.ducken()?5+this.zeit*7.31%4:.4}}gewechselt(e,t){this.letzterWechsel>-99&&(this.zaehler.kleinsterAbstand=Math.min(this.zaehler.kleinsterAbstand,e)),this.zaehler.wechsel++,this.letzterWechsel=this.zeit,this.letzteRichtung=t}},t_=new K(22,11,30),n_=3e3,r_=class{regen;material;boeZeit=0;boe=0;wind=0;constructor(){let e=new Yi(1,1);e.translate(0,-.5,0);let t=new Uu(4711),n=new Float32Array(n_*4);for(let e=0;e<n_;e++)n[e*4]=t.zahl()*t_.x,n[e*4+1]=t.zahl()*t_.y,n[e*4+2]=t.zahl()*t_.z,n[e*4+3]=t.zahl();this.material=new oa({uniforms:{uZeit:Hf.uZeit,uKamera:{value:new K},uKasten:{value:t_.clone()},uStaerke:{value:0},uFarbe:{value:new Y(.7,.75,.85)},uSchraeg:{value:0},uRichtung:{value:new W(0,-1)},uNebelDichte:Hf.uNebelDichte,...Yu,...xf},vertexShader:`
        ${wd}
        attribute vec4 aVersatz;
        uniform float uZeit;
        uniform vec3 uKamera;
        uniform vec3 uKasten;
        uniform float uSchraeg;
        uniform vec2 uRichtung;
        varying float vHell;
        varying vec2 vUv;
        varying float vTiefe;
        varying float vTrocken;
        ${Sf}
        void main() {
          float tempo = 11.0 + aVersatz.w * 4.0;
          vec3 p = aVersatz.xyz;
          p.y = mod(p.y - uZeit * tempo, uKasten.y);
          // Wind treibt seitlich
          p.x = p.x + uSchraeg * (uKasten.y - p.y) * 0.9;
          // Kasten vor der Kamera in Blickrichtung (Blick nach vorn, -z: wie bisher 3/4 vor, 1/4 hinter ihr)
          vec3 mitte = uKamera - vec3(uKasten.x * 0.5 - uRichtung.x * uKasten.x * 0.3, 2.0, uKasten.z * 0.5 - uRichtung.y * uKasten.z * 0.25);
          vec3 w = mitte + vec3(mod(p.x - mitte.x, uKasten.x), p.y, mod(p.z - mitte.z, uKasten.z));
          // der Kasten folgt dem Gelände (bergauf vor der Kamera höher)
          w.y += gelaendeBei(w.z).x - gelaendeBei(uKamera.z).x;
          vec3 fall = normalize(vec3(-uSchraeg * 0.9, -1.0, 0.0));
          float laenge = 0.55 + aVersatz.w * 0.35;
          vec3 zurKamera = normalize(uKamera - w);
          vec3 quer = normalize(cross(fall, zurKamera));
          // Breite wächst mit dem Abstand (mindestens rund 1,5 Bildpunkte), sonst verschwinden die Streifen
          float breite = max(0.02, length(uKamera - w) * 0.003);
          vec3 pos = w + quer * position.x * breite + fall * (-position.y) * laenge;
          vec4 mv = viewMatrix * vec4(pos, 1.0);
          vTiefe = -mv.z;
          vHell = 0.5 + aVersatz.w * 0.5;
          // Version 0.7: im Durchlass regnet es nicht (Streifen unter der Decke ausgeblendet)
          vTrocken = 1.0 - tunnelInnen(pos);
          vUv = uv;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uStaerke;
        uniform vec3 uFarbe;
        uniform float uNebelDichte;
        varying float vHell;
        varying vec2 vUv;
        varying float vTiefe;
        varying float vTrocken;
        void main() {
          float a = (1.0 - abs(vUv.x * 2.0 - 1.0)) * smoothstep(0.0, 0.3, vUv.y) * (1.0 - smoothstep(0.7, 1.0, vUv.y));
          float n = uNebelDichte * vTiefe;
          float nah = smoothstep(0.6, 2.5, vTiefe);
          gl_FragColor = vec4(uFarbe * a * vHell * uStaerke * 0.42 * exp(-n * n) * nah * vTrocken, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,blending:2,depthWrite:!1,side:2,fog:!1}),this.regen=new Lr(e,this.material,n_),this.regen.geometry.setAttribute(`aVersatz`,new kr(n,4)),this.regen.frustumCulled=!1,this.regen.renderOrder=5,this.regen.count=0}setzeDichte(e){this.dichte=Math.min(n_,e)}dichte=2e3;aktualisiere(e,t,n,r,i,a,o=0,s=-1){this.boeZeit+=e;let c=this.boeZeit,l=Math.max(0,Math.sin(c*.37)*.6+Math.sin(c*.83+1.3)*.35+Math.sin(c*1.9+.4)*.15)**1.6*i;this.boe+=(l-this.boe)*Math.min(1,e*2.2),this.wind=r,Hf.uWind.value=r,Hf.uBoe.value=this.boe;let u=this.material.uniforms;u.uKamera.value.copy(t.position),u.uRichtung.value.set(o,s),u.uStaerke.value=n,u.uSchraeg.value=.12+r*.25+this.boe*.55,u.uFarbe.value.copy(a),this.regen.count=n>.01?Math.round(this.dichte*Math.min(1,n*1.2)):0,this.regen.visible=this.regen.count>0}},i_=96,a_=class{punkte;pos;alter;tempo;lebt;naechster=0;staub;constructor(e=`funke`){this.staub=e===`staub`;let t=new Ln;this.pos=new Float32Array(288),this.alter=new Float32Array(i_).fill(1),this.lebt=new Float32Array(i_),this.tempo=new Float32Array(288),t.setAttribute(`position`,new Tn(this.pos,3)),t.setAttribute(`aAlter`,new Tn(this.alter,1));let n=new oa({uniforms:{uFarbe:{value:this.staub?new Y(.55,.5,.44):new Y(1,.75,.35).multiplyScalar(3)},uSkala:{value:600},uGroesse:{value:this.staub?.22:.06},uDeckung:{value:this.staub?.55:0},...Yu},vertexShader:`
        ${wd}
        attribute float aAlter;
        uniform float uSkala;
        uniform float uGroesse;
        uniform float uDeckung;
        varying float vAlter;
        void main() {
          vAlter = aAlter;
          vec4 w = modelMatrix * vec4(position, 1.0);
          w.y += gelaendeBei(w.z).x;
          vec4 mv = viewMatrix * w;
          // Funke: wird kleiner; Staub (uDeckung > 0): quillt auf
          float g = uDeckung > 0.0 ? 0.5 + aAlter : 1.0 - aAlter;
          gl_PointSize = g * uSkala * uGroesse / max(-mv.z, 0.1);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform vec3 uFarbe;
        uniform float uDeckung;
        varying float vAlter;
        void main() {
          vec2 d = gl_PointCoord * 2.0 - 1.0;
          float a = exp(-dot(d, d) * 4.0) * (1.0 - vAlter);
          if (vAlter >= 1.0) discard;
          // Funke additiv (Farbe mal Stärke), Staub deckend mit weichem Rand
          gl_FragColor = uDeckung > 0.0 ? vec4(uFarbe, a * uDeckung) : vec4(uFarbe * a, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,blending:this.staub?1:2,depthWrite:!1});this.punkte=new li(t,n),this.punkte.frustumCulled=!1,this.punkte.renderOrder=6}setzeFarbe(e){this.punkte.material.uniforms.uFarbe.value.copy(e)}setzeHoehe(e){this.punkte.material.uniforms.uSkala.value=e}ausloesen(e,t=10){for(let n=0;n<t;n++){let t=this.naechster;this.naechster=(this.naechster+1)%i_,this.pos[t*3]=e.x,this.pos[t*3+1]=e.y,this.pos[t*3+2]=e.z;let n=Math.random()*Math.PI*2,r=Math.random()*.8+.4,i=Math.random()*1.6+.6;this.staub?(this.tempo[t*3]=Math.cos(n)*i*.45,this.tempo[t*3+1]=r*.7,this.tempo[t*3+2]=Math.sin(n)*i*.3+.6):(this.tempo[t*3]=Math.cos(n)*i,this.tempo[t*3+1]=r*2.2,this.tempo[t*3+2]=Math.sin(n)*i-2.5),this.alter[t]=0,this.lebt[t]=1}}aktualisiere(e){let t=!1;for(let n=0;n<i_;n++)this.lebt[n]&&(t=!0,this.alter[n]+=e*(this.staub?1.1:2.4),this.alter[n]>=1&&(this.alter[n]=1,this.lebt[n]=0),this.tempo[n*3+1]-=(this.staub?.8:6)*e,this.pos[n*3]+=this.tempo[n*3]*e,this.pos[n*3+1]+=this.tempo[n*3+1]*e,this.pos[n*3+2]+=this.tempo[n*3+2]*e);t&&(this.punkte.geometry.attributes.position.needsUpdate=!0,this.punkte.geometry.attributes.aAlter.needsUpdate=!0)}},o_=[{name:`rolle_links`,titel:`Rolle nach links`,satz:`Zweimal schnell nach links wischen: Das Tier rollt über zwei Bahnen zur Seite.`},{name:`rolle_rechts`,titel:`Rolle nach rechts`,satz:`Zweimal schnell nach rechts wischen: dieselbe Rolle zur anderen Seite.`},{name:`megasprung`,titel:`Megasprung`,satz:`Zweimal schnell nach oben wischen: Der Megasprung trägt über hohe Hindernisse und kostet einen Abschnitt Kraft.`},{name:`turbo`,titel:`Kräfte sammeln und Turbo`,satz:`Nach unten wischen und halten: Das Tier sammelt Kräfte. Beim Loslassen kommt der Turbo.`},{name:`frontal`,titel:`Zusammenstoß von vorn`,satz:`Kommt das Tier nicht mehr über ein Hindernis, bremst es kurz davor und läuft daneben vorbei. Das kostet ein Drittel Vorsprung.`},{name:`seitlich`,titel:`Seitlich abgedrängt`,satz:`Steht neben dem Tier ein Hindernis, kommt es nicht hinüber: Es wird zurückgedrängt und bleibt in seiner Bahn.`},{name:`gestreift`,titel:`Hindernis gestreift`,satz:`Ein Sprung, der knapp an der Kante endet, wird angehoben: Das Tier kommt darüber und verliert nur etwas Tempo.`},{name:`unterfuehrung`,titel:`Unterführung`,satz:`Durch den Durchlass unter dem Bahndamm: Drinnen ist es dunkel, oben ist die Decke, ein Megasprung geht hier nicht.`},{name:`steg_rampe`,titel:`Steg: Rampe hinauf und Absprung`,satz:`Über die Rampe auf den Steg aus Containern, oben entlang und mit einem Wisch zur Seite wieder hinunter.`},{name:`steg_mega`,titel:`Megasprung auf den Steg`,satz:`Megasprung neben dem Steg und im Flug zur Seite wischen: Das Tier landet oben.`},{name:`kamera_nah`,titel:`Kamera nah`,satz:`Die Kamera rückt dicht an das Tier heran.`},{name:`kamera_weit`,titel:`Kamera weit`,satz:`Mehr Überblick über die Strecke.`},{name:`kamera_oben`,titel:`Kamera von oben`,satz:`Blick von oben auf alle drei Bahnen.`},{name:`kamera_seite`,titel:`Kamera von der Seite`,satz:`Von der Seite sieht man die Sprünge am besten.`},{name:`kamera_vorn`,titel:`Kamera von vorn`,satz:`Das Tier läuft auf die Kamera zu. Warnzeichen zeigen Hindernisse, die noch nicht im Bild sind.`},{name:`kamera_frei`,titel:`Kamera frei`,satz:`Knopf „Kamera frei“: Mit einem Finger ziehen dreht die Kamera um das Tier, mit zwei Fingern zoomen.`},{name:`kamera_fahrt`,titel:`Kamerafahrt`,satz:`Einmal um das Tier herum, danach wieder von hinten.`}],s_=[`unterfuehrung`,`steg_rampe`,`steg_mega`],c_=40,l_=1.2,u_=class{welt;aktiv=!1;text=null;ergebnisse=[];dauer=0;liste=[];index=-1;t=0;pause=0;phase=``;phaseT=0;ziel=null;versuche=0;vorher={};erledigt=new WeakSet;letzterBahnschritt=-99;freiStart=0;bauwerk=null;beiWechsel=null;constructor(e){this.welt=e}starte(e){let t=this.welt,n=o_.filter(e=>$d()||!s_.includes(e.name));this.liste=e?n.filter(t=>t.name===e):[...n],this.liste.length||(this.liste=[...n]),this.ergebnisse.length=0,this.index=-1,this.dauer=0,this.aktiv=!0,t.steuerung.vorfuehrung=!0,t.steuerung.selbstlaufJetzt(),t.lauf.auffuellen(),this.pause=.6,this.text=null,this.beiWechsel?.()}abbrechen(){this.aktiv&&this.beende()}beende(){let e=this.welt;this.aktiv=!1,this.text=null,e.steuerung.vorfuehrung=!1,e.steuerung.gefuehrt=!1,e.lauf.vorfuehrung=!1,e.lauf.auffuellen(),e.fuehrung.aktuell!==`hinten`&&e.fuehrung.setze(`hinten`),this.beiWechsel?.()}get schritt(){return this.index>=0&&this.index<this.liste.length?this.liste[this.index].name:``}aktualisiere(e){if(!this.aktiv||e<=0)return;if(this.dauer+=e,this.pause>0){this.pause-=e,this.pause<=0&&this.naechster();return}if(this.index<0||this.index>=this.liste.length)return;this.t+=e,this.phaseT+=e;let t=this.schritten(this.liste[this.index].name,e);(t||this.t>c_)&&this.schrittEnde(t)}naechster(){this.index++;let e=this.welt;if(this.index>=this.liste.length){this.beende();return}let t=this.liste[this.index];this.text=t,this.t=0,this.phase=`anfang`,this.phaseT=0,this.ziel=null,this.bauwerk=null,this.versuche=0;let n=e.lauf.zaehler;this.vorher={sprung:n.sprung,rolle:n.rolle,megasprung:n.megasprung,turbo:n.turbo,sammeln:n.sammeln,frontal:n.frontal,seitlich:n.seitlich,gestreift:n.gestreift},t.name===`megasprung`&&e.lauf.auffuellen(),this.beiWechsel?.()}schrittEnde(e){let t=this.welt,n=t.lauf.zaehler,r={};for(let e of Object.keys(this.vorher))n[e]!==this.vorher[e]&&(r[e]=n[e]-this.vorher[e]);this.ergebnisse.push({name:this.liste[this.index].name,gezeigt:e,dauer:Math.round(this.t*10)/10,zaehler:r,versuche:this.versuche}),t.steuerung.gefuehrt=!1,t.lauf.vorfuehrung=!1,this.pause=l_}get s(){return this.welt.s}belegt(e,t,n=[0,1,2]){let r=this.s;return this.welt.strecke.hindernisse(r+e-3,r+t+3).filter(i=>i.s1>r+e&&i.s0<r+t&&n.includes(i.bahn))}zurBahn(e){let t=this.welt.steuerung,n=this.welt.tier;if(t.bahn!==e&&this.welt.lauf.dauer-this.letzterBahnschritt>.9&&!n.springt&&!n.rollt){let n=t.bahn+Math.sign(e-t.bahn);this.welt.lauf.querPruefen(Ep[n],!1,!1)&&(t.bahn=n,this.letzterBahnschritt=this.welt.lauf.dauer)}return t.bahn===e&&Math.abs(n.x-Ep[e])<.03&&n.querRest<=0}vermeide(e=null){let t=this.welt,n=t.steuerung,r=t.tier,i=Math.max(t.lauf.tempo,1);for(let a of this.belegt(-.5,14,[n.bahn])){if(a===e)continue;let o=a.s-this.s;if(a.hoch){if(o<12&&!r.springt){for(let e of[n.bahn-1,n.bahn+1])if(!(e<0||e>2)&&!this.belegt(-1,16,[e]).length&&t.lauf.querPruefen(Ep[e],!1,!1)){n.bahn=e;break}}}else o>0&&o<i*.78*.5+.3+i*.12&&!r.springt&&t.lauf.springen()}}geste(e){this.welt.steuerung.geste(e)}seite(e){let t=e;this.welt.steuerung.spiegeltSeiten()&&(t=-t),this.geste(t<0?`links`:`rechts`)}setzePhase(e){this.phase=e,this.phaseT=0}fuehren(e){this.welt.steuerung.gefuehrt=e,this.welt.lauf.vorfuehrung=e}kamera(e){this.welt.fuehrung.aktuell!==e&&this.welt.fuehrung.setze(e)}suche(e,t,n){let r=this.s,i=null;for(let a of this.welt.strecke.hindernisse(r+e,r+t))!this.erledigt.has(a)&&n(a)&&(!i||a.s<i.s)&&(i=a);return i}bahnFrei(e,t,n=10,r=6){return e<0||e>2?!1:!this.welt.strecke.hindernisse(t.s-n-3,t.s+r+3).some(i=>i!==t&&i.bahn===e&&i.s1>t.s-n&&i.s0<t.s+r)}schritten(e,t){let n=this.welt,r=n.steuerung,i=n.lauf,a=n.tier;switch(e){case`rolle_links`:case`rolle_rechts`:{let t=e===`rolle_links`?-1:1,n=t<0?2:0;if(this.phase===`anfang`&&(this.kamera(`hinten`),this.fuehren(!0),this.setzePhase(`hin`)),this.phase===`hin`)this.vermeide(),this.zurBahn(n)&&!a.springt&&!a.duckt&&this.belegt(-1,16).length===0&&this.phaseT>.4&&(this.seite(t),this.versuche++,this.setzePhase(`doppel`));else if(this.phase===`doppel`)this.phaseT>=.12&&(this.seite(t),this.setzePhase(`zeigen`));else if(this.phase===`zeigen`&&this.phaseT>1.6){if(i.zaehler.rolle>this.vorher.rolle)return!0;this.setzePhase(`hin`)}return!1}case`megasprung`:if(this.phase===`anfang`&&(this.kamera(`hinten`),this.fuehren(!0),this.setzePhase(`suchen`)),this.phase===`suchen`){this.vermeide();let e=this.suche(16,90,e=>e.hoch&&this.bahnFrei(e.bahn,e,12,6));e&&Math.abs(e.bahn-r.bahn)<=2&&(this.ziel=e,this.setzePhase(`hin`))}if(this.phase===`hin`&&this.ziel){let e=this.ziel;this.vermeide(e),this.zurBahn(e.bahn);let t=(e.s0+e.s1)/2-this.s;t<-1?(this.erledigt.add(e),this.setzePhase(`suchen`)):r.bahn===e.bahn&&Math.abs(a.x-Ep[e.bahn])<.3&&t<=r.megaWeg(a,i.tempo)+.3&&!a.springt&&(this.geste(`hoch`),this.versuche++,this.setzePhase(`doppel`))}else if(this.phase===`doppel`)this.phaseT>=.1&&(this.geste(`hoch`),this.setzePhase(`zeigen`));else if(this.phase===`zeigen`&&this.ziel&&this.s>this.ziel.s1+4&&!a.springt){if(this.erledigt.add(this.ziel),i.zaehler.megasprung>this.vorher.megasprung)return!0;this.setzePhase(`suchen`)}return!1;case`turbo`:if(this.phase===`anfang`&&(this.kamera(`hinten`),this.fuehren(!0),this.setzePhase(`warten`)),this.phase===`warten`)this.vermeide(),this.belegt(-.5,22,[r.bahn]).length===0&&!a.springt&&this.phaseT>.5&&(this.geste(`runter`),this.versuche++,this.setzePhase(`halten`));else if(this.phase===`halten`)this.phaseT>=1.6&&(this.geste(`los`),this.fuehren(!1),this.setzePhase(`turbo`));else if(this.phase===`turbo`&&!i.imTurbo&&this.phaseT>1)return this.phaseT>1.6||i.zaehler.turbo>this.vorher.turbo;return!1;case`frontal`:case`gestreift`:if(this.phase===`anfang`&&(this.kamera(`hinten`),this.fuehren(!0),this.setzePhase(`suchen`)),e===`frontal`&&i.zaehler.frontal>this.vorher.frontal&&i.manoever===``&&this.phase!==`zeigen`)return!0;if(this.phase===`suchen`){this.vermeide();let e=this.suche(14,80,e=>!e.hoch&&this.bahnFrei(e.bahn,e,12,2)&&(this.bahnFrei(e.bahn-1,e,3,8)||this.bahnFrei(e.bahn+1,e,3,8)));e&&(this.ziel=e,this.setzePhase(`hin`))}if(this.phase===`hin`&&this.ziel){let t=this.ziel;this.vermeide(t),this.zurBahn(t.bahn);let n=i.abstandZu(t);if(n<-1||r.bahn!==t.bahn&&n<6)this.erledigt.add(t),this.setzePhase(`suchen`);else if(e===`gestreift`&&r.bahn===t.bahn&&n<9&&!a.springt){let e=i.sprungTest(t);e===`streif`?(this.geste(`hoch`),this.versuche++,this.setzePhase(`zeigen`)):n<3.2&&(e===`frei`&&this.geste(`hoch`),this.erledigt.add(t),this.setzePhase(`suchen`))}else e===`frontal`&&r.bahn===t.bahn&&n<6&&(this.versuche++,this.setzePhase(`zeigen`))}else if(this.phase===`zeigen`&&this.ziel&&this.s>this.ziel.s1+2&&i.manoever===``&&this.phaseT>.5){if(this.erledigt.add(this.ziel),(e===`frontal`?i.zaehler.frontal-this.vorher.frontal:i.zaehler.gestreift-this.vorher.gestreift)>0)return!0;this.setzePhase(`suchen`)}return!1;case`seitlich`:if(this.phase===`anfang`&&(this.kamera(`hinten`),this.fuehren(!0),this.setzePhase(`suchen`)),this.phase===`suchen`){this.vermeide();let e=this.suche(16,80,e=>[e.bahn-1,e.bahn+1].some(t=>this.bahnFrei(t,e,14,6)));e&&(this.ziel=e,this.setzePhase(`hin`))}if(this.phase===`hin`&&this.ziel){let e=this.ziel,t=[e.bahn-1,e.bahn+1].filter(t=>this.bahnFrei(t,e,14,6)).sort((e,t)=>Math.abs(e-r.bahn)-Math.abs(t-r.bahn))[0];if(this.vermeide(e),t===void 0)return this.erledigt.add(e),this.setzePhase(`suchen`),!1;this.zurBahn(t);let n=i.abstandZu(e);n<-.5||r.bahn!==t&&n<5?(this.erledigt.add(e),this.setzePhase(`suchen`)):r.bahn===t&&a.querRest<=0&&n<.35-.25*Math.min(2,this.versuche)&&(this.seite(Math.sign(e.bahn-t)),this.versuche++,this.setzePhase(`zeigen`))}else if(this.phase===`zeigen`&&this.ziel&&this.phaseT>1.3){if(this.erledigt.add(this.ziel),i.zaehler.seitlich>this.vorher.seitlich)return!0;this.setzePhase(`suchen`)}return!1;case`unterfuehrung`:if(this.phase===`anfang`){this.kamera(`hinten`),this.fuehren(!1);let e=cf(`unterfuehrung`,this.s+20);if(!e)return!0;e.s0-this.s>160&&n.setzeStart(e.s0-70),this.bauwerk={s0:e.s0,s1:e.s1,s2:e.s1,s3:e.s1,x:0},this.setzePhase(`hin`)}return this.phase===`hin`&&!!this.bauwerk&&this.s>this.bauwerk.s3+10;case`steg_rampe`:case`steg_mega`:{let t=e===`steg_mega`;if(this.phase===`anfang`){this.kamera(`hinten`),this.fuehren(!0);let e=cf(`steg`,this.s+45);if(!e)return!0;e.s0-this.s>160&&n.setzeStart(e.s0-70),this.bauwerk={s0:e.s0,s1:e.s1,s2:e.s2,s3:e.s3,x:e.x},i.auffuellen(),this.setzePhase(`hin`)}let o=this.bauwerk;if(!o)return!0;let s=Math.abs(a.x-o.x)<=Z.BAND&&i.grundlinie>Z.HOEHE-.1;if(this.phase===`hin`)t?(this.vermeide(),this.zurBahn(1),this.s>o.s2-26?this.setzePhase(`anfang`):this.s>o.s1+3&&r.bahn===1&&Math.abs(a.x)<.05&&!a.springt&&this.belegt(-1,24,[1]).length===0&&(this.geste(`hoch`),this.versuche++,this.setzePhase(`doppel`))):(this.vermeide(),this.zurBahn(Ep.indexOf(o.x)),s?this.setzePhase(`oben`):this.s>o.s1+4&&this.setzePhase(`anfang`));else if(this.phase===`doppel`)this.phaseT>=.1&&(this.geste(`hoch`),this.setzePhase(`flug`));else if(this.phase===`flug`)this.phaseT>=.55&&(this.seite(Math.sign(o.x)),this.setzePhase(`zeigen`));else if(this.phase===`zeigen`){if(this.phaseT>1.6){if(s)return!0;this.setzePhase(`anfang`)}}else if(this.phase===`oben`)this.s>o.s2-14&&!a.springt&&this.belegt(-1,14,[1]).length===0?(this.seite(-Math.sign(o.x)),this.versuche++,this.setzePhase(`ab`)):this.s>o.s2-2&&this.setzePhase(`ab`);else if(this.phase===`ab`&&this.phaseT>1.2&&!a.springt&&!n.hoehe.uebergang)return i.grundlinie<.05||this.s>o.s3;return!1}case`kamera_nah`:case`kamera_weit`:case`kamera_oben`:return this.fuehren(!1),this.kamera(e===`kamera_nah`?`nah`:e===`kamera_weit`?`weit`:`oben`),this.t>5;case`kamera_seite`:return this.fuehren(!1),this.kamera(`seite`),this.phase===`anfang`&&this.t>1.8&&!a.springt&&this.belegt(-.5,8,[r.bahn]).length===0&&(i.springen(),this.setzePhase(`gesprungen`)),this.t>6;case`kamera_vorn`:return this.fuehren(!1),this.kamera(`vorn`),this.t>9;case`kamera_frei`:{this.fuehren(!1),this.phase===`anfang`&&(n.fuehrung.frei({erhebung:22}),this.freiStart=n.fuehrung.freiLage.azimut,this.setzePhase(`drehen`));let e=this.phaseT,t=Math.min(1,e/7),r=t*t*t*(t*(t*6-15)+10),i=(t,n,r,i)=>t+(n-t)*(.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,(e-r)/(i-r))))),a=e<2?i(1,.65,0,2):e<5?i(.65,1.8,2,5):i(1.8,1,5,7);return n.fuehrung.frei({azimut:this.freiStart+360*r,abstand:a}),e>8}case`kamera_fahrt`:return this.fuehren(!1),this.phase===`anfang`&&(n.fuehrung.setze(`kreis`),this.setzePhase(`fahrt`)),this.phaseT>1&&n.fuehrung.aktuell===`hinten`&&this.t>3}return!0}},d_=class{kamera=new co;ziel;matrix=new J;skala=.5;p=new K;blick=new K;oben=new K;schnitt=[new Gn(new K(0,1,0),0)];hoehe=0;constructor(){this.ziel=new rt(16,16,{type:p,format:_,minFilter:o,magFilter:o,depthBuffer:!0}),this.kamera.layers.set(0)}setzeGroesse(e,t,n){this.skala=n,this.ziel.setSize(Math.max(16,Math.round(e*this.skala)),Math.max(16,Math.round(t*this.skala)))}zeichne(e,t,n){n.updateMatrixWorld();let r=this.hoehe;this.p.setFromMatrixPosition(n.matrixWorld),this.blick.set(0,0,-1).transformDirection(n.matrixWorld),this.oben.set(0,1,0).transformDirection(n.matrixWorld);let i=this.kamera;i.position.set(this.p.x,2*r-this.p.y,this.p.z),i.up.set(this.oben.x,-this.oben.y,this.oben.z),i.lookAt(this.p.x+this.blick.x,2*r-this.p.y-this.blick.y,this.p.z+this.blick.z),i.fov=n.fov,i.aspect=n.aspect,i.near=n.near,i.far=160,i.updateProjectionMatrix(),i.updateMatrixWorld(),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.matrix.multiply(i.projectionMatrix).multiply(i.matrixWorldInverse);let a=e.getRenderTarget(),o=e.clippingPlanes;this.schnitt[0].constant=-r+.02,e.clippingPlanes=this.schnitt,e.setRenderTarget(this.ziel),e.clear(),e.render(t,i),e.setRenderTarget(a),e.clippingPlanes=o}},f_={halle:.2,schuppen:.2,wohnblock:.2,baum:0},p_={maximal:{pixel:2,msaa:4,bloom:!0,schatten:4096,radius:5,spiegel:.5,unkraut:1,regen:2600,unkrautSchatten:!0,nah:35,ao:!0,bilder2048:!0,kleinteile:!0,aniso:0},hoch:{pixel:2,msaa:4,bloom:!0,schatten:2048,radius:3,spiegel:.5,unkraut:1,regen:2600,unkrautSchatten:!0,nah:35,ao:!1,bilder2048:!1,kleinteile:!0,aniso:8},mittel:{pixel:1.5,msaa:2,bloom:!0,schatten:1024,radius:2,spiegel:0,unkraut:.7,regen:1500,unkrautSchatten:!1,nah:28,ao:!1,bilder2048:!1,kleinteile:!1,aniso:8},niedrig:{pixel:1,msaa:0,bloom:!1,schatten:0,radius:0,spiegel:0,unkraut:.45,regen:700,unkrautSchatten:!1,nah:14,ao:!1,bilder2048:!1,kleinteile:!1,aniso:8}},m_={maximal:35,hoch:25,mittel:0,niedrig:0},h_=1.4,g_={uniforms:{tDiffuse:{value:null},uVignette:{value:.3},uSatt:{value:1},uSeiten:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    uniform float uSatt;
    uniform float uSeiten;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      c.rgb = max(mix(vec3(l), c.rgb, uSatt), 0.0);
      vec2 d = (vUv - 0.5) * vec2(min(uSeiten, 1.0), min(1.0 / uSeiten, 1.0)) * 2.0;
      float v = 1.0 - uVignette * smoothstep(0.45, 1.45, length(d));
      c.rgb *= v;
      gl_FragColor = c;
    }`};function __(e,t=1){let n=e.onBeforeCompile,r=Object.prototype.hasOwnProperty.call(e,`customProgramCacheKey`),i=e.customProgramCacheKey,a={value:t};e.onBeforeCompile=(t,r)=>{n.call(e,t,r),Object.assign(t.uniforms,xf,{uTunnelStark:a}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTunnelWelt;
`).replace(`#include <project_vertex>`,`#include <project_vertex>
vTunnelWelt = gWelt.xyz;
`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTunnelWelt;
uniform float uTunnelStark;
`+Sf).replace(`#include <opaque_fragment>`,Cf(`vTunnelWelt`,`uTunnelStark`))};let o=n.toString();return e.customProgramCacheKey=()=>(r?i.call(e):o)+`|tunnel-v1`,e.needsUpdate=!0,e}var v_=1.6,y_=class{renderer;szene=new Ht;kamera=new co(60,1,.15,1500);fuehrung=new lm(this.kamera);warnungen=[];composer=null;bloom=null;abschluss=null;guete=`hoch`;sonne=new go(0xffffff,3);halbkugel=new Xa(0xffffff,4473924,1);nebel=new Vt(0xffffff,.01);himmel=new Bu;boden=null;strecke;tier=new Pg;steuerung;wetter=new r_;funken=new a_;staub=new a_(`staub`);lauf;hoehe;ebenenMat=null;ebenenListen={steg:[],unterfuehrung:[]};ebenenKlein={};tunnelTiefe=0;angesagt=new Set;vorfuehrung;spiegel=new d_;kontakt=ip();futterListe=null;futterSchein=null;birnenMat=null;scheinMat=Zf();pfuetzeMat=Qf();unkrautListe=null;maschenMat=null;tiere=new Map;tierArt=`hund`;bilderSeitTier=0;bilderSeitStart=0;tierLaedt=!1;tierModell=`neu`;ao=null;modellMaterialien=new Map;objektModelle=new Map;rodin=null;detailGeladen=null;detailDa=!1;bilderSaetze=new Map;bodenKlein={};bodenGross=null;grossLaedt=null;grossAn=!1;kleinteileGeladen=null;kleinteileDa=!1;grossDa=!1;zielGuete=`hoch`;geladen=!1;stimmungVon;stimmungNach;werte;stimmungId=`morgen`;bildVon=`himmel_morgen`;bildNach=`himmel_morgen`;ueberblendung=1;umgebungGewechselt=!0;s=0;basis=0;zeit=0;futter=0;angehalten=!1;haltBei=null;gelaufen=0;seed;tempoFaktor=1;tempo=0;staubFarbe=new Y;staubGrau=new Y(.5,.46,.4);constructor(e,t){this.renderer=new nu({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.toneMapping=4,this.renderer.outputColorSpace=P,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.shadowMap.autoUpdate=!1,this.renderer.info.autoReset=!1,this.werte=ku(Du.morgen),this.stimmungVon=ku(Du.morgen),this.stimmungNach=ku(Du.morgen),this.szene.fog=this.nebel,this.szene.add(this.himmel.kuppel,this.himmel.streifen,this.himmel.streifenHinten),this.szene.add(this.sonne,this.sonne.target,this.halbkugel),this.sonne.castShadow=!0,this.sonne.shadow.camera.layers.enable(2),this.sonne.shadow.bias=-4e-4,this.sonne.shadow.normalBias=.035,this.sonne.shadow.camera.near=1,this.sonne.shadow.camera.far=260,this.kamera.layers.enable(1),Pf.spiegelKamera=this.spiegel.kamera,this.seed=t,Zd(t),Qd(!0),sd(tf()),ld(t,`an`),ud(),this.strecke=new Up(t),this.steuerung=new e_(e);let n=this.steuerung;this.hoehe=new Bg(this.tier),this.lauf=new Hg(this.tier,this.strecke,this.fuehrung,this.staub,{bahn:()=>n.bahn,setzeBahn:e=>n.bahn=e,querZiel:e=>n.setzeQuerZiel(e),letzteSeite:()=>n.letzteSeite,brichSammelnAb:()=>n.brichSammelnAb()},this.hoehe),this.steuerung.lauf=this.lauf,this.vorfuehrung=new u_(this),this.szene.add(this.tier.gruppe,this.kontakt,this.wetter.regen,this.funken.punkte,this.staub.punkte)}async lade(e,t){this.tierArt=e;let n=0,r=21+Rf.length+1+this.schritteFuerGuete(this.zielGuete),i=e=>e.then(e=>(n++,t(n/r),e)),a={kacheln:!0},[o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x]=await Promise.all([i(wh(`boden_asphalt`,a)),i(wh(`boden_asphalt_normal`,{...a,farbe:!1})),i(wh(`boden_schotter`,a)),i(wh(`boden_schotter_normal`,{...a,farbe:!1})),i(wh(`boden_gras`,a)),i(wh(`boden_gras_normal`,{...a,farbe:!1})),i(wh(`boden_beton`,a)),i(wh(`boden_beton_normal`,{...a,farbe:!1})),i(wh(`pfuetzen_maske`,{...a,farbe:!1})),i(wh(`fahrbahnstrich`,{})),i(wh(`zaun_maschen`,a)),i(wh(`unkraut`,{})),i(wh(`horizont`,{aniso:!1})),i(wh(`himmel_morgen`,{aniso:!1})),i(wh(`himmel_nacht`,{aniso:!1})),i(wh(`himmel_tag`,{aniso:!1}))]);this.himmel.setzeTextur(`himmel_morgen`,y),this.himmel.setzeTextur(`himmel_nacht`,b),this.himmel.setzeTextur(`himmel_tag`,x),this.himmel.setzeHorizontBild(v),this.himmel.fehlteBild&&(this.himmel.fehlteBild=!1,this.umgebungGewechselt=!0),this.bodenKlein={asphalt:o,asphaltN:s,schotter:c,schotterN:l,gras:u,grasN:d,beton:f,betonN:p},this.boden=new Nf({asphalt:o,asphaltN:s,schotter:c,schotterN:l,gras:u,grasN:d,beton:f,betonN:p,maske:m,strich:h},{asphalt:Dh(o),schotter:Dh(c),gras:Dh(u),beton:Dh(f)}),this.boden.netz.layers.set(1),this.szene.add(this.boden.netz),this.strecke.beiAbschnitt=(e,t,n)=>this.boden?.setzeAbschnitt(e,+(t===`lagerhof`),+(n===`lagerhof`)),Mh(e=>{this.boden?.setzeTexturen(e),this.himmel.setzeTexturen(e),this.unkrautListe&&(this.unkrautListe.netz.visible=e),this.maschenMat&&(this.maschenMat.transparent=!e,this.maschenMat.opacity=e?1:.35,this.maschenMat.alphaTest=e?.35:0,this.maschenMat.depthWrite=e,this.maschenMat.needsUpdate=!0),this.umgebungGewechselt=!0,this.himmel.vergissUmgebungen()});let S=Gf(f,p,g);this.maschenMat=S.maschen.mat;for(let e of[S.pfosten.mat,S.maschen.mat])jh(e);for(let e of[S.pfosten.mat,S.maschen.mat,S.rohr.mat])kd(e);let C=new Pf(S.pfosten.geo,S.pfosten.mat,900,!0),w=new Pf(S.maschen.geo,S.maschen.mat,900,!0),T=new Pf(S.rohr.geo,S.rohr.mat,900,!0);this.strecke.setzeBauteil(`pfosten`,C),this.strecke.setzeBauteil(`maschen`,w),this.strecke.setzeBauteil(`rohr`,T);let E=Jf(f,p);jh(E.mat),kd(E.mat),this.strecke.setzeBauteil(`laterne`,new Pf(E.geo,E.mat,120,!0));let D=Yf();this.birnenMat=D.mat,kd(D.mat),this.strecke.setzeBauteil(`birne`,new Pf(D.geo,D.mat,120,!1,!1));let O=new Pf(ep(),this.scheinMat,120,!1,!1);O.netz.renderOrder=4,this.strecke.setzeBauteil(`schein`,O);let k=new Pf($f(),this.pfuetzeMat,120,!1,!1);k.netz.renderOrder=1,this.strecke.setzeBauteil(`pfuetze`,k);let A=kd(rp(_));this.unkrautListe=new Pf(np(),A,6e3,!0),this.strecke.setzeBauteil(`unkraut`,this.unkrautListe);let j=tp(p);jh(j.mat),kd(j.mat,.01),this.futterListe=new Pf(j.geo,j.mat,400,!0),this.futterSchein=new Pf(ep(),Zf(),400,!1,!1),this.futterSchein.netz.renderOrder=4,this.futterSchein.netz.material.uniforms.uStaerke.value=.5,this.szene.add(this.futterListe.netz,this.futterSchein.netz);let[M,N,P,F,I,L]=await Promise.all([i(wh(`wand_beton`,a)),i(wh(`wand_beton_normal`,{...a,farbe:!1})),i(wh(`boden_bohlen`,a)),i(wh(`boden_bohlen_normal`,{...a,farbe:!1})),i(wh(`boden_riffelblech`,a)),i(wh(`boden_riffelblech_normal`,{...a,farbe:!1}))]);this.ebenenKlein={wb:M,wbN:N,bo:P,boN:F,ri:I,riN:L},this.baueEbenen({wb:M,wbN:N,bo:P,boN:F,ri:I,riN:L,gras:u,grasN:d,schotter:c,schotterN:l});let ee=await Promise.all(Rf.map(e=>i(Jh(e,void 0,!0))));for(let e of ee){if(!e)continue;let t=If[e.name],n=f_[e.name],r=n===void 0?0:n===0?.35:Math.max(1,Math.max(e.groesse.x,e.groesse.z)/2*n);kd(e.material,r),e.fern?.material&&kd(e.fern.material,r),this.strecke.setzeModell(e,new Pf(e.geometrie,e.material,t.hoechstzahl,t.schatten)),this.modellMaterialien.set(e.name,e.material),this.objektModelle.set(e.name,e)}this.strecke.hinzufuegen(this.szene),Md(this.szene),await i(this.ladeTier(e)),await this.ladeFuerGuete(this.zielGuete,i),this.wendeGueteAn(this.zielGuete),this.geladen=!0,this.aktualisiere(0)}baueEbenen(e){let t=new ca({map:e.wb,normalMap:e.wbN,roughness:.92,metalness:0,envMapIntensity:.7});t.normalScale.set(.8,.8);let n=new ca({map:e.bo,normalMap:e.boN,roughness:.88,metalness:0}),r=new ca({map:e.ri,normalMap:e.riN,roughness:.62,metalness:.25,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),i=new ca({color:5858156,roughness:.5,metalness:.6}),a=new ca({color:2236962,emissive:new Y(1,.86,.62),emissiveIntensity:2,roughness:.4}),o=new ca({map:e.gras,normalMap:e.grasN,roughness:.95,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});o.color.setRGB(.92,.95,.88);let s=new ca({map:e.schotter,normalMap:e.schotterN,roughness:.92,metalness:0});for(let e of[t,n,r,i,o,s])jh(e);__(t);for(let e of[t,n,r,i,a,o,s])kd(e);this.ebenenMat={beton:t,bohlen:n,riffel:r,gelaender:i,leuchte:a,gras:o,kies:s};let c=wp(),l=[[`belag`,new Pf(dp(),n,60,!0)],[`gelaender`,new Pf(fp(),i,700,!0)],[`rampe`,new Pf(hp(),r,8,!0)],[`rampeWange`,new Pf(gp(),t,8,!0)],[`durchlass`,new Pf(xp(),t,4,!0)],[`leuchte`,new Pf(Cp(),a,4,!1,!1)],[`damm`,new Pf(c.gras,o,4,!0)],[`kies`,new Pf(c.kies,s,4,!0)]];for(let[e,t]of l){this.strecke.setzeBauteil(e,t),this.szene.add(t.netz);let n=e===`belag`||e===`gelaender`||e===`rampe`||e===`rampeWange`?`steg`:`unterfuehrung`;this.ebenenListen[n].push(t)}let u=e=>l.find(([t])=>t===e)[1];u(`rampeWange`).spiegeln=!1,u(`gelaender`).weite=120,u(`leuchte`).weite=120}ebenenSichtbarkeit(){let e=this.basis-this.kamera.position.z,t=Math.min(e,this.s)-(this.strecke.rueckblick?300:25),n=Math.max(e,this.s)+300,r=!1,i=!1;for(let e of af(t,n))e.art===`steg`?r=!0:i=!0;for(let e of this.ebenenListen.steg)e.ruht=!r;for(let e of this.ebenenListen.unterfuehrung)e.ruht=!i}setzeEbenen(e,t=!1){if(e===$d()&&!t)return;Qd(e);let n=e?tf():[];t?(sd(n),ld(this.seed,fd()),ud()):cd(n),this.strecke.neuAufbauen(),this.hoehe.zuruecksetzen(this.s),this.angesagt.clear()}get ebenenAn(){return $d()}startVor(e){let t=cf(e,0,0,6e3);return t?Math.max(0,t.s0-40):0}tierName(e){return this.tierModell===`alt`?e===`katze`?`katze_idol`:`hund_idol`:e===`katze`?`katze_idol2`:`hund_idol2`}async ladeTier(e){let t=this.tiere.get(e);if(!t){let n=this.tierName(e),r=await Yh(n)??(n.endsWith(`2`)?await Yh(e===`katze`?`katze_idol`:`hund_idol`):null);if(!r){console.info(`Grafikdemo: Tier ${e} fehlt`);return}t=r,this.tiere.set(e,t),this.grossDa&&(await this.ladeTierBilderGross(t),this.grossAn&&t.szene.traverse(e=>{let t=e.material,n=t?this.bilderSaetze.get(t):void 0;t&&n?.gross&&Ph(t,n.gross.map??t.map,n.gross.normalMap??t.normalMap)})),this.geladen&&await this.bereiteVor()}this.tierArt=e,this.tier.setze(t,9),this.bilderSeitTier=0}tierBereit(e){return this.tier.hatModell&&!this.tierLaedt&&this.bilderSeitTier>=e&&this.bilderSeitStart>125}async setzeTier(e){if(!(this.tierLaedt||e===this.tierArt&&this.tier.hatModell)){this.tierLaedt=!0;try{await this.ladeTier(e)}finally{this.tierLaedt=!1}}}get aktuellesTier(){return this.tierArt}setzeGelaendeArt(e,t=!1){ld(this.seed,e),t&&ud()}get aktuellesGelaende(){return fd()}setzeStart(e){this.s=Math.max(0,e),this.basis=Math.floor(this.s/wf)*wf,this.strecke.setzeBasis(this.basis),this.strecke.neuAufbauen(),this.hoehe.zuruecksetzen(this.s),this.angesagt.clear()}setzeStimmung(e,t=!1){let n=Du[e];ju(this.stimmungVon,this.werte),this.stimmungNach=ku(n),this.bildVon=this.ueberblendung<.5?this.bildVon:this.bildNach,this.bildNach=n.himmel,this.stimmungId=e,this.ueberblendung=+!!t,t&&(ju(this.werte,this.stimmungNach),this.bildVon=n.himmel),this.umgebungGewechselt=!0}get aktuelleStimmung(){return this.stimmungId}setzeGuete(e){this.zielGuete=e,this.geladen&&(async()=>{await this.ladeFuerGuete(e),await this.bereiteVor(),this.zielGuete===e&&this.wendeGueteAn(e)})()}async ladeFuerGuete(e,t=e=>e){let n=p_[e],r=[];m_[e]>0&&r.push(t(this.ladeDetails())),n.kleinteile&&r.push(t(this.ladeKleinteile())),n.bilder2048&&r.push(t(this.ladeGross())),await Promise.all(r)}schritteFuerGuete(e){let t=p_[e];return+(m_[e]>0)+ +!!t.kleinteile+ +!!t.bilder2048}wendeGueteAn(e){this.guete=e;let t=p_[e],n=this.renderer;if(n.shadowMap.enabled=t.schatten>0,this.sonne.castShadow=t.schatten>0,t.schatten>0&&(this.sonne.shadow.mapSize.set(t.schatten,t.schatten),this.sonne.shadow.radius=t.radius,this.sonne.shadow.map?.dispose(),this.sonne.shadow.map=null),this.unkrautListe&&(this.unkrautListe.netz.castShadow=t.unkrautSchatten),this.strecke.setzeDichte(t.unkraut),this.strecke.setzeNahWeite(t.nah),this.strecke.setzeDetailWeite(this.detailDa?m_[e]:0),this.strecke.setzeKleinteile(t.kleinteile&&this.kleinteileDa),this.setzeAnisotropieAlle(t.aniso===0?n.capabilities.getMaxAnisotropy():t.aniso),this.wendeBilderAn(t.bilder2048&&this.grossDa),this.wetter.setzeDichte(t.regen),this.szene.traverse(e=>{let t=e.material;t&&(t.needsUpdate=!0)}),this.composer?.dispose(),this.composer=null,this.bloom=null,this.abschluss=null,t.bloom){let e=new rt(16,16,t.ao?{type:p,samples:t.msaa,depthTexture:new fi(16,16)}:{type:p,samples:t.msaa});this.composer=new xu(n,e),t.ao&&(this.composer.renderTarget2.depthTexture=this.composer.renderTarget1.depthTexture),this.composer.addPass(new Su(this.szene,this.kamera)),this.ao?.dispose(),this.ao=null,t.ao&&e.depthTexture&&(this.ao=new _u(this.szene,this.kamera,16,16,{depthTexture:e.depthTexture}),this.ao.updateGtaoMaterial({radius:.45,distanceExponent:1.6,thickness:1.2,scale:1,samples:12,distanceFallOff:1}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),this.ao.blendIntensity=.55,this.composer.addPass(this.ao)),this.bloom=new wu(new W(256,256),.5,.5,.85),this.composer.addPass(this.bloom),this.abschluss=new vu(g_),this.composer.addPass(this.abschluss),this.composer.addPass(new Eu)}t.spiegel<=0&&this.boden?.setzeSpiegel(null,null),this.renderer.shadowMap.needsUpdate=!0,this.groesse()}setzeAnisotropieAlle(e){xh(e);let t=new Set,n=n=>{!n||t.has(n)||n.anisotropy===e||n.anisotropy<=1||(t.add(n),n.anisotropy=e,n.needsUpdate=!0)};this.szene.traverse(e=>{let t=e.material;for(let e of Array.isArray(t)?t:t?[t]:[])n(e.map),n(e.normalMap),n(e.roughnessMap)});for(let e of Object.values(this.bodenKlein))n(e);for(let e of Object.values(this.bodenGross??{}))n(e)}ladeGross(){return this.grossLaedt||=(async()=>{let e={kacheln:!0},t=[`asphalt`,`schotter`,`gras`,`beton`],[n,r]=await Promise.all([Promise.all(t.map(t=>wh(`boden_${t}_2048`,e))),Promise.all(t.map(t=>wh(`boden_${t}_normal_2048`,{...e,farbe:!1}))),this.ladeRodin(),...[...this.modellMaterialien].filter(([e])=>!If[e].nurFern).map(async([e,t])=>{let n=await Gh(e);n&&this.bilderSaetze.set(t,{klein:{map:t.map,normalMap:t.normalMap},gross:n})}),...[...this.tiere.values()].map(e=>this.ladeTierBilderGross(e))]),i={};t.forEach((e,t)=>{i[e]=n[t],i[e+`N`]=r[t]});let a=this.ebenenMat;if(a){let[t,n,r,o,s,c]=await Promise.all([wh(`wand_beton_2048`,e),wh(`wand_beton_normal_2048`,{...e,farbe:!1}),wh(`boden_bohlen_2048`,e),wh(`boden_bohlen_normal_2048`,{...e,farbe:!1}),wh(`boden_riffelblech_2048`,e),wh(`boden_riffelblech_normal_2048`,{...e,farbe:!1})]),l=this.ebenenKlein;this.bilderSaetze.set(a.beton,{klein:{map:l.wb,normalMap:l.wbN},gross:{map:t,normalMap:n}}),this.bilderSaetze.set(a.bohlen,{klein:{map:l.bo,normalMap:l.boN},gross:{map:r,normalMap:o}}),this.bilderSaetze.set(a.riffel,{klein:{map:l.ri,normalMap:l.riN},gross:{map:s,normalMap:c}}),this.bilderSaetze.set(a.gras,{klein:{map:this.bodenKlein.gras,normalMap:this.bodenKlein.grasN},gross:{map:i.gras,normalMap:i.grasN}}),this.bilderSaetze.set(a.kies,{klein:{map:this.bodenKlein.schotter,normalMap:this.bodenKlein.schotterN},gross:{map:i.schotter,normalMap:i.schotterN}})}this.bodenGross=i,this.grossDa=!0})(),this.grossLaedt}wendeBilderAn(e){if(e===this.grossAn)return;if(this.grossAn=e,!e){this.boden?.setzeBilder(this.bodenKlein),this.strecke.setzeNahErsatz(`lieferwagen`,null);for(let[e,t]of this.bilderSaetze)Ph(e,t.klein.map,t.klein.normalMap);return}let t=Sh();for(let e of Object.values(this.bodenGross??{}))e.anisotropy=t;this.bodenGross&&this.boden?.setzeBilder(this.bodenGross),this.rodin&&this.strecke.setzeNahErsatz(`lieferwagen`,this.rodin);for(let[e,t]of this.bilderSaetze)t.gross&&Ph(e,t.gross.map??t.klein.map,t.gross.normalMap??t.klein.normalMap)}async bereiteVor(e=()=>{}){let t=this.renderer;await t.compileAsync(this.szene,this.kamera);for(let e of this.tiere.values())e.szene.parent||await t.compileAsync(e.szene,this.kamera,this.szene);e(.5);let n=new Set,r=e=>{e&&e.image&&n.add(e)},i=e=>{let t=e;for(let e of[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`emissiveMap`,`alphaMap`])r(t[e]);for(let e of Object.values(t.uniforms??{}))e.value?.isTexture&&r(e.value)},a=e=>{let t=e.material;for(let e of Array.isArray(t)?t:t?[t]:[])i(e)};this.szene.traverse(a);for(let e of this.tiere.values())e.szene.traverse(a);for(let e of this.bilderSaetze.values())r(e.klein.map),r(e.klein.normalMap),r(e.gross?.map),r(e.gross?.normalMap);for(let e of Object.values(this.bodenKlein))r(e);for(let e of Object.values(this.bodenGross??{}))r(e);for(let e of n)t.initTexture(e);e(1)}rechneUmgebungNeu(){this.himmel.vergissUmgebungen(),this.wechsleUmgebung()}async ladeRodin(){let e=this.objektModelle.get(`lieferwagen`);if(!e)return;let t=await Jh(`lieferwagen_rodin`);if(!t)return;kd(t.material);let n=new Pf(t.geometrie,t.material,If.lieferwagen.hoechstzahl,!1);n.netz.name=`lieferwagen (Rodin)`,this.szene.add(n.netz);let r=Math.max(e.groesse.x,e.groesse.z)/Math.max(t.groesse.x,t.groesse.z),i=e.basis.clone().invert().multiply(new J().makeRotationY(-Math.PI/2)).multiply(new J().makeScale(r,r,r)).multiply(t.basis);this.rodin={liste:n,korrektur:i}}ladeDetails(){return this.detailGeladen||=(async()=>{let e=await Promise.all([...this.objektModelle.values()].map(async e=>({m:e,nah:await Vh(e)})));for(let{m:t,nah:n}of e){if(!n)continue;let e=new Pf(n.geometrie,t.material,If[t.name].hoechstzahl,!1);e.netz.name=t.name+` (nah)`;let r=new Pf(t.geometrie,t.material,If[t.name].hoechstzahl,!1);r.netz.name=t.name+` (nah, Spiegel)`,this.szene.add(e.netz,r.netz),this.strecke.setzeDetail(t.name,{liste:e,korrektur:t.basis.clone().invert().multiply(n.basis),spiegel:r})}this.detailDa=!0})(),this.detailGeladen}async ladeTierBilderGross(e){let t=await Gh(e.name);t&&e.szene.traverse(e=>{let n=e,r=n.isMesh?n.material:void 0;r&&!this.bilderSaetze.has(r)&&this.bilderSaetze.set(r,{klein:{map:r.map,normalMap:r.normalMap},gross:t})})}ladeKleinteile(){return this.kleinteileGeladen||=(async()=>{let[e,t]=await Promise.all([wh(`aufkleber`,{}),wh(`laub`,{})]),n=op(e);kd(n.mat);let r=new Pf(n.geo,n.mat,900,!1,!1);r.netz.renderOrder=1,r.netz.receiveShadow=!0,this.strecke.setzeBauteil(`aufkleber`,r);let i=sp(t);kd(i.mat);let a=new Pf(i.geo,i.mat,4e3,!1);a.netz.receiveShadow=!0,this.strecke.setzeBauteil(`laub`,a);let o=cp();kd(o.mat);let s=new Pf(o.geo,o.mat,5e3,!0);this.strecke.setzeBauteil(`steinchen`,s);for(let e of[r,a,s])this.szene.add(e.netz);Md(this.szene),this.kleinteileDa=!0,this.renderer.shadowMap.needsUpdate=!0})(),this.kleinteileGeladen}get bilderStand(){return`${this.grossAn?this.bodenGross?`2048`:`lädt 2048`:`1024`}${this.kleinteileGeladen?`, Kleinteile`:``}`}get nachgeladen(){let e=p_[this.guete];return this.guete===this.zielGuete&&(!e.kleinteile||this.kleinteileDa)&&(!e.bilder2048||this.grossDa)&&(m_[this.guete]===0||this.detailDa)}get aktuelleGuete(){return this.zielGuete}groesse(){let e=window.innerWidth,t=window.innerHeight,n=p_[this.guete],r=Math.min(window.devicePixelRatio||1,n.pixel);this.renderer.setPixelRatio(r),this.renderer.setSize(e,t,!0),this.composer?.setPixelRatio(r),this.composer?.setSize(e,t),this.bloom&&this.bloom.resolution.set(e*r*.5,t*r*.5),this.kamera.aspect=e/t;let i=e/t;this.kamera.fov=i<1?84:55,this.fuehrung.basisFov=this.kamera.fov,this.kamera.updateProjectionMatrix(),this.abschluss&&(this.abschluss.uniforms.uSeiten.value=i),n.spiegel>0&&this.spiegel.setzeGroesse(e*r,t*r,n.spiegel),this.funken.setzeHoehe(t*r),this.staub.setzeHoehe(t*r)}aktualisiere(e){this.zeit+=e,this.bilderSeitTier++,this.bilderSeitStart++,Hf.uZeit.value=this.zeit,dd(e);let t=bd(this.s),n=1-.12*Math.max(-1,Math.min(1,t/md()));this.tempoFaktor+=(n-this.tempoFaktor)*(1-Math.exp(-e*1.8));let r=this.angehalten?0:9*this.tempoFaktor*this.tier.tempoFaktor;this.lauf.vonHand=this.steuerung.vonHandAktiv;let i=this.angehalten?0:this.lauf.tempoBerechnen(e,r,this.s);if(this.tempo=i,this.s+=i*e,this.gelaufen+=i*e,this.haltBei!==null&&this.s>=this.haltBei&&(this.s=this.haltBei,this.angehalten=!0),this.s-this.basis>3e3&&(this.basis+=wf,this.strecke.setzeBasis(this.basis)),this.boden?.setzeBasis(this.basis),hd(this.basis),this.ueberblendung<1){this.ueberblendung=Math.min(1,this.ueberblendung+e/h_);let t=this.ueberblendung*this.ueberblendung*(3-2*this.ueberblendung);Au(this.werte,this.stimmungVon,this.stimmungNach,t),this.himmel.setzeBilder(this.bildVon,this.bildNach,t),this.ueberblendung>=.5&&this.umgebungGewechselt&&this.wechsleUmgebung()}else this.himmel.setzeBilder(this.bildNach,this.bildNach,0),this.umgebungGewechselt&&this.wechsleUmgebung();let a=this.werte,o=a.zahlen,s=this.fuehrung.siehtZurueck;this.strecke.setzeBlick(s,this.basis-this.kamera.position.z,this.kamera.position.x),this.boden?.setzeRueckblick(s),this.himmel.streifenHinten.visible=s&&this.himmel.streifen.visible,this.himmel.setzeRueckblick(s),this.strecke.aktualisiere(this.s),this.vorfuehrung.aktualisiere(e),this.steuerung.aktualisiere(e,this.tier,this.strecke,this.s,i),this.lauf.pruefe(e,this.s,this.futter),this.hoehe.vorher(this.s,i,this.lauf.halbQuer,this.lauf.laengs),this.tier.steigung=bd(this.s)+this.hoehe.steigungVoraus;let c=Math.max(1,Math.ceil(e/(1/60)));for(let t=0;t<c;t++)this.tier.aktualisiere(e/c,i||.001);this.hoehe.nachher(e,this.s,i,bd(this.s));let l=this.basis-this.s;this.tier.gruppe.position.set(this.tier.x,yd(this.s)+this.hoehe.boden+this.tier.y,l),this.lauf.messe(this.s,e);let u=this.hoehe.hoehe-this.hoehe.flaeche,d=Math.min(1.5,Math.max(0,u))/1.5,f=If[this.tierName(this.tierArt)].hoehe;this.kontakt.position.set(this.tier.x,this.hoehe.flaeche+.012,l+.05);let p=of(this.s),m=p&&Math.abs(this.tier.x-p.x)<=Z.BAND?gf(this.tier.x,this.s):0;this.kontakt.rotation.x=Math.atan(m);let h=1-.4*d;this.kontakt.scale.set(f*1.1*h,1,f*2*h),this.kontakt.material.uniforms.uStaerke.value=.55*(1-.8*d),this.futterAktualisieren(l),this.fuehrung.aktualisiere({dt:e,tierX:this.tier.x,tierY:this.tier.y,zielX:this.tier.zielX,phase:this.tier.phase,s:this.s,zTier:l,basis:this.basis,gr:.24+.94*If[this.tierName(this.tierArt)].hoehe,hindernisse:(e,t)=>this.strecke.hindernisse(e,t),randQuader:(e,t)=>this.strecke.randQuader(e,t),grund:this.hoehe.boden}),this.warnungenRechnen(),this.himmel.aktualisiere(a,this.kamera),this.himmel.streifen.position.y=.7*yd(this.basis-this.kamera.position.z);let g=this.himmel.sonne;this.sonne.color.copy(a.farben.sonne),this.sonne.intensity=o.sonneStaerke,this.sonne.shadow.intensity=o.schattenStaerke,this.schattenNachfuehren(g,l),this.halbkugel.color.copy(a.farben.himmelLicht),this.halbkugel.groundColor.copy(a.farben.bodenLicht),this.halbkugel.intensity=o.himmelStaerke,this.szene.environmentIntensity=o.umgebung,this.ebenenLicht(o.laternen),this.ebenenSichtbarkeit(),this.nebel.color.copy(a.farben.nebel),this.nebel.density=o.nebelDichte,Hf.uNebelDichte.value=o.nebelDichte,this.renderer.toneMappingExposure=o.belichtung;let _=o.laternen;this.birnenMat&&this.birnenMat.emissive.copy(a.farben.laterne).multiplyScalar(.15+_*7),this.scheinMat.uniforms.uStaerke.value=_*1.1,this.pfuetzeMat.uniforms.uStaerke.value=_*.5,this.pfuetzeMat.uniforms.uFarbe.value.copy(a.farben.laterne);let v=this.futterSchein?.netz.material;v&&(v.uniforms.uStaerke.value=.35+_*.25),this.boden?.aktualisiere(this.zeit,this.kamera.position.z,o.naesse,o.pfuetzen,o.regen,a.farben.unkraut);let y=s?this.fuehrung.blickRichtung:{x:0,z:-1};this.wetter.aktualisiere(e,this.kamera,o.regen,o.wind,o.boeen,a.farben.regen,y.x,y.z),this.funken.aktualisiere(e),this.staub.setzeFarbe(this.staubFarbe.copy(a.farben.nebel).lerp(this.staubGrau,.6).multiplyScalar(.6+.4*Math.min(1,o.sonneStaerke/3))),this.staub.aktualisiere(e),this.bloom&&(this.bloom.strength=o.bloom,this.bloom.threshold=o.bloomSchwelle,this.bloom.radius=o.bloomRadius),this.abschluss&&(this.abschluss.uniforms.uVignette.value=o.vignette,this.abschluss.uniforms.uSatt.value=o.sattheit)}ebenenLicht(e){let t=this.basis-this.kamera.position.z,n=null,r=1/0;for(let e of af(Math.min(t,this.s)-80,Math.max(t,this.s)+260)){if(e.art!==`unterfuehrung`)continue;let i=Math.max(0,e.s0-t,t-e.s1);i<r&&(r=i,n=e)}let i=xf.uTunnel.value;n?(i[0]=this.basis-n.s0,i[1]=this.basis-n.s1,i[2]=yd((n.s0+n.s1)/2),i[3]=1):i[3]=0,xf.uTunnelDunkel.value=.26;let a=.1+.4*Math.min(1,e),o=xf.uTunnelLampe.value;o[0]=+a,o[1]=.86*a,o[2]=.62*a,this.ebenenMat&&(this.ebenenMat.leuchte.emissiveIntensity=1.2+5*Math.min(1,e));let s=0;if(n){let e=Math.min(this.s-n.s0,n.s1-this.s);s=Math.min(1,Math.max(0,(e+1)/5))}this.tunnelTiefe=s,s>0&&(this.szene.environmentIntensity*=1+.5*s,this.halbkugel.intensity*=1+.9*s);let c=Math.max(this.tempo,4);for(let e of af(this.s,this.s+c*4.2)){let t=`${e.art}${e.nr}`;if(this.angesagt.has(t)||e.s0<this.s+1||(e.s0-this.s)/c>4)continue;this.angesagt.add(t),this.angesagt.size>40&&this.angesagt.clear();let n=e.art===`steg`?e.bahn===2===this.fuehrung.spiegeltSeiten?`links`:`rechts`:``;this.lauf.ansage(e.art===`steg`?`Steg voraus: Rampe ${n} hinauf`:`Unterführung voraus: kein Megasprung`,`ebene`)}}wechsleUmgebung(){this.umgebungGewechselt=!1;let e=Du[this.stimmungId];this.szene.environment=this.himmel.umgebung(this.renderer,e.id,e.himmel,this.stimmungNach,Ih())}futterAktualisieren(e){let t=this.futterListe,n=this.futterSchein;if(!t||!n)return;for(let e of this.strecke.futterIm(this.s-.9,this.s+.9)){let t=Math.abs(e.x-this.tier.x),n=Math.abs(this.hoehe.hoehe+.3-e.y);t<.75&&n<.8&&(this.strecke.merkeGefressen(e),this.futter++,this.tier.freue(),this.funken.ausloesen(new K(e.x,e.y,this.basis-e.s),12))}t.beginne(),n.beginne();let r=new G,i=new K(0,1,0),a=new K,o=new K(1,1,1),s=new J,c=this.werte.farben.futter,l=this.strecke.rueckblick?300:3;for(let e of this.strecke.allesFutter()){if(e.s<this.s-l||e.s>this.s+220)continue;r.setFromAxisAngle(i,this.zeit*1.8+e.phase);let u=Math.sin(this.zeit*3+e.phase)*.04;a.set(e.x,e.y+u,this.basis-e.s),t.fuege(s.compose(a,r,o)),o.setScalar(.42),r.identity(),n.fuege(s.compose(a,r,o),c),o.setScalar(1)}t.beende(),n.beende()}warnungenRechnen(){this.warnungen=[];let e=Math.max(this.tempo,1),t=this.kamera;t.updateMatrixWorld();let n=new K,r=(e,r,i)=>(n.set(e,r,i).project(t),n.z>-1&&n.z<1&&Math.abs(n.x)<=1&&Math.abs(n.y)<=1);for(let i of this.strecke.hindernisse(this.s,this.s+e*v_)){let a=i.s-this.s;if(a<=.3)continue;let o=Ep[i.bahn],s=this.basis-i.s,c=yd(i.s),l=Math.min(i.breite/2,Tp/2);if(r(o,c+i.hoehe,s)||r(o-l,c+i.hoehe*.5,s)||r(o+l,c+i.hoehe*.5,s)||r(o,c+.05,s-.3)||r(o,c+.05,s+.3))continue;n.set(o,yd(this.s),this.basis-this.s).project(t);let u=Math.min(.92,Math.max(.08,(n.x+1)/2)),d=a/e;this.warnungen.push({bahn:i.bahn,x:u,naehe:Math.min(1,Math.max(0,1-d/v_)),zeit:d})}let i=3.5;for(let a of af(this.s,this.s+e*i)){if(a.art!==`steg`)continue;let o=a.s0-this.s;if(o<=.3)continue;let s=this.basis-a.s0,c=yd(a.s0);if(r(a.x,c+.6,s-4)||r(a.x,c+.05,s)||r(a.x,c+2,s-8))continue;n.set(a.x,yd(this.s),this.basis-this.s).project(t);let l=Math.min(.92,Math.max(.08,(n.x+1)/2)),u=o/e;this.warnungen.push({bahn:a.bahn,x:l,naehe:Math.min(1,Math.max(0,1-u/i)),zeit:u,art:`rampe`})}}hilfe=new Mt;schattenNachfuehren(e,t){if(!this.sonne.castShadow){this.sonne.position.copy(e).multiplyScalar(100),this.sonne.target.position.set(0,0,0);return}if(!this.fuehrung.istHinten){this.schattenFrei(e);return}let n=Math.asin(Math.min(1,Math.max(.05,e.y))),r=Sd(this.s-8,this.s+72),i=9+Math.ceil((r.max-r.min)/2)*2,a=(Math.sin(n)*72+Math.cos(n)*i)/2+2,o=this.sonne.shadow.camera;o.left=-24,o.right=24,o.top=a,o.bottom=-a,o.updateProjectionMatrix();let s=new K(this.tier.x*.3,(r.min+r.max)/2+3.15,t-27.36);this.hilfe.position.set(0,0,0),this.hilfe.lookAt(e.clone().negate()),this.hilfe.updateMatrixWorld();let c=this.hilfe.matrixWorld.clone().invert(),l=s.clone().applyMatrix4(c),u=this.sonne.shadow.mapSize.x||1024,d=48/u,f=a*2/u;l.x=Math.round(l.x/d)*d,l.y=Math.round(l.y/f)*f,s.copy(l.applyMatrix4(this.hilfe.matrixWorld)),this.sonne.target.position.copy(s),this.sonne.position.copy(s).addScaledVector(e,120),this.sonne.target.updateMatrixWorld()}schattenFrei(e){let t=this.kamera.position,n=this.fuehrung.blickRichtung,r=n.x,i=n.z,a=-i,o=r,s=[];for(let e of[-10,72])for(let n of[-24,24])s.push([t.x+r*e+a*n,t.z+i*e+o*n]);let c=1/0,l=-1/0;for(let[,e]of s)c=Math.min(c,this.basis-e),l=Math.max(l,this.basis-e);let u=Sd(c,l),d=u.min-.5,f=u.max+9;this.hilfe.position.set(0,0,0),this.hilfe.lookAt(e.clone().negate()),this.hilfe.updateMatrixWorld();let p=this.hilfe.matrixWorld.clone().invert(),m=new K,h=1/0,g=-1/0,_=1/0,v=-1/0;for(let[e,t]of s)for(let n of[d,f])m.set(e,n,t).applyMatrix4(p),h=Math.min(h,m.x),g=Math.max(g,m.x),_=Math.min(_,m.y),v=Math.max(v,m.y);let y=Math.max(24,Math.ceil((g-h)/4)*2),b=Math.max(10,Math.ceil((v-_)/4)*2),x=this.sonne.shadow.camera;x.left=-y,x.right=y,x.top=b,x.bottom=-b,x.updateProjectionMatrix();let S=this.sonne.shadow.mapSize.x||1024,C=y*2/S,w=b*2/S,T=new K(Math.round((h+g)/2/C)*C,Math.round((_+v)/2/w)*w,0);T.z=new K((s[0][0]+s[3][0])/2,(d+f)/2,(s[0][1]+s[3][1])/2).applyMatrix4(p).z;let E=T.applyMatrix4(this.hilfe.matrixWorld);this.sonne.target.position.copy(E),this.sonne.position.copy(E).addScaledVector(e,120),this.sonne.target.updateMatrixWorld()}zeichne(){let e=this.renderer;if(e.info.reset(),e.shadowMap.needsUpdate=e.shadowMap.enabled,p_[this.guete].spiegel>0&&this.boden){this.kontakt.visible=!1;let t=this.basis-this.kamera.position.z;this.spiegel.hoehe=this.fuehrung.istHinten?Cd(t,t+70):this.spiegelHoehe(t),this.spiegel.zeichne(e,this.szene,this.kamera),this.kontakt.visible=!0,this.boden.setzeSpiegel(this.spiegel.ziel.texture,this.spiegel.matrix,this.spiegel.hoehe)}this.composer?this.composer.render():e.render(this.szene,this.kamera)}spiegelHoehe(e){let t=this.fuehrung.blickRichtung.z,n=t<-.35,r=t>.35;for(let t=0;t<=70;t+=1){if(!r&&Math.abs(bd(e+t))<.02)return yd(e+t);if(!n&&Math.abs(bd(e-t))<.02)return yd(e-t)}return yd(e)}messwerte(){let e=this.renderer.info;return{dreiecke:e.render.triangles,zeichenaufrufe:e.render.calls,texturen:e.memory.textures,geometrien:e.memory.geometries,programme:e.programs?.length??0,instanzen:this.strecke.zaehle(),guete:this.guete,pixel:this.renderer.getPixelRatio(),bild:`${this.renderer.domElement.width}×${this.renderer.domElement.height}`}}setzeTexturen(e){Fh(e)}tierImBild(){let e=this.kamera;this.tier.gruppe.updateMatrixWorld(!0);let t=new K,n=1/0,r=-1/0;this.tier.gruppe.traverse(i=>{let a=i;if(!a.isSkinnedMesh)return;let o=a.geometry.attributes.position.count;for(let i=0;i<o;i+=3){a.getVertexPosition(i,t),t.applyMatrix4(a.matrixWorld).project(e);let o=(1-(t.y+1)/2)*100;o<n&&(n=o),o>r&&(r=o)}});let i=e.getWorldDirection(new K);return i.y=0,i.normalize(),t.set(e.position.x+i.x*5e3,e.position.y,e.position.z+i.z*5e3).project(e),{oben:n,unten:r,horizont:(1-(t.y+1)/2)*100,sprung:this.tier.y}}umgebungstextur(){return this.szene.environment}},b_=e=>document.getElementById(e),x_=class{knoepfe;futter=b_(`z-futter`);meter=b_(`z-meter`);werte=b_(`werte`);leitbild=b_(`leitbild`);leitbildBild=b_(`leitbild-bild`);letzterFutter=-1;letzterMeter=-1;warnzeichen=[0,1,2].map(e=>b_(`warnung-${e}`));constructor(e){this.knoepfe={stimmung:b_(`k-stimmung`),guete:b_(`k-guete`),texturen:b_(`k-texturen`),tier:b_(`k-tier`),gelaende:b_(`k-gelaende`),ebenen:b_(`k-ebenen`),kamera:b_(`k-kamera`),selbstlauf:b_(`k-selbstlauf`),leitbild:b_(`k-leitbild`),fps:b_(`k-fps`),zusammenstoesse:b_(`k-zusammenstoesse`)};for(let t of Object.keys(this.knoepfe))this.knoepfe[t].addEventListener(`click`,n=>{n.stopPropagation(),e[t]()}),this.knoepfe[t].addEventListener(`pointerdown`,e=>e.stopPropagation()),this.knoepfe[t].addEventListener(`pointerup`,e=>e.stopPropagation());this.leitbild.addEventListener(`click`,()=>e.leitbild())}setzeWert(e,t,n){let r=this.knoepfe[e],i=r.querySelector(`.wert`);i&&i.textContent!==t&&(i.textContent=t),r.classList.toggle(`an`,n),r.setAttribute(`aria-pressed`,n?`true`:`false`)}zeige(e){this.setzeWert(`stimmung`,Du[e.stimmung].name,!1),this.setzeWert(`guete`,e.guete,!1),this.setzeWert(`texturen`,e.texturen?`an`:`aus`,!e.texturen),this.setzeWert(`tier`,e.tier===`hund`?`Hund`:`Katze`,!1),this.setzeWert(`gelaende`,e.gelaende===`aus`?`aus`:e.gelaende===`stark`?`stark`:`an`,!1),this.setzeWert(`ebenen`,e.ebenen?`an`:`aus`,!1),this.setzeWert(`kamera`,e.kamera,e.kamera!==`hinten`),this.setzeWert(`selbstlauf`,e.selbstlauf?e.vonHand?`Pause`:`an`:`aus`,e.selbstlauf&&!e.vonHand),this.setzeWert(`leitbild`,e.leitbild?`aus`:`zeigen`,e.leitbild),this.setzeWert(`zusammenstoesse`,e.zusammenstoesse?`an`:`aus`,!1),e.fps?this.knoepfe.fps.classList.add(`an`):this.setzeWert(`fps`,`aus`,!1),e.leitbild&&!this.leitbildBild.getAttribute(`src`)&&(this.leitbildBild.src=`./bilder/leitbild.webp`),this.leitbild.classList.toggle(`versteckt`,!e.leitbild)}zeigeWarnungen(e){for(let t=0;t<3;t++){let n=e.filter(e=>e.bahn===t).sort((e,t)=>e.zeit-t.zeit)[0],r=this.warnzeichen[t];if(!r)continue;if(!n){r.classList.contains(`versteckt`)||r.classList.add(`versteckt`);continue}r.classList.remove(`versteckt`);let i=.55+.75*n.naehe;r.style.transform=`translate(-50%, 0) scale(${i.toFixed(3)})`,r.style.left=`${(n.x*100).toFixed(2)}%`,r.classList.toggle(`dringend`,n.naehe>.6&&n.art!==`rampe`),r.classList.toggle(`rampe`,n.art===`rampe`)}}teileVorsprung=Array.from(b_(`a-vorsprung`).querySelectorAll(`.a-teil`));teileKraft=Array.from(b_(`a-kraft`).querySelectorAll(`.a-teil`));zahlVorsprung=b_(`a-vorsprung`).querySelector(`.a-zahl`);zahlKraft=b_(`a-kraft`).querySelector(`.a-zahl`);ladung=b_(`a-ladung`);ladungFuellung=b_(`a-ladung-fuellung`);einblendung=b_(`einblendung`);vfText=b_(`vorfuehrung-text`);vfTitel=b_(`vf-titel`);vfSatz=b_(`vf-satz`);versteck=b_(`versteck`);hinweis=b_(`hinweis-steuerung`);stand={vorsprung:-1,kraft:-1,blinken:0,vf:``};einblendungBis=0;hinweisGezeigt=!1;hinweisZeit=0;abschnitte(e,t,n,r){let i=Math.max(0,Math.min(3,Math.round(n)));e.forEach((e,t)=>e.classList.toggle(`voll`,t<i)),t.textContent=`${i}/3`,r.setAttribute(`aria-valuenow`,String(i))}zeigeSpiel(e){if(e.vorsprung!==this.stand.vorsprung&&(this.stand.vorsprung=e.vorsprung,this.abschnitte(this.teileVorsprung,this.zahlVorsprung,e.vorsprung,b_(`a-vorsprung`))),e.kraft!==this.stand.kraft&&(this.stand.kraft=e.kraft,this.abschnitte(this.teileKraft,this.zahlKraft,e.kraft,b_(`a-kraft`))),e.kraftBlinken!==this.stand.blinken){this.stand.blinken=e.kraftBlinken;let t=b_(`a-kraft`);t.classList.remove(`blinkt`),t.offsetWidth,t.classList.add(`blinkt`)}let t=e.ladung!==null;this.ladung.classList.toggle(`versteckt`,!t),t&&(this.ladungFuellung.style.transform=`scaleX(${Math.min(1,Math.max(0,e.ladung??0)).toFixed(3)})`);let n=e.einblendungen.splice(0).filter(e=>e.art!==`versteck`),r=performance.now();if(n.length){let e=n[n.length-1];this.einblendung.textContent=e.text,this.einblendung.classList.toggle(`warnend`,e.art===`frontal`||e.art===`seitlich`||e.art===`gestreift`||e.art===`ohneKraft`||e.art===`decke`),this.einblendung.classList.remove(`versteckt`),this.einblendung.style.animation=`none`,this.einblendung.offsetWidth,this.einblendung.style.animation=``,this.einblendungBis=r+1200}else this.einblendungBis&&r>this.einblendungBis&&(this.einblendungBis=0,this.einblendung.classList.add(`versteckt`));this.versteck.classList.toggle(`versteckt`,!e.versteck);let i=e.vorfuehrung,a=i?i.name:``;a!==this.stand.vf&&(this.stand.vf=a,this.vfText.classList.toggle(`versteckt`,!i),document.body.classList.toggle(`mit-vorfuehrung`,!!i),i&&(this.vfTitel.textContent=i.titel,this.vfSatz.textContent=i.satz)),this.hinweisZeit&&r>this.hinweisZeit&&(this.hinweisZeit=0,this.hinweis.classList.add(`versteckt`))}zeigeHinweis(){this.hinweisGezeigt||(this.hinweisGezeigt=!0,this.hinweis.classList.remove(`versteckt`),this.hinweisZeit=performance.now()+7e3)}zeigeFps(e){this.setzeWert(`fps`,String(Math.round(e)),!0)}zeigeZaehler(e,t){e!==this.letzterFutter&&(this.futter.textContent=String(e),this.letzterFutter=e);let n=Math.floor(t);n!==this.letzterMeter&&(this.meter.textContent=String(n),this.letzterMeter=n)}zeigeWerte(e){if(this.werte.classList.toggle(`versteckt`,!e),!e)return;let t=e=>e.toLocaleString(`de-DE`);this.werte.textContent=`Dreiecke       ${t(e.dreiecke)}\nZeichenaufrufe ${e.zeichenaufrufe}\nTexturen       ${e.texturen}\nGeometrien     ${e.geometrien}\nProgramme      ${e.programme}\nGüte           ${e.guete} · Pixel ${e.pixel} · ${e.bild}`}ladeFortschritt(e,t){b_(`laden-fortschritt`).style.transform=`scaleX(${Math.min(1,Math.max(0,e)).toFixed(3)})`,t&&(b_(`laden-status`).textContent=t)}ladenFertig(){b_(`laden`).classList.add(`weg`),window.setTimeout(()=>b_(`laden`).classList.add(`versteckt`),700)}},S_=e=>document.getElementById(e);function C_(e,t){let n=Math.log(t/e);return{zuRegler:r=>Math.round(1e3*Math.log(Math.min(t,Math.max(e,r))/e)/n),vonRegler:t=>e*Math.exp(t/1e3*n)}}var w_=C_(qp.ABSTAND_MIN,qp.ABSTAND_MAX),T_=C_(qp.BILDWINKEL_MIN,qp.BILDWINKEL_MAX),E_=(e,t)=>e.toFixed(t).replace(`.`,`,`),D_=class{fuehrung;offen=!1;beiWechsel=null;leiste=S_(`frei-leiste`);knopf=S_(`k-frei`);hinweis=S_(`frei-hinweis`);regler={drehung:S_(`r-drehung`),hoehe:S_(`r-hoehe`),abstand:S_(`r-abstand`),bildwinkel:S_(`r-bildwinkel`)};werte={drehung:S_(`w-drehung`),hoehe:S_(`w-hoehe`),abstand:S_(`w-abstand`),bildwinkel:S_(`w-bildwinkel`)};gehalten=null;hinweisGezeigt=!1;hinweisBis=0;constructor(e){this.fuehrung=e;let t=this.regler;t.drehung.addEventListener(`input`,()=>this.fuehrung.frei({azimut:Number(t.drehung.value)})),t.hoehe.addEventListener(`input`,()=>this.fuehrung.setzeErhebung(Number(t.hoehe.value))),t.abstand.addEventListener(`input`,()=>this.fuehrung.frei({abstand:w_.vonRegler(Number(t.abstand.value))})),t.bildwinkel.addEventListener(`input`,()=>this.fuehrung.frei({bildwinkel:T_.vonRegler(Number(t.bildwinkel.value))}));for(let e of Object.values(t))e.addEventListener(`pointerdown`,()=>{this.gehalten=e});let n=()=>{this.gehalten=null};window.addEventListener(`pointerup`,n),window.addEventListener(`pointercancel`,n);for(let e of[this.knopf,this.leiste])for(let t of[`pointerdown`,`pointerup`])e.addEventListener(t,e=>e.stopPropagation());this.knopf.addEventListener(`click`,e=>{e.stopPropagation(),this.offen?this.schliesse():this.oeffne()}),S_(`k-frei-fertig`).addEventListener(`click`,e=>{e.stopPropagation(),this.schliesse()}),S_(`k-frei-zurueck`).addEventListener(`click`,e=>{e.stopPropagation(),this.fuehrung.zuruecksetzen(),this.beiWechsel?.()})}oeffne(){this.offen||(this.offen=!0,this.fuehrung.einstellen=!0,this.fuehrung.uebernimm(),this.leiste.classList.remove(`versteckt`),this.knopf.classList.add(`an`),this.knopf.setAttribute(`aria-pressed`,`true`),document.body.classList.add(`mit-frei`),this.hinweisGezeigt||(this.hinweisGezeigt=!0,this.hinweis.classList.remove(`versteckt`),this.hinweisBis=performance.now()+4e3),this.aktualisiere(!0),this.beiWechsel?.())}schliesse(){this.offen&&(this.offen=!1,this.fuehrung.einstellen=!1,this.gehalten=null,this.leiste.classList.add(`versteckt`),this.hinweis.classList.add(`versteckt`),this.hinweisBis=0,this.knopf.classList.remove(`an`),this.knopf.setAttribute(`aria-pressed`,`false`),document.body.classList.remove(`mit-frei`),this.beiWechsel?.())}aktualisiere(e=!1){if(this.hinweisBis&&performance.now()>this.hinweisBis&&(this.hinweisBis=0,this.hinweis.classList.add(`versteckt`)),!this.offen)return;let t=this.fuehrung.freiLage.wirksam,n=this.regler,r=(t,n)=>{if(!e&&t===this.gehalten)return;let r=String(n);t.value!==r&&(t.value=r)},i=Math.round(t.azimut)%360;r(n.drehung,i),r(n.hoehe,Math.round(t.erhebung*2)/2),r(n.abstand,w_.zuRegler(t.abstand)),r(n.bildwinkel,T_.zuRegler(t.bildwinkel));let a=(e,t)=>{e.textContent!==t&&(e.textContent=t)};a(this.werte.drehung,`${i}°`),a(this.werte.hoehe,`${Math.round(t.erhebung)}°`),a(this.werte.abstand,`${E_(t.abstand,2)}×`),a(this.werte.bildwinkel,`${E_(t.bildwinkel,2)}×`)}},O_=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),k_=function(e,t){return new URL(e,t).href},A_={},j_={},M_=function(e){return e.pathname.endsWith(`.css`)},N_=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},P_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=k_(t,n);let r=s(t),i=M_(r);return N_(A_,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?j_[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:O_,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete j_[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(j_[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},F_=document.getElementById(`buehne`),I_=new URLSearchParams(location.search),L_=window,R_=I_.get(`galerie`);R_?(document.getElementById(`laden`)?.classList.add(`versteckt`),document.body.classList.add(`ohne-oberflaeche`),R_===`bewegung`?P_(()=>import(`./bewegungsgalerie-Wl2e31E5.js`).then(e=>e.starteBewegungsgalerie(F_)),[],import.meta.url):P_(()=>import(`./galerie-O264I0OS.js`).then(e=>e.starteGalerie(F_,R_)),[],import.meta.url)):B_();function z_(e,t,n){let r=I_.get(e);return r&&t.includes(r)?r:n}async function B_(){let e=z_(`stimmung`,Ou,`morgen`),t=[`maximal`,`hoch`,`mittel`,`niedrig`],n=z_(`guete`,t,(navigator.hardwareConcurrency??8)<=4?`mittel`:`hoch`),r=I_.has(`guete`),i=z_(`tier`,[`hund`,`katze`],`hund`),a=I_.get(`seed`),o=a&&/^\d+$/.test(a)?Number(a):20261214,s=I_.get(`werte`)===`1`,c=z_(`gelaende`,[`aus`,`an`,`stark`],`an`),l=e=>{let t=I_.get(e);return t!==null&&/^\d+(\.\d+)?$/.test(t)?Number(t):null},u=e=>{let t=I_.get(e);return t!==null&&/^-?\d+(\.\d+)?$/.test(t)?Number(t):void 0},d=I_.get(`start`)===`steg`?`steg`:I_.get(`start`)===`unterfuehrung`?`unterfuehrung`:null,f=l(`start`),p=l(`halt`);I_.get(`oberflaeche`)===`aus`&&document.body.classList.add(`ohne-oberflaeche`),Rh(z_(`objekte`,[`alt`,`neu`],`neu`));let m=new y_(F_,o);m.tierModell=z_(`tiermodell`,[`alt`,`neu`],`neu`);let h=l(`wechsel`);h!==null&&(m.tier.wechselDauer=Math.min(.6,Math.max(.15,h))),I_.get(`ebenen`)===`aus`&&m.setzeEbenen(!1,!0),m.setzeGelaendeArt(c,!0);let g=l(`doppel`);g!==null&&(m.steuerung.doppel=Math.min(Xg,Math.max(Yg,g))),I_.get(`zusammenstoesse`)===`aus`&&(m.lauf.zusammenstoesse=!1),I_.get(`kameraruhe`)===`1`&&(m.fuehrung.ruhig=!0),m.steuerung.spiegeltSeiten=()=>m.fuehrung.spiegeltSeiten;let _=z_(`kamera`,[...Wp,`frei`],`hinten`);_===`frei`?m.fuehrung.frei({azimut:u(`azimut`),erhebung:u(`erhebung`),abstand:u(`abstand`),bildwinkel:u(`bildwinkel`)},{sofort:!0,vorgabe:!0}):_!==`hinten`&&m.fuehrung.setze(_,{sofort:!0});for(let e of[`gesturestart`,`gesturechange`])document.addEventListener(e,e=>e.preventDefault(),{passive:!1});f===null?d&&m.setzeStart(m.startVor(d)):m.setzeStart(f),p!==null&&(m.haltBei=p);let v=c===`stark`?`stark`:`an`,y=!1,b=!1,x=()=>S.zeige({stimmung:m.aktuelleStimmung,guete:m.aktuelleGuete,texturen:Ih(),tier:m.aktuellesTier,gelaende:m.aktuellesGelaende,ebenen:m.ebenenAn,kamera:Kp[m.fuehrung.aktuell],selbstlauf:m.steuerung.selbstlauf,vonHand:m.steuerung.vonHandAktiv,leitbild:y,fps:b,zusammenstoesse:m.lauf.zusammenstoesse}),S=new x_({stimmung:()=>{let e=Ou.indexOf(m.aktuelleStimmung);m.setzeStimmung(Ou[(e+1)%Ou.length]),x()},guete:()=>{let e=t.indexOf(m.aktuelleGuete);m.setzeGuete(t[(e+1)%t.length]),D.zuruecksetzen(),x()},texturen:()=>{m.setzeTexturen(!Ih()),x()},tier:()=>{m.setzeTier(m.aktuellesTier===`hund`?`katze`:`hund`).then(x)},gelaende:()=>{m.setzeGelaendeArt(m.aktuellesGelaende===`aus`?v:`aus`),x()},ebenen:()=>{m.setzeEbenen(!m.ebenenAn),x()},kamera:()=>{C.schliesse();let e=Wp.indexOf(m.fuehrung.aktuell);m.fuehrung.setze(Wp[(e+1)%Wp.length]),x()},selbstlauf:()=>{m.steuerung.selbstlauf=!m.steuerung.selbstlauf,x()},leitbild:()=>{y=!y,x()},fps:()=>{b=!b,x()},zusammenstoesse:()=>{m.lauf.zusammenstoesse=!m.lauf.zusammenstoesse,x()}});m.steuerung.beiEingabe=()=>{m.vorfuehrung.aktiv&&m.vorfuehrung.abbrechen(),S.zeigeHinweis(),x()},m.vorfuehrung.beiWechsel=x;let C=new D_(m.fuehrung);C.beiWechsel=()=>{C.offen&&(m.steuerung.selbstlaufJetzt(),m.lauf.schonzeit=Math.max(m.lauf.schonzeit,1.5)),x()},m.steuerung.kamera={ziehen:()=>C.offen,drehen:(e,t)=>m.fuehrung.drehen(e,t),zoomen:e=>m.fuehrung.zoomen(e)};let w=document.getElementById(`k-vorfuehrung`);if(w){for(let e of[`pointerdown`,`pointerup`])w.addEventListener(e,e=>e.stopPropagation());w.addEventListener(`click`,e=>{e.stopPropagation(),m.vorfuehrung.aktiv?m.vorfuehrung.abbrechen():(C.schliesse(),m.vorfuehrung.starte()),w.classList.toggle(`an`,m.vorfuehrung.aktiv)})}let T=document.getElementById(`k-bewegungen`);if(T){for(let e of[`pointerdown`,`pointerup`])T.addEventListener(e,e=>e.stopPropagation());T.addEventListener(`click`,e=>{e.stopPropagation();let t=new URLSearchParams({galerie:`bewegung`,tier:m.aktuellesTier,tiermodell:m.tierModell});(r||m.aktuelleGuete!==n)&&t.set(`guete`,m.aktuelleGuete),t.set(`gelaende`,m.aktuellesGelaende),t.set(`stimmung`,m.aktuelleStimmung),h!==null&&t.set(`wechsel`,String(m.tier.wechselDauer)),(I_.get(`bewegung`)===`alt`||I_.get(`bewegung`)===`neu`)&&t.set(`fassung`,I_.get(`bewegung`)??`neu`),location.search=t.toString()})}m.setzeStimmung(e,!0),m.setzeGuete(n),x(),await m.lade(i,e=>S.ladeFortschritt(e*.9)),I_.get(`texturen`)===`aus`&&m.setzeTexturen(!1),S.ladeFortschritt(.9,`Bereite Grafik vor …`),m.aktualisiere(0),await m.bereiteVor(e=>S.ladeFortschritt(.9+.08*e)),x(),window.addEventListener(`resize`,()=>m.groesse());let E=I_.get(`vorfuehrung`);E&&m.vorfuehrung.starte(o_.some(e=>e.name===E)?E:void 0),L_.__vetoFrei=C;let D={GRENZE:40,DAUER:4,RUHE:3,langsam:0,ruhe:3,bilder:0,zeit:0,zuruecksetzen(){this.langsam=0,this.ruhe=this.RUHE,this.bilder=0,this.zeit=0},bild(e){if(r||document.hidden||e>.5)return;if(this.ruhe>0){this.ruhe-=e;return}if(this.bilder++,this.zeit+=e,this.zeit<.5)return;let t=this.bilder/this.zeit;this.langsam=t<this.GRENZE?this.langsam+this.zeit:0,this.bilder=0,this.zeit=0;let n=m.aktuelleGuete;this.langsam>=this.DAUER&&n!==`niedrig`&&(m.setzeGuete(n===`maximal`?`hoch`:n===`hoch`?`mittel`:`niedrig`),x(),this.zuruecksetzen())}},O=performance.now(),k=0,A=0,j=0,M=!1,N=m.fuehrung.aktuell;function P(e){let t=(e-O)/1e3,n=L_.__vetoZeitlupe,r=Math.min(.05,Math.max(0,t))*(typeof n==`number`&&n>=0?Math.min(1,n):1);O=e,D.bild(t),m.aktualisiere(r),m.zeichne(),S.zeigeZaehler(m.futter,m.s),S.zeigeWarnungen(m.warnungen);let i=m.lauf;S.zeigeSpiel({vorsprung:i.vorsprung,kraft:i.kraft,ladung:i.sammelt?m.steuerung.ladung/2:null,kraftBlinken:i.kraftBlinken,einblendungen:i.einblendungen,versteck:i.versteck>0,vorfuehrung:m.vorfuehrung.text}),w?.classList.toggle(`an`,m.vorfuehrung.aktiv),C.offen&&(m.vorfuehrung.aktiv||m.fuehrung.aktuell===`kreis`)&&C.schliesse(),C.aktualisiere(),document.body.classList.toggle(`blick-zurueck`,m.fuehrung.siehtZurueck),m.fuehrung.aktuell!==N&&(N=m.fuehrung.aktuell,x());let a=m.steuerung.vonHandAktiv;a!==M&&(M=a,x()),k++,A+=t,A>=.5&&(b&&S.zeigeFps(k/A),s&&S.zeigeWerte(m.messwerte()),L_.__vetoFps=k/A,k=0,A=0),j++,j<3&&S.ladeFortschritt(.98+.01*j),j===2&&m.rechneUmgebungNeu(),j===3&&(S.ladeFortschritt(1),S.ladenFertig(),L_.__vetoAufgedeckt=performance.now(),L_.__vetoTexturenBeimAufdecken=m.renderer.info.memory.textures),!L_.__vetoBereit&&(m.haltBei===null?m.gelaufen>30:m.angehalten)&&m.tierBereit(45)&&m.nachgeladen&&(L_.__vetoBereit=!0),m.s,requestAnimationFrame(P)}requestAnimationFrame(P),L_.__vetoWerte=()=>({...m.messwerte(),fps:Math.round(L_.__vetoFps??0),futter:m.futter,meter:Math.round(m.s),stimmung:m.aktuelleStimmung,tier:m.tier.kennwerte,guete_stufen:Object.keys(p_).join(`/`),gelaende:m.aktuellesGelaende,tiermodell:m.tierModell,bilder:m.bilderStand}),L_.__vetoMerkmale=()=>pd(),L_.__vetoEbenen={plan:ef,naechstes:cf,bauwerkeIm:af,aufbauBei:hf,flaecheBei:ff,festAbstand:vf,lichteHoeheBei:_f,stegHoehe:pf,STEG:Z,DURCHLASS:Q,hoeheBei:yd},L_.__vetoTexturen=()=>m.renderer.info.memory.textures,L_.__vetoWelt=m,L_.__vetoKameraWerte=Gp,L_.__vetoFreiGrenzen=qp,L_.__vetoSpiel=()=>({...m.lauf.zustand(),bahn:m.steuerung.bahn,vonHand:m.steuerung.vonHandAktiv,ladung:m.steuerung.ladung,selbstlauf:m.steuerung.zaehler,vorfuehrung:{aktiv:m.vorfuehrung.aktiv,schritt:m.vorfuehrung.schritt,dauer:m.vorfuehrung.dauer,ergebnisse:m.vorfuehrung.ergebnisse},tier:{x:m.tier.x,y:m.tier.y,springt:m.tier.springt,rollt:m.tier.rollt,megaspringt:m.tier.megaspringt,sammelt:m.tier.sammelt,imTurbo:m.tier.imTurbo,bremst:m.tier.bremst,duckt:m.tier.duckt},s:m.s})}export{Ho as A,Ht as B,ku as C,rn as D,Uo as E,ca as F,K as H,co as I,Yi as L,Xa as M,J as N,Y as O,dr as P,G as R,Du as S,Vo as T,oa as V,Yh as _,Dg as a,Rf as b,yg as c,cg as d,xg as f,wh as g,Jh as h,Cg as i,Nt as j,go as k,gg as l,Vh as m,Og as n,dg as o,Pg as p,wg as r,vg as s,P_ as t,og as u,_h as v,nu as w,Bu as x,If as y,P as z};