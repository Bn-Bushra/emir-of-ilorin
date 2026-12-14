/* Includes three.js 0.187.0, MIT licence, (c) three.js authors, https://threejs.org/license */
var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zh=0,Hl=1,kh=2;var Wi=1,Gh=2,Ds=3,Li=0,rn=1,Ae=2,Xi=0,Ns=1,Wl=2,Xl=3,ql=4,Vh=5;var qi=100,Hh=101,Wh=102,Xh=103,qh=104,Yh=200,Zh=201,Jh=202,Kh=203,Yl=204,Zl=205,$h=206,jh=207,Qh=208,tu=209,eu=210,nu=211,iu=212,su=213,ru=214,wo=0,Eo=1,Ao=2,ms=3,Ro=4,Co=5,Po=6,Io=7,Jl=0,ou=1,au=2,Zn=0,Kl=1,$l=2,jl=3,Ir=4,Ql=5,tc=6,ec=7;var nc=300,Yi=301,Us=302,sa=303,ra=304,Vi=1e3,Xn=1001,Lo=1002,je=1003,lu=1004;var Lr=1005;var _n=1006,oa=1007;var ui=1008;var yn=1009,ic=1010,sc=1011,Fs=1012,aa=1013,Gn=1014,Un=1015,Vn=1016,la=1017,ca=1018,Zi=1020,rc=35902,oc=35899,ac=1021,lc=1022,Hn=1023,oi=1026,fi=1027,ha=1028,ua=1029,Di=1030,fa=1031;var da=1033,Dr=33776,Nr=33777,Ur=33778,Fr=33779,pa=35840,ma=35841,ga=35842,_a=35843,xa=36196,ya=37492,va=37496,Ma=37488,Sa=37489,Or=37490,ba=37491,Ta=37808,wa=37809,Ea=37810,Aa=37811,Ra=37812,Ca=37813,Pa=37814,Ia=37815,La=37816,Da=37817,Na=37818,Ua=37819,Fa=37820,Oa=37821,Ba=36492,za=36494,ka=36495,Ga=36283,Va=36284,Br=36285,Ha=36286;var er=2300,Do=2301,So=2302,Dl=2303,Nl=2400,Ul=2401,Fl=2402;var cu=3200;var Wa=0,hu=1,di="",un="srgb",nr="srgb-linear",ir="linear",we="srgb";var bo=7680;var uu=519,fu=512,du=513,pu=514,cc=515,mu=516,gu=517,hc=518,uc=519,_u=35044;var fc="300 es",Ln=2e3,gs=2001;function C0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){let i=_s("canvas");return i.style.display="block",i}var oh={},xs=null;function dc(...i){let t="THREE."+i.shift();xs?xs("log",t,...i):console.log(t,...i)}function yu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=yu(i);let t="THREE."+i.shift();if(xs)xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=yu(i);let t="THREE."+i.shift();if(xs)xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ks(...i){let t=i.join(" ");t in oh||(oh[t]=!0,Qt(...i))}function vu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mu={[wo]:wo,[Ao]:Po,[Ro]:Ro,[ms]:Co,[Eo]:Eo,[Po]:Ao,[Io]:Io,[Co]:ms},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ah=1234567,$s=Math.PI/180,ys=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function pc(i,t){return(i%t+t)%t}function I0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function L0(i,t,e){return i!==t?(e-i)/(t-i):0}function js(i,t,e){return(1-e)*i+e*t}function D0(i,t,e,n){return js(i,t,1-Math.exp(-e*n))}function N0(i,t=1){return t-Math.abs(pc(i,t*2)-t)}function U0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function F0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function O0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function B0(i,t){return i+Math.random()*(t-i)}function z0(i){return i*(.5-Math.random())}function k0(i){i!==void 0&&(ah=i);let t=ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function G0(i){return i*$s}function V0(i){return i*ys}function H0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function W0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function X0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),p=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),h=o((n-t)/2);switch(s){case"XYX":i.set(a*p,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*p,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*p,a*c);break;case"XZX":i.set(a*p,l*h,l*u,a*c);break;case"YXY":i.set(l*u,a*p,l*h,a*c);break;case"ZYZ":i.set(l*h,l*u,a*p,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Su(i,t){if(t.constructor===Float32Array)return i;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bu(i,t){if(t.constructor===Float32Array)return i;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dn={DEG2RAD:$s,RAD2DEG:ys,generateUUID:Ji,clamp:ce,euclideanModulo:pc,mapLinear:I0,inverseLerp:L0,lerp:js,damp:D0,pingpong:N0,smoothstep:U0,smootherstep:F0,randInt:O0,randFloat:B0,randFloatSpread:z0,seededRandom:k0,degToRad:G0,radToDeg:V0,isPowerOfTwo:H0,ceilPowerOfTwo:W0,floorPowerOfTwo:mc,setQuaternionFromProperEuler:X0,normalize:bu,denormalize:Su},dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],p=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],h=r[o+2],_=r[o+3];if(f!==_||l!==d||c!==u||p!==h){let g=l*d+c*u+p*h+f*_;g<0&&(d=-d,u=-u,h=-h,_=-_,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),M=Math.sin(x);m=Math.sin(m*x)/M,a=Math.sin(a*x)/M,l=l*m+d*a,c=c*m+u*a,p=p*m+h*a,f=f*m+_*a}else{l=l*m+d*a,c=c*m+u*a,p=p*m+h*a,f=f*m+_*a;let x=1/Math.sqrt(l*l+c*c+p*p+f*f);l*=x,c*=x,p*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=p,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],p=n[s+3],f=r[o],d=r[o+1],u=r[o+2],h=r[o+3];return t[e]=a*h+p*f+l*u-c*d,t[e+1]=l*h+p*d+c*f-a*u,t[e+2]=c*h+p*u+a*d-l*f,t[e+3]=p*h-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),p=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),h=l(r/2);switch(o){case"XYZ":this._x=d*p*f+c*u*h,this._y=c*u*f-d*p*h,this._z=c*p*h+d*u*f,this._w=c*p*f-d*u*h;break;case"YXZ":this._x=d*p*f+c*u*h,this._y=c*u*f-d*p*h,this._z=c*p*h-d*u*f,this._w=c*p*f+d*u*h;break;case"ZXY":this._x=d*p*f-c*u*h,this._y=c*u*f+d*p*h,this._z=c*p*h+d*u*f,this._w=c*p*f-d*u*h;break;case"ZYX":this._x=d*p*f-c*u*h,this._y=c*u*f+d*p*h,this._z=c*p*h-d*u*f,this._w=c*p*f+d*u*h;break;case"YZX":this._x=d*p*f+c*u*h,this._y=c*u*f+d*p*h,this._z=c*p*h-d*u*f,this._w=c*p*f-d*u*h;break;case"XZY":this._x=d*p*f-c*u*h,this._y=c*u*f-d*p*h,this._z=c*p*h+d*u*f,this._w=c*p*f+d*u*h;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],p=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(p-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(p-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+p)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+p)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,p=e._w;return this._x=n*p+o*a+s*c-r*l,this._y=s*p+o*l+r*a-n*c,this._z=r*p+o*c+n*l-s*a,this._w=o*p-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),p=Math.sin(c);l=Math.sin(l*c)/p,e=Math.sin(e*c)/p,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),p=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*p,this.y=n+l*p+a*c-r*f,this.z=s+l*f+r*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hl.copy(this).projectOnVector(t),this.sub(hl)}reflect(t){return this.sub(hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hl=new V,lh=new wn,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=l,p[6]=n,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],p=n[4],f=n[7],d=n[2],u=n[5],h=n[8],_=s[0],g=s[3],m=s[6],x=s[1],M=s[4],v=s[7],b=s[2],S=s[5],y=s[8];return r[0]=o*_+a*x+l*b,r[3]=o*g+a*M+l*S,r[6]=o*m+a*v+l*y,r[1]=c*_+p*x+f*b,r[4]=c*g+p*M+f*S,r[7]=c*m+p*v+f*y,r[2]=d*_+u*x+h*b,r[5]=d*g+u*M+h*S,r[8]=d*m+u*v+h*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-n*r*p+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],f=p*o-a*c,d=a*l-p*r,u=c*r-o*l,h=e*f+n*d+s*u;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/h;return t[0]=f*_,t[1]=(s*c-p*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(p*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(t,e)),this}rotate(t){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ul=new ie,ch=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q0(){let i={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nr]:{primaries:t,whitePoint:n,transfer:ir,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:we,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var ve=q0();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qi,No=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qi===void 0&&(Qi=_s("canvas")),Qi.width=t.width,Qi.height=t.height;let s=Qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y0=0,vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fl(s[o].image)):r.push(fl(s[o]))}else r=fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?No.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Z0=0,dl=new V,fn=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=_n,o=ui,a=Hn,l=yn,c=i.DEFAULT_ANISOTROPY,p=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ji(),this.name="",this.source=new vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=nc;fn.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],p=l[4],f=l[8],d=l[1],u=l[5],h=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(p-d)<.01&&Math.abs(f-_)<.01&&Math.abs(h-g)<.01){if(Math.abs(p+d)<.1&&Math.abs(f+_)<.1&&Math.abs(h+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(u+1)/2,b=(m+1)/2,S=(p+d)/4,y=(f+_)/4,T=(h+g)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=y/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=y/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-h)*(g-h)+(f-_)*(f-_)+(d-p)*(d-p));return Math.abs(x)<.001&&(x=1),this.x=(g-h)/x,this.y=(f-_)/x,this.z=(d-p)/x,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,p,f,d,u,h,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,p,f,d,u,h,_,g)}set(t,e,n,s,r,o,a,l,c,p,f,d,u,h,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=p,m[10]=f,m[14]=d,m[3]=u,m[7]=h,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),p=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*p,u=o*f,h=a*p,_=a*f;e[0]=l*p,e[4]=-l*f,e[8]=c,e[1]=u+h*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=h+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*p,u=l*f,h=c*p,_=c*f;e[0]=d+_*a,e[4]=h*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*p,e[9]=-a,e[2]=u*a-h,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*p,u=l*f,h=c*p,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=h+u*a,e[1]=u+h*a,e[5]=o*p,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*p,u=o*f,h=a*p,_=a*f;e[0]=l*p,e[4]=h*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-h,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,h=a*l,_=a*c;e[0]=l*p,e[4]=_-d*f,e[8]=h*f+u,e[1]=f,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=u*f+h,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,u=o*c,h=a*l,_=a*c;e[0]=l*p,e[4]=-f,e[8]=c*p,e[1]=d*f+_,e[5]=o*p,e[9]=u*f-h,e[2]=h*f-u,e[6]=a*p,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J0,t,K0)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),xi.crossVectors(n,Mn),xi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),xi.crossVectors(n,Mn)),xi.normalize(),jr.crossVectors(Mn,xi),s[0]=xi.x,s[4]=jr.x,s[8]=Mn.x,s[1]=xi.y,s[5]=jr.y,s[9]=Mn.y,s[2]=xi.z,s[6]=jr.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],p=n[1],f=n[5],d=n[9],u=n[13],h=n[2],_=n[6],g=n[10],m=n[14],x=n[3],M=n[7],v=n[11],b=n[15],S=s[0],y=s[4],T=s[8],I=s[12],P=s[1],D=s[5],U=s[9],B=s[13],E=s[2],R=s[6],A=s[10],F=s[14],z=s[3],H=s[7],k=s[11],q=s[15];return r[0]=o*S+a*P+l*E+c*z,r[4]=o*y+a*D+l*R+c*H,r[8]=o*T+a*U+l*A+c*k,r[12]=o*I+a*B+l*F+c*q,r[1]=p*S+f*P+d*E+u*z,r[5]=p*y+f*D+d*R+u*H,r[9]=p*T+f*U+d*A+u*k,r[13]=p*I+f*B+d*F+u*q,r[2]=h*S+_*P+g*E+m*z,r[6]=h*y+_*D+g*R+m*H,r[10]=h*T+_*U+g*A+m*k,r[14]=h*I+_*B+g*F+m*q,r[3]=x*S+M*P+v*E+b*z,r[7]=x*y+M*D+v*R+b*H,r[11]=x*T+M*U+v*A+b*k,r[15]=x*I+M*B+v*F+b*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],p=t[2],f=t[6],d=t[10],u=t[14],h=t[3],_=t[7],g=t[11],m=t[15],x=l*u-c*d,M=a*u-c*f,v=a*d-l*f,b=o*u-c*p,S=o*d-l*p,y=o*f-a*p;return e*(_*x-g*M+m*v)-n*(h*x-g*b+m*S)+s*(h*M-_*b+m*y)-r*(h*v-_*S+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],p=t[10];return e*(o*p-a*c)-n*(r*p-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],f=t[9],d=t[10],u=t[11],h=t[12],_=t[13],g=t[14],m=t[15],x=e*a-n*o,M=e*l-s*o,v=e*c-r*o,b=n*l-s*a,S=n*c-r*a,y=s*c-r*l,T=p*_-f*h,I=p*g-d*h,P=p*m-u*h,D=f*g-d*_,U=f*m-u*_,B=d*m-u*g,E=x*B-M*U+v*D+b*P-S*I+y*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=(a*B-l*U+c*D)*R,t[1]=(s*U-n*B-r*D)*R,t[2]=(_*y-g*S+m*b)*R,t[3]=(d*S-f*y-u*b)*R,t[4]=(l*P-o*B-c*I)*R,t[5]=(e*B-s*P+r*I)*R,t[6]=(g*v-h*y-m*M)*R,t[7]=(p*y-d*v+u*M)*R,t[8]=(o*U-a*P+c*T)*R,t[9]=(n*P-e*U-r*T)*R,t[10]=(h*S-_*v+m*x)*R,t[11]=(f*v-p*S-u*x)*R,t[12]=(a*I-o*D-l*T)*R,t[13]=(e*D-n*I+s*T)*R,t[14]=(_*M-h*b-g*x)*R,t[15]=(p*b-f*M+d*x)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,p=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,p*a+n,p*l-s*o,0,c*l-s*a,p*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,p=o+o,f=a+a,d=r*c,u=r*p,h=r*f,_=o*p,g=o*f,m=a*f,x=l*c,M=l*p,v=l*f,b=n.x,S=n.y,y=n.z;return s[0]=(1-(_+m))*b,s[1]=(u+v)*b,s[2]=(h-M)*b,s[3]=0,s[4]=(u-v)*S,s[5]=(1-(d+m))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(h+M)*y,s[9]=(g-x)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ts.set(s[0],s[1],s[2]).length(),a=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();r<0&&(o=-o),On.copy(this);let c=1/o,p=1/a,f=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=p,On.elements[5]*=p,On.elements[6]*=p,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,p=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),h,_;if(l)h=r/(o-r),_=o*r/(o-r);else if(a===Ln)h=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===gs)h=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,p=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),h,_;if(l)h=1/(o-r),_=o/(o-r);else if(a===Ln)h=-2/(o-r),_=-(o+r)/(o-r);else if(a===gs)h=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ts=new V,On=new Re,J0=new V(0,0,0),K0=new V(1,1,1),xi=new V,jr=new V,Mn=new V,uh=new Re,fh=new wn,ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],p=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,u),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$0=0,dh=new V,es=new wn,ti=new Re,Qr=new V,Hs=new V,j0=new V,Q0=new wn,ph=new V(1,0,0),mh=new V(0,1,0),gh=new V(0,0,1),_h={type:"added"},tf={type:"removed"},ns={type:"childadded",child:null},pl={type:"childremoved",child:null},Qe=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ai,n=new wn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ie}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Hs,Qr,this.up):ti.lookAt(Qr,Hs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),es.setFromRotationMatrix(ti),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),ns.child=t,this.dispatchEvent(ns),ns.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,j0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Q0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),p=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),h=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),h.length>0&&(n.nodes=h)}return n.object=s,n;function o(a){let l=[];for(let c in a){let p=a[c];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new V(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let p=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=p.position.distanceTo(f.position),u=.02,h=.005;c.inputState.pinching&&d>u+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},to={h:0,s:0,l:0};function ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=pc(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ml(o,r,t+1/3),this.g=ml(o,r,t),this.b=ml(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=Tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return ve.workingToColorSpace(hn.copy(this),t),Math.round(ce(hn.r*255,0,255))*65536+Math.round(ce(hn.g*255,0,255))*256+Math.round(ce(hn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,p=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=p<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=p,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=un){ve.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(to);let n=js(yi.h,to.h,e),s=js(yi.s,to.s,e),r=js(yi.l,to.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new te;te.NAMES=Tu;var or=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ss=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new V,ei=new V,gl=new V,ni=new V,is=new V,ss=new V,xh=new V,_l=new V,xl=new V,yl=new V,vl=new Ne,Ml=new Ne,Sl=new Ne,bi=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),ei.subVectors(n,e),gl.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(ei),l=Bn.dot(gl),c=ei.dot(ei),p=ei.dot(gl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*p)*d,h=(o*p-a*l)*d;return r.set(1-u-h,h,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return vl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),vl.fromBufferAttribute(t,e),Ml.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vl,r.x),o.addScaledVector(Ml,r.y),o.addScaledVector(Sl,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),ei.subVectors(t,e),Bn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Bn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;is.subVectors(s,n),ss.subVectors(r,n),_l.subVectors(t,n);let l=is.dot(_l),c=ss.dot(_l);if(l<=0&&c<=0)return e.copy(n);xl.subVectors(t,s);let p=is.dot(xl),f=ss.dot(xl);if(p>=0&&f<=p)return e.copy(s);let d=l*f-p*c;if(d<=0&&l>=0&&p<=0&&l-p>0)return o=l/(l-p),e.copy(n).addScaledVector(is,o);yl.subVectors(t,r);let u=is.dot(yl),h=ss.dot(yl);if(h>=0&&u<=h)return e.copy(r);let _=u*c-l*h;if(_<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ss,a);let g=p*h-u*f;if(g<=0&&f-p>=0&&u-h>=0)return xh.subVectors(r,s),a=(f-p)/(f-p+(u-h)),e.copy(s).addScaledVector(xh,a);let m=1/(g+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),no.subVectors(this.max,Ws),rs.subVectors(t.a,Ws),os.subVectors(t.b,Ws),as.subVectors(t.c,Ws),vi.subVectors(os,rs),Mi.subVectors(as,os),Bi.subVectors(rs,as);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Bi.z,Bi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Bi.z,0,-Bi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Bi.y,Bi.x,0];return!bl(e,rs,os,as,no)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,rs,os,as,no))?!1:(io.crossVectors(vi,Mi),e=[io.x,io.y,io.z],bl(e,rs,os,as,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new V,new V,new V,new V,new V,new V,new V,new V],zn=new V,eo=new Yn,rs=new V,os=new V,as=new V,vi=new V,Mi=new V,Bi=new V,Ws=new V,no=new V,io=new V,zi=new V;function bl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zi.fromArray(i,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),p=n.dot(zi);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>a)return!1}return!0}var We=new V,so=new dt,nf=0,Tn=class extends kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Su(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bu(t,this.array)}};var ar=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lr=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},sf=new Yn,Xs=new V,Tl=new V,Ti=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Tl)),this.expandByPoint(Xs.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rf=0,In=new Re,wl=new Qe,ls=new V,Sn=new Yn,qs=new Yn,$e=new V,Se=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(C0(t)?lr:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qs.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Sn.min,qs.min),Sn.expandByPoint($e),$e.addVectors(Sn.max,qs.max),Sn.expandByPoint($e)):(Sn.expandByPoint(qs.min),Sn.expandByPoint(qs.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)$e.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(t,c),$e.add(ls)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new V,l[I]=new V;let p=new V,f=new V,d=new V,u=new dt,h=new dt,_=new dt,g=new V,m=new V;function x(I,P,D){c[I]=c[P]=c[D]=1,p.fromBufferAttribute(n,I),f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,D),u.fromBufferAttribute(r,I),h.fromBufferAttribute(r,P),_.fromBufferAttribute(r,D),f.sub(p),d.sub(p),h.sub(u),_.sub(u);let U=1/(h.x*_.y-_.x*h.y);isFinite(U)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(d,-h.y).multiplyScalar(U),m.copy(d).multiplyScalar(h.x).addScaledVector(f,-_.x).multiplyScalar(U),a[I].add(g),a[P].add(g),a[D].add(g),l[I].add(m),l[P].add(m),l[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,P=M.length;I<P;++I){let D=M[I],U=D.start,B=D.count;for(let E=U,R=U+B;E<R;E+=3)x(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let v=new V,b=new V,S=new V,y=new V;function T(I){S.fromBufferAttribute(s,I),y.copy(S);let P=a[I];v.copy(P),v.sub(S.multiplyScalar(S.dot(P))).normalize(),b.crossVectors(y,P);let U=b.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,U)}for(let I=0,P=n.count;I<P;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,p=new V,f=new V;if(t)for(let d=0,u=t.count;d<u;d+=3){let h=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,h),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),a.fromBufferAttribute(n,h),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(p),l.add(p),c.add(p),n.setXYZ(h,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),n.setXYZ(d+0,p.x,p.y,p.z),n.setXYZ(d+1,p.x,p.y,p.z),n.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,p=a.itemSize,f=a.normalized,d=new c.constructor(l.length*p),u=0,h=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*p;for(let m=0;m<p;m++)d[h++]=c[u++]}return new Tn(d,p,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let p=0,f=c.length;p<f;p++){let d=c[p],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];p.push(u.toJSON(t.data))}p.length>0&&(s[l]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(e))}let r=t.morphAttributes;for(let c in r){let p=[],f=r[c];for(let d=0,u=f.length;d<u;d++)p.push(f[d].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,p=o.length;c<p;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var El=new V,of=new V,af=new ie,bn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=El.subVectors(n,e).cross(of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||af.getNormalMatrix(t),s=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lf=0,wi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Ns,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new V,Al=new V,ro=new V,oo=new V,bs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Al.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),oo.copy(this.origin).sub(Al);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=oo.dot(this.direction),l=-oo.dot(ro),c=oo.lengthSq(),p=Math.abs(1-o*o),f,d,u,h;if(p>0)if(f=o*l-a,d=o*a-l,h=r*p,f>=0)if(d>=-h)if(d<=h){let _=1/p;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-h?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=h?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Al).addScaledVector(ro,d),u}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,p=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),p>=0?(r=(t.min.y-d.y)*p,o=(t.max.y-d.y)*p):(r=(t.max.y-d.y)*p,o=(t.min.y-d.y)*p),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,p=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,h=e.x-o.x,_=e.y-o.y,g=e.z-o.z,m=n.x-o.x,x=n.y-o.y,M=n.z-o.z,v=Math.abs(l),b=Math.abs(c),S=Math.abs(p),y,T,I,P,D,U,B,E,R,A,F,z;if(v>=b&&v>=S?(I=l,U=f,R=h,z=m,l>=0?(y=c,T=p,P=d,D=u,B=_,E=g,A=x,F=M):(y=p,T=c,P=u,D=d,B=g,E=_,A=M,F=x)):b>=S?(I=c,U=d,R=_,z=x,c>=0?(y=p,T=l,P=u,D=f,B=g,E=h,A=M,F=m):(y=l,T=p,P=f,D=u,B=h,E=g,A=m,F=M)):(I=p,U=u,R=g,z=M,p>=0?(y=l,T=c,P=f,D=d,B=h,E=_,A=m,F=x):(y=c,T=l,P=d,D=f,B=_,E=h,A=x,F=m)),I===0)return null;let H=y/I,k=T/I,q=1/I,ct=P-H*U,gt=D-k*U,Y=B-H*R,st=E-k*R,Tt=A-H*z,Vt=F-k*z,vt=Tt*st-Vt*Y,tt=ct*Vt-gt*Tt,ut=Y*gt-st*ct;if(s){if(vt<0||tt<0||ut<0)return null}else if((vt<0||tt<0||ut<0)&&(vt>0||tt>0||ut>0))return null;let ft=vt+tt+ut;if(ft===0)return null;let pt=q*(vt*U+tt*R+ut*z);return(ft>0?pt<0:pt>0)?null:this.at(pt/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yh=new Re,ki=new bs,ao=new Ti,vh=new V,lo=new V,co=new V,ho=new V,Rl=new V,uo=new V,Mh=new V,fo=new V,sn=class extends Qe{constructor(t=new Se,e=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let p=a[l],f=r[l];p!==0&&(Rl.fromBufferAttribute(f,t),o?uo.addScaledVector(Rl,p):uo.addScaledVector(Rl.sub(e),p))}e.add(uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(ao.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ao,vh)===null||ki.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(yh.copy(r).invert(),ki.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,_=d.length;h<_;h++){let g=d[h],m=o[g.materialIndex],x=Math.max(g.start,u.start),M=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=x,b=M;v<b;v+=3){let S=a.getX(v),y=a.getX(v+1),T=a.getX(v+2);s=po(this,m,t,n,c,p,f,S,y,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let h=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=h,m=_;g<m;g+=3){let x=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=po(this,o,t,n,c,p,f,x,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let h=0,_=d.length;h<_;h++){let g=d[h],m=o[g.materialIndex],x=Math.max(g.start,u.start),M=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=x,b=M;v<b;v+=3){let S=v,y=v+1,T=v+2;s=po(this,m,t,n,c,p,f,S,y,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let h=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=h,m=_;g<m;g+=3){let x=g,M=g+1,v=g+2;s=po(this,o,t,n,c,p,f,x,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function cf(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Li,a),l===null)return null;fo.copy(a),fo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fo);return c<e.near||c>e.far?null:{distance:c,point:fo.clone(),object:i}}function po(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,lo),i.getVertexPosition(l,co),i.getVertexPosition(c,ho);let p=cf(i,t,e,n,lo,co,ho,Mh);if(p){let f=new V;bi.getBarycoord(Mh,lo,co,ho,f),s&&(p.uv=bi.getInterpolatedAttribute(s,a,l,c,f,new dt)),r&&(p.uv1=bi.getInterpolatedAttribute(r,a,l,c,f,new dt)),o&&(p.normal=bi.getInterpolatedAttribute(o,a,l,c,f,new V),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};bi.getNormal(lo,co,ho,d.normal),p.face=d,p.barycoord=f}return p}var cr=class extends fn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=je,p=je,f,d){super(null,o,a,l,c,p,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cs=new Re,Sh=new Re,mo=[],bh=new Yn,hf=new Re,Ys=new sn,Zs=new Ti,hr=class extends sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),bh.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(bh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Zs.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),Sh.multiplyMatrices(n,cs),Ys.matrixWorld=Sh,Ys.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){let l=mo[o];l.instanceId=r,l.object=this,e.push(l)}mo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(s*this.count),s,this.count,ha,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new Ti,uf=new dt(.5,.5),go=new V,Ei=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],p=r[4],f=r[5],d=r[6],u=r[7],h=r[8],_=r[9],g=r[10],m=r[11],x=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,u-p,m-h,b-x).normalize(),s[1].setComponents(c+o,u+p,m+h,b+x).normalize(),s[2].setComponents(c+a,u+f,m+_,b+M).normalize(),s[3].setComponents(c-a,u-f,m-_,b-M).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,u-d,m-g,b-v).normalize();else if(s[4].setComponents(c-l,u-d,m-g,b-v).normalize(),e===Ln)s[5].setComponents(c+l,u+d,m+g,b+v).normalize();else if(e===gs)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=uf.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new Re,Oo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ur=class extends fn{constructor(t=[],e=Yi,n,s,r,o,a,l,c,p){super(t,e,n,s,r,o,a,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fr=class extends fn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends fn{constructor(t,e,n=Gn,s,r,o,a=je,l=je,c,p=oi,f=1){if(p!==oi&&p!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},dr=class extends li{constructor(t,e=Gn,n=Yi,s,r,o=je,a=je,l,c=oi){let p={width:t,height:t,depth:1},f=[p,p,p,p,p,p];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pr=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jt=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],p=[],f=[],d=0,u=0;h("z","y","x",-1,-1,n,e,t,o,r,0),h("z","y","x",1,-1,n,e,-t,o,r,1),h("x","z","y",1,1,t,n,e,s,o,2),h("x","z","y",1,-1,t,n,-e,s,o,3),h("x","y","z",1,-1,t,e,n,s,r,4),h("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(f,2));function h(_,g,m,x,M,v,b,S,y,T,I){let P=v/y,D=b/T,U=v/2,B=b/2,E=S/2,R=y+1,A=T+1,F=0,z=0,H=new V;for(let k=0;k<A;k++){let q=k*D-B;for(let ct=0;ct<R;ct++){let gt=ct*P-U;H[_]=gt*x,H[g]=q*M,H[m]=E,c.push(H.x,H.y,H.z),H[_]=0,H[g]=0,H[m]=S>0?1:-1,p.push(H.x,H.y,H.z),f.push(ct/y),f.push(1-k/T),F+=1}}for(let k=0;k<T;k++)for(let q=0;q<y;q++){let ct=d+q+R*k,gt=d+q+R*(k+1),Y=d+(q+1)+R*(k+1),st=d+(q+1)+R*k;l.push(ct,gt,st),l.push(gt,Y,st),z+=6}a.addGroup(u,z,I),u+=z,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gt=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let p=[],f=[],d=[],u=[],h=0,_=[],g=n/2,m=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(p),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(u,2));function x(){let v=new V,b=new V,S=0,y=(e-t)/n;for(let T=0;T<=r;T++){let I=[],P=T/r,D=P*(e-t)+t;for(let U=0;U<=s;U++){let B=U/s,E=B*l+a,R=Math.sin(E),A=Math.cos(E);b.x=D*R,b.y=-P*n+g,b.z=D*A,f.push(b.x,b.y,b.z),v.set(R,y,A).normalize(),d.push(v.x,v.y,v.z),u.push(B,1-P),I.push(h++)}_.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let P=_[I][T],D=_[I+1][T],U=_[I+1][T+1],B=_[I][T+1];(t>0||I!==0)&&(p.push(P,D,B),S+=3),(e>0||I!==r-1)&&(p.push(D,U,B),S+=3)}c.addGroup(m,S,0),m+=S}function M(v){let b=h,S=new dt,y=new V,T=0,I=v===!0?t:e,P=v===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*P,0),d.push(0,P,0),u.push(.5,.5),h++;let D=h;for(let U=0;U<=s;U++){let E=U/s*l+a,R=Math.cos(E),A=Math.sin(E);y.x=I*A,y.y=g*P,y.z=I*R,f.push(y.x,y.y,y.z),d.push(0,P,0),S.x=R*.5+.5,S.y=A*.5*P+.5,u.push(S.x,S.y),h++}for(let U=0;U<s;U++){let B=b+U,E=D+U;v===!0?p.push(E,E+1,B):p.push(E+1,E,B),T+=3}c.addGroup(m,T,v===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},An=class i extends Gt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let p=n[s],d=n[s+1]-p,u=(o-p)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new Re;for(let u=0;u<=t;u++){let h=u/t;s[u]=this.getTangentAt(h,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,p=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);p<=c&&(c=p,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let h=Math.acos(ce(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,h))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ce(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let h=1;h<=t;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],u*h)),o[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Es=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let p=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*p-u*f+this.aX,c=d*f+u*p+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bo=class extends Es{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _c(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,p,f){let d=(o-r)/c-(a-r)/(c+p)+(a-o)/p,u=(a-o)/p-(l-o)/(p+f)+(l-a)/f;d*=p,u*=p,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wh=new V,Eh=new V,Cl=new _c,Pl=new _c,Il=new _c,Dn=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,p;this.closed||a>0?c=s[(a-1)%r]:(Eh.subVectors(s[0],s[1]).add(s[0]),c=Eh);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?p=s[(a+2)%r]:(wh.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=wh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(p),u);_<1e-4&&(_=1),h<1e-4&&(h=_),g<1e-4&&(g=_),Cl.initNonuniformCatmullRom(c.x,f.x,d.x,p.x,h,_,g),Pl.initNonuniformCatmullRom(c.y,f.y,d.y,p.y,h,_,g),Il.initNonuniformCatmullRom(c.z,f.z,d.z,p.z,h,_,g)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(c.x,f.x,d.x,p.x,this.tension),Pl.initCatmullRom(c.y,f.y,d.y,p.y,this.tension),Il.initCatmullRom(c.z,f.z,d.z,p.z,this.tension));return n.set(Cl.calc(l),Pl.calc(l),Il.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ah(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ff(i,t){let e=1-i;return e*e*t}function df(i,t){return 2*(1-i)*i*t}function pf(i,t){return i*i*t}function Qs(i,t,e,n){return ff(i,t)+df(i,e)+pf(i,n)}function mf(i,t){let e=1-i;return e*e*e*t}function gf(i,t){let e=1-i;return 3*e*e*i*t}function _f(i,t){return 3*(1-i)*i*i*t}function xf(i,t){return i*i*i*t}function tr(i,t,e,n,s){return mf(i,t)+gf(i,e)+_f(i,n)+xf(i,s)}var mr=class extends Rn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends Rn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y),tr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gr=class extends Rn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends Rn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends Rn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xr=class extends Rn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y),Qs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],p=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ah(a,l.x,c.x,p.x,f.x),Ah(a,l.y,c.y,p.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:Dn,CubicBezierCurve:mr,CubicBezierCurve3:zo,EllipseCurve:Es,LineCurve:gr,LineCurve3:ko,QuadraticBezierCurve:_r,QuadraticBezierCurve3:xr,SplineCurve:yr}),Vo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let p=l[c];n&&n.equals(p)||(e.push(p),n=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Go[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Le=class extends Vo{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new gr(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _r(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new mr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+c,e+p,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Es(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kt=class extends Le{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Le().fromJSON(s))}return this}};function yf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Tf(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let p=a,f=l;for(let d=e;d<s;d+=e){let u=i[d],h=i[d+1];u<a&&(a=u),h<l&&(l=h),u>p&&(p=u),h>f&&(f=h)}c=Math.max(p-a,f-l),c=c!==0?32767/c:0}return vr(r,o,e,a,l,c,0),o}function wu(i,t,e,n,s){let r;if(s===Uf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rh(o/n|0,i[o],i[o+1],r);return r&&As(r,r.next)&&(Sr(r),r=r.next),r}function Hi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(As(e,e.next)||Be(e.prev,e,e.next)===0)){if(Sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Cf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mf(i,n,s,r):vf(i)){t.push(l.i,i.i,c.i),Sr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Sf(Hi(i),t),vr(i,t,e,n,s,r,2)):o===2&&bf(i,t,e,n,s,r):vr(Hi(i),t,e,n,s,r,1);break}}}function vf(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,p=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),h=n.next;for(;h!==t;){if(h.x>=p&&h.x<=d&&h.y>=f&&h.y<=u&&Js(s,a,r,l,o,c,h.x,h.y)&&Be(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Mf(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,p=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),h=Math.min(p,f,d),_=Math.max(a,l,c),g=Math.max(p,f,d),m=Ol(u,h,t,e,n),x=Ol(_,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=x;){if(M.x>=u&&M.x<=_&&M.y>=h&&M.y<=g&&M!==s&&M!==o&&Js(a,p,l,f,c,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=_&&v.y>=h&&v.y<=g&&v!==s&&v!==o&&Js(a,p,l,f,c,d,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=u&&M.x<=_&&M.y>=h&&M.y<=g&&M!==s&&M!==o&&Js(a,p,l,f,c,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=u&&v.x<=_&&v.y>=h&&v.y<=g&&v!==s&&v!==o&&Js(a,p,l,f,c,d,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Sf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!As(n,s)&&Au(n,e,e.next,s)&&Mr(n,s)&&Mr(s,n)&&(t.push(n.i,e.i,s.i),Sr(e),Sr(e.next),e=i=s),e=e.next}while(e!==i);return Hi(e)}function bf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lf(o,a)){let l=Ru(o,a);o=Hi(o,o.next),l=Hi(l,l.next),vr(o,t,e,n,s,r,0),vr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Tf(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=wu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(If(c))}s.sort(wf);for(let r=0;r<s.length;r++)e=Ef(s[r],e);return e}function wf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ef(i,t){let e=Af(i,t);if(!e)return t;let n=Ru(e,i);return Hi(n,n.next),Hi(e,e.next)}function Af(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(As(i,e))return e;do{if(As(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,p=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Eu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Mr(e,i)&&(f<p||f===p&&(e.x>o.x||e.x===o.x&&Rf(o,e)))&&(o=e,p=f)}e=e.next}while(e!==a);return o}function Rf(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function Cf(i,t,e,n){let s=i;do s.z===0&&(s.z=Ol(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pf(s)}function Pf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ol(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function If(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Eu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Js(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Eu(i,t,e,n,s,r,o,a)}function Lf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Df(i,t)&&(Mr(i,t)&&Mr(t,i)&&Nf(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||As(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function As(i,t){return i.x===t.x&&i.y===t.y}function Au(i,t,e,n){let s=xo(Be(i,t,e)),r=xo(Be(i,t,n)),o=xo(Be(e,n,i)),a=xo(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&_o(i,e,t)||r===0&&_o(i,n,t)||o===0&&_o(e,i,n)||a===0&&_o(e,t,n))}function _o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xo(i){return i>0?1:i<0?-1:0}function Df(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Au(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mr(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function Nf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ru(i,t){let e=Bl(i.i,i.x,i.y),n=Bl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rh(i,t,e,n){let s=Bl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zl=class{static triangulate(t,e,n=2){return yf(t,e,n)}},qn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ch(t),Ph(n,t);let o=t.length;e.forEach(Ch);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ph(n,e[l]);let a=zl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ch(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ci=class i extends Se{constructor(t=new kt([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,h=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Ff,M,v=!1,b,S,y,T;if(m){M=m.getSpacedPoints(p),v=!0,d=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(p,Q),S=new V,y=new V,T=new V}d||(g=0,u=0,h=0,_=0);let I=a.extractPoints(c),P=I.shape,D=I.holes;if(!qn.isClockWise(P)){P=P.reverse();for(let Q=0,ht=D.length;Q<ht;Q++){let _t=D[Q];qn.isClockWise(_t)&&(D[Q]=_t.reverse())}}function B(Q){let _t=10000000000000001e-36,wt=Q[0];for(let Mt=1;Mt<=Q.length;Mt++){let Yt=Mt%Q.length,Bt=Q[Yt],re=Bt.x-wt.x,ae=Bt.y-wt.y,_e=re*re+ae*ae,X=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(wt.x),Math.abs(wt.y)),Fe=_t*X*X;if(_e<=Fe){Q.splice(Yt,1),Mt--;continue}wt=Bt}}B(P),D.forEach(B);let E=D.length,R=P;for(let Q=0;Q<E;Q++){let ht=D[Q];P=P.concat(ht)}function A(Q,ht,_t){return ht||ee("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ht,_t)}let F=P.length;function z(Q,ht,_t){let wt,Mt,Yt,Bt=Q.x-ht.x,re=Q.y-ht.y,ae=_t.x-Q.x,_e=_t.y-Q.y,X=Bt*Bt+re*re,Fe=Bt*_e-re*ae;if(Math.abs(Fe)>Number.EPSILON){let oe=Math.sqrt(X),fe=Math.sqrt(ae*ae+_e*_e),It=ht.x-re/oe,Ge=ht.y+Bt/oe,$t=_t.x-_e/fe,ne=_t.y+ae/fe,O=(($t-It)*_e-(ne-Ge)*ae)/(Bt*_e-re*ae);wt=It+Bt*O-Q.x,Mt=Ge+re*O-Q.y;let C=wt*wt+Mt*Mt;if(C<=2)return new dt(wt,Mt);Yt=Math.sqrt(C/2)}else{let oe=!1;Bt>Number.EPSILON?ae>Number.EPSILON&&(oe=!0):Bt<-Number.EPSILON?ae<-Number.EPSILON&&(oe=!0):Math.sign(re)===Math.sign(_e)&&(oe=!0),oe?(wt=-re,Mt=Bt,Yt=Math.sqrt(X)):(wt=Bt,Mt=re,Yt=Math.sqrt(X/2))}return new dt(wt/Yt,Mt/Yt)}let H=[];for(let Q=0,ht=R.length,_t=ht-1,wt=Q+1;Q<ht;Q++,_t++,wt++)_t===ht&&(_t=0),wt===ht&&(wt=0),H[Q]=z(R[Q],R[_t],R[wt]);let k=[],q,ct=H.concat();for(let Q=0,ht=E;Q<ht;Q++){let _t=D[Q];q=[];for(let wt=0,Mt=_t.length,Yt=Mt-1,Bt=wt+1;wt<Mt;wt++,Yt++,Bt++)Yt===Mt&&(Yt=0),Bt===Mt&&(Bt=0),q[wt]=z(_t[wt],_t[Yt],_t[Bt]);k.push(q),ct=ct.concat(q)}let gt;if(g===0)gt=qn.triangulateShape(R,D);else{let Q=[],ht=[];for(let _t=0;_t<g;_t++){let wt=_t/g,Mt=u*Math.cos(wt*Math.PI/2),Yt=h*Math.sin(wt*Math.PI/2)+_;for(let Bt=0,re=R.length;Bt<re;Bt++){let ae=A(R[Bt],H[Bt],Yt);tt(ae.x,ae.y,-Mt),wt===0&&Q.push(ae)}for(let Bt=0,re=E;Bt<re;Bt++){let ae=D[Bt];q=k[Bt];let _e=[];for(let X=0,Fe=ae.length;X<Fe;X++){let oe=A(ae[X],q[X],Yt);tt(oe.x,oe.y,-Mt),wt===0&&_e.push(oe)}wt===0&&ht.push(_e)}}gt=qn.triangulateShape(Q,ht)}let Y=gt.length,st=h+_;for(let Q=0;Q<F;Q++){let ht=d?A(P[Q],ct[Q],st):P[Q];v?(y.copy(b.normals[0]).multiplyScalar(ht.x),S.copy(b.binormals[0]).multiplyScalar(ht.y),T.copy(M[0]).add(y).add(S),tt(T.x,T.y,T.z)):tt(ht.x,ht.y,0)}for(let Q=1;Q<=p;Q++)for(let ht=0;ht<F;ht++){let _t=d?A(P[ht],ct[ht],st):P[ht];v?(y.copy(b.normals[Q]).multiplyScalar(_t.x),S.copy(b.binormals[Q]).multiplyScalar(_t.y),T.copy(M[Q]).add(y).add(S),tt(T.x,T.y,T.z)):tt(_t.x,_t.y,f/p*Q)}for(let Q=g-1;Q>=0;Q--){let ht=Q/g,_t=u*Math.cos(ht*Math.PI/2),wt=h*Math.sin(ht*Math.PI/2)+_;for(let Mt=0,Yt=R.length;Mt<Yt;Mt++){let Bt=A(R[Mt],H[Mt],wt);tt(Bt.x,Bt.y,f+_t)}for(let Mt=0,Yt=D.length;Mt<Yt;Mt++){let Bt=D[Mt];q=k[Mt];for(let re=0,ae=Bt.length;re<ae;re++){let _e=A(Bt[re],q[re],wt);v?tt(_e.x,_e.y+M[p-1].y,M[p-1].x+_t):tt(_e.x,_e.y,f+_t)}}}Tt(),Vt();function Tt(){let Q=s.length/3;if(d){let ht=0,_t=F*ht;for(let wt=0;wt<Y;wt++){let Mt=gt[wt];ut(Mt[2]+_t,Mt[1]+_t,Mt[0]+_t)}ht=p+g*2,_t=F*ht;for(let wt=0;wt<Y;wt++){let Mt=gt[wt];ut(Mt[0]+_t,Mt[1]+_t,Mt[2]+_t)}}else{for(let ht=0;ht<Y;ht++){let _t=gt[ht];ut(_t[2],_t[1],_t[0])}for(let ht=0;ht<Y;ht++){let _t=gt[ht];ut(_t[0]+F*p,_t[1]+F*p,_t[2]+F*p)}}n.addGroup(Q,s.length/3-Q,0)}function Vt(){let Q=s.length/3,ht=0;vt(R,ht),ht+=R.length;for(let _t=0,wt=D.length;_t<wt;_t++){let Mt=D[_t];vt(Mt,ht),ht+=Mt.length}n.addGroup(Q,s.length/3-Q,1)}function vt(Q,ht){let _t=Q.length;for(;--_t>=0;){let wt=_t,Mt=_t-1;Mt<0&&(Mt=Q.length-1);for(let Yt=0,Bt=p+g*2;Yt<Bt;Yt++){let re=F*Yt,ae=F*(Yt+1),_e=ht+wt+re,X=ht+Mt+re,Fe=ht+Mt+ae,oe=ht+wt+ae;ft(_e,X,Fe,oe)}}}function tt(Q,ht,_t){l.push(Q),l.push(ht),l.push(_t)}function ut(Q,ht,_t){pt(Q),pt(ht),pt(_t);let wt=s.length/3,Mt=x.generateTopUV(n,s,wt-3,wt-2,wt-1);St(Mt[0]),St(Mt[1]),St(Mt[2])}function ft(Q,ht,_t,wt){pt(Q),pt(ht),pt(wt),pt(ht),pt(_t),pt(wt);let Mt=s.length/3,Yt=x.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);St(Yt[0]),St(Yt[1]),St(Yt[3]),St(Yt[1]),St(Yt[2]),St(Yt[3])}function pt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function St(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Of(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Go[s.type]().fromJSON(s)),new i(n,t.options)}},Ff={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],p=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,p)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],p=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],h=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-p)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-f),new dt(d,1-h),new dt(_,1-m)]:[new dt(a,1-l),new dt(p,1-f),new dt(u,1-h),new dt(g,1-m)]}};function Of(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Rs=class i extends Se{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],p=1/e,f=new V,d=new dt,u=new V,h=new V,_=new V,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-g,u.z=m*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-g,u.z=m*0,h.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(h)}for(let x=0;x<=e;x++){let M=n+x*p*s,v=Math.sin(M),b=Math.cos(M);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*v,f.y=t[S].y,f.z=t[S].x*b,o.push(f.x,f.y,f.z),d.x=x/e,d.y=S/(t.length-1),a.push(d.x,d.y);let y=l[3*S+0]*v,T=l[3*S+1],I=l[3*S+0]*b;c.push(y,T,I)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){let v=M+x*t.length,b=v,S=v+t.length,y=v+t.length+1,T=v+1;r.push(b,S,T),r.push(y,T,S)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var hi=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,p=l+1,f=t/a,d=e/l,u=[],h=[],_=[],g=[];for(let m=0;m<p;m++){let x=m*d-o;for(let M=0;M<c;M++){let v=M*f-r;h.push(v,-x,0),_.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let M=x+c*m,v=x+c*(m+1),b=x+1+c*(m+1),S=x+1+c*m;u.push(M,v,S),u.push(v,b,S)}this.setIndex(u),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ze=class i extends Se{constructor(t=new kt([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let p=0;p<t.length;p++)c(t[p]),this.addGroup(a,l,p),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function c(p){let f=s.length/3,d=p.extractPoints(e),u=d.shape,h=d.holes;qn.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,m=h.length;g<m;g++){let x=h[g];qn.isClockWise(x)===!0&&(h[g]=x.reverse())}let _=qn.triangulateShape(u,h);for(let g=0,m=h.length;g<m;g++){let x=h[g];u=u.concat(x)}for(let g=0,m=u.length;g<m;g++){let x=u[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,m=_.length;g<m;g++){let x=_[g],M=x[0]+f,v=x[1]+f,b=x[2]+f;n.push(M,v,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Bf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Bf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ve=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,p=[],f=new V,d=new V,u=[],h=[],_=[],g=[];for(let m=0;m<=n;m++){let x=[],M=m/n,v=o+M*a,b=t*Math.cos(v),S=Math.sqrt(t*t-b*b),y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let I=T/e,P=s+I*r;f.x=-S*Math.cos(P),f.y=b,f.z=S*Math.sin(P),h.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(I+y,1-M),x.push(c++)}p.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let M=p[m][x+1],v=p[m][x],b=p[m+1][x],S=p[m+1][x+1];(m!==0||o>0)&&u.push(M,v,S),(m!==n-1||l<Math.PI)&&u.push(v,b,S)}this.setIndex(u),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xe=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],p=[],f=[],d=new V,u=new V,h=new V;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let m=0;m<=s;m++){let x=m/s*r;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),h.subVectors(u,d).normalize(),p.push(h.x,h.y,h.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,M=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(m,x,v),l.push(x,M,v)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Cs=class i extends Se{constructor(t=new xr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new dt,p=new V,f=[],d=[],u=[],h=[];_(),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(u,2));function _(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),x(),m()}function g(M){p=t.getPointAt(M/e,p);let v=o.normals[M],b=o.binormals[M];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,T=Math.sin(y),I=-Math.cos(y);l.x=I*v.x+T*b.x,l.y=I*v.y+T*b.y,l.z=I*v.z+T*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=p.x+n*l.x,a.y=p.y+n*l.y,a.z=p.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let b=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),y=(s+1)*M+v,T=(s+1)*(M-1)+v;h.push(b,S,T),h.push(S,y,T)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ih(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ih(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Ih(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Cu={clone:Ki,merge:pn},kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ho=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ue=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Wo=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ul:r=t,a=2*e-n;break;case Fl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:o=t,l=2*n-e;break;case Fl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,p=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,h=(n-e)/(s-e),_=h*h,g=_*h,m=-d*g+2*d*_-d*h,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*h+1,M=(-1-u)*g+(1.5+u)*_+.5*h,v=u*g-u*_;for(let b=0;b!==a;++b)r[b]=m*o[p+b]+x*o[c+b]+M*o[l+b]+v*o[f+b];return r}},Yo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=(n-e)/(s-e),f=1-p;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*p;return r}},Zo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jo=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=this.inTangents,f=this.outTangents;if(!p||!f){let h=(n-e)/(s-e),_=1-h;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*h;return r}let d=a*2,u=t-1;for(let h=0;h!==a;++h){let _=o[c+h],g=o[l+h],m=u*d+h*2,x=f[m],M=f[m+1],v=t*d+h*2,b=p[v],S=p[v+1],y=Hf(n,e,x,b,s);r[h]=Pu(y,_,M,S,g)}return r}};function Pu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Pu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Vf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hs(e,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hs(t.times,Array),values:hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yo(t.settings)&&(n.settings={inTangents:hs(t.settings.inTangents,Array),outTangents:hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case Dl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yo(this.settings)&&(Lh(this.settings.inTangents,t),Lh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yo(this.settings)&&(Dh(this.settings.inTangents,t),Dh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&P0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],p=t[a+1];if(c!==p&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let h=0;h!==n;++h){let _=e[f+h];if(_!==e[d+h]||_!==e[u+h]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Do;var Ri=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=er;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="color";var $o=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="number";var jo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let p=c+a;c!==p;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},br=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=er;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="vector";var To={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Nh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Nh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ta=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,f){return c.push(p,f),this},this.removeHandler=function(p){let f=c.indexOf(p);return f!==-1&&c.splice(f,2),this},this.getHandler=function(p){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],h=c[f+1];if(u.global&&(u.lastIndex=0),u.test(p))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Iu=new ta,Ps=class{constructor(t){this.manager=t!==void 0?t:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=new WeakMap,ea=class extends Ps{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=To.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=us.get(o);f===void 0&&(f=[],us.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=_s("img");function l(){p(),e&&e(this);let f=us.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}us.delete(this),r.manager.itemEnd(t)}function c(f){p(),s&&s(f),To.remove(`image:${t}`);let d=us.get(this)||[];for(let u=0;u<d.length;u++){let h=d[u];h.onError&&h.onError(f)}us.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function p(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),To.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Tr=class extends Ps{constructor(t){super(t)}load(t,e,n,s){let r=new fn,o=new ea(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},wr=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Er=class extends wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ll=new Re,Uh=new V,Fh=new V,na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uh),Fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===gs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vo=new V,Mo=new wn,Wn=new V,Ar=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vo,Mo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(vo,Mo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new V,Oh=new dt,Bh=new dt,gn=class extends Ar{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Oh,Bh),e.subVectors(Bh,Oh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rr=class extends Ar{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,l=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kl=class extends na{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var fs=-90,ds=1,Is=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(fs,ds,t,e);s.layers=this.layers,this.add(s);let r=new gn(fs,ds,t,e);r.layers=this.layers,this.add(r);let o=new gn(fs,ds,t,e);o.layers=this.layers,this.add(o);let a=new gn(fs,ds,t,e);a.layers=this.layers,this.add(a);let l=new gn(fs,ds,t,e);l.layers=this.layers,this.add(l);let c=new gn(fs,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,p]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),h=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(f,d,u),t.xr.enabled=h,n.texture.needsPMREMUpdate=!0}},ia=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yc="\\[\\]\\.:\\/",Wf=new RegExp("["+yc+"]","g"),vc="[^"+yc+"]",Xf="[^"+yc.replace("\\.","")+"]",qf=/((?:WC+[\/:])*)/.source.replace("WC",vc),Yf=/(WCOD+)?/.source.replace("WCOD",Xf),Zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),Kf=new RegExp("^"+qf+Yf+Zf+Jf+"$"),$f=["material","materials","bones","map"],Gl=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wf,"")}static parseTrackName(t){let e=Kf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Gl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qg=new Float32Array(1);var Ls=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Pr=class extends kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Mc(i,t,e,n){let s=jf(n);switch(e){case ac:return i*t;case ha:return i*t/s.components*s.byteLength;case ua:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case fa:return i*t*2/s.components*s.byteLength;case lc:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case da:return i*t*4/s.components*s.byteLength;case Dr:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:case _a:return Math.max(i,16)*Math.max(t,8)/4;case pa:case ga:return Math.max(i,8)*Math.max(t,8)/2;case xa:case ya:case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case Or:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ba:case za:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ga:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Br:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jf(i){switch(i){case yn:case ic:return{byteLength:1,components:1};case Fs:case sc:case Vn:return{byteLength:2,components:1};case la:case ca:return{byteLength:2,components:4};case Gn:case aa:case Un:return{byteLength:4,components:1};case rc:case oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rd(i){let t=new WeakMap;function e(a,l){let c=a.array,p=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,p),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let p=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,p);else{f.sort((u,h)=>u.start-h.start);let d=0;for(let u=1;u<f.length;u++){let h=f[d],_=f[u];_.start<=h.start+h.count+1?h.count=Math.max(h.count,_.start+_.count-h.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,h=f.length;u<h;u++){let _=f[u];i.bufferSubData(c,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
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
#endif`,ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pd=`#ifdef USE_BATCHING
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
#endif`,md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cd=`#define PI 3.141592653589793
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
} // validated`,Pd=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$d=`#ifdef USE_ENVMAP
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
#endif`,jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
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
#endif`,i1=`uniform sampler2D dfgLUT;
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
}`,s1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m1=`#if defined( USE_POINTS_UV )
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
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y1=`#if defined( USE_MORPHCOLORS )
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
#endif`,v1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`#ifdef USE_MORPHTARGETS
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
#endif`,S1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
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
#endif`,C1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W1=`float getShadowMask() {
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
}`,X1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,op=`uniform sampler2D t2D;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform float backgroundBlurriness;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`#include <common>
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
}`,fp=`#if DEPTH_PACKING == 3200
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
}`,dp=`#define DISTANCE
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
}`,pp=`#define DISTANCE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`uniform float scale;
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
}`,xp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,Sp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,Tp=`#define MATCAP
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
}`,wp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,Ap=`#define PHONG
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
}`,Rp=`#define PHONG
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
}`,Cp=`#define STANDARD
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
}`,Pp=`#define STANDARD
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
}`,Ip=`#define TOON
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
}`,Lp=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Fp=`uniform vec3 color;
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
}`,Op=`uniform float rotation;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:od,alphahash_pars_fragment:ad,alphamap_fragment:ld,alphamap_pars_fragment:cd,alphatest_fragment:hd,alphatest_pars_fragment:ud,aomap_fragment:fd,aomap_pars_fragment:dd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:_d,bsdfs:xd,iridescence_fragment:yd,bumpmap_pars_fragment:vd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Td,color_fragment:wd,color_pars_fragment:Ed,color_pars_vertex:Ad,color_vertex:Rd,common:Cd,defaultnormal_vertex:Pd,displacementmap_pars_vertex:Id,displacementmap_vertex:Ld,emissivemap_fragment:Dd,emissivemap_pars_fragment:Nd,colorspace_fragment:Ud,colorspace_pars_fragment:Fd,envmap_fragment:Od,envmap_common_pars_fragment:Bd,envmap_pars_fragment:zd,envmap_pars_vertex:kd,envmap_physical_pars_fragment:$d,envmap_vertex:Gd,fog_vertex:Vd,fog_pars_vertex:Hd,fog_fragment:Wd,fog_pars_fragment:Xd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Yd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:Kd,lights_toon_fragment:jd,lights_toon_pars_fragment:Qd,lights_phong_fragment:t1,lights_phong_pars_fragment:e1,lights_physical_fragment:n1,lights_physical_pars_fragment:i1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:o1,lightprobes_pars_fragment:a1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:c1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:u1,map_fragment:f1,map_pars_fragment:d1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:_1,morphinstance_vertex:x1,morphcolor_vertex:y1,morphnormal_vertex:v1,morphtarget_pars_vertex:M1,morphtarget_vertex:S1,normal_fragment_begin:b1,normal_fragment_maps:T1,normal_pars_fragment:w1,normal_pars_vertex:E1,normal_vertex:A1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:L1,opaque_fragment:D1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:F1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:V1,shadowmap_vertex:H1,shadowmask_pars_fragment:W1,skinbase_vertex:X1,skinning_pars_vertex:q1,skinning_vertex:Y1,skinnormal_vertex:Z1,specularmap_fragment:J1,specularmap_pars_fragment:K1,tonemapping_fragment:$1,tonemapping_pars_fragment:j1,transmission_fragment:Q1,transmission_pars_fragment:tp,uv_pars_fragment:ep,uv_pars_vertex:np,uv_vertex:ip,worldpos_vertex:sp,background_vert:rp,background_frag:op,backgroundCube_vert:ap,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:up,depth_frag:fp,distance_vert:dp,distance_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:_p,linedashed_frag:xp,meshbasic_vert:yp,meshbasic_frag:vp,meshlambert_vert:Mp,meshlambert_frag:Sp,meshmatcap_vert:bp,meshmatcap_frag:Tp,meshnormal_vert:wp,meshnormal_frag:Ep,meshphong_vert:Ap,meshphong_frag:Rp,meshphysical_vert:Cp,meshphysical_frag:Pp,meshtoon_vert:Ip,meshtoon_frag:Lp,points_vert:Dp,points_frag:Np,shadow_vert:Up,shadow_frag:Fp,sprite_vert:Op,sprite_frag:Bp},Ut={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Kn={basic:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:pn([Ut.points,Ut.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:pn([Ut.common,Ut.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:pn([Ut.sprite,Ut.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:pn([Ut.lights,Ut.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Kn.physical={uniforms:pn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Xa={r:0,b:0,g:0},zp=new Re,t0=new ie;t0.set(-1,0,0,0,1,0,0,0,1);function kp(i,t,e,n,s,r){let o=new te(0),a=s===!0?0:1,l,c,p=null,f=0,d=null;function u(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let v=x.backgroundBlurriness>0;M=t.get(M,v)}return M}function h(x){let M=!1,v=u(x);v===null?g(o,a):v&&v.isColor&&(g(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,M){let v=u(M);v&&v.isCubeTexture?(c===void 0&&(c=new sn(new jt(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Ki(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(t0),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==we,(p!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,p=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new sn(new hi(2,2),new Nn({name:"BackgroundMaterial",uniforms:Ki(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(p!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,M){x.getRGB(Xa,xc(i)),e.buffers.color.setClear(Xa.r,Xa.g,Xa.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:h,addToRenderList:_,dispose:m}}function Gp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,U,B,E,R){let A=!1,F=f(D,E,B,U);r!==F&&(r=F,c(r.object)),A=u(D,E,B,R),A&&h(D,E,B,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(A||o)&&(o=!1,v(D,U,B,E),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function p(D){return i.deleteVertexArray(D)}function f(D,U,B,E){let R=E.wireframe===!0,A=n[U.id];A===void 0&&(A={},n[U.id]=A);let F=D.isInstancedMesh===!0?D.id:0,z=A[F];z===void 0&&(z={},A[F]=z);let H=z[B.id];H===void 0&&(H={},z[B.id]=H);let k=H[R];return k===void 0&&(k=d(l()),H[R]=k),k}function d(D){let U=[],B=[],E=[];for(let R=0;R<e;R++)U[R]=0,B[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:E,object:D,attributes:{},index:null}}function u(D,U,B,E){let R=r.attributes,A=U.attributes,F=0,z=B.getAttributes();for(let H in z)if(z[H].location>=0){let q=R[H],ct=A[H];if(ct===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(ct=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(ct=D.instanceColor)),q===void 0||q.attribute!==ct||ct&&q.data!==ct.data)return!0;F++}return r.attributesNum!==F||r.index!==E}function h(D,U,B,E){let R={},A=U.attributes,F=0,z=B.getAttributes();for(let H in z)if(z[H].location>=0){let q=A[H];q===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));let ct={};ct.attribute=q,q&&q.data&&(ct.data=q.data),R[H]=ct,F++}r.attributes=R,r.attributesNum=F,r.index=E}function _(){let D=r.newAttributes;for(let U=0,B=D.length;U<B;U++)D[U]=0}function g(D){m(D,0)}function m(D,U){let B=r.newAttributes,E=r.enabledAttributes,R=r.attributeDivisors;B[D]=1,E[D]===0&&(i.enableVertexAttribArray(D),E[D]=1),R[D]!==U&&(i.vertexAttribDivisor(D,U),R[D]=U)}function x(){let D=r.newAttributes,U=r.enabledAttributes;for(let B=0,E=U.length;B<E;B++)U[B]!==D[B]&&(i.disableVertexAttribArray(B),U[B]=0)}function M(D,U,B,E,R,A,F){F===!0?i.vertexAttribIPointer(D,U,B,R,A):i.vertexAttribPointer(D,U,B,E,R,A)}function v(D,U,B,E){_();let R=E.attributes,A=B.getAttributes(),F=U.defaultAttributeValues;for(let z in A){let H=A[z];if(H.location>=0){let k=R[z];if(k===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){let q=k.normalized,ct=k.itemSize,gt=t.get(k);if(gt===void 0)continue;let Y=gt.buffer,st=gt.type,Tt=gt.bytesPerElement,Vt=st===i.INT||st===i.UNSIGNED_INT||k.gpuType===aa;if(k.isInterleavedBufferAttribute){let vt=k.data,tt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,ut=k.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let ft=0;ft<H.locationSize;ft++)m(H.location+ft,vt.meshPerAttribute);D.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ft=0;ft<H.locationSize;ft++)g(H.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ft=0;ft<H.locationSize;ft++)M(H.location+ft,ct/H.locationSize,st,q,tt*Tt,(ut+ct/H.locationSize*ft)*Tt,Vt)}else{if(k.isInstancedBufferAttribute){for(let vt=0;vt<H.locationSize;vt++)m(H.location+vt,k.meshPerAttribute);D.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let vt=0;vt<H.locationSize;vt++)g(H.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let vt=0;vt<H.locationSize;vt++)M(H.location+vt,ct/H.locationSize,st,q,ct*Tt,ct/H.locationSize*vt*Tt,Vt)}}else if(F!==void 0){let q=F[z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(H.location,q);break;case 3:i.vertexAttrib3fv(H.location,q);break;case 4:i.vertexAttrib4fv(H.location,q);break;default:i.vertexAttrib1fv(H.location,q)}}}}x()}function b(){I();for(let D in n){let U=n[D];for(let B in U){let E=U[B];for(let R in E){let A=E[R];for(let F in A)p(A[F].object),delete A[F];delete E[R]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let B in U){let E=U[B];for(let R in E){let A=E[R];for(let F in A)p(A[F].object),delete A[F];delete E[R]}}delete n[D.id]}function y(D){for(let U in n){let B=n[U];for(let E in B){let R=B[E];if(R[D.id]===void 0)continue;let A=R[D.id];for(let F in A)p(A[F].object),delete A[F];delete R[D.id]}}}function T(D){for(let U in n){let B=n[U],E=D.isInstancedMesh===!0?D.id:0,R=B[E];if(R!==void 0){for(let A in R){let F=R[A];for(let z in F)p(F[z].object),delete F[z];delete R[A]}delete B[E],Object.keys(B).length===0&&delete n[U]}}}function I(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Vp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,p){p!==0&&(i.drawArraysInstanced(n,l,c,p),e.update(c,n,p))}function a(l,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,p);let d=0;for(let u=0;u<p;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Hn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let T=y===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==yn&&y!==Un&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=l(c);p!==c&&(Qt("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:h,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:S}}function Wp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=p(f,d,0)},this.setState=function(f,d,u){let h=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||h===null||h.length===0||r&&!g)r?p(null):c();else{let x=r?0:n,M=x*4,v=m.clippingState||null;l.value=v,v=p(h,d,M,u);for(let b=0;b!==M;++b)v[b]=e[b];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(f,d,u,h){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,h!==!0||g===null){let m=u+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=u;M!==_;++M,v+=4)o.copy(f[M]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Gr=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Xi});r.uniforms.tEquirect.value=e;let o=new sn(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=_n),new Is(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Lu=256,Xp=3,qp=20,e0=256,n0=16,Yp=3,Zp=new V,Jp=new te,Bs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Is(1,10,null),this._boxMesh=new sn(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zp}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,h=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Jp));let g=new Is(n,s,p);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=h,t.background=_,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lu,mc(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===Us?this._setSize(t.image.length===0?Lu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Du(t,!1,!1),n=Math.log2(t)-Xp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Du(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Yi||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kp(),this._integrationMaterial=$p());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/n0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Yp)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(e0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Du(i,t,e){return new Gr(i,{minFilter:ui,generateMipmaps:t,type:Vn,colorSpace:nr,depthBuffer:e})}function Vr(i,t,e){return new Nn({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:rn,blending:Xi,depthTest:!1,depthWrite:!1})}function Kp(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e0}u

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
	`)}function $p(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n0}},`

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
	`)}function jp(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qp}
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
	`)}function Nu(){return Vr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(){return Vr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===sa||u===ra)if(t.has(d)){let h=t.get(d).texture;return a(h,d.mapping)}else{let h=d.image;if(h&&h.height>0){let _=new Gr(h.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,h=u===sa||u===ra,_=u===Yi||u===Us;if(h||_){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Bs(i)),g=h?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return h&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Bs(i)),g=h?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",p),g.texture):null}}}return d}function a(d,u){return u===sa?d.mapping=Yi:u===ra&&(d.mapping=Us),d}function l(d){let u=0,h=6;for(let _=0;_<h;_++)d[_]!==void 0&&u++;return u===h}function c(d){let u=d.target;u.removeEventListener("dispose",c);let h=t.get(u);h!==void 0&&(t.delete(u),h.dispose())}function p(d){let u=d.target;u.removeEventListener("dispose",p);let h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function tm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ks("WebGLRenderer: "+n+" extension not supported."),s}}}function em(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(h=>delete s[h]);function a(h){l(h.target)}function l(h){h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id],o.unregister(h);let _=r.get(h);_&&(t.remove(_),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function c(h,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function p(h){let _=h.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function f(h){let _=h.index,g=h.attributes.position,m=0;if(g===void 0)return;let x=_!==null?_.array.length:g.array.length/3-1,M=g.count>=65535?lr:ar,v=new M(Math.ceil(x/3)*6,1),b=v.array;if(_!==null){let y=_.array;m=_.version;for(let T=0,I=0;T<x;T+=3){let P=y[T+0],D=y[T+1],U=y[T+2];b[I++]=P,b[I++]=D,b[I++]=D,b[I++]=U,b[I++]=U,b[I++]=P}}else{m=g.version;for(let y=0,T=0;y<x;y+=3){let I=y+0,P=y+1,D=y+2;b[T++]=I,b[T++]=P,b[T++]=P,b[T++]=D,b[T++]=D,b[T++]=I}}v.version=m;let S=r.get(h);S&&t.remove(S),r.set(h,v)}function d(h){let _=r.get(h);if(_){let g=h.index;g!==null&&_.version<g.version&&f(h)}else f(h);return r.get(h)}function u(){for(let h in s){let _=s[h].deref();_!==void 0&&l(_)}}return{get:c,update:p,getWireframeAttribute:d,dispose:u}}function nm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*o,u),e.update(d,n,u))}function p(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let _=0;for(let g=0;g<u;g++)_+=d[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=p}function im(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sm(i,t,e){let n=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=p!==void 0?p.length:0,d=n.get(a);if(d===void 0||d.count!==f){let I=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,h=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;u===!0&&(M=1),h===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*b*4*f),y=new sr(S,v,b,f);y.type=Un,y.needsUpdate=!0;let T=M*4;for(let P=0;P<f;P++){let D=g[P],U=m[P],B=x[P],E=v*b*4*P;for(let R=0;R<D.count;R++){let A=R*T;u===!0&&(s.fromBufferAttribute(D,R),S[E+A+0]=s.x,S[E+A+1]=s.y,S[E+A+2]=s.z,S[E+A+3]=0),h===!0&&(s.fromBufferAttribute(U,R),S[E+A+4]=s.x,S[E+A+5]=s.y,S[E+A+6]=s.z,S[E+A+7]=0),_===!0&&(s.fromBufferAttribute(B,R),S[E+A+8]=s.x,S[E+A+9]=s.y,S[E+A+10]=s.z,S[E+A+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new dt(v,b)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let h=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",h),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function rm(i,t,e,n,s){let r=new WeakMap;function o(c){let p=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==p&&(t.update(d),r.set(d,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==p&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==p&&(u.update(),r.set(u,p))}return d}function a(){r=new WeakMap}function l(c){let p=c.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:a}}var om={[Kl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[Ir]:"ACES_FILMIC_TONE_MAPPING",[tc]:"AGX_TONE_MAPPING",[ec]:"NEUTRAL_TONE_MAPPING",[Ql]:"CUSTOM_TONE_MAPPING"};function am(i,t,e,n,s,r){let o=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,p=new Se;p.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let f=new Ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new sn(p,f),u=new Rr(-1,1,1,-1,0,1),h=null,_=null,g=!1,m,x=null,M=[],v=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(b,S)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,y=o.height;M.length>0&&a===null&&(a=new En(S,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new En(S,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(I=>I.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new li(S,y),r===!0&&(c.format=fi,c.type=Zi)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let I=0;I<M.length;I++){let P=M[I];P.setSize&&P.setSize(S,y),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,S){if(g||b.toneMapping===Zn&&M.length===0)return!1;if(x=S,S!==null){let y=S.width,T=S.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return v===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Zn,!0},this.hasRenderPass=function(){return v},this.end=function(b,S){b.toneMapping=m,g=!0;let y=o,T=a;for(let I=0;I<M.length;I++){let P=M[I];P.enabled!==!1&&(P.render(b,T,y,S),P.needsSwap!==!1&&(y=T,T=T===a?l:a))}if(h!==b.outputColorSpace||_!==b.toneMapping){h=b.outputColorSpace,_=b.toneMapping,f.defines={},ve.getTransfer(h)===we&&(f.defines.SRGB_TRANSFER="");let I=om[_];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(x),b.render(d,u),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),p.dispose(),f.dispose()}}var i0=new fn,s0=new li(1,1),r0=new dr(1),o0=new sr,a0=new Fo,l0=new ur,Fu=[],Ou=[],Bu=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Za(i,t){let e=Ou[t];e===void 0&&(e=new Int32Array(t),Ou[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),Ye(e,n)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),Ye(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Bu.set(n),i.uniformMatrix4fv(this.addr,!1,Bu),Ye(e,n)}}function mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Ja(i){return i.version===0&&(i.compareFunction=uc,i.needsUpdate=!0),i}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ja(s0):r=i0,e.setTexture2D(t||r,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||a0,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ja(r0):r=l0,e.setTextureCube(t||r,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||o0,s)}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return ym;case 36294:return vm;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Em}}function Rm(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){let e=zs(t,this.size,2);i.uniform2fv(this.addr,e)}function Pm(i,t){let e=zs(t,this.size,3);i.uniform3fv(this.addr,e)}function Im(i,t){let e=zs(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){let e=zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){let e=zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nm(i,t){let e=zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Um(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Bm(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function km(i,t){i.uniform2uiv(this.addr,t)}function Gm(i,t){i.uniform3uiv(this.addr,t)}function Vm(i,t){i.uniform4uiv(this.addr,t)}function Hm(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ja(s0):o=i0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Wm(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||a0,r[o])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ja(r0):o=l0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qm(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||o0,r[o])}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return km;case 36295:return Gm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}},wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Gu(i,t){i.seq.push(t),i.map[t.id]=t}function Zm(i,t,e){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),o=Sc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gu(e,c===void 0?new Tc(a,i,t):new wc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ec(a),Gu(e,f)),e=f}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Zm(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jm=37297,Km=0;function $m(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hu=new ie;function jm(i){ve._getMatrix(Hu,ve.workingColorSpace,i);let t=`mat3( ${Hu.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case ir:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$m(i.getShaderSource(t),a)}else return r}function Qm(i,t){let e=jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t2={[Kl]:"Linear",[$l]:"Reinhard",[jl]:"Cineon",[Ir]:"ACESFilmic",[tc]:"AgX",[ec]:"Neutral",[Ql]:"Custom"};function e2(i,t){let e=t2[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qa=new V;function n2(){ve.getLuminanceCoefficients(qa);let i=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function s2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function kr(i){return i!==""}function Xu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(o2,a2)}function a2(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ac(e)}var l2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(i){return i.replace(l2,c2)}function c2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var h2={[Wi]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function u2(i){return h2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f2={[Us]:"ENVMAP_MODE_REFRACTION"};function d2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p2={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[ou]:"ENVMAP_BLENDING_MIX",[au]:"ENVMAP_BLENDING_ADD"};function m2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p2[i.combine]||"ENVMAP_BLENDING_NONE"}function g2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=u2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=d2(e),f=m2(e),d=i2(e),u=s2(r),h=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(kr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(kr).join(`
`),g.length>0&&(g+=`
`)):(_=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),g=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?pe.tonemapping_pars_fragment:"",e.toneMapping!==Zn?e2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),n2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=Ac(o),o=Xu(o,e),o=qu(o,e),a=Ac(a),a=Xu(a,e),a=qu(a,e),o=Yu(o),a=Yu(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+_+o,M=m+g+a,v=Vu(s,s.VERTEX_SHADER,x),b=Vu(s,s.FRAGMENT_SHADER,M);s.attachShader(h,v),s.attachShader(h,b),e.index0AttributeName!==void 0?s.bindAttribLocation(h,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function S(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(h)||"",U=s.getShaderInfoLog(v)||"",B=s.getShaderInfoLog(b)||"",E=D.trim(),R=U.trim(),A=B.trim(),F=!0,z=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,h,v,b);else{let H=Wu(s,v,"vertex"),k=Wu(s,b,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+E+`
`+H+`
`+k)}else E!==""?Qt("WebGLProgram: Program Info Log:",E):(R===""||A==="")&&(z=!1);z&&(P.diagnostics={runnable:F,programLog:E,vertexShader:{log:R,prefix:_},fragmentShader:{log:A,prefix:g}})}s.deleteShader(v),s.deleteShader(b),y=new Os(s,h),T=r2(s,h)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(h,Jm)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=v,this.fragmentShader=b,this}var _2=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=_2++,this.code=t,this.usedTimes=0}};function x2(i){return i===Di||i===Or||i===Br}function y2(i,t,e,n,s,r){let o=new rr,a=new Rc,l=new Set,c=[],p=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function h(y,T,I,P,D,U){let B=P.fog,E=D.geometry,R=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,A=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,F=t.get(y.envMap||R,A),z=d[y.type],H=n.precision;y.precision!==null&&(H=n.getMaxPrecision(y.precision),H!==y.precision&&Qt("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let k=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,q=k!==void 0?k.length:0,ct=0;E.morphAttributes.position!==void 0&&(ct=1),E.morphAttributes.normal!==void 0&&(ct=2),E.morphAttributes.color!==void 0&&(ct=3);let gt,Y,st,Tt;if(z){let Nt=Kn[z];gt=Nt.vertexShader,Y=Nt.fragmentShader}else{gt=y.vertexShader,Y=y.fragmentShader;let Nt=a.getVertexShaderStage(y),Ee=a.getFragmentShaderStage(y);a.update(y,Nt,Ee),st=Nt.id,Tt=Ee.id}let Vt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),tt=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,ft=!!y.map,pt=!!y.matcap,St=!!F,Q=St&&F.isPMREMTexture===!0,ht=!!y.aoMap,_t=!!y.lightMap,wt=!!y.bumpMap&&y.wireframe===!1,Mt=!!y.normalMap,Yt=!!y.displacementMap,Bt=!!y.emissiveMap,re=!!y.metalnessMap,ae=!!y.roughnessMap,_e=y.anisotropy>0,X=y.clearcoat>0,Fe=y.diffuseRoughness>0,oe=y.dispersion>0,fe=y.retroreflectivity>0,It=y.iridescence>0,Ge=y.sheen>0,$t=y.transmission>0,ne=_e&&!!y.anisotropyMap,O=X&&!!y.clearcoatMap,C=X&&!!y.clearcoatNormalMap,K=X&&!!y.clearcoatRoughnessMap,xt=Fe&&!!y.diffuseRoughnessMap,lt=It&&!!y.iridescenceMap,Et=It&&!!y.iridescenceThicknessMap,Lt=Ge&&!!y.sheenColorMap,it=Ge&&!!y.sheenRoughnessMap,rt=!!y.specularMap,Rt=!!y.specularColorMap,G=!!y.specularIntensityMap,ot=$t&&!!y.transmissionMap,nt=$t&&!!y.thicknessMap,Ct=!!y.gradientMap,bt=!!y.alphaMap,At=y.alphaTest>0,Zt=!!y.alphaHash,de=!!y.extensions,yt=Zn;y.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Jt=Q?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,le={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:gt,fragmentShader:Y,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:Tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:tt,instancingColor:tt&&D.instanceColor!==null,instancingMorph:tt&&D.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ft,matcap:pt,envMap:St,envMapMode:St&&F.mapping,envMapPMREM:Q,envMapMaxLod:Q?Jt.length-1:null,envMapSize:Q?Jt[0].width:null,aoMap:ht,lightMap:_t,bumpMap:wt,normalMap:Mt,displacementMap:Yt,emissiveMap:Bt,normalMapObjectSpace:Mt&&y.normalMapType===hu,normalMapTangentSpace:Mt&&y.normalMapType===Wa,packedNormalMap:Mt&&y.normalMapType===Wa&&x2(y.normalMap.format),metalnessMap:re,roughnessMap:ae,anisotropy:_e,anisotropyMap:ne,clearcoat:X,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:K,diffuseRoughness:Fe,diffuseRoughnessMap:xt,dispersion:oe,retroreflection:fe,iridescence:It,iridescenceMap:lt,iridescenceThicknessMap:Et,sheen:Ge,sheenColorMap:Lt,sheenRoughnessMap:it,specularMap:rt,specularColorMap:Rt,specularIntensityMap:G,transmission:$t,transmissionMap:ot,thicknessMap:nt,gradientMap:Ct,opaque:y.transparent===!1&&y.blending===Ns&&y.alphaToCoverage===!1,alphaMap:bt,alphaTest:At,alphaHash:Zt,combine:y.combine,mapUv:ft&&u(y.map.channel),aoMapUv:ht&&u(y.aoMap.channel),lightMapUv:_t&&u(y.lightMap.channel),bumpMapUv:wt&&u(y.bumpMap.channel),normalMapUv:Mt&&u(y.normalMap.channel),displacementMapUv:Yt&&u(y.displacementMap.channel),emissiveMapUv:Bt&&u(y.emissiveMap.channel),metalnessMapUv:re&&u(y.metalnessMap.channel),roughnessMapUv:ae&&u(y.roughnessMap.channel),anisotropyMapUv:ne&&u(y.anisotropyMap.channel),clearcoatMapUv:O&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:it&&u(y.sheenRoughnessMap.channel),specularMapUv:rt&&u(y.specularMap.channel),specularColorMapUv:Rt&&u(y.specularColorMap.channel),specularIntensityMapUv:G&&u(y.specularIntensityMap.channel),transmissionMapUv:ot&&u(y.transmissionMap.channel),thicknessMapUv:nt&&u(y.thicknessMap.channel),alphaMapUv:bt&&u(y.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Mt||_e),vertexNormals:!!E.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!E.attributes.uv&&(ft||bt),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||E.attributes.normal===void 0&&Mt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ct,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:ft&&y.map.isVideoTexture===!0&&ve.getTransfer(y.map.colorSpace)===we,decodeVideoTextureEmissive:Bt&&y.emissiveMap.isVideoTexture===!0&&ve.getTransfer(y.emissiveMap.colorSpace)===we,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ae,flipSided:y.side===rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:de&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&y.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function _(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)T.push(I),T.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(T,y),m(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let T=d[y.type],I;if(T){let P=Kn[T];I=Cu.clone(P.uniforms)}else I=y.uniforms;return I}function M(y,T){let I=p.get(T);return I!==void 0?++I.usedTimes:(I=new g2(i,T,y,s),c.push(I),p.set(T,I)),I}function v(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),p.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function S(){a.dispose()}return{getParameters:h,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:S}}function v2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function M2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ku(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,h,_,g,m){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:u,material:h,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[t]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=h,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=m),t++,x}function l(d,u,h,_,g,m,x){x.reversedDepth===!0&&(g=-g);let M=a(d,u,h,_,g,m);h.transmission>0?n.push(M):h.transparent===!0?s.push(M):e.push(M)}function c(d,u,h,_,g,m){let x=a(d,u,h,_,g,m);h.transmission>0?n.unshift(x):h.transparent===!0?s.unshift(x):e.unshift(x)}function p(d,u){e.length>1&&e.sort(d||M2),n.length>1&&n.sort(u||Ju),s.length>1&&s.sort(u||Ju)}function f(){for(let d=t,u=i.length;d<u;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:p}}function S2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ku,i.set(n,[o])):s>=r.length?(o=new Ku,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function b2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new te};break;case"SpotLight":e={position:new V,direction:new V,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function T2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w2=0;function E2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A2(i){let t=new b2,e=T2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Re,o=new Re;function a(c){let p=0,f=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let u=0,h=0,_=0,g=0,m=0,x=0,M=0,v=0,b=0,S=0,y=0,T=0,I=0,P=0;c.sort(E2);for(let U=0,B=c.length;U<B;U++){let E=c[U],R=E.color,A=E.intensity,F=E.distance,z=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Di?z=E.shadow.map.texture:z=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)p+=R.r*A,f+=R.g*A,d+=R.b*A;else if(E.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(E.sh.coefficients[H],A);P++}else if(E.isSunLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,q=e.get(E);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[h]=q,n.sunShadowMap[h]=z;let ct=k.getViewportCount();for(let gt=0;gt<ct;gt++)n.sunShadowMatrix[_+gt]=k.getMatrix(gt),n.sunShadowCascade[_+gt]=k._cascadeData[gt];_+=ct,h++}n.sun[u]=H,u++}else if(E.isDirectionalLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,q=e.get(E);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=E.shadow.matrix,b++}n.directional[g]=H,g++}else if(E.isSpotLight){let H=t.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(R).multiplyScalar(A),H.distance=F,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[x]=H;let k=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,k.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[x]=k.matrix,E.castShadow){let q=e.get(E);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=z,y++}x++}else if(E.isRectAreaLight){let H=t.get(E);H.color.copy(R).multiplyScalar(A),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[M]=H,M++}else if(E.isPointLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let k=E.shadow,q=e.get(E);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,q.shadowCameraNear=k.camera.near,q.shadowCameraFar=k.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=E.shadow.matrix,S++}n.point[m]=H,m++}else if(E.isHemisphereLight){let H=t.get(E);H.skyColor.copy(E.color).multiplyScalar(A),H.groundColor.copy(E.groundColor).multiplyScalar(A),n.hemi[v]=H,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=f,n.ambient[2]=d;let D=n.hash;(D.sunLength!==u||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==M||D.hemiLength!==v||D.numSunShadows!==h||D.numDirectionalShadows!==b||D.numPointShadows!==S||D.numSpotShadows!==y||D.numSpotMaps!==T||D.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=g,n.spot.length=x,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=h,n.sunShadowMap.length=h,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,D.sunLength=u,D.directionalLength=g,D.pointLength=m,D.spotLength=x,D.rectAreaLength=M,D.hemiLength=v,D.numSunShadows=h,D.numDirectionalShadows=b,D.numPointShadows=S,D.numSpotShadows=y,D.numSpotMaps=T,D.numLightProbes=P,n.version=w2++)}function l(c,p){let f=0,d=0,u=0,h=0,_=0,g=0,m=p.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let v=c[x];if(v.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(v.isSpotLight){let b=n.spot[h];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(v.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function $u(i){let t=new A2(i),e=[],n=[],s=[];function r(f){p.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function R2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $u(i),t.set(s,[a])):r>=o.length?(a=new $u(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var C2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P2=`uniform sampler2D shadow_pass;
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
}`,I2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],L2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ju=new Re,zr=new V,bc=new V;function D2(i,t,e){let n=new Ei,s=new dt,r=new dt,o=new Ne,a=new Wo,l=new Xo,c={},p=e.maxTextureSize,f={[Li]:rn,[rn]:Li,[Ae]:Ae},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:C2,fragmentShader:P2}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let h=new Se;h.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new sn(h,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wi;let m=this.type;this.render=function(S,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Gh&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wi);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Xi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=m!==this.type;B&&y.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(R=>R.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,R=S.length;E<R;E++){let A=S[E],F=A.shadow;if(F===void 0){Qt("WebGLShadowMap:",A,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();s.multiply(z),r.copy(F.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/z.y),s.y=r.y*z.y,F.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||B===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ds){if(A.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new En(s.x,s.y,{format:Di,type:Vn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),F.map.texture.name=A.name+".shadowMap",F.map.depthTexture=new li(s.x,s.y,Un),F.map.depthTexture.name=A.name+".shadowMapDepth",F.map.depthTexture.format=oi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=je,F.map.depthTexture.magFilter=je}else A.isPointLight?(F.map=new Gr(s.x),F.map.depthTexture=new dr(s.x,Gn)):(F.map=new En(s.x,s.y),F.map.depthTexture=new li(s.x,s.y,Gn)),F.map.depthTexture.name=A.name+".shadowMap",F.map.depthTexture.format=oi,this.type===Wi?(F.map.depthTexture.compareFunction=H?hc:cc,F.map.depthTexture.minFilter=_n,F.map.depthTexture.magFilter=_n):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=je,F.map.depthTexture.magFilter=je);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let k=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();A.isPointLight!==!0&&F.updateMatrices(A,T);let q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:T.layers;for(let ct=0;ct<k;ct++){let gt=F.getCamera(ct);if(A.isPointLight){let Y=F.camera,st=F.matrix,Tt=A.distance||Y.far;Tt!==Y.far&&(Y.far=Tt,Y.updateProjectionMatrix()),zr.setFromMatrixPosition(A.matrixWorld),Y.position.copy(zr),bc.copy(Y.position),bc.add(I2[ct]),Y.up.copy(L2[ct]),Y.lookAt(bc),Y.updateMatrixWorld(),st.makeTranslation(-zr.x,-zr.y,-zr.z),ju.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ju,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(F.map),i.clear());let Y=F.getViewport(ct);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(o)}n=F.getFrustum(ct),v(y,T,gt,A,q,this.type)}F.isPointLightShadow!==!0&&this.type===Ds&&x(F,T),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,P,D)};function x(S,y){let T=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new En(s.x,s.y,{format:Di,type:Vn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,T,d,_,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,T,u,_,null)}function M(S,y,T,I){let P=null,D=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)P=D;else if(P=T.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=P.uuid,B=y.uuid,E=c[U];E===void 0&&(E={},c[U]=E);let R=E[B];R===void 0&&(R=P.clone(),E[B]=R,y.addEventListener("dispose",b)),P=R}if(P.visible=y.visible,P.wireframe=y.wireframe,I===Ds?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:f[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let U=i.properties.get(P);U.light=T}return P}function v(S,y,T,I,P,D){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ds)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let E=t.update(S),R=S.material;if(Array.isArray(R)){let A=E.groups;for(let F=0,z=A.length;F<z;F++){let H=A[F],k=R[H.materialIndex];if(k&&k.visible){let q=M(S,k,I,D);S.onBeforeShadow(i,S,y,T,E,q,H),i.renderBufferDirect(T,null,E,q,S,H),S.onAfterShadow(i,S,y,T,E,q,H)}}}else if(R.visible){let A=M(S,R,I,D);S.onBeforeShadow(i,S,y,T,E,A,null),i.renderBufferDirect(T,null,E,A,S,null),S.onAfterShadow(i,S,y,T,E,A,null)}}let B=S.children;for(let E=0,R=B.length;E<R;E++)v(B[E],y,T,I,P,D)}function b(S){S.target.removeEventListener("dispose",b);for(let T in c){let I=c[T],P=S.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function N2(i,t){function e(){let G=!1,ot=new Ne,nt=null,Ct=new Ne(0,0,0,0);return{setMask:function(bt){nt!==bt&&!G&&(i.colorMask(bt,bt,bt,bt),nt=bt)},setLocked:function(bt){G=bt},setClear:function(bt,At,Zt,de,yt){yt===!0&&(bt*=de,At*=de,Zt*=de),ot.set(bt,At,Zt,de),Ct.equals(ot)===!1&&(i.clearColor(bt,At,Zt,de),Ct.copy(ot))},reset:function(){G=!1,nt=null,Ct.set(-1,0,0,0)}}}function n(){let G=!1,ot=!1,nt=null,Ct=null,bt=null;return{setReversed:function(At){if(ot!==At){let Zt=t.get("EXT_clip_control");At?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),ot=At;let de=bt;bt=null,this.setClear(de)}},getReversed:function(){return ot},setTest:function(At){At?vt(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(At){nt!==At&&!G&&(i.depthMask(At),nt=At)},setFunc:function(At){if(ot&&(At=Mu[At]),Ct!==At){switch(At){case wo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=At}},setLocked:function(At){G=At},setClear:function(At){bt!==At&&(bt=At,ot&&(At=1-At),i.clearDepth(At))},reset:function(){G=!1,nt=null,Ct=null,bt=null,ot=!1}}}function s(){let G=!1,ot=null,nt=null,Ct=null,bt=null,At=null,Zt=null,de=null,yt=null;return{setTest:function(Jt){G||(Jt?vt(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Jt){ot!==Jt&&!G&&(i.stencilMask(Jt),ot=Jt)},setFunc:function(Jt,le,Nt){(nt!==Jt||Ct!==le||bt!==Nt)&&(i.stencilFunc(Jt,le,Nt),nt=Jt,Ct=le,bt=Nt)},setOp:function(Jt,le,Nt){(At!==Jt||Zt!==le||de!==Nt)&&(i.stencilOp(Jt,le,Nt),At=Jt,Zt=le,de=Nt)},setLocked:function(Jt){G=Jt},setClear:function(Jt){yt!==Jt&&(i.clearStencil(Jt),yt=Jt)},reset:function(){G=!1,ot=null,nt=null,Ct=null,bt=null,At=null,Zt=null,de=null,yt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,p={},f={},d={},u=new WeakMap,h=[],_=null,g=!1,m=null,x=null,M=null,v=null,b=null,S=null,y=null,T=new te(0,0,0),I=0,P=!1,D=null,U=null,B=null,E=null,R=null,A=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=z>=2);let k=null,q={},ct=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Y=new Ne().fromArray(ct),st=new Ne().fromArray(gt);function Tt(G,ot,nt,Ct){let bt=new Uint8Array(4),At=i.createTexture();i.bindTexture(G,At),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<nt;Zt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(ot+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return At}let Vt={};Vt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),o.setFunc(ms),wt(!1),Mt(Hl),vt(i.CULL_FACE),ht(Xi);function vt(G){p[G]!==!0&&(i.enable(G),p[G]=!0)}function tt(G){p[G]!==!1&&(i.disable(G),p[G]=!1)}function ut(G,ot){return d[G]!==ot?(i.bindFramebuffer(G,ot),d[G]=ot,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function ft(G,ot){let nt=h,Ct=!1;if(G){nt=u.get(ot),nt===void 0&&(nt=[],u.set(ot,nt));let bt=G.textures;if(nt.length!==bt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Zt=bt.length;At<Zt;At++)nt[At]=i.COLOR_ATTACHMENT0+At;nt.length=bt.length,Ct=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(nt)}function pt(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let St={[qi]:i.FUNC_ADD,[Hh]:i.FUNC_SUBTRACT,[Wh]:i.FUNC_REVERSE_SUBTRACT};St[Xh]=i.MIN,St[qh]=i.MAX;let Q={[Yh]:i.ZERO,[Zh]:i.ONE,[Jh]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[eu]:i.SRC_ALPHA_SATURATE,[Qh]:i.DST_COLOR,[$h]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(G,ot,nt,Ct,bt,At,Zt,de,yt,Jt){if(G===Xi){g===!0&&(tt(i.BLEND),g=!1);return}if(g===!1&&(vt(i.BLEND),g=!0),G!==Vh){if(G!==m||Jt!==P){if((x!==qi||b!==qi)&&(i.blendEquation(i.FUNC_ADD),x=qi,b=qi),Jt)switch(G){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",G);break}else switch(G){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",G);break}M=null,v=null,S=null,y=null,T.set(0,0,0),I=0,m=G,P=Jt}return}bt=bt||ot,At=At||nt,Zt=Zt||Ct,(ot!==x||bt!==b)&&(i.blendEquationSeparate(St[ot],St[bt]),x=ot,b=bt),(nt!==M||Ct!==v||At!==S||Zt!==y)&&(i.blendFuncSeparate(Q[nt],Q[Ct],Q[At],Q[Zt]),M=nt,v=Ct,S=At,y=Zt),(de.equals(T)===!1||yt!==I)&&(i.blendColor(de.r,de.g,de.b,yt),T.copy(de),I=yt),m=G,P=!1}function _t(G,ot){G.side===Ae?tt(i.CULL_FACE):vt(i.CULL_FACE);let nt=G.side===rn;ot&&(nt=!nt),wt(nt),G.blending===Ns&&G.transparent===!1?ht(Xi):ht(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ct=G.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Bt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(G){D!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),D=G)}function Mt(G){G!==zh?(vt(i.CULL_FACE),G!==U&&(G===Hl?i.cullFace(i.BACK):G===kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),U=G}function Yt(G){G!==B&&(F&&i.lineWidth(G),B=G)}function Bt(G,ot,nt){G?(vt(i.POLYGON_OFFSET_FILL),(E!==ot||R!==nt)&&(E=ot,R=nt,o.getReversed()&&(ot=-ot,nt=-nt),i.polygonOffset(ot,nt))):tt(i.POLYGON_OFFSET_FILL)}function re(G){G?vt(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function ae(G){G===void 0&&(G=i.TEXTURE0+A-1),k!==G&&(i.activeTexture(G),k=G)}function _e(G,ot,nt){nt===void 0&&(k===null?nt=i.TEXTURE0+A-1:nt=k);let Ct=q[nt];Ct===void 0&&(Ct={type:void 0,texture:void 0},q[nt]=Ct),(Ct.type!==G||Ct.texture!==ot)&&(k!==nt&&(i.activeTexture(nt),k=nt),i.bindTexture(G,ot||Vt[G]),Ct.type=G,Ct.texture=ot)}function X(){let G=q[k];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function fe(){try{i.texSubImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function It(){try{i.texSubImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function ne(){try{i.texStorage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function O(){try{i.texStorage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function C(){try{i.texImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function K(){try{i.texImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function xt(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function lt(G,ot){f[G]!==ot&&(i.pixelStorei(G,ot),f[G]=ot)}function Et(G){Y.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function Lt(G){st.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),st.copy(G))}function it(G,ot){let nt=c.get(ot);nt===void 0&&(nt=new WeakMap,c.set(ot,nt));let Ct=nt.get(G);Ct===void 0&&(Ct=i.getUniformBlockIndex(ot,G.name),i.uniformBlockBinding(ot,Ct,Ct),nt.set(G,Ct))}function rt(G,ot,nt){let bt=c.get(ot).get(G);l[bt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,nt),l[bt]=nt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},f={},k=null,q={},d={},l={},u=new WeakMap,h=[],_=null,g=!1,m=null,x=null,M=null,v=null,b=null,S=null,y=null,T=new te(0,0,0),I=0,P=!1,D=null,U=null,B=null,E=null,R=null,Y.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:tt,bindFramebuffer:ut,drawBuffers:ft,useProgram:pt,setBlending:ht,setMaterial:_t,setFlipSided:wt,setCullFace:Mt,setLineWidth:Yt,setPolygonOffset:Bt,setScissorTest:re,activeTexture:ae,bindTexture:_e,unbindTexture:X,compressedTexImage2D:Fe,compressedTexImage3D:oe,texImage2D:C,texImage3D:K,pixelStorei:lt,getParameter:xt,updateUBOMapping:it,uniformBlockBinding:rt,texStorage2D:ne,texStorage3D:O,texSubImage2D:fe,texSubImage3D:It,compressedTexSubImage2D:Ge,compressedTexSubImage3D:$t,scissor:Et,viewport:Lt,reset:Rt}}function U2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,p=new WeakMap,f=new Set,d,u=new WeakMap,h=new Set,_=new FinalizationRegistry(O=>h.delete(O)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,C){return g?new OffscreenCanvas(O,C):_s("canvas")}function x(O,C,K){let xt=1,lt=ne(O);if((lt.width>K||lt.height>K)&&(xt=K/Math.max(lt.width,lt.height)),xt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Et=Math.floor(xt*lt.width),Lt=Math.floor(xt*lt.height);d===void 0&&(d=m(Et,Lt));let it=C?m(Et,Lt):d;return it.width=Et,it.height=Lt,it.getContext("2d").drawImage(O,0,0,Et,Lt),Qt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Et+"x"+Lt+")."),it}else return"data"in O&&Qt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),O;return O}function M(O){return O.generateMipmaps}function v(O){i.generateMipmap(O)}function b(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(O,C,K,xt,lt,Et=!1){if(O!==null){if(i[O]!==void 0)return i[O];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Lt;xt&&(Lt=t.get("EXT_texture_norm16"),Lt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=C;if(C===i.RED&&(K===i.FLOAT&&(it=i.R32F),K===i.HALF_FLOAT&&(it=i.R16F),K===i.UNSIGNED_BYTE&&(it=i.R8),K===i.UNSIGNED_SHORT&&Lt&&(it=Lt.R16_EXT),K===i.SHORT&&Lt&&(it=Lt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.R8UI),K===i.UNSIGNED_SHORT&&(it=i.R16UI),K===i.UNSIGNED_INT&&(it=i.R32UI),K===i.BYTE&&(it=i.R8I),K===i.SHORT&&(it=i.R16I),K===i.INT&&(it=i.R32I)),C===i.RG&&(K===i.FLOAT&&(it=i.RG32F),K===i.HALF_FLOAT&&(it=i.RG16F),K===i.UNSIGNED_BYTE&&(it=i.RG8),K===i.UNSIGNED_SHORT&&Lt&&(it=Lt.RG16_EXT),K===i.SHORT&&Lt&&(it=Lt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RG8UI),K===i.UNSIGNED_SHORT&&(it=i.RG16UI),K===i.UNSIGNED_INT&&(it=i.RG32UI),K===i.BYTE&&(it=i.RG8I),K===i.SHORT&&(it=i.RG16I),K===i.INT&&(it=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RGB8UI),K===i.UNSIGNED_SHORT&&(it=i.RGB16UI),K===i.UNSIGNED_INT&&(it=i.RGB32UI),K===i.BYTE&&(it=i.RGB8I),K===i.SHORT&&(it=i.RGB16I),K===i.INT&&(it=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),K===i.UNSIGNED_INT&&(it=i.RGBA32UI),K===i.BYTE&&(it=i.RGBA8I),K===i.SHORT&&(it=i.RGBA16I),K===i.INT&&(it=i.RGBA32I)),C===i.RGB&&(K===i.UNSIGNED_SHORT&&Lt&&(it=Lt.RGB16_EXT),K===i.SHORT&&Lt&&(it=Lt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),C===i.RGBA){let rt=Et?ir:ve.getTransfer(lt);K===i.FLOAT&&(it=i.RGBA32F),K===i.HALF_FLOAT&&(it=i.RGBA16F),K===i.UNSIGNED_BYTE&&(it=rt===we?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Lt&&(it=Lt.RGBA16_EXT),K===i.SHORT&&Lt&&(it=Lt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(O,C){let K;return O?C===null||C===Gn||C===Zi?K=i.DEPTH24_STENCIL8:C===Un?K=i.DEPTH32F_STENCIL8:C===Fs&&(K=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Gn||C===Zi?K=i.DEPTH_COMPONENT24:C===Un?K=i.DEPTH_COMPONENT32F:C===Fs&&(K=i.DEPTH_COMPONENT16),K}function T(O,C){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==je&&O.minFilter!==_n?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function I(O){let C=new WeakRef(O);n.get(O).__ref=C,h.add(C),_.register(O,C,C)}function P(O){let C=n.get(O).__ref;C!==void 0&&(h.delete(C),_.unregister(C))}function D(O){B(O.target)}function U(O){E(O.target)}function B(O){O.removeEventListener("dispose",D),P(O),A(O),O.isVideoTexture&&p.delete(O),O.isHTMLTexture&&f.delete(O)}function E(O){O.removeEventListener("dispose",U),P(O),z(O)}function R(){for(let O of h){let C=O.deref();C!==void 0&&(C.isRenderTarget===!0?E(C):B(C))}h.clear(),f.clear()}function A(O){let C=n.get(O);if(C.__webglInit===void 0)return;let K=O.source,xt=u.get(K);if(xt){let lt=xt[C.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&F(O),Object.keys(xt).length===0&&u.delete(K)}n.remove(O)}function F(O){let C=n.get(O);i.deleteTexture(C.__webglTexture);let K=O.source,xt=u.get(K);delete xt[C.__cacheKey],o.memory.textures--}function z(O){let C=n.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();let K=O.depthTexture;if(K&&K.renderTarget===O&&B(K),O.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(C.__webglFramebuffer[lt]))for(let Et=0;Et<C.__webglFramebuffer[lt].length;Et++)i.deleteFramebuffer(C.__webglFramebuffer[lt][Et]);else i.deleteFramebuffer(C.__webglFramebuffer[lt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[lt])}else{if(Array.isArray(C.__webglFramebuffer))for(let lt=0;lt<C.__webglFramebuffer.length;lt++)i.deleteFramebuffer(C.__webglFramebuffer[lt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let lt=0;lt<C.__webglColorRenderbuffer.length;lt++)C.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[lt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let xt=O.textures;for(let lt=0,Et=xt.length;lt<Et;lt++){let Lt=n.get(xt[lt]);Lt.__webglTexture&&(i.deleteTexture(Lt.__webglTexture),o.memory.textures--),n.remove(xt[lt])}n.remove(O)}let H=0;function k(){H=0}function q(){return H}function ct(O){H=O}function gt(){let O=H;return O>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,O}function Y(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function st(O,C){let K=n.get(O);if(O.isVideoTexture&&Ge(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&K.__version!==O.version){let xt=O.image;if(xt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(K,O,C);return}}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function Tt(O,C){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){_t(K,O,C);return}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function Vt(O,C){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){_t(K,O,C);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function vt(O,C){let K=n.get(O);if(O.version>0&&K.__version!==O.version){wt(K,O,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let tt={[Vi]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},ut={[je]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ft={[fu]:i.NEVER,[uc]:i.ALWAYS,[du]:i.LESS,[cc]:i.LEQUAL,[pu]:i.EQUAL,[hc]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function pt(O,C){if(C.type===Un&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===_n||C.magFilter===oa||C.magFilter===Lr||C.magFilter===ui||C.minFilter===_n||C.minFilter===oa||C.minFilter===Lr||C.minFilter===ui)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,tt[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,tt[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,tt[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,ut[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,ut[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,ft[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===je||C.minFilter!==Lr&&C.minFilter!==ui||C.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function St(O,C){let K=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",D),I(C));let xt=C.source,lt=u.get(xt);lt===void 0&&(lt={},u.set(xt,lt));let Et=Y(C);if(Et!==O.__cacheKey){lt[Et]===void 0&&(lt[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),lt[Et].usedTimes++;let Lt=lt[O.__cacheKey];Lt!==void 0&&(lt[O.__cacheKey].usedTimes--,Lt.usedTimes===0&&F(C)),O.__cacheKey=Et,O.__webglTexture=lt[Et].texture}return K}function Q(O,C,K){return Math.floor(Math.floor(O/K)/C)}function ht(O,C,K,xt){let Et=O.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,K,xt,C.data);else{Et.sort((G,ot)=>G.start-ot.start);let Lt=0;for(let G=1;G<Et.length;G++){let ot=Et[Lt],nt=Et[G],Ct=ot.start+ot.count,bt=Q(nt.start,C.width,4),At=Q(ot.start,C.width,4);nt.start<=Ct+1&&bt===At&&Q(nt.start+nt.count-1,C.width,4)===bt?ot.count=Math.max(ot.count,nt.start+nt.count-ot.start):(++Lt,Et[Lt]=nt)}Et.length=Lt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let G=0,ot=Et.length;G<ot;G++){let nt=Et[G],Ct=Math.floor(nt.start/4),bt=Math.ceil(nt.count/4),At=Ct%C.width,Zt=Math.floor(Ct/C.width),de=bt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,At,Zt,de,yt,K,xt,C.data)}O.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function _t(O,C,K){let xt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(xt=i.TEXTURE_3D);let lt=St(O,C),Et=C.source;e.bindTexture(xt,O.__webglTexture,i.TEXTURE0+K);let Lt=n.get(Et);if(Et.version!==Lt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let yt=ve.getPrimaries(ve.workingColorSpace),Jt=C.colorSpace===di?null:ve.getPrimaries(C.colorSpace),le=C.colorSpace===di||yt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let rt=x(C.image,!1,s.maxTextureSize);rt=$t(C,rt);let Rt=r.convert(C.format,C.colorSpace),G=r.convert(C.type),ot=S(C.internalFormat,Rt,G,C.normalized,C.colorSpace,C.isVideoTexture);pt(xt,C);let nt,Ct=C.mipmaps,bt=C.isVideoTexture!==!0,At=Lt.__version===void 0||lt===!0,Zt=Et.dataReady,de=T(C,rt);if(C.isDepthTexture)ot=y(C.format===fi,C.type),At&&(bt?e.texStorage2D(i.TEXTURE_2D,1,ot,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,ot,rt.width,rt.height,0,Rt,G,null));else if(C.isDataTexture)if(Ct.length>0){bt&&At&&e.texStorage2D(i.TEXTURE_2D,de,ot,Ct[0].width,Ct[0].height);for(let yt=0,Jt=Ct.length;yt<Jt;yt++)nt=Ct[yt],bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,nt.width,nt.height,Rt,G,nt.data):e.texImage2D(i.TEXTURE_2D,yt,ot,nt.width,nt.height,0,Rt,G,nt.data);C.generateMipmaps=!1}else bt?(At&&e.texStorage2D(i.TEXTURE_2D,de,ot,rt.width,rt.height),Zt&&ht(C,rt,Rt,G)):e.texImage2D(i.TEXTURE_2D,0,ot,rt.width,rt.height,0,Rt,G,rt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){bt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,ot,Ct[0].width,Ct[0].height,rt.depth);for(let yt=0,Jt=Ct.length;yt<Jt;yt++)if(nt=Ct[yt],C.format!==Hn)if(Rt!==null)if(bt){if(Zt)if(C.layerUpdates.size>0){let le=Mc(nt.width,nt.height,C.format,C.type);for(let Nt of C.layerUpdates){let Ee=nt.data.subarray(Nt*le/nt.data.BYTES_PER_ELEMENT,(Nt+1)*le/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Nt,nt.width,nt.height,1,Rt,Ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,nt.width,nt.height,rt.depth,Rt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,ot,nt.width,nt.height,rt.depth,0,nt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,nt.width,nt.height,rt.depth,Rt,G,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,ot,nt.width,nt.height,rt.depth,0,Rt,G,nt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{bt&&At&&e.texStorage2D(i.TEXTURE_2D,de,ot,Ct[0].width,Ct[0].height);for(let yt=0,Jt=Ct.length;yt<Jt;yt++)nt=Ct[yt],C.format!==Hn?Rt!==null?bt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,nt.width,nt.height,Rt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,ot,nt.width,nt.height,0,nt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,nt.width,nt.height,Rt,G,nt.data):e.texImage2D(i.TEXTURE_2D,yt,ot,nt.width,nt.height,0,Rt,G,nt.data)}else if(C.isDataArrayTexture)if(bt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,ot,rt.width,rt.height,rt.depth),Zt)if(C.layerUpdates.size>0){let yt=Mc(rt.width,rt.height,C.format,C.type);for(let Jt of C.layerUpdates){let le=rt.data.subarray(Jt*yt/rt.data.BYTES_PER_ELEMENT,(Jt+1)*yt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,rt.width,rt.height,1,Rt,G,le)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Rt,G,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,rt.width,rt.height,rt.depth,0,Rt,G,rt.data);else if(C.isData3DTexture)bt?(At&&e.texStorage3D(i.TEXTURE_3D,de,ot,rt.width,rt.height,rt.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Rt,G,rt.data)):e.texImage3D(i.TEXTURE_3D,0,ot,rt.width,rt.height,rt.depth,0,Rt,G,rt.data);else if(C.isFramebufferTexture){if(At)if(bt)e.texStorage2D(i.TEXTURE_2D,de,ot,rt.width,rt.height);else{let yt=rt.width,Jt=rt.height;for(let le=0;le<de;le++)e.texImage2D(i.TEXTURE_2D,le,ot,yt,Jt,0,Rt,G,null),yt>>=1,Jt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),rt.parentNode!==yt){yt.appendChild(rt),f.add(C),yt.onpaint=Jt=>{let le=Jt.changedElements;for(let Nt of f)le.includes(Nt.image)&&(Nt.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let le=i.RGBA,Nt=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,le,Nt,Ee,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(bt&&At){let yt=ne(Ct[0]);e.texStorage2D(i.TEXTURE_2D,de,ot,yt.width,yt.height)}for(let yt=0,Jt=Ct.length;yt<Jt;yt++)nt=Ct[yt],bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Rt,G,nt):e.texImage2D(i.TEXTURE_2D,yt,ot,Rt,G,nt);C.generateMipmaps=!1}else if(bt){if(At){let yt=ne(rt);e.texStorage2D(i.TEXTURE_2D,de,ot,yt.width,yt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,G,rt)}else e.texImage2D(i.TEXTURE_2D,0,ot,Rt,G,rt);M(C)&&C.mipmapsAutoUpdate===!0&&v(xt),Lt.__version=Et.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function wt(O,C,K){if(C.image.length!==6)return;let xt=St(O,C),lt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+K);let Et=n.get(lt);if(lt.version!==Et.__version||xt===!0){e.activeTexture(i.TEXTURE0+K);let Lt=ve.getPrimaries(ve.workingColorSpace),it=C.colorSpace===di?null:ve.getPrimaries(C.colorSpace),rt=C.colorSpace===di||Lt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Rt=C.isCompressedTexture||C.image[0].isCompressedTexture,G=C.image[0]&&C.image[0].isDataTexture,ot=[];for(let Nt=0;Nt<6;Nt++)!Rt&&!G?ot[Nt]=x(C.image[Nt],!0,s.maxCubemapSize):ot[Nt]=G?C.image[Nt].image:C.image[Nt],ot[Nt]=$t(C,ot[Nt]);let nt=ot[0],Ct=r.convert(C.format,C.colorSpace),bt=r.convert(C.type),At=S(C.internalFormat,Ct,bt,C.normalized,C.colorSpace),Zt=C.isVideoTexture!==!0,de=Et.__version===void 0||xt===!0,yt=lt.dataReady,Jt=T(C,nt);pt(i.TEXTURE_CUBE_MAP,C);let le;if(C.isDepthTexture){if(At=y(C.format===fi,C.type),de)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,nt.width,nt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,At,nt.width,nt.height,0,Ct,bt,null)}else if(Rt){Zt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,At,nt.width,nt.height);for(let Nt=0;Nt<6;Nt++){le=ot[Nt].mipmaps;for(let Ee=0;Ee<le.length;Ee++){let Je=le[Ee];C.format!==Hn?Ct!==null?Zt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ee,0,0,Je.width,Je.height,Ct,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ee,At,Je.width,Je.height,0,Je.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ee,0,0,Je.width,Je.height,Ct,bt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ee,At,Je.width,Je.height,0,Ct,bt,Je.data)}}}else{if(le=C.mipmaps,Zt&&de){le.length>0&&Jt++;let Nt=ne(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,At,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(G){Zt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ot[Nt].width,ot[Nt].height,Ct,bt,ot[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,At,ot[Nt].width,ot[Nt].height,0,Ct,bt,ot[Nt].data);for(let Ee=0;Ee<le.length;Ee++){let gi=le[Ee].image[Nt].image;Zt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ee+1,0,0,gi.width,gi.height,Ct,bt,gi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ee+1,At,gi.width,gi.height,0,Ct,bt,gi.data)}}else{Zt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Ct,bt,ot[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,At,Ct,bt,ot[Nt]);for(let Ee=0;Ee<le.length;Ee++){let Je=le[Ee];Zt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ee+1,0,0,Ct,bt,Je.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ee+1,At,Ct,bt,Je.image[Nt])}}}M(C)&&C.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Et.__version=lt.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Mt(O,C,K,xt,lt,Et){let Lt=r.convert(K.format,K.colorSpace),it=r.convert(K.type),rt=S(K.internalFormat,Lt,it,K.normalized,K.colorSpace),Rt=n.get(C),G=n.get(K);if(G.__renderTarget=C,!Rt.__hasExternalTextures){let ot=Math.max(1,C.width>>Et),nt=Math.max(1,C.height>>Et);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Et,rt,ot,nt,C.depth,0,Lt,it,null):e.texImage2D(lt,Et,rt,ot,nt,0,Lt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),It(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,lt,G.__webglTexture,0,fe(C)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,lt,G.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(O,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){let xt=C.depthTexture,lt=xt&&xt.isDepthTexture?xt.type:null,Et=y(C.stencilBuffer,lt),Lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;It(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(C),Et,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(C),Et,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,O)}else{let xt=C.textures;for(let lt=0;lt<xt.length;lt++){let Et=xt[lt],Lt=r.convert(Et.format,Et.colorSpace),it=r.convert(Et.type),rt=S(Et.internalFormat,Lt,it,Et.normalized,Et.colorSpace);It(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(C),rt,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(C),rt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,rt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(O,C,K){let xt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(C.depthTexture);lt.__renderTarget=C;let Et=xt?C.depthTexture.image[0]:C.depthTexture.image;(!lt.__webglTexture||Et.width!==C.width||Et.height!==C.height)&&(Et.width=C.width,Et.height=C.height,C.depthTexture.needsUpdate=!0),xt?vt(C.depthTexture,0):st(C.depthTexture,0);let Lt=lt.__webglTexture,it=fe(C),rt=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Rt=C.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===oi)It(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,rt,Lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,rt,Lt,0);else if(C.depthTexture.format===fi)It(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,rt,Lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,rt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(O){let C=n.get(O),K=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let xt=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),xt){let lt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,xt.removeEventListener("dispose",lt)};xt.addEventListener("dispose",lt),C.__depthDisposeCallback=lt}C.__boundDepthTexture=xt}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(K)for(let xt=0;xt<6;xt++)Bt(C.__webglFramebuffer[xt],O,xt);else O.texture.mipmaps.length>0?Bt(C.__webglFramebuffer[0],O,0):Bt(C.__webglFramebuffer,O,0);else if(K){C.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[xt]),C.__webglDepthbuffer[xt]===void 0)C.__webglDepthbuffer[xt]=i.createRenderbuffer(),Yt(C.__webglDepthbuffer[xt],O,!1);else{let lt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=C.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Et)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Yt(C.__webglDepthbuffer,O,!1);else{let lt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(O,C,K){let xt=n.get(O);C!==void 0&&Mt(xt.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&re(O)}function _e(O){let C=O.texture,K=n.get(O),xt=n.get(C);O.addEventListener("dispose",U),I(O);let lt=O.textures,Et=O.isWebGLCubeRenderTarget===!0,Lt=lt.length>1;if(Lt||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=C.version,o.memory.textures++),Et){K.__webglFramebuffer=[];for(let it=0;it<6;it++)if(C.mipmaps.length>0){K.__webglFramebuffer[it]=[];for(let rt=0;rt<C.mipmaps.length;rt++)K.__webglFramebuffer[it][rt]=i.createFramebuffer()}else K.__webglFramebuffer[it]=i.createFramebuffer()}else{if(C.mipmaps.length>0){K.__webglFramebuffer=[];for(let it=0;it<C.mipmaps.length;it++)K.__webglFramebuffer[it]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let it=0,rt=lt.length;it<rt;it++){let Rt=n.get(lt[it]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&It(O)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let it=0;it<lt.length;it++){let rt=lt[it];K.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[it]);let Rt=r.convert(rt.format,rt.colorSpace),G=r.convert(rt.type),ot=S(rt.internalFormat,Rt,G,rt.normalized,rt.colorSpace,O.isXRRenderTarget===!0),nt=fe(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ot,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,K.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(K.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),pt(i.TEXTURE_CUBE_MAP,C);for(let it=0;it<6;it++)if(C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)Mt(K.__webglFramebuffer[it][rt],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else Mt(K.__webglFramebuffer[it],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);M(C)?v(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let it=0,rt=lt.length;it<rt;it++){let Rt=lt[it],G=n.get(Rt),ot=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ot=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,G.__webglTexture),pt(ot,Rt),Mt(K.__webglFramebuffer,O,Rt,i.COLOR_ATTACHMENT0+it,ot,0),M(Rt)&&v(ot)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(it=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,xt.__webglTexture),pt(it,C),C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)Mt(K.__webglFramebuffer[rt],O,C,i.COLOR_ATTACHMENT0,it,rt);else Mt(K.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,it,0);M(C)?v(it):C.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&re(O)}function X(O){let C=O.textures;for(let K=0,xt=C.length;K<xt;K++){let lt=C[K];if(M(lt)&&lt.mipmapsAutoUpdate===!0){let Et=b(O),Lt=n.get(lt).__webglTexture;e.bindTexture(Et,Lt),v(Et),e.unbindTexture()}}}let Fe=[];function oe(O){if(O.samples>0){if(It(O)===!1){let C=O.textures,K=O.width,xt=O.height,lt=i.COLOR_BUFFER_BIT,Et=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(O),it=C.length>1;if(it)for(let Rt=0;Rt<C.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Rt=0;Rt<C.length;Rt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);let G=n.get(C[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,K,xt,0,0,K,xt,lt,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+Rt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Fe.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Rt=0;Rt<C.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);let G=n.get(C[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function fe(O){return Math.min(s.maxSamples,O.samples)}function It(O){let C=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ge(O){let C=o.render.frame;p.get(O)!==C&&(p.set(O,C),O.update())}function $t(O,C){let K=O.colorSpace,xt=O.format,lt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||K!==nr&&K!==di&&(ve.getTransfer(K)===we?(xt!==Hn||lt!==yn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",K)),C}function ne(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=k,this.getTextureUnits=q,this.setTextureUnits=ct,this.setTexture2D=st,this.setTexture2DArray=Tt,this.setTexture3D=Vt,this.setTextureCube=vt,this.rebindTextures=ae,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=It,this.dispose=R}function F2(i,t){function e(n,s=di){let r,o=ve.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===la)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return i.BYTE;if(n===sc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===aa)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===lc)return i.RGB;if(n===Hn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===ha)return i.RED;if(n===ua)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===fa)return i.RG_INTEGER;if(n===da)return i.RGBA_INTEGER;if(n===Dr||n===Nr||n===Ur||n===Fr)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===_a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===ya||n===va||n===Ma||n===Sa||n===Or||n===ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===ya)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ma)return r.COMPRESSED_R11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Or)return r.COMPRESSED_RG11_EAC;if(n===ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ta||n===wa||n===Ea||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ta)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===La)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===za||n===ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ba)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Va||n===Br||n===Ha)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var O2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B2=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:O2,fragmentShader:B2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,p=null,f=null,d=null,u=null,h=null,_=typeof XRWebGLBinding<"u",g=new Pc,m={},x=e.getContextAttributes(),M=null,v=null,b=[],S=[],y=new dt,T=null,I=null,P=new gn;P.viewport=new Ne;let D=new gn;D.viewport=new Ne;let U=[P,D],B=new ia,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=b[Y];return st===void 0&&(st=new Ms,b[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=b[Y];return st===void 0&&(st=new Ms,b[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=b[Y];return st===void 0&&(st=new Ms,b[Y]=st),st.getHandSpace()};function A(Y){let st=S.indexOf(Y.inputSource);if(st===-1)return;let Tt=b[st];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||o),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<b.length;Y++){let st=S[Y];st!==null&&(S[Y]=null,b[Y].disconnect(st))}E=null,R=null,g.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(M),u=null,d=null,f=null,s=null,v=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Vt=null,vt=null;x.depth&&(vt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=x.stencil?fi:oi,Vt=x.stencil?Zi:Gn);let tt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new En(d.textureWidth,d.textureHeight,{format:Hn,type:yn,depthTexture:new li(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new En(u.framebufferWidth,u.framebufferHeight,{format:Hn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Y){for(let st=0;st<Y.removed.length;st++){let Tt=Y.removed[st],Vt=S.indexOf(Tt);Vt>=0&&(S[Vt]=null,b[Vt].disconnect(Tt))}for(let st=0;st<Y.added.length;st++){let Tt=Y.added[st],Vt=S.indexOf(Tt);if(Vt===-1){for(let tt=0;tt<b.length;tt++)if(tt>=S.length){S.push(Tt),Vt=tt;break}else if(S[tt]===null){S[tt]=Tt,Vt=tt;break}if(Vt===-1)break}let vt=b[Vt];vt&&vt.connect(Tt)}}function H(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let st=Y.near,Tt=Y.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),B.near=D.near=P.near=st,B.far=D.far=P.far=Tt,(E!==B.near||R!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),E=B.near,R=B.far),B.layers.mask=Y.layers.mask|6,P.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let Vt=Y.parent,vt=B.cameras;H(B,Vt);for(let tt=0;tt<vt.length;tt++)H(vt[tt],Vt);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),k(Y,B,Vt)};function k(Y,st,Tt){Tt===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ys*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(Y){return m[Y]};let q=null;function ct(Y,st){if(p=st.getViewerPose(c||o),h=st,p!==null){let Tt=p.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Vt=!1;Tt.length!==B.cameras.length&&(B.cameras.length=0,Vt=!0);for(let ft=0;ft<Tt.length;ft++){let pt=Tt[ft],St=null;if(u!==null)St=u.getViewport(pt);else{let ht=f.getViewSubImage(d,pt);St=ht.viewport,ft===0&&(t.setRenderTargetTextures(v,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(v))}let Q=U[ft];Q===void 0&&(Q=new gn,Q.layers.enable(ft),Q.viewport=new Ne,U[ft]=Q),Q.matrix.fromArray(pt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(pt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(St.x,St.y,St.width,St.height),ft===0&&(B.matrix.copy(Q.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Vt===!0&&B.cameras.push(Q)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let ft=f.getDepthInformation(Tt[0]);ft&&ft.isValid&&ft.texture&&g.init(ft,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let ft=0;ft<Tt.length;ft++){let pt=Tt[ft].camera;if(pt){let St=m[pt];St||(St=new pr,m[pt]=St);let Q=f.getCameraImage(pt);St.sourceTexture=Q}}}}for(let Tt=0;Tt<b.length;Tt++){let Vt=S[Tt],vt=b[Tt];Vt!==null&&vt!==void 0&&vt.update(Vt,st,c||o)}q&&q(Y,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),h=null}let gt=new Qu;gt.setAnimationLoop(ct),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},z2=new Re,c0=new ie;c0.set(-1,0,0,0,1,0,0,0,1);function k2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,xc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),p(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),h(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(z2.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(c0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function p(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function h(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G2(i,t,e,n){let s={},r={};function o(x,M){let v=M.program;n.uniformBlockBinding(x,v,s[x.id])}function a(x,M){let v=s[x.id];v===void 0&&(h(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",g));let b=M.program;n.updateUBOMapping(x,b);let S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let M=i.createBuffer(),v=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],v=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,y=v.length;S<y;S++){let T=v[S];if(Array.isArray(T))for(let I=0,P=T.length;I<P;I++)p(T[I],S,I,b);else p(T,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,M,v,b){if(d(x,M,v,b)===!0){let S=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let I=0;I<y.length;I++){let P=y[I],D=_(P,!0);f(P,x.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,M,v){typeof x=="number"||typeof x=="boolean"?M[v]=x:x.isMatrix3?(M[v]=x.elements[0],M[v+1]=x.elements[1],M[v+2]=x.elements[2],M[v+3]=0,M[v+4]=x.elements[3],M[v+5]=x.elements[4],M[v+6]=x.elements[5],M[v+7]=0,M[v+8]=x.elements[6],M[v+9]=x.elements[7],M[v+10]=x.elements[8],M[v+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-v),v):x.toArray(M,v)}function d(x,M,v,b){let S=x.value,y=M+"_"+v;if(Array.isArray(S)){b[y]===void 0&&(b[y]=[]);let T=b[y],I=!1;for(let P=0;P<S.length;P++)u(S[P],T,P)===!0&&(I=!0);return I}return u(S,b,y)}function u(x,M,v){if(M[v]===void 0)return typeof x=="number"||typeof x=="boolean"?M[v]=x:ArrayBuffer.isView(x)?M[v]=x.slice():M[v]=x.clone(),!0;{let b=M[v];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return M[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function h(x){let M=x.uniforms,v=0,b=16;for(let y=0,T=M.length;y<T;y++){let I=Array.isArray(M[y])?M[y]:[M[y]];for(let P=0,D=I.length;P<D;P++){let U=I[P],B=Array.isArray(U.value)?U.value:[U.value],E=Array.isArray(M[y])||Array.isArray(U.value),R=v;for(let F=0,z=B.length;F<z;F++){let H=B[F],k=_(H,E),q=v%b,ct=q%k.boundary,gt=q+ct;v+=ct,gt!==0&&b-gt<k.storage&&(v+=b-gt),F===0&&(R=v),v+=k.storage}let A=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new A((v-R)/Float32Array.BYTES_PER_ELEMENT),U.__offset=R}}let S=v%b;return S>0&&(v+=b-S),x.__size=v,x.__cache={},this}function _(x,M){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(x){let M=x.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var V2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function H2(){return Jn===null&&(Jn=new cr(V2,16,16,Di,Vn),Jn.name="DFG_LUT",Jn.minFilter=_n,Jn.magFilter=_n,Jn.wrapS=Xn,Jn.wrapT=Xn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var Ya=class{constructor(t={}){let{canvas:e=xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=yn}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let _=u,g=new Set([da,fa,ua]),m=new Set([yn,Gn,Fs,Zi,la,ca]),x=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,S=null,y=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,U=null,B=null,E=null,R=null;this._outputColorSpace=un;let A=0,F=0,z=null,H=-1,k=null,q=new Ne,ct=new Ne,gt=null,Y=new te(0),st=0,Tt=e.width,Vt=e.height,vt=1,tt=null,ut=null,ft=new Ne(0,0,Tt,Vt),pt=new Ne(0,0,Tt,Vt),St=!1,Q=new Ei,ht=new Oo,_t=!1,wt=!1,Mt=new Re,Yt=new V,Bt=new Ne,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function _e(){return z===null?vt:1}let X=n;function Fe(L,W){return e.getContext(L,W)}let oe,fe,It,Ge,$t,ne,O,C,K,xt,lt,Et,Lt,it,rt,Rt,G,ot,nt,Ct,bt,At,Zt;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),X===null){let W="webgl2";if(X=Fe(W,L),X===null)throw Fe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(L){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ee("WebGLRenderer: "+L.message),L}function de(){oe=new tm(X),oe.init(),bt=new F2(X,oe),fe=new Hp(X,oe,t,bt),It=new N2(X,oe),fe.reversedDepthBuffer&&d&&It.buffers.depth.setReversed(!0),B=X.createFramebuffer(),E=X.createFramebuffer(),R=X.createFramebuffer(),Ge=new im(X),$t=new v2,ne=new U2(X,oe,It,$t,fe,bt,Ge),O=new Qp(P),C=new rd(X),At=new Gp(X,C),K=new em(X,C,Ge,At),xt=new rm(X,K,C,At,Ge),ot=new sm(X,fe,ne),rt=new Wp($t),lt=new y2(P,O,oe,fe,At,rt),Et=new k2(P,$t),Lt=new S2,it=new R2(oe),G=new kp(P,O,It,xt,h,l),Rt=new D2(P,xt,fe),Zt=new G2(X,Ge,fe,It),nt=new Vp(X,oe,Ge),Ct=new nm(X,oe,Ge),Ge.programs=lt.programs,P.capabilities=fe,P.extensions=oe,P.properties=$t,P.renderLists=Lt,P.shadowMap=Rt,P.state=It,P.info=Ge}_!==yn&&(I=new am(_,e.width,e.height,a,s,r));let yt=new Ic(P,X);this.xr=yt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=oe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=oe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(L){L!==void 0&&(vt=L,this.setSize(Tt,Vt,!1))},this.getSize=function(L){return L.set(Tt,Vt)},this.setSize=function(L,W,et=!0){if(yt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=L,Vt=W,e.width=Math.floor(L*vt),e.height=Math.floor(W*vt),et===!0&&(e.style.width=L+"px",e.style.height=W+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(Tt*vt,Vt*vt).floor()},this.setDrawingBufferSize=function(L,W,et){Tt=L,Vt=W,vt=et,e.width=Math.floor(L*et),e.height=Math.floor(W*et),this.setViewport(0,0,L,W)},this.setEffects=function(L){if(_===yn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let W=0;W<L.length;W++)if(L[W].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(q)},this.getViewport=function(L){return L.copy(ft)},this.setViewport=function(L,W,et,J){L.isVector4?ft.set(L.x,L.y,L.z,L.w):ft.set(L,W,et,J),It.viewport(q.copy(ft).multiplyScalar(_e()).round())},this.getScissor=function(L){return L.copy(pt)},this.setScissor=function(L,W,et,J){L.isVector4?pt.set(L.x,L.y,L.z,L.w):pt.set(L,W,et,J),It.scissor(ct.copy(pt).multiplyScalar(_e()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(L){It.setScissorTest(St=L)},this.setOpaqueSort=function(L){tt=L},this.setTransparentSort=function(L){ut=L},this.getClearColor=function(L){return L.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,et=!0){let J=0;if(L){let $=!1;if(z!==null){let Dt=z.texture.format;$=g.has(Dt)}if($){let Dt=z.texture.type,Ht=m.has(Dt),Pt=G.getClearColor(),Ft=G.getClearAlpha(),qt=Pt.r,se=Pt.g,xe=Pt.b;Ht?(x[0]=qt,x[1]=se,x[2]=xe,x[3]=Ft,X.clearBufferuiv(X.COLOR,0,x)):(M[0]=qt,M[1]=se,M[2]=xe,M[3]=Ft,X.clearBufferiv(X.COLOR,0,M))}else J|=X.COLOR_BUFFER_BIT}W&&(J|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&X.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),U=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),G.dispose(),Lt.dispose(),it.dispose(),ne.dispose(),$t.dispose(),O.dispose(),xt.dispose(),K.dispose(),At.dispose(),Zt.dispose(),lt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Kc),yt.removeEventListener("sessionend",$c),Ui.stop()};function Jt(L){L.preventDefault(),dc("WebGLRenderer: Context Lost."),D=!0}function le(){dc("WebGLRenderer: Context Restored."),D=!1;let L=Ge.autoReset,W=Rt.enabled,et=Rt.autoUpdate,J=Rt.needsUpdate,$=Rt.type;de(),Ge.autoReset=L,Rt.enabled=W,Rt.autoUpdate=et,Rt.needsUpdate=J,Rt.type=$}function Nt(L){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ee(L){let W=L.target;W.removeEventListener("dispose",Ee),Je(W)}function Je(L){gi(L),$t.remove(L)}function gi(L){let W=$t.get(L).programs;W!==void 0&&(W.forEach(function(et){lt.releaseProgram(et)}),L.isShaderMaterial&&lt.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,et,J,$,Dt){W===null&&(W=re);let Ht=$.isMesh&&$.matrixWorld.determinantAffine()<0,Pt=E0(L,W,et,J,$);It.setMaterial(J,Ht);let Ft=et.index,qt=1;if(J.wireframe===!0){if(Ft=K.getWireframeAttribute(et),Ft===void 0)return;qt=2}let se=et.drawRange,xe=et.attributes.position,Wt=se.start*qt,ye=(se.start+se.count)*qt;Dt!==null&&(Wt=Math.max(Wt,Dt.start*qt),ye=Math.min(ye,(Dt.start+Dt.count)*qt)),Ft!==null?(Wt=Math.max(Wt,0),ye=Math.min(ye,Ft.count)):xe!=null&&(Wt=Math.max(Wt,0),ye=Math.min(ye,xe.count));let He=ye-Wt;if(He<0||He===1/0)return;At.setup($,J,Pt,et,Ft);let Ie,Ce=nt;if(Ft!==null&&(Ie=C.get(Ft),Ce=Ct,Ce.setIndex(Ie)),$.isMesh)J.wireframe===!0?(It.setLineWidth(J.wireframeLinewidth*_e()),Ce.setMode(X.LINES)):Ce.setMode(X.TRIANGLES);else if($.isLine){let an=J.linewidth;an===void 0&&(an=1),It.setLineWidth(an*_e()),$.isLineSegments?Ce.setMode(X.LINES):$.isLineLoop?Ce.setMode(X.LINE_LOOP):Ce.setMode(X.LINE_STRIP)}else $.isPoints?Ce.setMode(X.POINTS):$.isSprite&&Ce.setMode(X.TRIANGLES);if($.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Ce.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let an=$._multiDrawStarts,Xt=$._multiDrawCounts,mn=$._multiDrawCount,be=Ft?C.get(Ft).bytesPerElement:1,Fi=$t.get(J).currentProgram.getUniforms();for(let ln=0;ln<mn;ln++)Fi.setValue(X,"_gl_DrawID",ln),Ce.render(an[ln]/be,Xt[ln])}else if($.isInstancedMesh)Ce.renderInstances(Wt,He,$.count);else if(et.isInstancedBufferGeometry){let an=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Xt=Math.min(et.instanceCount,an);Ce.renderInstances(Wt,He,Xt)}else Ce.render(Wt,He)};function Jc(L,W,et,J){U!==null&&L.isNodeMaterial&&U.setObject(J,L),_t===!0&&rt.setState(L,et,!1),L.transparent===!0&&L.side===Ae&&L.forceSinglePass===!1?(L.side=rn,L.needsUpdate=!0,Vs(L,W,J),L.side=Li,L.needsUpdate=!0,Vs(L,W,J),L.side=Ae):Vs(L,W,J)}this.compile=function(L,W,et=null){et===null&&(et=L),U!==null&&U.renderStart(L,W,et),S=it.get(et),S.init(W),T.push(S),et.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),L!==et&&L.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),wt=this.localClippingEnabled,_t=rt.init(this.clippingPlanes,wt),_t===!0&&rt.setGlobalState(this.clippingPlanes,W),U!==null&&Rt.render(S.state.shadowsArray,et,W);let J=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Dt=$.material;if(Dt)if(Array.isArray(Dt))for(let Ht=0;Ht<Dt.length;Ht++){let Pt=Dt[Ht];Jc(Pt,et,W,$),J.add(Pt)}else Jc(Dt,et,W,$),J.add(Dt)}),S=T.pop(),U!==null&&U.renderEnd(),J},this.compileAsync=function(L,W,et=null){let J=this.compile(L,W,et);return new Promise($=>{function Dt(){if(J.forEach(function(Ht){let Ft=$t.get(Ht).currentProgram;(Ft===void 0||Ft.isReady())&&J.delete(Ht)}),J.size===0){$(L);return}setTimeout(Dt,10)}oe.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ll=null;function T0(L){ll&&ll(L)}function Kc(){Ui.stop()}function $c(){Ui.start()}let Ui=new Qu;Ui.setAnimationLoop(T0),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(L){ll=L,yt.setAnimationLoop(L),L===null?Ui.stop():Ui.start()},yt.addEventListener("sessionstart",Kc),yt.addEventListener("sessionend",$c),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(L,W);let et=yt.enabled===!0&&yt.isPresenting===!0,J=I!==null&&(z===null||et)&&I.begin(P,z);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(W),W=yt.getCamera()),L.isScene===!0&&L.onBeforeRender(P,L,W,z),S=it.get(L,T.length),S.init(W),S.state.textureUnits=ne.getTextureUnits(),T.push(S),Mt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ht.setFromArrayCamera(W):Q.setFromProjectionMatrix(Mt,Ln,W.reversedDepth),wt=this.localClippingEnabled,_t=rt.init(this.clippingPlanes,wt),b=Lt.get(L,y.length),b.init(),y.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Ht=P.xr.getDepthSensingMesh();Ht!==null&&cl(Ht,W,-1/0,P.sortObjects)}cl(L,W,0,P.sortObjects),b.finish(),U!==null&&U.updateLights(S.state.lightsArray),P.sortObjects===!0&&b.sort(tt,ut),ae=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,ae&&G.addToRenderList(b,L),this.info.autoReset===!0&&this.info.reset(),_t===!0&&rt.beginShadows();let $=S.state.shadowsArray;if(Rt.render($,L,W),_t===!0&&rt.endShadows(),(J&&I.hasRenderPass())===!1){let Ht=b.opaque,Pt=b.transmissive;if(S.setupLights(),W.isArrayCamera){let Ft=W.cameras;if(Pt.length>0)for(let qt=0,se=Ft.length;qt<se;qt++){let xe=Ft[qt];Qc(Ht,Pt,L,xe)}ae&&G.render(L);for(let qt=0,se=Ft.length;qt<se;qt++){let xe=Ft[qt];jc(b,L,xe,xe.viewport)}}else Pt.length>0&&Qc(Ht,Pt,L,W),ae&&G.render(L),jc(b,L,W)}z!==null&&F===0&&(ne.updateMultisampleRenderTarget(z),ne.updateRenderTargetMipmap(z)),J&&I.end(P),L.isScene===!0&&L.onAfterRender(P,L,W),At.resetDefaultState(),H=-1,k=null,T.pop(),T.length>0?(S=T[T.length-1],ne.setTextureUnits(S.state.textureUnits),_t===!0&&rt.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,U!==null&&U.renderEnd()};function cl(L,W,et,J){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let Ht=W.isArrayCamera?ht:Q;if(!L.frustumCulled||L.intersectsFrustum(Ht)){J&&Bt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Mt);let Pt=xt.update(L),Ft=L.material;Ft.visible&&b.push(L,Pt,Ft,et,Bt.z,null,W)}}else if(L.isMesh||L.isLine||L.isPoints){let Ht=W.isArrayCamera?ht:Q;if(!L.frustumCulled||L.intersectsFrustum(Ht)){let Pt=xt.update(L),Ft=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Bt.copy(L.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Bt.copy(Pt.boundingSphere.center)),Bt.applyMatrix4(L.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ft)){let qt=Pt.groups;for(let se=0,xe=qt.length;se<xe;se++){let Wt=qt[se],ye=Ft[Wt.materialIndex];ye&&ye.visible&&b.push(L,Pt,ye,et,Bt.z,Wt,W)}}else Ft.visible&&b.push(L,Pt,Ft,et,Bt.z,null,W)}}}let Dt=L.children;for(let Ht=0,Pt=Dt.length;Ht<Pt;Ht++)cl(Dt[Ht],W,et,J)}function jc(L,W,et,J){let{opaque:$,transmissive:Dt,transparent:Ht}=L;S.setupLightsView(et),_t===!0&&rt.setGlobalState(P.clippingPlanes,et),J&&It.viewport(q.copy(J)),$.length>0&&Kr($,W,et),Dt.length>0&&Kr(Dt,W,et),Ht.length>0&&Kr(Ht,W,et),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Qc(L,W,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let Wt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new En(1,1,{generateMipmaps:!0,type:Wt?Vn:yn,minFilter:ui,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Dt=S.state.transmissionRenderTarget[J.id],Ht=J.viewport||q;Dt.setSize(Ht.z*P.transmissionResolutionScale,Ht.w*P.transmissionResolutionScale);let Pt=P.getRenderTarget(),Ft=P.getActiveCubeFace(),qt=P.getActiveMipmapLevel();P.setRenderTarget(Dt),P.getClearColor(Y),st=P.getClearAlpha(),st<1&&P.setClearColor(16777215,.5),P.clear(),ae&&G.render(et);let se=P.toneMapping;P.toneMapping=Zn;let xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),_t===!0&&rt.setGlobalState(P.clippingPlanes,J),Kr(L,et,J),ne.updateMultisampleRenderTarget(Dt),ne.updateRenderTargetMipmap(Dt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ye=0,He=W.length;ye<He;ye++){let Ie=W[ye],{object:Ce,geometry:an,material:Xt,group:mn}=Ie;if(Xt.side===Ae&&Ce.layers.test(J.layers)){let be=Xt.side;Xt.side=rn,Xt.needsUpdate=!0,th(Ce,et,J,an,Xt,mn),Xt.side=be,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(ne.updateMultisampleRenderTarget(Dt),ne.updateRenderTargetMipmap(Dt))}P.setRenderTarget(Pt,Ft,qt),P.setClearColor(Y,st),xe!==void 0&&(J.viewport=xe),P.toneMapping=se}function Kr(L,W,et){let J=W.isScene===!0?W.overrideMaterial:null;for(let $=0,Dt=L.length;$<Dt;$++){let Ht=L[$],{object:Pt,geometry:Ft,group:qt}=Ht,se=Ht.material;se.allowOverride===!0&&J!==null&&(se=J),Pt.layers.test(et.layers)&&th(Pt,W,et,Ft,se,qt)}}function th(L,W,et,J,$,Dt){U!==null&&$.isNodeMaterial&&U.setObject(L,$),L.onBeforeRender(P,W,et,J,$,Dt),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(P,W,et,J,L,Dt),$.transparent===!0&&$.side===Ae&&$.forceSinglePass===!1?($.side=rn,$.needsUpdate=!0,P.renderBufferDirect(et,W,J,$,L,Dt),$.side=Li,$.needsUpdate=!0,P.renderBufferDirect(et,W,J,$,L,Dt),$.side=Ae):P.renderBufferDirect(et,W,J,$,L,Dt),L.onAfterRender(P,W,et,J,$,Dt)}function eh(L){let W=0;for(let et of L)et.texture!==null&&W++;return W}function Vs(L,W,et){W.isScene!==!0&&(W=re);let J=$t.get(L),$=S.state.lights,Dt=S.state.shadowsArray,Ht=$.state.version,Pt=lt.getParameters(L,$.state,Dt,W,et,S.state.lightProbeGridArray),Ft=lt.getProgramCacheKey(Pt),qt=J.programs;J.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let se=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;J.envMap=O.get(L.envMap||J.environment,se),J.envMapRotation=J.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,qt===void 0&&(L.addEventListener("dispose",Ee),qt=new Map,J.programs=qt,J.programVariants=new Map);let xe=qt.get(Ft);if(xe!==void 0){if(J.currentProgram===xe&&J.lightsStateVersion===Ht)return ih(L,Pt),xe}else Pt.uniforms=lt.getUniforms(L),U!==null&&L.isNodeMaterial&&U.build(L,et,Pt),L.onBeforeCompile(Pt,P),xe=lt.acquireProgram(Pt,Ft),qt.set(Ft,xe),J.uniforms=Pt.uniforms;let Wt=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Wt.clippingPlanes=rt.uniform),ih(L,Pt),J.needsLights=R0(L),J.lightsStateVersion=Ht,J.needsLights&&(Wt.ambientLightColor.value=$.state.ambient,Wt.lightProbe.value=$.state.probe,Wt.sunLights.value=$.state.sun,Wt.sunLightShadows.value=$.state.sunShadow,Wt.directionalLights.value=$.state.directional,Wt.directionalLightShadows.value=$.state.directionalShadow,Wt.spotLights.value=$.state.spot,Wt.spotLightShadows.value=$.state.spotShadow,Wt.rectAreaLights.value=$.state.rectArea,Wt.ltc_1.value=$.state.rectAreaLTC1,Wt.ltc_2.value=$.state.rectAreaLTC2,Wt.pointLights.value=$.state.point,Wt.pointLightShadows.value=$.state.pointShadow,Wt.hemisphereLights.value=$.state.hemi,Wt.sunShadowMatrix.value=$.state.sunShadowMatrix,Wt.sunShadowCascade.value=$.state.sunShadowCascade,Wt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Wt.spotLightMatrix.value=$.state.spotLightMatrix,Wt.spotLightMap.value=$.state.spotLightMap,Wt.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=eh(S.state.lightProbeGridArray),J.currentProgram=xe,J.uniformsList=null,xe}function w0(L,W,et,J,$){let Dt=$t.get(L),Ht=Dt.currentProgram.id+","+J+","+$,Pt=Dt.programVariants.get(Ht);return Pt===void 0?(Pt=Vs(L,W,et),Dt.programVariants.set(Ht,Pt)):(Dt.currentProgram=Pt,Dt.uniformsList=null,Dt.outputColorSpace=J,Dt.toneMapping=$),Pt}function nh(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=Os.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function ih(L,W){let et=$t.get(L);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function E0(L,W,et,J,$){W.isScene!==!0&&(W=re),ne.resetTextureUnits();let Dt=W.fog,Ht=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Pt=z===null?P.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ve.workingColorSpace,Ft=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,qt=O.get(J.envMap||Ht,Ft),se=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,xe=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Wt=!!et.morphAttributes.position,ye=!!et.morphAttributes.normal,He=!!et.morphAttributes.color,Ie=Zn;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ie=P.toneMapping);let Ce=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,an=Ce!==void 0?Ce.length:0,Xt=$t.get(J),mn=S.state.lights;if(_t===!0&&(wt===!0||L!==k)){let Oe=L===k&&J.id===H;rt.setState(J,L,Oe)}let be=!1,Fi=!1;J.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==mn.state.version||$.isBatchedMesh&&Xt.batching===!1||!$.isBatchedMesh&&Xt.batching===!0||$.isBatchedMesh&&Xt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Xt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Xt.instancing===!1||!$.isInstancedMesh&&Xt.instancing===!0||$.isSkinnedMesh&&Xt.skinning===!1||!$.isSkinnedMesh&&Xt.skinning===!0||$.isInstancedMesh&&Xt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Xt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Xt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Xt.instancingMorph===!1&&$.morphTexture!==null||Xt.envMap!==qt||J.fog===!0&&Xt.fog!==Dt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==rt.numPlanes||Xt.numIntersection!==rt.numIntersection)||Xt.vertexAlphas!==se||Xt.vertexTangents!==xe||Xt.morphTargets!==Wt||Xt.morphNormals!==ye||Xt.morphColors!==He||Xt.morphTargetsCount!==an||Xt.numLightProbeGrids!==eh(S.state.lightProbeGridArray)?be=!0:(Xt.outputColorSpace!==Pt||Xt.toneMapping!==Ie)&&(Fi=!0):(be=!0,Xt.__version=J.version);let ln=Xt.currentProgram;(be===!0||Fi===!0)&&(ln=Fi===!0?w0(J,W,$,Pt,Ie):Vs(J,W,$),U&&J.isNodeMaterial&&U.onUpdateProgram(J,ln,Xt));let $r=!1,_i=!1,Oi=!1,Me=ln.getUniforms(),nn=Xt.uniforms;if(It.useProgram(ln.program)&&($r=!0,_i=!0,Oi=!0),J.id!==H&&(H=J.id,_i=!0),$r||k!==L){It.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Me.setValue(X,"projectionMatrix",L.projectionMatrix),Me.setValue(X,"viewMatrix",L.matrixWorldInverse);let Ke=Me.map.cameraPosition;Ke!==void 0&&Ke.setValue(X,Yt.setFromMatrixPosition(L.matrixWorld)),fe.logarithmicDepthBuffer&&Me.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Me.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),k!==L&&(k=L,_i=!0,Oi=!0)}if(Xt.needsLights&&(mn.state.sunShadowMap.length>0&&Me.setValue(X,"sunShadowMap",mn.state.sunShadowMap,ne),mn.state.directionalShadowMap.length>0&&Me.setValue(X,"directionalShadowMap",mn.state.directionalShadowMap,ne),mn.state.spotShadowMap.length>0&&Me.setValue(X,"spotShadowMap",mn.state.spotShadowMap,ne),mn.state.pointShadowMap.length>0&&Me.setValue(X,"pointShadowMap",mn.state.pointShadowMap,ne)),$.isSkinnedMesh){Me.setOptional(X,$,"bindMatrix"),Me.setOptional(X,$,"bindMatrixInverse");let Oe=$.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Me.setValue(X,"boneTexture",Oe.boneTexture,ne))}$.isBatchedMesh&&(Me.setOptional(X,$,"batchingTexture"),Me.setValue(X,"batchingTexture",$._matricesTexture,ne),Me.setOptional(X,$,"batchingIdTexture"),Me.setValue(X,"batchingIdTexture",$._indirectTexture,ne),Me.setOptional(X,$,"batchingColorTexture"),$._colorsTexture!==null&&Me.setValue(X,"batchingColorTexture",$._colorsTexture,ne));let Fn=et.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ot.update($,et,ln),(_i||Xt.receiveShadow!==$.receiveShadow)&&(Xt.receiveShadow=$.receiveShadow,Me.setValue(X,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(nn.envMapIntensity.value=W.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=H2()),_i){if(Me.setValue(X,"toneMappingExposure",P.toneMappingExposure),Xt.needsLights&&A0(nn,Oi),Dt&&J.fog===!0&&Et.refreshFogUniforms(nn,Dt),Et.refreshMaterialUniforms(nn,J,vt,Vt,S.state.transmissionRenderTarget[L.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Oe=v,Ke=0;for(let Qn of S.state.lightProbeGridArray)Qn.texture!==null&&(Oe.textures[Ke]=Qn.texture,Oe.min[Ke]=Qn.boundingBox.min,Oe.max[Ke]=Qn.boundingBox.max,Oe.resolution[Ke]=Qn.resolution,Ke++);for(let Qn in Oe)Oe[Qn].length=Ke;nn.probesSH.value=Oe.textures,nn.probesMin.value=Oe.min,nn.probesMax.value=Oe.max,nn.probesResolution.value=Oe.resolution}Os.upload(X,nh(Xt),nn,ne)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Os.upload(X,nh(Xt),nn,ne),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Me.setValue(X,"center",$.center),Me.setValue(X,"modelViewMatrix",$.modelViewMatrix),Me.setValue(X,"normalMatrix",$.normalMatrix),Me.setValue(X,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Oe=J.uniformsGroups;for(let Ke=0,Qn=Oe.length;Ke<Qn;Ke++){let rh=Oe[Ke];Zt.update(rh,ln),Zt.bind(rh,ln)}}return ln}function A0(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.sunLights.needsUpdate=W,L.sunLightShadows.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function R0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(L,W,et){let J=$t.get(L);J.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),$t.get(L.texture).__webglTexture=W,$t.get(L.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){let et=$t.get(L);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,et=0){z=L,A=W,F=et;let J=null,$=!1,Dt=!1;if(L){let Pt=$t.get(L);if(Pt.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(X.FRAMEBUFFER,Pt.__webglFramebuffer),q.copy(L.viewport),ct.copy(L.scissor),gt=L.scissorTest,It.viewport(q),It.scissor(ct),It.setScissorTest(gt),H=-1;return}else if(Pt.__webglFramebuffer===void 0)ne.setupRenderTarget(L);else if(Pt.__hasExternalTextures)ne.rebindTextures(L,$t.get(L.texture).__webglTexture,$t.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let se=L.depthTexture;if(Pt.__boundDepthTexture!==se){if(se!==null&&$t.has(se)&&(L.width!==se.image.width||L.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(L)}}let Ft=L.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Dt=!0);let qt=$t.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(qt[W])?J=qt[W][et]:J=qt[W],$=!0):L.samples>0&&ne.useMultisampledRTT(L)===!1?J=$t.get(L).__webglMultisampledFramebuffer:Array.isArray(qt)?J=qt[et]:J=qt,q.copy(L.viewport),ct.copy(L.scissor),gt=L.scissorTest}else q.copy(ft).multiplyScalar(vt).floor(),ct.copy(pt).multiplyScalar(vt).floor(),gt=St;if(et!==0&&(J=B),It.bindFramebuffer(X.FRAMEBUFFER,J)&&It.drawBuffers(L,J),It.viewport(q),It.scissor(ct),It.setScissorTest(gt),$){let Pt=$t.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pt.__webglTexture,et)}else if(Dt){let Pt=W;for(let Ft=0;Ft<L.textures.length;Ft++){let qt=$t.get(L.textures[Ft]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ft,qt.__webglTexture,et,Pt)}}else if(L!==null&&et!==0){let Pt=$t.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pt.__webglTexture,et)}H=-1};function sh(L){let W=$t.get(L);return(W.__readFormat!==L.format||W.__readType!==L.type)&&(W.__readFormat=L.format,W.__readType=L.type,W.__formatReadable=fe.textureFormatReadable(L.format),W.__typeReadable=fe.textureTypeReadable(L.type)),W}this.readRenderTargetPixels=function(L,W,et,J,$,Dt,Ht,Pt=0){if(!(L&&L.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=$t.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){It.bindFramebuffer(X.FRAMEBUFFER,Ft);try{let qt=L.textures[Pt],se=qt.format,xe=qt.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pt);let Wt=sh(qt);if(Wt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-J&&et>=0&&et<=L.height-$&&X.readPixels(W,et,J,$,bt.convert(se),bt.convert(xe),Dt)}finally{let qt=z!==null?$t.get(z).__webglFramebuffer:null;It.bindFramebuffer(X.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(L,W,et,J,$,Dt,Ht,Pt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=$t.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(W>=0&&W<=L.width-J&&et>=0&&et<=L.height-$){It.bindFramebuffer(X.FRAMEBUFFER,Ft);let qt=L.textures[Pt],se=qt.format,xe=qt.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pt);let Wt=sh(qt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ye),X.bufferData(X.PIXEL_PACK_BUFFER,Dt.byteLength,X.STREAM_READ),X.readPixels(W,et,J,$,bt.convert(se),bt.convert(xe),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let He=z!==null?$t.get(z).__webglFramebuffer:null;It.bindFramebuffer(X.FRAMEBUFFER,He);let Ie=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await vu(X,Ie,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ye),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Dt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ye),X.deleteSync(Ie),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,et=0){let J=Math.pow(2,-et),$=Math.floor(L.image.width*J),Dt=Math.floor(L.image.height*J),Ht=W!==null?W.x:0,Pt=W!==null?W.y:0;ne.setTexture2D(L,0),X.copyTexSubImage2D(X.TEXTURE_2D,et,0,0,Ht,Pt,$,Dt),It.unbindTexture()},this.copyTextureToTexture=function(L,W,et=null,J=null,$=0,Dt=0){let Ht,Pt,Ft,qt,se,xe,Wt,ye,He,Ie=L.isCompressedTexture?L.mipmaps[Dt]:L.image;if(et!==null)Ht=et.max.x-et.min.x,Pt=et.max.y-et.min.y,Ft=et.isBox3?et.max.z-et.min.z:1,qt=et.min.x,se=et.min.y,xe=et.isBox3?et.min.z:0;else{let Me=Math.pow(2,-$);Ht=Math.floor(Ie.width*Me),Pt=Math.floor(Ie.height*Me),L.isDataArrayTexture?Ft=Ie.depth:L.isData3DTexture?Ft=Math.floor(Ie.depth*Me):Ft=1,qt=0,se=0,xe=0}J!==null?(Wt=J.x,ye=J.y,He=J.z):(Wt=0,ye=0,He=0);let Ce=bt.convert(W.format),an=bt.convert(W.type),Xt;W.isData3DTexture?(ne.setTexture3D(W,0),Xt=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ne.setTexture2DArray(W,0),Xt=X.TEXTURE_2D_ARRAY):(ne.setTexture2D(W,0),Xt=X.TEXTURE_2D),It.activeTexture(X.TEXTURE0),It.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),It.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),It.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let mn=It.getParameter(X.UNPACK_ROW_LENGTH),be=It.getParameter(X.UNPACK_IMAGE_HEIGHT),Fi=It.getParameter(X.UNPACK_SKIP_PIXELS),ln=It.getParameter(X.UNPACK_SKIP_ROWS),$r=It.getParameter(X.UNPACK_SKIP_IMAGES);It.pixelStorei(X.UNPACK_ROW_LENGTH,Ie.width),It.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ie.height),It.pixelStorei(X.UNPACK_SKIP_PIXELS,qt),It.pixelStorei(X.UNPACK_SKIP_ROWS,se),It.pixelStorei(X.UNPACK_SKIP_IMAGES,xe);let _i=L.isDataArrayTexture||L.isData3DTexture,Oi=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){let Me=$t.get(L),nn=$t.get(W),Fn=$t.get(Me.__renderTarget),Oe=$t.get(nn.__renderTarget);It.bindFramebuffer(X.READ_FRAMEBUFFER,Fn.__webglFramebuffer),It.bindFramebuffer(X.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ke=0;Ke<Ft;Ke++)_i&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$t.get(L).__webglTexture,$,xe+Ke),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$t.get(W).__webglTexture,Dt,He+Ke)),X.blitFramebuffer(qt,se,qt+Ht,se+Pt,Wt,ye,Wt+Ht,ye+Pt,X.DEPTH_BUFFER_BIT,X.NEAREST);It.bindFramebuffer(X.READ_FRAMEBUFFER,null),It.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||$t.has(L)){let Me=$t.get(L),nn=$t.get(W);It.bindFramebuffer(X.READ_FRAMEBUFFER,E),It.bindFramebuffer(X.DRAW_FRAMEBUFFER,R);for(let Fn=0;Fn<Ft;Fn++)_i?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.__webglTexture,$,xe+Fn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Me.__webglTexture,$),Oi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,nn.__webglTexture,Dt,He+Fn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,nn.__webglTexture,Dt),$!==0?X.blitFramebuffer(qt,se,qt+Ht,se+Pt,Wt,ye,Wt+Ht,ye+Pt,X.COLOR_BUFFER_BIT,X.NEAREST):Oi?X.copyTexSubImage3D(Xt,Dt,Wt,ye,He+Fn,qt,se,Ht,Pt):X.copyTexSubImage2D(Xt,Dt,Wt,ye,qt,se,Ht,Pt);It.bindFramebuffer(X.READ_FRAMEBUFFER,null),It.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Oi?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(Xt,Dt,Wt,ye,He,Ht,Pt,Ft,Ce,an,Ie.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Xt,Dt,Wt,ye,He,Ht,Pt,Ft,Ce,Ie.data):X.texSubImage3D(Xt,Dt,Wt,ye,He,Ht,Pt,Ft,Ce,an,Ie):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Dt,Wt,ye,Ht,Pt,Ce,an,Ie.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Dt,Wt,ye,Ie.width,Ie.height,Ce,Ie.data):X.texSubImage2D(X.TEXTURE_2D,Dt,Wt,ye,Ht,Pt,Ce,an,Ie);It.pixelStorei(X.UNPACK_ROW_LENGTH,mn),It.pixelStorei(X.UNPACK_IMAGE_HEIGHT,be),It.pixelStorei(X.UNPACK_SKIP_PIXELS,Fi),It.pixelStorei(X.UNPACK_SKIP_ROWS,ln),It.pixelStorei(X.UNPACK_SKIP_IMAGES,$r),Dt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Xt),It.unbindTexture()},this.initRenderTarget=function(L){$t.get(L).__webglFramebuffer===void 0&&ne.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ne.setTextureCube(L,0):L.isData3DTexture?ne.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ne.setTexture2DArray(L,0):ne.setTexture2D(L,0),It.unbindTexture()},this.resetState=function(){A=0,F=0,z=null,It.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var Ka=["#784a39","#d8c9b3","#a38f7c","#e6dac5","#9c6d53","#86503c","#fffffa","#6d3a2a","#939cbe","#8f8b85","#895b46","#824634","#b6a38c","#f6ebd6","#78655a","#8d7d70","#e79078","#764130","#c1b4a2","#a19a93"],Lc=[-1283,434,337,188,107,15,592,2277,399,138,86,5,2305,-635,182,175,81,7,2911,244,251,109,61,3,-2161,-576,204,193,78,17,3025,307,247,100,62,3,1488,-3088,220,161,8,17,-1495,3544,239,138,74,11,1454,1781,184,155,144,0,1945,-374,208,139,73,13,3081,-37,183,141,65,5,-1093,-2247,265,87,82,19,3138,365,242,97,62,3,367,3208,338,70,77,17,-160,-2496,192,139,90,7,1655,1884,209,94,144,1,3200,-1241,165,136,74,17,-269,-2319,168,115,90,7,-337,3399,143,134,80,11,1870,-3138,195,94,0,7,3298,-802,174,118,0,17,1101,3141,146,121,71,17,3572,-838,142,136,85,1,3307,-1150,151,125,5,17,3304,1303,166,128,164,17,-2281,-3123,162,99,72,11,-1100,3415,164,129,63,17,-2147,-2662,140,137,169,18,3903,-207,139,133,0,7,2782,-905,129,126,82,17,-1955,2011,142,138,140,7,167,-1738,115,114,168,16,2854,-1873,158,104,165,9,2809,197,211,74,60,3,3092,-1263,146,95,73,12,-707,2141,142,86,0,13,240,1602,193,73,51,13,-2649,2474,123,111,49,6,-2671,901,132,128,54,11,-1367,-2720,126,120,162,11,2851,-1733,155,95,82,0,2196,-1540,140,103,69,3,879,-2798,150,99,53,16,-929,3136,180,47,90,13,916,2477,144,91,153,1,1852,462,161,76,157,2,3069,126,222,43,152,1,-402,-3146,180,83,163,17,551,-2966,165,88,54,11,-697,1517,148,91,6,0,3390,637,172,78,158,1,929,-664,126,72,167,3,-318,-2620,115,94,90,7,2677,2796,111,104,56,11,961,3071,144,81,161,13,976,-2688,178,70,55,16,-2521,-884,116,100,84,11,2528,-1424,111,78,8,11,-957,-2195,150,75,67,9,644,3798,139,76,4,7,1751,365,111,106,76,2,-169,1840,106,93,94,17,-1821,-1053,136,77,90,0,794,1593,136,50,90,9,170,2496,107,104,103,17,2546,-3005,141,60,77,13,-2323,2506,105,74,48,6,-935,-1978,150,57,75,3,951,-2578,101,84,177,16,3041,-1701,89,81,178,17,-2709,2567,112,87,143,17,-1829,1224,165,59,146,0,-2173,1425,98,96,177,3,-1917,1861,101,82,146,7,3115,2129,80,76,157,1,209,-1481,97,71,0,18,826,2025,117,72,173,19,39,-879,112,79,175,3,3570,-88,107,78,87,9,865,332,86,83,0,9,-53,-2146,138,63,79,18,3459,501,101,84,164,16,-1007,-2044,92,72,162,3,1911,3410,90,84,45,2,1915,-215,109,74,176,0,2362,-2013,83,68,84,18,-760,-3036,114,64,73,12,-1374,2946,164,49,82,7,2561,-2677,77,53,90,13,-2706,60,86,85,73,7,1644,2233,130,54,137,7,-1756,-1260,118,53,0,19,-12,-2410,78,60,86,1,52,-2412,90,74,76,17,1020,-658,122,53,72,3,1124,-552,93,76,66,3,962,1508,85,77,161,19,-2769,-644,133,41,90,2,-1505,-274,118,59,90,7,2119,-568,82,82,166,2,1407,-1722,84,69,160,3,2147,-1169,92,60,162,1,-1418,-2501,127,52,86,9,-1777,-2758,116,54,158,19,3244,1826,100,44,145,18,-89,-3168,115,35,0,5,-706,2750,92,53,0,1,1784,-2686,75,65,18,18,3100,-1812,79,61,171,18,-935,2992,77,41,90,3,-2614,-867,84,66,8,9,-953,2862,81,67,84,3,-929,1681,65,59,0,6,339,1993,71,64,13,19,2688,-2818,74,53,90,9,-2204,-156,103,49,81,7,-1214,3337,74,60,67,12,-1700,-1068,59,53,90,19,2126,-1120,93,48,159,15,-1704,101,88,57,121,1,-595,-3144,84,57,79,2,-1911,-1248,77,44,90,19,-2691,1697,74,53,151,18,1544,-2943,89,44,90,19,1774,-2270,77,62,90,11,-410,3870,76,57,114,2,-374,-1359,69,66,86,9,2288,-1791,68,65,174,3,-1744,-1781,77,55,146,2,75,3189,68,65,90,12,344,-2953,73,56,135,11,-1888,-2756,76,52,167,18,-937,1458,68,50,90,6,698,3552,71,56,0,19,3184,-2138,65,56,0,17,1229,-1005,68,51,147,10,486,-834,62,55,69,6,-724,3521,69,51,104,10,2171,-1271,59,57,63,13,1135,3446,72,48,58,2,2930,2257,100,35,0,12,335,2381,71,47,0,14,-2769,-1856,83,41,90,7,3937,22,151,109,93,5,3819,-333,151,109,0,5,3630,-1396,151,109,87,17,3548,-1537,151,109,87,17,3489,-1006,151,109,12,5,3477,-1230,151,109,90,11,3453,-486,151,109,174,0,3359,-947,151,109,99,5,3335,-1656,151,109,177,17,3323,93,151,109,159,5,3311,1605,151,109,66,17,3205,-1974,151,109,177,17,3134,1534,151,109,165,5,3122,-722,151,109,177,4,3111,1664,151,109,159,11,3063,1983,151,109,63,0,3051,-841,151,109,171,11,3016,-994,151,109,168,5,3004,-604,151,109,0,17,2922,2349,151,109,165,17,2827,-380,151,109,165,17,2792,-2577,151,109,3,17,2768,-652,151,109,168,17,2744,1203,151,109,165,0,2744,-1431,151,109,6,15,2638,2408,151,109,159,5,2603,-474,151,109,78,17,2591,152,151,109,159,18,2520,-2423,151,109,90,5,2496,-1927,151,109,87,17,2461,-1171,151,109,84,0,2402,-155,151,109,162,0,2355,-805,151,109,87,11,2284,-451,151,109,168,11,2154,2845,151,109,66,19,2095,-73,151,109,162,18,2083,518,151,109,66,9,2083,-2849,151,109,153,0,2012,3246,151,109,150,0,2e3,-687,151,109,159,0,1941,2620,151,109,153,11,1941,-2317,151,109,99,11,1894,-2919,151,109,66,17,1847,2219,151,109,54,5,1847,-1880,151,109,66,17,1799,-3002,151,109,72,17,1706,-580,151,109,69,1,1669,-1384,151,109,75,0,1587,2349,151,109,144,10,1540,-2636,151,109,6,17,1528,3435,151,109,162,11,1528,2821,151,109,156,0,1492,2254,151,109,54,0,1457,2065,151,109,147,17,1421,81,151,109,69,9,1351,3294,151,109,153,17,1339,778,151,109,84,0,1327,2420,151,109,153,0,1292,2266,151,109,150,11,1209,1947,151,109,141,17,1197,2384,151,109,60,17,1185,3305,151,109,75,17,1185,-2837,151,109,138,0,1150,45,151,109,66,10,1138,-2329,151,109,168,7,1079,2585,151,109,159,0,1079,2361,151,109,63,5,1079,199,151,109,153,9,984,2254,151,109,147,17,949,163,151,109,66,9,949,-2258,151,109,81,9,925,3459,151,109,63,11,902,2715,151,109,66,17,878,-1974,151,109,84,9,854,3636,151,109,174,17,854,1841,151,109,168,5,843,2325,151,109,63,0,736,3093,151,109,165,17,665,-770,151,109,75,17,465,-1573,151,109,78,17,370,-1963,151,109,78,17,299,-3073,151,109,144,11,264,-2069,151,109,165,17,240,2242,151,109,96,17,228,1853,151,109,27,12,217,2065,151,109,90,17,87,1983,151,109,90,0,51,2597,151,109,102,10,-43,1616,151,109,63,10,-55,3069,151,109,93,17,-55,2880,151,109,9,17,-91,2195,151,109,84,11,-102,2691,151,109,3,17,-173,-994,151,109,174,5,-315,1817,151,109,177,17,-386,-2270,151,109,84,17,-398,3695,151,109,15,17,-398,2845,151,109,177,17,-409,1534,151,109,84,17,-445,1923,151,109,177,17,-457,-2624,151,109,87,11,-657,2550,151,109,171,11,-717,-1904,151,109,81,7,-739,-1466,151,109,84,1,-881,-1419,151,109,168,1,-917,-2943,151,109,168,5,-929,3483,151,109,78,17,-976,1581,151,109,0,17,-1035,-3073,151,109,78,11,-1059,-1526,151,109,78,0,-1106,1805,151,109,174,7,-1118,2242,151,109,168,5,-1154,-2955,151,109,171,5,-1154,-3097,151,109,81,11,-1201,-2754,151,109,75,9,-1248,-734,151,109,96,11,-1260,-876,151,109,177,11,-1295,-994,151,109,9,11,-1390,-262,151,109,81,9,-1390,-2317,151,109,78,17,-1413,-1939,151,109,84,17,-1437,2372,151,109,168,11,-1449,-1112,151,109,3,0,-1590,-143,151,109,84,18,-1626,-2223,151,109,87,7,-1638,1687,151,109,72,17,-1650,3435,151,109,168,11,-1650,-2884,151,109,87,18,-1697,1817,151,109,162,7,-1709,2679,151,109,174,0,-1768,-2081,151,109,78,5,-1814,3117,151,109,81,3,-1815,-734,151,109,168,0,-1862,-3061,151,109,78,17,-1885,778,151,109,108,1,-1898,3258,151,109,171,19,-1921,-2258,151,109,168,17,-1992,1227,151,109,153,17,-2004,3093,151,109,78,17,-2027,2432,151,109,66,6,-2110,-2412,151,109,72,11,-2145,2397,151,109,66,6,-2239,2290,151,109,153,6,-2264,-344,151,109,165,11,-2264,-1077,151,109,177,17,-2276,-1219,151,109,90,0,-2288,-1384,151,109,87,19,-2358,-2352,151,109,159,5,-2370,-203,151,109,174,7,-2405,2385,151,109,54,6,-2406,-510,151,109,78,7,-2417,-699,151,109,75,7,-2429,2750,151,109,150,17,-2477,-37,151,109,81,7,-2524,2987,151,109,69,11,-2524,-1620,151,109,87,5,-2559,801,151,109,156,19,-2559,152,151,109,168,17,-2559,-663,151,109,81,7,-2583,-2813,151,109,171,7,-2618,-1053,151,109,81,17,-2630,-415,151,109,171,11,-1661,849,151,109,132,12,-2381,2231,151,109,153,6,-2618,577,151,109,153,0,193,-2234,151,109,75,17,-31,3825,151,109,102,17,3312,318,151,109,66,3,1292,-2553,151,109,81,17,819,3754,151,109,168,17,725,3400,151,109,168,0,264,3424,151,109,177,11,-1095,2880,151,109,78,17,1516,270,151,109,156,5,1020,-2943,151,109,54,17,-1921,-2447,151,109,168,11,-279,2089,151,109,162,11,-409,-2045,151,109,78,11,-1532,2738,151,109,78,11,1457,2927,151,109,159,0,1103,-1679,151,109,78,17,512,-2471,151,109,0,17,311,3010,151,109,84,17,-2524,1534,151,109,60,11,1055,-1892,151,109,75,17,760,-2553,151,109,93,17,-1047,-2766,151,109,75,17,3666,837,151,109,66,5,1587,1983,151,109,144,9,1055,1593,151,109,63,0,2425,69,151,109,69,5,1528,2656,151,109,63,4,1907,-911,151,109,60,3,-2523,2314,151,109,57,6,-504,2042,151,109,177,17,2402,2833,151,109,57,17,-2075,-155,151,109,171,7,1658,1061,151,109,78,0,1528,-1065,151,109,69,10,394,-2577,151,109,78,11,-126,3577,151,109,12,17,-539,-2246,151,109,81,0,2933,-2293,151,109,87,0,2969,-1301,151,109,165,5,996,-970,151,109,75,0,3784,-923,151,109,78,0,1504,-2116,151,109,87,17,3193,2278,151,109,168,10,1941,2361,151,109,54,5,1292,2892,151,109,159,14,-2110,1853,151,109,165,17,-2441,-2565,151,109,159,17,-952,-639,151,109,39,1,1929,3069,151,109,54,10,-1118,2396,151,109,75,0,902,1227,151,109,135,15,1032,-1289,151,109,165,0,-1957,-545,151,109,165,17,-609,1688,151,109,90,13,2650,1463,151,109,162,0,63,-1915,151,109,159,5,1729,3176,151,109,51,19,2177,-864,151,109,81,17,3642,364,151,109,159,17,3819,364,127,92,171,17,3701,-510,127,92,171,11,3642,-262,127,92,90,17,3453,1380,127,92,63,17,3406,1888,127,92,66,17,3276,-640,127,92,177,5,3230,483,127,92,66,3,3217,1404,127,92,171,2,3205,-2305,127,92,0,7,3181,1227,127,92,75,9,3158,-1679,127,92,90,11,3122,-1089,127,92,171,5,3028,1817,127,92,156,19,3028,1156,127,92,75,17,3016,-1514,127,92,84,17,2969,-333,127,92,159,11,2768,2538,127,92,162,11,2626,2656,127,92,60,0,2567,884,127,92,75,5,2556,-1714,127,92,90,6,2508,-2565,127,92,87,5,2461,-321,127,92,168,17,2449,518,127,92,72,17,2449,-1597,127,92,93,17,2449,-2116,127,92,168,17,2414,2479,127,92,57,5,2343,-37,127,92,72,11,2284,-1348,127,92,171,8,2036,-1006,127,92,159,11,1811,2868,127,92,51,5,1811,-2364,127,92,9,11,1681,-2730,127,92,105,5,1622,-2837,127,92,12,5,1599,-1560,127,92,75,3,1516,-1774,127,92,168,17,1457,-2341,127,92,87,7,1410,1002,127,92,165,0,1410,-2471,127,92,87,17,1398,1923,127,92,54,11,1363,-1549,127,92,177,3,1339,-2860,127,92,54,17,1327,2136,127,92,54,11,1292,2679,127,92,153,5,1292,1841,127,92,144,0,1292,624,127,92,171,15,1197,1687,127,92,147,17,1162,2798,127,92,159,11,1126,-1514,127,92,0,11,925,2112,127,92,57,11,819,-1774,127,92,171,11,795,2183,127,92,159,5,784,-1443,127,92,174,11,748,2939,127,92,66,4,748,-2801,127,92,57,16,606,-1431,127,92,174,7,512,2738,127,92,78,11,453,2868,127,92,75,11,441,2183,127,92,0,11,347,-911,127,92,78,19,287,3624,127,92,9,5,217,-1608,127,92,87,11,205,-1845,127,92,165,16,169,-2530,127,92,75,11,51,2219,127,92,90,17,-102,-2293,127,92,90,7,-161,3128,127,92,87,17,-161,-1868,127,92,168,7,-244,2727,127,92,90,17,-256,3672,127,92,12,17,-256,2490,127,92,90,11,-303,-1006,127,92,84,15,-327,3140,127,92,87,0,-433,1675,127,92,90,17,-457,-1703,127,92,171,17,-492,2172,127,92,3,17,-504,3140,127,92,87,0,-516,-2778,127,92,87,17,-575,-1537,127,92,81,17,-752,-2116,127,92,84,11,-929,3294,127,92,87,11,-953,-1726,127,92,174,17,-976,2338,127,92,81,3,-1189,-2282,127,92,81,5,-1224,3128,127,92,84,11,-1354,-1655,127,92,60,1,-1390,1758,127,92,162,17,-1413,2231,127,92,78,7,-1425,3235,127,92,69,17,-1543,-1998,127,92,84,5,-1579,-1100,127,92,90,5,-1721,-1183,127,92,0,9,-1780,-581,127,92,81,10,-1780,-2364,127,92,90,17,-1803,-888,127,92,162,0,-1874,175,127,92,6,17,-1874,-1372,127,92,141,11,-1910,-1053,127,92,81,17,-1945,-2140,127,92,159,5,-1957,1628,127,92,165,11,-2099,2786,127,92,72,17,-2264,1652,127,92,165,17,-2288,2703,127,92,150,7,-2323,3022,127,92,69,7,-2394,-864,127,92,81,17,-2417,-2022,127,92,156,7,-2417,-2742,127,92,171,7,-2429,1723,127,92,174,17,-2441,-2990,127,92,162,7,-2465,-1242,127,92,87,11,-2477,-1396,127,92,87,17,-2559,-2093,127,92,153,7,-2666,-746,127,92,84,7,-2689,-2518,127,92,72,17,-2701,754,127,92,153,7,2803,2219,127,92,72,0,-657,3152,127,92,99,10,-1473,2987,127,92,81,11,2060,-1230,127,92,69,3,1421,-1915,127,92,81,7,1221,-923,127,92,63,1,1173,2207,127,92,54,17,1941,-120,127,92,162,11,-2713,-1443,127,92,177,17,2992,-2506,127,92,87,2,2862,-215,127,92,63,11,2047,2550,127,92,150,0,1091,1758,127,92,147,7,984,3802,127,92,171,7,902,-2400,127,92,168,11,3513,1747,127,92,69,3,3230,188,127,92,156,1,866,3317,127,92,159,17,429,1699,127,92,153,7,2898,1475,127,92,63,0,1847,2514,127,92,60,11,606,3707,127,92,0,11,-1650,-2577,127,92,72,17,-1886,-2648,127,92,78,0,-2158,-37,127,92,171,7,1587,-1927,127,92,69,5,-2713,-203,127,92,168,7,-468,-1915,127,92,168,14,-1236,2987,127,92,87,11,-2205,1545,127,92,75,17,3807,22,127,92,3,11,2874,-498,127,92,171,17,1610,778,127,92,81,0,-976,2526,127,92,78,10,-1780,-2908,127,92,174,7,1055,1923,127,92,60,17,-244,1959,127,92,174,2,-1319,-2530,127,92,165,9,3394,-1396,127,92,177,11,1811,-781,127,92,60,1,-1898,34,127,92,174,11,-173,-2034,127,92,165,17,-1366,1286,127,92,69,2,-1768,955,127,92,105,18,819,-1266,127,92,81,17,1221,-711,127,92,72,17,169,-2825,127,92,153,11,-2606,-85,127,92,81,17,1776,3294,127,92,54,14,3559,1557,127,92,60,0,1693,2656,127,92,150,0,63,-1207,127,92,87,0,-1024,1451,127,92,93,0,-1130,1675,127,92,171,5,-2654,2042,127,92,63,17,-1768,1959,127,92,153,7,1327,1699,127,92,54,5,358,3778,127,92,99,17,63,-2175,127,92,81,17,-870,-3108,127,92,168,17,-657,-2329,127,92,168,0,2544,2573,127,92,57,0,-1579,2006,127,92,162,9,-1650,2927,127,92,81,11,-1744,2561,127,92,171,5,-1768,2160,127,92,51,5,-1071,-911,127,92,162,5,854,-2140,127,92,174,15,-1118,3766,127,92,9,17,2721,2065,127,92,150,0,3914,258,103,80,168,17,3843,-722,103,80,72,19,3489,-1738,103,80,84,17,3323,1463,103,80,81,7,3311,-1786,103,80,0,15,3311,-2093,103,80,0,11,2981,-2128,103,80,78,2,2933,-1112,103,80,168,0,2922,1888,103,80,63,10,2910,-1431,103,80,87,0,2874,955,103,80,78,5,2851,-1998,103,80,78,5,2803,-2400,103,80,84,17,2803,-2754,103,80,96,9,2792,2408,103,80,72,17,2768,2715,103,80,159,9,2768,-1112,103,80,171,4,2709,-226,103,80,162,17,2709,-2671,103,80,6,17,2697,1297,103,80,162,17,2674,-2471,103,80,3,17,2638,1770,103,80,66,10,2638,-805,103,80,177,5,2603,-297,103,80,78,17,2544,2290,103,80,153,10,2496,-1041,103,80,0,10,2355,459,103,80,162,11,2307,3081,103,80,150,2,2095,-2967,103,80,147,7,1953,187,103,80,153,11,1941,-1998,103,80,48,18,1835,-1526,103,80,75,3,1835,-2801,103,80,72,17,1823,-392,103,80,69,17,1799,2349,103,80,54,5,1776,-2577,103,80,3,19,1693,3412,103,80,66,0,1681,2538,103,80,150,0,1575,-1230,103,80,72,5,1563,-1431,103,80,165,0,1551,1026,103,80,168,15,1528,589,103,80,84,4,1339,3164,103,80,72,11,1303,-1750,103,80,162,17,1244,305,103,80,60,5,1232,3176,103,80,162,5,1209,3518,103,80,156,17,1185,-1998,103,80,75,11,1114,-1053,103,80,156,17,1067,-1159,103,80,63,19,984,1404,103,80,150,0,902,-1159,103,80,78,11,866,2975,103,80,72,11,819,93,103,80,69,5,784,2455,103,80,66,0,595,1829,103,80,84,1,595,1640,103,80,69,3,583,-2577,103,80,177,16,547,-2152,103,80,87,7,536,-1041,103,80,156,0,476,-1431,103,80,171,7,429,-2979,103,80,147,17,417,2644,103,80,84,17,370,1841,103,80,63,17,335,-1408,103,80,87,17,335,-1644,103,80,87,17,323,2101,103,80,93,17,299,-2730,103,80,63,17,276,3223,103,80,78,0,110,2337,103,80,96,0,-20,1959,103,80,90,12,-31,3211,103,80,0,0,-102,-1408,103,80,84,7,-209,-616,103,80,27,4,-220,3459,103,80,96,17,-232,3294,103,80,177,5,-256,3884,103,80,12,10,-315,-2459,103,80,87,0,-339,-1809,103,80,171,17,-339,-2730,103,80,174,17,-374,2301,103,80,174,17,-445,1805,103,80,87,7,-539,3459,103,80,96,11,-551,2396,103,80,87,12,-551,1439,103,80,87,3,-622,-1089,103,80,81,5,-646,2254,103,80,177,0,-693,2963,103,80,3,5,-693,2868,103,80,87,13,-776,-1691,103,80,84,7,-1e3,-1278,103,80,75,5,-1047,2112,103,80,84,17,-1059,3270,103,80,81,17,-1095,1983,103,80,93,17,-1213,2809,103,80,69,11,-1236,2172,103,80,165,17,-1248,2502,103,80,162,17,-1248,1829,103,80,165,11,-1331,-1809,103,80,72,10,-1354,-722,103,80,99,17,-1449,2845,103,80,78,17,-1473,-2766,103,80,75,19,-1567,10,103,80,0,11,-1591,-262,103,80,177,1,-1638,-2412,103,80,87,7,-1827,1392,103,80,147,9,-1839,1770,103,80,159,17,-1933,-1774,103,80,63,3,-2004,-2612,103,80,78,1,-2063,-2530,103,80,168,7,-2075,2904,103,80,165,11,-2122,1286,103,80,162,0,-2228,447,103,80,0,17,-2252,1864,103,80,165,7,-2264,-2683,103,80,78,17,-2299,-652,103,80,75,11,-2358,1498,103,80,165,7,-2488,-297,103,80,174,7,-2500,-2352,103,80,156,7,-2547,2821,103,80,57,10,-2595,-2435,103,80,69,11,-2725,-2825,103,80,174,7,3807,199,103,80,156,7,3099,2396,103,80,165,11,1811,2750,103,80,147,17,1788,1983,103,80,147,0,1445,-1171,103,80,66,11,-2158,128,103,80,81,7,-2417,-1526,103,80,87,15,2213,34,103,80,66,8,2e3,-1880,103,80,69,18,1421,-49,103,80,162,19,1232,-2423,103,80,78,7,-1248,-1963,103,80,171,10,-1945,2679,103,80,75,17,-2099,2030,103,80,66,7,914,1699,103,80,72,17,465,-1207,103,80,171,0,-598,-1927,103,80,81,17,-2028,-463,103,80,165,0,-2299,-1986,103,80,69,5,3512,423,103,80,162,16,3406,-1963,103,80,3,10,2520,2998,103,80,159,14,1693,2136,103,80,54,4,1055,-2813,103,80,144,7,-1307,1132,103,80,66,2,-1910,3365,103,80,168,15,3170,-947,103,80,177,5,1811,-533,103,80,72,5,1374,-2742,103,80,144,17,1150,2502,103,80,153,17,831,-2282,103,80,171,9,217,-1301,103,80,174,5,-480,2656,103,80,93,11,-1236,1463,103,80,0,17,-1673,-533,103,80,9,10,2567,-947,103,80,0,11,1244,-2943,103,80,147,7,1008,293,103,80,66,9,-811,-2010,103,80,171,7,3689,258,103,80,54,17,3300,2018,103,80,57,1,2059,-2163,103,80,93,0,654,-1915,103,80,177,17,-1626,2325,103,80,165,7,2532,-1289,103,80,171,17,1221,-1632,103,80,75,11,-2063,-2187,103,80,159,5,-2583,-1455,103,80,177,7,-1791,3459,103,80,165,17,-2725,152,103,80,168,9,654,-1195,103,80,171,17,-1957,2183,103,80,147,17,276,2609,103,80,99,11,-126,-1183,103,80,84,10,2626,-1526,103,80,6,5,1327,-1112,103,80,156,0,-303,1416,103,80,72,17,-1189,-2069,103,80,165,9,-1602,-1230,103,80,81,15,3630,-392,103,80,87,0,3311,943,103,80,150,2,2744,-533,103,80,168,17,488,-3061,103,80,147,17,-2063,104,103,80,84,0,3087,-2045,103,80,78,7,-1496,-2152,103,80,174,17,2626,-120,103,80,69,0,713,3282,103,80,75,0,1386,211,103,80,66,15,-457,3400,103,80,87,0,-2110,1581,103,80,72,11,795,-1136,103,80,78,10,-445,2431,103,80,90,17,-1437,1900,103,80,78,7,-2181,-2305,103,80,153,17,-339,-1915,103,80,171,7,-2299,2845,103,80,159,0,984,3270,103,80,72,0,3429,1593,103,80,66,7,-2713,-1561,103,80,87,11,-2039,-2825,103,80,165,11,2047,-2423,103,80,0,0,-150,2585,103,80,0,17,-1945,1392,103,80,66,9,-1496,-2589,103,80,162,18,3111,778,103,80,156,0,-1969,-3108,103,80,75,11,358,2290,103,80,6,5,-1780,2916,103,80,165,0,1114,3743,103,80,177,18,169,2668,103,80,102,17,2071,317,103,80,66,0,-1201,2053,103,80,87,0,2874,1227,103,80,78,5,3787,-235,86,68,0,11,3586,663,86,68,84,19,3527,757,86,68,150,10,3515,-1428,86,68,177,17,3456,-672,86,68,174,19,3456,-1605,86,68,84,17,3421,-129,86,68,162,2,3409,13,86,68,72,13,3373,-401,86,68,168,0,3314,-23,86,68,72,3,3243,-519,86,68,81,17,3114,1383,86,68,75,2,3043,-1393,86,68,81,18,2995,1619,86,68,69,5,2995,1029,86,68,78,0,2984,2080,86,68,159,17,2972,-696,86,68,0,11,2913,2493,86,68,162,0,2783,1442,86,68,69,0,2736,166,86,68,66,3,2736,-93,86,68,69,5,2724,-1912,86,68,168,5,2700,-11,86,68,159,0,2688,2210,86,68,69,5,2641,-590,86,68,171,17,2641,-2243,86,68,78,9,2617,-1062,86,68,90,5,2617,-2550,86,68,3,5,2558,-719,86,68,0,5,2428,-1771,86,68,90,0,2346,-1227,86,68,84,8,2145,-2562,86,68,81,11,1720,2423,86,68,57,10,1696,-1594,86,68,78,12,1672,946,86,68,171,5,1637,-1723,86,68,75,4,1637,-3094,86,68,87,5,1625,663,86,68,81,9,1590,2482,86,68,150,7,1590,887,86,68,171,0,1495,-2728,86,68,9,17,1483,-2846,86,68,6,0,1472,-2964,86,68,177,17,1424,2163,86,68,144,17,1342,-649,86,68,69,1,1330,3616,86,68,171,11,1330,-3082,86,68,162,0,1283,3450,86,68,63,11,1283,155,86,68,153,17,1271,1596,86,68,54,11,1129,-719,86,68,75,11,1117,-956,86,68,69,17,1105,2033,86,68,51,0,1105,-2125,86,68,168,10,1082,1359,86,68,144,5,1046,3367,86,68,72,17,1023,2671,86,68,159,15,987,-1629,86,68,90,0,940,2600,86,68,159,17,869,1454,86,68,174,15,857,-23,86,68,159,14,857,-1582,86,68,0,0,751,1359,86,68,111,5,727,-1546,86,68,84,5,727,-1664,86,68,81,17,727,-3117,86,68,153,17,633,3013,86,68,72,17,621,3214,86,68,72,17,621,-2007,86,68,84,5,586,3438,86,68,81,11,527,-2834,86,68,57,17,515,-1912,86,68,84,11,420,3001,86,68,171,17,397,-790,86,68,162,9,373,-1286,86,68,84,15,349,2883,86,68,84,7,349,-2149,86,68,75,11,326,-2468,86,68,81,7,290,3923,86,68,3,11,220,3320,86,68,171,11,184,-838,86,68,168,10,184,-1145,86,68,87,3,172,-1393,86,68,0,0,149,-2420,86,68,75,11,113,2115,86,68,90,7,66,-2668,86,68,162,17,-64,-968,86,68,84,5,-123,-2172,86,68,78,11,-147,-2763,86,68,78,17,-158,2789,86,68,3,17,-158,1607,86,68,162,17,-206,-3129,86,68,75,13,-217,1525,86,68,72,15,-336,3545,86,68,6,17,-336,-1286,86,68,174,11,-383,2647,86,68,0,0,-477,3592,86,68,102,17,-477,2304,86,68,84,17,-501,-2976,86,68,81,0,-513,2919,86,68,87,17,-536,3285,86,68,90,11,-666,1348,86,68,177,3,-702,-2432,86,68,78,7,-725,3781,86,68,18,13,-796,-2928,86,68,72,2,-820,-1818,86,68,81,17,-844,-1912,86,68,171,7,-855,-708,86,68,135,1,-973,2753,86,68,174,5,-997,1974,86,68,87,0,-1009,1348,86,68,9,5,-1080,2552,86,68,60,19,-1103,-2444,86,68,162,18,-1162,-1511,86,68,78,11,-1257,2659,86,68,69,11,-1257,-3046,86,68,81,5,-1269,-2361,86,68,168,17,-1304,2576,86,68,75,11,-1399,2600,86,68,171,17,-1410,1489,86,68,174,10,-1422,3119,86,68,75,7,-1422,2021,86,68,75,10,-1446,426,86,68,111,12,-1505,-2468,86,68,165,7,-1647,2139,86,68,159,19,-1694,3214,86,68,159,17,-1729,1572,86,68,162,17,-1729,-2657,86,68,72,17,-1836,-1735,86,68,60,15,-1977,-2987,86,68,75,11,-2013,3238,86,68,81,9,-2025,214,86,68,177,9,-2119,1194,86,68,156,7,-2155,-1038,86,68,87,17,-2166,-1464,86,68,84,0,-2202,-2468,86,68,159,7,-2214,1182,86,68,63,0,-2226,1997,86,68,69,17,-2296,1950,86,68,159,7,-2403,2576,86,68,51,6,-2415,391,86,68,81,18,-2426,1879,86,68,72,13,-2438,1596,86,68,78,17,-2438,603,86,68,69,7,-2497,-176,86,68,174,17,-2497,-2905,86,68,78,7,-2698,-1346,86,68,87,11,-2710,2245,86,68,153,11,-2710,-1121,86,68,84,7,-2722,2671,86,68,144,17,-2722,-2220,86,68,159,15,-2733,1796,86,68,72,17,2925,1714,86,68,63,1,2641,-2031,86,68,75,0,2617,-1216,86,68,171,11,2499,2718,86,68,60,17,1720,568,86,68,75,2,810,2659,86,68,147,17,231,-2917,86,68,57,5,-182,2163,86,68,78,17,-288,-1582,86,68,174,7,-678,3639,86,68,105,4,-1151,-542,86,68,72,12,-1316,1690,86,68,165,11,-2355,-1641,86,68,87,15,-2604,2919,86,68,66,17,3704,-684,86,68,75,17,2086,2942,86,68,159,9,1767,-1357,86,68,75,3,-395,-2917,86,68,177,11,-1233,-2645,86,68,162,7,-2226,2635,86,68,150,7,3007,698,86,68,153,4,2298,-979,86,68,93,15,1897,-2645,86,68,174,17,1271,899,86,68,81,11,-1836,1643,86,68,162,17,-2190,-3117,86,68,72,7,3137,-625,86,68,177,5,2960,-1794,86,68,78,17,2795,-755,86,68,81,5,1082,1466,86,68,57,17,916,-2999,86,68,51,11,-1316,-1086,86,68,15,0,-1529,3143,86,68,75,17,-2166,1088,86,68,153,7,3291,1726,86,68,153,0,2783,1619,86,68,153,0,1672,-2621,86,68,9,17,1330,2021,86,68,147,0,1294,-802,86,68,156,2,692,2824,86,68,150,4,-182,-1369,86,68,84,13,-477,-2373,86,68,84,7,-1481,-1806,86,68,99,10,-1670,1501,86,68,78,0,-1812,-2220,86,68,81,7,-2403,-389,86,68,171,7,-2604,-1346,86,68,0,5,3539,72,86,68,78,15,-347,3001,86,68,93,10,-2344,-2456,86,68,66,15,-2698,-2704,86,68,174,17,-52,-1983,86,68,165,17,-2214,2942,86,68,75,17,1483,674,86,68,171,2,727,1111,86,68,15,5,-347,2529,86,68,87,17,-938,2115,86,68,174,5,-1966,-1452,86,68,150,17,-2155,-282,86,68,78,7,3102,-2172,86,68,174,17,2676,84,86,68,156,3,822,1938,86,68,174,11,-277,2942,86,68,96,7,-430,-1286,86,68,174,11,-572,3887,86,68,24,11,1814,615,86,68,78,17,397,-3117,86,68,147,11,-2285,3143,86,68,162,7,-2639,1844,86,68,81,17,1094,3521,86,68,159,5,-2107,3037,86,68,165,0,54,-1015,86,68,87,5,-678,-2527,86,68,171,7,2523,-625,86,68,177,10,1176,1489,86,68,57,1,822,1123,86,68,105,0,2865,2671,86,68,78,14,1944,2730,86,68,147,11,1058,2151,86,68,54,0,-2615,2222,86,68,60,11,-147,1442,86,68,153,5,2192,-1038,86,68,177,17,-17,2056,86,68,0,5,857,-2550,86,68,84,7,-1588,-743,86,68,6,5,-1222,2316,86,68,168,9,2263,-1251,86,68,81,9,1389,-2113,86,68,90,17,2995,-471,86,68,84,0,2039,-2739,86,68,168,9,1413,603,86,68,81,5,78,2706,86,68,12,14,-1505,-2255,86,68,81,7,-371,2174,86,68,57,10,-28,-1783,86,68,162,17,-584,-2125,86,68,81,17,-2226,-1912,86,68,159,11,-2107,3297,86,68,0,5,1224,-1145,86,68,63,5,-312,-1204,86,68,84,9,3828,503,74,53,78,1,3805,-418,74,53,177,10,3710,609,74,53,84,18,3675,668,74,53,177,1,3639,-1269,74,53,90,17,3616,172,74,53,159,10,3604,-1021,74,53,9,5,3556,1401,74,53,54,7,3533,-1340,74,53,177,11,3521,-1115,74,53,96,5,3497,1637,74,53,156,17,3474,-572,74,53,177,13,3474,-855,74,53,84,5,3438,-1481,74,53,87,17,3415,1011,74,53,54,2,3403,-595,74,53,84,6,3356,-182,74,53,72,2,3356,-1316,74,53,87,17,3344,-1056,74,53,12,5,3332,1838,74,53,63,14,3332,-111,74,53,162,13,3297,-217,74,53,72,3,3273,-903,74,53,90,5,3261,-135,74,53,72,13,3249,-430,74,53,168,11,3238,1956,74,53,57,2,3214,-1777,74,53,177,19,3178,1897,74,53,150,12,3131,1850,74,53,63,1,3072,-1611,74,53,90,17,3025,-2355,74,53,87,3,3001,2204,74,53,165,9,2966,-135,74,53,153,2,2930,1318,74,53,165,10,2930,-796,74,53,174,4,2930,-2403,74,53,177,5,2919,-1623,74,53,78,7,2907,-1221,74,53,165,11,2883,1791,74,53,60,1,2871,-867,74,53,81,4,2860,2582,74,53,75,11,2765,-1718,74,53,78,18,2718,-406,74,53,78,17,2718,-1812,74,53,78,11,2671,1649,74,53,66,5,2600,-2781,74,53,87,17,2588,609,74,53,159,7,2588,-2119,74,53,78,0,2564,-2225,74,53,168,10,2529,-2745,74,53,174,15,2458,-442,74,53,168,5,2446,-548,74,53,84,7,2434,2617,74,53,60,0,2422,2960,74,53,60,14,2387,-1328,74,53,84,1,2293,78,74,53,156,11,2281,-1068,74,53,90,15,2281,-1647,74,53,177,1,2257,598,74,53,159,5,2234,373,74,53,156,0,2210,-2899,74,53,66,5,2198,-147,74,53,75,3,2186,562,74,53,66,10,2186,-2745,74,53,75,5,2163,-2639,74,53,171,11,2115,-2355,74,53,87,4,2104,-206,74,53,165,0,2080,-784,74,53,69,19,2068,-2627,74,53,171,1,2033,-1966,74,53,168,1,1997,-1103,74,53,69,3,1997,-2615,74,53,84,19,1985,290,74,53,63,11,1974,3338,74,53,57,11,1962,-808,74,53,57,19,1926,-2426,74,53,6,17,1915,279,74,53,156,17,1903,3196,74,53,57,17,1903,2806,74,53,54,5,1856,-1635,74,53,168,10,1844,3362,74,53,51,0,1808,3090,74,53,138,9,1808,-300,74,53,159,4,1761,1212,74,53,168,4,1749,-2887,74,53,72,11,1737,-702,74,53,60,14,1726,2960,74,53,51,5,1726,-1269,74,53,78,4,1714,-3041,74,53,171,17,1643,1176,74,53,165,15,1643,-1127,74,53,75,5,1607,-466,74,53,162,5,1596,-2048,74,53,162,5,1584,2133,74,53,144,0,1560,3031,74,53,156,15,1537,149,74,53,159,17,1478,1105,74,53,72,11,1466,-1304,74,53,69,10,1442,-1422,74,53,72,10,1407,3621,74,53,84,5,1407,3480,74,53,63,0,1371,1602,74,53,144,11,1324,1519,74,53,54,5,1289,2570,74,53,150,7,1289,468,74,53,168,17,1265,-584,74,53,72,0,1253,739,74,53,84,7,1241,-2084,74,53,171,17,1194,-64,74,53,162,10,1182,243,74,53,150,5,1147,326,74,53,150,11,1147,-1221,74,53,57,18,1088,-1422,74,53,87,0,1005,1696,74,53,153,17,1005,-1718,74,53,78,17,993,-135,74,53,72,7,993,-1198,74,53,72,13,981,2818,74,53,66,0,981,-2001,74,53,78,0,958,3704,74,53,78,10,958,-2474,74,53,171,17,946,-1824,74,53,78,17,922,-595,74,53,165,15,922,-3123,74,53,51,10,863,-808,74,53,81,18,828,1743,74,53,168,5,733,3196,74,53,165,17,710,3621,74,53,0,0,686,-2863,74,53,57,17,674,-938,74,53,162,12,663,2925,74,53,66,3,639,-3123,74,53,60,11,627,3586,74,53,90,5,615,-1812,74,53,81,5,615,-2828,74,53,57,3,603,1743,74,53,168,1,603,1519,74,53,138,12,592,2039,74,53,0,12,568,-359,74,53,69,12,568,-1221,74,53,87,7,556,2511,74,53,177,17,544,-2048,74,53,84,7,521,2641,74,53,171,0,485,2275,74,53,90,17,485,-2296,74,53,174,7,438,-891,74,53,72,19,403,3669,74,53,96,11,391,-1009,74,53,168,6,391,-1080,74,53,84,18,379,2759,74,53,84,2,379,-2308,74,53,84,14,344,2535,74,53,93,17,344,-1729,74,53,177,11,332,-1151,74,53,177,2,320,-1529,74,53,87,7,273,3751,74,53,99,7,273,3125,74,53,78,11,273,1932,74,53,9,2,273,-1080,74,53,177,1,273,-1966,74,53,165,9,261,-950,74,53,84,3,261,-1151,74,53,87,3,225,2358,74,53,9,5,202,2747,74,53,9,11,178,-1056,74,53,87,1,166,-950,74,53,84,19,131,-1635,74,53,174,11,131,-2084,74,53,165,7,119,3645,74,53,15,11,84,-2556,74,53,165,7,1,-1363,74,53,87,14,-11,2369,74,53,87,17,-23,-1103,74,53,177,14,-93,1838,74,53,93,11,-141,3881,74,53,12,17,-141,2074,74,53,171,11,-141,1956,74,53,90,12,-153,3019,74,53,90,5,-200,-1753,74,53,81,17,-247,2298,74,53,0,17,-247,-1198,74,53,84,6,-247,-2781,74,53,171,17,-294,1554,74,53,81,0,-318,-2840,74,53,174,0,-330,3822,74,53,15,11,-377,-1056,74,53,81,18,-389,2039,74,53,78,9,-412,3173,74,53,87,0,-412,2747,74,53,90,5,-412,1306,74,53,174,5,-412,-1611,74,53,171,17,-436,-2733,74,53,177,11,-471,-1800,74,53,168,15,-483,-1115,74,53,81,18,-495,-1044,74,53,81,18,-495,-2875,74,53,174,17,-507,1578,74,53,93,7,-519,1330,74,53,84,1,-519,-1635,74,53,171,5,-542,2842,74,53,177,0,-554,2275,74,53,177,0,-554,1932,74,53,87,17,-578,-1741,74,53,78,17,-590,1318,74,53,177,3,-590,-2025,74,53,81,17,-625,-1210,74,53,171,1,-649,-2155,74,53,84,11,-660,1590,74,53,3,13,-672,1897,74,53,0,19,-684,3031,74,53,9,3,-684,-1647,74,53,84,17,-708,2452,74,53,171,5,-708,1779,74,53,0,19,-719,-1328,74,53,84,7,-719,-1788,74,53,171,17,-743,1354,74,53,90,3,-767,-3135,74,53,168,11,-779,-1599,74,53,84,7,-838,-1493,74,53,174,1,-849,-1718,74,53,84,7,-861,-1186,74,53,168,5,-885,-796,74,53,129,1,-908,3610,74,53,156,7,-920,1968,74,53,177,10,-920,1826,74,53,93,5,-956,2251,74,53,174,3,-1015,2948,74,53,84,17,-1015,1720,74,53,177,10,-1038,-1812,74,53,81,0,-1038,-2651,74,53,162,17,-1050,3007,74,53,171,7,-1074,-1918,74,53,78,1,-1121,-2603,74,53,159,13,-1133,3220,74,53,171,11,-1157,1389,74,53,93,5,-1227,1554,74,53,168,17,-1239,1011,74,53,144,2,-1251,-1777,74,53,72,2,-1251,-2875,74,53,81,14,-1310,184,74,53,27,18,-1322,3019,74,53,87,17,-1346,-383,74,53,87,9,-1346,-454,74,53,177,3,-1357,1873,74,53,75,17,-1369,-867,74,53,93,7,-1428,-1694,74,53,39,1,-1464,326,74,53,117,12,-1475,2452,74,53,165,17,-1487,1732,74,53,75,7,-1487,-182,74,53,171,9,-1499,2629,74,53,174,11,-1535,3326,74,53,162,17,-1605,1543,74,53,78,7,-1617,-997,74,53,0,0,-1653,54,74,53,120,11,-1653,-2001,74,53,87,2,-1724,-820,74,53,81,9,-1759,-3041,74,53,174,7,-1783,-2462,74,53,177,7,-1818,1058,74,53,105,12,-1853,-2107,74,53,72,5,-1865,1472,74,53,162,7,-1877,2712,74,53,75,10,-1889,-2922,74,53,165,7,-1936,-666,74,53,168,15,-1948,-430,74,53,75,7,-1972,-2745,74,53,75,7,-1983,2783,74,53,75,17,-1983,1507,74,53,165,17,-1995,-1836,74,53,66,13,-2054,-1446,74,53,156,5,-2078,-300,74,53,78,0,-2090,-938,74,53,81,0,-2090,-1765,74,53,72,7,-2090,-1895,74,53,69,10,-2149,-1127,74,53,90,17,-2149,-1800,74,53,72,7,-2149,-2214,74,53,66,10,-2231,42,74,53,81,17,-2255,2074,74,53,66,0,-2267,2169,74,53,66,0,-2267,196,74,53,168,15,-2267,-123,74,53,84,17,-2314,-466,74,53,168,17,-2350,-1907,74,53,156,15,-2361,-1221,74,53,87,7,-2373,-1056,74,53,87,7,-2385,716,74,53,69,11,-2397,-2651,74,53,78,7,-2420,3007,74,53,159,5,-2444,2062,74,53,66,17,-2456,1968,74,53,72,15,-2479,-595,74,53,75,7,-2491,385,74,53,81,1,-2515,66,74,53,171,15,-2515,-418,74,53,81,0,-2562,2110,74,53,150,7,-2598,-1221,74,53,87,19,-2621,-2603,74,53,168,7,-2657,-324,74,53,168,7,-2668,-619,74,53,174,17,-2680,-926,74,53,84,7,-2704,1011,74,53,84,10,-2716,-111,74,53,168,17,-2739,2145,74,53,66,17,-2739,1070,74,53,174,17,-2739,-430,74,53,81,11,-2739,-855,74,53,177,7,3580,562,74,53,84,1,3509,668,74,53,75,12,2883,78,74,53,63,3,2694,255,74,53,66,1,2541,2464,74,53,147,0,2529,-170,74,53,162,0,2127,-643,74,53,168,5,1997,2263,74,53,147,5,1832,-631,74,53,69,7,1478,2381,74,53,147,9,639,-1351,74,53,177,17,521,1743,74,53,75,0,355,-2804,74,53,63,11,-282,-1387,74,53,174,5,-1216,-631,74,53,171,5,-1535,1082,74,53,69,16,-1783,846,74,53,105,18,-2255,-206,74,53,81,7,-2267,-784,74,53,165,2,3887,-418,74,53,174,5,2399,-1848,74,53,0,17,2033,-584,74,53,168,10,1915,1035,74,53,165,0,1324,-1907,74,53,78,11,1241,-2686,74,53,63,17,1040,2464,74,53,156,17,792,-3017,74,53,144,11,674,-1115,74,53,165,0,556,-938,74,53,159,17,-306,-1718,74,53,171,11,-542,2558,74,53,90,17,-1405,3586,74,53,72,12,-2220,-2237,74,53,156,4,-2515,-2686,74,53,81,7,3568,834,74,53,54,5,3202,1720,74,53,63,17,2092,-1316,74,53,156,1,1785,704,74,53,78,0,1052,-572,74,53,72,2,970,1802,74,53,63,7,792,-2722,74,53,147,16,-1204,-2474,74,53,162,18,-1889,1543,74,53,165,19,3568,1672,74,53,156,13,2718,-324,74,53,168,4,2552,2771,74,53,150,0,2352,2724,74,53,150,5,1537,-2403,74,53,84,0,863,3551,74,53,171,17,-2397,-300,74,53,174,7,-2562,2428,74,53,144,6,3745,893,74,53,90,9,3072,2310,74,53,168,0,1938,-1021,74,53,66,3,934,-879,74,53,171,7,651,-2225,74,53,177,7,-814,-2391,74,53,162,0,-1558,1897,74,53,165,17,-1853,2617,74,53,168,18,-1972,137,74,53,87,0,3923,350,74,53,81,0,3840,-64,74,53,0,10,2493,-2273,74,53,171,5,2104,-2497,74,53,177,10,1005,2003,74,53,150,17,852,1365,74,53,30,10,710,-2674,74,53,72,7,-1109,-418,74,53,138,12,-2149,1743,74,53,75,0,3497,1483,74,53,153,0,3025,-1103,74,53,78,5,2257,2842,74,53,153,17,1218,1543,74,53,54,1,993,1294,74,53,48,2,-271,-2107,74,53,165,0,-1877,1271,74,53,141,9,-2728,-28,74,53,168,7,3403,-64,74,53,162,1,3285,1188,74,53,168,5,1135,-3017,74,53,48,17,922,-1292,74,53,78,12,816,-2875,74,53,147,16,-566,-1824,74,53,78,17,-2031,763,74,53,147,15,1466,1956,74,53,54,5,1371,-843,74,53,153,5,1064,-867,74,53,162,0,-1582,-3135,74,53,177,17,-1830,-1635,74,53,153,17,-1913,-926,74,53,162,17,-2373,2641,74,53,51,7,-2468,2877,74,53,69,7,-2527,633,74,53,66,7,3686,-76,74,53,90,10,2576,1637,74,53,69,0,1241,2121,74,53,51,17,710,-1777,74,53,171,11,-2373,-2828,74,53,81,7,-1310,2913,74,53,81,5,-1322,-2887,74,53,78,11,-2657,-2119,74,53,72,7,1903,409,74,53,156,9,1418,-950,74,53,63,0,698,-2001,74,53,90,7,-176,-1092,74,53,84,10,-1227,-477,74,53,165,2,-1712,-1009,74,53,177,15,-2066,1483,74,53,162,17,2706,-1198,74,53,171,5,1336,1094,74,53,72,2,462,-2225,74,53,81,17,2930,2169,74,53,72,0,-944,-1859,74,53,168,17,-1617,2830,74,53,168,11,2883,2121,74,53,66,17,2304,-1564,74,53,87,15,1371,-2320,74,53,87,17,1182,2617,74,53,66,14,556,-3123,74,53,150,7,3108,-1458,74,53,174,10,1407,-2013,74,53,177,17,1111,-1800,74,53,75,17,-412,3562,74,53,99,17,2104,3303,74,53,72,17,1525,3539,74,53,81,11,1289,999,74,53,168,11,-696,2039,74,53,0,2,-1605,3066,74,53,81,8,-1251,1932,74,53,78,10,2588,1554,74,53,162,0,-365,-2155,74,53,171,11,-1133,-1611,74,53,78,14,438,-2096,74,53,168,7,3937,-96,56,44,177,5,3914,140,56,44,78,7,3902,-533,56,44,174,4,3855,104,56,44,81,5,3713,22,56,44,90,0,3713,-285,56,44,93,0,3630,-1207,56,44,0,10,3583,-935,56,44,0,17,3548,-2,56,44,168,3,3536,-1644,56,44,177,17,3489,589,56,44,78,2,3441,-191,56,44,165,3,3406,1463,56,44,159,17,3370,-1502,56,44,177,11,3347,-1254,56,44,177,3,3335,223,56,44,156,1,3323,-1951,56,44,90,11,3240,1545,56,44,75,17,3146,-2234,56,44,0,17,3075,1073,56,44,165,11,3016,-2258,56,44,84,19,2992,-1892,56,44,78,11,2957,1994,56,44,66,17,2933,2632,56,44,75,5,2910,-2601,56,44,90,0,2827,2101,56,44,66,14,2815,-2199,56,44,3,0,2780,1983,56,44,150,12,2780,-1786,56,44,168,18,2768,1356,56,44,72,0,2733,-1337,56,44,90,7,2697,-2884,56,44,3,0,2674,-888,56,44,84,11,2674,-1597,56,44,96,2,2650,-1348,56,44,87,17,2638,1356,56,44,69,0,2626,-1856,56,44,84,2,2579,-37,56,44,159,0,2532,-557,56,44,84,17,2508,-2671,56,44,84,3,2496,-1502,56,44,0,9,2473,3057,56,44,159,5,2449,-1360,56,44,84,17,2449,-2211,56,44,78,0,2402,-250,56,44,75,11,2366,163,56,44,63,14,2343,2573,56,44,60,5,2343,-1738,56,44,87,12,2319,2951,56,44,150,12,2272,-770,56,44,84,5,2248,506,56,44,69,2,2248,-1431,56,44,81,9,2236,2951,56,44,150,2,2225,-215,56,44,165,3,2201,-2825,56,44,66,5,2142,400,56,44,66,0,2142,-2435,56,44,87,3,2071,-3132,56,44,144,18,1941,-2211,56,44,12,17,1906,-3038,56,44,78,17,1835,1923,56,44,150,5,1835,376,56,44,159,9,1823,-167,56,44,69,0,1788,-1963,56,44,66,11,1788,-2057,56,44,150,18,1717,-1502,56,44,165,2,1717,-2317,56,44,87,0,1693,482,56,44,72,19,1681,2774,56,44,153,18,1669,-1927,56,44,156,10,1646,-2376,56,44,174,4,1634,2998,56,44,60,5,1587,-2730,56,44,102,7,1575,34,56,44,69,0,1563,-368,56,44,75,19,1551,3258,56,44,51,5,1528,825,56,44,81,11,1516,3341,56,44,150,5,1492,943,56,44,168,5,1457,-805,56,44,66,10,1433,-2601,56,44,87,7,1421,-1809,56,44,165,7,1410,1144,56,44,156,12,1374,3542,56,44,165,17,1374,908,56,44,171,2,1374,-2187,56,44,3,5,1362,2620,56,44,153,5,1315,553,56,44,171,17,1315,-132,56,44,162,15,1280,3672,56,44,168,11,1268,1486,56,44,54,3,1268,-1537,56,44,84,3,1244,2479,56,44,60,17,1232,1049,56,44,78,7,1232,-2282,56,44,84,17,1209,2727,56,44,69,0,1209,-2553,56,44,78,7,1197,-3097,56,44,51,5,1185,3057,56,44,159,2,1173,-1372,56,44,12,5,1173,-2104,56,44,78,17,1138,2703,56,44,69,17,1079,305,56,44,63,0,1067,-1998,56,44,168,11,1032,3471,56,44,159,5,1008,-1786,56,44,165,17,973,3010,56,44,165,19,961,-2152,56,44,171,15,937,-26,56,44,66,2,925,1569,56,44,171,0,925,-1431,56,44,90,5,914,3246,56,44,75,10,914,-1738,56,44,81,10,902,57,56,44,69,15,890,1959,56,44,75,5,854,-616,56,44,165,15,854,-1856,56,44,84,11,843,3412,56,44,156,17,843,3116,56,44,165,14,843,-734,56,44,81,18,843,-1644,56,44,171,18,784,-852,56,44,174,17,784,-1620,56,44,84,17,725,1274,56,44,21,14,654,-2719,56,44,66,7,642,-2152,56,44,87,0,630,3329,56,44,168,0,630,-1030,56,44,159,17,618,1971,56,44,90,19,559,2573,56,44,87,17,488,2349,56,44,93,7,476,3187,56,44,78,7,476,1959,56,44,96,0,465,3246,56,44,78,17,441,2561,56,44,177,17,441,-1904,56,44,81,17,406,-2447,56,44,87,7,370,3920,56,44,0,7,323,2467,56,44,102,17,276,-1018,56,44,84,3,205,-1998,56,44,162,15,146,1734,56,44,39,2,75,1876,56,44,6,2,51,2857,56,44,105,10,39,-2494,56,44,78,17,-8,3589,56,44,18,5,-8,-1278,56,44,174,0,-31,-2967,56,44,168,14,-43,2786,56,44,9,17,-43,-2518,56,44,81,17,-55,-2766,56,44,75,11,-67,2573,56,44,96,12,-67,-1856,56,44,75,7,-79,-1278,56,44,174,14,-91,1770,56,44,0,11,-102,-3120,56,44,165,9,-173,2857,56,44,96,11,-209,3376,56,44,0,11,-220,1392,56,44,153,5,-256,-1325,56,44,84,10,-268,-1124,56,44,174,13,-279,2868,56,44,3,17,-279,1723,56,44,87,17,-386,2927,56,44,0,17,-386,-994,56,44,171,9,-421,1392,56,44,84,5,-433,-2849,56,44,87,7,-445,-1561,56,44,171,7,-457,-1219,56,44,81,0,-504,-2447,56,44,87,0,-516,-2045,56,44,78,11,-528,1758,56,44,90,17,-563,-2896,56,44,171,7,-587,-2435,56,44,84,0,-598,3388,56,44,99,10,-610,2183,56,44,90,17,-657,-1467,56,44,84,1,-693,1687,56,44,90,3,-693,-1585,56,44,174,7,-728,1439,56,44,177,1,-740,3660,56,44,99,17,-740,3459,56,44,12,3,-764,-1148,56,44,168,11,-799,-2707,56,44,156,2,-858,-1313,56,44,168,1,-882,-2199,56,44,81,19,-906,3695,56,44,117,18,-906,1746,56,44,93,15,-906,-2140,56,44,78,19,-1012,1286,56,44,12,10,-1083,3648,56,44,87,12,-1095,1356,56,44,9,10,-1095,-722,56,44,51,12,-1154,2738,56,44,66,11,-1213,1286,56,44,87,15,-1236,-1632,56,44,162,14,-1248,-2163,56,44,168,0,-1260,1628,56,44,75,5,-1307,2124,56,44,75,10,-1319,2715,56,44,162,11,-1319,-3144,56,44,81,7,-1354,3636,56,44,72,12,-1378,3518,56,44,162,12,-1378,-3144,56,44,171,7,-1390,-155,56,44,165,9,-1402,3412,56,44,69,17,-1473,-2352,56,44,168,7,-1484,530,56,44,54,15,-1508,-1266,56,44,168,18,-1532,-1195,56,44,84,18,-1543,1203,56,44,66,12,-1555,1475,56,44,78,4,-1555,-2754,56,44,165,19,-1591,3282,56,44,72,11,-1638,3530,56,44,78,11,-1638,-1549,56,44,69,5,-1650,-2116,56,44,90,9,-1673,2443,56,44,171,17,-1709,2325,56,44,69,9,-1709,-663,56,44,177,2,-1756,778,56,44,18,2,-1756,-1077,56,44,87,14,-1827,3022,56,44,171,3,-1850,-652,56,44,81,15,-1874,1947,56,44,153,7,-1898,3128,56,44,81,18,-1910,3435,56,44,165,18,-1921,2597,56,44,165,0,-1921,-1148,56,44,177,17,-1933,-2553,56,44,171,17,-1957,-2352,56,44,168,17,-1992,1782,56,44,69,0,-2004,-49,56,44,81,19,-2004,-982,56,44,81,0,-2016,-1266,56,44,3,9,-2028,-238,56,44,168,0,-2051,1959,56,44,156,17,-2051,-2742,56,44,78,17,-2099,1120,56,44,153,7,-2099,919,56,44,63,2,-2122,-1537,56,44,168,17,-2134,494,56,44,93,15,-2134,45,56,44,171,17,-2134,-1939,56,44,69,10,-2146,-2541,56,44,78,7,-2169,2750,56,44,72,17,-2181,-1573,56,44,174,0,-2205,-1821,56,44,162,17,-2217,-1986,56,44,72,14,-2264,3081,56,44,162,11,-2288,2585,56,44,144,17,-2311,695,56,44,75,0,-2311,-569,56,44,165,11,-2311,-935,56,44,84,17,-2323,-108,56,44,81,0,-2358,211,56,44,81,5,-2358,-2943,56,44,75,7,-2429,1392,56,44,69,3,-2429,-2860,56,44,171,7,-2441,1451,56,44,69,3,-2465,-2482,56,44,66,12,-2547,-770,56,44,171,7,-2571,-2187,56,44,153,5,-2606,-1597,56,44,87,7,-2618,-179,56,44,171,11,-2630,2762,56,44,144,13,-2713,-1006,56,44,81,7,-2713,-1195,56,44,174,15,-2736,506,56,44,57,7,-2748,-923,56,44,84,7,3878,541,56,44,168,5,2862,-1301,56,44,87,17,2721,2609,56,44,72,0,2555,-817,56,44,93,17,2496,2502,56,44,147,0,2461,2396,56,44,147,2,2248,2408,56,44,144,2,2225,3046,56,44,150,19,2225,2679,56,44,60,14,1587,2750,56,44,153,17,1410,530,56,44,171,0,1398,-1278,56,44,66,17,1339,2821,56,44,159,14,1197,3424,56,44,72,0,925,-793,56,44,81,7,772,2561,56,44,66,0,630,-2896,56,44,147,0,524,1356,56,44,120,11,512,-722,56,44,162,2,476,-2872,56,44,57,17,276,-2979,56,44,141,10,122,-2352,56,44,165,14,39,1640,56,44,60,5,-1803,2750,56,44,168,15,-1850,-1821,56,44,150,2,-1992,1097,56,44,150,15,-2028,3305,56,44,174,2,-2406,790,56,44,66,11,-2583,-2518,56,44,159,11,-2654,-2,56,44,171,7,-2748,849,56,44,69,7,3217,-1018,56,44,90,4,3181,-829,56,44,84,4,2674,2136,56,44,153,10,2461,-722,56,44,87,10,1870,-2482,56,44,3,15,1327,-581,56,44,159,18,1303,-1443,56,44,9,5,1138,1404,56,44,57,11,996,1876,56,44,60,17,961,2361,56,44,153,15,784,3270,56,44,75,17,193,3636,56,44,102,5,-8,2502,56,44,9,0,-244,2632,56,44,174,5,-587,3105,56,44,93,15,-799,1297,56,44,90,15,-1095,3128,56,44,171,5,-1224,-1880,56,44,78,10,-1508,896,56,44,60,10,-1768,104,56,44,114,0,-2039,1581,56,44,75,5,-2063,-3108,56,44,159,0,-2087,1392,56,44,165,2,-2099,-1396,56,44,78,0,-2748,1864,56,44,165,11,2851,-1077,56,44,171,5,2792,2620,56,44,165,14,2296,-911,56,44,0,9,1941,-1148,56,44,66,15,1729,-1786,56,44,162,4,1173,1026,56,44,171,0,1150,2077,56,44,48,7,1126,-167,56,44,162,2,1079,-2518,56,44,78,14,937,-2742,56,44,57,16,890,-132,56,44,162,0,618,3081,56,44,162,11,193,3506,56,44,3,11,-563,-2364,56,44,81,9,-929,-1207,56,44,75,5,-1165,3282,56,44,75,17,-1189,-2376,56,44,168,5,-1390,1085,56,44,66,2,-1402,482,56,44,111,18,-1413,-368,56,44,0,9,-1473,1309,56,44,159,2,-1543,2408,56,44,75,17,-1886,-2352,56,44,171,7,-1910,-770,56,44,75,7,-2358,1616,56,44,168,14,-2547,-982,56,44,81,11,3689,1061,56,44,48,0,2485,140,56,44,66,5,2189,-510,56,44,78,11,2e3,-900,56,44,66,12,1941,2231,56,44,54,5,1658,-1242,56,44,168,5,1244,-1408,56,44,15,5,1209,1427,56,44,144,1,1150,1593,56,44,57,0,1079,-628,56,44,165,13,-598,2124,56,44,0,17,-634,-2955,56,44,168,15,-1083,1569,56,44,84,7,-1224,-392,56,44,66,2,-1295,-1715,56,44,156,1,-1567,2916,56,44,171,10,-1744,1888,56,44,156,17,-2217,1758,56,44,78,0,-2642,1014,56,44,0,0,3737,683,56,44,87,15,3063,-368,56,44,57,5,2685,1581,56,44,159,0,1764,-1904,56,44,69,17,1646,3246,56,44,147,9,1599,3176,56,44,150,2,1386,-1467,56,44,6,5,1244,-132,56,44,162,2,1209,-1065,56,44,156,0,1114,-2719,56,44,150,17,347,1923,56,44,9,2,276,-1219,56,44,84,18,98,-1372,56,44,87,7,75,-1797,56,44,72,5,-468,2550,56,44,0,18,-551,-1230,56,44,171,5,-835,-2837,56,44,72,18,-1130,-2671,56,44,72,7,-1366,2821,56,44,165,17,-2335,81,56,44,171,17,-2382,-959,56,44,174,7,-2417,-1939,56,44,153,7,3134,707,56,44,63,14,2437,-1691,56,44,0,17,1941,-2128,56,44,117,0,1693,3494,56,44,162,5,1339,-1656,56,44,75,0,1292,-1030,56,44,156,0,-67,1498,56,44,147,10,-1035,-675,56,44,42,1,-1154,-982,56,44,171,4,-1224,3400,56,44,162,5,-1236,2242,56,44,165,19,-2158,2656,56,44,66,17,-2736,-356,56,44,168,7,3217,1475,56,44,171,0,1693,2892,56,44,57,0,1540,754,56,44,81,0,1067,-3049,56,44,48,11,1032,1805,56,44,147,17,-941,-841,56,44,42,12,-2169,-770,56,44,162,15,-2347,1994,56,44,159,7,-2748,-285,56,44,165,17,3370,1675,56,44,66,17,2532,2361,56,44,150,5,2449,-628,56,44,84,17,39,3672,56,44,15,11,-150,-1278,56,44,84,14,-1177,-1384,56,44,159,5,-1461,2112,56,44,165,12,949,1947,56,44,156,0,-79,2963,56,44,6,17,-1402,-486,56,44,90,3,-1969,-368,56,44,165,15,-2571,-2022,56,44,150,7,-2748,967,56,44,75,19,2626,2266,56,44,69,0,2189,-285,56,44,165,0,51,-1738,56,44,72,10,866,3199,56,44,75,0,-1437,-592,56,44,0,10,-2276,1097,56,44,57,14,2898,-1514,56,44,174,12,2343,624,56,44,165,10,1398,2821,56,44,69,9,453,-1053,56,44,75,0,-988,3069,56,44,177,12,-1354,2065,56,44,75,10,-2264,104,56,44,78,7,665,3152,56,44,165,0,-929,-2352,56,44,69,15,807,175,56,44,159,2,-1106,1451,56,44,90,10,1811,-1443,56,44,72,3,890,-994,56,44,81,0,-1591,967,56,44,60,12,-1803,2030,56,44,150,17,-79,-1053,56,44,177,5,-2276,624,56,44,171,12,2449,2148,56,44,156,12,2177,305,56,44,66,0,-2181,1345,56,44,78,15,-1083,3057,56,44,171,17,665,-1289,56,44,177,0,-1189,-2860,56,44,168,15,-1768,3329,56,44,69,10,-2252,-37,56,44,81,17,1847,-2034,56,44,138,18,3051,2101,56,44,69,17,-1095,-829,56,44,63,2,3931,-303,44,32,171,17,3908,406,44,32,171,0,3872,-480,44,32,84,4,3813,-468,44,32,174,10,3802,559,44,32,168,18,3790,288,44,32,162,7,3790,-516,44,32,81,2,3754,-575,44,32,168,2,3648,1421,44,32,129,19,3648,984,44,32,60,14,3530,1032,44,32,48,15,3506,-398,44,32,177,0,3459,1055,44,32,141,15,3459,-917,44,32,0,5,3447,1681,44,32,69,2,3447,-350,44,32,171,5,3424,-1130,44,32,6,17,3376,488,44,32,69,15,3376,-279,44,32,75,15,3353,1221,44,32,168,5,3294,429,44,32,156,3,3235,-2063,44,32,90,7,3223,-67,44,32,162,5,3199,1138,44,32,165,15,3176,1988,44,32,150,12,3176,1788,44,32,63,9,3140,2012,44,32,60,12,3093,1445,44,32,165,0,3093,-1957,44,32,81,0,3069,-528,44,32,177,17,3046,1492,44,32,72,0,3034,-2417,44,32,177,17,3022,1551,44,32,72,5,3010,-2004,44,32,75,5,3010,-2205,44,32,81,19,2963,453,44,32,153,15,2963,-1721,44,32,171,17,2963,-2051,44,32,165,12,2951,1173,44,32,78,17,2951,654,44,32,63,2,2951,-929,44,32,168,10,2904,-717,44,32,87,17,2904,-2453,44,32,177,11,2868,2414,44,32,162,0,2833,1929,44,32,63,5,2833,866,44,32,78,0,2821,-2276,44,32,0,2,2821,-2477,44,32,177,11,2809,370,44,32,153,15,2809,-138,44,32,63,4,2786,1114,44,32,78,5,2750,-2299,44,32,84,5,2750,-2831,44,32,9,6,2738,1516,44,32,69,5,2727,-468,44,32,168,0,2727,-799,44,32,171,10,2715,1977,44,32,57,1,2703,-1543,44,32,99,11,2703,-2760,44,32,6,17,2691,-2571,44,32,96,17,2668,2579,44,32,156,0,2656,-1910,44,32,78,15,2644,642,44,32,159,0,2620,-374,44,32,168,11,2620,-717,44,32,87,15,2609,2744,44,32,150,0,2597,-2606,44,32,0,17,2561,-2063,44,32,165,0,2526,28,44,32,69,0,2526,-1791,44,32,0,15,2502,2024,44,32,144,19,2502,1681,44,32,69,0,2455,-976,44,32,90,10,2443,-1425,44,32,87,7,2420,-1910,44,32,87,0,2396,-2299,44,32,81,14,2384,-2240,44,32,78,15,2360,-1449,44,32,87,15,2325,-1850,44,32,174,0,2313,-1496,44,32,87,4,2242,-3114,44,32,156,14,2219,-2961,44,32,159,5,2195,-1213,44,32,165,9,2183,-622,44,32,78,10,2171,-2689,44,32,168,5,2160,-2925,44,32,153,7,2148,3146,44,32,150,12,2148,-1224,44,32,162,9,2136,-1437,44,32,165,14,2112,-1071,44,32,162,11,2089,-2288,44,32,3,5,2077,-2087,44,32,93,17,2065,3134,44,32,147,15,2006,-2914,44,32,60,7,1994,-2488,44,32,0,17,1923,-2760,44,32,69,10,1888,3311,44,32,144,0,1864,1764,44,32,162,12,1805,63,44,32,156,18,1782,2591,44,32,60,14,1782,-1567,44,32,78,3,1770,2154,44,32,54,10,1758,2296,44,32,54,5,1746,2496,44,32,60,10,1746,-1850,44,32,69,7,1723,-1709,44,32,165,4,1723,-2382,44,32,90,0,1711,725,44,32,168,2,1652,-2028,44,32,159,10,1628,-279,44,32,72,9,1628,-2429,44,32,84,4,1616,559,44,32,171,10,1616,288,44,32,63,0,1616,-1295,44,32,165,17,1569,2567,44,32,153,15,1557,99,44,32,69,0,1545,701,44,32,81,12,1534,-421,44,32,72,18,1534,-1319,44,32,69,0,1498,-2217,44,32,0,17,1463,-2784,44,32,30,17,1439,2425,44,32,60,5,1427,3418,44,32,60,15,1416,2319,44,32,150,17,1404,2236,44,32,57,5,1404,-2949,44,32,66,7,1392,-705,44,32,156,1,1380,2981,44,32,159,5,1380,-126,44,32,162,15,1368,4,44,32,69,9,1345,63,44,32,69,9,1333,-43,44,32,159,14,1309,-528,44,32,69,15,1309,-929,44,32,63,5,1297,-976,44,32,153,0,1286,-43,44,32,69,10,1286,-669,44,32,72,17,1286,-2654,44,32,159,17,1262,-3032,44,32,147,7,1250,819,44,32,87,11,1250,547,44,32,171,5,1250,-2760,44,32,51,0,1215,-811,44,32,153,5,1191,-291,44,32,162,0,1144,-3150,44,32,138,17,1132,-90,44,32,72,10,1120,1646,44,32,60,2,1108,-3091,44,32,48,17,1085,-2583,44,32,75,14,1073,3630,44,32,84,2,1049,63,44,32,156,2,1049,-2394,44,32,78,7,1038,-2335,44,32,81,7,1026,-1071,44,32,156,17,1014,3618,44,32,174,2,1002,-835,44,32,78,5,978,2744,44,32,66,5,967,-1142,44,32,162,3,955,-2866,44,32,147,17,943,-1484,44,32,6,18,931,264,44,32,159,9,908,-197,44,32,165,9,908,-2701,44,32,150,16,896,-1638,44,32,177,4,872,240,44,32,162,9,872,-1402,44,32,177,10,849,3052,44,32,165,5,849,2532,44,32,156,15,849,1563,44,32,177,14,849,-2217,44,32,171,15,813,3453,44,32,72,17,813,2874,44,32,150,10,801,3831,44,32,168,5,801,2815,44,32,147,2,789,2083,44,32,165,5,778,1693,44,32,81,5,766,-1024,44,32,75,12,766,-1343,44,32,84,17,754,3819,44,32,174,7,754,3571,44,32,87,2,754,-787,44,32,81,10,742,1173,44,32,15,0,730,-1827,44,32,174,5,695,-882,44,32,165,5,695,-1484,44,32,171,0,683,-3055,44,32,150,4,671,-2477,44,32,6,17,636,-2075,44,32,84,10,612,-1721,44,32,168,15,600,1445,44,32,129,5,589,3370,44,32,168,5,577,-693,44,32,165,2,565,3512,44,32,177,2,530,2036,44,32,90,7,518,3748,44,32,93,7,494,-2063,44,32,81,11,482,2024,44,32,3,7,482,-1142,44,32,168,7,482,-1850,44,32,174,11,471,1362,44,32,33,12,459,-2358,44,32,84,7,447,3441,44,32,81,9,435,2083,44,32,96,0,435,-2665,44,32,162,11,423,3595,44,32,96,2,412,-2051,44,32,168,7,400,-1484,44,32,171,7,388,2107,44,32,96,17,388,-2370,44,32,174,7,376,-2866,44,32,150,11,341,-1071,44,32,87,9,329,1292,44,32,33,10,329,-799,44,32,75,15,293,3689,44,32,9,10,293,1764,44,32,129,5,293,-528,44,32,162,2,282,-2252,44,32,78,5,246,2473,44,32,15,14,234,-2606,44,32,162,7,234,-2748,44,32,63,17,234,-3150,44,32,63,11,223,3052,44,32,84,11,211,3772,44,32,99,17,211,1965,44,32,3,17,199,2567,44,32,12,17,163,3453,44,32,90,11,163,-2630,44,32,162,7,152,2177,44,32,90,17,140,3512,44,32,96,10,140,-1260,44,32,174,7,140,-1543,44,32,87,10,128,1882,44,32,105,15,104,-2288,44,32,75,0,81,-2760,44,32,66,17,69,-1295,44,32,177,19,57,-2087,44,32,168,7,57,-2335,44,32,78,13,45,-2004,44,32,162,17,22,-1827,44,32,162,7,10,2307,44,32,177,17,-14,-1437,44,32,87,9,-61,-1165,44,32,87,17,-73,3489,44,32,12,5,-108,3241,44,32,87,11,-108,1540,44,32,150,14,-179,3819,44,32,12,11,-179,3229,44,32,84,0,-215,3028,44,32,0,0,-226,3571,44,32,99,7,-238,2815,44,32,3,0,-238,2579,44,32,174,0,-250,2402,44,32,3,11,-250,2177,44,32,165,7,-250,-2618,44,32,84,2,-274,-2016,44,32,75,17,-285,-917,44,32,174,14,-297,3607,44,32,102,17,-309,3300,44,32,87,11,-309,2603,44,32,87,0,-309,-1650,44,32,81,0,-321,1492,44,32,168,17,-321,-1130,44,32,84,9,-344,1988,44,32,168,9,-356,2709,44,32,0,10,-368,-1721,44,32,81,10,-392,-1543,44,32,171,7,-392,-2370,44,32,177,7,-404,-2524,44,32,177,7,-415,-953,44,32,171,13,-427,-1059,44,32,81,1,-439,3252,44,32,177,10,-451,2922,44,32,177,15,-486,1481,44,32,174,0,-498,2792,44,32,87,14,-498,-988,44,32,171,18,-510,-1508,44,32,81,17,-533,1658,44,32,93,18,-557,-3020,44,32,168,7,-569,-1e3,44,32,168,15,-581,3158,44,32,3,11,-604,1929,44,32,87,0,-628,3311,44,32,99,15,-640,3241,44,32,99,11,-640,1445,44,32,177,3,-652,-1165,44,32,171,2,-652,-2099,44,32,171,5,-663,3760,44,32,108,1,-687,3571,44,32,12,15,-687,2697,44,32,174,0,-699,-1118,44,32,171,0,-711,-1260,44,32,81,17,-722,2296,44,32,87,5,-722,1599,44,32,3,3,-734,1894,44,32,90,15,-746,-2370,44,32,165,14,-793,1351,44,32,90,3,-829,-1236,44,32,78,4,-841,-3020,44,32,78,17,-876,-2784,44,32,165,15,-900,2047,44,32,87,2,-900,-1532,44,32,171,1,-911,3382,44,32,174,15,-911,2756,44,32,90,14,-911,2603,44,32,174,2,-911,2189,44,32,174,18,-911,-2725,44,32,162,2,-923,2449,44,32,171,15,-947,-1343,44,32,165,3,-970,-516,44,32,132,13,-970,-1803,44,32,171,0,-982,-2099,44,32,165,1,-994,2685,44,32,75,11,-994,1847,44,32,0,12,-994,1670,44,32,0,0,-1006,-1933,44,32,78,1,-1018,-2866,44,32,168,2,-1041,-1378,44,32,75,11,-1041,-2406,44,32,75,18,-1053,2485,44,32,66,19,-1065,-1283,44,32,69,5,-1065,-1626,44,32,168,14,-1065,-2583,44,32,72,13,-1136,-1756,44,32,78,10,-1159,3146,44,32,81,7,-1171,2520,44,32,63,11,-1183,1055,44,32,141,2,-1195,-2146,44,32,165,7,-1207,1729,44,32,165,5,-1207,1622,44,32,75,5,-1219,3217,44,32,171,11,-1219,618,44,32,15,2,-1230,2886,44,32,168,0,-1230,2378,44,32,168,0,-1230,-3150,44,32,171,0,-1254,-2949,44,32,81,0,-1266,-2807,44,32,78,9,-1289,-1496,44,32,153,15,-1313,-634,44,32,93,0,-1325,3205,44,32,78,10,-1325,1528,44,32,174,2,-1325,-2158,44,32,81,7,-1337,2366,44,32,78,15,-1337,1398,44,32,84,10,-1348,-799,44,32,6,7,-1384,3063,44,32,171,7,-1384,-2146,44,32,174,17,-1396,-2087,44,32,84,10,-1408,-2595,44,32,165,18,-1419,2473,44,32,75,0,-1419,1162,44,32,69,2,-1419,-728,44,32,96,11,-1431,-1236,44,32,102,18,-1443,1244,44,32,159,2,-1455,252,44,32,123,12,-1467,-669,44,32,93,5,-1478,-1732,44,32,120,5,-1478,-2075,44,32,84,0,-1490,2260,44,32,78,14,-1490,2024,44,32,165,9,-1490,1114,44,32,69,6,-1502,-1874,44,32,177,2,-1514,358,44,32,30,12,-1526,-1496,44,32,48,18,-1561,-2630,44,32,72,18,-1573,1150,44,32,66,16,-1573,-2347,44,32,171,11,-1597,2213,44,32,75,2,-1597,-811,44,32,93,0,-1597,-1307,44,32,165,9,-1597,-1520,44,32,156,5,-1597,-2654,44,32,72,17,-1597,-2984,44,32,177,1,-1608,-941,44,32,90,0,-1632,-2063,44,32,0,19,-1644,-2984,44,32,177,1,-1667,2047,44,32,156,0,-1667,1906,44,32,159,17,-1691,937,44,32,21,12,-1691,-2713,44,32,162,11,-1703,2095,44,32,57,0,-1726,3524,44,32,78,0,-1738,2827,44,32,78,10,-1750,1705,44,32,69,17,-1750,1421,44,32,153,9,-1786,3394,44,32,162,11,-1786,16,44,32,111,10,-1809,2095,44,32,54,7,-1809,1870,44,32,156,17,-1809,748,44,32,18,12,-1821,-3150,44,32,171,17,-1833,984,44,32,105,18,-1856,-1142,44,32,177,7,-1868,-2051,44,32,156,5,-1892,2780,44,32,75,5,-1892,2107,44,32,147,12,-1904,-185,44,32,171,0,-1904,-1850,44,32,153,2,-1975,-161,44,32,81,0,-1975,-1154,44,32,84,7,-1986,1894,44,32,156,17,-1998,2343,44,32,156,2,-2010,-1354,44,32,69,0,-2022,-3150,44,32,72,11,-2045,2839,44,32,75,5,-2069,-1083,44,32,84,4,-2081,2969,44,32,165,17,-2081,1752,44,32,72,7,-2081,-3055,44,32,159,11,-2128,-1992,44,32,159,15,-2175,-433,44,32,75,17,-2187,1941,44,32,72,10,-2187,217,44,32,81,2,-2199,-1154,44,32,90,11,-2211,-1532,44,32,174,17,-2246,1445,44,32,81,11,-2258,-1839,44,32,162,7,-2341,-2063,44,32,159,2,-2353,-1520,44,32,84,9,-2364,618,44,32,162,10,-2364,-1295,44,32,87,9,-2364,-1354,44,32,87,19,-2471,2473,44,32,144,1,-2471,854,44,32,66,15,-2482,-1118,44,32,174,2,-2494,2555,44,32,54,14,-2494,-752,44,32,171,7,-2506,1197,44,32,141,0,-2530,1740,44,32,171,0,-2530,-2606,44,32,75,17,-2530,-3008,44,32,72,7,-2553,-2276,44,32,156,15,-2565,16,44,32,81,2,-2565,-2890,44,32,171,7,-2589,949,44,32,81,15,-2601,1929,44,32,72,5,-2601,1717,44,32,162,7,-2601,358,44,32,78,9,-2601,-929,44,32,174,7,-2601,-1154,44,32,174,0,-2601,-1532,44,32,177,7,-2601,-2689,44,32,81,7,-2612,2390,44,32,54,13,-2648,1776,44,32,162,17,-2648,99,44,32,78,17,-2648,-1697,44,32,177,14,-2719,-1803,44,32,78,14,-2742,-728,44,32,177,10,-2742,-2571,44,32,78,0,-2754,2425,44,32,54,17,-2754,665,44,32,144,7,3849,701,44,32,87,11,3471,1292,44,32,153,17,3412,736,44,32,60,14,3246,406,44,32,156,3,2916,-173,44,32,60,2,2715,701,44,32,162,5,1900,-646,44,32,159,7,1770,760,44,32,168,0,1368,2520,44,32,63,0,1274,3370,44,32,69,0,1026,3040,44,32,162,12,990,2142,44,32,54,10,978,-1910,44,32,78,15,671,-1567,44,32,81,7,660,-2807,44,32,60,7,329,-2642,44,32,69,7,-155,3477,44,32,99,0,-711,-2890,44,32,72,2,-1100,2614,44,32,150,15,-1278,630,44,32,18,2,-1360,1197,44,32,159,2,-1419,2662,44,32,81,17,-1585,819,44,32,144,15,-1597,1197,44,32,66,16,-2010,1847,44,32,69,7,-2081,1032,44,32,150,15,-2116,854,44,32,60,14,-2660,2154,44,32,63,15,2597,2154,44,32,150,15,2538,547,44,32,69,7,2526,-386,44,32,78,17,2443,701,44,32,162,0,2148,2969,44,32,66,5,2136,-3032,44,32,60,0,1864,99,44,32,153,12,1439,925,44,32,78,11,1156,-2571,44,32,75,2,1097,-31,44,32,72,10,423,-2158,44,32,168,7,-155,1504,44,32,153,9,-356,1327,44,32,75,5,-746,2083,44,32,177,15,-959,2177,44,32,84,1,-1112,-669,44,32,66,18,-1266,3217,44,32,81,17,-1644,1303,44,32,66,18,-1774,-2606,44,32,165,7,3305,-421,44,32,78,17,3305,-504,44,32,171,0,3246,-1850,44,32,177,15,2927,-279,44,32,156,11,2857,583,44,32,153,12,2821,1351,44,32,75,0,2821,-1366,44,32,3,18,2774,110,44,32,156,18,2313,3170,44,32,150,4,1427,-1024,44,32,66,0,1215,2544,44,32,60,0,1085,2213,44,32,57,17,978,-1543,44,32,9,12,860,1634,44,32,84,17,754,1445,44,32,105,5,494,-776,44,32,162,2,-2,1882,44,32,0,15,-2,1528,44,32,147,5,-85,1965,44,32,90,9,-616,2473,44,32,171,17,-1018,3500,44,32,165,17,-1278,-327,44,32,63,14,-1325,-1980,44,32,84,10,-2447,-2110,44,32,153,15,2975,1929,44,32,66,0,2597,-646,44,32,174,0,1616,-1059,44,32,69,12,1215,1788,44,32,144,0,1120,-2417,44,32,75,17,482,3122,44,32,75,7,400,-2240,44,32,171,15,69,3441,44,32,93,15,-640,-1850,44,32,81,17,-852,-2654,44,32,66,9,-1561,2626,44,32,84,17,-2482,1398,44,32,66,14,-2754,2296,44,32,60,10,3329,-1850,44,32,0,2,2821,1303,44,32,168,10,2549,1788,44,32,66,14,990,3512,44,32,78,10,931,1339,44,32,48,19,282,-1732,44,32,87,11,-215,-1543,44,32,177,17,-474,1268,44,32,174,5,-793,-2760,44,32,66,15,-1006,-1614,44,32,168,14,-1301,3075,44,32,177,7,-2305,-516,44,32,168,0,1758,-2429,44,32,3,10,1746,2839,44,32,57,0,1179,-2689,44,32,63,0,-533,3536,44,32,12,11,-1136,-787,44,32,165,2,-1620,2768,44,32,78,11,-2742,-1260,44,32,84,14,3223,1610,44,32,69,7,860,-90,44,32,69,14,530,1965,44,32,3,9,-1880,-1685,44,32,150,0,2821,2331,44,32,72,0,2549,-1165,44,32,174,2,919,-2075,44,32,174,15,-439,-1354,44,32,81,11,2372,-1602,44,32,0,10,1675,323,44,32,66,5,459,3300,44,32,165,17,-1443,3323,44,32,159,10,-1537,2863,44,32,168,10,1049,4,44,32,69,2,-2471,-2819,44,32,171,7],Hr=[2222,1253,56,2257,2029,56,2178,2186,56,2311,1843,56,2408,1380,51,2751,960,50,2736,-2016,50,-1478,-938,50,2724,839,50,1956,1885,49,-592,-1346,48,2051,1852,48,2299,2257,46,1791,1064,45,3247,2115,45,-1490,-806,45,2e3,1108,44,2370,1651,43,1953,771,42,1862,751,41,2127,1264,41,2039,1185,41,-1115,1185,40,2237,1707,40,2263,1935,39,512,-1703,38,964,1064,38,2390,1755,38,4,1766,38,2024,683,37,1936,1967,37,2387,1923,36,-2680,2345,36,2169,1891,35,2458,1309,34,2154,2071,34,1944,662,33,-589,3013,32,1749,163,32,2003,866,32,2296,2124,32,1280,2776,32,28,-1511,32,2263,1640,32,2432,1699,32,-1130,1256,31,72,1775,31,3636,585,31,1374,452,30,2290,1200,30,2169,1997,30,2210,2103,30,1304,379,30,2181,1176,30,2251,1335,30,1820,845,29,2299,1288,29,2024,1778,29,2414,1858,29,-687,2339,28,54,-1458,27,1752,875,27,2656,884,27,2184,1808,27,2021,1935,27,66,3311,27,-1452,-865,26,-1177,1158,26,2169,1634,26,2189,2298,26,967,2428,26,2187,-1411,25,-1841,-463,25,-1732,1321,25,2340,2017,25,3261,-2193,25,911,2407,25,1330,325,25,2316,2186,25,2727,1037,24,2045,1253,24,2228,2254,24,1339,-1308,24,-1968,-312,24,2077,1778,24,456,2419,24,-1422,-800,24,2101,2047,24,-625,-3047,23,1953,606,23,-1608,1090,23,2210,1766,23,2181,1947,23,-2305,-2571,22,1336,-1257,22,13,3305,22,-1933,-274,22,2337,1120,22,13,3373,22,-1180,1205,21,3421,-262,21,-1079,1241,21,2405,2177,21,-2311,-2527,21,2116,-1399,21,2145,-1352,21,-1954,-1346,21,1941,833,21,-1679,1182,21,2458,1899,21,1868,860,21,2694,910,21,1563,1111,19,-1626,1129,19,2299,1474,19,232,1693,19,2396,1976,19,412,2443,19,1605,-2256,19,3421,-307,19,2290,1530,19,1395,2747,19,1770,819,19,1758,943,19,2116,1764,19,199,3187,19,1005,-3079,18,1566,-2279,18,2181,-1367,18,2228,1170,18,2012,1979,18,1005,-2439,18,1693,104,18,1115,379,18,1906,591,18,1679,783,18,424,999,18,2251,1589,18,444,1846,18,-539,3001,18,2042,-2524,17,822,-936,17,-1995,-345,17,2048,739,17,1779,910,17,-1079,1126,17,2355,1202,17,-1673,1380,17,2343,1719,17,2142,1935,17,2107,1991,17,2340,2100,17,1312,-1337,17,2547,-236,17,1936,568,17,2125,1205,17,-1543,1545,17,2122,1725,17,-1068,1882,17,2381,2009,17,-648,-2920,16,999,-2406,16,994,-2377,16,3241,-2229,16,2777,-2078,16,1829,801,16,1941,972,16,-1646,1084,16,2452,1752,16,2346,2159,16,-1227,3255,16,3211,-2217,15,-1475,-1012,15,2006,633,15,2644,830,15,-1646,1170,15,2328,1226,15,2299,1335,15,2231,2292,15,1614,-2223,15,3205,-2188,15,3453,-309,15,1962,709,15,1714,807,15,1909,966,15,-1053,1191,15,2095,1908,15,2426,1961,15,-223,2230,15,843,2584,15,-634,3030,15,-610,3057,15,181,3246,15,155,3730,15];function Dc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=a;let c=0;for(let p=0;p<i.length;++p){let f=i[p],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[h].length!==i[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of morph attributes."),null;if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,p),c+=h}}if(e){let p=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let h=0;h<u.count;++h)f.push(u.getX(h)+p);p+=i[d].attributes.position.count}l.setIndex(f)}for(let p in r){let f=h0(r[p]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;l.setAttribute(p,f)}for(let p in o){let f=o[p][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[p]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<o[p].length;++_)u.push(o[p][_][d]);let h=h0(u);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;l.morphAttributes[p].push(h)}}}return l}function h0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let p=i[c];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*e}let o=new t(r),a=new Tn(o,e,n),l=0;for(let c=0;c<i.length;++c){let p=i[c];if(p.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=p.count;d<u;d++)for(let h=0;h<e;h++){let _=p.getComponent(d,h);a.setComponent(d+f,h,_)}}else o.set(p.array,l);l+=p.count*e}return s!==void 0&&(a.gpuType=s),a}var u0={type:"change"},Uc={type:"start"},d0={type:"end"},$a=new bs,f0=new bn,W2=Math.cos(70*dn.DEG2RAD),Ze=new V,vn=2*Math.PI,Te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nc=1e-6,ja=class extends Pr{constructor(t,e=null){super(t,e),this.state=Te.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new wn,this._lastTargetPosition=new V,this._quat=new wn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ls,this._sphericalDelta=new Ls,this._scale=1,this._panOffset=new V,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new V,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=q2.bind(this),this._onPointerDown=X2.bind(this),this._onPointerUp=Y2.bind(this),this._onContextMenu=tg.bind(this),this._onMouseWheel=K2.bind(this),this._onKeyDown=$2.bind(this),this._onTouchStart=j2.bind(this),this._onTouchMove=Q2.bind(this),this._onMouseDown=Z2.bind(this),this._onMouseMove=J2.bind(this),this._interceptControlDown=eg.bind(this),this._interceptControlUp=ng.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Te.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(u0),this.update(),this.state=Te.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===Te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),s<-Math.PI?s+=vn:s>Math.PI&&(s-=vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ze.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):($a.origin.copy(this.object.position),$a.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($a.direction))<W2?this.object.lookAt(this.target):(f0.setFromNormalAndCoplanarPoint(this.object.up,this.target),$a.intersectPlane(f0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nc||this._lastTargetPosition.distanceToSquared(this.target)>Nc?(this.dispatchEvent(u0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vn/60*this.autoRotateSpeed*t:vn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function X2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function q2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Y2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(d0),this.state=Te.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Z2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Te.DOLLY;break;case Pi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}break;case Pi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(Uc)}function J2(i){switch(this.state){case Te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function K2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Te.NONE||(i.preventDefault(),this.dispatchEvent(Uc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(d0))}function $2(i){this.enabled!==!1&&this._handleKeyDown(i)}function j2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=Te.NONE;break}this._handleTouchStartRotate(i),this.state=Te.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=Te.NONE;break}this._handleTouchStartPan(i),this.state=Te.TOUCH_PAN;break;default:this.state=Te.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Te.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Te.TOUCH_DOLLY_ROTATE;break;default:this.state=Te.NONE}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(Uc)}function Q2(i){switch(this._trackPointer(i),this.state){case Te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Te.NONE}}function tg(i){this.enabled!==!1&&i.preventDefault()}function eg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ng(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sl=7,at=()=>(sl=sl*16807%2147483647)/2147483647;function ge(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new fr(s);return r.colorSpace=un,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Vi,r.repeat.set(...Array.isArray(n)?n:[n,n])),r}var ke=(i,t,e,n)=>ge(512,512,(s,r,o)=>{s.fillStyle=i,s.fillRect(0,0,r,o);for(let a=0;a<6e3;a++){let l=at();s.fillStyle=`rgba(${l>.5?"255,255,255":t},${.02+at()*.05})`;let c=1+at()*3;s.fillRect(at()*r,at()*o,c,c)}for(let a=0;a<e;a++){let l=at()*r,c=at()*o,p=30+at()*120,f=s.createLinearGradient(0,c,0,c+p);f.addColorStop(0,`rgba(${t},.13)`),f.addColorStop(1,`rgba(${t},0)`),s.fillStyle=f,s.fillRect(l,c,1+at()*4,p)}},n),Z=(i,t={})=>new Ue({color:i,roughness:.9,...t}),en=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)},ig=()=>ge(512,256,(i,t,e)=>{i.fillStyle="#23401a",i.fillRect(0,0,t,e);for(let n=0;n<5200;n++){let s=en(n)*t,r=en(n+.3)*e;i.fillStyle=["#3d6b25","#4f8330","#2f5720","#679a3c","#82ad4a"][Math.floor(en(n+.6)*(r<e*.3?5:4))],i.beginPath(),i.ellipse(s,r,5,2.6,en(n+.9)*3.14,0,7),i.fill()}i.fillStyle="#d3271f";for(let n=0;n<26;n++)i.beginPath(),i.arc(en(n+70.2)*t,en(n+80.4)*e,3.6,0,7),i.fill()},1),p0=(i,t)=>ge(512,512,(e,n)=>{e.fillStyle=i,e.fillRect(0,0,n,n);for(let s=0;s<8;s++)for(let r=0;r<4;r++)e.fillStyle=`rgba(${en(r+s*9.1)>.5?"255,250,240":"70,58,48"},${en(r*3+s)*.1})`,e.fillRect(r*128+s%2*64,s*64,128,64);e.strokeStyle=t,e.lineWidth=2.5;for(let s=0;s<8;s++){e.beginPath(),e.moveTo(0,s*64),e.lineTo(n,s*64);for(let r=0;r<5;r++)e.moveTo(r*128+s%2*64,s*64),e.lineTo(r*128+s%2*64,s*64+64);e.stroke()}},.2),sg=()=>ge(1024,128,(i,t,e)=>{i.fillStyle="#b89d74",i.fillRect(0,0,t,e);for(let n=0;n<2600;n++)i.fillStyle=["rgba(116,84,48,.32)","rgba(224,204,168,.32)","rgba(150,116,74,.35)"][n%3],i.beginPath(),i.ellipse(en(n)*t,en(n+.4)*e,3+en(n+.7)*11,2+en(n+.2)*3,.7+en(n+.5)*.5,0,7),i.fill();i.strokeStyle="rgba(84,62,38,.5)",i.lineWidth=1.5;for(let n=0;n<18;n++)i.beginPath(),i.moveTo(n*t/18,0),i.lineTo(n*t/18,e),i.stroke()}),rg=()=>ge(1024,256,(i,t,e)=>{i.fillStyle="#837b7b",i.fillRect(0,0,t,e);for(let n=0;n<48;n++)for(let s=0;s<7;s++)i.fillStyle=`rgba(${en(n+s*5.3)>.5?"200,190,188":"30,26,28"},${en(n*2.7+s)*.08})`,i.fillRect(n*t/48,s*e/7,t/48,e/7);i.strokeStyle="rgba(40,34,36,.3)",i.lineWidth=2;for(let n=0;n<48;n++)i.beginPath(),i.moveTo(n*t/48,0),i.lineTo(n*t/48,e),i.stroke()}),jn={},og=()=>Object.assign(jn,{white:Z("#ffffff",{map:ke("#f3f3f1","120,120,115",70,.12)}),plainWhite:Z("#f1f1ef"),green:Z("#0a8162"),aqua:Z("#4dbfae"),olive:Z("#8d864d"),deep:Z("#0a6b52"),blue:Z("#426a79"),ceiling:Z("#aab2b3"),slot:Z("#46575a"),glass:Z("#3d4d55",{roughness:.25}),wood:Z("#5a4030"),bronze:Z("#8a6532",{metalness:.25,roughness:.5}),dome:Z("#a17f4a",{metalness:.22,roughness:.55}),iron:Z("#23302c",{roughness:.6}),gold:Z("#e0a32e",{metalness:.3,roughness:.32,emissive:"#6a4000",emissiveIntensity:.28}),blueRoof:Z("#3f6a8c",{roughness:.6}),redRoof:Z("#8e4430",{roughness:.8}),rust:Z("#8a4a2c"),slab:Z("#a39c8c",{map:ke("#ffffff","70,80,50",60,.12)}),tealRoof:Z("#6f9f94"),greyRoof:Z("#8d969c"),beigeRoof:Z("#b59b77"),yellow:Z("#dfc684"),cream:Z("#e3cda6"),brick:Z("#a5603c"),panel:Z("#cf9a68"),grey:Z("#6d615d",{roughness:.6}),copper:Z("#d08a5c",{roughness:.55}),dark:Z("#241e1b"),road:Z("#ffffff",{map:ke("#94877d","60,55,50",0,.04)}),earth:Z("#ffffff",{map:ke("#bf8c68","115,65,40",0,.03)}),forecourt:Z("#ffffff",{map:ke("#b18d7b","95,65,50",0,.045)}),sand:Z("#ffffff",{map:ke("#cbb192","120,95,70",0,.03)}),concrete:Z("#ffffff",{map:ke("#cfc4b2","110,100,85",30,.06)}),path:Z("#b9b3a2"),leaf:Z("#4c7a35"),trim:Z("#e9d6b0"),hedge:Z("#ffffff",{map:ig()}),court:Z("#ffffff",{map:p0("#b9b1a6","#aaa297")}),pink:Z("#ffffff",{map:p0("#c8a596","#b89384")}),granite:Z("#ffffff",{roughness:.45,map:sg()}),lead:Z("#ffffff",{roughness:.55,map:rg()}),trunk:Z("#6f5440"),earth2:Z("#ffffff",{map:ke("#b08a68","95,60,40",0,.05)}),paving:Z("#ffffff",{map:ke("#b7a48a","90,75,60",0,.2)}),pavers:Z("#ffffff",{map:ge(512,512,(i,t,e)=>{i.fillStyle="#8b8073",i.fillRect(0,0,t,e);for(let n=0;n<16;n++)for(let s=-1;s<8;s++){let r=150+at()*34;i.fillStyle=`rgb(${r+14},${r+2},${r-12})`,i.beginPath(),i.roundRect(s*64+n%2*32+2,n*32+2,60,28,5),i.fill()}},.5)}),redPavers:Z("#b56a58"),ground:Z("#ffffff",{map:ke("#b98a66","110,60,35",0,.02)}),leaves:Z("#ffffff",{side:Ae,alphaTest:.45,map:ge(256,256,(i,t,e)=>{for(let n=0;n<46;n++){let s=Math.sqrt(at())*98,r=at()*6.3,o=150+at()*105;i.fillStyle=`rgb(${o},${o},${o*.9})`,i.save(),i.translate(128+Math.cos(r)*s,128+Math.sin(r)*s),i.rotate(at()*6.3),i.beginPath(),i.ellipse(0,0,24,9,0,0,6.3),i.fill(),i.restore()}})})}),w=jn,j=(i,t,e,n=0,s=0,r=0,o=0)=>{let a=new sn(t,e);return a.position.set(n,s,r),a.rotation.y=o,a.castShadow=a.receiveShadow=!0,i.add(a),a},N=(i,t,e,n,s,r,o,a,l)=>j(i,new jt(e,n,s),t,r,o+n/2,a,l),mi=(i,t,e,n,s,r,o=1)=>{let a=j(i,new Ve(e,40,18,0,Math.PI*2,0,Math.PI/2),t,n,s,r);return a.scale.y=o,a},Ot=(i,t,e,n)=>{let s=new hr(t,e,n.length),r=new Qe;return n.forEach(([o,a,l,c=1,p=c,f=c,d=0],u)=>{r.position.set(o,a,l),r.scale.set(c,p,f),r.rotation.y=d,r.updateMatrix(),s.setMatrixAt(u,r.matrix)}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s),s},me=(i,t,e,n,s,r,o,a=0)=>{let l=j(i,new hi(t,e),n,s,r,o,a);return l.castShadow=!1,l},he=(i,t)=>new ci(i,{depth:t,bevelEnabled:!1,curveSegments:6}),xn=(i,t,e,n=1024,s=160)=>new Ue({transparent:!0,roughness:.8,side:Ae,depthWrite:!1,map:ge(n,s,r=>{r.font=t,r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.fillText(i,n/2,s/2,n*.97)})}),mt=(i,t,e=0)=>[(i+.11*e-433)*.2953,(t-1.45*e-562)*.2953];function Pe(i,t,e){let n=new zt,s=e[0]-t[0],r=e[1]-t[1];return n.position.set(t[0],0,t[1]),n.rotation.y=Math.atan2(-r,s),i.add(n),[n,Math.hypot(s,r)]}var qc=(i,t=kt)=>{let e=new t;return i.forEach(([n,s],r)=>r?e.lineTo(n,-s):e.moveTo(n,-s)),e.closePath(),e};function tn(i,t,e,n){let s=j(i,new ze(qc(e)),t,0,n,0);return s.rotation.x=-Math.PI/2,s.castShadow=!1,s}function ji(i,t,e,n,s,r=0){let o=he(qc(n),s),a=j(i,o,[e,t],0,r,0);return a.rotation.x=-Math.PI/2,a}function Yc(i,t,e,n,s,r){let o=(t+e)/2,a=(e-t)/2,l=s+(r-s)*.5;i.lineTo(e,n),i.lineTo(e,s),i.quadraticCurveTo(e,l-(r-s)*.06,o+a*.66,l+(r-s)*.1),i.lineTo(o,r),i.lineTo(o-a*.66,l+(r-s)*.1),i.quadraticCurveTo(t,l-(r-s)*.06,t,s),i.lineTo(t,n)}var il=(i,t,e,n,s=0)=>{let r=new Le,o=s||-.2;return r.moveTo(i-t/2,o),r.lineTo(i+t/2,o),Yc(r,i-t/2,i+t/2,s+.1,e,n),r.closePath(),r};function ks(i,t,e,n,s,r,o,a){let l=new Le,c=i+(e-n)/2;l.moveTo(c,s||-.2),l.lineTo(c+(t-1)*e+n,s||-.2);for(let p=t-1;p>=0;p--)Yc(l,c+p*e,c+p*e+n,r,o,a);return l.closePath(),l}function $n(i,t,e,n,s,r,o,a=w.white,l=w.green){e||=-.3;let c=new kt;c.moveTo(0,e),c.lineTo(t,e),c.lineTo(t,n),c.lineTo(0,n),c.closePath(),c.holes=r;let p=he(c,s),f=p.groups.pop();return p.addGroup(f.start,24,0),p.addGroup(f.start+24,f.count-24,1),j(i,p,[a,l],0,0,o)}function Pn(i,t,e,n,{pitch:s=.63,depth:r=.22,x:o=0,ry:a=0,horns:l=!1,m:c=w.white}={}){let p=Math.max(1,Math.round(t/s)),f=t/p,d=new kt;d.moveTo(0,-.12),d.lineTo(t,-.12),d.lineTo(t,l?.46:0),l&&d.quadraticCurveTo(t-.1,.1,t-.35,0);for(let h=p-1;h>=0;h--){let _=f*(h+.5);l&&h===p-1||d.lineTo(_+f/2,0),d.quadraticCurveTo(_+.17,.06,_+.14,.24),d.lineTo(_+.14,.33),d.lineTo(_,.48),d.lineTo(_-.14,.33),d.lineTo(_-.14,.24),d.quadraticCurveTo(_-.17,.06,_-f/2,0)}return l&&(d.lineTo(.35,0),d.quadraticCurveTo(.1,.08,0,.46)),d.closePath(),j(i,he(d,r),c,o,e,n,a)}function Yr(i,t,e,n,s,r,o,a,l,c=w.green){let p=new kt,f=e*n,d=s+r;p.moveTo(t,s),p.lineTo(t+f,s),p.lineTo(t+f,d+o);for(let u=e;u>=0;u--){let h=t+u*n;u<e&&(p.lineTo(h+.42,d),p.quadraticCurveTo(h+.4,d+o*.75,h+.2,d+o*.8),p.lineTo(h+.17,d+o)),u>0&&(p.lineTo(h-.17,d+o),p.lineTo(h-.2,d+o*.8),p.quadraticCurveTo(h-.4,d+o*.75,h-.42,d))}p.closePath(),j(i,he(p,a),c,0,0,l)}function Gs(i,t,e,n,s,r,o){let a=[],l=[],c=Math.round((n-.3)/.17);for(let p=0;p<e;p++){for(let f=0;f<c;f++)a.push([t+p*n+.15+(n-.3)*(f+.5)/c,s+r/2,o,.03,r,.03]);l.push([t+(p+.5)*n,s+r,o,n-.2,.05,.05],[t+(p+.5)*n,s+r+.17,o,n-.2,.035,.035])}Ot(i,new jt(1,1,1),w.plainWhite,[...a,...l])}var pi=(i,t,e,n,s,r,o=w.green)=>Ot(i,new Gt(1,1,1,14),o,t.map(a=>[a,(e+n)/2,r,s,n-e,s])),ue=(i,t)=>Array.from({length:i},(e,n)=>t(n));function m0(i,t,e,n,{n:s,low:r,grille:o,hall:a,sign:l,open:c=0}){let[p,f]=Pe(i,t,e),d=f/s,u=d*.8,h=7.2;$n(p,f,2.85,h,.3,[ks(0,s,d,u,3.25,5,5.22,5.95)],-.3),Pn(p,f,h,-.26),Yr(p,0,s,d,3.25,.34,.32,.36,-.31),pi(p,ue(s+1,S=>Math.min(Math.max(S*d,.1),f-.1)),3.9,5.03,.125,-.15),Gs(p,0,s,d,3.59,.42,-.15),N(p,w.ceiling,f,.4,3.2,f/2,2.86,-1.9),N(p,w.ceiling,f,.2,n-.7,f/2,6.35,-n/2),c&&N(p,w.ceiling,f,.3,n-3.6,f/2,3,-n/2-1.5);let _=f-c*d;N(p,w.blue,_,4,.2,_/2,3,-2.9),c&&N(p,w.blue,.2,4,n-3,_,3,-n/2-1.4);for(let S=1;S<s-c;S+=3)N(p,S%2?w.wood:w.slot,.9,S%2?2.1:.7,.06,(S+.5)*d,S%2?3.35:5.1,-2.77);let g=new Le,m=.28,x=r[r.length-1];g.moveTo(r[0][0]+m,-.2),g.lineTo(x[0]+x[1]-m,-.2);for(let S=r.length-1;S>=0;S--)Yc(g,r[S][0]+m,r[S][0]+r[S][1]-m,1.78,2.02,2.76);g.closePath(),$n(p,f,0,2.95,.3,[g],-1.2),pi(p,r.slice(1).map(S=>S[0]),0,1.8,.15,-1.05),N(p,w.blue,f,2.95,.2,f/2,0,-4.3);for(let S=0;S<r.length;S+=2)N(p,w.slot,1.1,1.1,.06,r[S][0]+r[S][1]/2,1,-4.17);if(o){let[S,y]=r[r.length-1];Ot(p,new jt(1,1,1),w.plainWhite,[...ue(18,T=>[S+.35+T*(y-.7)/17,1.25,-1.05,.035,2.5,.035]),...ue(13,T=>[S+y/2,.1+T*.2,-1.05,y-.6,.035,.035])])}if(N(p,w.concrete,f-.3,.16,4.2,f/2,0,-2.2),r[0][0]>1){let S=r[0][0];N(p,w.blue,S+.1,2.9,.12,S/2,0,-1),N(p,w.wood,.95,2.05,.06,S*.62,0,-.92),N(p,w.glass,.7,.8,.06,S*.2,1.1,-.92)}l&&me(p,3,.3,l,f*.79,3.05,.02);let M=new zt;M.position.set(f,0,-n),M.rotation.y=Math.PI,p.add(M);let v=Math.round(f/3.3),b=f/v;if($n(M,f,0,h,.3,[...c?[]:[ks(0,v,b,b*.86,0,1.85,2.05,2.75)],...c?[ks(.15,c,d,u,3.6,5,5.22,5.95)]:[]],-.3),c&&(Gs(M,.15,c,d,3.6,.5,-.15),pi(M,ue(c,S=>.15+(S+1)*d),3.6,5.03,.12,-.15)),Pn(M,f,h,-.26),c?ag(M,f):(pi(M,ue(v-1,S=>(S+1)*b),0,1.9,.16,-.15),N(M,w.blue,f,2.9,.1,f/2,0,-2)),!c)for(let S=0;S<v;S++)N(M,w.wood,1.3,1.2,.08,(S+.5)*b,.95,-1.92),(S+.5)*b>c*d+.9&&N(M,w.glass,1.5,1.1,.1,(S+.5)*b,4.4,.01);a&&me(M,7.5,.6,xn(a,'700 96px "Instrument Sans",sans-serif',"#9c7a3c"),a.length>5?f-6:f/2,3.3,.03);for(let S of[.12,f-.12])N(p,w.white,.24,h-2.9,n-.4,S,2.9,-n/2),N(p,w.white,.24,2.95,n-1.4,S,0,-n/2-.5);return{g:p,L:f,H:h}}function ag(i,t){let e=t-7,n=5.9,s=1.35,r=18,o=3.3/n,a=3.4/n,l=[],c=Z("#c3c8c4"),p=(h,_,g,m=w.white)=>{let x=new kt(h.map(M=>new dt(e+M[0],M[1])));if(g){let M=new Le;M.absarc(e+g[0],g[1],g[2],0,Math.PI*2,!0),x.holes=[M]}j(i,he(x,.16),m,0,0,_)};for(let h=0;h<r;h++){let _=e+(h+.5)*n/r;l.push([_,o*(h+.5)*n/r,.1+s/2,n/r,.2,s],[_,3.3+a*(h+.5)*n/r,.1+s/2,n/r,.2,s])}Ot(i,new jt(1,1,1),w.concrete,l),N(i,w.white,1.1,.2,s+.2,e+n+.5,3.15,.1+s/2),N(i,w.white,1.5,.2,s+.2,e-.7,3.2,.1+s/2);let f=.1+s;p([[-.5,0],[.4,0],[n,2.95],[n+1.05,2.95],[n+1.05,4.3],[n,4.3],[0,1],[-.5,1]],f),p([[-1.5,3.05],[.1,3.05],[n,6.35],[n+1.05,6.35],[n+1.05,7.75],[n,7.7],[0,4.3],[-1.5,4.3]],f);let d=f-.5;p([[.4,0],[n+1.05,0],[n+1.05,6.4],[n,6.4],[.3,3.2],[.3,.6]],d,[3.6,3.75,.55],c),N(i,w.slot,1.3,1.3,.04,e+3.6,3.1,d-.1),N(i,w.slot,.9,.95,.05,e+4.9,.9,d+.16),N(i,w.plainWhite,.04,.95,.07,e+4.9,.9,d+.17);let u=j(i,new Xe(.57,.06,8,40),Z("#2c8f7c"),e+3.6,3.75,d+.17);u.castShadow=!1,N(i,w.plainWhite,.85,2,.06,e-1.7,0,.02),Ot(i,new jt(1,1,1),w.slot,ue(21,h=>[e-2.2+h%7*.2,5.5+Math.floor(h/7)*.22,.02,.13,.14,.04])),N(i,w.white,2.2,.14,.5,e-1.2,6,.2)}var Zr=(i,t,e,n,s,r,o)=>{let a=new zt;for(let l of[-1,1]){let c=N(a,t,e,.08,n/2+.1,0,0,l*n/4);c.rotation.x=l*.09}a.position.set(s,r,o),i.add(a)};function lg(i){let[t,e]=Pe(i,mt(655,531.7,7.4),mt(626,666.7,7.4)),n=7.8,s=10,r=10.4,o=(e-r-.3)/s,a=7.9;$n(t,e,2.52,a,.3,[ks(r,s,o,o*.9,3,4.65,4.85,5.85)],-.3),Pn(t,e,a,-.26,{horns:!0}),Yr(t,r,s,o,3,.22,.2,.36,-.31),Gs(t,r,s,o,3.22,.55,-.15),pi(t,ue(s+1,c=>r+c*o),3.3,4.7,.13,-.15),N(t,w.blue,e-r,4,.2,(e+r)/2,2.8,-2.6),N(t,w.ceiling,e-r,.2,2.6,(e+r)/2,6.6,-1.5),N(t,w.ceiling,e,.4,4,e/2,2.54,-2);for(let c of[2.4,4.4,6.6,8.6])N(t,w.glass,.95,1.1,.1,c,4,0);for(let c=0;c<s;c++)N(t,c%2?w.wood:w.glass,.95,c%2?2.1:1.1,.06,r+(c+.5)*o,c%2?2.95:3.8,-2.47);$n(t,e,0,2.6,.3,[il(e*.6,5.4,2.1,2.45)],-1.6),N(t,w.slot,5.4,2.5,.1,e*.6,0,-4);for(let c=0;c<13;c++){let p=1.6+c*3.15;Math.abs(p-e*.6)>3.6&&N(t,c%3===1?w.wood:w.glass,c%3===1?.95:1.25,c%3===1?2.05:1.1,.08,p,c%3===1?0:1,-1.29)}pi(t,ue(12,c=>.15+c*(e-.3)/11),0,2.56,.07,-.14,w.deep),N(t,w.white,e,a,.3,e/2,0,-n+.15),Pn(t,e,a,-n+.05),N(t,w.white,.3,a,n-1.6,.15,0,-n/2-.8),N(t,w.white,.3,a-2.5,1.7,.15,2.5,-.9),Pn(t,n-.4,a,0,{x:.04,ry:Math.PI/2}).position.z=-.1;let l=new zt;l.position.set(e,0,0),l.rotation.y=Math.PI/2,t.add(l),$n(l,n,2.52,a,.3,[ks(.35,1,3.3,2.9,3,4.75,4.95,5.85)],-.3),Pn(l,n,a,-.26),Yr(l,.35,1,3.3,3,.22,.2,.36,-.31),Gs(l,.35,1,3.3,3.22,.55,-.15),N(l,w.white,n-1.6,2.6,.3,n/2+.8,0,-.35),N(l,w.wood,.9,2.05,.06,3.2,0,-.18);for(let c of[2.1,4.5])N(l,w.glass,.8,1.1,.06,c,1,-.18);Zr(t,w.redRoof,e-.6,n-.8,e/2,7.45,-n/2)}function cg(i,t){let[e,n]=Pe(i,mt(609,776,8.4),mt(617,815,8.4)),s=9.5,r=8.34,o=n/2,a=()=>[il(o-.08,3.8,2.38,3.62),il(o-4.18,1.65,2.12,2.93),il(o+4.06,1.76,2.12,2.93),ks(o-4.62,4,2.31,2.02,4.74,6.56,6.95,7.52)],l=(m,x)=>{let M=new zt;return M.position.set(x?n:0,0,m),M.rotation.y=x,e.add(M),$n(M,n,0,r,.36,a(),-.36),Pn(M,n,r,-.24,{horns:!0}),Yr(M,o-4.62,4,2.31,4.74,.42,.3,.42,-.37),Gs(M,o-4.62,4,2.31,5.16,.42,-.18),pi(M,[o-2.31,o,o+2.31],5.46,6.6,.14,-.18),M},c=l(0,0);l(-s,Math.PI);for(let m of[.15,n-.15])N(e,w.white,.3,r,s-.7,m,0,-s/2),Pn(e,s-.3,r,-.15,{x:m<1?.02:n-.24,ry:Math.PI/2});N(e,w.blue,n-.6,.5,s-.7,o,4.1,-s/2),N(e,w.slab,n-.5,.25,s-.5,o,7.95,-s/2),N(e,w.ceiling,n-.6,.1,s-.7,o,7.84,-s/2);for(let[m,x]of[[.3,o-5.02],[o-3.33,o-2],[o+1.84,o+3.16],[o+4.96,n-.3]])N(e,w.blue,x-m,4.1,s-.72,(m+x)/2,0,-s/2);for(let m of[-3.2,-6.4])pi(e,[o-2.31,o,o+2.31],4.6,7.9,.16,m);N(e,w.blue,.1,3.3,s-.8,.36,4.6,-s/2),N(e,w.wood,.06,2.1,.9,.44,4.6,-3);for(let[m,x,M,v]of[[o-.08,3.84,1.45,2],[o-4.18,1.69,.68,1.9],[o+4.06,1.8,.72,1.9]]){let b=new kt;b.moveTo(m-x/2,0),b.lineTo(m+x/2,0),b.lineTo(m+x/2,4.1),b.lineTo(m-x/2,4.1),b.closePath();let S=new Le;S.moveTo(m-M,0),S.lineTo(m+M,0),S.lineTo(m+M,v),S.absellipse(m,v,M,M*1.12,0,Math.PI,!1),S.closePath(),b.holes=[S],j(e,he(b,.25),[w.blue,w.green],0,0,-2.6);for(let y of[-1,1])hg(e,m+y*(M-.03),-2.62,M*.98,v+M*.7,y)}me(c,8.46,3,t("gate.webp"),o-.08,3.27,.035),N(c,w.slot,.28,.34,.14,o-.1,4.68,.1),me(c,.56,.16,xn("SUFHI GATE",'700 110px "Instrument Sans",sans-serif',"#6d6455",640),o+2.36,1.88,.02);let p=new zt;p.position.set(o+.08,0,-1.67-2.46),e.add(p);let f=4.92,d=11.22;N(p,w.white,f-.04,d-8,f-.04,0,8,0),N(p,w.slab,f-.5,.1,f-.5,0,d-.06,0);let u=xn("ILORIN",'700 120px "Instrument Serif","Times New Roman",serif',"#7b5a30",512,128),h=t("medal.webp");for(let m=0;m<4;m++){let x=new zt;x.rotation.y=-m*Math.PI/2,p.add(x);let M=new kt;M.moveTo(-f/2,-.1),M.lineTo(f/2,-.1),M.lineTo(f/2,.66),M.quadraticCurveTo(f/2-.12,.34,f/2-.55,.3),M.lineTo(-f/2+.55,.3),M.quadraticCurveTo(-f/2+.12,.34,-f/2,.66),M.closePath(),j(x,he(M,.2),w.white,0,d,f/2-.2);for(let b of[-2.15,-1.72,-1.27,1.27,1.72,2.15])N(x,w.slot,.13,2.25,.06,b,8.25,f/2-.02);N(x,w.bronze,2.66,.05,.08,0,10.5,f/2),N(x,w.plainWhite,2.3,2.2,.04,0,8.3,f/2-.01),me(x,2,.5,u,0,10.98,f/2+.03);let v=j(x,new Gt(.82,.82,.12,48),w.bronze,0,9.58,f/2+.05);v.rotation.x=Math.PI/2,me(x,1.62,1.62,h,0,9.58,f/2+.12)}mi(p,w.dome,1.91,0,d,0,1.08),j(p,new Gt(.03,.04,3.4,8),w.plainWhite,-.12,d+1.93,f/2-.35).rotation.z=.07;let _=j(p,new hi(.82,.5,12,1),new Ue({side:Ae,roughness:.9,map:ge(96,48,m=>{m.fillStyle="#0b7d4b",m.fillRect(0,0,96,48),m.fillStyle="#fff",m.fillRect(32,0,32,48)})}),-.66,d+3.25,f/2-.35),g=_.geometry.attributes.position;for(let m=0;m<g.count;m++){let x=g.getX(m)-.41;g.setZ(m,Math.sin(x*6)*.07),g.setY(m,g.getY(m)+x*.5)}_.geometry.computeVertexNormals(),N(e,Z("#7d8a3c"),2,.03,3,1.5,8.2,-5.5)}function hg(i,t,e,n,s,r){let o=new zt,a=(d,u,h,_,g=.022)=>{let m=Math.hypot(h-d,_-u),x=j(o,new Gt(g,g,m,6),w.iron,(d+h)/2,(u+_)/2,0);x.rotation.z=Math.atan2(d-h,_-u)},l=(d,u,h,_=1)=>{let g=ue(16,m=>{let x=m/15*Math.PI*2.6,M=h*(1-m/19);return new V(d+_*Math.cos(x)*M,u+Math.sin(x)*M,0)});j(o,new Cs(new Dn(g),22,.016,5),w.iron)},c=s-.15;a(0,0,0,c,.035),a(n,0,n,c*.72,.035),a(0,.06,n,.06),a(0,.72,n,.72),a(0,c*.8,n,c*.62),a(0,c*.88,n,c*.7);let p=Math.max(3,Math.round(n/.2));for(let d=1;d<p;d++){let u=d*n/p,h=c*(.62-.1*Math.sin(d/p*Math.PI));a(u,.72,u,h,.014),j(o,new An(.03,.14,6),w.iron,u,h+.06,0)}let f=Math.max(2,Math.round(n/.34));for(let d=0;d<f;d++){let u=(d+.5)*n/f;l(u,.54,n/f*.4,d%2?1:-1),l(u,.24,n/f*.4,d%2?-1:1)}l(n*.3,c*.94,n*.17),l(n*.62,c*.83,n*.15,-1),o.position.set(t,.03,e),o.rotation.y=r<0?Math.PI/2-.16:Math.PI/2+.16,i.add(o)}function ug(i){let t=Z("#ffffff",{map:ge(512,512,(u,h,_)=>{u.fillStyle="#0d8463",u.fillRect(0,0,h,_);for(let g=0;g<5200;g++)u.fillStyle=at()>.5?"rgba(0,50,40,.1)":"rgba(170,240,215,.09)",u.fillRect(at()*h,at()*_,1+at()*5,1+at()*2);for(let g=0;g<12;g++){u.fillStyle=`rgba(${at()>.6?"170,100,75":"190,205,195"},.3)`;let m=at()*h,x=at()*_;for(let M=0;M<12;M++)u.fillRect(m+at()*34,x+at()*16,2+at()*8,1+at()*5)}},.5)}),[e,n]=mt(574.6,780.4),s=new zt;s.position.set(e-.84,0,n-.17),s.scale.set(1.22,1,1.22),i.add(s);let r=(u,h,_,g)=>{let m=new kt,x=u.map(b=>b[0]),M=u.map(b=>b[1]).reverse();[...x,...M].forEach(([b,S],y)=>y?m.lineTo(b,-S):m.moveTo(b,-S)),m.closePath();let v=j(s,he(m,h),_,0,g,0);v.rotation.x=-Math.PI/2},o=new Dn([[582.9,774.8],[579.7,771.4],[576.1,770.5],[573,772.3],[569,776.7],[567.1,781],[567,785],[568.4,788],[573.2,789.2],[579.5,789.9],[581.5,785.9],[581.7,780]].map(u=>{let[h,_]=mt(...u);return new V(h-e,0,_-n)}),!1,"centripetal").getSpacedPoints(110),a=u=>o.map((h,_)=>{let g=o[Math.max(_-1,0)],m=o[Math.min(_+1,o.length-1)],x=Math.hypot(m.x-g.x,m.z-g.z);return[[h.x,h.z],[h.x+(m.z-g.z)/x*u,h.z-(m.x-g.x)/x*u]]});r(a(.24),1.22,t,0),r(a(.28),.05,w.greyRoof,1.22);let l=new Dn([[583.6,773],[592,770.8],[600,769],[610,766.5]].map(u=>{let[h,_]=mt(...u);return new V(h,0,_)})).getSpacedPoints(24),c=(u,h)=>{let _=[],g=[],m=[],x=h[0].length,M=0;h.forEach((b,S)=>{S&&(M+=Math.hypot(b[0][0]-h[S-1][0][0],b[0][2]-h[S-1][0][2])),b.forEach(y=>{_.push(...y),g.push(M/4,y[1]/4)})});for(let b=1;b<h.length;b++)for(let S=1;S<x;S++){let y=(b-1)*x+S-1,T=y+1,I=y+x,P=I+1;m.push(y,T,I,T,P,I)}let v=new Se;v.setAttribute("position",new Kt(_,3)),v.setAttribute("uv",new Kt(g,2)),v.setIndex(m),v.computeVertexNormals(),u.side=Ae,j(i,v,u)},p=l.map((u,h)=>{let _=l[Math.max(h-1,0)],g=l[Math.min(h+1,l.length-1)],m=Math.hypot(g.x-_.x,g.z-_.z)||1;return{x:u.x,z:u.z,u:(g.z-_.z)/m,v:-(g.x-_.x)/m,low:Ni(u.x,u.z)-.2,top:1.22+h/(l.length-1)*(Zc-.1)}});for(let u of[-.12,.12])c(t,p.map(h=>[[h.x+h.u*u,h.low,h.z+h.v*u],[h.x+h.u*u,h.top,h.z+h.v*u]]));let f=Z("#8d969c");c(f,p.map(u=>[[u.x-u.u*.14,u.top,u.z-u.v*.14],[u.x-u.u*.14,u.top+.05,u.z-u.v*.14],[u.x+u.u*.14,u.top+.05,u.z+u.v*.14],[u.x+u.u*.14,u.top,u.z+u.v*.14]])),c(t,[p[0],p[0]].map((u,h)=>[[u.x+u.u*(h?.12:-.12),u.low,u.z+u.v*(h?.12:-.12)],[u.x+u.u*(h?.12:-.12),u.top,u.z+u.v*(h?.12:-.12)]])),ji(s,w.concrete,w.concrete,a(.12).map(u=>u[1]),.3);let d=Z("#c9c5b8");[[.75,1.15,.03,1],[.35,.4,.1,0],[-.05,-.4,0,0],[-.5,-1.05,-.05,0]].forEach(([u,h,_,g])=>{let m=new zt,x=g?w.green:d;m.position.set(u,.3,h),m.rotation.x=_,m.scale.set(.82,1,.82),s.add(m),j(m,new Gt(.085,.095,.74,12),x,0,.37,0);for(let M=0;M<(g?9:2);M++){let v=j(m,new Xe(.088,.014,5,14),x,0,g?.06+M*.075:.08+M*.56,0);v.rotation.x=Math.PI/2+.2}g||j(m,new Gt(.095,.095,.26,12),w.deep,0,.36,0);for(let M of[-1,1])j(m,new Ve(.05,10,8),Z("#55504a"),0,.79,M*.07).scale.set(1,1.7,.8)})}function Qa(i,t,e){let s="#6f675c",r="#98907f",o="#e9e6da";return new Ue({roughness:.9,map:ge(Math.round(t*90),Math.round(e*90),a=>{a.scale(90,90),a.fillStyle="#dec583",a.fillRect(0,0,t,e),a.lineJoin="round";let l=(m,x)=>{a.strokeStyle=m,a.lineWidth=x,a.stroke()},c=(m,x,M,v=.2)=>{a.beginPath();for(let b=0;b<4;b++){let S=b*Math.PI/2-Math.PI/2,y=S+Math.PI/4;a.lineTo(m+Math.cos(S)*M,x+Math.sin(S)*M*1.2),a.quadraticCurveTo(m+Math.cos(y)*M*v,x+Math.sin(y)*M*v,m+Math.cos(S+Math.PI/2)*M,x+Math.sin(S+Math.PI/2)*M*1.2)}a.closePath()},p=(m,x,M)=>{c(m,x,M*1.12),a.fillStyle=s,a.fill(),l("#fff",.03);for(let v of[-1,1]){a.save(),a.translate(m,x),a.rotate(v*.78);for(let[b,S,y]of[[.27,s,0],[.22,o,1],[.17,r,1],[.1,s,1],[.05,o,1]])a.beginPath(),a.roundRect(-M*b,-M*1.22+(.27-b)*M,M*b*2,M*2.44-(.27-b)*2*M,M*b),a.fillStyle=S,a.fill();a.restore()}a.save(),a.translate(m,x),a.rotate(.78),a.strokeStyle=o,a.lineWidth=M*.035;for(let v=-2;v<=2;v++)a.beginPath(),a.moveTo(v*M*.1,-M*.26),a.lineTo(v*M*.1,M*.26),a.stroke(),a.beginPath(),a.moveTo(-M*.26,v*M*.1),a.lineTo(M*.26,v*M*.1),a.stroke();a.restore()},f=(m,x,M)=>{c(m,x,M*.5,.25),a.fillStyle=o,a.fill(),l(s,M*.13),c(m,x,M*.2),a.fillStyle=s,a.fill(),a.beginPath(),a.moveTo(m,x-M*.6),a.lineTo(m,x-M),a.moveTo(m,x+M*.6),a.lineTo(m,x+M*1.05),l(s,M*.09)},d=(m,x,M,v)=>{for(let[b,S]of[[.5,s],[.4,o],[.34,r],[.26,o]])a.beginPath(),a.moveTo(m-v*b,M),a.lineTo(m-v*b,x+v*.4),a.quadraticCurveTo(m-v*b,x+v*(.5-b),m,x+v*(.5-b)-(b>.45?v*.22:0)),a.quadraticCurveTo(m+v*b,x+v*(.5-b),m+v*b,x+v*.4),a.lineTo(m+v*b,M),a.closePath(),a.fillStyle=S,a.fill();for(let b=x+v;b<M-v*.2;b+=v*.62)a.beginPath(),a.moveTo(m,b-v*.3),a.lineTo(m+v*.17,b),a.lineTo(m,b+v*.3),a.lineTo(m-v*.17,b),a.closePath(),l(s,v*.06)},u=(m,x,M,v)=>{for(let b=0;b<v;b++){let S=x+b*M*1.12;for(let y of[-1,1]){a.save(),a.translate(m,S),a.rotate(y*Math.PI/4);for(let[T,I]of[[.27,s],[.22,o],[.18,r],[.12,s],[.07,o]])a.beginPath(),a.roundRect(-M*T,-M*.72+(.27-T)*M,M*2*T,M*1.44-(.27-T)*2*M,M*T),a.fillStyle=I,a.fill();a.restore()}}a.beginPath(),a.moveTo(m,x-M*.62),a.lineTo(m,x-M*.85),a.moveTo(m,x+(v-1)*M*1.12+M*.6),a.lineTo(m,x+(v-1)*M*1.12+M*.9),l(s,.06)},h=(m,x,M,v)=>{a.save(),a.translate(m,x),a.scale(M,v);for(let[b,S]of[[1,s],[.8,r]]){a.beginPath();for(let y=0;y<4;y++){let T=y*Math.PI/2;a.lineTo(Math.cos(T)*b,Math.sin(T)*b),a.quadraticCurveTo(Math.cos(T+Math.PI/4)*.3*b,Math.sin(T+Math.PI/4)*.3*b,Math.cos(T+Math.PI/2)*b,Math.sin(T+Math.PI/2)*b)}a.closePath(),a.fillStyle=S,a.fill()}a.fillStyle=o;for(let[b,S]of[[0,0],[0,.3],[0,-.3],[.26,0],[-.26,0],[.13,.15],[-.13,.15],[.13,-.15],[-.13,-.15]])a.beginPath(),a.moveTo(b,S-.11),a.lineTo(b+.08,S),a.lineTo(b,S+.11),a.lineTo(b-.08,S),a.closePath(),a.fill();a.restore()},_=(m,x,M)=>{a.beginPath(),a.moveTo(m,x),a.lineTo(m+.13,x+.46),a.lineTo(m+.03,x+.43),a.lineTo(m+.03,x+.6),a.lineTo(m-.03,x+.6),a.lineTo(m-.03,x+.43),a.lineTo(m-.13,x+.46),a.closePath(),a.fillStyle=s,a.fill(),a.beginPath(),a.moveTo(m,x+.6),a.lineTo(m,M),l(s,.045);for(let v of[.48,.97])a.beginPath(),a.ellipse(m,x+(M-x)*v,.05,.075,0,0,7),a.fillStyle=o,a.fill(),l(s,.02)},g=(m,x,M)=>u(m,x,M,1);if(i==="stars"){let m=x=>t-x;for(let x=5.49;x<t;x+=1.77)h(m(x),1.24,.87,.75),h(m(x),2.57,.3,.52);d(m(4.46),.72,e,.72),d(m(2),.72,e,.72),p(m(3.05),1.25,.62);{let x=m(3.05);a.beginPath(),a.moveTo(x,2.02),a.lineTo(x,2.35),l(s,.07),c(x,2.75,.24,.3),a.fillStyle=o,a.fill(),l(s,.07);for(let M of[-1,1])a.beginPath(),a.arc(x+M*.27,2.84,.07,0,7),l(s,.05);a.beginPath(),a.moveTo(x,3),a.lineTo(x,3.35),l(s,.06)}u(m(.9),.93,.62,3),_(m(.22),.4,2.85)}else if(i==="side"){_(.2,.4,2.85);for(let m of[.85,1.85,3.3,4.2]){for(let[x,M]of[[.4,s],[.33,o],[.27,s]])a.beginPath(),a.moveTo(m-x,e),a.lineTo(m-x,1.75-x*.2),a.lineTo(m,1.85-x),a.lineTo(m+x,1.75-x*.2),a.lineTo(m+x,e),a.closePath(),a.fillStyle=M,a.fill();for(let[x,M]of[[.21,o],[.17,s],[.14,o]])a.beginPath(),a.moveTo(m-x,e),a.lineTo(m-x,1.95),a.arc(m,1.95,x,Math.PI,0),a.lineTo(m+x,e),a.closePath(),a.fillStyle=M,a.fill();for(let x of[2.06,2.34,2.62])c(m,x,.1,.4),a.fillStyle="#fff",a.fill(),l(s,.035);a.beginPath(),a.moveTo(m,.5),a.lineTo(m,1.48),l(s,.035),h(m,.88,.2,.24),h(m,.52,.08,.14)}for(let m of[1.12,2.2])g(2.58,m,.42)}else if(i==="crosses"){for(let m of[9.4,7.45,5.6])p(t-m,1.5,.66);for(let[m,x,M]of[[t-4.22,t-2.28,t-.56]])d(m,1.05,e,.7),p(x,1.92,1.12),f(x,3.4,.42),d(M,1.05,e,.66)}else{d(.74,1,e,.66),p(2.45,1.92,1.12),f(2.45,3.4,.42),d(4.2,1,e,.7);for(let m=7;m<t-1;m+=1.7)c(m,1.5,.55,.45),a.fillStyle=r,a.fill(),l(s,.06)}})})}function M0(i,t,e,n,s,r,o=.2,a=0){let l=Math.round(t/s),c=t/l,p=new kt;p.moveTo(0,-.1),p.lineTo(t,-.1),p.lineTo(t,0);for(let f=l-1;f>=0;f--){let d=(f+.5)*c;p.quadraticCurveTo(d+c*.42,c*.45,d+c*.08,c*.5),a&&p.lineTo(d,c*.5+a),p.lineTo(d-c*.08,c*.5),p.quadraticCurveTo(d-c*.42,c*.45,f*c,0)}p.closePath(),j(i,he(p,o),r,0,e,n)}function Fc(i,t,e,n,s,r,o=.2){let a=Math.round(t/s),l=t/a,c=l/2,p=[],f=new kt;f.moveTo(0,-.12),f.lineTo(t,-.12),f.lineTo(t,.1);for(let d=a-1;d>=0;d--){let u=(d+.5)*l,h=new Le;f.absellipse(u,.1,c,c*.95,0,Math.PI,!1),h.moveTo(u-c*.7,.04),h.lineTo(u+c*.7,.04),h.lineTo(u+c*.7,.1),h.absellipse(u,.1,c*.7,c*.66,0,Math.PI,!1),h.closePath(),p.push(h)}f.closePath(),f.holes=p,j(i,he(f,o),r,0,e,n)}var $i=(i,t,e,n,s,r)=>{N(i,w.plainWhite,s+.2,r+.2,.1,t,e-.1,n),N(i,w.glass,s,r,.06,t,e,n+.05),N(i,w.plainWhite,.07,r,.05,t,e,n+.09),N(i,w.plainWhite,s,.07,.05,t,e+r*.62,n+.09)};function fg(i,t,e,n=0){let r=Math.round(t/1.05),o=t/r,a=new kt;a.moveTo(0,2.7),a.lineTo(t,2.7),a.lineTo(t,2.7-.62);for(let l=r-1;l>=0;l--){let c=(l+.5)*o,p=o/2-.11;a.lineTo(c+p,2.7-.62),a.absarc(c,2.7-.62+.02,p,0,Math.PI,!1),a.lineTo(l*o,2.7-.62)}a.closePath(),j(i,he(a,.22),e,0,0,.5),N(i,e,t+n,.14,.86,t/2,2.7,.4);for(let l=0;l<=r;l++)N(i,e,.2,2.7-.5,.6,Math.min(Math.max(l*o,.1),t-.1),0,.4)}function dg(i,t){let e=Z("#ffffff",{map:ge(1024,1024,(f,d,u)=>{f.fillStyle="#d3c3a4",f.fillRect(0,0,d,u);for(let m=0;m<2600;m++)f.fillStyle=`rgba(${["150,105,70","235,222,195","120,100,75","205,170,125"][m%4]},.07)`,f.beginPath(),f.ellipse(at()*d,at()*u,6+at()*60,3+at()*16,at()*.6-.3,0,7),f.fill();let h=5,_=ue(h+1,m=>ue(h+1,x=>[(x+(x%h?(at()-.5)*.35:0))*d/h,(m+(m%h?(at()-.5)*.35:0))*u/h]));for(let m=0;m<=h;m++)_[h][m][0]=_[0][m][0],_[m][h][1]=_[m][0][1];let g=(m,x,M)=>{f.beginPath(),f.moveTo(...m);for(let v=1;v<9;v++)f.lineTo(m[0]+(x[0]-m[0])*v/9+(at()-.5)*7,m[1]+(x[1]-m[1])*v/9+(at()-.5)*7);f.lineTo(...x),f.strokeStyle="rgba(150,112,78,.35)",f.lineWidth=M*2.6,f.stroke(),f.strokeStyle="rgba(88,66,48,.85)",f.lineWidth=M,f.stroke()};for(let m=0;m<=h;m++)for(let x=0;x<=h;x++)x<h&&g(_[m][x],_[m][x+1],2.4),m<h&&g(_[m][x],_[m+1][x],2.4),x<h&&m<h&&at()>.72&&g(_[m][x],_[m+1][x+1],1.3)},.06666666666666667)});tn(i,e,[[641,773],[645,750],[700,742],[722,775],[726,830],[712,838],[655,845],[645,812]].map(f=>mt(...f)),.05);{let[f]=Pe(i,mt(645,776),mt(654,824)),d=new kt([[0,0],[1.9,.2],[1.6,1.5],[.2,1.75]].map(g=>new dt(...g)));d.holes=[new Le([[.2,.2],[1.65,.38],[1.42,1.32],[.36,1.52]].map(g=>new dt(...g)))];let u=j(f,he(d,.3),w.aqua,.9,0,-.6);u.rotation.x=-Math.PI/2;let h=N(f,w.earth,1.35,.16,1.25,1.85,0,-1.45);h.castShadow=!1;let _=[];for(let g=0;g<26;g++){let m=g/25;_.push([1.4-m*.6+Math.sin(g*2.1)*.07,.055,-.4+m*2.2-(m>.2,0),.12+Math.abs(Math.sin(g*1.7))*.14,.03,.3,Math.sin(g*3.3)*.5])}Ot(f,new jt(1,1,1),w.dark,_).castShadow=!1}let[n,,s,r,o]=(()=>{let f=mt(719,785,5),d=mt(726,836,5),[u,h]=Pe(i,f,d),_=[(d[0]-f[0])/h,(d[1]-f[1])/h];return[u,h,f,_,[-_[1],_[0]]]})(),a=(f,d)=>[s[0]+r[0]*f+o[0]*d,s[1]+r[1]*f+o[1]*d];{let[h,_]=Pe(i,a(-15.3,4.7),a(-2.7,4.7)),g;N(h,w.yellow,_-.04,5.96,11.5,_/2,0,-11.5/2-.02),me(h,_,5.96,Qa("stars",_,5.96),_/2,5.96/2,.01),Fc(h,_,5.96,-.2,.9,w.yellow),N(h,w.rust,_-.4,.12,11.5-.4,_/2,5.96,-11.5/2-.1);for(let D=5.3;D<_-.5;D+=1.2){let U=new kt;g=_-D,U.moveTo(g-.46,.06),U.lineTo(g+.46,.06),U.lineTo(g+.46,2.62),U.quadraticCurveTo(g+.42,2.8,g+.25,2.8),U.lineTo(g-.25,2.8),U.quadraticCurveTo(g-.42,2.8,g-.46,2.62),U.closePath(),j(h,new ze(U),w.dark,0,0,.02).castShadow=!1,N(h,w.beigeRoof,.9,.34,.04,g,.06,.02)}g=_-3.05,$i(h,g,1,.03,.95,1.3),N(h,w.yellow,1.5,.08,.3,g,2.44,.14),g=_-.9;let m=(D,U,B,E,R=0)=>{let A=new kt;A.moveTo(g-D,R),A.lineTo(g+D,R),A.lineTo(g+D,U-D),A.absarc(g,U-D,D,0,Math.PI,!1),A.closePath(),j(h,new ze(A),B,0,0,E).castShadow=!1},x=Z("#a3bb42");m(.62,2.82,w.deep,.02),m(.57,2.77,x,.03),N(h,w.slot,1.1,2.18,.03,g,.02,.03),m(.37,1.88,x,.07,.22),m(.25,1.72,w.slot,.08,.35);for(let D=0;D<4;D++){let U=j(h,new Gt(.1,.1,.03,12),w.slot,g,2.46,.05);U.scale.set(.45,1,2.1),U.rotation.set(Math.PI/2,D*Math.PI/4,0)}let[M,v]=Pe(i,a(-2.7,4.7),a(-2.7,0)),b=5.96;me(M,v,b,Qa("side",v,b),v/2,b/2,.01),Fc(M,v,5.96,-.2,.9,w.yellow);let S=6,y=v/S,T=3.06,I=new kt;I.moveTo(0,T),I.lineTo(v,T),I.lineTo(v,2.5);for(let D=S-1;D>=0;D--){let U=(D+.5)*y,B=y/2-.08;I.lineTo(U+B,2.5),I.absarc(U,2.56,B,0,Math.PI,!1),I.lineTo(D*y,2.5)}I.closePath(),j(M,he(I,.4),w.yellow,0,0,0);for(let D=0;D<=S;D++)N(M,w.yellow,.16,2.5,.34,Math.min(Math.max(D*y,.08),v-.08),0,.17);N(M,w.olive,v,2.5,.03,v/2,.02,.02),N(M,w.plainWhite,.85,.6,.35,v-.6,.12,.8);let P=j(M,new Gt(.22,.22,.02,20),w.slot,v-.75,.42,.985);P.rotation.x=Math.PI/2}{let _=[-2.5,-1.62,-.7,.24,8.17,9.09,10.02,10.9];{let D=new zt;D.position.x=-2.7,n.add(D);let U=new Le;U.moveTo(11.5- -2.7,-.2),U.lineTo(13- -2.7-.1,-.2),U.lineTo(13- -2.7-.1,2.1),U.lineTo(11.5- -2.7,2.1),U.closePath();let B=_.map(E=>{let R=Math.max(E- -2.7,.4)-(E<-2?.17:0),A=new Le,F=E<-2?.2:.35;return A.moveTo(R-F,.02),A.lineTo(R+F,.02),A.lineTo(R+F,3.42),A.quadraticCurveTo(R+F-.02,3.77,R,3.77),A.quadraticCurveTo(R-F+.02,3.77,R-F,3.42),A.closePath(),A});$n(D,13- -2.7,0,4.52,.34,[...B,U],-.34,w.white,w.white),N(D,w.white,11.4- -2.7,4.52-.1,.1,(11.4- -2.7)/2,0,-.34-.05),N(D,w.slot,1.5,2.2,.1,12.3- -2.7,0,-1.6),M0(D,13- -2.7,4.52,-.3,.66,w.white,.3,.07)}for(let D of _){let U=Math.max(D,-2.3000000000000003),B=.02-.34;N(n,w.beigeRoof,.66,1.26,.03,U,1.12,B),N(n,w.glass,.58,1.18,.04,U,1.16,B+.01);for(let E of[1.5,1.9]){let R=N(n,w.slot,.58,.03,.2,U,E,B+.1);R.rotation.x=.5}}for(let[D,U]of[[.085,8219208],[.105,8219208],[.125,8219208],[.145,16777215]]){let B=t("verse.webp").clone();B.color.setHex(U),me(n,9.65,1.537,B,4.17,4.19,D)}for(let D of[12,12.9]){N(n,w.greyRoof,.8,1.15,.45,D,.08,.75);for(let U of[.4,.9]){let B=j(n,new Gt(.24,.24,.02,18),w.slot,D,U,.98);B.rotation.x=Math.PI/2}}N(n,w.concrete,.6,.22,.6,-1.25,0,2.4),j(n,new Gt(.05,.07,6,10),w.greyRoof,-1.25,3,2.4),N(n,w.slot,1.5,.06,.06,-1.25,5.94,2.4),j(n,new Ve(.2,14,10),w.plainWhite,-1.25-.05,6.2,2.4+.12),N(n,w.plainWhite,.18,.34,.1,-1.25,1.9,2.4+.08);{N(n,w.greyRoof,.1,5.6,.1,8.75,0,2.2),N(n,w.concrete,.5,.12,.5,8.75,0,2.2);let B=N(n,w.beigeRoof,.55,.06,.8,8.75,5.55,2.2+.25);B.rotation.x=.45}let g=new zt;g.position.x=.7,n.add(g);let m=6.89,x=2.11,M=3.1,v=4;N(g,w.white,m,M,x,m/2,0,x/2);let b=[[.26,1.78],[1.9,3.3],[3.5,4.9],[5.14,6.6]],S=new kt,y=2.64;S.moveTo(-.02,y);for(let[D,U]of b){let B=(D+U)/2;S.lineTo(D,y),S.bezierCurveTo(D+.04,3.08,D+.3,3.26,B,3.26),S.bezierCurveTo(U-.3,3.26,U-.04,3.08,U,y)}S.lineTo(m-.1,y),S.lineTo(m-.1,3.22);for(let[D,U]of[...b].reverse()){let B=(D+U)/2;S.bezierCurveTo(B+.62,3.2,B+.5,3.45,B,3.45),S.bezierCurveTo(B-.5,3.45,B-.62,3.2,D-.06,3.2)}S.lineTo(-.02,3.2),S.closePath(),j(g,he(S,v-x),w.white,0,0,x),N(g,w.slot,m-.3,.04,v-.5,m/2,3.2,v/2-.2),N(g,w.white,.14,.95,v,m-.17,y-.02,v/2);let T=3.27,I=Z("#33508e",{roughness:.15}),P=1.08;me(g,2.6,.39,t("hall.webp"),T,2.555,x+.02),N(g,w.plainWhite,1.23,2.27,.08,T,0,x),N(g,w.slot,.015,2.16,.02,T,.04,x+.045),N(g,w.bronze,.04,.2,.06,T+.04,1.06,x+.05);for(let D of[-.28,.28]){let U=(B,E,R,A,F)=>{let z=new kt;z.moveTo(-.14-R,B*P-R),z.lineTo(.14+R,B*P-R),z.lineTo(.14+R,E*P),E>1.6&&z.absarc(0,E*P,.14+R,0,Math.PI,!1),z.lineTo(-.14-R,E*P),z.closePath(),j(g,new ze(z),F,T+D,0,x+A).castShadow=!1};for(let[B,E,R]of[[.012,.045,w.bronze],[0,.05,I]])U(1.5,1.8,B,E,R),U(.58,1.36+B,B,E,R);U(.15,.45,0,.05,w.bronze)}for(let D of[1.15,5.7]){N(g,w.plainWhite,1.82,1.54,.06,D,.76,x),N(g,w.glass,1.7,1.42,.05,D,.82,x+.02),N(g,Z(D<3?"#1c2a52":"#2a211f",{roughness:.2}),.66,1.36,.03,D-.05,.85,x+.035),D<3&&N(g,Z("#cbbfa8"),.5,1.36,.03,D+.6,.85,x+.036);for(let U of[-.76,-.6,-.4,-.1,.32,.52,.71])N(g,w.plainWhite,Math.abs(U+.1)<.4||U===.32?.05:.022,1.42,.03,D+U,.82,x+.05)}N(g,w.plainWhite,.04,1.5,1.4,m,.78,x/2+.2),N(g,w.glass,.05,1.4,1.28,m+.01,.83,x/2+.2),N(g,w.plainWhite,.03,1.4,.05,m+.04,.83,x/2+.2);for(let D of[2.3,4.34])N(g,w.slot,.2,.26,.1,D,1.5,x+.05),N(g,w.ceiling,.12,.18,.04,D,1.54,x+.11);N(g,w.trunk,1.9,.07,.35,1.5,.45,x+.9);for(let D of[.65,1.5,2.35])N(g,w.trunk,.07,.45,.3,D,0,x+.9);for(let D of[-2.7+.15,13-.1])N(n,w.white,.25,4.52,7,D,0,-3.9);N(n,w.rust,13- -2.7,.1,4,(13+-2.7)/2,4.3,-2.4)}{let f=mt(748,801,10),d=new zt;d.position.set(f[0]+.4,0,f[1]),d.rotation.y=-1.43+Math.PI/2,i.add(d);let u=-2.75,h=5.6,_=h-u,g=(u+h)/2,m=15,x=6.9,M=2.93;N(d,w.white,_,x,m,g,0,0),N(d,w.slab,_-.5,.06,m-.5,g,x,0),N(d,w.white,_+.4,.14,m+.4,g,x-.2,0),Ot(d,new jt(.22,.2,.3),w.white,ue(16,b=>[u-.12,x-.3,-7+b*.93]));for(let[b,S,y,T]of[[u,m/2-.2,_,0],[u,-m/2,_,0],[u,m/2,m,Math.PI/2],[h-.2,m/2,m,Math.PI/2]])Pn(d,y,x+.1,S,{x:b,ry:T,pitch:1.5,horns:!0});N(d,w.white,M*2+.3,x+1.45,M*2+.3,0,0,0),N(d,w.white,M*2+.6,.16,M*2+.6,0,x+1.4,0);for(let b of[-1,1])for(let S of[-1,1])N(d,w.white,1.1,b<0?x+2.35:2.35,1.1,b*M,b<0?0:x,S*M),j(d,new Gt(.42,.72,.22,8),w.white,b*M,x+2.46,S*M),j(d,new Ve(.36,18,12),w.dome,b*M,x+2.62,S*M);mi(d,w.dome,2.5,0,x+1.6,0,1),j(d,new Gt(.02,.03,1,6),w.greyRoof,0,x+4.5,0),j(d,new Gt(.03,.05,6,6),w.greyRoof,1.6,x+4,3.4);let v=new Ue({roughness:.9,map:ge(64,128,b=>{b.fillStyle="#6f6a60",b.fillRect(0,0,64,128),b.strokeStyle="#e9e5da",b.lineWidth=5;for(let S=0;S<4;S++)for(let y=0;y<8;y++)b.beginPath(),b.arc(8+S*16,8+y*16,7,0,7),b.stroke()})});for(let b=0;b<4;b++){let S=new zt;S.rotation.y=b*Math.PI/2,d.add(S);for(let y of[-1.42,0,1.42])N(S,w.ceiling,.7,1.12,.03,y,b===3?6.35:x+.2,M+.14),me(S,.58,1,v,y,b===3?6.91:x+.76,M+.17)}for(let b of[-5.3,5.3])N(d,w.beigeRoof,.06,1.3,1.5,u,5,b),N(d,w.glass,.07,1.1,1.3,u-.01,5.1,b)}{let f=mt(752,828,6.6),d=mt(710.4,833,6.6),u=mt(719,898,6.6),h=6.95,[_,g]=Pe(i,f,d),[m,x]=Pe(i,d,u);N(m,w.yellow,x,h,g-.1,x/2,0,-g/2),N(m,w.beigeRoof,x-.5,.2,g-.5,x/2,h,-g/2);let M=4.1;me(_,g,M,Qa("crosses",g,M),g/2,h-M/2,.08),me(m,x,M,Qa("long",x,M),x/2,h-M/2,.03);for(let[v,b]of[[_,g],[m,x]]){Fc(v,b,h,-.14,.9,w.yellow,.24),fg(v,b,w.yellow,v===_?.9:.3),N(v,w.olive,b-.1,2.62,.04,b/2,.16,v===_?.08:.04),N(v,Z("#b9c79b"),b+.1,.16,1.15,b/2,0,.45),v===_&&$i(v,b-1.02,.35,.1,.72,1.62);for(let S of v===_?[2.4,5.4]:[2.44,5.9,9.4,12.9,16.4])$i(v,S,.85,.06,v===_?.75:1.2,1.2)}}{let f=mt(752,828,6.6),d=mt(710.4,833,6.6),u=mt(719,898,6.6),[h,_]=Pe(i,f,d),[g]=Pe(i,d,u),m=(M,v)=>Z("#ffffff",{map:ge(M*256,80,(b,S,y)=>{b.fillStyle="#e4e2da",b.fillRect(0,0,S,y),b.fillStyle="#c08363",v(b,S,y)})}),x=(M,v,b,S)=>{N(M,w.plainWhite,b,.32,.05,v,2.6,.86),me(M,b,.32,S,v,2.76,.89)};x(g,1.6,2.5,m(2.5,(M,v,b)=>{M.font='800 50px "Instrument Sans",sans-serif',M.textAlign="center",M.textBaseline="middle",M.fillText("SHEHU ZULKARNAINI HALL",v/2,b/2+3,v*.8)})),x(h,_-1.55,1.9,m(1.9,(M,v,b)=>{M.font='800 50px "Instrument Sans",sans-serif',M.textAlign="center",M.textBaseline="middle",M.fillText("SHEHU ZULKARNAINI HALL",v/2,b/2+3,v*.88)}))}{let f=mt(707.2,844.7,6.4),d=mt(653,850,6.4),[u,h]=Pe(i,f,d),_=6.4,g=11.5,m=9.2,x=.86,M=1.88,v=2.5,b=new Le;b.moveTo(x+.1,3.3),b.lineTo(x+4*M-.1,3.3);for(let S=3;S>=0;S--){let y=x+S*M;b.lineTo(y+M-.1,4.64),b.absarc(y+M/2,4.64,M/2-.1,0,Math.PI,!1),b.lineTo(y+.1,4.64)}b.closePath(),$n(u,m,v,_,.3,[b],-.3,w.white,w.aqua),Pn(u,m,_,-.26),me(u,2.75,.34,xn("SHEHU SHITTA CHAMBERS",'800 96px "Instrument Sans",sans-serif',"#a98442"),3.75,2.7,.02),N(u,w.white,m,.2,2,m/2,v,-1.1);for(let S of[.12,m-.12])N(u,w.white,.24,_-v,2,S,v,-1.1),N(u,Z("#6f9da0"),.2,_-v-.5,1.6,S+(S<1?.08:-.08),v+.25,-1.15);Yr(u,x,4,M,3.1,.2,.15,.36,-.31,w.aqua),N(u,w.aqua,4*M+.1,.24,.06,x+2*M,2.88,0),Gs(u,x,4,M,3.3,.45,-.15),pi(u,ue(3,S=>x+(S+1)*M),3.5,4.74,.11,-.15,w.aqua);for(let S of[2.6,4.5,6.4])$i(u,S,3.55,-1.9,1,1.2);N(u,Z("#2c8f7c"),m-.3,3.2,.1,m/2,2.7,-1.95),N(u,w.ceiling,m,.2,2,m/2,5.95,-1.1),N(u,w.white,m-1.55,v,1.4,(m+1.55)/2,0,-1.4);for(let S of[3.14,5.79])$i(u,S,1.15,-.7,1,1.04);N(u,w.slot,1.25,2.01,.06,8.27,.1,-.69);{let S=N(u,w.plainWhite,.66,2,.05,8.58,.1,-.64);S.castShadow=!1}N(u,w.aqua,1.6,.12,.5,8.27,0,-.5);for(let S of[1.68,4.5,7.2,m-.15])N(u,w.white,.28,v,.75,S,0,-.42);{let S=new kt;S.moveTo(.2,0),S.lineTo(1.5,0),S.lineTo(1.5,1.6),S.absarc(.85,1.6,.65,0,Math.PI,!1),S.closePath(),j(u,new ze(S),w.slot,0,0,-.9).castShadow=!1;let y=Z("#27406f"),T=[];for(let I=0;I<7;I++)T.push([.28+I*.19,1,-.86,.05,2,.04]);for(let I of[.1,.95,1.6])T.push([.85,I,-.86,1.3,.07,.04]);Ot(u,new jt(1,1,1),y,T),N(u,y,1.25,.85,.03,.85,.1,-.87)}N(u,w.white,h,_-.2,g-2,h/2,0,-g/2-1),N(u,w.white,h-m,_,.9,(h+m)/2,0,-1.65),Pn(u,h-m,_,-1.4,{x:m}),Ot(u,new jt(1,1,1),w.slot,ue(98,S=>[9.27+S%7*.22,1.76+Math.floor(S/7)*.237,-1.19,.14,.14,.04]));{let y=h-10.95,T=10.95+y/2;N(u,w.white,y,_-v,1.5,T,v,-.75),Pn(u,y,_,-.26,{x:10.95});for(let P of[10.95+.15,14,h-.15])N(u,w.white,.28,v,.5,P,0,-1);for(let P of[12.54,14.85])$i(u,P,3.75,0,.98,1.22);for(let P of[13,14.95])$i(u,P,1.1,-1.18,1,1.13);j(u,new Gt(.06,.08,6,10),w.greyRoof,13.45,3,1.5);let I=N(u,w.slot,.7,.05,.34,13.45,6,1.6);I.rotation.x=.3,N(u,w.concrete,.55,.14,.55,13.45,0,1.5)}Zr(u,w.rust,h-.6,g-2.4,h/2,_-.25,-g/2-.8)}let l=[[[645,712],[661,712],[684,716],[676,764],[645,756],4.6,"white","greyRoof"],[[686,701],[842,703],[842,732],[686,734],4,"yellow","rust"],[[756,860],[790,860],[788,905],[754,905],5.5,"yellow","tealRoof"],[[792,803],[822,803],[842,838],[836,888],[790,886],4.2,"yellow","blueRoof"],[[792,890],[824,892],[822,935],[786,930],4,"yellow","redRoof"],[[765,800],[790,803],[788,850],[772,848],3.6,"white","slab"],[[720,905],[752,900],[755,862],[722,862],8,"yellow","slab"]];for(let f of l){let d=f.pop(),u=f.pop(),h=f.pop();ji(i,w[u],w[d],f.map(_=>mt(..._,h)),h)}tn(i,w.sand,[[766,740],[819,740],[819,795],[766,795]].map(f=>mt(...f)),.06);let[c,p]=mt(794,774,3);j(i,new Gt(2.6,2.6,2.3,28),w.yellow,c,1.15,p),j(i,new An(3.5,1.9,28),w.rust,c,3.2,p)}var tl=()=>jn.render??=new Ue({roughness:.95,map:ge(512,256,(i,t,e)=>{i.fillStyle="#cdb88f",i.fillRect(0,0,t,e);let n=i.createLinearGradient(0,e*.35,0,e);n.addColorStop(0,"rgba(150,112,70,0)"),n.addColorStop(.35,"rgba(150,112,70,.55)"),n.addColorStop(1,"rgba(118,86,56,.8)"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<2600;s++)i.fillStyle=at()>.5?"rgba(255,240,205,.1)":"rgba(70,50,30,.1)",i.fillRect(at()*t,at()*e,1+at()*6,1+at()*5);for(let s=0;s<9;s++){i.fillStyle=`rgba(${at()>.5?"120,98,76":"226,208,170"},.5)`;let r=at()*t,o=e*(.55+at()*.4);i.beginPath();for(let a=0;a<9;a++)i.lineTo(r+Math.cos(a*.7)*(8+at()*20),o+Math.sin(a*.7)*(5+at()*12));i.fill()}})});function pg(i){let t=f=>f.map(d=>mt(...d));tn(i,w.earth2,t([[1226,905],[1318,915],[1258,1112],[1196,1112],[1204,1040],[1222,990]]),.05);let n=(f,d,u)=>{let[h,_]=Pe(i,mt(...f),mt(...d)),g=Math.round(_/3.9),m=_/g,x=[],M=[],v=[];for(let P=0;P<g;P++){let D=(P+.5)*m,U=new Le;if(U.moveTo(D-.53,0),U.lineTo(D+.53,0),U.lineTo(D+.53,2.1),U.lineTo(D-.53,2.1),U.closePath(),x.push(U),P<g-1)for(let E=0;E<4;E++)M.push([D+m/2-.42+E*.28,1.72,.01,.17,.17,.05]);let B=P%4;if(B===0){for(let E=0;E<8;E++)v.push([D-.46+E*.13,1.05,.02,.028,2.1,.028]);for(let E of[.12,.75,1.4,2.04])v.push([D,E,.02,1.04,.045,.035])}if(B===2){let E=new zt;E.position.set(D-.5,0,.1),E.rotation.y=-1.1,h.add(E);for(let R of[.15,.5,.85,1.2])N(E,w.iron,1,.05,.04,.5,R,0);for(let R of[0,1])N(E,w.iron,.05,1.3,.04,R,0,0)}B===3&&[0,.28,.56].forEach((E,R)=>{let A=N(h,w.beigeRoof,.2,1.5-R*.12,.05,D-.36+E,0,.06);A.rotation.z=(R-1)*.03});for(let E of[-.56,.56])N(h,w.trunk,.07,2.16,.1,D+E,0,.02);N(h,w.trunk,1.2,.08,.1,D,2.1,.02)}let b=new kt;b.moveTo(0,0),b.lineTo(_,0),b.lineTo(_,2.75),b.lineTo(0,2.75),b.closePath(),b.holes=x;let S=j(h,he(b,.22),tl(),0,0,-.22),y=S.geometry.attributes.uv,T=S.geometry.attributes.position;for(let P=0;P<y.count;P++)y.setXY(P,T.getX(P)/5.5,T.getY(P)/2.75);tl().map.wrapS=Vi,Ot(h,new jt(1,1,1),w.dark,M),Ot(h,new jt(1,1,1),w.iron,v),N(h,w.dark,_-.3,2.75-.1,.1,_/2,0,-1.6),N(h,tl(),_,2.75-.35,.2,_/2,0,-u);for(let P of[.1,_-.1])N(h,tl(),.2,2.75-.15,u,P,0,-u/2);let I=N(h,w.rust,_+.6,.06,u+.9,_/2,2.75+.02,-u/2+.2);return I.rotation.x=.07,N(h,w.trunk,_+.6,.16,.06,_/2,2.75+.05,.64),N(h,w.concrete,_,.14,1.1,_/2,0,.55),N(h,w.slab,_,.2,.18,_/2,0,1.35),h};n([1235,908],[1304,922],4.4),n([1317,908],[1257,1108],4.8);let s=new Ue({roughness:.95,map:ge(512,512,(f,d,u)=>{f.fillStyle="#cdb496",f.fillRect(0,0,d,u);for(let h=0;h<8;h++)for(let _=-1;_<5;_++)f.fillStyle=["#b39a80","#a98f76","#bda387","#b09478"][Math.floor(at()*4)],f.fillRect(_*128+h%2*64+4,h*64+4,120,56);for(let h=0;h<1800;h++)f.fillStyle=at()>.5?"rgba(255,240,220,.1)":"rgba(80,55,35,.1)",f.fillRect(at()*d,at()*u,1+at()*5,1+at()*4)},.55)}),[r]=Pe(i,mt(1207,1050),mt(1224,985)),o=(f,d,u,h,_,g)=>{let m=new kt;return m.moveTo(0,0),m.lineTo(f,0),m.lineTo(f,d),m.lineTo(0,d),m.closePath(),j(r,he(m,u),s,h,_,g)};o(19,1.1,.22,0,0,0),o(8,.5,.22,0,1.1,0),o(1,.9,.22,11,1.1,0);for(let[f,d,u,h]of[[8.5,.35,5.2,.2],[8.5,1.75,5.2,.2],[8.5,.35,.2,1.6],[13.5,.35,.2,1.6]])N(r,w.slab,u,.72,h,f+u/2,0,d+h/2);N(r,w.trunk,4.8,.3,1.2,11.1,0,1.05);let a=Oc(r,10.1,3.35,"black"),l=Oc(r,11.3,3.5,"grey");a.rotation.y=Math.PI-.1,l.rotation.y=Math.PI+.2;let c=Oc(i,...mt(1268,950),"bay");c.rotation.y=2.2;let p=N(i,w.trunk,.5,.3,.35,...(([f,d])=>[f,0,d])(mt(1273,968)));p.rotation.y=.4}function mg(i){tn(i,w.pavers,[[728,893],[760,897],[840,940],[905,955],[1030,992],[1092,1005],[1140,1018],[1160,1080],[1140,1150],[1075,1180],[1035,1130],[960,1085],[880,1020],[800,985],[738,932]].map(y=>mt(...y)),.045);let t=5.91,e=[[1066,1066],[1081,1069],[1090,1034],[1111,1040],[1115,1026],[1138,1030],[1127,1076],[1158,1088],[1145,1142],[1122,1136],[1111,1136],[1100,1180],[1079,1176],[1083,1160],[1060,1153],[1068,1121],[1053,1116]].map(y=>mt(...y,t)),n=Z("#ffffff",{roughness:.6,map:ge(512,512,(y,T,I)=>{y.fillStyle="#cfa894",y.fillRect(0,0,T,I);for(let P=0;P<900;P++){y.strokeStyle=at()>.5?"rgba(170,110,90,.14)":"rgba(245,220,205,.2)",y.lineWidth=1+at()*4;let D=at()*T,U=at()*I;y.beginPath(),y.moveTo(D,U),y.lineTo(D+at()*40-20,U+at()*50),y.stroke()}y.strokeStyle="rgba(120,80,66,.45)",y.lineWidth=2;for(let P=0;P<8;P++){y.beginPath(),y.moveTo(0,P*64),y.lineTo(T,P*64);for(let D=0;D<5;D++)y.moveTo(D*128+P%2*64,P*64),y.lineTo(D*128+P%2*64,P*64+64);y.stroke()}},.24)}),s=Z("#27375c",{roughness:.15}),r=Z("#ffffff",{map:ke("#8f7350","50,35,20",30,.5)}),o=Z("#8a5f58"),a=[],l=ji(i,n,w.slab,e,t);l.castShadow=!0;let c=new Rs([[.085,0],[.085,.07],[.06,.1],[.085,.15],[.08,.22],[.045,.36],[.042,.46],[.065,.5],[.065,.54],[.05,.57],[.075,.62],[.075,.67]].map(([y,T])=>new dt(y,T*.89)),10),p=(y,T,I,P)=>{N(y,r,T,.05,.3,T/2,I,P),N(y,r,T,.18,.3,T/2,I+.64,P),N(y,w.slab,T,.04,.36,T/2,I+.82,P);let D=Math.round(T/.31);Ot(y,c,r,ue(D,U=>[(U+.5)*T/D,I+.05,P]));for(let U of[.14,T-.14])N(y,r,.28,.82,.32,U,I,P)},f=(y,T,I,P)=>{let D=(U,B,E,R)=>{let A=new kt;A.moveTo(-U,-B),A.lineTo(U,-B),A.lineTo(U,1.15),P?A.absarc(0,1.15,U,0,Math.PI,!1):(A.lineTo(U,1.35+B),A.lineTo(-U,1.35+B)),A.lineTo(-U,-B),A.closePath(),j(y,new ze(A),R,T,I,E).castShadow=!1};D(.78,.16,.02,o),D(.6,0,.04,s),N(y,w.plainWhite,.06,P?1.7:1.35,.04,T,I,.05),N(y,w.plainWhite,1.2,.06,.04,T,I+.85,.05)};e.forEach((y,T)=>{let I=e[(T+1)%e.length],[P,D]=Pe(i,I,y);if(p(P,D,t,-.2),D<5||T===e.length-1)return;let U=Math.round(D/4.3);for(let B=0;B<U;B++){let E=(B+.5)*D/U;f(P,E,1.2,!1),f(P,E,3.75,!0)}});{let[y,T]=mt(1081,1098,t+1),I=4.35,P=new zt,D=Z("#6f6050");P.position.set(y-.09,t,T+.34),i.add(P);let U=Z("#ffffff",{roughness:.75,map:ke("#94836f","70,55,40",90,.07)});j(P,new Gt(I-.12,I-.12,.95,40),w.cream,0,.47,0),j(P,new Xe(I,.17,10,48).rotateX(Math.PI/2),U,0,.98,0);for(let E=0;E<18;E++){let R=E*Math.PI/9,A=N(P,s,.46,.55,.05,Math.sin(R)*(I-.12),.2,Math.cos(R)*(I-.12),R);A.castShadow=!1}let B=ue(21,E=>{let R=E/20,A=R*Math.PI/2;return new dt(Math.max(I*Math.cos(A)**.82*(1-.16*R*R),.66),1+4.3*Math.sin(A)**1.08)});j(P,new Rs([...B,new dt(.42,5.5),new dt(.27,5.8),new dt(.2,6.2),new dt(0,6.25)],48),U);for(let E=0;E<9;E++){let R=E*Math.PI*2/9,A=B.map(F=>new V(Math.sin(R)*(F.x+.015),F.y+.01,Math.cos(R)*(F.x+.015)));j(P,new Cs(new Dn(A),20,.022,5),D)}}let[d]=Pe(i,mt(1066,1066,t),mt(1053,1116,t)),u=new zt,h=11.2,_=4.2;u.position.x=2.25,d.add(u),N(u,n,h,.8,_,h/2,2.75,_/2),N(u,o,h+.06,.04,_+.03,h/2,3.07,_/2),N(u,w.slab,h+1,.16,_+.8,h/2,0,_/2),Ot(u,new jt(.5,2.7,.5),n,[.25,1.6,2.82,4.04,5.14,6.24,7.36,8.54,9.69,h-.25].map(y=>[y,1.4,_-.3]));for(let y of[.25,h-.25])N(u,n,.5,2.7,.5,y,.05,.3);let g=new zt;g.position.z=_,u.add(g),p(g,h,3.55,-.18);for(let y of[.15,h-.15]){let T=new zt;T.position.x=y,T.rotation.y=Math.PI/2,u.add(T),T.position.z=_,p(T,_,3.55,0)}N(u,Z("#8f6f64"),h-.6,2.6,.03,h/2,.16,0),N(u,Z("#5d4a43"),h-.6,.03,_-.7,h/2,2.72,_/2);{let y=new kt;y.moveTo(-1,0),y.lineTo(1,0),y.lineTo(1,1.65),y.absellipse(0,1.65,1,.75,0,Math.PI,!1),y.closePath(),j(u,new ze(y),w.dark,h/2,.16,.03);for(let T of[-.47,.47])N(u,w.wood,.86,1.75,.06,h/2+T,.16,.03),N(u,w.bronze,.5,1.2,.03,h/2+T,.45,.07);for(let T of[1.9,h-1.9]){N(u,o,1.75,1.85,.06,T,.7,.02),N(u,w.beigeRoof,1.45,1.55,.05,T,.85,.05);for(let I of[-.35,.35])for(let[P,D]of[[.92,.85],[1.85,.45]])N(u,s,.6,D,.04,T+I,P,.07)}}{let y=new kt,T=Z("#ffffff",{roughness:.6,map:ke("#cf9a2c","120,75,20",30,.2)});y.moveTo(-1.42,0),y.lineTo(1.42,0),y.absellipse(0,0,1.42,1.59,0,Math.PI,!1),y.closePath(),j(u,new ze(y),T,h/2,3.56,.05);for(let[I,P]of[[-.95,"#4f7fb5"],[-.33,"#2b1d24"],[.33,"#2b1d24"],[.95,"#4f7fb5"]])N(u,Z(P),.36,.75,.03,h/2+I,4.05,.07);for(let I of[[.012,1.5,0,3.6],[.012,1.5,-.66,3.6],[.012,1.5,.66,3.6],[1.5,.014,0,4.85]])N(u,o,I[0],I[1],.02,h/2+I[2],I[3],.065)}me(u,2.42,.25,new Ue({roughness:.7,map:ge(1024,106,(y,T,I)=>{y.fillStyle="#d3dae2",y.fillRect(0,0,T,I),y.fillStyle="#24312f",y.font='800 66px "Instrument Sans",sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText("SULTAN SAAD ABUBAKAR III VILLA",T/2,I/2+4,T*.92)})}),5.65,3.38,_+.03);{let y=j(d,new Gt(.065,.065,1.6,10),w.aqua,6.7,t-.1,.5);y.rotation.z=Math.PI/2+.13,y.rotation.y=.5}{let y=Z("#ffffff",{roughness:.45,map:ge(64,512,(B,E,R)=>{B.fillStyle="#8f6c35",B.fillRect(0,0,E,R);for(let A=0;A<900;A++)B.fillStyle=`rgba(${at()>.6?"225,200,150":"70,45,15"},.16)`,B.fillRect(at()*E,at()*R,3+at()*9,2+at()*3);B.strokeStyle="#3c2c14",B.lineWidth=3;for(let A=0;A<=R;A+=64)B.beginPath(),B.moveTo(0,A),B.lineTo(E,A),B.stroke()},.15)}),T=_+1.7,I=10.2,P=new zt;P.position.x=.33,u.add(P);let D=new kt;D.moveTo(0,.2),D.quadraticCurveTo(.4,.42,0,.64),D.lineTo(-.2,.64),D.lineTo(-.2,.2),D.closePath();let U=j(P,new ci(D,{depth:I+.2,bevelEnabled:!1,curveSegments:10}),y,I+.1,0,T);U.rotation.y=-Math.PI/2,N(P,w.plainWhite,I+.3,.2,.34,I/2,0,T-.05),N(P,w.plainWhite,I+.4,.12,.34,I/2,.64,T-.02),N(P,w.earth2,I,.66,1.1,I/2,0,T-.7);for(let B of[0,I])N(P,y,.3,.7,1.4,B,0,T-.7);al(P,ue(60,B=>[[3,3.3,5.4,5.9,6.5,7,7.5,8,8.6,9.2,9.7][B%11]+at()*.5-.25,.85+at()*.55,T-.75+at()*.4,.2+at()*.16,.18+at()*.16,.22,B]),"#5a6a3c")}let[m,x]=mt(996,1043);j(i,new Gt(4.3,4.3,.28,36),w.concrete,m,.14,x),j(i,new Gt(3.9,3.9,.34,36),w.earth2,m,.17,x),al(i,ue(70,y=>{let T=y*2.4,I=3.5*Math.sqrt(y/70);return[m+Math.cos(T)*I,.62,x+Math.sin(T)*I,.62+at()*.12,.5+at()*.12,.62,T]})),S0(i,[[1036,990,4.5],[1060,998,4.5]].map(([y,T,I])=>[...mt(y,T),I])),wg(i,[[...mt(1045,1066,2),4.9,0],[...mt(1036.5,1097,2),6.1,.07]]);let[M,v]=mt(1160,1036),b=new zt;b.position.set(M,0,v),b.rotation.y=-.2,i.add(b);let S=Z("#777a7c");for(let y of[-1.5,1.5])for(let T of[-1.5,1.5])N(b,S,.14,9,.14,y,0,T);for(let y of[2.8,5.8,8.8])for(let T of[-1.5,1.5])N(b,S,3,.1,.08,0,y,T),N(b,S,.08,.1,3,T,y,0);N(b,S,4.6,.12,4.6,0,9,0),N(b,w.greyRoof,2.7,1.9,2.7,0,9.12,0)}function gg(i){let t=Z("#ffffff",{map:ge(512,512,(a,l,c)=>{a.fillStyle="#dcc28a",a.fillRect(0,0,l,c);for(let p=0;p<70;p++){let f=at()*l,d=20+at()*130,u=a.createLinearGradient(0,0,0,d);u.addColorStop(0,"rgba(70,60,45,.4)"),u.addColorStop(1,"rgba(70,60,45,0)"),a.fillStyle=u,a.fillRect(f,0,3+at()*16,d)}for(let p=0;p<26;p++)a.fillStyle="rgba(235,225,200,.35)",a.beginPath(),a.ellipse(at()*l,c*(.6+at()*.4),8+at()*40,5+at()*18,0,0,7),a.fill()},.3)}),e=Z("#e4d6ba",{map:ke("#ffffff","120,100,70",40,.12)}),n=Z("#6b4a3c"),s=(a,l)=>a.slice(1).forEach((c,p)=>{let f=mt(...a[p]),d=mt(...c),u=Math.hypot(d[0]-f[0],d[1]-f[1]),h=Math.atan2(f[1]-d[1],d[0]-f[0]),_=Math.max(1,Math.round(u/4));N(i,t,u,l,.22,(f[0]+d[0])/2,0,(f[1]+d[1])/2,h);for(let g=0;g<=_;g++)N(i,t,.38,l+.06,.36,f[0]+(d[0]-f[0])*g/_,0,f[1]+(d[1]-f[1])*g/_,h)});s([[850,940],[921,974],[926,964],[950,967],[1012,993],[1036,1003],[1042,991]],2.7),s([[1090,1005],[1092,999],[1136,1011]],2.7),tn(i,w.redPavers,[[846,958],[884,976],[1010,1014],[1008,1024],[880,988],[842,970]].map(a=>mt(...a)),.052);{let[a,l]=Pe(i,mt(1042,991,4),mt(1090,1005,4)),c=l*.45,p=4,f=new Le;f.moveTo(c-1.5,-.2),f.lineTo(c+1.5,-.2),f.lineTo(c+1.5,2.25),f.quadraticCurveTo(c,3.05,c-1.5,2.25),f.closePath(),$n(a,l,0,p,.3,[f],-.3,e,e),N(a,t,l+.2,.16,.5,l/2,p,-.15),N(a,Z("#2f6f74"),3.4,3.1,.06,c,0,-.9);let d=[],u=[];for(let g=0;g<12;g++)d.push([c-1.38+g*.25,.62,-.12,.035,1.2,.035]);for(let g=0;g<8;g++)u.push([c-1.25+g*.36,1.85,-.14,.13,.95,.02]);for(let g of[.1,1.2,1.42,2.35])d.push([c,g,-.12,2.9,.06,.06]);for(let g of[-1.46,0,1.46])d.push([c+g,1.15,-.12,.08,2.4,.08]);Ot(a,new jt(1,1,1),Z("#8a7350"),d),Ot(a,new jt(1,1,1),w.plainWhite,u),me(a,4.2,.62,xn("SHEHU ALIYU II HALL",'800 108px "Instrument Sans",sans-serif',"#2c4a46"),c,3.42,.02);let h=27,_=new zt;_.position.z=-h/2-.4,a.add(_),N(_,e,l-.6,4.2,h,l/2,0,0),Zr(a,w.redRoof,l,h,l/2,4.2,-h/2-.4)}let r=(a,l,c,p=1.2,f=1.3)=>{N(a,Z("#4a3b30"),p+.14,f+.14,.06,l,c-.07,.02),N(a,w.glass,p,f,.05,l,c,.04);for(let d of[-.25,.25])N(a,Z("#4a3b30"),.05,f,.03,l+d*p,c,.07)},o=(a,l,c,p,f)=>{let[d,u]=Pe(i,mt(...a,p),mt(...l,p));N(d,e,u,p,c,u/2,0,-c/2);let h=new Se,_=[[-.9,0,-.9],[u+.9,0,-.9],[u+.9,0,c+.9],[-.9,0,c+.9],[c*.42,2.1,c/2],[u-c*.42,2.1,c/2]].map(([g,m,x])=>[g,m+p,-x]);return h.setAttribute("position",new Kt([[0,1,5],[0,5,4],[2,3,4],[2,4,5],[1,2,5],[3,0,4]].flat().flatMap(g=>_[g]),3)),h.setAttribute("uv",new Kt(new Float32Array(36),2)),h.computeVertexNormals(),j(d,h,Z(f,{roughness:.75,side:Ae})),N(d,n,u+1.8,.14,c+1.8,u/2,p-.1,-c/2),[d,u]};{let[a,l]=o([1050,1149],[997.5,1119],12.5,6.2,"#c98f74"),c=(l-.5)/5;for(let u=0;u<5;u++){let h=.25+(u+.5)*c;N(a,Z("#7d93a3"),c-.5,2.5,.06,h,0,.01);let _=ue(9,g=>[h-(c-.7)/2+g*(c-.7)/8,1.25,.05,.03,2.4,.03]);Ot(a,new jt(1,1,1),Z("#5f7484"),_),r(a,h,4.1)}let p=[];for(let u=0;u<16;u++)p.push([l+.8,(u+1)*.1,-1-u*.3,1.3,(u+1)*.2,.32]);Ot(a,new jt(1,1,1),w.concrete,p),N(a,w.concrete,1.5,.2,3,l+.8,3,-7.2);let f=[];for(let u=0;u<16;u+=2)f.push([l+1.42,(u+1)*.2+.45,-1-u*.3,.04,.9,.04]);for(let u=0;u<6;u++)f.push([l+1.5,3.65,-5.9-u*.5,.04,.9,.04]);Ot(a,new jt(1,1,1),w.green,f);let d=N(a,w.green,.06,.06,5.7,l+1.42,2.65,-3.2);d.rotation.x=.588,N(a,w.green,.06,.06,2.8,l+1.5,4.08,-7.2)}{let[a,l]=mt(987,1128),c=new zt,p=Z("#8d3f35"),f=[];c.position.set(a,0,l),c.rotation.y=-.7,i.add(c);for(let d of[-1.1,1.1])for(let u of[-1.1,1.1])f.push([d,4,u,.12,8,.12]);for(let d of[2,4,6,8])for(let u of[-1.1,1.1])f.push([0,d,u,2.2,.08,.08],[u,d,0,.08,.08,2.2]);Ot(c,new jt(1,1,1),p,f),j(c,new Gt(1.15,1.15,2.1,22),w.dark,0,9.1,0),mi(c,w.dark,1.15,0,10.15,0,.3)}{let[a,l]=o([985,1112],[921,1055],9.8,6.2,"#cf7a66");for(let c=0;c<7;c++){let p=(c+.5)*l/7;c!==3&&r(a,p,1,1.4,1.3),r(a,p,4.1,1.4,1.3)}N(a,w.wood,1.5,2.3,.08,l/2,0,.02),me(a,5.2,.55,xn("ABDULLAHI GWANDU",'800 112px "Instrument Sans",sans-serif',"#4b3a2c"),4.2,3.05,.03)}{let a=[[824,984],[850,1012],[880,1036],[908,1062]].map(l=>mt(...l));a.slice(1).forEach((l,c)=>{let p=a[c],f=Math.hypot(l[0]-p[0],l[1]-p[1]),d=Math.atan2(p[1]-l[1],l[0]-p[0]);N(i,w.hedge,f,1.2,1.1,(p[0]+l[0])/2,0,(p[1]+l[1])/2,d),N(i,w.concrete,f,.22,.2,(p[0]+l[0])/2+Math.sin(d)*-.9,0,(p[1]+l[1])/2-Math.cos(d)*.9,d)})}al(i,[[1050,1001,1],[1056,1004,.8],[1074,1009,.9],[1080,1010,.7],[1104,1012,.8],[1116,1014,.7],[1030,1006,1.1]].map(([a,l,c],p)=>{let[f,d]=mt(a,l);return[f,c*.7,d,c,c,c,p]}));{let[a,l]=mt(1200,946),c=[],p=34,f=11;for(let d=0;d<f;d++){let u=3.4*(1-d/f*.7),h=(d+.5)*p/f;for(let _ of[-1,1])for(let g of[-1,1])c.push([a+_*u/2,h,l+g*u/2,.14,p/f,.14]);for(let _ of[-1,1])c.push([a+_*u/2,h,l,.08,.08,u],[a,h,l+_*u/2,u,.08,.08])}Ot(i,new jt(1,1,1),Z("#8c8f92"),c)}{let[a,l]=mt(1008,1106),c=new zt;c.position.set(a,0,l),c.rotation.y=.9,i.add(c);let p=new kt;[[-1.5,.75],[1.4,.75],[1.55,1.2],[1.2,1.95],[.3,2.05],[-.4,1.7],[-1.35,1.75],[-1.65,1.25]].forEach((f,d)=>d?p.lineTo(...f):p.moveTo(...f)),j(c,new ci(p,{depth:1.1,bevelThickness:.16,bevelSize:.12,bevelSegments:3}).translate(0,0,-.55),Z("#23272d",{roughness:.8}));for(let[f,d]of[[-1.1,.55],[1.15,.45]])for(let u of[-.85,.85]){j(c,new Xe(d,.04,8,28),w.plainWhite,f,d,u);let h=[];for(let _=0;_<6;_++)h.push(_);for(let _ of h){let g=N(c,w.plainWhite,d*1.9,.035,.035,f,d-.0175,u);g.rotation.z=_*Math.PI/6}}for(let f of[-.3,.3])N(c,w.plainWhite,2.6,.06,.06,-2.7,.62,f)}}function _g(i){let t=[[1142,776],[1258,823],[1218,935],[1110,915]].map(p=>mt(...p));tn(i,Z("#9a5f50"),t,.06);let e=(p,f,d)=>[p[0]+(f[0]-p[0])*d,p[1]+(f[1]-p[1])*d],n=(p,f)=>e(e(t[0],t[1],p),e(t[3],t[2],p),f),s=(p,f,d,u,h,_)=>tn(i,p,[n(f,d),n(u,d),n(u,h),n(f,h)],_),r=Z("#85827f"),o=Z("#d9d4c8");for(let[p,f]of[[.14,.5],[.53,.89]]){s(o,.2,p,.83,f,.07);for(let[_,g]of[[.2,.33],[.33,.515],[.515,.7],[.7,.83]])s(r,_+.004,p+.006,g-.004,f-.006,.08);let d=n(.515,p-.01),u=n(.515,f+.01),h=Math.hypot(u[0]-d[0],u[1]-d[1]);N(i,w.dark,h,.95,.04,(d[0]+u[0])/2,.08,(d[1]+u[1])/2,Math.atan2(d[1]-u[1],u[0]-d[0]))}let a=new Ue({transparent:!0,alphaTest:.3,side:Ae,roughness:.6,map:ge(64,64,p=>{p.strokeStyle="#8d9292",p.lineWidth=5,p.beginPath(),p.moveTo(0,0),p.lineTo(64,64),p.moveTo(64,0),p.lineTo(0,64),p.stroke()},2.4)});t.forEach((p,f)=>{let d=t[(f+1)%4],u=Math.hypot(d[0]-p[0],d[1]-p[1]),h=Math.atan2(p[1]-d[1],d[0]-p[0]),g=me(i,u,3.6,a.clone(),(p[0]+d[0])/2,1.9,(p[1]+d[1])/2,h).geometry.attributes.uv;for(let m=0;m<g.count;m++)g.setXY(m,g.getX(m)*u,g.getY(m)*3.6);N(i,w.cream,u,1.1,.18,(p[0]+d[0])/2,0,(p[1]+d[1])/2,h);for(let m=0;m<=8;m++){let[x,M]=e(p,d,m/8);j(i,new Gt(.04,.04,3.9,6),w.greyRoof,x,1.95,M)}});let l=[],c=Z("#8c8f92");for(let[p,f,d]of[[1630,1536,70],[1572,1601,48]]){let[u,h]=mt(p,f),_=Math.round(d/4);for(let g=0;g<_;g++){let m=2.6*(1-g/_*.75),x=(g+.5)*d/_;for(let M of[-1,1])for(let v of[-1,1])l.push([u+M*m/2,x,h+v*m/2,.16,d/_,.16]);for(let M of[-1,1])l.push([u+M*m/2,x,h,.1,.1,m],[u,x,h+M*m/2,m,.1,.1])}}Ot(i,new jt(1,1,1),c,l)}function Oc(i,t,e,n){let s={bay:"#92502f",black:"#2a2422",grey:"#cfc9c0"}[n],r=new zt,o=Z(s,{roughness:.42}),a=n,l=a==="grey"?Z("#d8c9a4"):Z("#17110f",{roughness:.5}),c=w.dark,p=(_,g,m=18)=>{let x=[],M=[];g.forEach(([S,y,T,I,P=0,D=0],U)=>{for(let B=0;B<=m;B++){let E=B/m*Math.PI*2,R=Math.cos(E)*I;if(x.push(D+Math.sin(E)*T,S+R*Math.cos(P),y-R*Math.sin(P)),U&&B<m){let A=U*(m+1)+B,F=A-m-1;M.push(F,F+1,A,A,F+1,A+1)}}});let v=new Se;return v.setAttribute("position",new Kt(x,3)),v.setIndex(M),v.computeVertexNormals(),j(r,v,_)},f=Z(s,{roughness:.42,side:Ae});p(f,[[1.16,-1.02,.02,.03],[1.18,-.98,.15,.2],[1.2,-.86,.25,.31],[1.21,-.66,.29,.35],[1.2,-.4,.28,.33],[1.16,-.1,.28,.33],[1.14,.2,.27,.34],[1.17,.46,.25,.36],[1.2,.64,.21,.3],[1.19,.78,.12,.2],[1.19,.83,.02,.05]]),p(f,[[1.3,.42,.16,.33,.5],[1.42,.62,.15,.28,.7],[1.58,.8,.115,.22,.8],[1.73,.94,.095,.18,.75],[1.83,1.06,.09,.155,.35],[1.83,1.16,.095,.15,-.25],[1.76,1.26,.09,.14,-.75],[1.65,1.36,.075,.115,-.95],[1.53,1.46,.06,.085,-1],[1.45,1.53,.06,.075,-1],[1.41,1.57,.035,.045,-1]]);let d=(_,g)=>p(f,g.map(([m,x,M,v])=>[m,x,M,v??M,-Math.PI/2,_]),12);for(let _ of[-.13,.13]){d(_,[[1.16,.56,.1,.15],[.95,.57,.08,.11],[.75,.58,.058,.07],[.54,.59,.055,.06],[.48,.59,.045],[.3,.585,.033,.04],[.16,.59,.04,.045],[.08,.62,.045,.05]]),d(_*1.15,[[1.2,-.7,.13,.23],[.98,-.7,.11,.19],[.8,-.76,.075,.11],[.62,-.86,.052,.08],[.52,-.87,.045,.055],[.32,-.82,.035,.042],[.16,-.8,.042,.046],[.08,-.77,.046,.05]]);for(let[g,m]of[[1,.64],[1.15,-.755]])j(r,new Gt(.05,.068,.09,12),c,_*g,.045,m)}for(let _ of[-.055,.055]){let g=j(r,new An(.035,.15,8),o,_,2.02,1.07);g.rotation.x=-.15,j(r,new Ve(.02,10,8),c,_*1.55,1.77,1.23)}let u=[],h=new Gt(.5,.18,1,5).translate(0,-.5,0);for(let _=0;_<46;_++){let g=_/45,m=1.6+g*.4-g*g*.02,x=.5+g*.6;for(let M of[-1,1])u.push([M*(.05+.02*Math.sin(_*2.3)),m+.02,x-(1-g)*.05,.07,(M>0?.5:.26)+.1*Math.sin(_*1.7),.045,_])}for(let _=0;_<6;_++)u.push([(_-2.5)*.02,1.99,1.16+_%2*.02,.03,.22,.03,_]);if(Ot(r,h,l,u),p(Z(a==="grey"?"#d8c9a4":"#17110f",{side:Ae}),[[1.36,-.97,.03,.03,-1.2],[1.25,-1.06,.05,.05,-1.5],[1,-1.09,.075,.07,-1.57],[.7,-1.08,.085,.07,-1.57],[.42,-1.05,.06,.05,-1.57],[.3,-1.04,.01,.01,-1.57]],10),a==="black"){let _=j(r,new Ve(.05,10,8),w.plainWhite,0,1.79,1.35);_.scale.set(.8,1.6,.5),_.rotation.x=-.9}if(a==="grey"){let _=Z("#7b7572",{roughness:.5});for(let g=0;g<26;g++){let m=(g%2?1:-1)*(.75+at()*.9),x=-.8+at()*1.3;j(r,new Ve(1,8,6),_,Math.sin(m)*.265,1.17+Math.cos(m)*.31,x).scale.set(.035+Math.abs(Math.cos(m))*.05,.04+at()*.07,.05+at()*.08)}}if(a==="bay"){let _=j(r,new Xe(.2,.012,6,28),w.plainWhite,0,1.52,.78);_.scale.set(.66,1.18,1),_.rotation.x=-.75}return r.position.set(t,.12,e),i.add(r),r}var xg=(()=>{let i={};return t=>i[t]??=(()=>{let e=new Ve(1,t*6,14,0,Math.PI*2,0,Math.PI/2),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getZ(s),a=Math.atan2(o,r),l=.93+.07*Math.abs(Math.cos(a*t/2));n.setX(s,r*l),n.setZ(s,o*l)}return e.computeVertexNormals(),e})()})(),g0=(i,t,e,n,s,r,o=14,a=1)=>{let l=j(i,xg(o),t,n,s,r);return l.scale.set(e,e*a,e),l},_0=(i,t,e,n,s=1)=>{j(i,new Gt(.06*s,.14*s,2.4*s,8),w.gold,t,e+1.1*s,n);for(let[o,a]of[[.35,.34],[.95,.26],[1.45,.18]])j(i,new Ve(a*s,12,8),w.gold,t,e+o*s,n);let r=j(i,new Xe(.34*s,.065*s,8,20,Math.PI*1.55),w.gold,t,e+2.6*s,n);r.rotation.z=Math.PI*.72},x0=(i,t,e,n,s,r)=>{let o=jn.cap??=Z("#ffffff",{roughness:.6,alphaTest:.5,map:ge(1536,256,(l,c,p)=>{l.fillStyle="#5d5557",l.fillRect(0,0,c,p*.6);for(let f=0;f<12;f++){let d=(u,h)=>[(f+.5+u/2)*c/12,h*p];l.beginPath(),l.moveTo(...d(-1,.59)),l.quadraticCurveTo(...d(-.3,.6),...d(-.26,.73)),l.quadraticCurveTo(...d(-.62,.72),...d(-.52,.83)),l.quadraticCurveTo(...d(-.2,.82),...d(0,.98)),l.quadraticCurveTo(...d(.2,.82),...d(.52,.83)),l.quadraticCurveTo(...d(.62,.72),...d(.26,.73)),l.quadraticCurveTo(...d(.3,.6),...d(1,.59)),l.closePath(),l.fill()}})}),a=j(i,new Ve(t*1.008,72,10,0,Math.PI*2,0,.6),o,e,n,s);a.scale.y=r,a.castShadow=!1},Vc=(i,t,e,n,s,r=.42,o=11,a=0,l=!0,c=w.plainWhite)=>{let p=new zt;p.position.set(t,a,e),i.add(p);let f=[c,w.brick];for(let d=0;d<o;d++){let u=Math.PI*(d+.5)/o,h=N(p,f[d%2],r,Math.PI*(n+r/2)/o*1.02,.14,Math.cos(u)*(n+r/2),0,0);h.position.y=s+Math.sin(u)*(n+r/2),h.rotation.z=u}if(l){let d=Math.round(s/.55);for(let u of[-1,1])for(let h=0;h<d;h++)N(p,f[(d-h+1)%2],r,s/d*1.01,.14,u*(n+r/2),h*s/d,0)}},rl=(i,t,e,n=0)=>{let s=new Le;return s.moveTo(i-t,n),s.lineTo(i+t,n),s.lineTo(i+t,e),s.absarc(i,e,t,0,Math.PI,!1),s.closePath(),s},ol=(i,t,e,n,s,r,o,a=w.cream)=>{let l=new kt;return l.moveTo(-t/2,0),l.lineTo(t/2,0),l.lineTo(t/2,e),l.lineTo(-t/2,e),l.closePath(),l.holes=s,j(i,he(l,n),[o,a],0,0,r)};function yg(i,t,e){let n=new zt,s=(l,c,p,f,d)=>j(n,new Gt(p,c,f,8).rotateY(Math.PI/8),l,0,d+f/2,0),r=jn.shaft??=Z("#ffffff",{map:ge(128,256,(l,c,p)=>{l.fillStyle="#e0cba8",l.fillRect(0,0,c,p),l.strokeStyle="rgba(120,98,72,.4)",l.lineWidth=1.5;for(let f=0;f<8;f++)l.strokeRect(-4,f*32,c+8,32),l.beginPath(),l.moveTo(f%2?40:88,f*32),l.lineTo(f%2?40:88,f*32+32),l.stroke()},[8,3])});{let l=new kt;l.moveTo(-2.3,0),l.lineTo(2.3,0),l.lineTo(2.3,4.9),l.lineTo(-2.3,4.9),l.closePath(),j(n,he(l,4.6),Jr(),0,0,-2.3)}N(n,w.brick,4.8,.7,4.8,0,4.85,0),N(n,w.cream,4.2,.9,4.2,0,5.5,0),s(w.cream,2.35,1.85,2,6.4),s(r,1.85,1.72,1.6,8.4);for(let l=0;l<8;l++){let c=new zt;c.rotation.y=l*Math.PI/4,n.add(c);for(let[p,f,d,u]of[[w.brick,.92,1.45,0],[w.trim,.46,1.02,.03]]){let h=N(c,p,f,d,.08,0,0,1.9404000000000001+u);h.position.y=7.4,h.rotation.x=-.245}}s(w.brick,1.85,1.85,.2,10);let o=jn.rail??=Z("#ffffff",{side:Ae,alphaTest:.5,map:ge(256,192,(l,c,p)=>{l.strokeStyle="#dcc6a0",l.lineWidth=13,l.strokeRect(6,6,c-12,p-12),l.lineWidth=8;for(let f of[46,128,210])for(let d of[52,140])for(let u of[0,Math.PI/4])l.save(),l.translate(f,d),l.rotate(u),l.strokeRect(-25,-25,50,50),l.restore();for(let f of[87,169])l.beginPath(),l.arc(f,96,22,0,7),l.stroke()},[8,1])}),a=(l,c)=>{s(w.brick,c+.07,c+.07,.16,l),s(w.cream,c,c*1.38,1.7,l+.16),s(w.brick,c*1.42,c*1.62,.3,l+1.86),s(w.cream,c*1.5,c*1.7,.22,l+2.16),s(w.brick,c*1.74,c*1.74,.5,l+2.38);{let p=j(n,new Gt(c*1.63,c*1.63,.9,8,1,!0).rotateY(Math.PI/8),o,0,l+3.37,0);p.castShadow=!1}N(n,w.dark,.42,1.15,.2,0,l+2.9,c*.86);for(let p=0;p<8;p++){let f=p*Math.PI/4,d=new zt;d.rotation.y=f,n.add(d);let u=N(d,w.brick,.62,1.05,.08,0,l+.48,c*1.18*.94);u.rotation.x=.27;let h=N(d,w.cream,.3,.72,.08,0,l+.64,c*1.18*.94+.03);h.rotation.x=.27;let _=f+Math.PI/8;N(n,w.brick,.2,1.05,.2,Math.sin(_)*c*1.66,l+2.88,Math.cos(_)*c*1.66)}};s(r,1.62,1.5,10.6,10.1),a(20.7,1.5),s(r,1.38,1.26,11.9,24.1),a(35.95,1.26),s(w.cream,.98,.95,2.3,39.35),s(w.brick,1.2,1.2,.22,41.6),j(n,new An(1.08,5.8,8).rotateY(Math.PI/8),w.gold,0,44.7,0),j(n,new Gt(.03,.03,.9),w.gold,0,47.8,0);for(let[l,c,p]of[[11.4,8,1.5],[26,8.4,1.27]])for(let f=0;f<4;f++){let d=new zt;d.rotation.y=f*Math.PI/2,n.add(d),N(d,w.brick,.56,c+.3,.1,0,l-.15,p*.985);for(let u of[.33,.66])N(d,w.trim,.32,.05,.1,0,l+c*u,p*.985+.04);N(d,w.dark,.32,c,.1,0,l,p*.985+.03)}n.position.set(t,0,e),i.add(n)}var Xr=(i,t,e,n,s,r)=>{let o=new kt,a=e-n;return[[-a,-e],[a,-e],[e,-a],[e,a],[a,e],[-a,e],[-e,a],[-e,-a]].forEach((l,c)=>c?o.lineTo(...l):o.moveTo(...l)),o.closePath(),j(i,he(o,r).rotateX(-Math.PI/2),t,0,s,0)},el=(i,t,e,n,s)=>{let r=s-n;Xr(i,w.brick,t-.3,e,n,r*.3),Xr(i,w.brick,t-.12,e,n+r*.3,r*.45),Xr(i,w.brick,t,e,n+r*.75,r*.22),Xr(i,w.cream,t-.1,e,s-.02,.02)},Jr=()=>jn.ashlar??=new Ue({roughness:.85,map:ge(256,256,(i,t)=>{for(let e=0;e<4;e++)for(let n=-1;n<3;n++)i.fillStyle=["#dfcfb2","#d9c8aa","#e2d3b8","#dccbaf"][(n+4+e*3)%4],i.fillRect(n*128+e%2*64,e*64,128,64);i.strokeStyle="rgba(120,98,72,.55)",i.lineWidth=2;for(let e=0;e<4;e++){i.strokeRect(-9,e*64,t+18,64);for(let n=0;n<3;n++)i.beginPath(),i.moveTo(n*128+e%2*64,e*64),i.lineTo(n*128+e%2*64,e*64+64),i.stroke()}},[.56,.56])});function vg(i){let t=new zt,e=new Ue({roughness:.85,map:ge(256,256,(R,A)=>{R.fillStyle="#e2c396",R.fillRect(0,0,A,A);let F=(z,H,k,q,ct,gt)=>{R.fillStyle=gt,R.beginPath();for(let Y=0;Y<ct*2;Y++){let st=Y*Math.PI/ct,Tt=Y%2?k*q:k;R.lineTo(z+Math.cos(st)*Tt,H+Math.sin(st)*Tt)}R.closePath(),R.fill()};for(let[z,H]of[[0,0],[A,0],[0,A],[A,A],[A/2,A/2]])F(z,H,76,.76,8,"#87451f"),F(z+2,H+3,72,.76,8,"#bb6033");for(let[z,H]of[[A/2,0],[A/2,A],[0,A/2],[A,A/2]])F(z,H,37,.95,8,"#87451f"),F(z+1,H+2,34,.95,8,"#b35a2f");for(let z of[1,3])for(let H of[1,3])for(let k of[-1,1]){let q=(z===H?1:-1)*k*14;F(z*A/4+q,H*A/4-k*14,8,.7,4,"#8d4c28")}},2.02)}),n=Z("#7a6a58"),s=Z("#4a2c1b",{roughness:.5}),r=Z("#84745f"),o=Z("#c4a67a",{roughness:.7}),a=Z("#4a3628"),l=Z("#6b3f2e",{roughness:.7}),c=Z("#dcc47c",{roughness:.7}),p=Z("#b9a98a",{roughness:.4}),f=Z("#ffffff",{roughness:.6,map:ge(256,128,(R,A,F)=>{for(let z=0;z<12;z++)for(let H=0;H<4;H++)R.fillStyle=(z+H)%2?["#b08d76","#a47c64","#bd9d86"][(z*5+H)%3]:["#e0d3bf","#d6c7b1"][(z+H*3)%2],R.fillRect(z*A/12,H*F/4,A/12-1,F/4-1)})}),d=(R,A,F,z)=>{j(R,new Gt(.17,.1,.34,6),p,A,F,z);for(let H=0;H<6;H++){let k=H*Math.PI/3,q=N(R,w.dark,.022,.36,.022,A+Math.sin(k)*.14,F-.18,z+Math.cos(k)*.14);q.castShadow=!1}j(R,new An(.2,.26,6),w.dark,A,F+.3,z),j(R,new An(.11,.16,6).rotateX(Math.PI),w.dark,A,F-.24,z)},u=new Se;{let R=[];for(let A=0;A<34;A++){let F=A*2.4,z=Math.cos(F),H=Math.sin(F),k=1.15-A/34*1.05,q=(gt,Y,st)=>[z*gt-H*st,Y,H*gt+z*st],ct=gt=>[1.05*gt,k*gt-.75*gt*gt*(.5+k*.5)];for(let gt=0;gt<16;gt++){let Y=(gt+1.5)/17.5,[st,Tt]=ct(Y),[Vt,vt]=ct(Math.min(1,Y+.045)),tt=.17*Math.sin(Math.PI*(Y*.85+.1));for(let ut of[-1,1])R.push(...q(st,Tt,0),...q(Vt,vt,0),...q(st+.09,Tt+.03,ut*tt))}}u.setAttribute("position",new Kt(R,3)),u.computeVertexNormals()}let h=i("takbir.webp"),_=Z("#ffffff",{map:ke("#b56136","90,40,20",0,.1)}),g={south:i("south.webp"),west:i("west.webp"),westRight:i("west-right.webp"),southRight:i("south-right.webp"),southLeft:i("south-left.webp"),northRight:i("north-right.webp"),north:i("north.webp"),northLeft:i("north-left.webp"),east:i("east.webp"),eastFlank:i("east-flank.webp"),eastRight:i("east-right.webp")},m=Jr(),x=new Ue({roughness:.7,map:ge(128,64,(R,A,F)=>{for(let z=0;z<8;z++)for(let H=0;H<4;H++)R.fillStyle=["#b9a68d","#a38d74","#cdbda4","#93806b"][(z*3+H*5+z*H%3)%4],R.fillRect(z*16,H*16,15,15)},[6,1])}),M=new Ue({color:"#ffffff",metalness:.32,roughness:.34,emissive:"#5a3600",emissiveIntensity:.25,map:ge(1024,256,(R,A,F)=>{R.fillStyle="#e0a838",R.fillRect(0,0,A,F);for(let z=0;z<64;z++)for(let H=0;H<14;H++)R.fillStyle=`rgba(${at()>.5?"255,225,140":"120,70,0"},${at()*.14})`,R.fillRect(z*16,H*18.3,16,18.3);R.strokeStyle="rgba(110,66,8,.2)",R.lineWidth=1;for(let z=0;z<64;z++)R.beginPath(),R.moveTo(z*16,0),R.lineTo(z*16,F),R.stroke();for(let z=0;z<14;z++)R.beginPath(),R.moveTo(0,z*18.3),R.lineTo(A,z*18.3),R.stroke()})});N(t,w.path,58,.3,58,0,0,0);let v=(R,A,F,z,H,k,q)=>{let ct=new kt;return ct.moveTo(-A/2,0),ct.lineTo(A/2,0),ct.lineTo(A/2,F),ct.lineTo(-A/2,F),ct.closePath(),j(R,he(ct,z),m,H,k,q-z/2)},b=23.9,S=5.55,y=19.9,T=7.48,I=17,P=9.47,D=8.7,U=16.13,B=20.9;N(t,m,B*2,S-1,B*2,0,.2,0),N(t,w.trim,b*2-.9,.25,b*2-.9,0,4.72,0),el(t,b,.01,4.85,S),N(t,w.cream,y*2-.7,T-S,y*2-.7,0,S-.3,0),el(t,y,.01,6.86,T),Xr(t,m,I-.35,2.6,T-.3,P-T),el(t,I,2.7,8.84,P);{let R=D-.45,A=R-1.9,F=P,z=15.35,H=[],k=[],q=(...gt)=>gt.forEach(([Y,st,Tt])=>{H.push(Y,st,Tt),k.push(Y+Tt,st)});for(let gt=0;gt<4;gt++){let Y=gt*Math.PI/2,st=(Tt,Vt,vt)=>[Tt*Math.round(Math.cos(Y))+vt*Math.round(Math.sin(Y)),Vt,vt*Math.round(Math.cos(Y))-Tt*Math.round(Math.sin(Y))];q(st(-R,F,R),st(R,F,R),st(A,z,R)),q(st(-R,F,R),st(A,z,R),st(-A,z,R)),q(st(R,F,R),st(R,z,A),st(A,z,R))}let ct=new Se;ct.setAttribute("position",new Kt(H,3)),ct.setAttribute("uv",new Kt(k,2)),ct.computeVertexNormals(),j(t,ct,m,0,0,0)}el(t,D,2.1,15.24,U);for(let R=0;R<4;R++){let A=new zt;A.rotation.y=R*Math.PI/2,t.add(A);let F=b-.45;if(R!==1)for(let tt of[-1,1]){let ut=new kt;ut.moveTo(-5.75,0),ut.lineTo(5.75,0),ut.lineTo(5.75,4.5),ut.lineTo(-5.75,4.5),ut.closePath(),ut.holes=ue(4,ft=>rl((ft-1.5)*1.99,.8,3.12,.6)),j(A,he(ut,.4),m,tt*13.7,.35,F-.28),N(A,w.pink,11.4,.3,F-B,tt*13.7,.2,(F+B)/2),v(A,.4,4.4,3,tt*8.1,.3,22.3),N(A,r,11.3,4.25,.04,tt*13.7,.5,B+.02),N(A,r,.04,4.25,2.1,tt*8.33,.5,22),N(A,r,11.3,.04,2.2,tt*13.7,4.68,22.05);for(let ft=0;ft<4;ft++){let pt=tt*(10.71+ft*1.99),St=B+.03;if(Vc(A,pt,F+.12,.76,2.52,.23,9,.95,!0,w.trim),ft){N(A,w.brick,1.02,2.65,.1,pt,.95,St),N(A,w.slot,.68,2.3,.06,pt,1.1,St+.05);for(let Q of[1.85,2.6])N(A,w.dark,.68,.05,.05,pt,Q,St+.08);N(A,w.brick,1.25,.22,.16,pt,3.5,St+.02)}else N(A,w.brick,1.5,3.2,.1,pt,.5,St),N(A,s,1.2,2.95,.08,pt,.5,St+.04),N(A,w.dark,.03,2.4,.04,pt,.5,St+.09),me(A,1.1,.45,e,pt,3.15,St+.1)}d(A,tt*14.69,3.35,22.2),N(A,w.dark,.03,.95,.03,tt*14.69,3.8,22.2)}for(let tt of[-1,1])for(let ut=0;ut<3;ut++)g0(A,w.copper,1.55,tt*(9.65+ut*3.7),S-.15,21.9,14,.83),g0(A,w.copper,1.58,tt*(8+ut*3.58),T-.15,18.35,14,.81);let z=26.46,H=16.32,k=9.58,q=[[-4.82,.77,3.55],[-2.63,.77,3.55],[0,1.21,5.05],[2.63,.77,3.55],[4.82,.77,3.55]];R!==1&&ol(A,H,9.1,.5,q.map(tt=>rl(...tt)),z-.5,m,w.cream);let ct=(tt,ut,ft,pt,St=[])=>{let Q=new kt;Q.moveTo(tt,ft),Q.lineTo(ut,ft),Q.lineTo(ut,pt),Q.lineTo(tt,pt),Q.closePath(),Q.holes=St;let ht=j(A,new ze(Q),e,0,0,z+.03);ht.castShadow=!1},gt=(tt,ut,ft,pt)=>N(A,w.trim,ft,pt,.1,tt,ut,z+.02),Y=(tt,ut,ft,pt)=>{gt((tt+ut)/2,pt-.12,ut-tt,.12),gt(tt+.06,ft,.12,pt-ft),gt(ut-.06,ft,.12,pt-ft)};if(R!==1){for(let tt of[-1,1]){let[ut,ft]=tt<0?[-8.04,-6]:[6,8.04];ct(ut+.12,ft-.12,.72,6.86),Y(ut,ft,.6,6.98),gt((ut+ft)/2,.6,ft-ut,.12),me(A,ft-ut,.34,x,(ut+ft)/2,.44,z+.06)}{let tt=new kt,ut=5.7,ft=6.86;tt.moveTo(-ut,3.6);for(let[St,Q,ht]of q){let _t=Q+.42;tt.lineTo(Math.max(St-_t,-ut),ht);for(let wt=0;wt<=14;wt++){let Mt=Math.PI*(1-wt/14);tt.lineTo(dn.clamp(St+Math.cos(Mt)*_t,-ut,ut),ht+Math.sin(Mt)*_t)}}tt.lineTo(ut,3.6),tt.lineTo(ut,ft),tt.lineTo(-ut,ft),tt.closePath();let pt=j(A,new ze(tt),e,0,0,z+.03);pt.castShadow=!1,Y(-5.82,5.82,3.55,6.98)}for(let[tt,ut,ft]of q){Vc(A,tt,z+.06,ut,ft-.35,.3,ut>1?11:7,.35,!0,w.trim);let pt=j(A,new Xe(ut+.37,.06,6,28,Math.PI),w.trim,tt,ft,z+.05);pt.castShadow=!1}{let tt=j(A,new Gt(.28,.28,.12,16).rotateX(Math.PI/2),w.brick,0,6.87,z+.1);tt.castShadow=!1}N(A,n,H-1,6.4,.1,0,.3,z-2.94);for(let tt of[-2.63,0,2.63])N(A,s,tt?1.5:2,tt?3.3:4.2,.08,tt,.35,z-2.86),me(A,tt?1.2:1.6,.55,w.slot,tt,tt?3.2:4.05,z-2.8),N(A,w.slot,.04,tt?2.5:3.3,.03,tt,.4,z-2.81)}let st=(tt,ut,ft,pt,St)=>{let Q=new zt;Q.position.set(ft,0,pt),Q.rotation.y=St,A.add(Q),N(Q,w.trim,ut,1.36,.08,0,7.54,0),me(Q,ut-.26,1.1,tt,0,8.22,.05);let ht=j(Q,new Gt(.12,.12,ut+.2,8).rotateZ(Math.PI/2),w.brick,0,7.14,.03);ht.castShadow=!1},Tt=["south","east","north","west"][R];if(R!==1)st(g[Tt]||_,16.14,0,z+.03,0);else{let tt=z+.9,ut=(pt,St,Q,ht,_t,wt)=>{v(A,pt,St,Q,ht,_t,wt)};ut(H,9.1,.5,0,0,z-.25),ut(8.5,9.1,1.2,0,0,z+.27);let ft=(pt,St,Q)=>{let ht=new kt;ht.moveTo(pt,.75),ht.lineTo(St,.75),ht.lineTo(St,6.82),ht.lineTo(pt,6.82),ht.closePath();let _t=j(A,new ze(ht),e,0,0,Q+.03);_t.castShadow=!1;for(let wt of[pt,St])N(A,w.trim,.12,6.25,.1,wt,.67,Q+.02);for(let wt of[.63,6.8])N(A,w.trim,St-pt+.12,.12,.1,(pt+St)/2,wt,Q+.02)};for(let pt of[-1,1]){let[St,Q]=pt<0?[-8.04,-4.37]:[4.37,8.04];ft(St,Q,z),st(pt>0?g.eastFlank:_,3.8,pt*6.2,z+.03,0),ft(...pt<0?[-4.13,-3.02]:[3.02,4.13],tt-.03)}st(g.east,8.4,0,tt,0),me(A,5.8,6,h,0,3.83,tt+.03);for(let pt of[-2.92,2.92])N(A,w.trim,.12,6.2,.1,pt,.7,tt);for(let pt of[.7,6.8])N(A,w.trim,5.96,.12,.1,0,pt,tt);for(let[pt,St,Q]of[[.06,9.03,.2],[.22,9.21,.26],[.35,9.45,.19]])N(A,w.brick,8.5+pt*2,Q,1.4,0,St,tt-.7+pt);for(let pt of[-1,1]){v(A,11.4,4.45,2.6,pt*13.7,.35,F-1.18);for(let[St,Q,ht]of[[9.2,.6,1.4],[10.7,1,3.2],[12.1,.62,1.4],[13.9,.62,1.4],[15.2,.62,1.4],[16.9,.62,1.4],[18.4,.62,1.4]])N(A,w.trim,Q+.24,ht+.1,.06,pt*St,3.75-ht,F+.13),N(A,ht>2?s:w.dark,Q,ht,.06,pt*St,3.8-ht,F+.16),N(A,w.brick,Q+.42,.2,.12,pt*St,3.8,F+.16)}}for(let tt of[-1,1]){let ut=new kt;ut.moveTo(-4.75,0),ut.lineTo(4.75,0),ut.lineTo(4.75,9.1),ut.lineTo(-4.75,9.1),ut.closePath();let ft=j(A,he(ut,.4),m,tt*(H/2-.4),0,z-4.75,tt*Math.PI/2);st(g[Tt+(tt>0?"Right":"Left")]||_,9.2,tt*(H/2+.03),z-4.72,tt*Math.PI/2)}N(A,w.cream,H-.4,.3,9.4,0,k-.4,z-4.8);for(let[tt,ut,ft]of[[.06,9.03,.18],[.22,9.21,.24],[.35,9.45,.13]]){N(A,w.brick,H+tt*2,ft,.6,0,ut,z-.3+tt);for(let pt of[-1,1])N(A,w.brick,.6,ft,9.5,pt*(H/2-.3+tt),ut,z-4.75)}let Vt=j(A,new Ve(2.81,36,20,0,Math.PI*2,0,Math.PI*.55),M,0,k+.42,z-3.6);if(Vt.scale.y=1.185,x0(A,2.81,0,k+.42,z-3.6,1.185),_0(A,0,13.2,z-3.6,.77),R!==1)for(let tt=0;tt<3;tt++)N(A,o,12,.14,2.1-tt*.42,0,.12+tt*.14,z+1-tt*.21);if(R===3)for(let tt of[-1,1]){N(A,f,2.2,.62,1.5,tt*7.15,.28,z+.85),N(A,w.dark,1.9,.02,1.2,tt*7.15,.9,z+.85);let ut=8.9,ft=18.9,pt=24,St=27.2,Q=[],ht=[];N(A,a,ft-ut,.1,St-pt,tt*(ut+ft)/2,.28,(pt+St)/2);let _t=(Yt,Bt,re,ae)=>{let _e=Math.hypot(re-Yt,ae-Bt),X=Math.round(_e/.29),Fe=Math.atan2(Bt-ae,re-Yt);for(let fe=0;fe<=X;fe++)ht.push([Yt+(re-Yt)*fe/X,.88,Bt+(ae-Bt)*fe/X]);for(let fe of[.62,1.2])Q.push([(Yt+re)/2,fe,(Bt+ae)/2,_e,1,1,Fe]);let oe=Math.round(_e);for(let fe=0;fe<oe;fe++)N(A,fe%2?c:l,_e/oe*.99,.26,.24,Yt+(re-Yt)*(fe+.5)/oe,.26,Bt+(ae-Bt)*(fe+.5)/oe,Fe)};_t(tt*ut,St,tt*ft,St),_t(tt*ut,pt,tt*ut,St),_t(tt*ft,pt,tt*ft,St),Ot(A,new jt(.05,1.15,.05),w.dark,ht),Ot(A,new jt(1,.045,.045),w.dark,Q);for(let Yt of[.75,-.75]){let Bt=N(A,w.dark,1.35,.045,.045,tt*(ut+1.4),.88,St+.04);Bt.rotation.z=Yt}al(A,ue(5,Yt=>[tt*(ut+2.6+Yt*1.75),.95,25.5+Yt%2*.5,.72+Yt*7%4*.09]));let wt=tt*(ut+.95),Mt=25.1;j(A,new Gt(.045,.06,2.7,10),w.dark,wt,1.6,Mt),j(A,new Gt(.12,.2,.5,10),w.dark,wt,.5,Mt),N(A,w.dark,.7,.05,.05,wt,2.85,Mt);for(let Yt of[-1,1])d(A,wt+Yt*.34,3.2,Mt)}if(R===2)for(let tt of[-1,1]){let ut=ue(4,ft=>[tt*(10.71+ft*1.99),25.9]);N(A,w.pink,10,.02,.9,tt*13.7,.3,24.3);for(let[ft,pt]of ut){for(let[St,Q,ht,_t]of[[0,.6,1.36,.16],[0,-.6,1.36,.16],[.6,0,.16,1.1],[-.6,0,.16,1.1]])N(A,l,ht,.2,_t,ft+St,.3,pt+Q);N(A,a,1.1,.06,1.1,ft,.3,pt)}Ot(A,new Gt(.15,.2,.6,9),w.trunk,ut.map(([ft,pt])=>[ft,.6,pt])),Ot(A,u,Z("#4d7a38",{side:Ae}),ut.map(([ft,pt],St)=>[ft,.9,pt,1.3,1.45,1.3,St*1.3]))}let vt=j(A,new Gt(7.25,7.25,.75,48),w.cream,0,P+.3,8.7);vt.castShadow=!1,j(A,new Gt(7.5,7.35,.4,48),w.brick,0,P+.85,8.7);for(let tt=0;tt<13;tt++){let ut=(tt-6)*.235,ft=N(A,w.brick,.5,.5,.1,Math.sin(ut)*7.25,P+.08,8.7+Math.cos(ut)*7.25);ft.rotation.y=ut}mi(A,w.lead,7.4,0,P+1.05,8.9,.67),mi(A,w.lead,2.8,10.85,P,10.85,1.04)}for(let R of[-1,1])for(let A of[-1,1])yg(t,R*21.6,A*21.6);for(let R of[-1,1])for(let A of[-1,1])j(t,new Gt(1.46,1.46,.95,24),w.lead,R*5.65,U+.48,A*5.65),mi(t,w.lead,1.46,R*5.65,U+.95,A*5.65,1.03);j(t,new Gt(5.55,5.75,1.4,48),w.brick,0,U+.7,0),Ot(t,new jt(.34,.7,.2),w.cream,ue(40,R=>{let A=R/40*Math.PI*2;return[Math.sin(A)*5.66,U+.95,Math.cos(A)*5.66,1,1,1,A]})),j(t,new Gt(5.95,5.6,.45,48),w.brick,0,U+1.6,0),j(t,new Gt(5.7,5.95,.4,48),w.brick,0,U+2,0);let E=j(t,new Ve(5.5,64,28,0,Math.PI*2,0,Math.PI*.55),M,0,U+3,0);return E.scale.y=1.11,x0(t,5.5,0,U+3,0,1.11),_0(t,0,25.1,0,1.48),t}function Mg(i,[t,e],n,s,r,o){let a=new zt;a.position.set(t,.6,e),a.rotation.y=n,i.add(a);let l=jn.gate??=(()=>{let u=(h,_,g,m)=>{for(let x of[0,Math.PI/4])h.save(),h.translate(_,g),h.rotate(x),h.strokeRect(-m,-m,m*2,m*2),h.restore()};return{stone:new Ue({roughness:.75,map:ge(512,512,(h,_,g)=>{h.fillStyle="#b9a184",h.fillRect(0,0,_,g);for(let m=0;m<8;m++)for(let x=-1;x<4;x++)h.fillStyle=["#e2cfb0","#dcc7a6","#e6d5b8","#d8c3a3"][Math.floor(at()*4)],h.fillRect(x*170.7+m%2*85+1.5,m*64+1.5,168,61);for(let m=0;m<90;m++)h.fillStyle="rgba(150,110,70,.07)",h.fillRect(at()*_,at()*g,30+at()*90,2)},.36)}),iron:new Ue({transparent:!0,side:Ae,roughness:.5,alphaTest:.4,map:ge(512,768,(h,_,g)=>{h.strokeStyle="#23211f",h.lineWidth=11,h.strokeRect(6,6,_-12,g-12),h.beginPath(),h.moveTo(0,300),h.lineTo(_,300),h.moveTo(0,530),h.lineTo(_,530),h.moveTo(_/2,300),h.lineTo(_/2,g),h.lineWidth=20,h.stroke(),h.lineWidth=8;for(let[m,x]of[[128,415],[384,415],[128,650],[384,650]]){u(h,m,x,42),u(h,m,x,78);for(let M=0;M<8;M++){let v=M*Math.PI/4;h.beginPath(),h.moveTo(m+Math.cos(v)*56,x+Math.sin(v)*56),h.lineTo(m+Math.cos(v)*118,x+Math.sin(v)*112),h.stroke()}}for(let m of[130,175,220])h.beginPath(),h.arc(_/2,300,m,Math.PI,0),h.stroke();u(h,_/2,150,46),u(h,_/2,150,84)})}),star:(()=>{let h=new kt;for(let g=0;g<16;g++){let m=g*Math.PI/8,x=g%2?.13:.2;(g?h.lineTo.bind(h):h.moveTo.bind(h))(Math.cos(m)*x,Math.sin(m)*x)}h.closePath();let _=new Le;return _.absarc(0,0,.035,0,7,!0),h.holes=[_],he(h,.05)})(),black:Z("#2b2624",{roughness:.4}),rib:Z("#b98a1f",{metalness:.3,roughness:.4}),marble:Z("#e9d5bb",{roughness:.4}),red:Z("#8c4330",{roughness:.4}),cap:Z("#b8582c",{roughness:.7}),coping:Z("#5a322b")}})(),c=(u,h,_,g,m,x,M)=>[[0,.09],[1,0]].forEach(([v,b])=>{let S=g+v*x/2;for(let T=0;T<M;T++){let I=Math.PI*(T+.5)/M,P=1+.1*(1-Math.abs(Math.cos(I))),D=N(u,(T+v)%2?l.marble:l.red,x/2,Math.PI*(S+x/4)/M*1.06,.16,h+Math.cos(I)*(S+x/4),0,_-.06+(1-v)*-.06);D.position.y=m+Math.sin(I)*(S+x/4)*P,D.rotation.z=I}let y=Math.max(3,Math.round(m/.42));for(let T of[-1,1])for(let I=0;I<y;I++)N(u,(I+v+y)%2?l.marble:l.red,x/2,m/y*1.005,.16,h+T*(S+x/4),I*m/y,_-.06+(1-v)*-.06)}),p=(u,h,_)=>{let g=new Le;g.moveTo(u-h,.01),g.lineTo(u+h,.01);for(let m=0;m<=20;m++){let x=m/20*Math.PI;g.lineTo(u+Math.cos(x)*h,_+Math.sin(x)*h*(1+.1*(1-Math.abs(Math.cos(x)))))}return g.closePath(),g},f=(u,h,_,g,m)=>{let x=g+_*1.1,M=new kt(p(h,_,g).getPoints()),v=j(u,new ze(M,1),l.iron,0,0,m),b=v.geometry.attributes.uv,S=v.geometry.attributes.position;for(let y=0;y<b.count;y++)b.setXY(y,(S.getX(y)-h+_)/(2*_),S.getY(y)/x)};for(let[u,h]of[[2.5,0],[-2.5,Math.PI]]){let _=new zt;_.position.z=u,_.rotation.y=h,a.add(_),ol(_,6.6,6.3,.5,[p(0,1.45,2.75)],-.5,l.stone),c(_,0,.1,1.45,2.75,.84,17),f(_,0,1.45,2.75,-.3);for(let g of[-1,1]){let m=[[3.3,5.1],[4.75,5.1],[4.75,4.55],[7.6,3.25]],x=new kt;x.moveTo(g*3.3,0),x.lineTo(g*7.6,0),[...m].reverse().forEach(([v,b])=>x.lineTo(g*v,b)),x.closePath(),x.holes=[p(g*5.35,.78,1.75)],j(_,he(x,.4),l.stone,0,0,-.6),m.slice(1).forEach(([v,b],S)=>{let[y,T]=m[S],I=Math.hypot(v-y,b-T),P=N(_,l.coping,I+.1,.09,.5,g*(v+y)/2,0,-.4);P.position.y=(b+T)/2,P.rotation.z=g*Math.atan2(b-T,v-y)}),c(_,g*5.35,-.1,.78,1.75,.6,13),f(_,g*5.35,.78,1.75,-.42);for(let v=0;v<5;v++)j(_,l.star,l.black,g*2.72,1.5+v*.5,0);let M=j(_,new Gt(.34,.34,.06,32),w.deep,g*2.5,4.25,.02);M.rotation.x=Math.PI/2,o&&me(_,.6,.6,new Ue({transparent:!0,depthWrite:!1,map:ge(128,128,v=>{v.textAlign="center",v.fillStyle="#f4efe0";let[b,S]=g<0?["GATE",o]:["\u0628\u0627\u0628","\u0660\u0661\u0662\u0663\u0664\u0665\u0666"[o]];v.font='700 30px "Instrument Sans",sans-serif',v.fillText(b,64,g<0?48:104),v.fillStyle="#e3b54e",v.font='700 58px "Instrument Sans",sans-serif',v.fillText(S,64,g<0?100:64)})}),g*2.5,4.25,.06);for(let v of[0,1.1,2.2]){let b=j(_,new Xe(.15,.022,6,20),l.black,g*2.55,5.85,.03);b.scale.x=.6,b.rotation.z=v}N(_,l.black,.5,.03,.03,g*2.75,5.84,.03)}me(_,4.1,.56,xn(s,'700 118px "Geeza Pro","Noto Kufi Arabic",sans-serif',"#1d1a18",1024,170),0,5.95,.02),me(_,3.5,.34,xn(r,'700 96px "Instrument Sans",sans-serif',"#1d1a18",1024,110),0,5.52,.02)}for(let u of[-1,1])N(a,l.stone,.5,6.3,4.2,u*3.05,0,0);for(let u=0;u<4;u++)N(a,l.cap,17+u*.7,.15,6.4+u*.7,0,-.15*u-.14,0);for(let[u,h,_]of[[6.3,.1,.12],[6.4,.14,.2],[6.54,.14,.32],[6.68,.14,.46],[6.82,.1,.54]])N(a,l.cap,6.6+_*2,h,5+_*2,0,u,0);let d=2.4;mi(a,w.gold,d,0,6.9,0,.98);for(let u=0;u<18;u++){let h=j(a,new Xe(d,.035,5,18,Math.PI/2),l.rib,0,6.9,0,u*Math.PI/9);h.scale.y=.98}}function y0(i,[t,e],n,s){let r=new zt;r.position.set(t,0,e),r.rotation.y=n,i.add(r);let o=Z("#ffffff",{map:ge(512,256,(S,y,T)=>{S.fillStyle="#8d7361",S.fillRect(0,0,y,T);for(let I=0;I<22;I++)for(let P=-1;P<12;P++)S.fillStyle=["#a9745a","#b98d72","#c9ad90","#96705c","#d3c0a6","#a5826a"][Math.floor(at()*6)],S.fillRect(P*46+I%3*15+1,I*11.7+1,44,10)},[1.6,1.2])}),a=Z("#9ed9e2"),l=Z("#13a07c"),c=Z("#9a4a38"),p=Z("#a08a68"),f=(S,y,T,I,P=0)=>{let D=new kt,U=[[0,0],[0,1.22],[.16,1.1],[.75,.52],[.75,.4],[.95,.4],[.95,.28],[y/2-.62,.28],[y/2-.62,.42],[y/2-.42,.42],[y/2-.42,.62],[y/2,.62]];U.forEach((B,E)=>E?D.lineTo(...B):D.moveTo(...B)),[...U].reverse().forEach(([B,E])=>D.lineTo(y-B,E)),D.closePath(),j(S,he(D,.28),w.white,I,T,-.28-P)},d=(S,y,T,I,P=.33)=>{let D=j(S,new Gt(P,P,.07,26),l,T,I,.04);D.rotation.x=Math.PI/2;for(let U of[-1,1]){let B=j(S,new Xe(P*.2,.028,6,14),w.plainWhite,T,I,.09);B.scale.set(1,3.1,1),B.rotation.z=U*Math.PI/4}for(let U=0;U<2;U++){let B=N(S,w.plainWhite,.03,P*1.7,.02,0,0,0);B.position.set(T,I,.09),B.rotation.z=U*Math.PI/2}},u=(S,y,T,I,P,D)=>{let U=new jt(y,T,I),B=U.attributes.position;for(let E=0;E<B.count;E++)B.getY(E)<0&&(B.setX(E,B.getX(E)+Math.sign(B.getX(E))*.28),B.setZ(E,B.getZ(E)+Math.sign(B.getZ(E))*.28));U.computeVertexNormals(),j(S,U,o,P,T/2,D)},h=6,_=7.25,g=4.5,m=3.5,x=5.3,M=.2,v=g/2+M-x/2,b=S=>S<0?4.33:4.7;for(let[S,y]of[[g/2,0],[-g/2,Math.PI]]){let T=new zt;T.position.z=S,T.rotation.y=y,r.add(T);let I=(E,R)=>R>0?[[1.5+E,0],[1.22+E,2.4],[1+E,4.95]]:[[-1-E,4.95],[-1.22-E,2.4],[-1.5-E,0]],P=(E,R)=>{let A=new E,F=I(R,1),z=I(R,-1);return A.moveTo(...F[0]),A.lineTo(...F[1]),A.lineTo(...F[2]),A.absarc(0,4.95,1+R,0,Math.PI,!1),A.lineTo(...z[1]),A.lineTo(...z[2]),A.closePath(),A};ol(T,h,_,.4,[P(Le,0)],-.4,w.white,a),f(T,h,_,-h/2);let D=P(kt,.2);D.holes=[P(Le,0)],j(T,he(D,.16),w.white,0,0,0);let U=P(kt,.32);U.holes=[P(Le,.2)],j(T,he(U,.1),l,0,0,0);let B=[];for(let E=0;E<=16;E++){let R=E/16*Math.PI;B.push([Math.cos(R)*1.37,4.95+Math.sin(R)*1.37,R])}for(let E=1;E<9;E++)for(let R of[-1,1])B.push([R*(1.37+E*.025),4.95-E*.28,0]);for(let[E,R,A]of B){let F=N(T,l,.1,.14,.1,0,0,0);F.position.set(E,R,.05),F.rotation.z=A}{let E=new kt;[[-.22,6.05],[.22,6.05],[.5,6.82],[-.5,6.82]].forEach((F,z)=>z?E.lineTo(...F):E.moveTo(...F)),E.closePath(),j(T,he(E,.2),l,0,0,0);let R=new kt;[[-.17,5.85],[.17,5.85],[.27,6.45],[-.27,6.45]].forEach((F,z)=>z?R.lineTo(...F):R.moveTo(...F)),R.closePath(),j(T,he(R,.3),w.plainWhite,0,0,0);let A=new kt;[[-.5,6],[.5,6],[.95,6.66],[-.95,6.66]].forEach((F,z)=>z?A.lineTo(...F):A.moveTo(...F)),A.closePath(),j(T,new ze(A),a,0,0,.02)}N(T,a,h+.02,.6,.04,0,6.65,0),N(T,l,h+.2,.12,.2,0,_-.08,.02);for(let E of[-1,1])N(T,l,h/2-.85,.12,.2,E*(h/4+.475),6.59,.02);me(T,2.5,.31,xn(s,'700 100px "Instrument Sans",sans-serif',"#3b3a30",1024,127),0,6.95,.05);for(let E of[-1,1])d(T,l,E*2.04,5.87);{let E=new zt;E.position.z=-.25,T.add(E),N(E,a,2.2,1.2,.12,0,3.22,-.07),d(E,l,0,3.82,.32)}Ot(T,new jt(.03,.42,.03),w.iron,ue(13,E=>[(E-6)*.165,4.63,-.3])),N(T,w.iron,2.1,.05,.05,0,4.84,-.3);for(let E of[-1,1]){let R=new zt,A=b(y?-E:E),F=E*(1.24-A/2),z=E*(3.04-A/2);R.position.set(E*(h/2+A/2),0,y?-(v-x/2)-g/2:M),T.add(R),ol(R,A,m,.35,[rl(F,.46,1.95)],-.35,w.white,w.brick),f(R,A,m,-A/2),N(R,l,A+.16,.1,.16,0,m-.06,.02);for(let[k,q]of[[-A/2,F-.66],[F+.66,A/2]])u(R,q-k,2.25,.24,(k+q)/2,.03),N(R,l,q-k+.1,.1,.4,(k+q)/2,2.25,.08);let H=j(R,new Xe(.58,.09,6,18,Math.PI),l,F,1.95,.2);H.castShadow=!1;for(let k=0;k<=8;k++){let q=k/8*Math.PI,ct=N(R,l,.1,.12,.14,0,0,0);ct.position.set(F+Math.cos(q)*.7,1.95+Math.sin(q)*.7,.2),ct.rotation.z=q}N(R,l,.24,.32,.2,F,2.58,.16);for(let k of[-.58,.58])N(R,l,.16,1.95,.34,F+k,0,.08);{let k=[];for(let q=0;q<4;q++)k.push([F-.36+q*.24,1.15,-.2,.03,2.3,.03]);for(let q=0;q<9;q++)k.push([F,.14+q*.27,-.2,.84,.03,.03]);Ot(R,new jt(1,1,1),w.iron,k);for(let q=0;q<4;q++)for(let ct of[-.21,.21]){let gt=j(R,new Xe(.15,.018,4,8),w.iron,F+ct,.35+q*.5,-.18);gt.castShadow=!1}}N(R,w.plainWhite,.62,.72,.1,z,1.57,.2),N(R,w.glass,.46,.56,.06,z,1.65,.23);{let k=N(R,w.plainWhite,.5,.4,.03,z,1.77,.36);k.rotation.x=-.5}for(let k of[-1.6,1.6])N(R,w.slot,.12,.2,.14,k,2.75,.06);N(R,c,1.2,1,1.1,F+E*.1-E*.1,0,1.05),N(R,p,1.25,.06,1.15,F,1,1.05);for(let k=0;k<4;k++)N(R,c,.42,.8-k*.2,1,F-E*(.8+k*.3),0,1.05);N(R,c,2.2,.36,.7,E*(A/2-1.15),0,.85),N(R,p,2.3,.06,.8,E*(A/2-1.15),.36,.85)}}for(let S of[-1,1]){let y=new zt;y.position.set(S*h/2,0,0),y.rotation.y=S*Math.PI/2,r.add(y),N(y,w.white,g-.6,_,.4,0,0,-.2),f(y,g-.04,_,-g/2+.02,.02),N(y,a,g,.6,.04,0,6.65,0);for(let D of[6.59,_-.08])N(y,l,g+.16,.12,.2,0,D,.02);d(y,l,0,5.7);let T=b(S),I=new zt;I.position.set(S*(h/2+T),0,v),I.rotation.y=S*Math.PI/2,r.add(I),N(I,w.white,x-.4,m,.35,0,0,-.18),f(I,x-.04,m,-x/2+.02,.02),N(I,l,x+.1,.1,.16,0,m-.06,.02),N(I,l,x+.1,.1,.34,0,2.25,.06),N(I,c,x-.5,2.1,.2,0,0,.02);for(let D of[-.6,.6])N(I,w.plainWhite,.4,1.3,.1,D,.7,.12),N(I,w.glass,.26,1.12,.06,D,.8,.16);N(r,w.slab,T-.3,.15,x-.4,S*(h/2+T/2),m-.1,v),N(r,Z("#6d4436"),.1,1.9,g-.8,S*1.55,0,0),N(r,w.yellow,.08,1.5,g-.8,S*1.56,1.9,0);let P=new zt;P.position.set(S*1.48,0,.6),P.rotation.y=S>0?Math.PI/2-.2:Math.PI/2+.2,r.add(P),Ot(P,new jt(1,1,1),w.iron,[...ue(8,D=>[.1+D*.2,1.3,0,.04,2.6,.04]),...ue(10,D=>[.8,.1+D*.28,0,1.5,.04,.04])])}N(r,w.slab,h-.4,.2,g-.4,0,_-.2,0),N(r,w.slab,3.2,.14,g-.5,0,3.22,0),j(r,new Gt(1.05,1.05,.9,28),w.white,0,_+.4,0),mi(r,w.dome,1.05,0,_+.82,0,1)}function Sg(i){let[t,e]=mt(641,953),n=new zt;n.position.set(t,0,e),n.rotation.y=Math.PI+.314,i.add(n);let s=[[0,3.8],[1.4,3.7],[2.7,3.22],[5.25,2.465],[6.84,1.81],[7.93,1.445],[8.3,1.2]],r=[[4.2,0],[4.28,2.26],[4.93,4.67],[4.6,4.66],[4.4,4.33],[4.08,4.1],[3.7,4.05],[3.32,4.12],[3.1,4.3],[2.95,4.6],[1.19,9.4],[1.12,10.14],[.91,10.14],[.74,9.72],[.58,9.5]],o=h=>{let _=Math.max(s.findIndex(x=>x[0]>=h),1),[g,m]=[s[_-1],s[_]];return g[1]+(m[1]-g[1])*(h-g[0])/(m[0]-g[0])},a=(h,_)=>[h,...ue(27,m=>.3*(m+1)).filter(m=>m>h+.05&&m<8.25),8.3].map(m=>[o(m)-.165*_,m]),l=(h,_,g,m)=>{let[x,M]=_.at(-1);h.quadraticCurveTo(g*x*.62,m,0,m),h.quadraticCurveTo(-g*x*.62,m,-g*x,M)};{let h=new kt,_=a(0,0);r.forEach((g,m)=>m?h.lineTo(...g):h.moveTo(...g)),[...r].reverse().forEach(([g,m])=>h.lineTo(-g,m)),_.forEach(([g,m])=>h.lineTo(-g,m)),l(h,_,-1,9.12),[..._].reverse().slice(1).forEach(([g,m])=>h.lineTo(g,m)),h.closePath();for(let g of[-1,1]){let m=new Le;[[3.9,2.6],[4.02,2.68],[4.17,3.2],[4.19,3.42],[4.05,3.62],[3.86,3.67],[3.66,3.6],[3.57,3.45],[3.6,3.2],[3.8,2.68]].forEach(([M,v],b)=>b?m.lineTo(g*M,v):m.moveTo(g*M,v)),m.closePath(),h.holes.push(m)}j(n,he(h,.84),w.white,0,0,-.42)}[[5.25,.68],[6.84,.52],[7.93,.36]].forEach(([h,_],g)=>{let m=new kt,x=a(h,0).map(([v,b])=>[v+.05,b]),M=a(h,g+1);x.forEach(([v,b],S)=>S?m.lineTo(v,b):m.moveTo(v,b)),l(m,x,1,9.17),[...x].reverse().slice(1).forEach(([v,b])=>m.lineTo(-v,b)),M.forEach(([v,b])=>m.lineTo(-v,b)),l(m,M,-1,9.12-.19*(g+1)),[...M].reverse().slice(1).forEach(([v,b])=>m.lineTo(v,b)),m.closePath(),j(n,he(m,_),w.white,0,0,-_/2)});for(let[h,_]of[["KOFAR",-1],["SHITTA",1]])for(let g of[1,-1]){let m=new zt;m.rotation.y=g>0?0:Math.PI,n.add(m),me(m,2.75,.56,xn(h,'800 116px "Instrument Sans",sans-serif',"#12966f",600,122),_*1.66,7.75,.435).rotation.z=-_*1.2}for(let h of[.43,-.43]){let _=j(n,new Gt(.035,.035,.02,12),w.slot,0,9.3,h);_.rotation.x=Math.PI/2}let c=Z("#ffffff",{roughness:.7,map:ke("#4f7f96","120,60,40",60,.3)}),p=Z("#ffffff",{roughness:.75,map:ke("#426a80","130,62,38",70,.35)}),f=Z("#ffffff",{roughness:.8,map:ke("#cfc8bd","120,70,45",30,.4)}),d=2.7,u=(h,_,g,m,x,M=f,v=0)=>{let b=Math.hypot(g-h,m-_),S=j(n,new Gt(x,x,b,5),M,(h+g)/2,(_+m)/2,v);S.rotation.z=Math.atan2(h-g,m-_)};{let h=new kt;[[-3.75,.12],[3.75,.12],[3.7,1.45],[3.2,d],[-3.2,d],[-3.7,1.45]].forEach((_,g)=>g?h.lineTo(..._):h.moveTo(..._)),h.closePath(),j(n,he(h,.05),c,0,0,-.025)}for(let h of[.05,-.05]){for(let[_,g]of[[2.62,3.2],[2.38,3.3],[2.12,3.4],[.2,3.6]])N(n,p,g*2,.07,.06,0,_,h);for(let _ of[-1,1]){for(let g=0;g<10;g++)N(n,p,.04,1.95,.05,_*(.2+g*.36),.2,h);for(let g of[.75,2.15,3.2]){N(n,p,.5,.05,.06,_*g,1.05,h),N(n,p,.5,.05,.06,_*g,1.5,h);for(let m=-1;m<2;m++)u(_*g-.2+m*.08,1.07,_*g+.2+m*.08,1.5,.012,p,h*1.3),u(_*g+.2+m*.08,1.07,_*g-.2+m*.08,1.5,.012,p,h*1.3);u(_*g,1.05,_*g-.3,.22,.022,p,h),u(_*g,1.05,_*g+.3,.22,.022,p,h)}}}for(let h of[-.05,.05])N(n,f,.06,5.2,.07,h,0,0);{let h=new kt;h.moveTo(-.14,5.22),h.lineTo(.1,5.22),h.lineTo(.04,5.58),h.closePath(),j(n,he(h,.06),f,0,0,-.03)}for(let h of[-1,1]){u(0,5,h*2.1,4.98,.03),u(h*2.1,4.98,h*3.17,d,.03);for(let _=1;_<18;_++)u(.04*h,d,h*2.1*_/18,4.99,.013);for(let _=0;_<19;_++)u(.04*h,d,h*(2.1+1.07*_/19),4.98-2.28*_/19,.013);for(let _=0;_<7;_++)j(n,new Xe(.11,.01,4,14,4.6),f,h*(.28+_*.28),5.11,0)}}function bg(i){let t=Z("#22ab90",{roughness:.6}),e=Z("#ffffff",{roughness:.9,map:ke("#eeeef0","110,100,110",40,.3)}),n=(M,v,b=0)=>Z("#ffffff",{roughness:.9,map:ge(Math.round(M*90),Math.round(v*90),(S,y,T)=>{S.fillStyle="#eeeef0",S.fillRect(0,0,y,T),S.strokeStyle="#14916e",S.lineWidth=6;for(let I=0,P=T;P>0;I++,P-=33){S.beginPath(),S.moveTo(0,P),S.lineTo(y,P+at()*3-1.5);for(let D=I%2*34+b;D<y;D+=68)S.moveTo(D,P),S.lineTo(D+at()*3-1.5,P-33);S.stroke()}})}),s=0,r=(M,v,b,S=.75,y=!0)=>{let[T,I]=Pe(i,M,v);return b+=.006*s++,N(T,e,I,b,.3,I/2,0,-.15),y&&N(T,t,I+.06,.09,.38,I/2,b,-.15),S&&N(T,t,I,S,.02,I/2,0,.01),[T,I]},o=mt(603,893),a=mt(622,942),l=mt(593,895),c=mt(628,958.5),p=mt(570,902),f=mt(612,945),d=mt(618,962);r(a,o,2.75),r(o,l,2.75),r(l,f,2.75);{let M=qc([o,a,mt(612,946),l]),v=j(i,he(M,.1),w.slab,0,2.6,0);v.rotation.x=-Math.PI/2}{let[M,v]=Pe(i,c,a);N(M,e,v,2.6,.3,v/2,0,-.15),me(M,v,2.6,n(v,2.6),v/2,1.3,.02),N(M,w.grey,v*.8,.06,1.4,v/2,2.62,.3).rotation.x=.16,r(f,d,2.6,0),ji(i,w.slab,w.slab,[[612,945],[622,942],[628,958.5],[618,962]].map(b=>mt(...b)),2.5)}{let[M,v]=r(l,p,3.2,.7);N(M,t,1.15,2.35,.06,v*.3,0,.03),N(M,t,.5,3.4,.42,v,0,-.15);let[b,S]=Pe(i,p,mt(556,909));N(b,e,S,3,.3,S/2,0,-.15),me(b,S,3,n(S,3),S/2,1.5,.02)}{let M=mt(638,902),v=mt(653,948),[b,S]=Pe(i,v,M);{let y=b;N(y,e,S,2.1,.3,S/2,0,-.15);let T=new kt;T.moveTo(0,0);for(let I=0;I<S-.3;I+=.78)T.lineTo(I+.02,.2),T.lineTo(I+.14,.62),T.lineTo(I+.27,.2),T.quadraticCurveTo(I+.5,.05,I+.78,.18);T.lineTo(S,0),T.closePath(),j(y,he(T,.1),e,0,2.1,-.3),Ot(y,new Gt(.22,.22,.75,10),w.grey,ue(Math.floor(S/1.55),I=>[.9+I*1.55,2.2,.28]))}}let u=1.8,h=5.6,_=4.7,[g,m]=mt(578,922.5),x=new zt;x.position.set(g,0,m),x.rotation.y=Math.PI+.36,i.add(x),N(x,e,h,_,h,0,0,0),N(x,e,h+.16,.12,h+.16,0,_-.05,0),N(x,e,h+.04,.4,h+.04,0,_,0);for(let M=0;M<4;M++){let v=new zt;v.rotation.y=M*Math.PI/2,x.add(v),M&&me(v,2.3,_-.1,n(2.3,_-.1),0,(_-.1)/2,h/2+.015);for(let S of[-1,1]){let y=h/2-1.15;me(v,y,_-.1,n(y,_-.1,S*9),S*(1.15+y/2),(_-.1)/2,h/2+.015);let T=N(v,e,.5,_+.2,.2,S*(h/2-.3),0,h/2+.05);T.castShadow=!0,me(v,.5,_-.1,n(.5,_-.1),S*(h/2-.3),(_-.1)/2,h/2+.16)}let b=new kt;b.moveTo(-.24,0),b.lineTo(.24,0),b.lineTo(.24,.25),b.quadraticCurveTo(.16,.55,0,.62),b.quadraticCurveTo(-.16,.55,-.24,.25),b.closePath();for(let S of[-1,1])j(v,he(b,.25),e,S*(h/2-.32),_+.35,h/2-.25)}j(x,new Gt(u,u,.5,36),t,0,_+.55,0),mi(x,t,u,0,_+.78,0,.82);{let M=new kt,v=1.05,b=h/2+.02;M.moveTo(-v,0),M.lineTo(-v,2.75),M.lineTo(v,2.75),M.lineTo(v,0),M.closePath(),j(x,new ze(M),t,0,0,b);let S=new kt;[[-.62,0],[-.62,1.95],[-.5,1.98],[-.48,2.1],[-.34,2.14],[-.3,2.3],[.3,2.3],[.34,2.14],[.48,2.1],[.5,1.98],[.62,1.95],[.62,0]].forEach((y,T)=>T?S.lineTo(...y):S.moveTo(...y)),S.closePath(),j(x,new ze(S),w.dark,0,0,b+.01),N(x,e,2.1,1.6,.06,0,2.75,h/2),me(x,1.75,1.35,new Ue({roughness:.9,map:ge(700,540,(y,T,I)=>{y.fillStyle="#eeeef0",y.fillRect(0,0,T,I),y.strokeStyle="#14916e",y.lineWidth=9,y.beginPath(),y.moveTo(12,I-12),y.lineTo(20,110),y.lineTo(T*.5,14),y.lineTo(T-14,60),y.lineTo(T-20,I-12),y.closePath(),y.stroke(),y.fillStyle="#14916e",y.textAlign="center",y.textBaseline="middle",y.direction="rtl",y.font='600 74px "Geeza Pro","Noto Naskh Arabic",serif',["\u0628\u0646\u064A \u0627\u0644\u0645\u0633\u062C\u062F","\u0623\u0645\u064A\u0631 \u0627\u0644\u0648\u0631\u0646 \u0641\u064A \u0634\u0647\u0631","\u0627\u0644\u0644\u0647 \u062C\u0645\u0627\u062F \u0627\u0644\u0622\u062E\u0631","\u0647\u062C\u0631\u0629 \u0633\u0646\u0629 \u0661\u0663\u0665\u0661"].forEach((P,D)=>y.fillText(P,T/2,138+D*108,T*.8))})}),0,3.5,h/2+.07)}}function Tg(i){let[e]=Pe(i,mt(566,1056,6.8),mt(535,1094,6.8)),n=12.6,s=18.5,r=Z("#ffffff",{map:ke("#c99f92","110,70,60",30,.1)}),o=Z("#9c655b"),a=Z("#d9bfa4"),l=(h,_,g,m)=>{for(let M of[-1,1]){let v=j(h,new Xe(m*.27,.07,6,24),w.plainWhite,_,g,.1);v.scale.set(1,2.9,.5),v.rotation.z=M*Math.PI/4}let x=new kt;for(let[M,v]of[[1,x],[.88,x.holes]]){let b=v===x?x:new Le;for(let S=0;S<4;S++){let y=S*Math.PI/2,T=y+Math.PI/2;S||b.moveTo(Math.cos(y)*m*M,Math.sin(y)*m*M),b.quadraticCurveTo(Math.cos(y+Math.PI/4)*m*.36*M,Math.sin(y+Math.PI/4)*m*.36*M,Math.cos(T)*m*M,Math.sin(T)*m*M)}v!==x&&v.push(b)}j(h,new ze(x),w.plainWhite,_,g,.09)};N(e,r,n,6.2,s,n/2,0,-s/2),N(e,o,n+.04,1.4,s+.04,n/2,6.2,-s/2),N(e,r,n+.12,.12,s+.12,n/2,6.16,-s/2),N(e,r,n/2,.1,.14,n*.3,6.72,0),N(e,r,n*.39,.1,.14,n*.8,6.98,0);let c=(h,_,g=_/2)=>{let m=new kt;[[0,0],[0,.85],[.25,.85],[.3,.62],[.52,.6],[.95,0],[g-.65,0],[g-.25,.6],[g+.25,.6],[g+.65,0],[_-.95,0],[_-.52,.6],[_-.3,.62],[_-.25,.85],[_,.85],[_,0],[_,-.2],[0,-.2]].forEach((M,v)=>v?m.lineTo(...M):m.moveTo(...M)),m.closePath(),j(h,he(m,.25),o,0,7.6,-.25)};c(e,n,7.83);let p=new zt;p.position.x=n,p.rotation.y=Math.PI/2,e.add(p);for(let h=0;h<3;h++){let _=new zt;_.position.x=h*s/3,p.add(_),c(_,s/3),N(_,w.slot,s/3-1.4,2.6,.06,s/6,3.2,0),Ot(_,new jt(.03,.9,.03),w.iron,ue(14,g=>[.9+g*.25,3.7,.1])),N(_,r,.5,6,.5,.25,0,.2)}N(e,o,3.5,3.3,.08,4.1,2.9,0);{let h=new kt;h.moveTo(-1.5,0),h.lineTo(1.5,0),h.lineTo(1.5,.6),h.quadraticCurveTo(1.3,1.9,0,2.6),h.quadraticCurveTo(-1.3,1.9,-1.5,.6),h.closePath(),j(e,new ze(h),w.slot,4.1,3.45,.06);for(let _ of[-.5,.15,.85])N(e,w.plainWhite,.5,1.5,.03,4.1+_,4.1,.06),N(e,w.glass,.4,1.4,.03,4.1+_,4.15,.08);Ot(e,new jt(.03,1.1,.03),w.iron,ue(22,_=>[2.65+_*.138,4,.14])),N(e,w.iron,3,.05,.05,4.1,4.55,.14)}N(e,w.slot,3.4,2.4,.06,4.1,.1,0),N(e,Z("#0f5d4b"),3.65,2.44,.1,9.95,3.86,0),l(e,9.95,5.08,1.08),me(e,4.6,.36,xn("MUHAMMADU BEERE ABDULSALAM",'800 92px "Instrument Sans",sans-serif',"#d9dade",1024,80),4.3,6.42,.06);let f=new zt;f.position.set(10.07,0,3.9),f.scale.set(.94,.91,1),e.add(f);let d=new kt;d.moveTo(-2.6,0),d.lineTo(-2.6,3.9),d.lineTo(2.6,3.9),d.lineTo(2.6,0),d.lineTo(2.1,0),d.lineTo(2.1,2.5),d.quadraticCurveTo(0,3.5,-2.1,2.5),d.lineTo(-2.1,0),d.closePath(),j(f,he(d,.5),a,0,0,-.25);let u=new kt;u.moveTo(-2.35,2.2),u.lineTo(-2.35,2.95),u.lineTo(-2.1,2.85),u.quadraticCurveTo(0,3.55,2.1,2.85),u.lineTo(2.35,2.95),u.lineTo(2.35,2.2),u.lineTo(2.1,2.4),u.quadraticCurveTo(0,3.25,-2.1,2.4),u.closePath(),j(f,he(u,.66),o,0,0,-.33),N(f,a,5.5,.1,.7,0,3.9,0);for(let h of[-2,2])j(f,new Gt(.05,.08,.14,8),w.plainWhite,h,4.07,0),j(f,new Ve(.13,12,8),w.plainWhite,h,4.25,0);me(f,3.9,.39,xn("KOFAR DAUDU B\u1EB8\u1EB8R\u1EB8",'800 104px "Instrument Sans",sans-serif',"#2a2422",1200,120),0,3.62,.27)}function S0(i,t){let e=new Se,n=[];for(let s=0;s<26;s++){let r=s*2.4,o=Math.cos(r),a=Math.sin(r),l=1.5-s/26*1.7,c=(f,d,u)=>[o*f-a*u,d,a*f+o*u],p=f=>[2.7*f,l*f*1.25-1.9*f*f];for(let f=0;f<5;f++){let[d,u]=p(f/5),[h,_]=p((f+1)/5);n.push(...c(d,u,-.03),...c(h,_,0),...c(d,u,.03))}for(let f=1;f<19;f++){let d=f/19,[u,h]=p(d),[_,g]=p(Math.min(d+.05,1)),m=.62*Math.sin(Math.PI*(d*.8+.14));for(let x of[-1,1])n.push(...c(u,h,0),...c(_,g,0),...c(u+.26,h-.16-d*.3,x*m))}}e.setAttribute("position",new Kt(n,3)),e.computeVertexNormals(),Ot(i,new Gt(.2,.3,1,9).translate(0,.5,0),w.trunk,t.map(([s,r,o])=>[s,0,r,1,o,1])),Ot(i,e,Z("#5b7f3c",{side:Ae}),t.map(([s,r,o],a)=>[s,o,r,1,1,1,a]))}function al(i,t,e="#5d8c34"){let n=[];for(let o=0;o<170;o++){let a=1-2*(o+.5)/170,l=Math.sqrt(1-a*a),c=o*2.39996,p=[Math.cos(c)*l,a,Math.sin(c)*l],f=.9+at()*.28,d=()=>(at()-.5)*.34,u=p.map(h=>h*f);n.push(u[0]+d(),u[1]+d(),u[2]+d(),u[0]+d(),u[1]+d(),u[2]+d(),u[0]+d(),u[1]+d(),u[2]+d())}let r=new Se;r.setAttribute("position",new Kt(n,3)),r.computeVertexNormals(),Ot(i,new Ve(.92,9,6),w.hedge,t),Ot(i,r,Z(e,{side:Ae}),t)}function wg(i,t){let e=r=>{let o=[];for(let l=0;l<(r?22:26);l++){let c=l*2.4,p=Math.cos(c),f=Math.sin(c),d=r?-1.32-l%3*.11:1.35-l/24*1.65,u=r?.55+l%4*.16:.95+l%4*.08,h=r?1.55:1.25,_=Math.cos(d),g=Math.sin(d),m=r?.35:.75,x=(v,b,S=0)=>[p*(_*v)-f*b,g*v-S,f*(_*v)+p*b],M=18;o.push(...x(0,-.02),...x(u,0),...x(0,.02));for(let v=0;v<M;v++){let b=(v/(M-1)-.5)*(r?.95:3.7),S=.085,y=I=>{let P=u+Math.cos(I)*.62*h,D=Math.sin(I)*.62*h;return[...x(P,D,v%2*.04*m)]},T=I=>{let P=u+Math.cos(I)*h,D=Math.sin(I)*h;return x(P,D,.14+Math.abs(I)*.05)};o.push(...x(u,0),...y(b-S),...y(b+S),...y(b-S),...T(b),...y(b+S))}}let a=new Se;return a.setAttribute("position",new Kt(o,3)),a.computeVertexNormals(),a},n=e(!1),s=e(!0);for(let[r,o,a,l]of t){let c=new zt;c.position.set(r,0,o),c.rotation.z=-l,i.add(c),j(c,new Gt(.14,.2,a,10),Z("#ab9278"),0,a/2,0),j(c,new Gt(.34,.16,.9,10),w.trunk,0,a-.2,0),j(c,n,Z("#5c8a45",{side:Ae}),0,a,0),j(c,s,Z("#a9825a",{side:Ae}),0,a-.1,0)}}function Eg(i,t){let e=Z("#ffffff",{map:ke("#8c9c44","190,140,95",0,.12)}),n=[];for(let o of t){let a=o.map(f=>mt(...f));tn(i,e,a,.045);let l=a.map(f=>f[0]),c=a.map(f=>f[1]),p=1500;for(let f=0;f<p;f++){let d=Math.min(...l)+at()*(Math.max(...l)-Math.min(...l)),u=Math.min(...c)+at()*(Math.max(...c)-Math.min(...c));Ag([d,u],a)&&n.push([d,.1,u,.7+at(),.3+at()*.8,.7+at(),f])}}let s=new Se,r=[];for(let o=0;o<9;o++){let a=o*2.4,l=Math.cos(a),c=Math.sin(a);r.push(l*.05-c*.03,-.12,c*.05+l*.03,l*.05+c*.03,-.12,c*.05-l*.03,l*.28,.16+o%3*.06,c*.28)}s.setAttribute("position",new Kt(r,3)),s.computeVertexNormals(),Ot(i,s,Z("#86a53a",{side:Ae}),n)}function Hc(i,t,e=0){let n=[],s=[];for(let[c,p,f,d]of t){s.push([c,d/2,p,f*.1+.05,d,f*.1+.05]);for(let u=0;u<16;u++){let h=u*2.4,_=f*Math.sqrt(u/16)*.82,g=f*(.3+at()*.2);n.push([c+Math.cos(h)*_,d+f*(.1+at()*.45),p+Math.sin(h)*_,g,g*.8,g,h])}}Ot(i,new Gt(1,1.3,1,7),w.trunk,s);let r=Ot(i,(()=>{let c=new Ve(1,11,8),p=c.attributes.position;for(let f=0;f<p.count;f++){let d=.86+.28*Math.abs(Math.sin(p.getX(f)*9+p.getY(f)*7)*Math.cos(p.getZ(f)*8));p.setXYZ(f,p.getX(f)*d,p.getY(f)*d,p.getZ(f)*d)}return c.computeVertexNormals(),c})(),Z("#ffffff"),n),o=new te;if(n.forEach((c,p)=>r.setColorAt(p,o.set(["#47702f","#557f38","#3d6329","#658a40"][p%4]))),e){let c=[];n.forEach(([p,f,d,u],h)=>{if(t[Math.floor(h/16)][2]<e)for(let _=0;_<30;_++){let g=en(h*30+_)*1.5-.5,m=en(h*30+_+.5)*6.28,x=Math.sqrt(1-Math.min(g*g,1));c.push([p+Math.cos(m)*x*u*1.04,f+g*u*.84,d+Math.sin(m)*x*u*1.04,.03+en(h+_*3.7)*.03])}}),Ot(i,new Ve(1,6,4),Z("#f6efdc"),c).castShadow=!1}let a=n.map((c,p)=>[c,p]).filter(([c])=>Math.hypot(c[0]-95,c[2]-80)<195);if(!a.length)return;let l=Ot(i,b0(),w.leaves,a.map(([c])=>c));l.userData.web=!0,l.castShadow=!1,a.forEach(([,c],p)=>l.setColorAt(p,o.set(["#6f9a48","#7fae57","#5f8a40","#93b860"][c%4])))}var Wr;function b0(){if(Wr)return Wr;let i=[],t=[],e=[],n=54,s=new V,r=new V,o=new V;for(let a=0;a<n;a++){let l=1-2*(a+.5)/n,c=Math.sqrt(1-l*l),p=a*2.39996;s.set(Math.cos(p)*c,l,Math.sin(p)*c),r.set(at()-.5,at()-.5,at()-.5).cross(s).normalize(),o.crossVectors(s,r).addScaledVector(s,.5-at()).normalize();let f=.34+at()*.16,d=.93+at()*.14,u=(h,_)=>[s.x*d+(r.x*h+o.x*_)*f,s.y*d+(r.y*h+o.y*_)*f,s.z*d+(r.z*h+o.z*_)*f];for(let[h,_]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])i.push(...u(h,_)),t.push(s.x,s.y,s.z),e.push((h+1)/2,(_+1)/2)}Wr=new Se;for(let[a,l,c]of[["position",i,3],["normal",t,3],["uv",e,2]])Wr.setAttribute(a,new Kt(l,c));return Wr}var Ag=([i,t],e)=>{let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[o,a]=e[s],[l,c]=e[r];a>t!=c>t&&i<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n};var on=i=>i.map(t=>mt(...t));function nl(i,t,e,n,s){let r=[],o=[];return e.forEach(([a,l],c)=>{let[p,f]=e[Math.max(c-1,0)],[d,u]=e[Math.min(c+1,e.length-1)],h=Math.hypot(d-p,u-f),_=-(u-f)/h*n/2,g=(d-p)/h*n/2;r.push([a+_,l+g]),o.unshift([a-_,l-g])}),tn(i,t,[...r,...o],s)}var Bc=[[2,640],[0,612],[335,346],[345,378],[372,378],[395,352],[612,438],[600,560],[556,716],[470,742],[330,776],[150,812],[50,815],[48,770]],Rg=[[205,852],[330,826],[430,806],[520,775],[585,850],[592,900],[545,985],[485,1062],[380,985],[240,940],[160,925]],Cg=[[600,470],[700,480],[845,690],[850,900],[760,920],[600,925],[560,780]],Pg=[[100,846],[250,832],[400,806],[500,768],[565,705],[602,610],[632,510]],Wc=[[[-260,20],[0,135],[250,300],[370,306],[560,362],[860,438],[1280,690],[1600,900]],[[-250,735],[0,527],[200,379],[290,316],[370,304]],[[905,450],[960,330],[1060,130],[1150,-60],[1190,-260]],[[-160,800],[0,850],[105,960],[150,1080],[155,1500]],[[150,985],[250,965],[350,1005],[480,1082],[560,1020],[640,975],[660,1080],[680,1450]]],Zc=.79,qr=on([[654.5,534],[625.5,669],[609,776],[617,815],[646.4,885.3],[655,900],[840,930],[848,700],[700,692],[684,620],[684,534]]);function Ni(i,t){let e=1/0,n=!1;qr.forEach(([r,o],a)=>{let[l,c]=qr[(a+1)%qr.length],p=l-r,f=c-o,d=Math.min(1,Math.max(0,((i-r)*p+(t-o)*f)/(p*p+f*f)));e=Math.min(e,Math.hypot(i-r-p*d,t-o-f*d)),o>t!=c>t&&i<r+(t-o)/f*p&&(n=!n)});let s=n?1:Math.min(1,Math.max(0,1-(e-2)/6.5));return Zc*s*s*(3-2*s)}function Ig(i){let t=qr.map(d=>d[0]),e=qr.map(d=>d[1]),n=Math.min(...t)-10,s=Math.min(...e)-10,r=Math.ceil((Math.max(...t)+10-n)/1.2),o=Math.ceil((Math.max(...e)+10-s)/1.2),a=[],l=[],c=[];for(let d=0;d<=o;d++)for(let u=0;u<=r;u++){let h=n+u*1.2,_=s+d*1.2;a.push(h,Ni(h,_)+.015,_),l.push(h,-_)}let p=d=>a[d*3+1];for(let d=0;d<o;d++)for(let u=0;u<r;u++){let h=d*(r+1)+u,_=h+1,g=h+r+1,m=g+1;Math.max(p(h),p(_),p(g),p(m))>.03&&c.push(h,g,_,_,g,m)}let f=new Se;f.setAttribute("position",new Kt(a,3)),f.setAttribute("uv",new Kt(l,2)),f.setIndex(c),f.computeVertexNormals(),j(i,f,w.forecourt).castShadow=!1}function Lg(i){let t=[[[700,288],[768,488],[515,568],[486,470]],[[753,202],[895,152],[930,250],[783,305]],[[793,345],[950,290],[990,415],[835,465]],[[938,75],[1030,45],[1082,193],[965,237]],[[1147,12],[1270,55],[1293,110],[1175,148]],[[868,530],[1008,490],[1040,610],[903,660]],[[912,690],[1062,640],[1086,718],[945,752]],[[1108,635],[1218,590],[1247,668],[1140,708]],[[1308,512],[1397,497],[1387,630],[1345,632]],[[568,652],[790,562],[863,755],[640,830]]].map(s=>s.map(([r,o])=>[(r-1207)*.1543,(o-358)*.1543])),e=[],n=[[],[]];for(let s of t){tn(i,w.pink,s,.11);let r=s.reduce((c,p)=>c+p[0],0)/4,o=s.reduce((c,p)=>c+p[1],0)/4,a=(c,p,f)=>s.forEach((d,u)=>{let h=s[(u+1)%4],_=M=>[r+(M[0]-r)*c,o+(M[1]-o)*c],[g,m]=[_(d),_(h)],x=Math.hypot(m[0]-g[0],m[1]-g[1]);f(g,m,x,Math.atan2(g[1]-m[1],m[0]-g[0]),p)});for(let c of[.86,.8,.58,.5])a(c,.16,(p,f,d,u,h)=>e.push([(p[0]+f[0])/2,.118,(p[1]+f[1])/2,d+h,1,h,u]));let l=Math.min(...s.map(c=>Math.hypot(c[0]-r,c[1]-o)))*.2;for(let c of[0,Math.PI/4])for(let p=0;p<4;p++){let f=.337+c+p*Math.PI/2;e.push([r+Math.sin(f)*l,.119,o+Math.cos(f)*l,l*2,1,.14,f])}a(1,0,(c,p,f,d)=>{let u=Math.round(f/.55);for(let h=0;h<u;h++){let _=(h+.5)/u;n[h%2].push([c[0]+(p[0]-c[0])*_,.17,c[1]+(p[1]-c[1])*_,f/u,1,1,d])}})}Ot(i,new jt(1,.012,1),Z("#ead5c6"),e).castShadow=!1,Ot(i,new jt(1,.2,.2),Z("#e6d3a8"),n[0]),Ot(i,new jt(1,.2,.2),Z("#70402f"),n[1])}function Dg(i,t,e){let n=new Ue({roughness:.85,map:ge(512,512,(v,b,S)=>{v.fillStyle="#9c7a4c",v.fillRect(0,0,b,S);for(let y=0;y<8;y++)for(let T=-1;T<5;T++)v.fillStyle=["#cba873","#c5a16b","#d0ae7a","#c8a56f"][(T*3+y*5+20)%4],v.fillRect(T*128+y%2*64+1.5,y*64+1.5,125,61)})}),s=new Ue({transparent:!0,alphaTest:.4,side:Ae,roughness:.5,map:ge(256,256,(v,b)=>{v.strokeStyle="#6d6a66",v.lineWidth=12,v.strokeRect(6,6,b-12,b-12),v.lineWidth=9;let S=(...y)=>{v.beginPath(),v.moveTo(y[0],y[1]);for(let T=2;T<y.length;T+=2)v.lineTo(y[T],y[T+1]);v.stroke()};S(128,0,128,256),S(0,128,256,128),S(0,0,256,256),S(256,0,0,256),S(128,40,216,128,128,216,40,128,128,40),v.strokeRect(66,66,124,124),v.lineWidth=12,v.beginPath(),v.arc(128,128,14,0,7),v.stroke()})}),r=[],o=[],a=[],l=[],c=[],p=[],f=[],d=[],u=[],h=[],_=[],g=[];for(let v of t)v.forEach((b,S)=>{if(!S)return;let y=v[S-1],T=Math.hypot(b[0]-y[0],b[1]-y[1]),I=Math.atan2(y[1]-b[1],b[0]-y[0]),P=Math.cos(I),D=Math.sin(I),U=Math.max(1,Math.round(T/8.2)),B=T/U,E=(R,A,F,z,H,k,q)=>{let ct=y[0]+P*A+D*F,gt=y[1]-D*A+P*F;e(ct,gt)&&R.push([ct,z+k/2,gt,H,k,q,I])};for(let R=0;R<U;R++){let A=R*B,F=B-.7-3.1,z=1.7;E(p,A+.35,z,0,.7,2.75,.6),E(f,A+.35,z-.31,.75,.16,1.8,.03),E(d,A+.35,z,2.75,.86,.13,.76),E(u,A+.35,z,2.88,1,1,1);for(let[H,k]of[[1.475,1.55],[B-.775,1.55]])E(l,A+H,z,0,k,.62,.3),E(a,A+H,z,.62,k,.5,.31),E(c,A+H,z,1.12,k,1.42,1);E(r,A+2.25+F/2,z,0,F,2.62,.36),E(o,A+2.25+F/2,z,2.62,F+.14,.12,.5);for(let H of[.62,.95])E(a,A+2.25+F/2,z,H,F+.01,.17,.38);for(let H=0;H<3;H++){let k=A+(H+.5)*B/3,q=B/3;E(h,k,.75,0,q,1.05,.85),E(_,k,0,0,q,.48,.3);for(let gt of[.6,1.2])E(g,k,0,gt,q,.04,.04);let ct=Math.round(q/.16);for(let gt=0;gt<ct;gt++)E(g,k+((gt+.5)/ct-.5)*q,0,.47,.022,.8,.022)}}});let m=new jt(1,1,1),x=(v,b)=>Ot(i,m,v,b);x(n,[...r,...l,...p]),x(Z("#8a4434"),a),x(w.brick,[...o,...d]),x(Z("#7d3f30"),f),x(Z("#7d4034"),_),x(w.iron,g),x(w.hedge,h),Ot(i,new hi(1,1),s,c).castShadow=!1;let M=(v,b,S)=>Ot(i,v.translate(0,b-.5,0),S,u);M(new Gt(.17,.1,.42,6),.42,Z("#4a433b",{roughness:.4})),M(new An(.21,.3,6),.78,w.dark),M(new Gt(.03,.09,.22,8),.11,w.dark),M(new Ve(.035,8,6),.96,w.dark)}function zc(i,t,e){let s=t.map(h=>mt(...h,4.9)),r=Math.hypot(s[1][0]-s[0][0],s[1][1]-s[0][1]),o=3/r,a=(h,_)=>[_[0]+(h[0]-_[0])*o,_[1]+(h[1]-_[1])*o],l=a(s[0],s[1]),c=a(s[3],s[2]);ji(i,Jr(),w.slab,[s[0],l,c,s[3]],4.9-.06),ji(i,w.cream,w.slab,s,.12,4.9-.12),tn(i,w.pink,s,.14);let p=(h,_,g,m)=>{let[x,M]=Pe(i,h,_),v=new kt;v.moveTo(0,0),v.lineTo(M,0),v.lineTo(M,4.9),v.lineTo(0,4.9),v.closePath(),v.holes=g(M).map(([b,S])=>rl(b,S,m)),j(x,he(v,.36),Jr(),0,0,-.36);for(let[b,S]of g(M))Vc(x,b,.02,S,m,S>.9?.34:.27,7,0,!1,w.trim);return[x,M]},[f,d]=p(s[2],s[1],h=>{let _=h/5*.345;return ue(5,g=>[(g+.5)*h/5,_])},2.15);e&&(me(f,4.2,.62,xn("\u0645\u0643\u0627\u0646 \u0627\u0644\u0648\u0636\u0648\u0621 \u0644\u0644\u0631\u062C\u0627\u0644",'700 112px "Geeza Pro","Noto Naskh Arabic",serif',"#2a211c",1024,160),d/2,4.28,.05),me(f,3.4,.5,xn("MEN ABLUTION",'700 110px "Instrument Sans",sans-serif',"#2a211c",1024,150),d/2,3.72,.05)),p(s[1],l,h=>[[h/2,1]],2.35),p(c,s[2],h=>[[h/2,1]],2.35);let u=Z("#8d6f55");for(let[h,_]of[[l,s[0]],[s[3],c]]){let[g,m]=Pe(i,h,_),x=Math.floor((m-1)/1.75);for(let M=0;M<x;M++){let v=m/2+(M-(x-1)/2)*1.75;N(g,u,.74,2.2,.05,v,1.95,0),N(g,w.glass,.5,2.05,.04,v,2.02,.02),N(g,u,.84,.12,.14,v,4.12,.02)}}s.forEach((h,_)=>{let g=s[(_+1)%4],m=Math.hypot(g[0]-h[0],g[1]-h[1]),x=Math.atan2(h[1]-g[1],g[0]-h[0]);for(let[M,v,b]of[[0,.14,.36],[.14,.16,.56],[.3,.12,.74]])N(i,w.brick,m+b,v,b,(h[0]+g[0])/2,4.9+M,(h[1]+g[1])/2,x)})}function Ng(i){let t=tn(i,w.ground,ue(48,x=>[Math.cos(x/24*Math.PI)*780,Math.sin(x/24*Math.PI)*780]).reverse(),-.06);t.castShadow=!1,tn(i,w.forecourt,on(Cg),0),Wc.forEach((x,M)=>nl(i,w.road,on(x),M<2?15:M<4?11:6,.02+M*.002));for(let x of Wc.slice(0,2))nl(i,w.path,on(x),.9,.06);nl(i,w.road,on(Pg),11,.03),tn(i,w.earth,on(Rg),.035),tn(i,w.forecourt,on([[556,700],[628,690],[606,780],[640,900],[585,860],[520,772]]),.028),tn(i,w.court,on(Bc),.08),Lg(i);let e=on([[484,733],[570,616],[367,389],[166,478],[158,466],[24,599],[14,585],[8,808],[367,378],[364,352]]),n=(x,M)=>e.every(([v,b])=>Math.hypot(v-x,b-M)>8.2),s=on([[-9,598],[324,332]]),r=on([[398,342],[616,429]]);tn(i,w.court,on([[0,612],[335,346],[328,337],[-5,603]]),.08),tn(i,w.court,on([[395,352],[612,438],[615,433],[397,346]]),.08);for(let x of[s,r])nl(i,w.concrete,x.map(([M,v])=>[M-(x===s?1.4:-.6),v-1.9]),3,.05);Dg(i,[s,r,on([...Bc.slice(6),Bc[0]])],n);let o=new Dn(on([[612,470],[590,600],[558,730],[480,758],[330,792],[160,828]]).map(x=>new V(x[0],0,x[1]))).getSpacedPoints(190),a=Ot(i,new jt(.98,.2,.22),Z("#ffffff"),o.slice(1).map((x,M)=>[(x.x+o[M].x)/2,.12,(x.z+o[M].z)/2,1,1,1,Math.atan2(o[M].z-x.z,x.x-o[M].x)])),l=new te;for(let x=0;x<190;x++)a.setColorAt(x,l.set(x%2?"#22211f":"#f0efec"));zc(i,[[205,444],[262,396],[284,420],[228,468]],!0),zc(i,[[60,564],[122,514],[140,540],[82,588]]),zc(i,[[52,788],[130,788],[130,822],[52,822]]);for(let[x,M]of[[[[568,548],[594,468],[606,472],[584,552]],4],[[[-60,640],[2,650],[50,780],[20,800],[-60,810]],7.5]]){let v=x.map(b=>mt(...b,M));ji(i,Jr(),M>7?w.tealRoof:w.slab,v,M),v.forEach((b,S)=>{let y=v[(S+1)%v.length],T=Math.hypot(y[0]-b[0],y[1]-b[1]),I=Math.atan2(b[1]-y[1],y[0]-b[0]);N(i,w.brick,T+.5,.35,.5,(b[0]+y[0])/2,M,(b[1]+y[1])/2,I)})}{let[x,M]=Pe(i,[-27,-54.5],[-33.3,-51.9]);N(x,w.slot,M,4.2,.35,M/2,3.6,0),N(x,Z("#1b1c20",{roughness:.45}),M-.12,4.08,.02,M/2,3.66,.19);for(let v of[.8,M/2,M-.8])N(x,w.greyRoof,.25,3.6,.25,v,0,0)}let[c,p]=mt(228,645,1.5);{let x=new zt;x.position.set(c,0,p),x.rotation.y=.337,i.add(x);let M=Z("#ffffff",{map:ge(512,32,(b,S,y)=>{b.fillStyle="#6e6a70",b.fillRect(0,0,S,y),b.fillStyle="#4a474d";for(let T=0;T<64;T++)b.fillRect(T*8,0,1.6,y)})}),v=(b,S,y,T,I,P=40)=>j(x,new Gt(y,S,T,P).rotateY(Math.PI/P),b,0,I+T/2,0);v(w.pink,5,5,.12,.02),v(w.granite,3.9,3.9,.72,.1),v(w.granite,3.35,3.35,1.25,.1),v(w.slot,3.05,3.05,.03,1.33),v(w.greyRoof,2.35,2.35,.42,1.2,8),v(M,2.4,1,.62,1.62,8),v(w.greyRoof,.85,.85,.34,2.24,24);for(let b=0;b<4;b++){let S=new zt;S.rotation.y=Math.PI/4+b*Math.PI/2,x.add(S),N(S,w.granite,.5,1.5,1.35,0,.1,3.55)}}let f=mt(172,738,3.5),d=new zt;d.position.set(f[0],0,f[1]),d.rotation.y=.34,i.add(d);let u=new An(Math.SQRT1_2,1,4,1,!0).rotateY(Math.PI/4),h=5.4,_=5.6;for(let[x,M]of[[0,"#8c7068"],[1,"#e9e3d8"]])Ot(d,u,Z(M,{side:Ae}),ue(24,v=>[(v%6-2.5)*h,3.85,(Math.floor(v/6)-1.5)*_,h,.9,_]).filter((v,b)=>(b%6+Math.floor(b/6))%2===x));Ot(d,new Gt(.06,.06,3.4),w.slot,ue(35,x=>[(x%7-3)*h,1.7,(Math.floor(x/7)-2)*_])),[[484,741,.337-.1,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0630\u0648 \u0627\u0644\u0642\u0631\u0646\u064A\u0646 \u0627\u0644\u063A\u0645\u0628\u0631\u064A","SHEIKH SULU GAMBARI GATE",2],[570,624,Math.PI/2+.2,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0639\u0627\u0644\u0645","SHEIKH ALIMI GATE",1],[367,397,.05,"\u0628\u0627\u0628 \u0627\u0644\u062F\u0643\u062A\u0648\u0631 \u0623\u0628\u0648\u0628\u0643\u0631 \u0633\u0631\u0643\u064A","DR. ABUBAKAR SARAKI GATE",6],[168,487,.7,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0622\u062F\u0645 \u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0627\u0644\u0625\u0644\u0648\u0631\u064A","SHEIKH ADAM ABDULLAHI AL-ILORY GATE",5],[24,608,.7,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0645\u062D\u0645\u062F \u0643\u0645\u0627\u0644 \u0627\u0644\u062F\u064A\u0646","SHEIKH MOHAMMAD KAMALDEEN GATE",4],[8,815,Math.PI/2,"","",3]].forEach(([x,M,...v])=>Mg(i,mt(x,M,7),...v)),y0(i,mt(126,862,8.6),Math.PI/2,"KOFAR SHEIKH ALIMI"),y0(i,mt(656,508,8),-.28,"KOFAR SHEIKH ABDULSALAMI"),Sg(i),bg(i),S0(i,[[180,498,6],[240,542,6],[270,522,5.5],[288,462,6],[330,500,5],[350,494,5],[322,562,6.5],[350,662,6],[342,692,5.5],[332,720,5.5],[402,694,5],[420,688,5.5],[382,745,6],[490,418,6],[522,488,5],[520,466,5],[70,754,7],[160,664,5.5],[535,672,5],[505,678,4.5],[305,618,4.5]].map(([x,M,v])=>[...mt(x,M,4),v])),Hc(i,[[300,392,4,4],[318,400,4.6,4],[240,496,3.2,2.6],[210,486,2,2],[268,576,2.8,2.6],[332,458,1.8,2],[440,420,2.2,2.2],[466,406,2.2,2.2],[405,388,2.2,2.2],[425,722,3.8,3.2],[280,718,2.2,2.2],[304,680,1.9,2],[258,664,1.9,2],[137,608,1.8,2],[38,650,2.6,2.4],[42,672,2.4,2.4],[300,764,2,2],[215,608,2,1.6],[240,692,1.8,1.8],[525,672,1.5,1.8]].map(([x,M,v,b])=>[...mt(x,M,3),v,b]),3);for(let[x,M,v,b]of[[208,590,14,1.35],[152,663,12,-.3],[105,690,11,-.3],[248,712,12,1.2],[268,766,5,1.4],[265,632,5,-.3],[308,618,7,-.3],[385,432,13,1.35]]){let[S,y]=mt(x,M,1),T=new zt,I=Math.round(v/1.1);T.position.set(S,0,y),T.rotation.y=-b-.05,i.add(T);let P=N(T,w.hedge,v,1.1,1.7,0,.08,0),D=P.geometry.attributes.uv;for(let E=0;E<D.count;E++)D.setX(E,D.getX(E)*(E<8?.6:v/2.4));let U=Ot(T,b0(),w.leaves,ue(Math.round(v/.55)*3,E=>[(Math.floor(E/3)+.5)*.55-v/2,1.1,(E%3-1)*.6,.42,.2,.42,E])),B=new te;for(let E=0;E<U.count;E++)U.setColorAt(E,B.set(["#5f9238","#74a746","#4f7f30","#86b552"][E*7%4]));U.userData.web=!0,U.castShadow=!1;for(let E of[0,1])Ot(T,new jt(1,.2,.2),Z(E?"#d9bf83":"#633a2c"),ue(I*2,R=>[(R%I+.5)*v/I-v/2,.16,R<I?1.1:-1.1,v/I]).filter((R,A)=>(A+(A>=I?1:0))%2===E))}let m=[[596,655],[595,769.5],[541,770],[470,780],[420,796],[360,808],[300,818],[240,826],[560,860],[598,880],[345,636],[280,640],[240,640],[360,480],[455,700],[500,690]].map(x=>mt(...x));Ot(i,new Gt(.06,.09,6.4,8),w.greyRoof,m.map(([x,M])=>[x,3.2+Ni(x,M),M])),Ot(i,new jt(1.5,.06,.95).rotateX(.3),w.slot,m.map(([x,M],v)=>[x,6.5+Ni(x,M),M,1,1,1,v])),Ot(i,new jt(.2,.09,.8).translate(0,0,.6),w.plainWhite,m.map(([x,M],v)=>[x,5.7+Ni(x,M),M,1,1,1,v])),Eg(i,[[[500,962],[512,950],[525,962],[538,985],[522,1005],[512,1025],[488,1058],[470,1052],[440,1030],[466,1032],[488,1030],[508,1e3],[498,980]],[[465,975],[488,968],[496,990],[486,1014],[462,1012],[452,994]],[[200,925],[240,925],[282,945],[330,960],[342,985],[325,978],[280,952],[240,950],[205,955]]]),Hc(i,[[...mt(572,948,5),6,5],[...mt(592,958,5),6.4,5.6],[...mt(584,975,5),4.8,4.6]]),Ug(i),Tg(i),Og(i),Fg(i),zg(i),pg(i),mg(i),gg(i),_g(i)}function Ug(i){let t=on([[160,958],[215,955],[280,957],[330,984],[400,1020],[488,1064],[520,1030],[552,990]]),e=[],n=[];t.slice(1).forEach((u,h)=>{let _=t[h],g=Math.hypot(u[0]-_[0],u[1]-_[1]),m=Math.atan2(_[1]-u[1],u[0]-_[0]),x=Math.round(g/3.4);for(let M=0;M<x;M++){let v=I=>[_[0]+(u[0]-_[0])*I,_[1]+(u[1]-_[1])*I],[b,S]=v((M+.5)/x),[y,T]=v(M/x);e.push([b,1.1,S,g/x,2.2,.2,m]),n.push([y,1.15,T,.45,2.3,.34,m])}}),Ot(i,new jt(1,1,1),Z("#ffffff",{map:ke("#d2bba4","90,60,50",40,.12)}),e),Ot(i,new jt(1,1,1),Z("#74303a"),n),Ot(i,new jt(1,1,1),Z("#8f4a4a"),e.map(([u,,h,_,,,g])=>[u,2.24,h,_,.1,.3,g])),Ot(i,new Xe(.24,.012,4,12),Z("#4a3a34"),e.flatMap(([u,,h,_,,,g])=>ue(6,m=>{let x=((m+.5)/6-.5)*_;return[u+Math.cos(g)*x,2.5,h-Math.sin(g)*x,1,1,1,g+(m%2?1:2.1)]})));let[s,r]=mt(168,945),o=new zt,a=Z("#8b8d90",{roughness:.6}),l=[],c=[];o.position.set(s,0,r),o.rotation.y=.5,i.add(o);for(let u=0;u<4;u++)for(let h=0;h<3;h++)l.push([(u-1.5)*2.1,4.6,(h-1)*2.2,.16,9.2,.16]);for(let u of[2.6,5.2,7.6]){for(let h=0;h<3;h++)c.push([0,u,(h-1)*2.2,6.4,.12,.1]);for(let h=0;h<4;h++)c.push([(h-1.5)*2.1,u,0,.1,.12,4.5])}Ot(o,new jt(1,1,1),a,[...l,...c]),N(o,a,7.6,.25,5.4,0,9.2,0);for(let u of[-1,1]){let h=j(o,new Gt(1.45,1.45,5,28),Z("#a08d80"),u*1.65,10.95,0);h.rotation.x=Math.PI/2}let p=new zt,[f,d]=mt(150,916,5);p.position.set(f,0,d),p.rotation.y=-.25,i.add(p),N(p,Z("#d9b24a"),12,5.4,10,0,0,0);for(let u of[-1,1]){let h=N(p,w.redRoof,12.8,.12,5.6,0,5.75,u*2.6);h.rotation.x=u*.22}for(let u of[1.2,3.6])for(let h of[-3,0,3])N(p,w.glass,1,1.1,.1,h,u,5),N(p,w.glass,.1,1.1,1,6,u,h)}function Fg(i){let t=on([[380,296],[470,320],[560,344],[700,378],[860,420]]),e=new Dn(t.map(([f,d])=>new V(f,0,d))),n=e.getSpacedPoints(120),s=n.length*2,r=new te,o=ue(s,f=>{let d=n[f>>1],u=f%2?0:2.3;return[d.x+(at()-.5)*1.4,2.15+at()*.4,d.z-5.2-u+at()*.8,1+at()*.35,.55,1+at()*.35,at()*3]}),a=Ot(i,new An(1.05,1,8),Z("#ffffff",{roughness:.8}),o);for(let f=0;f<s;f++)a.setColorAt(f,r.set(["#d9c9b4","#b98a6a","#8f97a8","#c7a6a0","#e6e1d6","#4f78a3","#3f8f78","#a8533f","#c9a24e"][Math.floor(at()*9)]));Ot(i,new Gt(.025,.025,2.2,5),w.greyRoof,o.map(([f,,d])=>[f,1.1,d])),Ot(i,new jt(1,1,1),w.beigeRoof,o.filter((f,d)=>d%3).map(([f,,d,,,,u])=>[f,.4,d,1.5,.8,.8,u]));let l=w.haze=new Ts({color:"#a3afb4",fog:!1,toneMapped:!1}),c=new kt;c.moveTo(-95,-4);for(let[f,d]of[[-70,2.5],[-48,5],[-30,8],[-14,14],[0,17],[12,15.5],[22,12],[42,7],[66,4],[110,1.5],[150,-4]])c.lineTo(f,d);c.closePath();let p=new sn(new ze(c),l);p.position.set(-10,0,-760),i.add(p)}function Og(i){let t=E=>{let R=new kt;return E.forEach((A,F)=>F?R.lineTo(...A):R.moveTo(...A)),R.closePath(),R},e=(E,R,A)=>new ci(E,{depth:R-A*2,bevelThickness:A,bevelSize:A,bevelSegments:2}).translate(0,0,-R/2+A),n=E=>Dc(E.map(R=>{let A=R.index?R.toNonIndexed():R;for(let F of Object.keys(A.attributes))["position","normal","uv"].includes(F)||A.deleteAttribute(F);return A.clearGroups(),A})),s=(E,R,A,F,z,H)=>new jt(E,R,A).translate(F,z,H),r=new kt;r.moveTo(-2.08,.36);for(let E of[-1.32,1.3])r.lineTo(E-.4,.3),r.absarc(E,.32,.4,Math.PI,0,!0);r.lineTo(2.1,.34),r.quadraticCurveTo(2.2,.5,2.12,.68),r.quadraticCurveTo(1.7,.84,1.05,.9),r.lineTo(-1.5,.96),r.quadraticCurveTo(-2.05,.97,-2.14,.84),r.quadraticCurveTo(-2.2,.55,-2.08,.36);let o=[[-1.62,.93],[1.12,.89]],a=[[-.95,1.42],[.3,1.43]],l=.78,c=.58,p=(E,R=0)=>{let A=[],F=[];for(let H of E){let[k,q,ct,gt]=H.map(st=>new V(...st)),Y=new V().crossVectors(q.clone().sub(k),ct.clone().sub(k)).normalize().multiplyScalar(R);for(let st of[k,q,ct,k,ct,gt])A.push(st.x+Y.x,st.y+Y.y,st.z+Y.z),F.push(0,0)}let z=new Se;return z.setAttribute("position",new Kt(A,3)),z.setAttribute("uv",new Kt(F,2)),z.computeVertexNormals(),z},f=(E,R,A)=>{let F=[o[0][0]+(o[1][0]-o[0][0])*E,o[0][1]+(o[1][1]-o[0][1])*E],z=[a[0][0]+(a[1][0]-a[0][0])*E,a[0][1]+(a[1][1]-a[0][1])*E];return[F[0]+(z[0]-F[0])*R,F[1]+(z[1]-F[1])*R,A*(l+(c-l)*R)]},d=(E,R,A,F,z)=>z>0?[f(E,A,1),f(R,A,1),f(R,F,1),f(E,F,1)]:[f(R,A,-1),f(E,A,-1),f(E,F,-1),f(R,F,-1)],u=(E,R,A)=>{let F=ct=>{let[gt,Y,st]=f(E,ct,1);return[[gt,Y,st*.9],[gt,Y,-st*.9]]},[z,H]=F(R),[k,q]=F(A);return E?[z,H,q,k]:[H,z,k,q]},h=n([new ci(r,{depth:1.5,bevelThickness:.12,bevelSize:.05,bevelSegments:3,curveSegments:8}).translate(0,0,-.75),p([d(0,1,0,1,1),d(0,1,0,1,-1),[f(1,0,1),f(1,0,-1),f(1,1,-1),f(1,1,1)],[f(0,0,-1),f(0,0,1),f(0,1,1),f(0,1,-1)]]),s(1.3,.05,1.18,-.325,1.43,0),...[-1,1].map(E=>s(.16,.12,.2,.82,.98,E*.94))]),_=p([...[-1,1].flatMap(E=>[d(.13,.46,.1,.9,E),d(.5,.86,.1,.9,E)]),u(1,.08,.92),u(0,.12,.9)],.012),g=n([...[-1,1].flatMap(E=>[s(.012,.5,.01,-.38,.66,E*.872),s(.012,.5,.01,.72,.64,E*.872),s(1.75,.07,.03,0,.36,E*.87),s(.14,.025,.02,-.22,.78,E*.875),s(.14,.025,.02,.86,.76,E*.875)]),s(.06,.12,1.5,2.14,.42,0),s(.06,.12,1.5,-2.13,.46,0),s(.04,.13,.7,2.15,.62,0),...[-1.32,1.3].flatMap(E=>[-1,1].map(R=>new Gt(.32,.32,.2,22).rotateX(Math.PI/2).translate(E,.32,R*.76)))]),m=n([-1.32,1.3].flatMap(E=>[-1,1].flatMap(R=>[new Xe(.2,.025,6,20).translate(E,.32,R*.862),new Gt(.05,.05,.02,10).rotateX(Math.PI/2).translate(E,.32,R*.868),...ue(5,A=>s(.36,.045,.015,0,0,0).rotateZ(A*Math.PI/5).translate(E,.32,R*.862))]))),x=new Gt(.31,.31,1.76,14).rotateX(Math.PI/2),M=[];for(let[E,R,A]of[[616,830,-.36],[621,839,-.36],[626,848,-.36],[630,857,-.36],[634,866,-.36],[638,875,-.36],[606,755,.18],[607,744,.18]]){let[F,z]=mt(E,R);M.push([F,z,A+.05])}for(let E=0;E<6;E++)M.push([...mt(268+E*12,858+E*4),1.25]),E<5&&M.push([...mt(162+E*15,876+E%2*8,0),1.4]),E<3&&M.push([...mt(525+E*5,910+E*14),.6]);for(let[E,R,A]of[[585,880,.7],[570,888,.7],[558,896,.7],[165,831,.1],[620,560,1.3]])M.push([...mt(E,R),A]);for(let E=0;E<26;E++){let R=Wc[E%3===2?1:0],A=1+Math.floor(at()*(R.length-2)),F=at(),[z,H]=mt(...R[A]),[k,q]=mt(...R[A+1]),ct=Math.hypot(k-z,q-H),gt=at()>.5?3.6:-3.6;M.push([z+(k-z)*F-(q-H)/ct*gt,H+(q-H)*F+(k-z)/ct*gt,Math.atan2(H-q,k-z)])}let v=[[1046,1128,.95,1,"#a9adab"],[1031,1117,-2.19,1.06,"#15181f"],[1003,1096,-2.19,1.36,"#1d4fa0"],[954,1060,1.05,1,"#d9d9d4"],[961,1067,1.05,1,"#6e2d27"],[971,1073,1.05,1,"#4b5259"],[979,1083,1.05,1,"#8f9496"]],b=M.length;for(let[E,R,A,F]of v)M.push([...mt(E,R),A,F]);let S=M.map(([E,R,A,F=1])=>[E,.02+Ni(E,R),R,F,1,1,A]),y=Z("#ffffff",{roughness:.28,metalness:.15}),T=Ot(i,h,y,S),I=new te;M.forEach((E,R)=>{I.set(v[R-b]?.[4]??["#1d2022","#b39a6c","#8f9496","#e9e9e6","#2b3036","#a6acb0","#3d3a3c","#e9e9e6"][R]??["#e9e9e6","#4b5259","#b8a27a","#a6acb0","#2b3036","#7a2a26","#35506d","#d9d9d4"][Math.floor(at()*8)]),T.setColorAt(R,I)});let P=new zt,[D,U]=mt(612.5,820.5);P.position.set(D,Ni(D,U),U),P.rotation.y=-.31,i.add(P),j(P,e(t([[-2.3,.4],[2.2,.4],[2.28,.95],[2,1.15],[1.45,1.9],[1.1,1.98],[-2.2,1.98],[-2.32,1.1]]),1.7,.08),w.plainWhite);for(let E of[-1,1])for(let[R,A]of[[.75,.75],[-.25,1],[-1.45,1.1]])N(P,w.glass,A,.5,.03,R,1.25,E*.855);N(P,w.glass,.03,.5,1.35,-2.3,1.3,0);let B=N(P,w.glass,.03,.78,1.4,1.76,1.16,0);B.rotation.z=.63;for(let E of[-.7,.7])N(P,Z("#b3261e"),.05,.3,.14,-2.36,.85,E),N(P,Z("#f2efe2"),.05,.16,.3,2.29,.8,E*.9);for(let E of[-1.45,1.4])j(P,x,w.dark,E,.34,0);for(let[E,R]of[[-2.19,"#b3261e"],[2.13,"#f2efe2"]])Ot(i,new jt(.1,.13,.34),Z(R),M.flatMap(([A,F,z,H=1])=>[-.62,.62].map(k=>[A+Math.cos(z)*E*H+Math.sin(z)*k,.7+Ni(A,F),F-Math.sin(z)*E*H+Math.cos(z)*k,1,1,1,z])));Ot(i,_,w.glass,S),Ot(i,g,w.dark,S),Ot(i,m,Z("#c3c6c8",{roughness:.35,metalness:.5}),S)}var Bg=240;function zg(i){let t=[],e=[],n=[],s=new te;for(let f=0;f<Lc.length;f+=6){let[d,u,h,_,g,m]=Lc.slice(f,f+6),x=h/10,M=_/10,v=Ka[m]==="#e79078",b=v||x*M>110&&Ka[m]>"#a",S=d===Bg?3.2:b?5.6+at():2.8+at()*.9,y=g*Math.PI/180;t.push([d/10,S/2-.2,u/10,x-.7,S+.4,M-.7,y]),e.push([d/10,S,u/10,x+1,M*(.13+at()*.05),M+1,y]),n.push(Ka[m])}let r=new Se,o=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.4,1,0],[.4,1,0]];r.setAttribute("position",new Kt([[3,2,5],[3,5,4],[1,0,4],[1,4,5],[2,1,5],[0,3,4]].flat().flatMap(f=>o[f]),3)),r.computeVertexNormals();let a=Ot(i,new jt(1,1,1),Z("#ffffff"),t),l=Ot(i,r,Z("#ffffff",{roughness:.75}),e),c=["#cdb79a","#bfa283","#dccdb4","#b39375","#c9b48e","#a98c74"];t.forEach((f,d)=>a.setColorAt(d,s.set(c[Math.floor(at()*6)]))),n.forEach((f,d)=>l.setColorAt(d,s.set(f))),a.castShadow=l.castShadow=!1;let p=[];for(let f=0;f<Hr.length;f+=3){let d=Hr[f+2]/10;p.push([Hr[f]/10,Hr[f+1]/10,d,2+d*.75])}Hc(i,p)}var kc=[[[-.52,.73,.5,"#fff0d8",3],["#2a67b0","#82b2dd","#d3dbdf"],["#ffffff","#b4c2d0"],["#dfeaf5","#b98f6c",1.05]],[[-.66,.6,.46,"#ffe7c4",3.1],["#2b62a6","#8bb1d2","#ded9cd"],["#fffaf0","#b1bac6"],["#dde5ee","#bd906a",1.05]],[[-.76,.4,.52,"#ffd3a0",3.2],["#335e9a","#a5b4c2","#eed3ad"],["#fff0d6","#b3aab2"],["#d9d9e2","#c08f66",1.1]],[[-.76,.25,.6,"#ffb873",3.3],["#3a5c96","#c2a7a2","#f6c48a"],["#ffe2b8","#ab8890"],["#dccfcf","#c99468",1.45]]].map(([i,t,e,n])=>({from:new V(i[0],i[1],i[2]).normalize(),sun:new te(i[3]),power:i[4],sky:t.map(s=>new te(s)),cloud:e.map(s=>new te(s)),over:new te(n[0]),under:new te(n[1]),soft:n[2]}));function kg(){let i=()=>({value:new te}),t=new sn(new Ve(800,40,24),new Nn({side:rn,depthWrite:!1,fog:!1,uniforms:{top:i(),mid:i(),low:i(),lit:i(),shade:i(),glow:i(),sun:{value:new V},time:{value:0}},vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; varying vec3 d; uniform vec3 top, mid, low, lit, shade, glow, sun; uniform float time;
      float h(vec2 p) { p = fract(p * vec2(.1031, .1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y * 37.); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float a = .5, v = 0.; for (int i = 0; i < 6; i++) { v += a * n(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return v; }
      void main() {
        vec3 v = normalize(d); float y = max(v.y, 0.), s = max(dot(v, sun), 0.);
        vec3 col = mix(mix(low, mid, smoothstep(0., .28, y)), top, smoothstep(.16, .85, y));
        col += glow * (pow(s, 7.) * .22 + pow(s, 60.) * .3 + smoothstep(.9994, .9998, s) * 2.);
        vec2 p = v.xz / (y + .16) * 1.15 + vec2(time * .008, 3.);
        float a = fbm(p), b = fbm(p + sun.xz * .22), c = smoothstep(.5, .74, a) * smoothstep(.015, .2, y);
        col = mix(col, mix(shade, lit, clamp(.62 + (a - b) * 3.4, 0., 1.)) + glow * pow(s, 10.) * .25, c * .88);
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`}));return t.renderOrder=-1,t.frustumCulled=!1,t.castShadow=!1,t}function Xc({sun:i,soft:t,dome:e,scene:n},s){let r=Math.min(Math.floor(s),kc.length-1),o=s-r,a=kc[r],l=kc[r+1]??a,c=e.material.uniforms,p=(d,u,h)=>d.lerpColors(u,h,o),f=c.sun.value.copy(a.from).lerp(l.from,o).normalize();i.position.copy(i.target.position).addScaledVector(f,175),p(i.color,a.sun,l.sun),i.intensity=dn.lerp(a.power,l.power,o),t.intensity=dn.lerp(a.soft,l.soft,o),p(t.color,a.over,l.over),p(t.groundColor,a.under,l.under),["top","mid","low"].forEach((d,u)=>p(c[d].value,a.sky[u],l.sky[u])),p(c.lit.value,a.cloud[0],l.cloud[0]),p(c.shade.value,a.cloud[1],l.cloud[1]),c.glow.value.copy(i.color),n.fog.color.copy(c.low.value),w.haze.color.copy(c.low.value).multiplyScalar(.62).lerp(c.top.value,.12)}function Gg(i=()=>{},t=4096){sl=7,og();for(let d in jn)jn[d].name=d;let e=new Ss,n=new Tr,s=d=>{let u=n.load("media/model/"+d,i);return u.colorSpace=un,u.anisotropy=8,new Ue({map:u,transparent:!0,roughness:.7,depthWrite:!1})},r=kg(),o=new Er,a=new Cr;a.castShadow=!0,e.fog=new or("#cfd8dd",190,640),e.add(r,o,a,a.target),Object.assign(a.shadow.camera,{left:-135,right:135,top:105,bottom:-105,near:10,far:400}),a.target.position.set(20,0,45),a.shadow.mapSize.set(t,t),a.shadow.bias=-4e-4,a.shadow.normalBias=.06,Ng(e);let l=vg(s);l.rotation.y=.337,e.add(l),sl=871137739;let c=new zt;c.position.y=Zc,e.add(c),Ig(e),lg(c);let p=m0(c,mt(629.2,673,7.4),mt(611.2,773,7.4),6.8,{n:17,low:ue(8,d=>[3.1+d*3.27,3.27]),hall:"SHEHU ABDULSALAM HALL"}),f=m0(c,mt(618.4,814.3,7.4),mt(646.4,885.3,7.4),6,{n:13,low:[[.1,1.75],...ue(6,d=>[1.85+d*3.42,3.42])],grille:!0,open:5,sign:xn("SHEHU SHITTA CHAMBERS",'800 100px "Instrument Sans",sans-serif',"#a5835f",1400,120)});Zr(p.g,w.blueRoof,p.L-.5,6.1,p.L/2,6.77,-3.4),Zr(f.g,w.blueRoof,f.L-.5,5.3,f.L/2,6.77,-3);{let d=new zt;d.position.set(f.L,0,0),d.rotation.y=Math.PI/2,f.g.add(d),Pn(d,6,7.2,-.2);let u=h=>{let _=new kt;return _.moveTo(2.9-h,3.3-h),_.lineTo(5.3+h,3.3-h),_.lineTo(5.3+h,5),_.quadraticCurveTo(5.25+h,5.45+h*.6,4.1,5.85+h),_.quadraticCurveTo(2.95-h,5.45+h*.6,2.9-h,5),_.closePath(),_};j(d,he(u(.1),.05),w.green,0,0,.01),j(d,new ze(u(0)),w.blue,0,0,.07),N(d,w.slot,.8,.5,.03,4.2,4.85,.07),N(d,w.green,.16,2.4,.2,2.6,2.9,.05),N(d,w.green,2.9,.4,.1,4.1,2.9,.02)}{let d=Z("#ffffff",{map:ke("#dcb75c","110,80,40",60,.12)}),u=6.9;for(let[h,_]of[[[666,887],[709,890]],[[660,862],[666,887]]]){let[g,m]=Pe(c,mt(...h,u),mt(..._,u));if(N(g,d,m,u,.35,m/2,0,-.18),M0(g,m,u,-.3,1.05,d,.3,.12),m>9)for(let x of[.2,m/2,m-.2])N(g,d,.4,u+.55,.5,x,0,-.1)}}return cg(c,s),ug(e),dg(c,s),e.userData.light={sun:a,soft:o,dome:r,scene:e},Xc(e.userData.light,0),Vg(e)}function Vg(i){i.updateMatrixWorld(!0);let t=new Map,e=[];i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.material.transparent||n.material.isMeshBasicMaterial||n.material.isShaderMaterial)return;e.push(n);let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrixWorld),r=s.attributes.position.count;s.attributes.uv||s.setAttribute("uv",new Kt(new Float32Array(r*2),2));for(let{start:o,count:a,materialIndex:l}of Array.isArray(n.material)?s.groups:[{start:0,count:r}]){let c=l===void 0?n.material:n.material[l],p=new Se;for(let[d,u]of[["position",3],["normal",3],["uv",2]])p.setAttribute(d,new Kt(s.attributes[d].array.slice(o*u,(o+a)*u),u));let f=c.uuid+n.castShadow;t.has(f)||t.set(f,{m:c,cast:n.castShadow,parts:[]}),t.get(f).parts.push(p)}});for(let n of e)n.removeFromParent();for(let{m:n,cast:s,parts:r}of t.values())j(i,Dc(r),n).castShadow=s;return i}var Hg=60,v0=i=>[Math.atan2(i.x,i.z),Math.asin(dn.clamp(i.y/i.length(),-1,1))],Wg=([i,t])=>new V(Math.sin(i)*Math.cos(t),Math.sin(t),Math.cos(i)*Math.cos(t)),Gc=(i,t,e)=>dn.smoothstep(e,i,t);function Xg(i,t,e,n,s){let r=Math.hypot(e.x-i.x,e.z-i.z),o=s??(r<7?[]:[[.12,.75],[.5,1],[.88,.75]].map(([g,m])=>[i.x+(e.x-i.x)*g,Math.max(i.y,e.y)+(14+Math.min(r*.2,26))*m,i.z+(e.z-i.z)*g])),a=new Dn([i,...o.map(g=>new V(...g)),e],!1,"centripetal");a.arcLengthDivisions=400;let l=a.getLength(),c=96,p=v0(t.clone().sub(i)),f=v0(n.clone().sub(e)),d=[],u=[],h=l>14?1:0,_=new V;for(let g=0;g<=c;g++){let m=g/c;a.getTangentAt(m,_);let x=Math.hypot(_.x,_.z),M=x<.25?f:[Math.atan2(_.x,_.z),dn.clamp(Math.asin(_.y/_.length())*.6-Gc(6,30,a.getPointAt(m).y)*.3,-.6,.2)],v=Gc(0,.3,m),b=Gc(h?.45:0,h?.92:1,m),S=(P,D,U)=>P+dn.euclideanModulo(D-P+Math.PI,Math.PI*2)*U-Math.PI*U,y=h?S(p[0],M[0],v):p[0];y=S(y,f[0],b);let T=h?p[1]+(M[1]-p[1])*v:p[1];T+=(f[1]-T)*b;let I=d.at(-1)??p[0];d.push(I+dn.euclideanModulo(y-I+Math.PI,Math.PI*2)-Math.PI),u.push(T)}for(let g=0;g<320;g++)for(let m of[d,u])for(let x=1;x<c;x++)m[x]=(m[x-1]+m[x]*2+m[x+1])/4;return{length:l,at(g){let m=Math.min(g,1)*c,x=Math.min(Math.floor(m),c-1),M=m-x;return{p:a.getPointAt(Math.min(g,1)),d:Wg([d[x]+(d[x+1]-d[x])*M,u[x]+(u[x+1]-u[x])*M])}}}}function e_(i,{calm:t=!1,onTouch:e=()=>{}}={}){let n=Math.min(screen.width,screen.height)<700,s=new Ya({antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.5:1.75)),s.shadowMap.enabled=!0,s.shadowMap.type=Wi,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0,s.toneMapping=Ir,s.toneMappingExposure=1.02;let r=()=>{},o=Gg(()=>r(),n?2048:4096),a=o.userData.light,l=new gn(45,1,.3,1700),c=new Bs(s),p=new Ss;p.add(new sn(a.dome.geometry,a.dome.material));let f=null,d=()=>{let k=c.fromScene(p,0,1,1700);o.environment=k.texture,o.environmentIntensity=.4,f?.dispose(),f=k},u=new ja(l,s.domElement),h=new V(0,1,0);Object.assign(u,{enableDamping:!t,dampingFactor:.07,enablePan:!1,zoomSpeed:.7}),s.domElement.addEventListener("wheel",k=>{!k.ctrlKey&&!k.metaKey?k.stopImmediatePropagation():M||(k.preventDefault(),k.stopImmediatePropagation(),H(Math.exp(k.deltaY*.002)))},{capture:!0,passive:!1}),s.domElement.style.touchAction="pan-y",i.append(s.domElement);let _=null,g=!0,m=0,x=!1,M=!0,v=0,b=1,S=null,y=0,T=()=>l.aspect<1?62:45,I=()=>{l.fov=T()*b,l.updateProjectionMatrix()},P=()=>{let k=i.clientWidth,q=i.clientHeight;!k||!q||(s.setSize(k,q,!1),l.aspect=k/q,l.setViewOffset(k,q,0,q*(k<q?.13:.05),k,q),I(),r())};r=()=>{m||(m=requestAnimationFrame(R))};function D(k,q){M=q>Hg,u.minDistance=M?12:.01,u.maxDistance=M?210:1,u.enableZoom=M,u.rotateSpeed=M?.55:-.32,u.minPolarAngle=M?.15:Math.PI*.32,u.maxPolarAngle=M?Math.PI*.49:Math.PI*.72,u.target.copy(l.position).addScaledVector(k,M?q:.1),u.update()}let U=k=>l.lookAt(l.position.clone().add(k));function B(k){v=k,Xc(a,k),s.shadowMap.needsUpdate=!0}let E=k=>{let q=k.x>130?195:20,ct=k.x>130?135:45;return a.sun.target.position.x===q?!1:(a.sun.target.position.set(q,0,ct),!0)};function R(k){if(m=0,!g)return;let q=dn.clamp(k-y,0,200);y=k;let ct=!1;if(_){let Y=_;Y.run=(Y.run??0)+q;let st=Math.min(Y.run/Y.ms,1),Tt=st*st*st*(st*(st*6-15)+10),{p:Vt,d:vt}=Y.path.at(Tt);l.position.copy(Vt),U(vt),b=dn.lerp(Y.lens,1,Tt),I();let tt=Y.path.length>90?st>.5&&E(Y.p1):st>.2&&E(Y.p1);if(Y.mood!==Y.from||tt){let ut=dn.lerp(Y.from,Y.mood,Tt);!n||st===1||tt?B(ut):(v=ut,Xc(a,ut))}st===1&&(_=null,Y.mood!==Y.from&&d(),D(vt,Y.far),x=Y.drifting,Y.done?.()),ct=!0}else if(S){S.run+=q;let Y=Math.min(S.run/S.ms,1);b=1-.1*Y*(2-Y),I(),ct=Y<1,ct||(S=null)}let gt=!1;_||(u.autoRotate=x&&M,u.autoRotateSpeed=.22,gt=u.update()),a.dome.material.uniforms.time.value+=q/1e3,a.dome.position.copy(l.position),s.render(o,l),(ct||gt||x||_)&&r()}u.addEventListener("start",()=>{if(_){let k=l.getWorldDirection(new V),q=_.mood;_=null,q!==v&&(B(v),d()),D(k,10)}x=!1,S=null,e(),r()}),u.addEventListener("change",r);let A=new ResizeObserver(P);A.observe(i);let F=new IntersectionObserver(([k])=>{g=k.isIntersecting,g&&r()});F.observe(i);let z=()=>{document.hidden||r()};document.addEventListener("visibilitychange",z),d();function H(k){if(x=!1,S=null,!_){if(M){let q=l.position.clone().sub(u.target);q.setLength(Math.min(210,Math.max(12,q.length()*k))),l.position.copy(u.target).add(q)}else b=Math.min(1.3,Math.max(.35,b*k)),I();r()}}return{go([k,q,ct,gt,Y,st],{via:Tt,from:Vt,light:vt=0,still:tt=!1,drifting:ut=!1,slow:ft=1,done:pt}={}){let St=new V(k,q,ct),Q=new V(gt,Y,st),ht=St.distanceTo(Q);if(x=!1,S=null,_=null,y=performance.now(),Vt&&(l.position.set(...Vt.slice(0,3)),U(new V(...Vt.slice(3)).sub(l.position))),t||tt){b=1,I(),l.position.copy(St);let wt=Q.clone().sub(St).normalize();U(wt),D(wt,ht);let Mt=E(St);(vt!==v||Mt)&&(B(vt),d()),x=ut&&!t,r(),pt?.();return}let _t=Xg(l.position.clone(),l.position.clone().add(l.getWorldDirection(new V)),St,Q,Tt);_={path:_t,p1:St,far:ht,from:v,mood:vt,lens:b,drifting:ut,done:pt,ms:Math.min(1700+_t.length*42,7600)*ft},r()},hold(k){!t&&!_&&!M&&(S={run:0,ms:k},y=performance.now(),r())},turn(k){if(x=!1,S=null,_)return;let q=l.position.clone().sub(u.target).applyAxisAngle(h,k);M?l.position.copy(u.target).add(q):u.target.copy(l.position).sub(q),r()},zoom:H,stop(){cancelAnimationFrame(m),A.disconnect(),F.disconnect(),document.removeEventListener("visibilitychange",z),u.dispose(),f?.dispose(),c.dispose(),s.dispose(),s.domElement.remove()}}}export{Zc as RISE,Gg as build,Xg as leg,e_ as start};
