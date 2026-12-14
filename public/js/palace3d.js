/* Includes three.js 0.187.0, MIT licence, (c) three.js authors, https://threejs.org/license */
var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zh=0,Hl=1,kh=2;var Wi=1,Gh=2,Ns=3,Li=0,on=1,Re=2,Xi=0,Us=1,Wl=2,Xl=3,ql=4,Vh=5;var qi=100,Hh=101,Wh=102,Xh=103,qh=104,Yh=200,Zh=201,Jh=202,Kh=203,Yl=204,Zl=205,$h=206,jh=207,Qh=208,tu=209,eu=210,nu=211,iu=212,su=213,ru=214,Ao=0,Ro=1,Co=2,gs=3,Po=4,Io=5,Lo=6,Do=7,Jl=0,ou=1,au=2,Zn=0,Kl=1,$l=2,jl=3,Dr=4,Ql=5,tc=6,ec=7;var nc=300,Yi=301,Fs=302,oa=303,aa=304,Vi=1e3,Xn=1001,No=1002,Qe=1003,lu=1004;var Nr=1005;var xn=1006,la=1007;var ui=1008;var yn=1009,ic=1010,sc=1011,Os=1012,ca=1013,Gn=1014,Un=1015,Vn=1016,ha=1017,ua=1018,Zi=1020,rc=35902,oc=35899,ac=1021,lc=1022,Hn=1023,oi=1026,fi=1027,fa=1028,da=1029,Di=1030,pa=1031;var ma=1033,Ur=33776,Fr=33777,Or=33778,Br=33779,ga=35840,_a=35841,xa=35842,ya=35843,va=36196,Ma=37492,Sa=37496,ba=37488,Ta=37489,zr=37490,wa=37491,Ea=37808,Aa=37809,Ra=37810,Ca=37811,Pa=37812,Ia=37813,La=37814,Da=37815,Na=37816,Ua=37817,Fa=37818,Oa=37819,Ba=37820,za=37821,ka=36492,Ga=36494,Va=36495,Ha=36283,Wa=36284,kr=36285,Xa=36286;var ir=2300,Uo=2301,To=2302,Dl=2303,Nl=2400,Ul=2401,Fl=2402;var cu=3200;var qa=0,hu=1,di="",fn="srgb",sr="srgb-linear",rr="linear",Ee="srgb";var wo=7680;var uu=519,fu=512,du=513,pu=514,cc=515,mu=516,gu=517,hc=518,uc=519,_u=35044;var fc="300 es",Ln=2e3,_s=2001;function C0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){let i=xs("canvas");return i.style.display="block",i}var oh={},ys=null;function dc(...i){let t="THREE."+i.shift();ys?ys("log",t,...i):console.log(t,...i)}function yu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=yu(i);let t="THREE."+i.shift();if(ys)ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=yu(i);let t="THREE."+i.shift();if(ys)ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function js(...i){let t=i.join(" ");t in oh||(oh[t]=!0,Qt(...i))}function vu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mu={[Ao]:Ao,[Co]:Lo,[Po]:Po,[gs]:Io,[Ro]:Ro,[Lo]:Co,[Do]:Do,[Io]:gs},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ah=1234567,Qs=Math.PI/180,vs=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function pc(i,t){return(i%t+t)%t}function I0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function L0(i,t,e){return i!==t?(e-i)/(t-i):0}function tr(i,t,e){return(1-e)*i+e*t}function D0(i,t,e,n){return tr(i,t,1-Math.exp(-e*n))}function N0(i,t=1){return t-Math.abs(pc(i,t*2)-t)}function U0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function F0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function O0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function B0(i,t){return i+Math.random()*(t-i)}function z0(i){return i*(.5-Math.random())}function k0(i){i!==void 0&&(ah=i);let t=ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function G0(i){return i*Qs}function V0(i){return i*vs}function H0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function W0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function X0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),p=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),h=r((n-t)/2),u=o((n-t)/2);switch(s){case"XYX":i.set(a*p,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*p,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*p,a*c);break;case"XZX":i.set(a*p,l*u,l*h,a*c);break;case"YXY":i.set(l*h,a*p,l*u,a*c);break;case"ZYZ":i.set(l*u,l*h,a*p,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Su(i,t){if(t.constructor===Float32Array)return i;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bu(i,t){if(t.constructor===Float32Array)return i;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pn={DEG2RAD:Qs,RAD2DEG:vs,generateUUID:Ji,clamp:fe,euclideanModulo:pc,mapLinear:I0,inverseLerp:L0,lerp:tr,damp:D0,pingpong:N0,smoothstep:U0,smootherstep:F0,randInt:O0,randFloat:B0,randFloatSpread:z0,seededRandom:k0,degToRad:G0,radToDeg:V0,isPowerOfTwo:H0,ceilPowerOfTwo:W0,floorPowerOfTwo:mc,setQuaternionFromProperEuler:X0,normalize:bu,denormalize:Su},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],p=n[s+2],d=n[s+3],f=r[o+0],h=r[o+1],u=r[o+2],_=r[o+3];if(d!==_||l!==f||c!==h||p!==u){let g=l*f+c*h+p*u+d*_;g<0&&(f=-f,h=-h,u=-u,_=-_,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),M=Math.sin(x);m=Math.sin(m*x)/M,a=Math.sin(a*x)/M,l=l*m+f*a,c=c*m+h*a,p=p*m+u*a,d=d*m+_*a}else{l=l*m+f*a,c=c*m+h*a,p=p*m+u*a,d=d*m+_*a;let x=1/Math.sqrt(l*l+c*c+p*p+d*d);l*=x,c*=x,p*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=p,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],p=n[s+3],d=r[o],f=r[o+1],h=r[o+2],u=r[o+3];return t[e]=a*u+p*d+l*h-c*f,t[e+1]=l*u+p*f+c*d-a*h,t[e+2]=c*u+p*h+a*f-l*d,t[e+3]=p*u-a*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),p=a(s/2),d=a(r/2),f=l(n/2),h=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=f*p*d+c*h*u,this._y=c*h*d-f*p*u,this._z=c*p*u+f*h*d,this._w=c*p*d-f*h*u;break;case"YXZ":this._x=f*p*d+c*h*u,this._y=c*h*d-f*p*u,this._z=c*p*u-f*h*d,this._w=c*p*d+f*h*u;break;case"ZXY":this._x=f*p*d-c*h*u,this._y=c*h*d+f*p*u,this._z=c*p*u+f*h*d,this._w=c*p*d-f*h*u;break;case"ZYX":this._x=f*p*d-c*h*u,this._y=c*h*d+f*p*u,this._z=c*p*u-f*h*d,this._w=c*p*d+f*h*u;break;case"YZX":this._x=f*p*d+c*h*u,this._y=c*h*d+f*p*u,this._z=c*p*u-f*h*d,this._w=c*p*d-f*h*u;break;case"XZY":this._x=f*p*d-c*h*u,this._y=c*h*d-f*p*u,this._z=c*p*u+f*h*d,this._w=c*p*d+f*h*u;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],p=e[6],d=e[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(p-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(p-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+p)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+p)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,p=e._w;return this._x=n*p+o*a+s*c-r*l,this._y=s*p+o*l+r*a-n*c,this._z=r*p+o*c+n*l-s*a,this._w=o*p-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),p=Math.sin(c);l=Math.sin(l*c)/p,e=Math.sin(e*c)/p,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),p=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*p,this.y=n+l*p+a*c-r*d,this.z=s+l*d+r*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hl.copy(this).projectOnVector(t),this.sub(hl)}reflect(t){return this.sub(hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hl=new H,lh=new wn,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=l,p[6]=n,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],p=n[4],d=n[7],f=n[2],h=n[5],u=n[8],_=s[0],g=s[3],m=s[6],x=s[1],M=s[4],v=s[7],b=s[2],S=s[5],y=s[8];return r[0]=o*_+a*x+l*b,r[3]=o*g+a*M+l*S,r[6]=o*m+a*v+l*y,r[1]=c*_+p*x+d*b,r[4]=c*g+p*M+d*S,r[7]=c*m+p*v+d*y,r[2]=f*_+h*x+u*b,r[5]=f*g+h*M+u*S,r[8]=f*m+h*v+u*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-n*r*p+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],d=p*o-a*c,f=a*l-p*r,h=c*r-o*l,u=e*d+n*f+s*h;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/u;return t[0]=d*_,t[1]=(s*c-p*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(p*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=h*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(t,e)),this}rotate(t){return js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ul=new se,ch=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q0(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:rr,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var ye=q0();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,Fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=xs("canvas")),ts.width=t.width,ts.height=t.height;let s=ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y0=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fl(s[o].image)):r.push(fl(s[o]))}else r=fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Z0=0,dl=new H,dn=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=xn,o=ui,a=Hn,l=yn,c=i.DEFAULT_ANISOTROPY,p=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ji(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=nc;dn.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],p=l[4],d=l[8],f=l[1],h=l[5],u=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(p-f)<.01&&Math.abs(d-_)<.01&&Math.abs(u-g)<.01){if(Math.abs(p+f)<.1&&Math.abs(d+_)<.1&&Math.abs(u+g)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(h+1)/2,b=(m+1)/2,S=(p+f)/4,y=(d+_)/4,T=(u+g)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=y/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=y/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-u)*(g-u)+(d-_)*(d-_)+(f-p)*(f-p));return Math.abs(x)<.001&&(x=1),this.x=(g-u)/x,this.y=(d-_)/x,this.z=(f-p)/x,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},or=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,p,d,f,h,u,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,p,d,f,h,u,_,g)}set(t,e,n,s,r,o,a,l,c,p,d,f,h,u,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=p,m[10]=d,m[14]=f,m[3]=h,m[7]=u,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),p=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*p,h=o*d,u=a*p,_=a*d;e[0]=l*p,e[4]=-l*d,e[8]=c,e[1]=h+u*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=u+h*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*p,h=l*d,u=c*p,_=c*d;e[0]=f+_*a,e[4]=u*a-h,e[8]=o*c,e[1]=o*d,e[5]=o*p,e[9]=-a,e[2]=h*a-u,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*p,h=l*d,u=c*p,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=u+h*a,e[1]=h+u*a,e[5]=o*p,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*p,h=o*d,u=a*p,_=a*d;e[0]=l*p,e[4]=u*c-h,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=h*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,h=o*c,u=a*l,_=a*c;e[0]=l*p,e[4]=_-f*d,e[8]=u*d+h,e[1]=d,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=h*d+u,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,h=o*c,u=a*l,_=a*c;e[0]=l*p,e[4]=-d,e[8]=c*p,e[1]=f*d+_,e[5]=o*p,e[9]=h*d-u,e[2]=u*d-h,e[6]=a*p,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J0,t,K0)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),xi.crossVectors(n,Mn),xi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),xi.crossVectors(n,Mn)),xi.normalize(),to.crossVectors(Mn,xi),s[0]=xi.x,s[4]=to.x,s[8]=Mn.x,s[1]=xi.y,s[5]=to.y,s[9]=Mn.y,s[2]=xi.z,s[6]=to.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],p=n[1],d=n[5],f=n[9],h=n[13],u=n[2],_=n[6],g=n[10],m=n[14],x=n[3],M=n[7],v=n[11],b=n[15],S=s[0],y=s[4],T=s[8],P=s[12],C=s[1],I=s[5],F=s[9],k=s[13],E=s[2],N=s[6],z=s[10],D=s[14],U=s[3],W=s[7],O=s[11],V=s[15];return r[0]=o*S+a*C+l*E+c*U,r[4]=o*y+a*I+l*N+c*W,r[8]=o*T+a*F+l*z+c*O,r[12]=o*P+a*k+l*D+c*V,r[1]=p*S+d*C+f*E+h*U,r[5]=p*y+d*I+f*N+h*W,r[9]=p*T+d*F+f*z+h*O,r[13]=p*P+d*k+f*D+h*V,r[2]=u*S+_*C+g*E+m*U,r[6]=u*y+_*I+g*N+m*W,r[10]=u*T+_*F+g*z+m*O,r[14]=u*P+_*k+g*D+m*V,r[3]=x*S+M*C+v*E+b*U,r[7]=x*y+M*I+v*N+b*W,r[11]=x*T+M*F+v*z+b*O,r[15]=x*P+M*k+v*D+b*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],p=t[2],d=t[6],f=t[10],h=t[14],u=t[3],_=t[7],g=t[11],m=t[15],x=l*h-c*f,M=a*h-c*d,v=a*f-l*d,b=o*h-c*p,S=o*f-l*p,y=o*d-a*p;return e*(_*x-g*M+m*v)-n*(u*x-g*b+m*S)+s*(u*M-_*b+m*y)-r*(u*v-_*S+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],p=t[10];return e*(o*p-a*c)-n*(r*p-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],d=t[9],f=t[10],h=t[11],u=t[12],_=t[13],g=t[14],m=t[15],x=e*a-n*o,M=e*l-s*o,v=e*c-r*o,b=n*l-s*a,S=n*c-r*a,y=s*c-r*l,T=p*_-d*u,P=p*g-f*u,C=p*m-h*u,I=d*g-f*_,F=d*m-h*_,k=f*m-h*g,E=x*k-M*F+v*I+b*C-S*P+y*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/E;return t[0]=(a*k-l*F+c*I)*N,t[1]=(s*F-n*k-r*I)*N,t[2]=(_*y-g*S+m*b)*N,t[3]=(f*S-d*y-h*b)*N,t[4]=(l*C-o*k-c*P)*N,t[5]=(e*k-s*C+r*P)*N,t[6]=(g*v-u*y-m*M)*N,t[7]=(p*y-f*v+h*M)*N,t[8]=(o*F-a*C+c*T)*N,t[9]=(n*C-e*F-r*T)*N,t[10]=(u*S-_*v+m*x)*N,t[11]=(d*v-p*S-h*x)*N,t[12]=(a*P-o*I-l*T)*N,t[13]=(e*I-n*P+s*T)*N,t[14]=(_*M-u*b-g*x)*N,t[15]=(p*b-d*M+f*x)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,p=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,p*a+n,p*l-s*o,0,c*l-s*a,p*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,p=o+o,d=a+a,f=r*c,h=r*p,u=r*d,_=o*p,g=o*d,m=a*d,x=l*c,M=l*p,v=l*d,b=n.x,S=n.y,y=n.z;return s[0]=(1-(_+m))*b,s[1]=(h+v)*b,s[2]=(u-M)*b,s[3]=0,s[4]=(h-v)*S,s[5]=(1-(f+m))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(u+M)*y,s[9]=(g-x)*y,s[10]=(1-(f+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=es.set(s[0],s[1],s[2]).length(),a=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),On.copy(this);let c=1/o,p=1/a,d=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=p,On.elements[5]*=p,On.elements[6]*=p,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,p=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),u,_;if(l)u=r/(o-r),_=o*r/(o-r);else if(a===Ln)u=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===_s)u=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,p=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),h=-(n+s)/(n-s),u,_;if(l)u=1/(o-r),_=o/(o-r);else if(a===Ln)u=-2/(o-r),_=-(o+r)/(o-r);else if(a===_s)u=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=u,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},es=new H,On=new Ce,J0=new H(0,0,0),K0=new H(1,1,1),xi=new H,to=new H,Mn=new H,uh=new Ce,fh=new wn,ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],p=s[9],d=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,h),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$0=0,dh=new H,ns=new wn,ti=new Ce,eo=new H,Xs=new H,j0=new H,Q0=new wn,ph=new H(1,0,0),mh=new H(0,1,0),gh=new H(0,0,1),_h={type:"added"},tf={type:"removed"},is={type:"childadded",child:null},pl={type:"childremoved",child:null},tn=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ai,n=new wn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new se}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Xs,eo,this.up):ti.lookAt(eo,Xs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(ti),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),is.child=t,this.dispatchEvent(is),is.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,j0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Q0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),p=o(t.images),d=o(t.shapes),f=o(t.skeletons),h=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let l=[];for(let c in a){let p=a[c];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new H(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let p=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=p.position.distanceTo(d.position),h=.02,u=.005;c.inputState.pinching&&f>h+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},no={h:0,s:0,l:0};function ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=pc(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ml(o,r,t+1/3),this.g=ml(o,r,t),this.b=ml(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=Tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return ye.workingToColorSpace(un.copy(this),t),Math.round(fe(un.r*255,0,255))*65536+Math.round(fe(un.g*255,0,255))*256+Math.round(fe(un.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,p=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=p<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=p,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=fn){ye.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(no);let n=tr(yi.h,no.h,e),s=tr(yi.s,no.s,e),r=tr(yi.l,no.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new te;te.NAMES=Tu;var lr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bs=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new H,ei=new H,gl=new H,ni=new H,ss=new H,rs=new H,xh=new H,_l=new H,xl=new H,yl=new H,vl=new Be,Ml=new Be,Sl=new Be,bi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),ei.subVectors(n,e),gl.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(ei),l=Bn.dot(gl),c=ei.dot(ei),p=ei.dot(gl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(c*l-a*p)*f,u=(o*p-a*l)*f;return r.set(1-h-u,u,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return vl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),vl.fromBufferAttribute(t,e),Ml.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vl,r.x),o.addScaledVector(Ml,r.y),o.addScaledVector(Sl,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),ei.subVectors(t,e),Bn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Bn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ss.subVectors(s,n),rs.subVectors(r,n),_l.subVectors(t,n);let l=ss.dot(_l),c=rs.dot(_l);if(l<=0&&c<=0)return e.copy(n);xl.subVectors(t,s);let p=ss.dot(xl),d=rs.dot(xl);if(p>=0&&d<=p)return e.copy(s);let f=l*d-p*c;if(f<=0&&l>=0&&p<=0&&l-p>0)return o=l/(l-p),e.copy(n).addScaledVector(ss,o);yl.subVectors(t,r);let h=ss.dot(yl),u=rs.dot(yl);if(u>=0&&h<=u)return e.copy(r);let _=h*c-l*u;if(_<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(rs,a);let g=p*u-h*d;if(g<=0&&d-p>=0&&h-u>=0)return xh.subVectors(r,s),a=(d-p)/(d-p+(h-u)),e.copy(s).addScaledVector(xh,a);let m=1/(g+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),so.subVectors(this.max,qs),os.subVectors(t.a,qs),as.subVectors(t.b,qs),ls.subVectors(t.c,qs),vi.subVectors(as,os),Mi.subVectors(ls,as),Bi.subVectors(os,ls);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Bi.z,Bi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Bi.z,0,-Bi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Bi.y,Bi.x,0];return!bl(e,os,as,ls,so)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,os,as,ls,so))?!1:(ro.crossVectors(vi,Mi),e=[ro.x,ro.y,ro.z],bl(e,os,as,ls,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new H,new H,new H,new H,new H,new H,new H,new H],zn=new H,io=new Yn,os=new H,as=new H,ls=new H,vi=new H,Mi=new H,Bi=new H,qs=new H,so=new H,ro=new H,zi=new H;function bl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zi.fromArray(i,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),p=n.dot(zi);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>a)return!1}return!0}var Xe=new H,oo=new pt,nf=0,Tn=class extends kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Su(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bu(t,this.array)}};var cr=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},sf=new Yn,Ys=new H,Tl=new H,Ti=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(Tl)),this.expandByPoint(Ys.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rf=0,In=new Ce,wl=new tn,cs=new H,Sn=new Yn,Zs=new Yn,je=new H,Se=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(C0(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Sn.min,Zs.min),Sn.expandByPoint(je),je.addVectors(Sn.max,Zs.max),Sn.expandByPoint(je)):(Sn.expandByPoint(Zs.min),Sn.expandByPoint(Zs.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)je.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(t,c),je.add(cs)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new H,l[P]=new H;let p=new H,d=new H,f=new H,h=new pt,u=new pt,_=new pt,g=new H,m=new H;function x(P,C,I){c[P]=c[C]=c[I]=1,p.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),f.fromBufferAttribute(n,I),h.fromBufferAttribute(r,P),u.fromBufferAttribute(r,C),_.fromBufferAttribute(r,I),d.sub(p),f.sub(p),u.sub(h),_.sub(h);let F=1/(u.x*_.y-_.x*u.y);isFinite(F)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(f,-u.y).multiplyScalar(F),m.copy(f).multiplyScalar(u.x).addScaledVector(d,-_.x).multiplyScalar(F),a[P].add(g),a[C].add(g),a[I].add(g),l[P].add(m),l[C].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,C=M.length;P<C;++P){let I=M[P],F=I.start,k=I.count;for(let E=F,N=F+k;E<N;E+=3)x(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let v=new H,b=new H,S=new H,y=new H;function T(P){S.fromBufferAttribute(s,P),y.copy(S);let C=a[P];v.copy(C),v.sub(S.multiplyScalar(S.dot(C))).normalize(),b.crossVectors(y,C);let F=b.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,F)}for(let P=0,C=n.count;P<C;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,p=new H,d=new H;if(t)for(let f=0,h=t.count;f<h;f+=3){let u=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),p.subVectors(o,r),d.subVectors(s,r),p.cross(d),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(p),l.add(p),c.add(p),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),p.subVectors(o,r),d.subVectors(s,r),p.cross(d),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,p=a.itemSize,d=a.normalized,f=new c.constructor(l.length*p),h=0,u=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*p;for(let m=0;m<p;m++)f[u++]=c[h++]}return new Tn(f,p,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let p=0,d=c.length;p<d;p++){let f=c[p],h=t(f,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];p.push(h.toJSON(t.data))}p.length>0&&(s[l]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(e))}let r=t.morphAttributes;for(let c in r){let p=[],d=r[c];for(let f=0,h=d.length;f<h;f++)p.push(d[f].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,p=o.length;c<p;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var El=new H,of=new H,af=new se,bn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=El.subVectors(n,e).cross(of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||af.getNormalMatrix(t),s=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lf=0,wi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Us,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new H,Al=new H,ao=new H,lo=new H,Ts=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Al.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),lo.copy(this.origin).sub(Al);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ao),a=lo.dot(this.direction),l=-lo.dot(ao),c=lo.lengthSq(),p=Math.abs(1-o*o),d,f,h,u;if(p>0)if(d=o*l-a,f=o*a-l,u=r*p,d>=0)if(f>=-u)if(f<=u){let _=1/p;d*=_,f*=_,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-u?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=u?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Al).addScaledVector(ao,f),h}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,p=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),p>=0?(r=(t.min.y-f.y)*p,o=(t.max.y-f.y)*p):(r=(t.max.y-f.y)*p,o=(t.min.y-f.y)*p),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,p=a.z,d=t.x-o.x,f=t.y-o.y,h=t.z-o.z,u=e.x-o.x,_=e.y-o.y,g=e.z-o.z,m=n.x-o.x,x=n.y-o.y,M=n.z-o.z,v=Math.abs(l),b=Math.abs(c),S=Math.abs(p),y,T,P,C,I,F,k,E,N,z,D,U;if(v>=b&&v>=S?(P=l,F=d,N=u,U=m,l>=0?(y=c,T=p,C=f,I=h,k=_,E=g,z=x,D=M):(y=p,T=c,C=h,I=f,k=g,E=_,z=M,D=x)):b>=S?(P=c,F=f,N=_,U=x,c>=0?(y=p,T=l,C=h,I=d,k=g,E=u,z=M,D=m):(y=l,T=p,C=d,I=h,k=u,E=g,z=m,D=M)):(P=p,F=h,N=g,U=M,p>=0?(y=l,T=c,C=d,I=f,k=u,E=_,z=m,D=x):(y=c,T=l,C=f,I=d,k=_,E=u,z=x,D=m)),P===0)return null;let W=y/P,O=T/P,V=1/P,ft=C-W*F,vt=I-O*F,J=k-W*N,ot=E-O*N,Mt=z-W*U,Tt=D-O*U,xt=Mt*ot-Tt*J,Vt=ft*Tt-vt*Mt,oe=J*vt-ot*ft;if(s){if(xt<0||Vt<0||oe<0)return null}else if((xt<0||Vt<0||oe<0)&&(xt>0||Vt>0||oe>0))return null;let tt=xt+Vt+oe;if(tt===0)return null;let lt=V*(xt*F+Vt*N+oe*U);return(tt>0?lt<0:lt>0)?null:this.at(lt/tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ws=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yh=new Ce,ki=new Ts,co=new Ti,vh=new H,ho=new H,uo=new H,fo=new H,Rl=new H,po=new H,Mh=new H,mo=new H,rn=class extends tn{constructor(t=new Se,e=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let p=a[l],d=r[l];p!==0&&(Rl.fromBufferAttribute(d,t),o?po.addScaledVector(Rl,p):po.addScaledVector(Rl.sub(e),p))}e.add(po)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(co.containsPoint(ki.origin)===!1&&(ki.intersectSphere(co,vh)===null||ki.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(yh.copy(r).invert(),ki.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,_=f.length;u<_;u++){let g=f[u],m=o[g.materialIndex],x=Math.max(g.start,h.start),M=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let v=x,b=M;v<b;v+=3){let S=a.getX(v),y=a.getX(v+1),T=a.getX(v+2);s=go(this,m,t,n,c,p,d,S,y,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let g=u,m=_;g<m;g+=3){let x=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=go(this,o,t,n,c,p,d,x,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,_=f.length;u<_;u++){let g=f[u],m=o[g.materialIndex],x=Math.max(g.start,h.start),M=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let v=x,b=M;v<b;v+=3){let S=v,y=v+1,T=v+2;s=go(this,m,t,n,c,p,d,S,y,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let g=u,m=_;g<m;g+=3){let x=g,M=g+1,v=g+2;s=go(this,o,t,n,c,p,d,x,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function cf(i,t,e,n,s,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Li,a),l===null)return null;mo.copy(a),mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ho),i.getVertexPosition(l,uo),i.getVertexPosition(c,fo);let p=cf(i,t,e,n,ho,uo,fo,Mh);if(p){let d=new H;bi.getBarycoord(Mh,ho,uo,fo,d),s&&(p.uv=bi.getInterpolatedAttribute(s,a,l,c,d,new pt)),r&&(p.uv1=bi.getInterpolatedAttribute(r,a,l,c,d,new pt)),o&&(p.normal=bi.getInterpolatedAttribute(o,a,l,c,d,new H),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};bi.getNormal(ho,uo,fo,f.normal),p.face=f,p.barycoord=d}return p}var ur=class extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Qe,p=Qe,d,f){super(null,o,a,l,c,p,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hs=new Ce,Sh=new Ce,_o=[],bh=new Yn,hf=new Ce,Js=new rn,Ks=new Ti,fr=class extends rn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),bh.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(bh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Ks.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Sh.multiplyMatrices(n,hs),Js.matrixWorld=Sh,Js.raycast(t,_o);for(let o=0,a=_o.length;o<a;o++){let l=_o[o];l.instanceId=r,l.object=this,e.push(l)}_o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,fa,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new Ti,uf=new pt(.5,.5),xo=new H,Ei=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],p=r[4],d=r[5],f=r[6],h=r[7],u=r[8],_=r[9],g=r[10],m=r[11],x=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,h-p,m-u,b-x).normalize(),s[1].setComponents(c+o,h+p,m+u,b+x).normalize(),s[2].setComponents(c+a,h+d,m+_,b+M).normalize(),s[3].setComponents(c-a,h-d,m-_,b-M).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,h-f,m-g,b-v).normalize();else if(s[4].setComponents(c-l,h-f,m-g,b-v).normalize(),e===Ln)s[5].setComponents(c+l,h+f,m+g,b+v).normalize();else if(e===_s)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=uf.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new Ce,zo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var dr=class extends dn{constructor(t=[],e=Yi,n,s,r,o,a,l,c,p){super(t,e,n,s,r,o,a,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pr=class extends dn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends dn{constructor(t,e,n=Gn,s,r,o,a=Qe,l=Qe,c,p=oi,d=1){if(p!==oi&&p!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mr=class extends li{constructor(t,e=Gn,n=Yi,s,r,o=Qe,a=Qe,l,c=oi){let p={width:t,height:t,depth:1},d=[p,p,p,p,p,p];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},gr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jt=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],p=[],d=[],f=0,h=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,s,o,2),u("x","z","y",1,-1,t,n,-e,s,o,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(d,2));function u(_,g,m,x,M,v,b,S,y,T,P){let C=v/y,I=b/T,F=v/2,k=b/2,E=S/2,N=y+1,z=T+1,D=0,U=0,W=new H;for(let O=0;O<z;O++){let V=O*I-k;for(let ft=0;ft<N;ft++){let vt=ft*C-F;W[_]=vt*x,W[g]=V*M,W[m]=E,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[m]=S>0?1:-1,p.push(W.x,W.y,W.z),d.push(ft/y),d.push(1-O/T),D+=1}}for(let O=0;O<T;O++)for(let V=0;V<y;V++){let ft=f+V+N*O,vt=f+V+N*(O+1),J=f+(V+1)+N*(O+1),ot=f+(V+1)+N*O;l.push(ft,vt,ot),l.push(vt,J,ot),U+=6}a.addGroup(h,U,P),h+=U,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var kt=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let p=[],d=[],f=[],h=[],u=0,_=[],g=n/2,m=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(p),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(h,2));function x(){let v=new H,b=new H,S=0,y=(e-t)/n;for(let T=0;T<=r;T++){let P=[],C=T/r,I=C*(e-t)+t;for(let F=0;F<=s;F++){let k=F/s,E=k*l+a,N=Math.sin(E),z=Math.cos(E);b.x=I*N,b.y=-C*n+g,b.z=I*z,d.push(b.x,b.y,b.z),v.set(N,y,z).normalize(),f.push(v.x,v.y,v.z),h.push(k,1-C),P.push(u++)}_.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let C=_[P][T],I=_[P+1][T],F=_[P+1][T+1],k=_[P][T+1];(t>0||P!==0)&&(p.push(C,I,k),S+=3),(e>0||P!==r-1)&&(p.push(I,F,k),S+=3)}c.addGroup(m,S,0),m+=S}function M(v){let b=u,S=new pt,y=new H,T=0,P=v===!0?t:e,C=v===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*C,0),f.push(0,C,0),h.push(.5,.5),u++;let I=u;for(let F=0;F<=s;F++){let E=F/s*l+a,N=Math.cos(E),z=Math.sin(E);y.x=P*z,y.y=g*C,y.z=P*N,d.push(y.x,y.y,y.z),f.push(0,C,0),S.x=N*.5+.5,S.y=z*.5*C+.5,h.push(S.x,S.y),u++}for(let F=0;F<s;F++){let k=b+F,E=I+F;v===!0?p.push(E,E+1,k):p.push(E+1,E,k),T+=3}c.addGroup(m,T,v===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},An=class i extends kt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let p=n[s],f=n[s+1]-p,h=(o-p)/f;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Ce;for(let h=0;h<=t;h++){let u=h/t;s[h]=this.getTangentAt(u,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,p=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);p<=c&&(c=p,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(fe(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,u))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(fe(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],h*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let p=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*p-h*d+this.aX,c=f*d+h*p+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ko=class extends As{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _c(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,p,d){let f=(o-r)/c-(a-r)/(c+p)+(a-o)/p,h=(a-o)/p-(l-o)/(p+d)+(l-a)/d;f*=p,h*=p,s(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wh=new H,Eh=new H,Cl=new _c,Pl=new _c,Il=new _c,Dn=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,p;this.closed||a>0?c=s[(a-1)%r]:(Eh.subVectors(s[0],s[1]).add(s[0]),c=Eh);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?p=s[(a+2)%r]:(wh.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=wh),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(p),h);_<1e-4&&(_=1),u<1e-4&&(u=_),g<1e-4&&(g=_),Cl.initNonuniformCatmullRom(c.x,d.x,f.x,p.x,u,_,g),Pl.initNonuniformCatmullRom(c.y,d.y,f.y,p.y,u,_,g),Il.initNonuniformCatmullRom(c.z,d.z,f.z,p.z,u,_,g)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(c.x,d.x,f.x,p.x,this.tension),Pl.initCatmullRom(c.y,d.y,f.y,p.y,this.tension),Il.initCatmullRom(c.z,d.z,f.z,p.z,this.tension));return n.set(Cl.calc(l),Pl.calc(l),Il.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ah(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ff(i,t){let e=1-i;return e*e*t}function df(i,t){return 2*(1-i)*i*t}function pf(i,t){return i*i*t}function er(i,t,e,n){return ff(i,t)+df(i,e)+pf(i,n)}function mf(i,t){let e=1-i;return e*e*e*t}function gf(i,t){let e=1-i;return 3*e*e*i*t}function _f(i,t){return 3*(1-i)*i*i*t}function xf(i,t){return i*i*i*t}function nr(i,t,e,n,s){return mf(i,t)+gf(i,e)+_f(i,n)+xf(i,s)}var _r=class extends Rn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends Rn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y),nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xr=class extends Rn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Rn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends Rn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends Rn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y),er(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],p=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ah(a,l.x,c.x,p.x,d.x),Ah(a,l.y,c.y,p.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Dn,CubicBezierCurve:_r,CubicBezierCurve3:Go,EllipseCurve:As,LineCurve:xr,LineCurve3:Vo,QuadraticBezierCurve:yr,QuadraticBezierCurve3:vr,SplineCurve:Mr}),Wo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let p=l[c];n&&n.equals(p)||(e.push(p),n=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ho[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},De=class extends Wo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xr(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yr(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new _r(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+c,e+p,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new As(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zt=class extends De{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new De().fromJSON(s))}return this}};function yf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Tf(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let p=a,d=l;for(let f=e;f<s;f+=e){let h=i[f],u=i[f+1];h<a&&(a=h),u<l&&(l=u),h>p&&(p=h),u>d&&(d=u)}c=Math.max(p-a,d-l),c=c!==0?32767/c:0}return Sr(r,o,e,a,l,c,0),o}function wu(i,t,e,n,s){let r;if(s===Uf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rh(o/n|0,i[o],i[o+1],r);return r&&Rs(r,r.next)&&(Tr(r),r=r.next),r}function Hi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rs(e,e.next)||ke(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Cf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mf(i,n,s,r):vf(i)){t.push(l.i,i.i,c.i),Tr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Sf(Hi(i),t),Sr(i,t,e,n,s,r,2)):o===2&&bf(i,t,e,n,s,r):Sr(Hi(i),t,e,n,s,r,1);break}}}function vf(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,p=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),h=Math.max(a,l,c),u=n.next;for(;u!==t;){if(u.x>=p&&u.x<=f&&u.y>=d&&u.y<=h&&$s(s,a,r,l,o,c,u.x,u.y)&&ke(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Mf(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,p=s.y,d=r.y,f=o.y,h=Math.min(a,l,c),u=Math.min(p,d,f),_=Math.max(a,l,c),g=Math.max(p,d,f),m=Ol(h,u,t,e,n),x=Ol(_,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=x;){if(M.x>=h&&M.x<=_&&M.y>=u&&M.y<=g&&M!==s&&M!==o&&$s(a,p,l,d,c,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=h&&v.x<=_&&v.y>=u&&v.y<=g&&v!==s&&v!==o&&$s(a,p,l,d,c,f,v.x,v.y)&&ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=h&&M.x<=_&&M.y>=u&&M.y<=g&&M!==s&&M!==o&&$s(a,p,l,d,c,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=h&&v.x<=_&&v.y>=u&&v.y<=g&&v!==s&&v!==o&&$s(a,p,l,d,c,f,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Sf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Rs(n,s)&&Au(n,e,e.next,s)&&br(n,s)&&br(s,n)&&(t.push(n.i,e.i,s.i),Tr(e),Tr(e.next),e=i=s),e=e.next}while(e!==i);return Hi(e)}function bf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lf(o,a)){let l=Ru(o,a);o=Hi(o,o.next),l=Hi(l,l.next),Sr(o,t,e,n,s,r,0),Sr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Tf(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=wu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(If(c))}s.sort(wf);for(let r=0;r<s.length;r++)e=Ef(s[r],e);return e}function wf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ef(i,t){let e=Af(i,t);if(!e)return t;let n=Ru(e,i);return Hi(n,n.next),Hi(e,e.next)}function Af(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Rs(i,e))return e;do{if(Rs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,p=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Eu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);br(e,i)&&(d<p||d===p&&(e.x>o.x||e.x===o.x&&Rf(o,e)))&&(o=e,p=d)}e=e.next}while(e!==a);return o}function Rf(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function Cf(i,t,e,n){let s=i;do s.z===0&&(s.z=Ol(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pf(s)}function Pf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ol(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function If(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Eu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $s(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Eu(i,t,e,n,s,r,o,a)}function Lf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Df(i,t)&&(br(i,t)&&br(t,i)&&Nf(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Rs(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rs(i,t){return i.x===t.x&&i.y===t.y}function Au(i,t,e,n){let s=vo(ke(i,t,e)),r=vo(ke(i,t,n)),o=vo(ke(e,n,i)),a=vo(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&yo(i,e,t)||r===0&&yo(i,n,t)||o===0&&yo(e,i,n)||a===0&&yo(e,t,n))}function yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vo(i){return i>0?1:i<0?-1:0}function Df(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Au(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function br(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function Nf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ru(i,t){let e=Bl(i.i,i.x,i.y),n=Bl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rh(i,t,e,n){let s=Bl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zl=class{static triangulate(t,e,n=2){return yf(t,e,n)}},qn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ch(t),Ph(n,t);let o=t.length;e.forEach(Ch);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ph(n,e[l]);let a=zl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ch(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ci=class i extends Se{constructor(t=new zt([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Ff,M,v=!1,b,S,y,T;if(m){M=m.getSpacedPoints(p),v=!0,f=!1;let Y=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(p,Y),S=new H,y=new H,T=new H}f||(g=0,h=0,u=0,_=0);let P=a.extractPoints(c),C=P.shape,I=P.holes;if(!qn.isClockWise(C)){C=C.reverse();for(let Y=0,nt=I.length;Y<nt;Y++){let it=I[Y];qn.isClockWise(it)&&(I[Y]=it.reverse())}}function k(Y){let it=10000000000000001e-36,_t=Y[0];for(let dt=1;dt<=Y.length;dt++){let Ot=dt%Y.length,Dt=Y[Ot],Wt=Dt.x-_t.x,ne=Dt.y-_t.y,ge=Wt*Wt+ne*ne,X=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(_t.x),Math.abs(_t.y)),Ne=it*X*X;if(ge<=Ne){Y.splice(Ot,1),dt--;continue}_t=Dt}}k(C),I.forEach(k);let E=I.length,N=C;for(let Y=0;Y<E;Y++){let nt=I[Y];C=C.concat(nt)}function z(Y,nt,it){return nt||ee("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(nt,it)}let D=C.length;function U(Y,nt,it){let _t,dt,Ot,Dt=Y.x-nt.x,Wt=Y.y-nt.y,ne=it.x-Y.x,ge=it.y-Y.y,X=Dt*Dt+Wt*Wt,Ne=Dt*ge-Wt*ne;if(Math.abs(Ne)>Number.EPSILON){let ce=Math.sqrt(X),we=Math.sqrt(ne*ne+ge*ge),wt=nt.x-Wt/ce,ve=nt.y+Dt/ce,jt=it.x-ge/we,ie=it.y+ne/we,B=((jt-wt)*ge-(ie-ve)*ne)/(Dt*ge-Wt*ne);_t=wt+Dt*B-Y.x,dt=ve+Wt*B-Y.y;let R=_t*_t+dt*dt;if(R<=2)return new pt(_t,dt);Ot=Math.sqrt(R/2)}else{let ce=!1;Dt>Number.EPSILON?ne>Number.EPSILON&&(ce=!0):Dt<-Number.EPSILON?ne<-Number.EPSILON&&(ce=!0):Math.sign(Wt)===Math.sign(ge)&&(ce=!0),ce?(_t=-Wt,dt=Dt,Ot=Math.sqrt(X)):(_t=Dt,dt=Wt,Ot=Math.sqrt(X/2))}return new pt(_t/Ot,dt/Ot)}let W=[];for(let Y=0,nt=N.length,it=nt-1,_t=Y+1;Y<nt;Y++,it++,_t++)it===nt&&(it=0),_t===nt&&(_t=0),W[Y]=U(N[Y],N[it],N[_t]);let O=[],V,ft=W.concat();for(let Y=0,nt=E;Y<nt;Y++){let it=I[Y];V=[];for(let _t=0,dt=it.length,Ot=dt-1,Dt=_t+1;_t<dt;_t++,Ot++,Dt++)Ot===dt&&(Ot=0),Dt===dt&&(Dt=0),V[_t]=U(it[_t],it[Ot],it[Dt]);O.push(V),ft=ft.concat(V)}let vt;if(g===0)vt=qn.triangulateShape(N,I);else{let Y=[],nt=[];for(let it=0;it<g;it++){let _t=it/g,dt=h*Math.cos(_t*Math.PI/2),Ot=u*Math.sin(_t*Math.PI/2)+_;for(let Dt=0,Wt=N.length;Dt<Wt;Dt++){let ne=z(N[Dt],W[Dt],Ot);Vt(ne.x,ne.y,-dt),_t===0&&Y.push(ne)}for(let Dt=0,Wt=E;Dt<Wt;Dt++){let ne=I[Dt];V=O[Dt];let ge=[];for(let X=0,Ne=ne.length;X<Ne;X++){let ce=z(ne[X],V[X],Ot);Vt(ce.x,ce.y,-dt),_t===0&&ge.push(ce)}_t===0&&nt.push(ge)}}vt=qn.triangulateShape(Y,nt)}let J=vt.length,ot=u+_;for(let Y=0;Y<D;Y++){let nt=f?z(C[Y],ft[Y],ot):C[Y];v?(y.copy(b.normals[0]).multiplyScalar(nt.x),S.copy(b.binormals[0]).multiplyScalar(nt.y),T.copy(M[0]).add(y).add(S),Vt(T.x,T.y,T.z)):Vt(nt.x,nt.y,0)}for(let Y=1;Y<=p;Y++)for(let nt=0;nt<D;nt++){let it=f?z(C[nt],ft[nt],ot):C[nt];v?(y.copy(b.normals[Y]).multiplyScalar(it.x),S.copy(b.binormals[Y]).multiplyScalar(it.y),T.copy(M[Y]).add(y).add(S),Vt(T.x,T.y,T.z)):Vt(it.x,it.y,d/p*Y)}for(let Y=g-1;Y>=0;Y--){let nt=Y/g,it=h*Math.cos(nt*Math.PI/2),_t=u*Math.sin(nt*Math.PI/2)+_;for(let dt=0,Ot=N.length;dt<Ot;dt++){let Dt=z(N[dt],W[dt],_t);Vt(Dt.x,Dt.y,d+it)}for(let dt=0,Ot=I.length;dt<Ot;dt++){let Dt=I[dt];V=O[dt];for(let Wt=0,ne=Dt.length;Wt<ne;Wt++){let ge=z(Dt[Wt],V[Wt],_t);v?Vt(ge.x,ge.y+M[p-1].y,M[p-1].x+it):Vt(ge.x,ge.y,d+it)}}}Mt(),Tt();function Mt(){let Y=s.length/3;if(f){let nt=0,it=D*nt;for(let _t=0;_t<J;_t++){let dt=vt[_t];oe(dt[2]+it,dt[1]+it,dt[0]+it)}nt=p+g*2,it=D*nt;for(let _t=0;_t<J;_t++){let dt=vt[_t];oe(dt[0]+it,dt[1]+it,dt[2]+it)}}else{for(let nt=0;nt<J;nt++){let it=vt[nt];oe(it[2],it[1],it[0])}for(let nt=0;nt<J;nt++){let it=vt[nt];oe(it[0]+D*p,it[1]+D*p,it[2]+D*p)}}n.addGroup(Y,s.length/3-Y,0)}function Tt(){let Y=s.length/3,nt=0;xt(N,nt),nt+=N.length;for(let it=0,_t=I.length;it<_t;it++){let dt=I[it];xt(dt,nt),nt+=dt.length}n.addGroup(Y,s.length/3-Y,1)}function xt(Y,nt){let it=Y.length;for(;--it>=0;){let _t=it,dt=it-1;dt<0&&(dt=Y.length-1);for(let Ot=0,Dt=p+g*2;Ot<Dt;Ot++){let Wt=D*Ot,ne=D*(Ot+1),ge=nt+_t+Wt,X=nt+dt+Wt,Ne=nt+dt+ne,ce=nt+_t+ne;tt(ge,X,Ne,ce)}}}function Vt(Y,nt,it){l.push(Y),l.push(nt),l.push(it)}function oe(Y,nt,it){lt(Y),lt(nt),lt(it);let _t=s.length/3,dt=x.generateTopUV(n,s,_t-3,_t-2,_t-1);gt(dt[0]),gt(dt[1]),gt(dt[2])}function tt(Y,nt,it,_t){lt(Y),lt(nt),lt(_t),lt(nt),lt(it),lt(_t);let dt=s.length/3,Ot=x.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);gt(Ot[0]),gt(Ot[1]),gt(Ot[3]),gt(Ot[1]),gt(Ot[2]),gt(Ot[3])}function lt(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function gt(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Of(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ho[s.type]().fromJSON(s)),new i(n,t.options)}},Ff={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],p=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,p)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],p=t[n*3+1],d=t[n*3+2],f=t[s*3],h=t[s*3+1],u=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-p)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-d),new pt(f,1-u),new pt(_,1-m)]:[new pt(a,1-l),new pt(p,1-d),new pt(h,1-u),new pt(g,1-m)]}};function Of(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cs=class i extends Se{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],p=1/e,d=new H,f=new pt,h=new H,u=new H,_=new H,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,h.x=m*1,h.y=-g,h.z=m*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,h.x=m*1,h.y=-g,h.z=m*0,u.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(u)}for(let x=0;x<=e;x++){let M=n+x*p*s,v=Math.sin(M),b=Math.cos(M);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*v,d.y=t[S].y,d.z=t[S].x*b,o.push(d.x,d.y,d.z),f.x=x/e,f.y=S/(t.length-1),a.push(f.x,f.y);let y=l[3*S+0]*v,T=l[3*S+1],P=l[3*S+0]*b;c.push(y,T,P)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){let v=M+x*t.length,b=v,S=v+t.length,y=v+t.length+1,T=v+1;r.push(b,S,T),r.push(y,T,S)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var hi=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,p=l+1,d=t/a,f=e/l,h=[],u=[],_=[],g=[];for(let m=0;m<p;m++){let x=m*f-o;for(let M=0;M<c;M++){let v=M*d-r;u.push(v,-x,0),_.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let M=x+c*m,v=x+c*(m+1),b=x+1+c*(m+1),S=x+1+c*m;h.push(M,v,S),h.push(v,b,S)}this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fe=class i extends Se{constructor(t=new zt([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let p=0;p<t.length;p++)c(t[p]),this.addGroup(a,l,p),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function c(p){let d=s.length/3,f=p.extractPoints(e),h=f.shape,u=f.holes;qn.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,m=u.length;g<m;g++){let x=u[g];qn.isClockWise(x)===!0&&(u[g]=x.reverse())}let _=qn.triangulateShape(h,u);for(let g=0,m=u.length;g<m;g++){let x=u[g];h=h.concat(x)}for(let g=0,m=h.length;g<m;g++){let x=h[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,m=_.length;g<m;g++){let x=_[g],M=x[0]+d,v=x[1]+d,b=x[2]+d;n.push(M,v,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Bf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Bf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ge=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,p=[],d=new H,f=new H,h=[],u=[],_=[],g=[];for(let m=0;m<=n;m++){let x=[],M=m/n,v=o+M*a,b=t*Math.cos(v),S=Math.sqrt(t*t-b*b),y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let P=T/e,C=s+P*r;d.x=-S*Math.cos(C),d.y=b,d.z=S*Math.sin(C),u.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(P+y,1-M),x.push(c++)}p.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let M=p[m][x+1],v=p[m][x],b=p[m+1][x],S=p[m+1][x+1];(m!==0||o>0)&&h.push(M,v,S),(m!==n-1||l<Math.PI)&&h.push(v,b,S)}this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var He=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],p=[],d=[],f=new H,h=new H,u=new H;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let m=0;m<=s;m++){let x=m/s*r;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),c.push(h.x,h.y,h.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),u.subVectors(h,f).normalize(),p.push(u.x,u.y,u.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,M=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(m,x,v),l.push(x,M,v)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ps=class i extends Se{constructor(t=new vr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new pt,p=new H,d=[],f=[],h=[],u=[];_(),this.setIndex(u),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(h,2));function _(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),x(),m()}function g(M){p=t.getPointAt(M/e,p);let v=o.normals[M],b=o.binormals[M];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,T=Math.sin(y),P=-Math.cos(y);l.x=P*v.x+T*b.x,l.y=P*v.y+T*b.y,l.z=P*v.z+T*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=p.x+n*l.x,a.y=p.y+n*l.y,a.z=p.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let b=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),y=(s+1)*M+v,T=(s+1)*(M-1)+v;u.push(b,S,T),u.push(S,y,T)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ho[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ih(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ih(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Ih(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Cu={clone:Ki,merge:mn},kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xo=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qo=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ul:r=t,a=2*e-n;break;case Fl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:o=t,l=2*n-e;break;case Fl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,p=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,u=(n-e)/(s-e),_=u*u,g=_*u,m=-f*g+2*f*_-f*u,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*u+1,M=(-1-h)*g+(1.5+h)*_+.5*u,v=h*g-h*_;for(let b=0;b!==a;++b)r[b]=m*o[p+b]+x*o[c+b]+M*o[l+b]+v*o[d+b];return r}},Jo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=(n-e)/(s-e),d=1-p;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*p;return r}},Ko=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$o=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=this.inTangents,d=this.outTangents;if(!p||!d){let u=(n-e)/(s-e),_=1-u;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*u;return r}let f=a*2,h=t-1;for(let u=0;u!==a;++u){let _=o[c+u],g=o[l+u],m=h*f+u*2,x=d[m],M=d[m+1],v=t*f+u*2,b=p[v],S=p[v+1],y=Hf(n,e,x,b,s);r[u]=Pu(y,_,M,S,g)}return r}};function Pu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Pu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Vf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=us(e,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:us(t.times,Array),values:us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mo(t.settings)&&(n.settings={inTangents:us(t.settings.inTangents,Array),outTangents:us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break;case Dl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mo(this.settings)&&(Lh(this.settings.inTangents,t),Lh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mo(this.settings)&&(Dh(this.settings.inTangents,t),Dh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&P0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],p=t[a+1];if(c!==p&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,h=d+n;for(let u=0;u!==n;++u){let _=e[d+u];if(_!==e[f+u]||_!==e[h+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let h=0;h!==n;++h)e[f+h]=e[d+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Uo;var Ri=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ir;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="color";var Qo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="number";var ta=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let p=c+a;c!==p;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},wr=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ir;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ea.prototype.ValueTypeName="vector";var Eo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Nh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Nh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var na=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,d){return c.push(p,d),this},this.removeHandler=function(p){let d=c.indexOf(p);return d!==-1&&c.splice(d,2),this},this.getHandler=function(p){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],u=c[d+1];if(h.global&&(h.lastIndex=0),h.test(p))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Iu=new na,Is=class{constructor(t){this.manager=t!==void 0?t:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Is.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=new WeakMap,ia=class extends Is{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Eo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=fs.get(o);d===void 0&&(d=[],fs.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=xs("img");function l(){p(),e&&e(this);let d=fs.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}fs.delete(this),r.manager.itemEnd(t)}function c(d){p(),s&&s(d),Eo.remove(`image:${t}`);let f=fs.get(this)||[];for(let h=0;h<f.length;h++){let u=f[h];u.onError&&u.onError(d)}fs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function p(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Eo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Er=class extends Is{constructor(t){super(t)}load(t,e,n,s){let r=new dn,o=new ia(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ar=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rr=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ll=new Ce,Uh=new H,Fh=new H,sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uh),Fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===_s||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},So=new H,bo=new wn,Wn=new H,Cr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,bo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(So,bo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new H,Oh=new pt,Bh=new pt,_n=class extends Cr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Oh,Bh),e.subVectors(Bh,Oh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pr=class extends Cr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,l=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kl=class extends sa{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ds=-90,ps=1,Ls=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ds,ps,t,e);s.layers=this.layers,this.add(s);let r=new _n(ds,ps,t,e);r.layers=this.layers,this.add(r);let o=new _n(ds,ps,t,e);o.layers=this.layers,this.add(o);let a=new _n(ds,ps,t,e);a.layers=this.layers,this.add(a);let l=new _n(ds,ps,t,e);l.layers=this.layers,this.add(l);let c=new _n(ds,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,p]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(d,f,h),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},ra=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yc="\\[\\]\\.:\\/",Wf=new RegExp("["+yc+"]","g"),vc="[^"+yc+"]",Xf="[^"+yc.replace("\\.","")+"]",qf=/((?:WC+[\/:])*)/.source.replace("WC",vc),Yf=/(WCOD+)?/.source.replace("WCOD",Xf),Zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),Kf=new RegExp("^"+qf+Yf+Zf+Jf+"$"),$f=["material","materials","bones","map"],Gl=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wf,"")}static parseTrackName(t){let e=Kf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Gl;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z3=new Float32Array(1);var Ds=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Lr=class extends kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Mc(i,t,e,n){let s=jf(n);switch(e){case ac:return i*t;case fa:return i*t/s.components*s.byteLength;case da:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case pa:return i*t*2/s.components*s.byteLength;case lc:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case ma:return i*t*4/s.components*s.byteLength;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:case ya:return Math.max(i,16)*Math.max(t,8)/4;case ga:case xa:return Math.max(i,8)*Math.max(t,8)/2;case va:case Ma:case ba:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case zr:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ka:case Ga:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ha:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kr:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jf(i){switch(i){case yn:case ic:return{byteLength:1,components:1};case Os:case sc:case Vn:return{byteLength:2,components:1};case ha:case ua:return{byteLength:2,components:4};case Gn:case ca:case Un:return{byteLength:4,components:1};case rc:case oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rd(i){let t=new WeakMap;function e(a,l){let c=a.array,p=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,p),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let p=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,p);else{d.sort((h,u)=>h.start-u.start);let f=0;for(let h=1;h<d.length;h++){let u=d[f],_=d[h];_.start<=u.start+u.count+1?u.count=Math.max(u.count,_.start+_.count-u.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,u=d.length;h<u;h++){let _=d[h];i.bufferSubData(c,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var od=`#ifdef USE_ALPHAHASH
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
}`,pe={alphahash_fragment:od,alphahash_pars_fragment:ad,alphamap_fragment:ld,alphamap_pars_fragment:cd,alphatest_fragment:hd,alphatest_pars_fragment:ud,aomap_fragment:fd,aomap_pars_fragment:dd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:_d,bsdfs:xd,iridescence_fragment:yd,bumpmap_pars_fragment:vd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Td,color_fragment:wd,color_pars_fragment:Ed,color_pars_vertex:Ad,color_vertex:Rd,common:Cd,defaultnormal_vertex:Pd,displacementmap_pars_vertex:Id,displacementmap_vertex:Ld,emissivemap_fragment:Dd,emissivemap_pars_fragment:Nd,colorspace_fragment:Ud,colorspace_pars_fragment:Fd,envmap_fragment:Od,envmap_common_pars_fragment:Bd,envmap_pars_fragment:zd,envmap_pars_vertex:kd,envmap_physical_pars_fragment:$d,envmap_vertex:Gd,fog_vertex:Vd,fog_pars_vertex:Hd,fog_fragment:Wd,fog_pars_fragment:Xd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Yd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:Kd,lights_toon_fragment:jd,lights_toon_pars_fragment:Qd,lights_phong_fragment:t1,lights_phong_pars_fragment:e1,lights_physical_fragment:n1,lights_physical_pars_fragment:i1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:o1,lightprobes_pars_fragment:a1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:c1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:u1,map_fragment:f1,map_pars_fragment:d1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:_1,morphinstance_vertex:x1,morphcolor_vertex:y1,morphnormal_vertex:v1,morphtarget_pars_vertex:M1,morphtarget_vertex:S1,normal_fragment_begin:b1,normal_fragment_maps:T1,normal_pars_fragment:w1,normal_pars_vertex:E1,normal_vertex:A1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:L1,opaque_fragment:D1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:F1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:V1,shadowmap_vertex:H1,shadowmask_pars_fragment:W1,skinbase_vertex:X1,skinning_pars_vertex:q1,skinning_vertex:Y1,skinnormal_vertex:Z1,specularmap_fragment:J1,specularmap_pars_fragment:K1,tonemapping_fragment:$1,tonemapping_pars_fragment:j1,transmission_fragment:Q1,transmission_pars_fragment:tp,uv_pars_fragment:ep,uv_pars_vertex:np,uv_vertex:ip,worldpos_vertex:sp,background_vert:rp,background_frag:op,backgroundCube_vert:ap,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:up,depth_frag:fp,distance_vert:dp,distance_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:_p,linedashed_frag:xp,meshbasic_vert:yp,meshbasic_frag:vp,meshlambert_vert:Mp,meshlambert_frag:Sp,meshmatcap_vert:bp,meshmatcap_frag:Tp,meshnormal_vert:wp,meshnormal_frag:Ep,meshphong_vert:Ap,meshphong_frag:Rp,meshphysical_vert:Cp,meshphysical_frag:Pp,meshtoon_vert:Ip,meshtoon_frag:Lp,points_vert:Dp,points_frag:Np,shadow_vert:Up,shadow_frag:Fp,sprite_vert:Op,sprite_frag:Bp},Ft={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Kn={basic:{uniforms:mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:mn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:mn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:mn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:mn([Ft.points,Ft.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:mn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:mn([Ft.common,Ft.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:mn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:mn([Ft.sprite,Ft.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:mn([Ft.common,Ft.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:mn([Ft.lights,Ft.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Kn.physical={uniforms:mn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Ya={r:0,b:0,g:0},zp=new Ce,t0=new se;t0.set(-1,0,0,0,1,0,0,0,1);function kp(i,t,e,n,s,r){let o=new te(0),a=s===!0?0:1,l,c,p=null,d=0,f=null;function h(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let v=x.backgroundBlurriness>0;M=t.get(M,v)}return M}function u(x){let M=!1,v=h(x);v===null?g(o,a):v&&v.isColor&&(g(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,M){let v=h(M);v&&v.isCubeTexture?(c===void 0&&(c=new rn(new Jt(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Ki(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(t0),c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ee,(p!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,p=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new rn(new hi(2,2),new Nn({name:"BackgroundMaterial",uniforms:Ki(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ee,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(p!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,p=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,M){x.getRGB(Ya,xc(i)),e.buffers.color.setClear(Ya.r,Ya.g,Ya.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:u,addToRenderList:_,dispose:m}}function Gp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,F,k,E,N){let z=!1,D=d(I,E,k,F);r!==D&&(r=D,c(r.object)),z=h(I,E,k,N),z&&u(I,E,k,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(I,F,k,E),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function p(I){return i.deleteVertexArray(I)}function d(I,F,k,E){let N=E.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let D=I.isInstancedMesh===!0?I.id:0,U=z[D];U===void 0&&(U={},z[D]=U);let W=U[k.id];W===void 0&&(W={},U[k.id]=W);let O=W[N];return O===void 0&&(O=f(l()),W[N]=O),O}function f(I){let F=[],k=[],E=[];for(let N=0;N<e;N++)F[N]=0,k[N]=0,E[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:E,object:I,attributes:{},index:null}}function h(I,F,k,E){let N=r.attributes,z=F.attributes,D=0,U=k.getAttributes();for(let W in U)if(U[W].location>=0){let V=N[W],ft=z[W];if(ft===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ft=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ft=I.instanceColor)),V===void 0||V.attribute!==ft||ft&&V.data!==ft.data)return!0;D++}return r.attributesNum!==D||r.index!==E}function u(I,F,k,E){let N={},z=F.attributes,D=0,U=k.getAttributes();for(let W in U)if(U[W].location>=0){let V=z[W];V===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(V=I.instanceColor));let ft={};ft.attribute=V,V&&V.data&&(ft.data=V.data),N[W]=ft,D++}r.attributes=N,r.attributesNum=D,r.index=E}function _(){let I=r.newAttributes;for(let F=0,k=I.length;F<k;F++)I[F]=0}function g(I){m(I,0)}function m(I,F){let k=r.newAttributes,E=r.enabledAttributes,N=r.attributeDivisors;k[I]=1,E[I]===0&&(i.enableVertexAttribArray(I),E[I]=1),N[I]!==F&&(i.vertexAttribDivisor(I,F),N[I]=F)}function x(){let I=r.newAttributes,F=r.enabledAttributes;for(let k=0,E=F.length;k<E;k++)F[k]!==I[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function M(I,F,k,E,N,z,D){D===!0?i.vertexAttribIPointer(I,F,k,N,z):i.vertexAttribPointer(I,F,k,E,N,z)}function v(I,F,k,E){_();let N=E.attributes,z=k.getAttributes(),D=F.defaultAttributeValues;for(let U in z){let W=z[U];if(W.location>=0){let O=N[U];if(O===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),O!==void 0){let V=O.normalized,ft=O.itemSize,vt=t.get(O);if(vt===void 0)continue;let J=vt.buffer,ot=vt.type,Mt=vt.bytesPerElement,Tt=ot===i.INT||ot===i.UNSIGNED_INT||O.gpuType===ca;if(O.isInterleavedBufferAttribute){let xt=O.data,Vt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,oe=O.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let tt=0;tt<W.locationSize;tt++)m(W.location+tt,xt.meshPerAttribute);I.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let tt=0;tt<W.locationSize;tt++)g(W.location+tt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let tt=0;tt<W.locationSize;tt++)M(W.location+tt,ft/W.locationSize,ot,V,Vt*Mt,(oe+ft/W.locationSize*tt)*Mt,Tt)}else{if(O.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt,O.meshPerAttribute);I.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xt=0;xt<W.locationSize;xt++)M(W.location+xt,ft/W.locationSize,ot,V,ft*Mt,ft/W.locationSize*xt*Mt,Tt)}}else if(D!==void 0){let V=D[U];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(W.location,V);break;case 3:i.vertexAttrib3fv(W.location,V);break;case 4:i.vertexAttrib4fv(W.location,V);break;default:i.vertexAttrib1fv(W.location,V)}}}}x()}function b(){P();for(let I in n){let F=n[I];for(let k in F){let E=F[k];for(let N in E){let z=E[N];for(let D in z)p(z[D].object),delete z[D];delete E[N]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let k in F){let E=F[k];for(let N in E){let z=E[N];for(let D in z)p(z[D].object),delete z[D];delete E[N]}}delete n[I.id]}function y(I){for(let F in n){let k=n[F];for(let E in k){let N=k[E];if(N[I.id]===void 0)continue;let z=N[I.id];for(let D in z)p(z[D].object),delete z[D];delete N[I.id]}}}function T(I){for(let F in n){let k=n[F],E=I.isInstancedMesh===!0?I.id:0,N=k[E];if(N!==void 0){for(let z in N){let D=N[z];for(let U in D)p(D[U].object),delete D[U];delete N[z]}delete k[E],Object.keys(k).length===0&&delete n[F]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Vp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,p){p!==0&&(i.drawArraysInstanced(n,l,c,p),e.update(c,n,p))}function a(l,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,p);let f=0;for(let h=0;h<p;h++)f+=c[h];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Hn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let T=y===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==yn&&y!==Un&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=l(c);p!==c&&(Qt("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:S}}function Wp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||s;return s=f,n=d.length,h},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=p(d,f,0)},this.setState=function(d,f,h){let u=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||u===null||u.length===0||r&&!g)r?p(null):c();else{let x=r?0:n,M=x*4,v=m.clippingState||null;l.value=v,v=p(u,f,M,h);for(let b=0;b!==M;++b)v[b]=e[b];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(d,f,h,u){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,u!==!0||g===null){let m=h+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=h;M!==_;++M,v+=4)o.copy(d[M]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Hr=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jt(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Xi});r.uniforms.tEquirect.value=e;let o=new rn(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=xn),new Ls(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Lu=256,Xp=3,qp=20,e0=256,n0=16,Yp=3,Zp=new H,Jp=new te,zs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new rn(new Jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zp}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,u=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Jp));let g=new Ls(n,s,p);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=u,t.background=_,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lu,mc(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===Fs?this._setSize(t.image.length===0?Lu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Du(t,!1,!1),n=Math.log2(t)-Xp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Du(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Yi||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kp(),this._integrationMaterial=$p());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/n0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Yp)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(e0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Du(i,t,e){return new Hr(i,{minFilter:ui,generateMipmaps:t,type:Vn,colorSpace:sr,depthBuffer:e})}function Wr(i,t,e){return new Nn({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:on,blending:Xi,depthTest:!1,depthWrite:!1})}function Kp(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function $p(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n0}},`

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
	`)}function jp(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Nu(){return Wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(){return Wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===oa||h===aa)if(t.has(f)){let u=t.get(f).texture;return a(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let _=new Hr(u.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,u=h===oa||h===aa,_=h===Yi||h===Fs;if(u||_){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new zs(i)),g=u?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return u&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new zs(i)),g=u?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",p),g.texture):null}}}return f}function a(f,h){return h===oa?f.mapping=Yi:h===aa&&(f.mapping=Fs),f}function l(f){let h=0,u=6;for(let _=0;_<u;_++)f[_]!==void 0&&h++;return h===u}function c(f){let h=f.target;h.removeEventListener("dispose",c);let u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function p(f){let h=f.target;h.removeEventListener("dispose",p);let u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function tm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&js("WebGLRenderer: "+n+" extension not supported."),s}}}function em(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let _=r.get(u);_&&(t.remove(_),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function p(u){let _=u.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function d(u){let _=u.index,g=u.attributes.position,m=0;if(g===void 0)return;let x=_!==null?_.array.length:g.array.length/3-1,M=g.count>=65535?hr:cr,v=new M(Math.ceil(x/3)*6,1),b=v.array;if(_!==null){let y=_.array;m=_.version;for(let T=0,P=0;T<x;T+=3){let C=y[T+0],I=y[T+1],F=y[T+2];b[P++]=C,b[P++]=I,b[P++]=I,b[P++]=F,b[P++]=F,b[P++]=C}}else{m=g.version;for(let y=0,T=0;y<x;y+=3){let P=y+0,C=y+1,I=y+2;b[T++]=P,b[T++]=C,b[T++]=C,b[T++]=I,b[T++]=I,b[T++]=P}}v.version=m;let S=r.get(u);S&&t.remove(S),r.set(u,v)}function f(u){let _=r.get(u);if(_){let g=u.index;g!==null&&_.version<g.version&&d(u)}else d(u);return r.get(u)}function h(){for(let u in s){let _=s[u].deref();_!==void 0&&l(_)}}return{get:c,update:p,getWireframeAttribute:f,dispose:h}}function nm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,d*o,h),e.update(f,n,h))}function p(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let _=0;for(let g=0;g<h;g++)_+=f[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=p}function im(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sm(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=p!==void 0?p.length:0,f=n.get(a);if(f===void 0||f.count!==d){let P=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;h===!0&&(M=1),u===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*b*4*d),y=new or(S,v,b,d);y.type=Un,y.needsUpdate=!0;let T=M*4;for(let C=0;C<d;C++){let I=g[C],F=m[C],k=x[C],E=v*b*4*C;for(let N=0;N<I.count;N++){let z=N*T;h===!0&&(s.fromBufferAttribute(I,N),S[E+z+0]=s.x,S[E+z+1]=s.y,S[E+z+2]=s.z,S[E+z+3]=0),u===!0&&(s.fromBufferAttribute(F,N),S[E+z+4]=s.x,S[E+z+5]=s.y,S[E+z+6]=s.z,S[E+z+7]=0),_===!0&&(s.fromBufferAttribute(k,N),S[E+z+8]=s.x,S[E+z+9]=s.y,S[E+z+10]=s.z,S[E+z+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:y,size:new pt(v,b)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let u=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rm(i,t,e,n,s){let r=new WeakMap;function o(c){let p=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==p&&(t.update(f),r.set(f,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==p&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==p&&(h.update(),r.set(h,p))}return f}function a(){r=new WeakMap}function l(c){let p=c.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:a}}var om={[Kl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[Dr]:"ACES_FILMIC_TONE_MAPPING",[tc]:"AGX_TONE_MAPPING",[ec]:"NEUTRAL_TONE_MAPPING",[Ql]:"CUSTOM_TONE_MAPPING"};function am(i,t,e,n,s,r){let o=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,p=new Se;p.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new $t([0,2,0,0,2,0],2));let d=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new rn(p,d),h=new Pr(-1,1,1,-1,0,1),u=null,_=null,g=!1,m,x=null,M=[],v=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(b,S)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,y=o.height;M.length>0&&a===null&&(a=new En(S,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new En(S,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(P=>P.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new li(S,y),r===!0&&(c.format=fi,c.type=Zi)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let P=0;P<M.length;P++){let C=M[P];C.setSize&&C.setSize(S,y),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,S){if(g||b.toneMapping===Zn&&M.length===0)return!1;if(x=S,S!==null){let y=S.width,T=S.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return v===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Zn,!0},this.hasRenderPass=function(){return v},this.end=function(b,S){b.toneMapping=m,g=!0;let y=o,T=a;for(let P=0;P<M.length;P++){let C=M[P];C.enabled!==!1&&(C.render(b,T,y,S),C.needsSwap!==!1&&(y=T,T=T===a?l:a))}if(u!==b.outputColorSpace||_!==b.toneMapping){u=b.outputColorSpace,_=b.toneMapping,d.defines={},ye.getTransfer(u)===Ee&&(d.defines.SRGB_TRANSFER="");let P=om[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(x),b.render(f,h),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),p.dispose(),d.dispose()}}var i0=new dn,s0=new li(1,1),r0=new mr(1),o0=new or,a0=new Bo,l0=new dr,Fu=[],Ou=[],Bu=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ka(i,t){let e=Ou[t];e===void 0&&(e=new Int32Array(t),Ou[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),Ye(e,n)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),Ye(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Bu.set(n),i.uniformMatrix4fv(this.addr,!1,Bu),Ye(e,n)}}function mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function $a(i){return i.version===0&&(i.compareFunction=uc,i.needsUpdate=!0),i}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$a(s0):r=i0,e.setTexture2D(t||r,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||a0,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$a(r0):r=l0,e.setTextureCube(t||r,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||o0,s)}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return ym;case 36294:return vm;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Em}}function Rm(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){let e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function Pm(i,t){let e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function Im(i,t){let e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){let e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){let e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nm(i,t){let e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Um(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Bm(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function km(i,t){i.uniform2uiv(this.addr,t)}function Gm(i,t){i.uniform3uiv(this.addr,t)}function Vm(i,t){i.uniform4uiv(this.addr,t)}function Hm(i,t,e){let n=this.cache,s=t.length,r=Ka(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$a(s0):o=i0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Wm(i,t,e){let n=this.cache,s=t.length,r=Ka(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||a0,r[o])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Ka(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$a(r0):o=l0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qm(i,t,e){let n=this.cache,s=t.length,r=Ka(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||o0,r[o])}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return km;case 36295:return Gm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}},wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Gu(i,t){i.seq.push(t),i.map[t.id]=t}function Zm(i,t,e){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),o=Sc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gu(e,c===void 0?new Tc(a,i,t):new wc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ec(a),Gu(e,d)),e=d}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Zm(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jm=37297,Km=0;function $m(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hu=new se;function jm(i){ye._getMatrix(Hu,ye.workingColorSpace,i);let t=`mat3( ${Hu.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case rr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$m(i.getShaderSource(t),a)}else return r}function Qm(i,t){let e=jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t2={[Kl]:"Linear",[$l]:"Reinhard",[jl]:"Cineon",[Dr]:"ACESFilmic",[tc]:"AgX",[ec]:"Neutral",[Ql]:"Custom"};function e2(i,t){let e=t2[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Za=new H;function n2(){ye.getLuminanceCoefficients(Za);let i=Za.x.toFixed(4),t=Za.y.toFixed(4),e=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function s2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Vr(i){return i!==""}function Xu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(o2,a2)}function a2(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ac(e)}var l2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(i){return i.replace(l2,c2)}function c2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var h2={[Wi]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function u2(i){return h2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f2={[Fs]:"ENVMAP_MODE_REFRACTION"};function d2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p2={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[ou]:"ENVMAP_BLENDING_MIX",[au]:"ENVMAP_BLENDING_ADD"};function m2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p2[i.combine]||"ENVMAP_BLENDING_NONE"}function g2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=u2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=d2(e),d=m2(e),f=i2(e),h=s2(r),u=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Vr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Vr).join(`
`),g.length>0&&(g+=`
`)):(_=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),g=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?pe.tonemapping_pars_fragment:"",e.toneMapping!==Zn?e2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),n2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),o=Ac(o),o=Xu(o,e),o=qu(o,e),a=Ac(a),a=Xu(a,e),a=qu(a,e),o=Yu(o),a=Yu(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+_+o,M=m+g+a,v=Vu(s,s.VERTEX_SHADER,x),b=Vu(s,s.FRAGMENT_SHADER,M);s.attachShader(u,v),s.attachShader(u,b),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function S(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(u)||"",F=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(b)||"",E=I.trim(),N=F.trim(),z=k.trim(),D=!0,U=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,v,b);else{let W=Wu(s,v,"vertex"),O=Wu(s,b,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+W+`
`+O)}else E!==""?Qt("WebGLProgram: Program Info Log:",E):(N===""||z==="")&&(U=!1);U&&(C.diagnostics={runnable:D,programLog:E,vertexShader:{log:N,prefix:_},fragmentShader:{log:z,prefix:g}})}s.deleteShader(v),s.deleteShader(b),y=new Bs(s,u),T=r2(s,u)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(u,Jm)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=v,this.fragmentShader=b,this}var _2=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=_2++,this.code=t,this.usedTimes=0}};function x2(i){return i===Di||i===zr||i===kr}function y2(i,t,e,n,s,r){let o=new ar,a=new Rc,l=new Set,c=[],p=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return l.add(y),y===0?"uv":`uv${y}`}function u(y,T,P,C,I,F){let k=C.fog,E=I.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=t.get(y.envMap||N,z),U=f[y.type],W=n.precision;y.precision!==null&&(W=n.getMaxPrecision(y.precision),W!==y.precision&&Qt("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let O=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,V=O!==void 0?O.length:0,ft=0;E.morphAttributes.position!==void 0&&(ft=1),E.morphAttributes.normal!==void 0&&(ft=2),E.morphAttributes.color!==void 0&&(ft=3);let vt,J,ot,Mt;if(U){let Ut=Kn[U];vt=Ut.vertexShader,J=Ut.fragmentShader}else{vt=y.vertexShader,J=y.fragmentShader;let Ut=a.getVertexShaderStage(y),Ae=a.getFragmentShaderStage(y);a.update(y,Ut,Ae),ot=Ut.id,Mt=Ae.id}let Tt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Vt=I.isInstancedMesh===!0,oe=I.isBatchedMesh===!0,tt=!!y.map,lt=!!y.matcap,gt=!!D,Y=gt&&D.isPMREMTexture===!0,nt=!!y.aoMap,it=!!y.lightMap,_t=!!y.bumpMap&&y.wireframe===!1,dt=!!y.normalMap,Ot=!!y.displacementMap,Dt=!!y.emissiveMap,Wt=!!y.metalnessMap,ne=!!y.roughnessMap,ge=y.anisotropy>0,X=y.clearcoat>0,Ne=y.diffuseRoughness>0,ce=y.dispersion>0,we=y.retroreflectivity>0,wt=y.iridescence>0,ve=y.sheen>0,jt=y.transmission>0,ie=ge&&!!y.anisotropyMap,B=X&&!!y.clearcoatMap,R=X&&!!y.clearcoatNormalMap,j=X&&!!y.clearcoatRoughnessMap,yt=Ne&&!!y.diffuseRoughnessMap,ut=wt&&!!y.iridescenceMap,Et=wt&&!!y.iridescenceThicknessMap,It=ve&&!!y.sheenColorMap,rt=ve&&!!y.sheenRoughnessMap,at=!!y.specularMap,Rt=!!y.specularColorMap,G=!!y.specularIntensityMap,ct=jt&&!!y.transmissionMap,st=jt&&!!y.thicknessMap,Ct=!!y.gradientMap,bt=!!y.alphaMap,At=y.alphaTest>0,Zt=!!y.alphaHash,de=!!y.extensions,St=Zn;y.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(St=i.toneMapping);let Kt=Y?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,ue={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:vt,fragmentShader:J,defines:y.defines,customVertexShaderID:ot,customFragmentShaderID:Mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:oe,batchingColor:oe&&I._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&I.instanceColor!==null,instancingMorph:Vt&&I.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:tt,matcap:lt,envMap:gt,envMapMode:gt&&D.mapping,envMapPMREM:Y,envMapMaxLod:Y?Kt.length-1:null,envMapSize:Y?Kt[0].width:null,aoMap:nt,lightMap:it,bumpMap:_t,normalMap:dt,displacementMap:Ot,emissiveMap:Dt,normalMapObjectSpace:dt&&y.normalMapType===hu,normalMapTangentSpace:dt&&y.normalMapType===qa,packedNormalMap:dt&&y.normalMapType===qa&&x2(y.normalMap.format),metalnessMap:Wt,roughnessMap:ne,anisotropy:ge,anisotropyMap:ie,clearcoat:X,clearcoatMap:B,clearcoatNormalMap:R,clearcoatRoughnessMap:j,diffuseRoughness:Ne,diffuseRoughnessMap:yt,dispersion:ce,retroreflection:we,iridescence:wt,iridescenceMap:ut,iridescenceThicknessMap:Et,sheen:ve,sheenColorMap:It,sheenRoughnessMap:rt,specularMap:at,specularColorMap:Rt,specularIntensityMap:G,transmission:jt,transmissionMap:ct,thicknessMap:st,gradientMap:Ct,opaque:y.transparent===!1&&y.blending===Us&&y.alphaToCoverage===!1,alphaMap:bt,alphaTest:At,alphaHash:Zt,combine:y.combine,mapUv:tt&&h(y.map.channel),aoMapUv:nt&&h(y.aoMap.channel),lightMapUv:it&&h(y.lightMap.channel),bumpMapUv:_t&&h(y.bumpMap.channel),normalMapUv:dt&&h(y.normalMap.channel),displacementMapUv:Ot&&h(y.displacementMap.channel),emissiveMapUv:Dt&&h(y.emissiveMap.channel),metalnessMapUv:Wt&&h(y.metalnessMap.channel),roughnessMapUv:ne&&h(y.roughnessMap.channel),anisotropyMapUv:ie&&h(y.anisotropyMap.channel),clearcoatMapUv:B&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:R&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:It&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:rt&&h(y.sheenRoughnessMap.channel),specularMapUv:at&&h(y.specularMap.channel),specularColorMapUv:Rt&&h(y.specularColorMap.channel),specularIntensityMapUv:G&&h(y.specularIntensityMap.channel),transmissionMapUv:ct&&h(y.transmissionMap.channel),thicknessMapUv:st&&h(y.thicknessMap.channel),alphaMapUv:bt&&h(y.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(dt||ge),vertexNormals:!!E.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!E.attributes.uv&&(tt||bt),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||E.attributes.normal===void 0&&dt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ft,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:tt&&y.map.isVideoTexture===!0&&ye.getTransfer(y.map.colorSpace)===Ee,decodeVideoTextureEmissive:Dt&&y.emissiveMap.isVideoTexture===!0&&ye.getTransfer(y.emissiveMap.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Re,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:de&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&y.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function _(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)T.push(P),T.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(g(T,y),m(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let T=f[y.type],P;if(T){let C=Kn[T];P=Cu.clone(C.uniforms)}else P=y.uniforms;return P}function M(y,T){let P=p.get(T);return P!==void 0?++P.usedTimes:(P=new g2(i,T,y,s),c.push(P),p.set(T,P)),P}function v(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),p.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function S(){a.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:S}}function v2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function M2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ku(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,u,_,g,m){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:h,material:u,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},i[t]=x):(x.id=f.id,x.object=f,x.geometry=h,x.material=u,x.materialVariant=o(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=g,x.group=m),t++,x}function l(f,h,u,_,g,m,x){x.reversedDepth===!0&&(g=-g);let M=a(f,h,u,_,g,m);u.transmission>0?n.push(M):u.transparent===!0?s.push(M):e.push(M)}function c(f,h,u,_,g,m){let x=a(f,h,u,_,g,m);u.transmission>0?n.unshift(x):u.transparent===!0?s.unshift(x):e.unshift(x)}function p(f,h){e.length>1&&e.sort(f||M2),n.length>1&&n.sort(h||Ju),s.length>1&&s.sort(h||Ju)}function d(){for(let f=t,h=i.length;f<h;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:p}}function S2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ku,i.set(n,[o])):s>=r.length?(o=new Ku,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function b2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new te};break;case"SpotLight":e={position:new H,direction:new H,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function T2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w2=0;function E2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A2(i){let t=new b2,e=T2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Ce,o=new Ce;function a(c){let p=0,d=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let h=0,u=0,_=0,g=0,m=0,x=0,M=0,v=0,b=0,S=0,y=0,T=0,P=0,C=0;c.sort(E2);for(let F=0,k=c.length;F<k;F++){let E=c[F],N=E.color,z=E.intensity,D=E.distance,U=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Di?U=E.shadow.map.texture:U=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)p+=N.r*z,d+=N.g*z,f+=N.b*z;else if(E.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(E.sh.coefficients[W],z);C++}else if(E.isSunLight){let W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[u]=V,n.sunShadowMap[u]=U;let ft=O.getViewportCount();for(let vt=0;vt<ft;vt++)n.sunShadowMatrix[_+vt]=O.getMatrix(vt),n.sunShadowCascade[_+vt]=O._cascadeData[vt];_+=ft,u++}n.sun[h]=W,h++}else if(E.isDirectionalLight){let W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=E.shadow.matrix,b++}n.directional[g]=W,g++}else if(E.isSpotLight){let W=t.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(N).multiplyScalar(z),W.distance=D,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,n.spot[x]=W;let O=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,O.updateMatrices(E),E.castShadow&&P++),n.spotLightMatrix[x]=O.matrix,E.castShadow){let V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=U,y++}x++}else if(E.isRectAreaLight){let W=t.get(E);W.color.copy(N).multiplyScalar(z),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),n.rectArea[M]=W,M++}else if(E.isPointLight){let W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){let O=E.shadow,V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=E.shadow.matrix,S++}n.point[m]=W,m++}else if(E.isHemisphereLight){let W=t.get(E);W.skyColor.copy(E.color).multiplyScalar(z),W.groundColor.copy(E.groundColor).multiplyScalar(z),n.hemi[v]=W,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;(I.sunLength!==h||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==M||I.hemiLength!==v||I.numSunShadows!==u||I.numDirectionalShadows!==b||I.numPointShadows!==S||I.numSpotShadows!==y||I.numSpotMaps!==T||I.numLightProbes!==C)&&(n.sun.length=h,n.directional.length=g,n.spot.length=x,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,I.sunLength=h,I.directionalLength=g,I.pointLength=m,I.spotLength=x,I.rectAreaLength=M,I.hemiLength=v,I.numSunShadows=u,I.numDirectionalShadows=b,I.numPointShadows=S,I.numSpotShadows=y,I.numSpotMaps=T,I.numLightProbes=C,n.version=w2++)}function l(c,p){let d=0,f=0,h=0,u=0,_=0,g=0,m=p.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let v=c[x];if(v.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(v.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function $u(i){let t=new A2(i),e=[],n=[],s=[];function r(d){p.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function R2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $u(i),t.set(s,[a])):r>=o.length?(a=new $u(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var C2=`void main() {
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
}`,I2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],L2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ju=new Ce,Gr=new H,bc=new H;function D2(i,t,e){let n=new Ei,s=new pt,r=new pt,o=new Be,a=new qo,l=new Yo,c={},p=e.maxTextureSize,d={[Li]:on,[on]:Li,[Re]:Re},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:C2,fragmentShader:P2}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let u=new Se;u.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new rn(u,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wi;let m=this.type;this.render=function(S,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Gh&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wi);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Xi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==this.type;k&&y.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(N=>N.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,N=S.length;E<N;E++){let z=S[E],D=z.shadow;if(D===void 0){Qt("WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let U=D.getFrameExtents();s.multiply(U),r.copy(D.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/U.x),s.x=r.x*U.x,D.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/U.y),s.y=r.y*U.y,D.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=W,D.map===null||k===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ns){if(z.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new En(s.x,s.y,{format:Di,type:Vn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),D.map.texture.name=z.name+".shadowMap",D.map.depthTexture=new li(s.x,s.y,Un),D.map.depthTexture.name=z.name+".shadowMapDepth",D.map.depthTexture.format=oi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Qe,D.map.depthTexture.magFilter=Qe}else z.isPointLight?(D.map=new Hr(s.x),D.map.depthTexture=new mr(s.x,Gn)):(D.map=new En(s.x,s.y),D.map.depthTexture=new li(s.x,s.y,Gn)),D.map.depthTexture.name=z.name+".shadowMap",D.map.depthTexture.format=oi,this.type===Wi?(D.map.depthTexture.compareFunction=W?hc:cc,D.map.depthTexture.minFilter=xn,D.map.depthTexture.magFilter=xn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Qe,D.map.depthTexture.magFilter=Qe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let O=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();z.isPointLight!==!0&&D.updateMatrices(z,T);let V=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:T.layers;for(let ft=0;ft<O;ft++){let vt=D.getCamera(ft);if(z.isPointLight){let J=D.camera,ot=D.matrix,Mt=z.distance||J.far;Mt!==J.far&&(J.far=Mt,J.updateProjectionMatrix()),Gr.setFromMatrixPosition(z.matrixWorld),J.position.copy(Gr),bc.copy(J.position),bc.add(I2[ft]),J.up.copy(L2[ft]),J.lookAt(bc),J.updateMatrixWorld(),ot.makeTranslation(-Gr.x,-Gr.y,-Gr.z),ju.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D._frustum.setFromProjectionMatrix(ju,J.coordinateSystem,J.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(D.map),i.clear());let J=D.getViewport(ft);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(o)}n=D.getFrustum(ft),v(y,T,vt,z,V,this.type)}D.isPointLightShadow!==!0&&this.type===Ns&&x(D,T),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,C,I)};function x(S,y){let T=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new En(s.x,s.y,{format:Di,type:Vn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,T,f,_,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,T,h,_,null)}function M(S,y,T,P){let C=null,I=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)C=I;else if(C=T.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=C.uuid,k=y.uuid,E=c[F];E===void 0&&(E={},c[F]=E);let N=E[k];N===void 0&&(N=C.clone(),E[k]=N,y.addEventListener("dispose",b)),C=N}if(C.visible=y.visible,C.wireframe=y.wireframe,P===Ns?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=T}return C}function v(S,y,T,P,C,I){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Ns)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let E=t.update(S),N=S.material;if(Array.isArray(N)){let z=E.groups;for(let D=0,U=z.length;D<U;D++){let W=z[D],O=N[W.materialIndex];if(O&&O.visible){let V=M(S,O,P,I);S.onBeforeShadow(i,S,y,T,E,V,W),i.renderBufferDirect(T,null,E,V,S,W),S.onAfterShadow(i,S,y,T,E,V,W)}}}else if(N.visible){let z=M(S,N,P,I);S.onBeforeShadow(i,S,y,T,E,z,null),i.renderBufferDirect(T,null,E,z,S,null),S.onAfterShadow(i,S,y,T,E,z,null)}}let k=S.children;for(let E=0,N=k.length;E<N;E++)v(k[E],y,T,P,C,I)}function b(S){S.target.removeEventListener("dispose",b);for(let T in c){let P=c[T],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function N2(i,t){function e(){let G=!1,ct=new Be,st=null,Ct=new Be(0,0,0,0);return{setMask:function(bt){st!==bt&&!G&&(i.colorMask(bt,bt,bt,bt),st=bt)},setLocked:function(bt){G=bt},setClear:function(bt,At,Zt,de,St){St===!0&&(bt*=de,At*=de,Zt*=de),ct.set(bt,At,Zt,de),Ct.equals(ct)===!1&&(i.clearColor(bt,At,Zt,de),Ct.copy(ct))},reset:function(){G=!1,st=null,Ct.set(-1,0,0,0)}}}function n(){let G=!1,ct=!1,st=null,Ct=null,bt=null;return{setReversed:function(At){if(ct!==At){let Zt=t.get("EXT_clip_control");At?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),ct=At;let de=bt;bt=null,this.setClear(de)}},getReversed:function(){return ct},setTest:function(At){At?xt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(At){st!==At&&!G&&(i.depthMask(At),st=At)},setFunc:function(At){if(ct&&(At=Mu[At]),Ct!==At){switch(At){case Ao:i.depthFunc(i.NEVER);break;case Ro:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Po:i.depthFunc(i.EQUAL);break;case Io:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=At}},setLocked:function(At){G=At},setClear:function(At){bt!==At&&(bt=At,ct&&(At=1-At),i.clearDepth(At))},reset:function(){G=!1,st=null,Ct=null,bt=null,ct=!1}}}function s(){let G=!1,ct=null,st=null,Ct=null,bt=null,At=null,Zt=null,de=null,St=null;return{setTest:function(Kt){G||(Kt?xt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Kt){ct!==Kt&&!G&&(i.stencilMask(Kt),ct=Kt)},setFunc:function(Kt,ue,Ut){(st!==Kt||Ct!==ue||bt!==Ut)&&(i.stencilFunc(Kt,ue,Ut),st=Kt,Ct=ue,bt=Ut)},setOp:function(Kt,ue,Ut){(At!==Kt||Zt!==ue||de!==Ut)&&(i.stencilOp(Kt,ue,Ut),At=Kt,Zt=ue,de=Ut)},setLocked:function(Kt){G=Kt},setClear:function(Kt){St!==Kt&&(i.clearStencil(Kt),St=Kt)},reset:function(){G=!1,ct=null,st=null,Ct=null,bt=null,At=null,Zt=null,de=null,St=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,p={},d={},f={},h=new WeakMap,u=[],_=null,g=!1,m=null,x=null,M=null,v=null,b=null,S=null,y=null,T=new te(0,0,0),P=0,C=!1,I=null,F=null,k=null,E=null,N=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,U=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(W)[1]),D=U>=1):W.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),D=U>=2);let O=null,V={},ft=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),J=new Be().fromArray(ft),ot=new Be().fromArray(vt);function Mt(G,ct,st,Ct){let bt=new Uint8Array(4),At=i.createTexture();i.bindTexture(G,At),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<st;Zt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(ct+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return At}let Tt={};Tt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(gs),_t(!1),dt(Hl),xt(i.CULL_FACE),nt(Xi);function xt(G){p[G]!==!0&&(i.enable(G),p[G]=!0)}function Vt(G){p[G]!==!1&&(i.disable(G),p[G]=!1)}function oe(G,ct){return f[G]!==ct?(i.bindFramebuffer(G,ct),f[G]=ct,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ct),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function tt(G,ct){let st=u,Ct=!1;if(G){st=h.get(ct),st===void 0&&(st=[],h.set(ct,st));let bt=G.textures;if(st.length!==bt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Zt=bt.length;At<Zt;At++)st[At]=i.COLOR_ATTACHMENT0+At;st.length=bt.length,Ct=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(st)}function lt(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let gt={[qi]:i.FUNC_ADD,[Hh]:i.FUNC_SUBTRACT,[Wh]:i.FUNC_REVERSE_SUBTRACT};gt[Xh]=i.MIN,gt[qh]=i.MAX;let Y={[Yh]:i.ZERO,[Zh]:i.ONE,[Jh]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[eu]:i.SRC_ALPHA_SATURATE,[Qh]:i.DST_COLOR,[$h]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(G,ct,st,Ct,bt,At,Zt,de,St,Kt){if(G===Xi){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),G!==Vh){if(G!==m||Kt!==C){if((x!==qi||b!==qi)&&(i.blendEquation(i.FUNC_ADD),x=qi,b=qi),Kt)switch(G){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",G);break}else switch(G){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",G);break}M=null,v=null,S=null,y=null,T.set(0,0,0),P=0,m=G,C=Kt}return}bt=bt||ct,At=At||st,Zt=Zt||Ct,(ct!==x||bt!==b)&&(i.blendEquationSeparate(gt[ct],gt[bt]),x=ct,b=bt),(st!==M||Ct!==v||At!==S||Zt!==y)&&(i.blendFuncSeparate(Y[st],Y[Ct],Y[At],Y[Zt]),M=st,v=Ct,S=At,y=Zt),(de.equals(T)===!1||St!==P)&&(i.blendColor(de.r,de.g,de.b,St),T.copy(de),P=St),m=G,C=!1}function it(G,ct){G.side===Re?Vt(i.CULL_FACE):xt(i.CULL_FACE);let st=G.side===on;ct&&(st=!st),_t(st),G.blending===Us&&G.transparent===!1?nt(Xi):nt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ct=G.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Dt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(G){I!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),I=G)}function dt(G){G!==zh?(xt(i.CULL_FACE),G!==F&&(G===Hl?i.cullFace(i.BACK):G===kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),F=G}function Ot(G){G!==k&&(D&&i.lineWidth(G),k=G)}function Dt(G,ct,st){G?(xt(i.POLYGON_OFFSET_FILL),(E!==ct||N!==st)&&(E=ct,N=st,o.getReversed()&&(ct=-ct,st=-st),i.polygonOffset(ct,st))):Vt(i.POLYGON_OFFSET_FILL)}function Wt(G){G?xt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function ne(G){G===void 0&&(G=i.TEXTURE0+z-1),O!==G&&(i.activeTexture(G),O=G)}function ge(G,ct,st){st===void 0&&(O===null?st=i.TEXTURE0+z-1:st=O);let Ct=V[st];Ct===void 0&&(Ct={type:void 0,texture:void 0},V[st]=Ct),(Ct.type!==G||Ct.texture!==ct)&&(O!==st&&(i.activeTexture(st),O=st),i.bindTexture(G,ct||Tt[G]),Ct.type=G,Ct.texture=ct)}function X(){let G=V[O];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ne(){try{i.compressedTexImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function we(){try{i.texSubImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function wt(){try{i.texSubImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function ie(){try{i.texStorage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function B(){try{i.texStorage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function R(){try{i.texImage2D(...arguments)}catch(G){ee("WebGLState:",G)}}function j(){try{i.texImage3D(...arguments)}catch(G){ee("WebGLState:",G)}}function yt(G){return d[G]!==void 0?d[G]:i.getParameter(G)}function ut(G,ct){d[G]!==ct&&(i.pixelStorei(G,ct),d[G]=ct)}function Et(G){J.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),J.copy(G))}function It(G){ot.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ot.copy(G))}function rt(G,ct){let st=c.get(ct);st===void 0&&(st=new WeakMap,c.set(ct,st));let Ct=st.get(G);Ct===void 0&&(Ct=i.getUniformBlockIndex(ct,G.name),i.uniformBlockBinding(ct,Ct,Ct),st.set(G,Ct))}function at(G,ct,st){let bt=c.get(ct).get(G);l[bt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,st),l[bt]=st)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},d={},O=null,V={},f={},l={},h=new WeakMap,u=[],_=null,g=!1,m=null,x=null,M=null,v=null,b=null,S=null,y=null,T=new te(0,0,0),P=0,C=!1,I=null,F=null,k=null,E=null,N=null,J.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Vt,bindFramebuffer:oe,drawBuffers:tt,useProgram:lt,setBlending:nt,setMaterial:it,setFlipSided:_t,setCullFace:dt,setLineWidth:Ot,setPolygonOffset:Dt,setScissorTest:Wt,activeTexture:ne,bindTexture:ge,unbindTexture:X,compressedTexImage2D:Ne,compressedTexImage3D:ce,texImage2D:R,texImage3D:j,pixelStorei:ut,getParameter:yt,updateUBOMapping:rt,uniformBlockBinding:at,texStorage2D:ie,texStorage3D:B,texSubImage2D:we,texSubImage3D:wt,compressedTexSubImage2D:ve,compressedTexSubImage3D:jt,scissor:Et,viewport:It,reset:Rt}}function U2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,p=new WeakMap,d=new Set,f,h=new WeakMap,u=new Set,_=new FinalizationRegistry(B=>u.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,R){return g?new OffscreenCanvas(B,R):xs("canvas")}function x(B,R,j){let yt=1,ut=ie(B);if((ut.width>j||ut.height>j)&&(yt=j/Math.max(ut.width,ut.height)),yt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Et=Math.floor(yt*ut.width),It=Math.floor(yt*ut.height);f===void 0&&(f=m(Et,It));let rt=R?m(Et,It):f;return rt.width=Et,rt.height=It,rt.getContext("2d").drawImage(B,0,0,Et,It),Qt("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Et+"x"+It+")."),rt}else return"data"in B&&Qt("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),B;return B}function M(B){return B.generateMipmaps}function v(B){i.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(B,R,j,yt,ut,Et=!1){if(B!==null){if(i[B]!==void 0)return i[B];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let It;yt&&(It=t.get("EXT_texture_norm16"),It||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=R;if(R===i.RED&&(j===i.FLOAT&&(rt=i.R32F),j===i.HALF_FLOAT&&(rt=i.R16F),j===i.UNSIGNED_BYTE&&(rt=i.R8),j===i.UNSIGNED_SHORT&&It&&(rt=It.R16_EXT),j===i.SHORT&&It&&(rt=It.R16_SNORM_EXT)),R===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(rt=i.R8UI),j===i.UNSIGNED_SHORT&&(rt=i.R16UI),j===i.UNSIGNED_INT&&(rt=i.R32UI),j===i.BYTE&&(rt=i.R8I),j===i.SHORT&&(rt=i.R16I),j===i.INT&&(rt=i.R32I)),R===i.RG&&(j===i.FLOAT&&(rt=i.RG32F),j===i.HALF_FLOAT&&(rt=i.RG16F),j===i.UNSIGNED_BYTE&&(rt=i.RG8),j===i.UNSIGNED_SHORT&&It&&(rt=It.RG16_EXT),j===i.SHORT&&It&&(rt=It.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(rt=i.RG8UI),j===i.UNSIGNED_SHORT&&(rt=i.RG16UI),j===i.UNSIGNED_INT&&(rt=i.RG32UI),j===i.BYTE&&(rt=i.RG8I),j===i.SHORT&&(rt=i.RG16I),j===i.INT&&(rt=i.RG32I)),R===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),j===i.UNSIGNED_INT&&(rt=i.RGB32UI),j===i.BYTE&&(rt=i.RGB8I),j===i.SHORT&&(rt=i.RGB16I),j===i.INT&&(rt=i.RGB32I)),R===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),j===i.UNSIGNED_INT&&(rt=i.RGBA32UI),j===i.BYTE&&(rt=i.RGBA8I),j===i.SHORT&&(rt=i.RGBA16I),j===i.INT&&(rt=i.RGBA32I)),R===i.RGB&&(j===i.UNSIGNED_SHORT&&It&&(rt=It.RGB16_EXT),j===i.SHORT&&It&&(rt=It.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),R===i.RGBA){let at=Et?rr:ye.getTransfer(ut);j===i.FLOAT&&(rt=i.RGBA32F),j===i.HALF_FLOAT&&(rt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(rt=at===Ee?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&It&&(rt=It.RGBA16_EXT),j===i.SHORT&&It&&(rt=It.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(B,R){let j;return B?R===null||R===Gn||R===Zi?j=i.DEPTH24_STENCIL8:R===Un?j=i.DEPTH32F_STENCIL8:R===Os&&(j=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Gn||R===Zi?j=i.DEPTH_COMPONENT24:R===Un?j=i.DEPTH_COMPONENT32F:R===Os&&(j=i.DEPTH_COMPONENT16),j}function T(B,R){return M(B)===!0||B.isFramebufferTexture&&B.minFilter!==Qe&&B.minFilter!==xn?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function P(B){let R=new WeakRef(B);n.get(B).__ref=R,u.add(R),_.register(B,R,R)}function C(B){let R=n.get(B).__ref;R!==void 0&&(u.delete(R),_.unregister(R))}function I(B){k(B.target)}function F(B){E(B.target)}function k(B){B.removeEventListener("dispose",I),C(B),z(B),B.isVideoTexture&&p.delete(B),B.isHTMLTexture&&d.delete(B)}function E(B){B.removeEventListener("dispose",F),C(B),U(B)}function N(){for(let B of u){let R=B.deref();R!==void 0&&(R.isRenderTarget===!0?E(R):k(R))}u.clear(),d.clear()}function z(B){let R=n.get(B);if(R.__webglInit===void 0)return;let j=B.source,yt=h.get(j);if(yt){let ut=yt[R.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&D(B),Object.keys(yt).length===0&&h.delete(j)}n.remove(B)}function D(B){let R=n.get(B);i.deleteTexture(R.__webglTexture);let j=B.source,yt=h.get(j);delete yt[R.__cacheKey],o.memory.textures--}function U(B){let R=n.get(B);R.__depthDisposeCallback&&R.__depthDisposeCallback();let j=B.depthTexture;if(j&&j.renderTarget===B&&k(j),B.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(R.__webglFramebuffer[ut]))for(let Et=0;Et<R.__webglFramebuffer[ut].length;Et++)i.deleteFramebuffer(R.__webglFramebuffer[ut][Et]);else i.deleteFramebuffer(R.__webglFramebuffer[ut]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ut])}else{if(Array.isArray(R.__webglFramebuffer))for(let ut=0;ut<R.__webglFramebuffer.length;ut++)i.deleteFramebuffer(R.__webglFramebuffer[ut]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ut=0;ut<R.__webglColorRenderbuffer.length;ut++)R.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ut]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let yt=B.textures;for(let ut=0,Et=yt.length;ut<Et;ut++){let It=n.get(yt[ut]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),o.memory.textures--),n.remove(yt[ut])}n.remove(B)}let W=0;function O(){W=0}function V(){return W}function ft(B){W=B}function vt(){let B=W;return B>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,B}function J(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.mipmapsAutoUpdate),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function ot(B,R){let j=n.get(B);if(B.isVideoTexture&&ve(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&j.__version!==B.version){let yt=B.image;if(yt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{it(j,B,R);return}}else B.isExternalTexture&&(j.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+R)}function Mt(B,R){let j=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&j.__version!==B.version){it(j,B,R);return}else B.isExternalTexture&&(j.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+R)}function Tt(B,R){let j=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&j.__version!==B.version){it(j,B,R);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+R)}function xt(B,R){let j=n.get(B);if(B.version>0&&j.__version!==B.version){_t(j,B,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+R)}let Vt={[Vi]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},oe={[Qe]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},tt={[fu]:i.NEVER,[uc]:i.ALWAYS,[du]:i.LESS,[cc]:i.LEQUAL,[pu]:i.EQUAL,[hc]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function lt(B,R){if(R.type===Un&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===xn||R.magFilter===la||R.magFilter===Nr||R.magFilter===ui||R.minFilter===xn||R.minFilter===la||R.minFilter===Nr||R.minFilter===ui)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Vt[R.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Vt[R.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Vt[R.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,oe[R.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,oe[R.minFilter]),R.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,tt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qe||R.minFilter!==Nr&&R.minFilter!==ui||R.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function gt(B,R){let j=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",I),P(R));let yt=R.source,ut=h.get(yt);ut===void 0&&(ut={},h.set(yt,ut));let Et=J(R);if(Et!==B.__cacheKey){ut[Et]===void 0&&(ut[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ut[Et].usedTimes++;let It=ut[B.__cacheKey];It!==void 0&&(ut[B.__cacheKey].usedTimes--,It.usedTimes===0&&D(R)),B.__cacheKey=Et,B.__webglTexture=ut[Et].texture}return j}function Y(B,R,j){return Math.floor(Math.floor(B/j)/R)}function nt(B,R,j,yt){let Et=B.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,j,yt,R.data);else{Et.sort((G,ct)=>G.start-ct.start);let It=0;for(let G=1;G<Et.length;G++){let ct=Et[It],st=Et[G],Ct=ct.start+ct.count,bt=Y(st.start,R.width,4),At=Y(ct.start,R.width,4);st.start<=Ct+1&&bt===At&&Y(st.start+st.count-1,R.width,4)===bt?ct.count=Math.max(ct.count,st.start+st.count-ct.start):(++It,Et[It]=st)}Et.length=It+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let G=0,ct=Et.length;G<ct;G++){let st=Et[G],Ct=Math.floor(st.start/4),bt=Math.ceil(st.count/4),At=Ct%R.width,Zt=Math.floor(Ct/R.width),de=bt,St=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,At,Zt,de,St,j,yt,R.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function it(B,R,j){let yt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(yt=i.TEXTURE_3D);let ut=gt(B,R),Et=R.source;e.bindTexture(yt,B.__webglTexture,i.TEXTURE0+j);let It=n.get(Et);if(Et.version!==It.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let St=ye.getPrimaries(ye.workingColorSpace),Kt=R.colorSpace===di?null:ye.getPrimaries(R.colorSpace),ue=R.colorSpace===di||St===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let at=x(R.image,!1,s.maxTextureSize);at=jt(R,at);let Rt=r.convert(R.format,R.colorSpace),G=r.convert(R.type),ct=S(R.internalFormat,Rt,G,R.normalized,R.colorSpace,R.isVideoTexture);lt(yt,R);let st,Ct=R.mipmaps,bt=R.isVideoTexture!==!0,At=It.__version===void 0||ut===!0,Zt=Et.dataReady,de=T(R,at);if(R.isDepthTexture)ct=y(R.format===fi,R.type),At&&(bt?e.texStorage2D(i.TEXTURE_2D,1,ct,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ct,at.width,at.height,0,Rt,G,null));else if(R.isDataTexture)if(Ct.length>0){bt&&At&&e.texStorage2D(i.TEXTURE_2D,de,ct,Ct[0].width,Ct[0].height);for(let St=0,Kt=Ct.length;St<Kt;St++)st=Ct[St],bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,st.width,st.height,Rt,G,st.data):e.texImage2D(i.TEXTURE_2D,St,ct,st.width,st.height,0,Rt,G,st.data);R.generateMipmaps=!1}else bt?(At&&e.texStorage2D(i.TEXTURE_2D,de,ct,at.width,at.height),Zt&&nt(R,at,Rt,G)):e.texImage2D(i.TEXTURE_2D,0,ct,at.width,at.height,0,Rt,G,at.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){bt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,ct,Ct[0].width,Ct[0].height,at.depth);for(let St=0,Kt=Ct.length;St<Kt;St++)if(st=Ct[St],R.format!==Hn)if(Rt!==null)if(bt){if(Zt)if(R.layerUpdates.size>0){let ue=Mc(st.width,st.height,R.format,R.type);for(let Ut of R.layerUpdates){let Ae=st.data.subarray(Ut*ue/st.data.BYTES_PER_ELEMENT,(Ut+1)*ue/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Ut,st.width,st.height,1,Rt,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,st.width,st.height,at.depth,Rt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,ct,st.width,st.height,at.depth,0,st.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,st.width,st.height,at.depth,Rt,G,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,ct,st.width,st.height,at.depth,0,Rt,G,st.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{bt&&At&&e.texStorage2D(i.TEXTURE_2D,de,ct,Ct[0].width,Ct[0].height);for(let St=0,Kt=Ct.length;St<Kt;St++)st=Ct[St],R.format!==Hn?Rt!==null?bt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,st.width,st.height,Rt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,St,ct,st.width,st.height,0,st.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,st.width,st.height,Rt,G,st.data):e.texImage2D(i.TEXTURE_2D,St,ct,st.width,st.height,0,Rt,G,st.data)}else if(R.isDataArrayTexture)if(bt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,ct,at.width,at.height,at.depth),Zt)if(R.layerUpdates.size>0){let St=Mc(at.width,at.height,R.format,R.type);for(let Kt of R.layerUpdates){let ue=at.data.subarray(Kt*St/at.data.BYTES_PER_ELEMENT,(Kt+1)*St/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,at.width,at.height,1,Rt,G,ue)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Rt,G,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,at.width,at.height,at.depth,0,Rt,G,at.data);else if(R.isData3DTexture)bt?(At&&e.texStorage3D(i.TEXTURE_3D,de,ct,at.width,at.height,at.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Rt,G,at.data)):e.texImage3D(i.TEXTURE_3D,0,ct,at.width,at.height,at.depth,0,Rt,G,at.data);else if(R.isFramebufferTexture){if(At)if(bt)e.texStorage2D(i.TEXTURE_2D,de,ct,at.width,at.height);else{let St=at.width,Kt=at.height;for(let ue=0;ue<de;ue++)e.texImage2D(i.TEXTURE_2D,ue,ct,St,Kt,0,Rt,G,null),St>>=1,Kt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let St=i.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),at.parentNode!==St){St.appendChild(at),d.add(R),St.onpaint=Kt=>{let ue=Kt.changedElements;for(let Ut of d)ue.includes(Ut.image)&&(Ut.needsUpdate=!0)},St.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let ue=i.RGBA,Ut=i.RGBA,Ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ue,Ut,Ae,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(bt&&At){let St=ie(Ct[0]);e.texStorage2D(i.TEXTURE_2D,de,ct,St.width,St.height)}for(let St=0,Kt=Ct.length;St<Kt;St++)st=Ct[St],bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Rt,G,st):e.texImage2D(i.TEXTURE_2D,St,ct,Rt,G,st);R.generateMipmaps=!1}else if(bt){if(At){let St=ie(at);e.texStorage2D(i.TEXTURE_2D,de,ct,St.width,St.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,G,at)}else e.texImage2D(i.TEXTURE_2D,0,ct,Rt,G,at);M(R)&&R.mipmapsAutoUpdate===!0&&v(yt),It.__version=Et.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function _t(B,R,j){if(R.image.length!==6)return;let yt=gt(B,R),ut=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+j);let Et=n.get(ut);if(ut.version!==Et.__version||yt===!0){e.activeTexture(i.TEXTURE0+j);let It=ye.getPrimaries(ye.workingColorSpace),rt=R.colorSpace===di?null:ye.getPrimaries(R.colorSpace),at=R.colorSpace===di||It===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Rt=R.isCompressedTexture||R.image[0].isCompressedTexture,G=R.image[0]&&R.image[0].isDataTexture,ct=[];for(let Ut=0;Ut<6;Ut++)!Rt&&!G?ct[Ut]=x(R.image[Ut],!0,s.maxCubemapSize):ct[Ut]=G?R.image[Ut].image:R.image[Ut],ct[Ut]=jt(R,ct[Ut]);let st=ct[0],Ct=r.convert(R.format,R.colorSpace),bt=r.convert(R.type),At=S(R.internalFormat,Ct,bt,R.normalized,R.colorSpace),Zt=R.isVideoTexture!==!0,de=Et.__version===void 0||yt===!0,St=ut.dataReady,Kt=T(R,st);lt(i.TEXTURE_CUBE_MAP,R);let ue;if(R.isDepthTexture){if(At=y(R.format===fi,R.type),de)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,st.width,st.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,At,st.width,st.height,0,Ct,bt,null)}else if(Rt){Zt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,At,st.width,st.height);for(let Ut=0;Ut<6;Ut++){ue=ct[Ut].mipmaps;for(let Ae=0;Ae<ue.length;Ae++){let Ke=ue[Ae];R.format!==Hn?Ct!==null?Zt?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ae,0,0,Ke.width,Ke.height,Ct,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ae,At,Ke.width,Ke.height,0,Ke.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ae,0,0,Ke.width,Ke.height,Ct,bt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ae,At,Ke.width,Ke.height,0,Ct,bt,Ke.data)}}}else{if(ue=R.mipmaps,Zt&&de){ue.length>0&&Kt++;let Ut=ie(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,At,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(G){Zt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,ct[Ut].width,ct[Ut].height,Ct,bt,ct[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,At,ct[Ut].width,ct[Ut].height,0,Ct,bt,ct[Ut].data);for(let Ae=0;Ae<ue.length;Ae++){let gi=ue[Ae].image[Ut].image;Zt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ae+1,0,0,gi.width,gi.height,Ct,bt,gi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ae+1,At,gi.width,gi.height,0,Ct,bt,gi.data)}}else{Zt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Ct,bt,ct[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,At,Ct,bt,ct[Ut]);for(let Ae=0;Ae<ue.length;Ae++){let Ke=ue[Ae];Zt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ae+1,0,0,Ct,bt,Ke.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ae+1,At,Ct,bt,Ke.image[Ut])}}}M(R)&&R.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Et.__version=ut.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function dt(B,R,j,yt,ut,Et){let It=r.convert(j.format,j.colorSpace),rt=r.convert(j.type),at=S(j.internalFormat,It,rt,j.normalized,j.colorSpace),Rt=n.get(R),G=n.get(j);if(G.__renderTarget=R,!Rt.__hasExternalTextures){let ct=Math.max(1,R.width>>Et),st=Math.max(1,R.height>>Et);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,Et,at,ct,st,R.depth,0,It,rt,null):e.texImage2D(ut,Et,at,ct,st,0,It,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),wt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,ut,G.__webglTexture,0,we(R)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,ut,G.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(B,R,j){if(i.bindRenderbuffer(i.RENDERBUFFER,B),R.depthBuffer){let yt=R.depthTexture,ut=yt&&yt.isDepthTexture?yt.type:null,Et=y(R.stencilBuffer,ut),It=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(R),Et,R.width,R.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(R),Et,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Et,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,B)}else{let yt=R.textures;for(let ut=0;ut<yt.length;ut++){let Et=yt[ut],It=r.convert(Et.format,Et.colorSpace),rt=r.convert(Et.type),at=S(Et.internalFormat,It,rt,Et.normalized,Et.colorSpace);wt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(R),at,R.width,R.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(R),at,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,at,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(B,R,j){let yt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(R.depthTexture);ut.__renderTarget=R;let Et=yt?R.depthTexture.image[0]:R.depthTexture.image;(!ut.__webglTexture||Et.width!==R.width||Et.height!==R.height)&&(Et.width=R.width,Et.height=R.height,R.depthTexture.needsUpdate=!0),yt?xt(R.depthTexture,0):ot(R.depthTexture,0);let It=ut.__webglTexture,rt=we(R),at=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Rt=R.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===oi)wt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,at,It,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,at,It,0);else if(R.depthTexture.format===fi)wt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,at,It,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,at,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(B){let R=n.get(B),j=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let yt=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),yt){let ut=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,yt.removeEventListener("dispose",ut)};yt.addEventListener("dispose",ut),R.__depthDisposeCallback=ut}R.__boundDepthTexture=yt}if(B.depthTexture&&!R.__autoAllocateDepthBuffer)if(j)for(let yt=0;yt<6;yt++)Dt(R.__webglFramebuffer[yt],B,yt);else B.texture.mipmaps.length>0?Dt(R.__webglFramebuffer[0],B,0):Dt(R.__webglFramebuffer,B,0);else if(j){R.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[yt]),R.__webglDepthbuffer[yt]===void 0)R.__webglDepthbuffer[yt]=i.createRenderbuffer(),Ot(R.__webglDepthbuffer[yt],B,!1);else{let ut=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=R.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Et)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ot(R.__webglDepthbuffer,B,!1);else{let ut=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(B,R,j){let yt=n.get(B);R!==void 0&&dt(yt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Wt(B)}function ge(B){let R=B.texture,j=n.get(B),yt=n.get(R);B.addEventListener("dispose",F),P(B);let ut=B.textures,Et=B.isWebGLCubeRenderTarget===!0,It=ut.length>1;if(It||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=R.version,o.memory.textures++),Et){j.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0){j.__webglFramebuffer[rt]=[];for(let at=0;at<R.mipmaps.length;at++)j.__webglFramebuffer[rt][at]=i.createFramebuffer()}else j.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){j.__webglFramebuffer=[];for(let rt=0;rt<R.mipmaps.length;rt++)j.__webglFramebuffer[rt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(It)for(let rt=0,at=ut.length;rt<at;rt++){let Rt=n.get(ut[rt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&wt(B)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let rt=0;rt<ut.length;rt++){let at=ut[rt];j.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let Rt=r.convert(at.format,at.colorSpace),G=r.convert(at.type),ct=S(at.internalFormat,Rt,G,at.normalized,at.colorSpace,B.isXRRenderTarget===!0),st=we(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ct,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,j.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(j.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),lt(i.TEXTURE_CUBE_MAP,R);for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0)for(let at=0;at<R.mipmaps.length;at++)dt(j.__webglFramebuffer[rt][at],B,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else dt(j.__webglFramebuffer[rt],B,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);M(R)?v(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(It){for(let rt=0,at=ut.length;rt<at;rt++){let Rt=ut[rt],G=n.get(Rt),ct=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ct=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,G.__webglTexture),lt(ct,Rt),dt(j.__webglFramebuffer,B,Rt,i.COLOR_ATTACHMENT0+rt,ct,0),M(Rt)&&v(ct)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(rt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,yt.__webglTexture),lt(rt,R),R.mipmaps.length>0)for(let at=0;at<R.mipmaps.length;at++)dt(j.__webglFramebuffer[at],B,R,i.COLOR_ATTACHMENT0,rt,at);else dt(j.__webglFramebuffer,B,R,i.COLOR_ATTACHMENT0,rt,0);M(R)?v(rt):R.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Wt(B)}function X(B){let R=B.textures;for(let j=0,yt=R.length;j<yt;j++){let ut=R[j];if(M(ut)&&ut.mipmapsAutoUpdate===!0){let Et=b(B),It=n.get(ut).__webglTexture;e.bindTexture(Et,It),v(Et),e.unbindTexture()}}}let Ne=[];function ce(B){if(B.samples>0){if(wt(B)===!1){let R=B.textures,j=B.width,yt=B.height,ut=i.COLOR_BUFFER_BIT,Et=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(B),rt=R.length>1;if(rt)for(let Rt=0;Rt<R.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Rt=0;Rt<R.length;Rt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);let G=n.get(R[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,j,yt,0,0,j,yt,ut,i.NEAREST),l===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+Rt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Ne.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Rt=0;Rt<R.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);let G=n.get(R[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let R=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function we(B){return Math.min(s.maxSamples,B.samples)}function wt(B){let R=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ve(B){let R=o.render.frame;p.get(B)!==R&&(p.set(B,R),B.update())}function jt(B,R){let j=B.colorSpace,yt=B.format,ut=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||j!==sr&&j!==di&&(ye.getTransfer(j)===Ee?(yt!==Hn||ut!==yn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",j)),R}function ie(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=O,this.getTextureUnits=V,this.setTextureUnits=ft,this.setTexture2D=ot,this.setTexture2DArray=Mt,this.setTexture3D=Tt,this.setTextureCube=xt,this.rebindTextures=ne,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=wt,this.dispose=N}function F2(i,t){function e(n,s=di){let r,o=ye.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return i.BYTE;if(n===sc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===ca)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===lc)return i.RGB;if(n===Hn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===fa)return i.RED;if(n===da)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===pa)return i.RG_INTEGER;if(n===ma)return i.RGBA_INTEGER;if(n===Ur||n===Fr||n===Or||n===Br)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===_a||n===xa||n===ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===Ma||n===Sa||n===ba||n===Ta||n===zr||n===wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===Ma)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ba)return r.COMPRESSED_R11_EAC;if(n===Ta)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ea||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ea)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Aa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ca)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===La)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Da)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Na)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ua)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ba)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===za)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===Ga||n===Va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ka)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ha||n===Wa||n===kr||n===Xa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var O2=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:O2,fragmentShader:B2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rn(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,p=null,d=null,f=null,h=null,u=null,_=typeof XRWebGLBinding<"u",g=new Pc,m={},x=e.getContextAttributes(),M=null,v=null,b=[],S=[],y=new pt,T=null,P=null,C=new _n;C.viewport=new Be;let I=new _n;I.viewport=new Be;let F=[C,I],k=new ra,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ot=b[J];return ot===void 0&&(ot=new Ss,b[J]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(J){let ot=b[J];return ot===void 0&&(ot=new Ss,b[J]=ot),ot.getGripSpace()},this.getHand=function(J){let ot=b[J];return ot===void 0&&(ot=new Ss,b[J]=ot),ot.getHandSpace()};function z(J){let ot=S.indexOf(J.inputSource);if(ot===-1)return;let Mt=b[ot];Mt!==void 0&&(Mt.update(J.inputSource,J.frame,c||o),Mt.dispatchEvent({type:J.type,data:J.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",U);for(let J=0;J<b.length;J++){let ot=S[J];ot!==null&&(S[J]=null,b[J].disconnect(ot))}E=null,N=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(M),h=null,f=null,d=null,s=null,v=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Tt=null,xt=null;x.depth&&(xt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=x.stencil?fi:oi,Tt=x.stencil?Zi:Gn);let Vt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new En(f.textureWidth,f.textureHeight,{format:Hn,type:yn,depthTexture:new li(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new En(h.framebufferWidth,h.framebufferHeight,{format:Hn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(J){for(let ot=0;ot<J.removed.length;ot++){let Mt=J.removed[ot],Tt=S.indexOf(Mt);Tt>=0&&(S[Tt]=null,b[Tt].disconnect(Mt))}for(let ot=0;ot<J.added.length;ot++){let Mt=J.added[ot],Tt=S.indexOf(Mt);if(Tt===-1){for(let Vt=0;Vt<b.length;Vt++)if(Vt>=S.length){S.push(Mt),Tt=Vt;break}else if(S[Vt]===null){S[Vt]=Mt,Tt=Vt;break}if(Tt===-1)break}let xt=b[Tt];xt&&xt.connect(Mt)}}function W(J,ot){ot===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ot.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ot=J.near,Mt=J.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),k.near=I.near=C.near=ot,k.far=I.far=C.far=Mt,(E!==k.near||N!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),E=k.near,N=k.far),k.layers.mask=J.layers.mask|6,C.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;let Tt=J.parent,xt=k.cameras;W(k,Tt);for(let Vt=0;Vt<xt.length;Vt++)W(xt[Vt],Tt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),O(J,k,Tt)};function O(J,ot,Mt){Mt===null?J.matrix.copy(ot.matrixWorld):(J.matrix.copy(Mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ot.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=vs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(J){return m[J]};let V=null;function ft(J,ot){if(p=ot.getViewerPose(c||o),u=ot,p!==null){let Mt=p.views;h!==null&&(t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v));let Tt=!1;Mt.length!==k.cameras.length&&(k.cameras.length=0,Tt=!0);for(let tt=0;tt<Mt.length;tt++){let lt=Mt[tt],gt=null;if(h!==null)gt=h.getViewport(lt);else{let nt=d.getViewSubImage(f,lt);gt=nt.viewport,tt===0&&(t.setRenderTargetTextures(v,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(v))}let Y=F[tt];Y===void 0&&(Y=new _n,Y.layers.enable(tt),Y.viewport=new Be,F[tt]=Y),Y.matrix.fromArray(lt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(lt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(gt.x,gt.y,gt.width,gt.height),tt===0&&(k.matrix.copy(Y.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Tt===!0&&k.cameras.push(Y)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let tt=d.getDepthInformation(Mt[0]);tt&&tt.isValid&&tt.texture&&g.init(tt,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let tt=0;tt<Mt.length;tt++){let lt=Mt[tt].camera;if(lt){let gt=m[lt];gt||(gt=new gr,m[lt]=gt);let Y=d.getCameraImage(lt);gt.sourceTexture=Y}}}}for(let Mt=0;Mt<b.length;Mt++){let Tt=S[Mt],xt=b[Mt];Tt!==null&&xt!==void 0&&xt.update(Tt,ot,c||o)}V&&V(J,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),u=null}let vt=new Qu;vt.setAnimationLoop(ft),this.setAnimationLoop=function(J){V=J},this.dispose=function(){}}},z2=new Ce,c0=new se;c0.set(-1,0,0,0,1,0,0,0,1);function k2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,xc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),p(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&h(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(z2.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(c0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function p(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G2(i,t,e,n){let s={},r={};function o(x,M){let v=M.program;n.uniformBlockBinding(x,v,s[x.id])}function a(x,M){let v=s[x.id];v===void 0&&(u(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",g));let b=M.program;n.updateUBOMapping(x,b);let S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let M=i.createBuffer(),v=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],v=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,y=v.length;S<y;S++){let T=v[S];if(Array.isArray(T))for(let P=0,C=T.length;P<C;P++)p(T[P],S,P,b);else p(T,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,M,v,b){if(f(x,M,v,b)===!0){let S=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let P=0;P<y.length;P++){let C=y[P],I=_(C,!0);d(C,x.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function d(x,M,v){typeof x=="number"||typeof x=="boolean"?M[v]=x:x.isMatrix3?(M[v]=x.elements[0],M[v+1]=x.elements[1],M[v+2]=x.elements[2],M[v+3]=0,M[v+4]=x.elements[3],M[v+5]=x.elements[4],M[v+6]=x.elements[5],M[v+7]=0,M[v+8]=x.elements[6],M[v+9]=x.elements[7],M[v+10]=x.elements[8],M[v+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-v),v):x.toArray(M,v)}function f(x,M,v,b){let S=x.value,y=M+"_"+v;if(Array.isArray(S)){b[y]===void 0&&(b[y]=[]);let T=b[y],P=!1;for(let C=0;C<S.length;C++)h(S[C],T,C)===!0&&(P=!0);return P}return h(S,b,y)}function h(x,M,v){if(M[v]===void 0)return typeof x=="number"||typeof x=="boolean"?M[v]=x:ArrayBuffer.isView(x)?M[v]=x.slice():M[v]=x.clone(),!0;{let b=M[v];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return M[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function u(x){let M=x.uniforms,v=0,b=16;for(let y=0,T=M.length;y<T;y++){let P=Array.isArray(M[y])?M[y]:[M[y]];for(let C=0,I=P.length;C<I;C++){let F=P[C],k=Array.isArray(F.value)?F.value:[F.value],E=Array.isArray(M[y])||Array.isArray(F.value),N=v;for(let D=0,U=k.length;D<U;D++){let W=k[D],O=_(W,E),V=v%b,ft=V%O.boundary,vt=V+ft;v+=ft,vt!==0&&b-vt<O.storage&&(v+=b-vt),D===0&&(N=v),v+=O.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((v-N)/Float32Array.BYTES_PER_ELEMENT),F.__offset=N}}let S=v%b;return S>0&&(v+=b-S),x.__size=v,x.__cache={},this}function _(x,M){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(x){let M=x.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var V2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function H2(){return Jn===null&&(Jn=new ur(V2,16,16,Di,Vn),Jn.name="DFG_LUT",Jn.minFilter=xn,Jn.magFilter=xn,Jn.wrapS=Xn,Jn.wrapT=Xn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var Ja=class{constructor(t={}){let{canvas:e=xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=yn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let _=h,g=new Set([ma,pa,da]),m=new Set([yn,Gn,Os,Zi,ha,ua]),x=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,S=null,y=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,F=null,k=null,E=null,N=null;this._outputColorSpace=fn;let z=0,D=0,U=null,W=-1,O=null,V=new Be,ft=new Be,vt=null,J=new te(0),ot=0,Mt=e.width,Tt=e.height,xt=1,Vt=null,oe=null,tt=new Be(0,0,Mt,Tt),lt=new Be(0,0,Mt,Tt),gt=!1,Y=new Ei,nt=new zo,it=!1,_t=!1,dt=new Ce,Ot=new H,Dt=new Be,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ge(){return U===null?xt:1}let X=n;function Ne(L,q){return e.getContext(L,q)}let ce,we,wt,ve,jt,ie,B,R,j,yt,ut,Et,It,rt,at,Rt,G,ct,st,Ct,bt,At,Zt;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),X===null){let q="webgl2";if(X=Ne(q,L),X===null)throw Ne(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(L){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ee("WebGLRenderer: "+L.message),L}function de(){ce=new tm(X),ce.init(),bt=new F2(X,ce),we=new Hp(X,ce,t,bt),wt=new N2(X,ce),we.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),k=X.createFramebuffer(),E=X.createFramebuffer(),N=X.createFramebuffer(),ve=new im(X),jt=new v2,ie=new U2(X,ce,wt,jt,we,bt,ve),B=new Qp(C),R=new rd(X),At=new Gp(X,R),j=new em(X,R,ve,At),yt=new rm(X,j,R,At,ve),ct=new sm(X,we,ie),at=new Wp(jt),ut=new y2(C,B,ce,we,At,at),Et=new k2(C,jt),It=new S2,rt=new R2(ce),G=new kp(C,B,wt,yt,u,l),Rt=new D2(C,yt,we),Zt=new G2(X,ve,we,wt),st=new Vp(X,ce,ve),Ct=new nm(X,ce,ve),ve.programs=ut.programs,C.capabilities=we,C.extensions=ce,C.properties=jt,C.renderLists=It,C.shadowMap=Rt,C.state=wt,C.info=ve}_!==yn&&(P=new am(_,e.width,e.height,a,s,r));let St=new Ic(C,X);this.xr=St,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=ce.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ce.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(L){L!==void 0&&(xt=L,this.setSize(Mt,Tt,!1))},this.getSize=function(L){return L.set(Mt,Tt)},this.setSize=function(L,q,et=!0){if(St.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=L,Tt=q,e.width=Math.floor(L*xt),e.height=Math.floor(q*xt),et===!0&&(e.style.width=L+"px",e.style.height=q+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(Mt*xt,Tt*xt).floor()},this.setDrawingBufferSize=function(L,q,et){Mt=L,Tt=q,xt=et,e.width=Math.floor(L*et),e.height=Math.floor(q*et),this.setViewport(0,0,L,q)},this.setEffects=function(L){if(_===yn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let q=0;q<L.length;q++)if(L[q].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(V)},this.getViewport=function(L){return L.copy(tt)},this.setViewport=function(L,q,et,$){L.isVector4?tt.set(L.x,L.y,L.z,L.w):tt.set(L,q,et,$),wt.viewport(V.copy(tt).multiplyScalar(ge()).round())},this.getScissor=function(L){return L.copy(lt)},this.setScissor=function(L,q,et,$){L.isVector4?lt.set(L.x,L.y,L.z,L.w):lt.set(L,q,et,$),wt.scissor(ft.copy(lt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(L){wt.setScissorTest(gt=L)},this.setOpaqueSort=function(L){Vt=L},this.setTransparentSort=function(L){oe=L},this.getClearColor=function(L){return L.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,et=!0){let $=0;if(L){let Q=!1;if(U!==null){let Lt=U.texture.format;Q=g.has(Lt)}if(Q){let Lt=U.texture.type,Ht=m.has(Lt),Pt=G.getClearColor(),Bt=G.getClearAlpha(),Yt=Pt.r,ae=Pt.g,_e=Pt.b;Ht?(x[0]=Yt,x[1]=ae,x[2]=_e,x[3]=Bt,X.clearBufferuiv(X.COLOR,0,x)):(M[0]=Yt,M[1]=ae,M[2]=_e,M[3]=Bt,X.clearBufferiv(X.COLOR,0,M))}else $|=X.COLOR_BUFFER_BIT}q&&($|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&($|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&X.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),F=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),G.dispose(),It.dispose(),rt.dispose(),ie.dispose(),jt.dispose(),B.dispose(),yt.dispose(),j.dispose(),At.dispose(),Zt.dispose(),ut.dispose(),St.dispose(),St.removeEventListener("sessionstart",Kc),St.removeEventListener("sessionend",$c),Ui.stop()};function Kt(L){L.preventDefault(),dc("WebGLRenderer: Context Lost."),I=!0}function ue(){dc("WebGLRenderer: Context Restored."),I=!1;let L=ve.autoReset,q=Rt.enabled,et=Rt.autoUpdate,$=Rt.needsUpdate,Q=Rt.type;de(),ve.autoReset=L,Rt.enabled=q,Rt.autoUpdate=et,Rt.needsUpdate=$,Rt.type=Q}function Ut(L){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ae(L){let q=L.target;q.removeEventListener("dispose",Ae),Ke(q)}function Ke(L){gi(L),jt.remove(L)}function gi(L){let q=jt.get(L).programs;q!==void 0&&(q.forEach(function(et){ut.releaseProgram(et)}),L.isShaderMaterial&&ut.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,et,$,Q,Lt){q===null&&(q=Wt);let Ht=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Pt=E0(L,q,et,$,Q);wt.setMaterial($,Ht);let Bt=et.index,Yt=1;if($.wireframe===!0){if(Bt=j.getWireframeAttribute(et),Bt===void 0)return;Yt=2}let ae=et.drawRange,_e=et.attributes.position,Xt=ae.start*Yt,xe=(ae.start+ae.count)*Yt;Lt!==null&&(Xt=Math.max(Xt,Lt.start*Yt),xe=Math.min(xe,(Lt.start+Lt.count)*Yt)),Bt!==null?(Xt=Math.max(Xt,0),xe=Math.min(xe,Bt.count)):_e!=null&&(Xt=Math.max(Xt,0),xe=Math.min(xe,_e.count));let We=xe-Xt;if(We<0||We===1/0)return;At.setup(Q,$,Pt,et,Bt);let Le,Ie=st;if(Bt!==null&&(Le=R.get(Bt),Ie=Ct,Ie.setIndex(Le)),Q.isMesh)$.wireframe===!0?(wt.setLineWidth($.wireframeLinewidth*ge()),Ie.setMode(X.LINES)):Ie.setMode(X.TRIANGLES);else if(Q.isLine){let ln=$.linewidth;ln===void 0&&(ln=1),wt.setLineWidth(ln*ge()),Q.isLineSegments?Ie.setMode(X.LINES):Q.isLineLoop?Ie.setMode(X.LINE_LOOP):Ie.setMode(X.LINE_STRIP)}else Q.isPoints?Ie.setMode(X.POINTS):Q.isSprite&&Ie.setMode(X.TRIANGLES);if(Q.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Ie.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ln=Q._multiDrawStarts,qt=Q._multiDrawCounts,gn=Q._multiDrawCount,be=Bt?R.get(Bt).bytesPerElement:1,Fi=jt.get($).currentProgram.getUniforms();for(let cn=0;cn<gn;cn++)Fi.setValue(X,"_gl_DrawID",cn),Ie.render(ln[cn]/be,qt[cn])}else if(Q.isInstancedMesh)Ie.renderInstances(Xt,We,Q.count);else if(et.isInstancedBufferGeometry){let ln=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,qt=Math.min(et.instanceCount,ln);Ie.renderInstances(Xt,We,qt)}else Ie.render(Xt,We)};function Jc(L,q,et,$){F!==null&&L.isNodeMaterial&&F.setObject($,L),it===!0&&at.setState(L,et,!1),L.transparent===!0&&L.side===Re&&L.forceSinglePass===!1?(L.side=on,L.needsUpdate=!0,Ws(L,q,$),L.side=Li,L.needsUpdate=!0,Ws(L,q,$),L.side=Re):Ws(L,q,$)}this.compile=function(L,q,et=null){et===null&&(et=L),F!==null&&F.renderStart(L,q,et),S=rt.get(et),S.init(q),T.push(S),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),L!==et&&L.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),_t=this.localClippingEnabled,it=at.init(this.clippingPlanes,_t),it===!0&&at.setGlobalState(this.clippingPlanes,q),F!==null&&Rt.render(S.state.shadowsArray,et,q);let $=new Set;return L.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Lt=Q.material;if(Lt)if(Array.isArray(Lt))for(let Ht=0;Ht<Lt.length;Ht++){let Pt=Lt[Ht];Jc(Pt,et,q,Q),$.add(Pt)}else Jc(Lt,et,q,Q),$.add(Lt)}),S=T.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(L,q,et=null){let $=this.compile(L,q,et);return new Promise(Q=>{function Lt(){if($.forEach(function(Ht){let Bt=jt.get(Ht).currentProgram;(Bt===void 0||Bt.isReady())&&$.delete(Ht)}),$.size===0){Q(L);return}setTimeout(Lt,10)}ce.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let ll=null;function T0(L){ll&&ll(L)}function Kc(){Ui.stop()}function $c(){Ui.start()}let Ui=new Qu;Ui.setAnimationLoop(T0),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(L){ll=L,St.setAnimationLoop(L),L===null?Ui.stop():Ui.start()},St.addEventListener("sessionstart",Kc),St.addEventListener("sessionend",$c),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(L,q);let et=St.enabled===!0&&St.isPresenting===!0,$=P!==null&&(U===null||et)&&P.begin(C,U);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(q),q=St.getCamera()),L.isScene===!0&&L.onBeforeRender(C,L,q,U),S=rt.get(L,T.length),S.init(q),S.state.textureUnits=ie.getTextureUnits(),T.push(S),dt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?nt.setFromArrayCamera(q):Y.setFromProjectionMatrix(dt,Ln,q.reversedDepth),_t=this.localClippingEnabled,it=at.init(this.clippingPlanes,_t),b=It.get(L,y.length),b.init(),y.push(b),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Ht=C.xr.getDepthSensingMesh();Ht!==null&&cl(Ht,q,-1/0,C.sortObjects)}cl(L,q,0,C.sortObjects),b.finish(),F!==null&&F.updateLights(S.state.lightsArray),C.sortObjects===!0&&b.sort(Vt,oe),ne=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,ne&&G.addToRenderList(b,L),this.info.autoReset===!0&&this.info.reset(),it===!0&&at.beginShadows();let Q=S.state.shadowsArray;if(Rt.render(Q,L,q),it===!0&&at.endShadows(),($&&P.hasRenderPass())===!1){let Ht=b.opaque,Pt=b.transmissive;if(S.setupLights(),q.isArrayCamera){let Bt=q.cameras;if(Pt.length>0)for(let Yt=0,ae=Bt.length;Yt<ae;Yt++){let _e=Bt[Yt];Qc(Ht,Pt,L,_e)}ne&&G.render(L);for(let Yt=0,ae=Bt.length;Yt<ae;Yt++){let _e=Bt[Yt];jc(b,L,_e,_e.viewport)}}else Pt.length>0&&Qc(Ht,Pt,L,q),ne&&G.render(L),jc(b,L,q)}U!==null&&D===0&&(ie.updateMultisampleRenderTarget(U),ie.updateRenderTargetMipmap(U)),$&&P.end(C),L.isScene===!0&&L.onAfterRender(C,L,q),At.resetDefaultState(),W=-1,O=null,T.pop(),T.length>0?(S=T[T.length-1],ie.setTextureUnits(S.state.textureUnits),it===!0&&at.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,F!==null&&F.renderEnd()};function cl(L,q,et,$){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let Ht=q.isArrayCamera?nt:Y;if(!L.frustumCulled||L.intersectsFrustum(Ht)){$&&Dt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(dt);let Pt=yt.update(L),Bt=L.material;Bt.visible&&b.push(L,Pt,Bt,et,Dt.z,null,q)}}else if(L.isMesh||L.isLine||L.isPoints){let Ht=q.isArrayCamera?nt:Y;if(!L.frustumCulled||L.intersectsFrustum(Ht)){let Pt=yt.update(L),Bt=L.material;if($&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Dt.copy(L.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Dt.copy(Pt.boundingSphere.center)),Dt.applyMatrix4(L.matrixWorld).applyMatrix4(dt)),Array.isArray(Bt)){let Yt=Pt.groups;for(let ae=0,_e=Yt.length;ae<_e;ae++){let Xt=Yt[ae],xe=Bt[Xt.materialIndex];xe&&xe.visible&&b.push(L,Pt,xe,et,Dt.z,Xt,q)}}else Bt.visible&&b.push(L,Pt,Bt,et,Dt.z,null,q)}}}let Lt=L.children;for(let Ht=0,Pt=Lt.length;Ht<Pt;Ht++)cl(Lt[Ht],q,et,$)}function jc(L,q,et,$){let{opaque:Q,transmissive:Lt,transparent:Ht}=L;S.setupLightsView(et),it===!0&&at.setGlobalState(C.clippingPlanes,et),$&&wt.viewport(V.copy($)),Q.length>0&&jr(Q,q,et),Lt.length>0&&jr(Lt,q,et),Ht.length>0&&jr(Ht,q,et),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Qc(L,q,et,$){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Xt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new En(1,1,{generateMipmaps:!0,type:Xt?Vn:yn,minFilter:ui,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Lt=S.state.transmissionRenderTarget[$.id],Ht=$.viewport||V;Lt.setSize(Ht.z*C.transmissionResolutionScale,Ht.w*C.transmissionResolutionScale);let Pt=C.getRenderTarget(),Bt=C.getActiveCubeFace(),Yt=C.getActiveMipmapLevel();C.setRenderTarget(Lt),C.getClearColor(J),ot=C.getClearAlpha(),ot<1&&C.setClearColor(16777215,.5),C.clear(),ne&&G.render(et);let ae=C.toneMapping;C.toneMapping=Zn;let _e=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),it===!0&&at.setGlobalState(C.clippingPlanes,$),jr(L,et,$),ie.updateMultisampleRenderTarget(Lt),ie.updateRenderTargetMipmap(Lt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let xe=0,We=q.length;xe<We;xe++){let Le=q[xe],{object:Ie,geometry:ln,material:qt,group:gn}=Le;if(qt.side===Re&&Ie.layers.test($.layers)){let be=qt.side;qt.side=on,qt.needsUpdate=!0,th(Ie,et,$,ln,qt,gn),qt.side=be,qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(ie.updateMultisampleRenderTarget(Lt),ie.updateRenderTargetMipmap(Lt))}C.setRenderTarget(Pt,Bt,Yt),C.setClearColor(J,ot),_e!==void 0&&($.viewport=_e),C.toneMapping=ae}function jr(L,q,et){let $=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Lt=L.length;Q<Lt;Q++){let Ht=L[Q],{object:Pt,geometry:Bt,group:Yt}=Ht,ae=Ht.material;ae.allowOverride===!0&&$!==null&&(ae=$),Pt.layers.test(et.layers)&&th(Pt,q,et,Bt,ae,Yt)}}function th(L,q,et,$,Q,Lt){F!==null&&Q.isNodeMaterial&&F.setObject(L,Q),L.onBeforeRender(C,q,et,$,Q,Lt),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Q.onBeforeRender(C,q,et,$,L,Lt),Q.transparent===!0&&Q.side===Re&&Q.forceSinglePass===!1?(Q.side=on,Q.needsUpdate=!0,C.renderBufferDirect(et,q,$,Q,L,Lt),Q.side=Li,Q.needsUpdate=!0,C.renderBufferDirect(et,q,$,Q,L,Lt),Q.side=Re):C.renderBufferDirect(et,q,$,Q,L,Lt),L.onAfterRender(C,q,et,$,Q,Lt)}function eh(L){let q=0;for(let et of L)et.texture!==null&&q++;return q}function Ws(L,q,et){q.isScene!==!0&&(q=Wt);let $=jt.get(L),Q=S.state.lights,Lt=S.state.shadowsArray,Ht=Q.state.version,Pt=ut.getParameters(L,Q.state,Lt,q,et,S.state.lightProbeGridArray),Bt=ut.getProgramCacheKey(Pt),Yt=$.programs;$.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?q.environment:null,$.fog=q.fog;let ae=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;$.envMap=B.get(L.envMap||$.environment,ae),$.envMapRotation=$.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,Yt===void 0&&(L.addEventListener("dispose",Ae),Yt=new Map,$.programs=Yt,$.programVariants=new Map);let _e=Yt.get(Bt);if(_e!==void 0){if($.currentProgram===_e&&$.lightsStateVersion===Ht)return ih(L,Pt),_e}else Pt.uniforms=ut.getUniforms(L),F!==null&&L.isNodeMaterial&&F.build(L,et,Pt),L.onBeforeCompile(Pt,C),_e=ut.acquireProgram(Pt,Bt),Yt.set(Bt,_e),$.uniforms=Pt.uniforms;let Xt=$.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xt.clippingPlanes=at.uniform),ih(L,Pt),$.needsLights=R0(L),$.lightsStateVersion=Ht,$.needsLights&&(Xt.ambientLightColor.value=Q.state.ambient,Xt.lightProbe.value=Q.state.probe,Xt.sunLights.value=Q.state.sun,Xt.sunLightShadows.value=Q.state.sunShadow,Xt.directionalLights.value=Q.state.directional,Xt.directionalLightShadows.value=Q.state.directionalShadow,Xt.spotLights.value=Q.state.spot,Xt.spotLightShadows.value=Q.state.spotShadow,Xt.rectAreaLights.value=Q.state.rectArea,Xt.ltc_1.value=Q.state.rectAreaLTC1,Xt.ltc_2.value=Q.state.rectAreaLTC2,Xt.pointLights.value=Q.state.point,Xt.pointLightShadows.value=Q.state.pointShadow,Xt.hemisphereLights.value=Q.state.hemi,Xt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Xt.sunShadowCascade.value=Q.state.sunShadowCascade,Xt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Xt.spotLightMatrix.value=Q.state.spotLightMatrix,Xt.spotLightMap.value=Q.state.spotLightMap,Xt.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=eh(S.state.lightProbeGridArray),$.currentProgram=_e,$.uniformsList=null,_e}function w0(L,q,et,$,Q){let Lt=jt.get(L),Ht=Lt.currentProgram.id+","+$+","+Q,Pt=Lt.programVariants.get(Ht);return Pt===void 0?(Pt=Ws(L,q,et),Lt.programVariants.set(Ht,Pt)):(Lt.currentProgram=Pt,Lt.uniformsList=null,Lt.outputColorSpace=$,Lt.toneMapping=Q),Pt}function nh(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=Bs.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function ih(L,q){let et=jt.get(L);et.outputColorSpace=q.outputColorSpace,et.batching=q.batching,et.batchingColor=q.batchingColor,et.instancing=q.instancing,et.instancingColor=q.instancingColor,et.instancingMorph=q.instancingMorph,et.skinning=q.skinning,et.morphTargets=q.morphTargets,et.morphNormals=q.morphNormals,et.morphColors=q.morphColors,et.morphTargetsCount=q.morphTargetsCount,et.numClippingPlanes=q.numClippingPlanes,et.numIntersection=q.numClipIntersection,et.vertexAlphas=q.vertexAlphas,et.vertexTangents=q.vertexTangents,et.toneMapping=q.toneMapping}function E0(L,q,et,$,Q){q.isScene!==!0&&(q=Wt),ie.resetTextureUnits();let Lt=q.fog,Ht=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?q.environment:null,Pt=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ye.workingColorSpace,Bt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Yt=B.get($.envMap||Ht,Bt),ae=$.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,_e=!!et.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!et.morphAttributes.position,xe=!!et.morphAttributes.normal,We=!!et.morphAttributes.color,Le=Zn;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Le=C.toneMapping);let Ie=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ln=Ie!==void 0?Ie.length:0,qt=jt.get($),gn=S.state.lights;if(it===!0&&(_t===!0||L!==O)){let ze=L===O&&$.id===W;at.setState($,L,ze)}let be=!1,Fi=!1;$.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==gn.state.version||Q.isBatchedMesh&&qt.batching===!1||!Q.isBatchedMesh&&qt.batching===!0||Q.isBatchedMesh&&qt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&qt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&qt.instancing===!1||!Q.isInstancedMesh&&qt.instancing===!0||Q.isSkinnedMesh&&qt.skinning===!1||!Q.isSkinnedMesh&&qt.skinning===!0||Q.isInstancedMesh&&qt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&qt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&qt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&qt.instancingMorph===!1&&Q.morphTexture!==null||qt.envMap!==Yt||$.fog===!0&&qt.fog!==Lt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==at.numPlanes||qt.numIntersection!==at.numIntersection)||qt.vertexAlphas!==ae||qt.vertexTangents!==_e||qt.morphTargets!==Xt||qt.morphNormals!==xe||qt.morphColors!==We||qt.morphTargetsCount!==ln||qt.numLightProbeGrids!==eh(S.state.lightProbeGridArray)?be=!0:(qt.outputColorSpace!==Pt||qt.toneMapping!==Le)&&(Fi=!0):(be=!0,qt.__version=$.version);let cn=qt.currentProgram;(be===!0||Fi===!0)&&(cn=Fi===!0?w0($,q,Q,Pt,Le):Ws($,q,Q),F&&$.isNodeMaterial&&F.onUpdateProgram($,cn,qt));let Qr=!1,_i=!1,Oi=!1,Me=cn.getUniforms(),sn=qt.uniforms;if(wt.useProgram(cn.program)&&(Qr=!0,_i=!0,Oi=!0),$.id!==W&&(W=$.id,_i=!0),Qr||O!==L){wt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Me.setValue(X,"projectionMatrix",L.projectionMatrix),Me.setValue(X,"viewMatrix",L.matrixWorldInverse);let $e=Me.map.cameraPosition;$e!==void 0&&$e.setValue(X,Ot.setFromMatrixPosition(L.matrixWorld)),we.logarithmicDepthBuffer&&Me.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Me.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),O!==L&&(O=L,_i=!0,Oi=!0)}if(qt.needsLights&&(gn.state.sunShadowMap.length>0&&Me.setValue(X,"sunShadowMap",gn.state.sunShadowMap,ie),gn.state.directionalShadowMap.length>0&&Me.setValue(X,"directionalShadowMap",gn.state.directionalShadowMap,ie),gn.state.spotShadowMap.length>0&&Me.setValue(X,"spotShadowMap",gn.state.spotShadowMap,ie),gn.state.pointShadowMap.length>0&&Me.setValue(X,"pointShadowMap",gn.state.pointShadowMap,ie)),Q.isSkinnedMesh){Me.setOptional(X,Q,"bindMatrix"),Me.setOptional(X,Q,"bindMatrixInverse");let ze=Q.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Me.setValue(X,"boneTexture",ze.boneTexture,ie))}Q.isBatchedMesh&&(Me.setOptional(X,Q,"batchingTexture"),Me.setValue(X,"batchingTexture",Q._matricesTexture,ie),Me.setOptional(X,Q,"batchingIdTexture"),Me.setValue(X,"batchingIdTexture",Q._indirectTexture,ie),Me.setOptional(X,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Me.setValue(X,"batchingColorTexture",Q._colorsTexture,ie));let Fn=et.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ct.update(Q,et,cn),(_i||qt.receiveShadow!==Q.receiveShadow)&&(qt.receiveShadow=Q.receiveShadow,Me.setValue(X,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&q.environment!==null&&(sn.envMapIntensity.value=q.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=H2()),_i){if(Me.setValue(X,"toneMappingExposure",C.toneMappingExposure),qt.needsLights&&A0(sn,Oi),Lt&&$.fog===!0&&Et.refreshFogUniforms(sn,Lt),Et.refreshMaterialUniforms(sn,$,xt,Tt,S.state.transmissionRenderTarget[L.id]),qt.needsLights&&qt.numLightProbeGrids>0){let ze=v,$e=0;for(let Qn of S.state.lightProbeGridArray)Qn.texture!==null&&(ze.textures[$e]=Qn.texture,ze.min[$e]=Qn.boundingBox.min,ze.max[$e]=Qn.boundingBox.max,ze.resolution[$e]=Qn.resolution,$e++);for(let Qn in ze)ze[Qn].length=$e;sn.probesSH.value=ze.textures,sn.probesMin.value=ze.min,sn.probesMax.value=ze.max,sn.probesResolution.value=ze.resolution}Bs.upload(X,nh(qt),sn,ie)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Bs.upload(X,nh(qt),sn,ie),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Me.setValue(X,"center",Q.center),Me.setValue(X,"modelViewMatrix",Q.modelViewMatrix),Me.setValue(X,"normalMatrix",Q.normalMatrix),Me.setValue(X,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let ze=$.uniformsGroups;for(let $e=0,Qn=ze.length;$e<Qn;$e++){let rh=ze[$e];Zt.update(rh,cn),Zt.bind(rh,cn)}}return cn}function A0(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.sunLights.needsUpdate=q,L.sunLightShadows.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function R0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(L,q,et){let $=jt.get(L);$.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),jt.get(L.texture).__webglTexture=q,jt.get(L.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:et,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){let et=jt.get(L);et.__webglFramebuffer=q,et.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,et=0){U=L,z=q,D=et;let $=null,Q=!1,Lt=!1;if(L){let Pt=jt.get(L);if(Pt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(X.FRAMEBUFFER,Pt.__webglFramebuffer),V.copy(L.viewport),ft.copy(L.scissor),vt=L.scissorTest,wt.viewport(V),wt.scissor(ft),wt.setScissorTest(vt),W=-1;return}else if(Pt.__webglFramebuffer===void 0)ie.setupRenderTarget(L);else if(Pt.__hasExternalTextures)ie.rebindTextures(L,jt.get(L.texture).__webglTexture,jt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ae=L.depthTexture;if(Pt.__boundDepthTexture!==ae){if(ae!==null&&jt.has(ae)&&(L.width!==ae.image.width||L.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(L)}}let Bt=L.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Lt=!0);let Yt=jt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[q])?$=Yt[q][et]:$=Yt[q],Q=!0):L.samples>0&&ie.useMultisampledRTT(L)===!1?$=jt.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?$=Yt[et]:$=Yt,V.copy(L.viewport),ft.copy(L.scissor),vt=L.scissorTest}else V.copy(tt).multiplyScalar(xt).floor(),ft.copy(lt).multiplyScalar(xt).floor(),vt=gt;if(et!==0&&($=k),wt.bindFramebuffer(X.FRAMEBUFFER,$)&&wt.drawBuffers(L,$),wt.viewport(V),wt.scissor(ft),wt.setScissorTest(vt),Q){let Pt=jt.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pt.__webglTexture,et)}else if(Lt){let Pt=q;for(let Bt=0;Bt<L.textures.length;Bt++){let Yt=jt.get(L.textures[Bt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Bt,Yt.__webglTexture,et,Pt)}}else if(L!==null&&et!==0){let Pt=jt.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pt.__webglTexture,et)}W=-1};function sh(L){let q=jt.get(L);return(q.__readFormat!==L.format||q.__readType!==L.type)&&(q.__readFormat=L.format,q.__readType=L.type,q.__formatReadable=we.textureFormatReadable(L.format),q.__typeReadable=we.textureTypeReadable(L.type)),q}this.readRenderTargetPixels=function(L,q,et,$,Q,Lt,Ht,Pt=0){if(!(L&&L.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=jt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){wt.bindFramebuffer(X.FRAMEBUFFER,Bt);try{let Yt=L.textures[Pt],ae=Yt.format,_e=Yt.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pt);let Xt=sh(Yt);if(Xt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-$&&et>=0&&et<=L.height-Q&&X.readPixels(q,et,$,Q,bt.convert(ae),bt.convert(_e),Lt)}finally{let Yt=U!==null?jt.get(U).__webglFramebuffer:null;wt.bindFramebuffer(X.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(L,q,et,$,Q,Lt,Ht,Pt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=jt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(q>=0&&q<=L.width-$&&et>=0&&et<=L.height-Q){wt.bindFramebuffer(X.FRAMEBUFFER,Bt);let Yt=L.textures[Pt],ae=Yt.format,_e=Yt.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pt);let Xt=sh(Yt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,xe),X.bufferData(X.PIXEL_PACK_BUFFER,Lt.byteLength,X.STREAM_READ),X.readPixels(q,et,$,Q,bt.convert(ae),bt.convert(_e),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let We=U!==null?jt.get(U).__webglFramebuffer:null;wt.bindFramebuffer(X.FRAMEBUFFER,We);let Le=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await vu(X,Le,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,xe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Lt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(xe),X.deleteSync(Le),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,et=0){let $=Math.pow(2,-et),Q=Math.floor(L.image.width*$),Lt=Math.floor(L.image.height*$),Ht=q!==null?q.x:0,Pt=q!==null?q.y:0;ie.setTexture2D(L,0),X.copyTexSubImage2D(X.TEXTURE_2D,et,0,0,Ht,Pt,Q,Lt),wt.unbindTexture()},this.copyTextureToTexture=function(L,q,et=null,$=null,Q=0,Lt=0){let Ht,Pt,Bt,Yt,ae,_e,Xt,xe,We,Le=L.isCompressedTexture?L.mipmaps[Lt]:L.image;if(et!==null)Ht=et.max.x-et.min.x,Pt=et.max.y-et.min.y,Bt=et.isBox3?et.max.z-et.min.z:1,Yt=et.min.x,ae=et.min.y,_e=et.isBox3?et.min.z:0;else{let Me=Math.pow(2,-Q);Ht=Math.floor(Le.width*Me),Pt=Math.floor(Le.height*Me),L.isDataArrayTexture?Bt=Le.depth:L.isData3DTexture?Bt=Math.floor(Le.depth*Me):Bt=1,Yt=0,ae=0,_e=0}$!==null?(Xt=$.x,xe=$.y,We=$.z):(Xt=0,xe=0,We=0);let Ie=bt.convert(q.format),ln=bt.convert(q.type),qt;q.isData3DTexture?(ie.setTexture3D(q,0),qt=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ie.setTexture2DArray(q,0),qt=X.TEXTURE_2D_ARRAY):(ie.setTexture2D(q,0),qt=X.TEXTURE_2D),wt.activeTexture(X.TEXTURE0),wt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),wt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),wt.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let gn=wt.getParameter(X.UNPACK_ROW_LENGTH),be=wt.getParameter(X.UNPACK_IMAGE_HEIGHT),Fi=wt.getParameter(X.UNPACK_SKIP_PIXELS),cn=wt.getParameter(X.UNPACK_SKIP_ROWS),Qr=wt.getParameter(X.UNPACK_SKIP_IMAGES);wt.pixelStorei(X.UNPACK_ROW_LENGTH,Le.width),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Le.height),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,Yt),wt.pixelStorei(X.UNPACK_SKIP_ROWS,ae),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,_e);let _i=L.isDataArrayTexture||L.isData3DTexture,Oi=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){let Me=jt.get(L),sn=jt.get(q),Fn=jt.get(Me.__renderTarget),ze=jt.get(sn.__renderTarget);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Fn.__webglFramebuffer),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let $e=0;$e<Bt;$e++)_i&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,jt.get(L).__webglTexture,Q,_e+$e),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,jt.get(q).__webglTexture,Lt,We+$e)),X.blitFramebuffer(Yt,ae,Yt+Ht,ae+Pt,Xt,xe,Xt+Ht,xe+Pt,X.DEPTH_BUFFER_BIT,X.NEAREST);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Q!==0||L.isRenderTargetTexture||jt.has(L)){let Me=jt.get(L),sn=jt.get(q);wt.bindFramebuffer(X.READ_FRAMEBUFFER,E),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,N);for(let Fn=0;Fn<Bt;Fn++)_i?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.__webglTexture,Q,_e+Fn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Me.__webglTexture,Q),Oi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,sn.__webglTexture,Lt,We+Fn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,sn.__webglTexture,Lt),Q!==0?X.blitFramebuffer(Yt,ae,Yt+Ht,ae+Pt,Xt,xe,Xt+Ht,xe+Pt,X.COLOR_BUFFER_BIT,X.NEAREST):Oi?X.copyTexSubImage3D(qt,Lt,Xt,xe,We+Fn,Yt,ae,Ht,Pt):X.copyTexSubImage2D(qt,Lt,Xt,xe,Yt,ae,Ht,Pt);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Oi?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(qt,Lt,Xt,xe,We,Ht,Pt,Bt,Ie,ln,Le.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(qt,Lt,Xt,xe,We,Ht,Pt,Bt,Ie,Le.data):X.texSubImage3D(qt,Lt,Xt,xe,We,Ht,Pt,Bt,Ie,ln,Le):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Lt,Xt,xe,Ht,Pt,Ie,ln,Le.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Lt,Xt,xe,Le.width,Le.height,Ie,Le.data):X.texSubImage2D(X.TEXTURE_2D,Lt,Xt,xe,Ht,Pt,Ie,ln,Le);wt.pixelStorei(X.UNPACK_ROW_LENGTH,gn),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,be),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,Fi),wt.pixelStorei(X.UNPACK_SKIP_ROWS,cn),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,Qr),Lt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(qt),wt.unbindTexture()},this.initRenderTarget=function(L){jt.get(L).__webglFramebuffer===void 0&&ie.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ie.setTextureCube(L,0):L.isData3DTexture?ie.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ie.setTexture2DArray(L,0):ie.setTexture2D(L,0),wt.unbindTexture()},this.resetState=function(){z=0,D=0,U=null,wt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var ja=["#784a39","#d8c9b3","#a38f7c","#e6dac5","#9c6d53","#86503c","#fffffa","#6d3a2a","#939cbe","#8f8b85","#895b46","#824634","#b6a38c","#f6ebd6","#78655a","#8d7d70","#e79078","#764130","#c1b4a2","#a19a93"],Lc=[-1283,434,337,188,107,15,592,2277,399,138,86,5,2305,-635,182,175,81,7,2911,244,251,109,61,3,-2161,-576,204,193,78,17,3025,307,247,100,62,3,1488,-3088,220,161,8,17,-1495,3544,239,138,74,11,1454,1781,184,155,144,0,1945,-374,208,139,73,13,3081,-37,183,141,65,5,-1093,-2247,265,87,82,19,3138,365,242,97,62,3,367,3208,338,70,77,17,-160,-2496,192,139,90,7,1655,1884,209,94,144,1,3200,-1241,165,136,74,17,-269,-2319,168,115,90,7,-337,3399,143,134,80,11,1870,-3138,195,94,0,7,3298,-802,174,118,0,17,1101,3141,146,121,71,17,3572,-838,142,136,85,1,3307,-1150,151,125,5,17,3304,1303,166,128,164,17,-2281,-3123,162,99,72,11,-1100,3415,164,129,63,17,-2147,-2662,140,137,169,18,3903,-207,139,133,0,7,2782,-905,129,126,82,17,-1955,2011,142,138,140,7,167,-1738,115,114,168,16,2854,-1873,158,104,165,9,2809,197,211,74,60,3,3092,-1263,146,95,73,12,-707,2141,142,86,0,13,240,1602,193,73,51,13,-2649,2474,123,111,49,6,-2671,901,132,128,54,11,-1367,-2720,126,120,162,11,2851,-1733,155,95,82,0,2196,-1540,140,103,69,3,879,-2798,150,99,53,16,-929,3136,180,47,90,13,916,2477,144,91,153,1,1852,462,161,76,157,2,3069,126,222,43,152,1,-402,-3146,180,83,163,17,551,-2966,165,88,54,11,-697,1517,148,91,6,0,3390,637,172,78,158,1,929,-664,126,72,167,3,-318,-2620,115,94,90,7,2677,2796,111,104,56,11,961,3071,144,81,161,13,976,-2688,178,70,55,16,-2521,-884,116,100,84,11,2528,-1424,111,78,8,11,-957,-2195,150,75,67,9,644,3798,139,76,4,7,1751,365,111,106,76,2,-169,1840,106,93,94,17,-1821,-1053,136,77,90,0,794,1593,136,50,90,9,170,2496,107,104,103,17,2546,-3005,141,60,77,13,-2323,2506,105,74,48,6,-935,-1978,150,57,75,3,951,-2578,101,84,177,16,3041,-1701,89,81,178,17,-2709,2567,112,87,143,17,-1829,1224,165,59,146,0,-2173,1425,98,96,177,3,-1917,1861,101,82,146,7,3115,2129,80,76,157,1,209,-1481,97,71,0,18,826,2025,117,72,173,19,39,-879,112,79,175,3,3570,-88,107,78,87,9,865,332,86,83,0,9,-53,-2146,138,63,79,18,3459,501,101,84,164,16,-1007,-2044,92,72,162,3,1911,3410,90,84,45,2,1915,-215,109,74,176,0,2362,-2013,83,68,84,18,-760,-3036,114,64,73,12,-1374,2946,164,49,82,7,2561,-2677,77,53,90,13,-2706,60,86,85,73,7,1644,2233,130,54,137,7,-1756,-1260,118,53,0,19,-12,-2410,78,60,86,1,52,-2412,90,74,76,17,1020,-658,122,53,72,3,1124,-552,93,76,66,3,962,1508,85,77,161,19,-2769,-644,133,41,90,2,-1505,-274,118,59,90,7,2119,-568,82,82,166,2,1407,-1722,84,69,160,3,2147,-1169,92,60,162,1,-1418,-2501,127,52,86,9,-1777,-2758,116,54,158,19,3244,1826,100,44,145,18,-89,-3168,115,35,0,5,-706,2750,92,53,0,1,1784,-2686,75,65,18,18,3100,-1812,79,61,171,18,-935,2992,77,41,90,3,-2614,-867,84,66,8,9,-953,2862,81,67,84,3,-929,1681,65,59,0,6,339,1993,71,64,13,19,2688,-2818,74,53,90,9,-2204,-156,103,49,81,7,-1214,3337,74,60,67,12,-1700,-1068,59,53,90,19,2126,-1120,93,48,159,15,-1704,101,88,57,121,1,-595,-3144,84,57,79,2,-1911,-1248,77,44,90,19,-2691,1697,74,53,151,18,1544,-2943,89,44,90,19,1774,-2270,77,62,90,11,-410,3870,76,57,114,2,-374,-1359,69,66,86,9,2288,-1791,68,65,174,3,-1744,-1781,77,55,146,2,75,3189,68,65,90,12,344,-2953,73,56,135,11,-1888,-2756,76,52,167,18,-937,1458,68,50,90,6,698,3552,71,56,0,19,3184,-2138,65,56,0,17,1229,-1005,68,51,147,10,486,-834,62,55,69,6,-724,3521,69,51,104,10,2171,-1271,59,57,63,13,1135,3446,72,48,58,2,2930,2257,100,35,0,12,335,2381,71,47,0,14,-2769,-1856,83,41,90,7,3937,22,151,109,93,5,3819,-333,151,109,0,5,3630,-1396,151,109,87,17,3548,-1537,151,109,87,17,3489,-1006,151,109,12,5,3477,-1230,151,109,90,11,3453,-486,151,109,174,0,3359,-947,151,109,99,5,3335,-1656,151,109,177,17,3323,93,151,109,159,5,3311,1605,151,109,66,17,3205,-1974,151,109,177,17,3134,1534,151,109,165,5,3122,-722,151,109,177,4,3111,1664,151,109,159,11,3063,1983,151,109,63,0,3051,-841,151,109,171,11,3016,-994,151,109,168,5,3004,-604,151,109,0,17,2922,2349,151,109,165,17,2827,-380,151,109,165,17,2792,-2577,151,109,3,17,2768,-652,151,109,168,17,2744,1203,151,109,165,0,2744,-1431,151,109,6,15,2638,2408,151,109,159,5,2603,-474,151,109,78,17,2591,152,151,109,159,18,2520,-2423,151,109,90,5,2496,-1927,151,109,87,17,2461,-1171,151,109,84,0,2402,-155,151,109,162,0,2355,-805,151,109,87,11,2284,-451,151,109,168,11,2154,2845,151,109,66,19,2095,-73,151,109,162,18,2083,518,151,109,66,9,2083,-2849,151,109,153,0,2012,3246,151,109,150,0,2e3,-687,151,109,159,0,1941,2620,151,109,153,11,1941,-2317,151,109,99,11,1894,-2919,151,109,66,17,1847,2219,151,109,54,5,1847,-1880,151,109,66,17,1799,-3002,151,109,72,17,1706,-580,151,109,69,1,1669,-1384,151,109,75,0,1587,2349,151,109,144,10,1540,-2636,151,109,6,17,1528,3435,151,109,162,11,1528,2821,151,109,156,0,1492,2254,151,109,54,0,1457,2065,151,109,147,17,1421,81,151,109,69,9,1351,3294,151,109,153,17,1339,778,151,109,84,0,1327,2420,151,109,153,0,1292,2266,151,109,150,11,1209,1947,151,109,141,17,1197,2384,151,109,60,17,1185,3305,151,109,75,17,1185,-2837,151,109,138,0,1150,45,151,109,66,10,1138,-2329,151,109,168,7,1079,2585,151,109,159,0,1079,2361,151,109,63,5,1079,199,151,109,153,9,984,2254,151,109,147,17,949,163,151,109,66,9,949,-2258,151,109,81,9,925,3459,151,109,63,11,902,2715,151,109,66,17,878,-1974,151,109,84,9,854,3636,151,109,174,17,854,1841,151,109,168,5,843,2325,151,109,63,0,736,3093,151,109,165,17,665,-770,151,109,75,17,465,-1573,151,109,78,17,370,-1963,151,109,78,17,299,-3073,151,109,144,11,264,-2069,151,109,165,17,240,2242,151,109,96,17,228,1853,151,109,27,12,217,2065,151,109,90,17,87,1983,151,109,90,0,51,2597,151,109,102,10,-43,1616,151,109,63,10,-55,3069,151,109,93,17,-55,2880,151,109,9,17,-91,2195,151,109,84,11,-102,2691,151,109,3,17,-173,-994,151,109,174,5,-315,1817,151,109,177,17,-386,-2270,151,109,84,17,-398,3695,151,109,15,17,-398,2845,151,109,177,17,-409,1534,151,109,84,17,-445,1923,151,109,177,17,-457,-2624,151,109,87,11,-657,2550,151,109,171,11,-717,-1904,151,109,81,7,-739,-1466,151,109,84,1,-881,-1419,151,109,168,1,-917,-2943,151,109,168,5,-929,3483,151,109,78,17,-976,1581,151,109,0,17,-1035,-3073,151,109,78,11,-1059,-1526,151,109,78,0,-1106,1805,151,109,174,7,-1118,2242,151,109,168,5,-1154,-2955,151,109,171,5,-1154,-3097,151,109,81,11,-1201,-2754,151,109,75,9,-1248,-734,151,109,96,11,-1260,-876,151,109,177,11,-1295,-994,151,109,9,11,-1390,-262,151,109,81,9,-1390,-2317,151,109,78,17,-1413,-1939,151,109,84,17,-1437,2372,151,109,168,11,-1449,-1112,151,109,3,0,-1590,-143,151,109,84,18,-1626,-2223,151,109,87,7,-1638,1687,151,109,72,17,-1650,3435,151,109,168,11,-1650,-2884,151,109,87,18,-1697,1817,151,109,162,7,-1709,2679,151,109,174,0,-1768,-2081,151,109,78,5,-1814,3117,151,109,81,3,-1815,-734,151,109,168,0,-1862,-3061,151,109,78,17,-1885,778,151,109,108,1,-1898,3258,151,109,171,19,-1921,-2258,151,109,168,17,-1992,1227,151,109,153,17,-2004,3093,151,109,78,17,-2027,2432,151,109,66,6,-2110,-2412,151,109,72,11,-2145,2397,151,109,66,6,-2239,2290,151,109,153,6,-2264,-344,151,109,165,11,-2264,-1077,151,109,177,17,-2276,-1219,151,109,90,0,-2288,-1384,151,109,87,19,-2358,-2352,151,109,159,5,-2370,-203,151,109,174,7,-2405,2385,151,109,54,6,-2406,-510,151,109,78,7,-2417,-699,151,109,75,7,-2429,2750,151,109,150,17,-2477,-37,151,109,81,7,-2524,2987,151,109,69,11,-2524,-1620,151,109,87,5,-2559,801,151,109,156,19,-2559,152,151,109,168,17,-2559,-663,151,109,81,7,-2583,-2813,151,109,171,7,-2618,-1053,151,109,81,17,-2630,-415,151,109,171,11,-1661,849,151,109,132,12,-2381,2231,151,109,153,6,-2618,577,151,109,153,0,193,-2234,151,109,75,17,-31,3825,151,109,102,17,3312,318,151,109,66,3,1292,-2553,151,109,81,17,819,3754,151,109,168,17,725,3400,151,109,168,0,264,3424,151,109,177,11,-1095,2880,151,109,78,17,1516,270,151,109,156,5,1020,-2943,151,109,54,17,-1921,-2447,151,109,168,11,-279,2089,151,109,162,11,-409,-2045,151,109,78,11,-1532,2738,151,109,78,11,1457,2927,151,109,159,0,1103,-1679,151,109,78,17,512,-2471,151,109,0,17,311,3010,151,109,84,17,-2524,1534,151,109,60,11,1055,-1892,151,109,75,17,760,-2553,151,109,93,17,-1047,-2766,151,109,75,17,3666,837,151,109,66,5,1587,1983,151,109,144,9,1055,1593,151,109,63,0,2425,69,151,109,69,5,1528,2656,151,109,63,4,1907,-911,151,109,60,3,-2523,2314,151,109,57,6,-504,2042,151,109,177,17,2402,2833,151,109,57,17,-2075,-155,151,109,171,7,1658,1061,151,109,78,0,1528,-1065,151,109,69,10,394,-2577,151,109,78,11,-126,3577,151,109,12,17,-539,-2246,151,109,81,0,2933,-2293,151,109,87,0,2969,-1301,151,109,165,5,996,-970,151,109,75,0,3784,-923,151,109,78,0,1504,-2116,151,109,87,17,3193,2278,151,109,168,10,1941,2361,151,109,54,5,1292,2892,151,109,159,14,-2110,1853,151,109,165,17,-2441,-2565,151,109,159,17,-952,-639,151,109,39,1,1929,3069,151,109,54,10,-1118,2396,151,109,75,0,902,1227,151,109,135,15,1032,-1289,151,109,165,0,-1957,-545,151,109,165,17,-609,1688,151,109,90,13,2650,1463,151,109,162,0,63,-1915,151,109,159,5,1729,3176,151,109,51,19,2177,-864,151,109,81,17,3642,364,151,109,159,17,3819,364,127,92,171,17,3701,-510,127,92,171,11,3642,-262,127,92,90,17,3453,1380,127,92,63,17,3406,1888,127,92,66,17,3276,-640,127,92,177,5,3230,483,127,92,66,3,3217,1404,127,92,171,2,3205,-2305,127,92,0,7,3181,1227,127,92,75,9,3158,-1679,127,92,90,11,3122,-1089,127,92,171,5,3028,1817,127,92,156,19,3028,1156,127,92,75,17,3016,-1514,127,92,84,17,2969,-333,127,92,159,11,2768,2538,127,92,162,11,2626,2656,127,92,60,0,2567,884,127,92,75,5,2556,-1714,127,92,90,6,2508,-2565,127,92,87,5,2461,-321,127,92,168,17,2449,518,127,92,72,17,2449,-1597,127,92,93,17,2449,-2116,127,92,168,17,2414,2479,127,92,57,5,2343,-37,127,92,72,11,2284,-1348,127,92,171,8,2036,-1006,127,92,159,11,1811,2868,127,92,51,5,1811,-2364,127,92,9,11,1681,-2730,127,92,105,5,1622,-2837,127,92,12,5,1599,-1560,127,92,75,3,1516,-1774,127,92,168,17,1457,-2341,127,92,87,7,1410,1002,127,92,165,0,1410,-2471,127,92,87,17,1398,1923,127,92,54,11,1363,-1549,127,92,177,3,1339,-2860,127,92,54,17,1327,2136,127,92,54,11,1292,2679,127,92,153,5,1292,1841,127,92,144,0,1292,624,127,92,171,15,1197,1687,127,92,147,17,1162,2798,127,92,159,11,1126,-1514,127,92,0,11,925,2112,127,92,57,11,819,-1774,127,92,171,11,795,2183,127,92,159,5,784,-1443,127,92,174,11,748,2939,127,92,66,4,748,-2801,127,92,57,16,606,-1431,127,92,174,7,512,2738,127,92,78,11,453,2868,127,92,75,11,441,2183,127,92,0,11,347,-911,127,92,78,19,287,3624,127,92,9,5,217,-1608,127,92,87,11,205,-1845,127,92,165,16,169,-2530,127,92,75,11,51,2219,127,92,90,17,-102,-2293,127,92,90,7,-161,3128,127,92,87,17,-161,-1868,127,92,168,7,-244,2727,127,92,90,17,-256,3672,127,92,12,17,-256,2490,127,92,90,11,-303,-1006,127,92,84,15,-327,3140,127,92,87,0,-433,1675,127,92,90,17,-457,-1703,127,92,171,17,-492,2172,127,92,3,17,-504,3140,127,92,87,0,-516,-2778,127,92,87,17,-575,-1537,127,92,81,17,-752,-2116,127,92,84,11,-929,3294,127,92,87,11,-953,-1726,127,92,174,17,-976,2338,127,92,81,3,-1189,-2282,127,92,81,5,-1224,3128,127,92,84,11,-1354,-1655,127,92,60,1,-1390,1758,127,92,162,17,-1413,2231,127,92,78,7,-1425,3235,127,92,69,17,-1543,-1998,127,92,84,5,-1579,-1100,127,92,90,5,-1721,-1183,127,92,0,9,-1780,-581,127,92,81,10,-1780,-2364,127,92,90,17,-1803,-888,127,92,162,0,-1874,175,127,92,6,17,-1874,-1372,127,92,141,11,-1910,-1053,127,92,81,17,-1945,-2140,127,92,159,5,-1957,1628,127,92,165,11,-2099,2786,127,92,72,17,-2264,1652,127,92,165,17,-2288,2703,127,92,150,7,-2323,3022,127,92,69,7,-2394,-864,127,92,81,17,-2417,-2022,127,92,156,7,-2417,-2742,127,92,171,7,-2429,1723,127,92,174,17,-2441,-2990,127,92,162,7,-2465,-1242,127,92,87,11,-2477,-1396,127,92,87,17,-2559,-2093,127,92,153,7,-2666,-746,127,92,84,7,-2689,-2518,127,92,72,17,-2701,754,127,92,153,7,2803,2219,127,92,72,0,-657,3152,127,92,99,10,-1473,2987,127,92,81,11,2060,-1230,127,92,69,3,1421,-1915,127,92,81,7,1221,-923,127,92,63,1,1173,2207,127,92,54,17,1941,-120,127,92,162,11,-2713,-1443,127,92,177,17,2992,-2506,127,92,87,2,2862,-215,127,92,63,11,2047,2550,127,92,150,0,1091,1758,127,92,147,7,984,3802,127,92,171,7,902,-2400,127,92,168,11,3513,1747,127,92,69,3,3230,188,127,92,156,1,866,3317,127,92,159,17,429,1699,127,92,153,7,2898,1475,127,92,63,0,1847,2514,127,92,60,11,606,3707,127,92,0,11,-1650,-2577,127,92,72,17,-1886,-2648,127,92,78,0,-2158,-37,127,92,171,7,1587,-1927,127,92,69,5,-2713,-203,127,92,168,7,-468,-1915,127,92,168,14,-1236,2987,127,92,87,11,-2205,1545,127,92,75,17,3807,22,127,92,3,11,2874,-498,127,92,171,17,1610,778,127,92,81,0,-976,2526,127,92,78,10,-1780,-2908,127,92,174,7,1055,1923,127,92,60,17,-244,1959,127,92,174,2,-1319,-2530,127,92,165,9,3394,-1396,127,92,177,11,1811,-781,127,92,60,1,-1898,34,127,92,174,11,-173,-2034,127,92,165,17,-1366,1286,127,92,69,2,-1768,955,127,92,105,18,819,-1266,127,92,81,17,1221,-711,127,92,72,17,169,-2825,127,92,153,11,-2606,-85,127,92,81,17,1776,3294,127,92,54,14,3559,1557,127,92,60,0,1693,2656,127,92,150,0,63,-1207,127,92,87,0,-1024,1451,127,92,93,0,-1130,1675,127,92,171,5,-2654,2042,127,92,63,17,-1768,1959,127,92,153,7,1327,1699,127,92,54,5,358,3778,127,92,99,17,63,-2175,127,92,81,17,-870,-3108,127,92,168,17,-657,-2329,127,92,168,0,2544,2573,127,92,57,0,-1579,2006,127,92,162,9,-1650,2927,127,92,81,11,-1744,2561,127,92,171,5,-1768,2160,127,92,51,5,-1071,-911,127,92,162,5,854,-2140,127,92,174,15,-1118,3766,127,92,9,17,2721,2065,127,92,150,0,3914,258,103,80,168,17,3843,-722,103,80,72,19,3489,-1738,103,80,84,17,3323,1463,103,80,81,7,3311,-1786,103,80,0,15,3311,-2093,103,80,0,11,2981,-2128,103,80,78,2,2933,-1112,103,80,168,0,2922,1888,103,80,63,10,2910,-1431,103,80,87,0,2874,955,103,80,78,5,2851,-1998,103,80,78,5,2803,-2400,103,80,84,17,2803,-2754,103,80,96,9,2792,2408,103,80,72,17,2768,2715,103,80,159,9,2768,-1112,103,80,171,4,2709,-226,103,80,162,17,2709,-2671,103,80,6,17,2697,1297,103,80,162,17,2674,-2471,103,80,3,17,2638,1770,103,80,66,10,2638,-805,103,80,177,5,2603,-297,103,80,78,17,2544,2290,103,80,153,10,2496,-1041,103,80,0,10,2355,459,103,80,162,11,2307,3081,103,80,150,2,2095,-2967,103,80,147,7,1953,187,103,80,153,11,1941,-1998,103,80,48,18,1835,-1526,103,80,75,3,1835,-2801,103,80,72,17,1823,-392,103,80,69,17,1799,2349,103,80,54,5,1776,-2577,103,80,3,19,1693,3412,103,80,66,0,1681,2538,103,80,150,0,1575,-1230,103,80,72,5,1563,-1431,103,80,165,0,1551,1026,103,80,168,15,1528,589,103,80,84,4,1339,3164,103,80,72,11,1303,-1750,103,80,162,17,1244,305,103,80,60,5,1232,3176,103,80,162,5,1209,3518,103,80,156,17,1185,-1998,103,80,75,11,1114,-1053,103,80,156,17,1067,-1159,103,80,63,19,984,1404,103,80,150,0,902,-1159,103,80,78,11,866,2975,103,80,72,11,819,93,103,80,69,5,784,2455,103,80,66,0,595,1829,103,80,84,1,595,1640,103,80,69,3,583,-2577,103,80,177,16,547,-2152,103,80,87,7,536,-1041,103,80,156,0,476,-1431,103,80,171,7,429,-2979,103,80,147,17,417,2644,103,80,84,17,370,1841,103,80,63,17,335,-1408,103,80,87,17,335,-1644,103,80,87,17,323,2101,103,80,93,17,299,-2730,103,80,63,17,276,3223,103,80,78,0,110,2337,103,80,96,0,-20,1959,103,80,90,12,-31,3211,103,80,0,0,-102,-1408,103,80,84,7,-209,-616,103,80,27,4,-220,3459,103,80,96,17,-232,3294,103,80,177,5,-256,3884,103,80,12,10,-315,-2459,103,80,87,0,-339,-1809,103,80,171,17,-339,-2730,103,80,174,17,-374,2301,103,80,174,17,-445,1805,103,80,87,7,-539,3459,103,80,96,11,-551,2396,103,80,87,12,-551,1439,103,80,87,3,-622,-1089,103,80,81,5,-646,2254,103,80,177,0,-693,2963,103,80,3,5,-693,2868,103,80,87,13,-776,-1691,103,80,84,7,-1e3,-1278,103,80,75,5,-1047,2112,103,80,84,17,-1059,3270,103,80,81,17,-1095,1983,103,80,93,17,-1213,2809,103,80,69,11,-1236,2172,103,80,165,17,-1248,2502,103,80,162,17,-1248,1829,103,80,165,11,-1331,-1809,103,80,72,10,-1354,-722,103,80,99,17,-1449,2845,103,80,78,17,-1473,-2766,103,80,75,19,-1567,10,103,80,0,11,-1591,-262,103,80,177,1,-1638,-2412,103,80,87,7,-1827,1392,103,80,147,9,-1839,1770,103,80,159,17,-1933,-1774,103,80,63,3,-2004,-2612,103,80,78,1,-2063,-2530,103,80,168,7,-2075,2904,103,80,165,11,-2122,1286,103,80,162,0,-2228,447,103,80,0,17,-2252,1864,103,80,165,7,-2264,-2683,103,80,78,17,-2299,-652,103,80,75,11,-2358,1498,103,80,165,7,-2488,-297,103,80,174,7,-2500,-2352,103,80,156,7,-2547,2821,103,80,57,10,-2595,-2435,103,80,69,11,-2725,-2825,103,80,174,7,3807,199,103,80,156,7,3099,2396,103,80,165,11,1811,2750,103,80,147,17,1788,1983,103,80,147,0,1445,-1171,103,80,66,11,-2158,128,103,80,81,7,-2417,-1526,103,80,87,15,2213,34,103,80,66,8,2e3,-1880,103,80,69,18,1421,-49,103,80,162,19,1232,-2423,103,80,78,7,-1248,-1963,103,80,171,10,-1945,2679,103,80,75,17,-2099,2030,103,80,66,7,914,1699,103,80,72,17,465,-1207,103,80,171,0,-598,-1927,103,80,81,17,-2028,-463,103,80,165,0,-2299,-1986,103,80,69,5,3512,423,103,80,162,16,3406,-1963,103,80,3,10,2520,2998,103,80,159,14,1693,2136,103,80,54,4,1055,-2813,103,80,144,7,-1307,1132,103,80,66,2,-1910,3365,103,80,168,15,3170,-947,103,80,177,5,1811,-533,103,80,72,5,1374,-2742,103,80,144,17,1150,2502,103,80,153,17,831,-2282,103,80,171,9,217,-1301,103,80,174,5,-480,2656,103,80,93,11,-1236,1463,103,80,0,17,-1673,-533,103,80,9,10,2567,-947,103,80,0,11,1244,-2943,103,80,147,7,1008,293,103,80,66,9,-811,-2010,103,80,171,7,3689,258,103,80,54,17,3300,2018,103,80,57,1,2059,-2163,103,80,93,0,654,-1915,103,80,177,17,-1626,2325,103,80,165,7,2532,-1289,103,80,171,17,1221,-1632,103,80,75,11,-2063,-2187,103,80,159,5,-2583,-1455,103,80,177,7,-1791,3459,103,80,165,17,-2725,152,103,80,168,9,654,-1195,103,80,171,17,-1957,2183,103,80,147,17,276,2609,103,80,99,11,-126,-1183,103,80,84,10,2626,-1526,103,80,6,5,1327,-1112,103,80,156,0,-303,1416,103,80,72,17,-1189,-2069,103,80,165,9,-1602,-1230,103,80,81,15,3630,-392,103,80,87,0,3311,943,103,80,150,2,2744,-533,103,80,168,17,488,-3061,103,80,147,17,-2063,104,103,80,84,0,3087,-2045,103,80,78,7,-1496,-2152,103,80,174,17,2626,-120,103,80,69,0,713,3282,103,80,75,0,1386,211,103,80,66,15,-457,3400,103,80,87,0,-2110,1581,103,80,72,11,795,-1136,103,80,78,10,-445,2431,103,80,90,17,-1437,1900,103,80,78,7,-2181,-2305,103,80,153,17,-339,-1915,103,80,171,7,-2299,2845,103,80,159,0,984,3270,103,80,72,0,3429,1593,103,80,66,7,-2713,-1561,103,80,87,11,-2039,-2825,103,80,165,11,2047,-2423,103,80,0,0,-150,2585,103,80,0,17,-1945,1392,103,80,66,9,-1496,-2589,103,80,162,18,3111,778,103,80,156,0,-1969,-3108,103,80,75,11,358,2290,103,80,6,5,-1780,2916,103,80,165,0,1114,3743,103,80,177,18,169,2668,103,80,102,17,2071,317,103,80,66,0,-1201,2053,103,80,87,0,2874,1227,103,80,78,5,3787,-235,86,68,0,11,3586,663,86,68,84,19,3527,757,86,68,150,10,3515,-1428,86,68,177,17,3456,-672,86,68,174,19,3456,-1605,86,68,84,17,3421,-129,86,68,162,2,3409,13,86,68,72,13,3373,-401,86,68,168,0,3314,-23,86,68,72,3,3243,-519,86,68,81,17,3114,1383,86,68,75,2,3043,-1393,86,68,81,18,2995,1619,86,68,69,5,2995,1029,86,68,78,0,2984,2080,86,68,159,17,2972,-696,86,68,0,11,2913,2493,86,68,162,0,2783,1442,86,68,69,0,2736,166,86,68,66,3,2736,-93,86,68,69,5,2724,-1912,86,68,168,5,2700,-11,86,68,159,0,2688,2210,86,68,69,5,2641,-590,86,68,171,17,2641,-2243,86,68,78,9,2617,-1062,86,68,90,5,2617,-2550,86,68,3,5,2558,-719,86,68,0,5,2428,-1771,86,68,90,0,2346,-1227,86,68,84,8,2145,-2562,86,68,81,11,1720,2423,86,68,57,10,1696,-1594,86,68,78,12,1672,946,86,68,171,5,1637,-1723,86,68,75,4,1637,-3094,86,68,87,5,1625,663,86,68,81,9,1590,2482,86,68,150,7,1590,887,86,68,171,0,1495,-2728,86,68,9,17,1483,-2846,86,68,6,0,1472,-2964,86,68,177,17,1424,2163,86,68,144,17,1342,-649,86,68,69,1,1330,3616,86,68,171,11,1330,-3082,86,68,162,0,1283,3450,86,68,63,11,1283,155,86,68,153,17,1271,1596,86,68,54,11,1129,-719,86,68,75,11,1117,-956,86,68,69,17,1105,2033,86,68,51,0,1105,-2125,86,68,168,10,1082,1359,86,68,144,5,1046,3367,86,68,72,17,1023,2671,86,68,159,15,987,-1629,86,68,90,0,940,2600,86,68,159,17,869,1454,86,68,174,15,857,-23,86,68,159,14,857,-1582,86,68,0,0,751,1359,86,68,111,5,727,-1546,86,68,84,5,727,-1664,86,68,81,17,727,-3117,86,68,153,17,633,3013,86,68,72,17,621,3214,86,68,72,17,621,-2007,86,68,84,5,586,3438,86,68,81,11,527,-2834,86,68,57,17,515,-1912,86,68,84,11,420,3001,86,68,171,17,397,-790,86,68,162,9,373,-1286,86,68,84,15,349,2883,86,68,84,7,349,-2149,86,68,75,11,326,-2468,86,68,81,7,290,3923,86,68,3,11,220,3320,86,68,171,11,184,-838,86,68,168,10,184,-1145,86,68,87,3,172,-1393,86,68,0,0,149,-2420,86,68,75,11,113,2115,86,68,90,7,66,-2668,86,68,162,17,-64,-968,86,68,84,5,-123,-2172,86,68,78,11,-147,-2763,86,68,78,17,-158,2789,86,68,3,17,-158,1607,86,68,162,17,-206,-3129,86,68,75,13,-217,1525,86,68,72,15,-336,3545,86,68,6,17,-336,-1286,86,68,174,11,-383,2647,86,68,0,0,-477,3592,86,68,102,17,-477,2304,86,68,84,17,-501,-2976,86,68,81,0,-513,2919,86,68,87,17,-536,3285,86,68,90,11,-666,1348,86,68,177,3,-702,-2432,86,68,78,7,-725,3781,86,68,18,13,-796,-2928,86,68,72,2,-820,-1818,86,68,81,17,-844,-1912,86,68,171,7,-855,-708,86,68,135,1,-973,2753,86,68,174,5,-997,1974,86,68,87,0,-1009,1348,86,68,9,5,-1080,2552,86,68,60,19,-1103,-2444,86,68,162,18,-1162,-1511,86,68,78,11,-1257,2659,86,68,69,11,-1257,-3046,86,68,81,5,-1269,-2361,86,68,168,17,-1304,2576,86,68,75,11,-1399,2600,86,68,171,17,-1410,1489,86,68,174,10,-1422,3119,86,68,75,7,-1422,2021,86,68,75,10,-1446,426,86,68,111,12,-1505,-2468,86,68,165,7,-1647,2139,86,68,159,19,-1694,3214,86,68,159,17,-1729,1572,86,68,162,17,-1729,-2657,86,68,72,17,-1836,-1735,86,68,60,15,-1977,-2987,86,68,75,11,-2013,3238,86,68,81,9,-2025,214,86,68,177,9,-2119,1194,86,68,156,7,-2155,-1038,86,68,87,17,-2166,-1464,86,68,84,0,-2202,-2468,86,68,159,7,-2214,1182,86,68,63,0,-2226,1997,86,68,69,17,-2296,1950,86,68,159,7,-2403,2576,86,68,51,6,-2415,391,86,68,81,18,-2426,1879,86,68,72,13,-2438,1596,86,68,78,17,-2438,603,86,68,69,7,-2497,-176,86,68,174,17,-2497,-2905,86,68,78,7,-2698,-1346,86,68,87,11,-2710,2245,86,68,153,11,-2710,-1121,86,68,84,7,-2722,2671,86,68,144,17,-2722,-2220,86,68,159,15,-2733,1796,86,68,72,17,2925,1714,86,68,63,1,2641,-2031,86,68,75,0,2617,-1216,86,68,171,11,2499,2718,86,68,60,17,1720,568,86,68,75,2,810,2659,86,68,147,17,231,-2917,86,68,57,5,-182,2163,86,68,78,17,-288,-1582,86,68,174,7,-678,3639,86,68,105,4,-1151,-542,86,68,72,12,-1316,1690,86,68,165,11,-2355,-1641,86,68,87,15,-2604,2919,86,68,66,17,3704,-684,86,68,75,17,2086,2942,86,68,159,9,1767,-1357,86,68,75,3,-395,-2917,86,68,177,11,-1233,-2645,86,68,162,7,-2226,2635,86,68,150,7,3007,698,86,68,153,4,2298,-979,86,68,93,15,1897,-2645,86,68,174,17,1271,899,86,68,81,11,-1836,1643,86,68,162,17,-2190,-3117,86,68,72,7,3137,-625,86,68,177,5,2960,-1794,86,68,78,17,2795,-755,86,68,81,5,1082,1466,86,68,57,17,916,-2999,86,68,51,11,-1316,-1086,86,68,15,0,-1529,3143,86,68,75,17,-2166,1088,86,68,153,7,3291,1726,86,68,153,0,2783,1619,86,68,153,0,1672,-2621,86,68,9,17,1330,2021,86,68,147,0,1294,-802,86,68,156,2,692,2824,86,68,150,4,-182,-1369,86,68,84,13,-477,-2373,86,68,84,7,-1481,-1806,86,68,99,10,-1670,1501,86,68,78,0,-1812,-2220,86,68,81,7,-2403,-389,86,68,171,7,-2604,-1346,86,68,0,5,3539,72,86,68,78,15,-347,3001,86,68,93,10,-2344,-2456,86,68,66,15,-2698,-2704,86,68,174,17,-52,-1983,86,68,165,17,-2214,2942,86,68,75,17,1483,674,86,68,171,2,727,1111,86,68,15,5,-347,2529,86,68,87,17,-938,2115,86,68,174,5,-1966,-1452,86,68,150,17,-2155,-282,86,68,78,7,3102,-2172,86,68,174,17,2676,84,86,68,156,3,822,1938,86,68,174,11,-277,2942,86,68,96,7,-430,-1286,86,68,174,11,-572,3887,86,68,24,11,1814,615,86,68,78,17,397,-3117,86,68,147,11,-2285,3143,86,68,162,7,-2639,1844,86,68,81,17,1094,3521,86,68,159,5,-2107,3037,86,68,165,0,54,-1015,86,68,87,5,-678,-2527,86,68,171,7,2523,-625,86,68,177,10,1176,1489,86,68,57,1,822,1123,86,68,105,0,2865,2671,86,68,78,14,1944,2730,86,68,147,11,1058,2151,86,68,54,0,-2615,2222,86,68,60,11,-147,1442,86,68,153,5,2192,-1038,86,68,177,17,-17,2056,86,68,0,5,857,-2550,86,68,84,7,-1588,-743,86,68,6,5,-1222,2316,86,68,168,9,2263,-1251,86,68,81,9,1389,-2113,86,68,90,17,2995,-471,86,68,84,0,2039,-2739,86,68,168,9,1413,603,86,68,81,5,78,2706,86,68,12,14,-1505,-2255,86,68,81,7,-371,2174,86,68,57,10,-28,-1783,86,68,162,17,-584,-2125,86,68,81,17,-2226,-1912,86,68,159,11,-2107,3297,86,68,0,5,1224,-1145,86,68,63,5,-312,-1204,86,68,84,9,3828,503,74,53,78,1,3805,-418,74,53,177,10,3710,609,74,53,84,18,3675,668,74,53,177,1,3639,-1269,74,53,90,17,3616,172,74,53,159,10,3604,-1021,74,53,9,5,3556,1401,74,53,54,7,3533,-1340,74,53,177,11,3521,-1115,74,53,96,5,3497,1637,74,53,156,17,3474,-572,74,53,177,13,3474,-855,74,53,84,5,3438,-1481,74,53,87,17,3415,1011,74,53,54,2,3403,-595,74,53,84,6,3356,-182,74,53,72,2,3356,-1316,74,53,87,17,3344,-1056,74,53,12,5,3332,1838,74,53,63,14,3332,-111,74,53,162,13,3297,-217,74,53,72,3,3273,-903,74,53,90,5,3261,-135,74,53,72,13,3249,-430,74,53,168,11,3238,1956,74,53,57,2,3214,-1777,74,53,177,19,3178,1897,74,53,150,12,3131,1850,74,53,63,1,3072,-1611,74,53,90,17,3025,-2355,74,53,87,3,3001,2204,74,53,165,9,2966,-135,74,53,153,2,2930,1318,74,53,165,10,2930,-796,74,53,174,4,2930,-2403,74,53,177,5,2919,-1623,74,53,78,7,2907,-1221,74,53,165,11,2883,1791,74,53,60,1,2871,-867,74,53,81,4,2860,2582,74,53,75,11,2765,-1718,74,53,78,18,2718,-406,74,53,78,17,2718,-1812,74,53,78,11,2671,1649,74,53,66,5,2600,-2781,74,53,87,17,2588,609,74,53,159,7,2588,-2119,74,53,78,0,2564,-2225,74,53,168,10,2529,-2745,74,53,174,15,2458,-442,74,53,168,5,2446,-548,74,53,84,7,2434,2617,74,53,60,0,2422,2960,74,53,60,14,2387,-1328,74,53,84,1,2293,78,74,53,156,11,2281,-1068,74,53,90,15,2281,-1647,74,53,177,1,2257,598,74,53,159,5,2234,373,74,53,156,0,2210,-2899,74,53,66,5,2198,-147,74,53,75,3,2186,562,74,53,66,10,2186,-2745,74,53,75,5,2163,-2639,74,53,171,11,2115,-2355,74,53,87,4,2104,-206,74,53,165,0,2080,-784,74,53,69,19,2068,-2627,74,53,171,1,2033,-1966,74,53,168,1,1997,-1103,74,53,69,3,1997,-2615,74,53,84,19,1985,290,74,53,63,11,1974,3338,74,53,57,11,1962,-808,74,53,57,19,1926,-2426,74,53,6,17,1915,279,74,53,156,17,1903,3196,74,53,57,17,1903,2806,74,53,54,5,1856,-1635,74,53,168,10,1844,3362,74,53,51,0,1808,3090,74,53,138,9,1808,-300,74,53,159,4,1761,1212,74,53,168,4,1749,-2887,74,53,72,11,1737,-702,74,53,60,14,1726,2960,74,53,51,5,1726,-1269,74,53,78,4,1714,-3041,74,53,171,17,1643,1176,74,53,165,15,1643,-1127,74,53,75,5,1607,-466,74,53,162,5,1596,-2048,74,53,162,5,1584,2133,74,53,144,0,1560,3031,74,53,156,15,1537,149,74,53,159,17,1478,1105,74,53,72,11,1466,-1304,74,53,69,10,1442,-1422,74,53,72,10,1407,3621,74,53,84,5,1407,3480,74,53,63,0,1371,1602,74,53,144,11,1324,1519,74,53,54,5,1289,2570,74,53,150,7,1289,468,74,53,168,17,1265,-584,74,53,72,0,1253,739,74,53,84,7,1241,-2084,74,53,171,17,1194,-64,74,53,162,10,1182,243,74,53,150,5,1147,326,74,53,150,11,1147,-1221,74,53,57,18,1088,-1422,74,53,87,0,1005,1696,74,53,153,17,1005,-1718,74,53,78,17,993,-135,74,53,72,7,993,-1198,74,53,72,13,981,2818,74,53,66,0,981,-2001,74,53,78,0,958,3704,74,53,78,10,958,-2474,74,53,171,17,946,-1824,74,53,78,17,922,-595,74,53,165,15,922,-3123,74,53,51,10,863,-808,74,53,81,18,828,1743,74,53,168,5,733,3196,74,53,165,17,710,3621,74,53,0,0,686,-2863,74,53,57,17,674,-938,74,53,162,12,663,2925,74,53,66,3,639,-3123,74,53,60,11,627,3586,74,53,90,5,615,-1812,74,53,81,5,615,-2828,74,53,57,3,603,1743,74,53,168,1,603,1519,74,53,138,12,592,2039,74,53,0,12,568,-359,74,53,69,12,568,-1221,74,53,87,7,556,2511,74,53,177,17,544,-2048,74,53,84,7,521,2641,74,53,171,0,485,2275,74,53,90,17,485,-2296,74,53,174,7,438,-891,74,53,72,19,403,3669,74,53,96,11,391,-1009,74,53,168,6,391,-1080,74,53,84,18,379,2759,74,53,84,2,379,-2308,74,53,84,14,344,2535,74,53,93,17,344,-1729,74,53,177,11,332,-1151,74,53,177,2,320,-1529,74,53,87,7,273,3751,74,53,99,7,273,3125,74,53,78,11,273,1932,74,53,9,2,273,-1080,74,53,177,1,273,-1966,74,53,165,9,261,-950,74,53,84,3,261,-1151,74,53,87,3,225,2358,74,53,9,5,202,2747,74,53,9,11,178,-1056,74,53,87,1,166,-950,74,53,84,19,131,-1635,74,53,174,11,131,-2084,74,53,165,7,119,3645,74,53,15,11,84,-2556,74,53,165,7,1,-1363,74,53,87,14,-11,2369,74,53,87,17,-23,-1103,74,53,177,14,-93,1838,74,53,93,11,-141,3881,74,53,12,17,-141,2074,74,53,171,11,-141,1956,74,53,90,12,-153,3019,74,53,90,5,-200,-1753,74,53,81,17,-247,2298,74,53,0,17,-247,-1198,74,53,84,6,-247,-2781,74,53,171,17,-294,1554,74,53,81,0,-318,-2840,74,53,174,0,-330,3822,74,53,15,11,-377,-1056,74,53,81,18,-389,2039,74,53,78,9,-412,3173,74,53,87,0,-412,2747,74,53,90,5,-412,1306,74,53,174,5,-412,-1611,74,53,171,17,-436,-2733,74,53,177,11,-471,-1800,74,53,168,15,-483,-1115,74,53,81,18,-495,-1044,74,53,81,18,-495,-2875,74,53,174,17,-507,1578,74,53,93,7,-519,1330,74,53,84,1,-519,-1635,74,53,171,5,-542,2842,74,53,177,0,-554,2275,74,53,177,0,-554,1932,74,53,87,17,-578,-1741,74,53,78,17,-590,1318,74,53,177,3,-590,-2025,74,53,81,17,-625,-1210,74,53,171,1,-649,-2155,74,53,84,11,-660,1590,74,53,3,13,-672,1897,74,53,0,19,-684,3031,74,53,9,3,-684,-1647,74,53,84,17,-708,2452,74,53,171,5,-708,1779,74,53,0,19,-719,-1328,74,53,84,7,-719,-1788,74,53,171,17,-743,1354,74,53,90,3,-767,-3135,74,53,168,11,-779,-1599,74,53,84,7,-838,-1493,74,53,174,1,-849,-1718,74,53,84,7,-861,-1186,74,53,168,5,-885,-796,74,53,129,1,-908,3610,74,53,156,7,-920,1968,74,53,177,10,-920,1826,74,53,93,5,-956,2251,74,53,174,3,-1015,2948,74,53,84,17,-1015,1720,74,53,177,10,-1038,-1812,74,53,81,0,-1038,-2651,74,53,162,17,-1050,3007,74,53,171,7,-1074,-1918,74,53,78,1,-1121,-2603,74,53,159,13,-1133,3220,74,53,171,11,-1157,1389,74,53,93,5,-1227,1554,74,53,168,17,-1239,1011,74,53,144,2,-1251,-1777,74,53,72,2,-1251,-2875,74,53,81,14,-1310,184,74,53,27,18,-1322,3019,74,53,87,17,-1346,-383,74,53,87,9,-1346,-454,74,53,177,3,-1357,1873,74,53,75,17,-1369,-867,74,53,93,7,-1428,-1694,74,53,39,1,-1464,326,74,53,117,12,-1475,2452,74,53,165,17,-1487,1732,74,53,75,7,-1487,-182,74,53,171,9,-1499,2629,74,53,174,11,-1535,3326,74,53,162,17,-1605,1543,74,53,78,7,-1617,-997,74,53,0,0,-1653,54,74,53,120,11,-1653,-2001,74,53,87,2,-1724,-820,74,53,81,9,-1759,-3041,74,53,174,7,-1783,-2462,74,53,177,7,-1818,1058,74,53,105,12,-1853,-2107,74,53,72,5,-1865,1472,74,53,162,7,-1877,2712,74,53,75,10,-1889,-2922,74,53,165,7,-1936,-666,74,53,168,15,-1948,-430,74,53,75,7,-1972,-2745,74,53,75,7,-1983,2783,74,53,75,17,-1983,1507,74,53,165,17,-1995,-1836,74,53,66,13,-2054,-1446,74,53,156,5,-2078,-300,74,53,78,0,-2090,-938,74,53,81,0,-2090,-1765,74,53,72,7,-2090,-1895,74,53,69,10,-2149,-1127,74,53,90,17,-2149,-1800,74,53,72,7,-2149,-2214,74,53,66,10,-2231,42,74,53,81,17,-2255,2074,74,53,66,0,-2267,2169,74,53,66,0,-2267,196,74,53,168,15,-2267,-123,74,53,84,17,-2314,-466,74,53,168,17,-2350,-1907,74,53,156,15,-2361,-1221,74,53,87,7,-2373,-1056,74,53,87,7,-2385,716,74,53,69,11,-2397,-2651,74,53,78,7,-2420,3007,74,53,159,5,-2444,2062,74,53,66,17,-2456,1968,74,53,72,15,-2479,-595,74,53,75,7,-2491,385,74,53,81,1,-2515,66,74,53,171,15,-2515,-418,74,53,81,0,-2562,2110,74,53,150,7,-2598,-1221,74,53,87,19,-2621,-2603,74,53,168,7,-2657,-324,74,53,168,7,-2668,-619,74,53,174,17,-2680,-926,74,53,84,7,-2704,1011,74,53,84,10,-2716,-111,74,53,168,17,-2739,2145,74,53,66,17,-2739,1070,74,53,174,17,-2739,-430,74,53,81,11,-2739,-855,74,53,177,7,3580,562,74,53,84,1,3509,668,74,53,75,12,2883,78,74,53,63,3,2694,255,74,53,66,1,2541,2464,74,53,147,0,2529,-170,74,53,162,0,2127,-643,74,53,168,5,1997,2263,74,53,147,5,1832,-631,74,53,69,7,1478,2381,74,53,147,9,639,-1351,74,53,177,17,521,1743,74,53,75,0,355,-2804,74,53,63,11,-282,-1387,74,53,174,5,-1216,-631,74,53,171,5,-1535,1082,74,53,69,16,-1783,846,74,53,105,18,-2255,-206,74,53,81,7,-2267,-784,74,53,165,2,3887,-418,74,53,174,5,2399,-1848,74,53,0,17,2033,-584,74,53,168,10,1915,1035,74,53,165,0,1324,-1907,74,53,78,11,1241,-2686,74,53,63,17,1040,2464,74,53,156,17,792,-3017,74,53,144,11,674,-1115,74,53,165,0,556,-938,74,53,159,17,-306,-1718,74,53,171,11,-542,2558,74,53,90,17,-1405,3586,74,53,72,12,-2220,-2237,74,53,156,4,-2515,-2686,74,53,81,7,3568,834,74,53,54,5,3202,1720,74,53,63,17,2092,-1316,74,53,156,1,1785,704,74,53,78,0,1052,-572,74,53,72,2,970,1802,74,53,63,7,792,-2722,74,53,147,16,-1204,-2474,74,53,162,18,-1889,1543,74,53,165,19,3568,1672,74,53,156,13,2718,-324,74,53,168,4,2552,2771,74,53,150,0,2352,2724,74,53,150,5,1537,-2403,74,53,84,0,863,3551,74,53,171,17,-2397,-300,74,53,174,7,-2562,2428,74,53,144,6,3745,893,74,53,90,9,3072,2310,74,53,168,0,1938,-1021,74,53,66,3,934,-879,74,53,171,7,651,-2225,74,53,177,7,-814,-2391,74,53,162,0,-1558,1897,74,53,165,17,-1853,2617,74,53,168,18,-1972,137,74,53,87,0,3923,350,74,53,81,0,3840,-64,74,53,0,10,2493,-2273,74,53,171,5,2104,-2497,74,53,177,10,1005,2003,74,53,150,17,852,1365,74,53,30,10,710,-2674,74,53,72,7,-1109,-418,74,53,138,12,-2149,1743,74,53,75,0,3497,1483,74,53,153,0,3025,-1103,74,53,78,5,2257,2842,74,53,153,17,1218,1543,74,53,54,1,993,1294,74,53,48,2,-271,-2107,74,53,165,0,-1877,1271,74,53,141,9,-2728,-28,74,53,168,7,3403,-64,74,53,162,1,3285,1188,74,53,168,5,1135,-3017,74,53,48,17,922,-1292,74,53,78,12,816,-2875,74,53,147,16,-566,-1824,74,53,78,17,-2031,763,74,53,147,15,1466,1956,74,53,54,5,1371,-843,74,53,153,5,1064,-867,74,53,162,0,-1582,-3135,74,53,177,17,-1830,-1635,74,53,153,17,-1913,-926,74,53,162,17,-2373,2641,74,53,51,7,-2468,2877,74,53,69,7,-2527,633,74,53,66,7,3686,-76,74,53,90,10,2576,1637,74,53,69,0,1241,2121,74,53,51,17,710,-1777,74,53,171,11,-2373,-2828,74,53,81,7,-1310,2913,74,53,81,5,-1322,-2887,74,53,78,11,-2657,-2119,74,53,72,7,1903,409,74,53,156,9,1418,-950,74,53,63,0,698,-2001,74,53,90,7,-176,-1092,74,53,84,10,-1227,-477,74,53,165,2,-1712,-1009,74,53,177,15,-2066,1483,74,53,162,17,2706,-1198,74,53,171,5,1336,1094,74,53,72,2,462,-2225,74,53,81,17,2930,2169,74,53,72,0,-944,-1859,74,53,168,17,-1617,2830,74,53,168,11,2883,2121,74,53,66,17,2304,-1564,74,53,87,15,1371,-2320,74,53,87,17,1182,2617,74,53,66,14,556,-3123,74,53,150,7,3108,-1458,74,53,174,10,1407,-2013,74,53,177,17,1111,-1800,74,53,75,17,-412,3562,74,53,99,17,2104,3303,74,53,72,17,1525,3539,74,53,81,11,1289,999,74,53,168,11,-696,2039,74,53,0,2,-1605,3066,74,53,81,8,-1251,1932,74,53,78,10,2588,1554,74,53,162,0,-365,-2155,74,53,171,11,-1133,-1611,74,53,78,14,438,-2096,74,53,168,7,3937,-96,56,44,177,5,3914,140,56,44,78,7,3902,-533,56,44,174,4,3855,104,56,44,81,5,3713,22,56,44,90,0,3713,-285,56,44,93,0,3630,-1207,56,44,0,10,3583,-935,56,44,0,17,3548,-2,56,44,168,3,3536,-1644,56,44,177,17,3489,589,56,44,78,2,3441,-191,56,44,165,3,3406,1463,56,44,159,17,3370,-1502,56,44,177,11,3347,-1254,56,44,177,3,3335,223,56,44,156,1,3323,-1951,56,44,90,11,3240,1545,56,44,75,17,3146,-2234,56,44,0,17,3075,1073,56,44,165,11,3016,-2258,56,44,84,19,2992,-1892,56,44,78,11,2957,1994,56,44,66,17,2933,2632,56,44,75,5,2910,-2601,56,44,90,0,2827,2101,56,44,66,14,2815,-2199,56,44,3,0,2780,1983,56,44,150,12,2780,-1786,56,44,168,18,2768,1356,56,44,72,0,2733,-1337,56,44,90,7,2697,-2884,56,44,3,0,2674,-888,56,44,84,11,2674,-1597,56,44,96,2,2650,-1348,56,44,87,17,2638,1356,56,44,69,0,2626,-1856,56,44,84,2,2579,-37,56,44,159,0,2532,-557,56,44,84,17,2508,-2671,56,44,84,3,2496,-1502,56,44,0,9,2473,3057,56,44,159,5,2449,-1360,56,44,84,17,2449,-2211,56,44,78,0,2402,-250,56,44,75,11,2366,163,56,44,63,14,2343,2573,56,44,60,5,2343,-1738,56,44,87,12,2319,2951,56,44,150,12,2272,-770,56,44,84,5,2248,506,56,44,69,2,2248,-1431,56,44,81,9,2236,2951,56,44,150,2,2225,-215,56,44,165,3,2201,-2825,56,44,66,5,2142,400,56,44,66,0,2142,-2435,56,44,87,3,2071,-3132,56,44,144,18,1941,-2211,56,44,12,17,1906,-3038,56,44,78,17,1835,1923,56,44,150,5,1835,376,56,44,159,9,1823,-167,56,44,69,0,1788,-1963,56,44,66,11,1788,-2057,56,44,150,18,1717,-1502,56,44,165,2,1717,-2317,56,44,87,0,1693,482,56,44,72,19,1681,2774,56,44,153,18,1669,-1927,56,44,156,10,1646,-2376,56,44,174,4,1634,2998,56,44,60,5,1587,-2730,56,44,102,7,1575,34,56,44,69,0,1563,-368,56,44,75,19,1551,3258,56,44,51,5,1528,825,56,44,81,11,1516,3341,56,44,150,5,1492,943,56,44,168,5,1457,-805,56,44,66,10,1433,-2601,56,44,87,7,1421,-1809,56,44,165,7,1410,1144,56,44,156,12,1374,3542,56,44,165,17,1374,908,56,44,171,2,1374,-2187,56,44,3,5,1362,2620,56,44,153,5,1315,553,56,44,171,17,1315,-132,56,44,162,15,1280,3672,56,44,168,11,1268,1486,56,44,54,3,1268,-1537,56,44,84,3,1244,2479,56,44,60,17,1232,1049,56,44,78,7,1232,-2282,56,44,84,17,1209,2727,56,44,69,0,1209,-2553,56,44,78,7,1197,-3097,56,44,51,5,1185,3057,56,44,159,2,1173,-1372,56,44,12,5,1173,-2104,56,44,78,17,1138,2703,56,44,69,17,1079,305,56,44,63,0,1067,-1998,56,44,168,11,1032,3471,56,44,159,5,1008,-1786,56,44,165,17,973,3010,56,44,165,19,961,-2152,56,44,171,15,937,-26,56,44,66,2,925,1569,56,44,171,0,925,-1431,56,44,90,5,914,3246,56,44,75,10,914,-1738,56,44,81,10,902,57,56,44,69,15,890,1959,56,44,75,5,854,-616,56,44,165,15,854,-1856,56,44,84,11,843,3412,56,44,156,17,843,3116,56,44,165,14,843,-734,56,44,81,18,843,-1644,56,44,171,18,784,-852,56,44,174,17,784,-1620,56,44,84,17,725,1274,56,44,21,14,654,-2719,56,44,66,7,642,-2152,56,44,87,0,630,3329,56,44,168,0,630,-1030,56,44,159,17,618,1971,56,44,90,19,559,2573,56,44,87,17,488,2349,56,44,93,7,476,3187,56,44,78,7,476,1959,56,44,96,0,465,3246,56,44,78,17,441,2561,56,44,177,17,441,-1904,56,44,81,17,406,-2447,56,44,87,7,370,3920,56,44,0,7,323,2467,56,44,102,17,276,-1018,56,44,84,3,205,-1998,56,44,162,15,146,1734,56,44,39,2,75,1876,56,44,6,2,51,2857,56,44,105,10,39,-2494,56,44,78,17,-8,3589,56,44,18,5,-8,-1278,56,44,174,0,-31,-2967,56,44,168,14,-43,2786,56,44,9,17,-43,-2518,56,44,81,17,-55,-2766,56,44,75,11,-67,2573,56,44,96,12,-67,-1856,56,44,75,7,-79,-1278,56,44,174,14,-91,1770,56,44,0,11,-102,-3120,56,44,165,9,-173,2857,56,44,96,11,-209,3376,56,44,0,11,-220,1392,56,44,153,5,-256,-1325,56,44,84,10,-268,-1124,56,44,174,13,-279,2868,56,44,3,17,-279,1723,56,44,87,17,-386,2927,56,44,0,17,-386,-994,56,44,171,9,-421,1392,56,44,84,5,-433,-2849,56,44,87,7,-445,-1561,56,44,171,7,-457,-1219,56,44,81,0,-504,-2447,56,44,87,0,-516,-2045,56,44,78,11,-528,1758,56,44,90,17,-563,-2896,56,44,171,7,-587,-2435,56,44,84,0,-598,3388,56,44,99,10,-610,2183,56,44,90,17,-657,-1467,56,44,84,1,-693,1687,56,44,90,3,-693,-1585,56,44,174,7,-728,1439,56,44,177,1,-740,3660,56,44,99,17,-740,3459,56,44,12,3,-764,-1148,56,44,168,11,-799,-2707,56,44,156,2,-858,-1313,56,44,168,1,-882,-2199,56,44,81,19,-906,3695,56,44,117,18,-906,1746,56,44,93,15,-906,-2140,56,44,78,19,-1012,1286,56,44,12,10,-1083,3648,56,44,87,12,-1095,1356,56,44,9,10,-1095,-722,56,44,51,12,-1154,2738,56,44,66,11,-1213,1286,56,44,87,15,-1236,-1632,56,44,162,14,-1248,-2163,56,44,168,0,-1260,1628,56,44,75,5,-1307,2124,56,44,75,10,-1319,2715,56,44,162,11,-1319,-3144,56,44,81,7,-1354,3636,56,44,72,12,-1378,3518,56,44,162,12,-1378,-3144,56,44,171,7,-1390,-155,56,44,165,9,-1402,3412,56,44,69,17,-1473,-2352,56,44,168,7,-1484,530,56,44,54,15,-1508,-1266,56,44,168,18,-1532,-1195,56,44,84,18,-1543,1203,56,44,66,12,-1555,1475,56,44,78,4,-1555,-2754,56,44,165,19,-1591,3282,56,44,72,11,-1638,3530,56,44,78,11,-1638,-1549,56,44,69,5,-1650,-2116,56,44,90,9,-1673,2443,56,44,171,17,-1709,2325,56,44,69,9,-1709,-663,56,44,177,2,-1756,778,56,44,18,2,-1756,-1077,56,44,87,14,-1827,3022,56,44,171,3,-1850,-652,56,44,81,15,-1874,1947,56,44,153,7,-1898,3128,56,44,81,18,-1910,3435,56,44,165,18,-1921,2597,56,44,165,0,-1921,-1148,56,44,177,17,-1933,-2553,56,44,171,17,-1957,-2352,56,44,168,17,-1992,1782,56,44,69,0,-2004,-49,56,44,81,19,-2004,-982,56,44,81,0,-2016,-1266,56,44,3,9,-2028,-238,56,44,168,0,-2051,1959,56,44,156,17,-2051,-2742,56,44,78,17,-2099,1120,56,44,153,7,-2099,919,56,44,63,2,-2122,-1537,56,44,168,17,-2134,494,56,44,93,15,-2134,45,56,44,171,17,-2134,-1939,56,44,69,10,-2146,-2541,56,44,78,7,-2169,2750,56,44,72,17,-2181,-1573,56,44,174,0,-2205,-1821,56,44,162,17,-2217,-1986,56,44,72,14,-2264,3081,56,44,162,11,-2288,2585,56,44,144,17,-2311,695,56,44,75,0,-2311,-569,56,44,165,11,-2311,-935,56,44,84,17,-2323,-108,56,44,81,0,-2358,211,56,44,81,5,-2358,-2943,56,44,75,7,-2429,1392,56,44,69,3,-2429,-2860,56,44,171,7,-2441,1451,56,44,69,3,-2465,-2482,56,44,66,12,-2547,-770,56,44,171,7,-2571,-2187,56,44,153,5,-2606,-1597,56,44,87,7,-2618,-179,56,44,171,11,-2630,2762,56,44,144,13,-2713,-1006,56,44,81,7,-2713,-1195,56,44,174,15,-2736,506,56,44,57,7,-2748,-923,56,44,84,7,3878,541,56,44,168,5,2862,-1301,56,44,87,17,2721,2609,56,44,72,0,2555,-817,56,44,93,17,2496,2502,56,44,147,0,2461,2396,56,44,147,2,2248,2408,56,44,144,2,2225,3046,56,44,150,19,2225,2679,56,44,60,14,1587,2750,56,44,153,17,1410,530,56,44,171,0,1398,-1278,56,44,66,17,1339,2821,56,44,159,14,1197,3424,56,44,72,0,925,-793,56,44,81,7,772,2561,56,44,66,0,630,-2896,56,44,147,0,524,1356,56,44,120,11,512,-722,56,44,162,2,476,-2872,56,44,57,17,276,-2979,56,44,141,10,122,-2352,56,44,165,14,39,1640,56,44,60,5,-1803,2750,56,44,168,15,-1850,-1821,56,44,150,2,-1992,1097,56,44,150,15,-2028,3305,56,44,174,2,-2406,790,56,44,66,11,-2583,-2518,56,44,159,11,-2654,-2,56,44,171,7,-2748,849,56,44,69,7,3217,-1018,56,44,90,4,3181,-829,56,44,84,4,2674,2136,56,44,153,10,2461,-722,56,44,87,10,1870,-2482,56,44,3,15,1327,-581,56,44,159,18,1303,-1443,56,44,9,5,1138,1404,56,44,57,11,996,1876,56,44,60,17,961,2361,56,44,153,15,784,3270,56,44,75,17,193,3636,56,44,102,5,-8,2502,56,44,9,0,-244,2632,56,44,174,5,-587,3105,56,44,93,15,-799,1297,56,44,90,15,-1095,3128,56,44,171,5,-1224,-1880,56,44,78,10,-1508,896,56,44,60,10,-1768,104,56,44,114,0,-2039,1581,56,44,75,5,-2063,-3108,56,44,159,0,-2087,1392,56,44,165,2,-2099,-1396,56,44,78,0,-2748,1864,56,44,165,11,2851,-1077,56,44,171,5,2792,2620,56,44,165,14,2296,-911,56,44,0,9,1941,-1148,56,44,66,15,1729,-1786,56,44,162,4,1173,1026,56,44,171,0,1150,2077,56,44,48,7,1126,-167,56,44,162,2,1079,-2518,56,44,78,14,937,-2742,56,44,57,16,890,-132,56,44,162,0,618,3081,56,44,162,11,193,3506,56,44,3,11,-563,-2364,56,44,81,9,-929,-1207,56,44,75,5,-1165,3282,56,44,75,17,-1189,-2376,56,44,168,5,-1390,1085,56,44,66,2,-1402,482,56,44,111,18,-1413,-368,56,44,0,9,-1473,1309,56,44,159,2,-1543,2408,56,44,75,17,-1886,-2352,56,44,171,7,-1910,-770,56,44,75,7,-2358,1616,56,44,168,14,-2547,-982,56,44,81,11,3689,1061,56,44,48,0,2485,140,56,44,66,5,2189,-510,56,44,78,11,2e3,-900,56,44,66,12,1941,2231,56,44,54,5,1658,-1242,56,44,168,5,1244,-1408,56,44,15,5,1209,1427,56,44,144,1,1150,1593,56,44,57,0,1079,-628,56,44,165,13,-598,2124,56,44,0,17,-634,-2955,56,44,168,15,-1083,1569,56,44,84,7,-1224,-392,56,44,66,2,-1295,-1715,56,44,156,1,-1567,2916,56,44,171,10,-1744,1888,56,44,156,17,-2217,1758,56,44,78,0,-2642,1014,56,44,0,0,3737,683,56,44,87,15,3063,-368,56,44,57,5,2685,1581,56,44,159,0,1764,-1904,56,44,69,17,1646,3246,56,44,147,9,1599,3176,56,44,150,2,1386,-1467,56,44,6,5,1244,-132,56,44,162,2,1209,-1065,56,44,156,0,1114,-2719,56,44,150,17,347,1923,56,44,9,2,276,-1219,56,44,84,18,98,-1372,56,44,87,7,75,-1797,56,44,72,5,-468,2550,56,44,0,18,-551,-1230,56,44,171,5,-835,-2837,56,44,72,18,-1130,-2671,56,44,72,7,-1366,2821,56,44,165,17,-2335,81,56,44,171,17,-2382,-959,56,44,174,7,-2417,-1939,56,44,153,7,3134,707,56,44,63,14,2437,-1691,56,44,0,17,1941,-2128,56,44,117,0,1693,3494,56,44,162,5,1339,-1656,56,44,75,0,1292,-1030,56,44,156,0,-67,1498,56,44,147,10,-1035,-675,56,44,42,1,-1154,-982,56,44,171,4,-1224,3400,56,44,162,5,-1236,2242,56,44,165,19,-2158,2656,56,44,66,17,-2736,-356,56,44,168,7,3217,1475,56,44,171,0,1693,2892,56,44,57,0,1540,754,56,44,81,0,1067,-3049,56,44,48,11,1032,1805,56,44,147,17,-941,-841,56,44,42,12,-2169,-770,56,44,162,15,-2347,1994,56,44,159,7,-2748,-285,56,44,165,17,3370,1675,56,44,66,17,2532,2361,56,44,150,5,2449,-628,56,44,84,17,39,3672,56,44,15,11,-150,-1278,56,44,84,14,-1177,-1384,56,44,159,5,-1461,2112,56,44,165,12,949,1947,56,44,156,0,-79,2963,56,44,6,17,-1402,-486,56,44,90,3,-1969,-368,56,44,165,15,-2571,-2022,56,44,150,7,-2748,967,56,44,75,19,2626,2266,56,44,69,0,2189,-285,56,44,165,0,51,-1738,56,44,72,10,866,3199,56,44,75,0,-1437,-592,56,44,0,10,-2276,1097,56,44,57,14,2898,-1514,56,44,174,12,2343,624,56,44,165,10,1398,2821,56,44,69,9,453,-1053,56,44,75,0,-988,3069,56,44,177,12,-1354,2065,56,44,75,10,-2264,104,56,44,78,7,665,3152,56,44,165,0,-929,-2352,56,44,69,15,807,175,56,44,159,2,-1106,1451,56,44,90,10,1811,-1443,56,44,72,3,890,-994,56,44,81,0,-1591,967,56,44,60,12,-1803,2030,56,44,150,17,-79,-1053,56,44,177,5,-2276,624,56,44,171,12,2449,2148,56,44,156,12,2177,305,56,44,66,0,-2181,1345,56,44,78,15,-1083,3057,56,44,171,17,665,-1289,56,44,177,0,-1189,-2860,56,44,168,15,-1768,3329,56,44,69,10,-2252,-37,56,44,81,17,1847,-2034,56,44,138,18,3051,2101,56,44,69,17,-1095,-829,56,44,63,2,3931,-303,44,32,171,17,3908,406,44,32,171,0,3872,-480,44,32,84,4,3813,-468,44,32,174,10,3802,559,44,32,168,18,3790,288,44,32,162,7,3790,-516,44,32,81,2,3754,-575,44,32,168,2,3648,1421,44,32,129,19,3648,984,44,32,60,14,3530,1032,44,32,48,15,3506,-398,44,32,177,0,3459,1055,44,32,141,15,3459,-917,44,32,0,5,3447,1681,44,32,69,2,3447,-350,44,32,171,5,3424,-1130,44,32,6,17,3376,488,44,32,69,15,3376,-279,44,32,75,15,3353,1221,44,32,168,5,3294,429,44,32,156,3,3235,-2063,44,32,90,7,3223,-67,44,32,162,5,3199,1138,44,32,165,15,3176,1988,44,32,150,12,3176,1788,44,32,63,9,3140,2012,44,32,60,12,3093,1445,44,32,165,0,3093,-1957,44,32,81,0,3069,-528,44,32,177,17,3046,1492,44,32,72,0,3034,-2417,44,32,177,17,3022,1551,44,32,72,5,3010,-2004,44,32,75,5,3010,-2205,44,32,81,19,2963,453,44,32,153,15,2963,-1721,44,32,171,17,2963,-2051,44,32,165,12,2951,1173,44,32,78,17,2951,654,44,32,63,2,2951,-929,44,32,168,10,2904,-717,44,32,87,17,2904,-2453,44,32,177,11,2868,2414,44,32,162,0,2833,1929,44,32,63,5,2833,866,44,32,78,0,2821,-2276,44,32,0,2,2821,-2477,44,32,177,11,2809,370,44,32,153,15,2809,-138,44,32,63,4,2786,1114,44,32,78,5,2750,-2299,44,32,84,5,2750,-2831,44,32,9,6,2738,1516,44,32,69,5,2727,-468,44,32,168,0,2727,-799,44,32,171,10,2715,1977,44,32,57,1,2703,-1543,44,32,99,11,2703,-2760,44,32,6,17,2691,-2571,44,32,96,17,2668,2579,44,32,156,0,2656,-1910,44,32,78,15,2644,642,44,32,159,0,2620,-374,44,32,168,11,2620,-717,44,32,87,15,2609,2744,44,32,150,0,2597,-2606,44,32,0,17,2561,-2063,44,32,165,0,2526,28,44,32,69,0,2526,-1791,44,32,0,15,2502,2024,44,32,144,19,2502,1681,44,32,69,0,2455,-976,44,32,90,10,2443,-1425,44,32,87,7,2420,-1910,44,32,87,0,2396,-2299,44,32,81,14,2384,-2240,44,32,78,15,2360,-1449,44,32,87,15,2325,-1850,44,32,174,0,2313,-1496,44,32,87,4,2242,-3114,44,32,156,14,2219,-2961,44,32,159,5,2195,-1213,44,32,165,9,2183,-622,44,32,78,10,2171,-2689,44,32,168,5,2160,-2925,44,32,153,7,2148,3146,44,32,150,12,2148,-1224,44,32,162,9,2136,-1437,44,32,165,14,2112,-1071,44,32,162,11,2089,-2288,44,32,3,5,2077,-2087,44,32,93,17,2065,3134,44,32,147,15,2006,-2914,44,32,60,7,1994,-2488,44,32,0,17,1923,-2760,44,32,69,10,1888,3311,44,32,144,0,1864,1764,44,32,162,12,1805,63,44,32,156,18,1782,2591,44,32,60,14,1782,-1567,44,32,78,3,1770,2154,44,32,54,10,1758,2296,44,32,54,5,1746,2496,44,32,60,10,1746,-1850,44,32,69,7,1723,-1709,44,32,165,4,1723,-2382,44,32,90,0,1711,725,44,32,168,2,1652,-2028,44,32,159,10,1628,-279,44,32,72,9,1628,-2429,44,32,84,4,1616,559,44,32,171,10,1616,288,44,32,63,0,1616,-1295,44,32,165,17,1569,2567,44,32,153,15,1557,99,44,32,69,0,1545,701,44,32,81,12,1534,-421,44,32,72,18,1534,-1319,44,32,69,0,1498,-2217,44,32,0,17,1463,-2784,44,32,30,17,1439,2425,44,32,60,5,1427,3418,44,32,60,15,1416,2319,44,32,150,17,1404,2236,44,32,57,5,1404,-2949,44,32,66,7,1392,-705,44,32,156,1,1380,2981,44,32,159,5,1380,-126,44,32,162,15,1368,4,44,32,69,9,1345,63,44,32,69,9,1333,-43,44,32,159,14,1309,-528,44,32,69,15,1309,-929,44,32,63,5,1297,-976,44,32,153,0,1286,-43,44,32,69,10,1286,-669,44,32,72,17,1286,-2654,44,32,159,17,1262,-3032,44,32,147,7,1250,819,44,32,87,11,1250,547,44,32,171,5,1250,-2760,44,32,51,0,1215,-811,44,32,153,5,1191,-291,44,32,162,0,1144,-3150,44,32,138,17,1132,-90,44,32,72,10,1120,1646,44,32,60,2,1108,-3091,44,32,48,17,1085,-2583,44,32,75,14,1073,3630,44,32,84,2,1049,63,44,32,156,2,1049,-2394,44,32,78,7,1038,-2335,44,32,81,7,1026,-1071,44,32,156,17,1014,3618,44,32,174,2,1002,-835,44,32,78,5,978,2744,44,32,66,5,967,-1142,44,32,162,3,955,-2866,44,32,147,17,943,-1484,44,32,6,18,931,264,44,32,159,9,908,-197,44,32,165,9,908,-2701,44,32,150,16,896,-1638,44,32,177,4,872,240,44,32,162,9,872,-1402,44,32,177,10,849,3052,44,32,165,5,849,2532,44,32,156,15,849,1563,44,32,177,14,849,-2217,44,32,171,15,813,3453,44,32,72,17,813,2874,44,32,150,10,801,3831,44,32,168,5,801,2815,44,32,147,2,789,2083,44,32,165,5,778,1693,44,32,81,5,766,-1024,44,32,75,12,766,-1343,44,32,84,17,754,3819,44,32,174,7,754,3571,44,32,87,2,754,-787,44,32,81,10,742,1173,44,32,15,0,730,-1827,44,32,174,5,695,-882,44,32,165,5,695,-1484,44,32,171,0,683,-3055,44,32,150,4,671,-2477,44,32,6,17,636,-2075,44,32,84,10,612,-1721,44,32,168,15,600,1445,44,32,129,5,589,3370,44,32,168,5,577,-693,44,32,165,2,565,3512,44,32,177,2,530,2036,44,32,90,7,518,3748,44,32,93,7,494,-2063,44,32,81,11,482,2024,44,32,3,7,482,-1142,44,32,168,7,482,-1850,44,32,174,11,471,1362,44,32,33,12,459,-2358,44,32,84,7,447,3441,44,32,81,9,435,2083,44,32,96,0,435,-2665,44,32,162,11,423,3595,44,32,96,2,412,-2051,44,32,168,7,400,-1484,44,32,171,7,388,2107,44,32,96,17,388,-2370,44,32,174,7,376,-2866,44,32,150,11,341,-1071,44,32,87,9,329,1292,44,32,33,10,329,-799,44,32,75,15,293,3689,44,32,9,10,293,1764,44,32,129,5,293,-528,44,32,162,2,282,-2252,44,32,78,5,246,2473,44,32,15,14,234,-2606,44,32,162,7,234,-2748,44,32,63,17,234,-3150,44,32,63,11,223,3052,44,32,84,11,211,3772,44,32,99,17,211,1965,44,32,3,17,199,2567,44,32,12,17,163,3453,44,32,90,11,163,-2630,44,32,162,7,152,2177,44,32,90,17,140,3512,44,32,96,10,140,-1260,44,32,174,7,140,-1543,44,32,87,10,128,1882,44,32,105,15,104,-2288,44,32,75,0,81,-2760,44,32,66,17,69,-1295,44,32,177,19,57,-2087,44,32,168,7,57,-2335,44,32,78,13,45,-2004,44,32,162,17,22,-1827,44,32,162,7,10,2307,44,32,177,17,-14,-1437,44,32,87,9,-61,-1165,44,32,87,17,-73,3489,44,32,12,5,-108,3241,44,32,87,11,-108,1540,44,32,150,14,-179,3819,44,32,12,11,-179,3229,44,32,84,0,-215,3028,44,32,0,0,-226,3571,44,32,99,7,-238,2815,44,32,3,0,-238,2579,44,32,174,0,-250,2402,44,32,3,11,-250,2177,44,32,165,7,-250,-2618,44,32,84,2,-274,-2016,44,32,75,17,-285,-917,44,32,174,14,-297,3607,44,32,102,17,-309,3300,44,32,87,11,-309,2603,44,32,87,0,-309,-1650,44,32,81,0,-321,1492,44,32,168,17,-321,-1130,44,32,84,9,-344,1988,44,32,168,9,-356,2709,44,32,0,10,-368,-1721,44,32,81,10,-392,-1543,44,32,171,7,-392,-2370,44,32,177,7,-404,-2524,44,32,177,7,-415,-953,44,32,171,13,-427,-1059,44,32,81,1,-439,3252,44,32,177,10,-451,2922,44,32,177,15,-486,1481,44,32,174,0,-498,2792,44,32,87,14,-498,-988,44,32,171,18,-510,-1508,44,32,81,17,-533,1658,44,32,93,18,-557,-3020,44,32,168,7,-569,-1e3,44,32,168,15,-581,3158,44,32,3,11,-604,1929,44,32,87,0,-628,3311,44,32,99,15,-640,3241,44,32,99,11,-640,1445,44,32,177,3,-652,-1165,44,32,171,2,-652,-2099,44,32,171,5,-663,3760,44,32,108,1,-687,3571,44,32,12,15,-687,2697,44,32,174,0,-699,-1118,44,32,171,0,-711,-1260,44,32,81,17,-722,2296,44,32,87,5,-722,1599,44,32,3,3,-734,1894,44,32,90,15,-746,-2370,44,32,165,14,-793,1351,44,32,90,3,-829,-1236,44,32,78,4,-841,-3020,44,32,78,17,-876,-2784,44,32,165,15,-900,2047,44,32,87,2,-900,-1532,44,32,171,1,-911,3382,44,32,174,15,-911,2756,44,32,90,14,-911,2603,44,32,174,2,-911,2189,44,32,174,18,-911,-2725,44,32,162,2,-923,2449,44,32,171,15,-947,-1343,44,32,165,3,-970,-516,44,32,132,13,-970,-1803,44,32,171,0,-982,-2099,44,32,165,1,-994,2685,44,32,75,11,-994,1847,44,32,0,12,-994,1670,44,32,0,0,-1006,-1933,44,32,78,1,-1018,-2866,44,32,168,2,-1041,-1378,44,32,75,11,-1041,-2406,44,32,75,18,-1053,2485,44,32,66,19,-1065,-1283,44,32,69,5,-1065,-1626,44,32,168,14,-1065,-2583,44,32,72,13,-1136,-1756,44,32,78,10,-1159,3146,44,32,81,7,-1171,2520,44,32,63,11,-1183,1055,44,32,141,2,-1195,-2146,44,32,165,7,-1207,1729,44,32,165,5,-1207,1622,44,32,75,5,-1219,3217,44,32,171,11,-1219,618,44,32,15,2,-1230,2886,44,32,168,0,-1230,2378,44,32,168,0,-1230,-3150,44,32,171,0,-1254,-2949,44,32,81,0,-1266,-2807,44,32,78,9,-1289,-1496,44,32,153,15,-1313,-634,44,32,93,0,-1325,3205,44,32,78,10,-1325,1528,44,32,174,2,-1325,-2158,44,32,81,7,-1337,2366,44,32,78,15,-1337,1398,44,32,84,10,-1348,-799,44,32,6,7,-1384,3063,44,32,171,7,-1384,-2146,44,32,174,17,-1396,-2087,44,32,84,10,-1408,-2595,44,32,165,18,-1419,2473,44,32,75,0,-1419,1162,44,32,69,2,-1419,-728,44,32,96,11,-1431,-1236,44,32,102,18,-1443,1244,44,32,159,2,-1455,252,44,32,123,12,-1467,-669,44,32,93,5,-1478,-1732,44,32,120,5,-1478,-2075,44,32,84,0,-1490,2260,44,32,78,14,-1490,2024,44,32,165,9,-1490,1114,44,32,69,6,-1502,-1874,44,32,177,2,-1514,358,44,32,30,12,-1526,-1496,44,32,48,18,-1561,-2630,44,32,72,18,-1573,1150,44,32,66,16,-1573,-2347,44,32,171,11,-1597,2213,44,32,75,2,-1597,-811,44,32,93,0,-1597,-1307,44,32,165,9,-1597,-1520,44,32,156,5,-1597,-2654,44,32,72,17,-1597,-2984,44,32,177,1,-1608,-941,44,32,90,0,-1632,-2063,44,32,0,19,-1644,-2984,44,32,177,1,-1667,2047,44,32,156,0,-1667,1906,44,32,159,17,-1691,937,44,32,21,12,-1691,-2713,44,32,162,11,-1703,2095,44,32,57,0,-1726,3524,44,32,78,0,-1738,2827,44,32,78,10,-1750,1705,44,32,69,17,-1750,1421,44,32,153,9,-1786,3394,44,32,162,11,-1786,16,44,32,111,10,-1809,2095,44,32,54,7,-1809,1870,44,32,156,17,-1809,748,44,32,18,12,-1821,-3150,44,32,171,17,-1833,984,44,32,105,18,-1856,-1142,44,32,177,7,-1868,-2051,44,32,156,5,-1892,2780,44,32,75,5,-1892,2107,44,32,147,12,-1904,-185,44,32,171,0,-1904,-1850,44,32,153,2,-1975,-161,44,32,81,0,-1975,-1154,44,32,84,7,-1986,1894,44,32,156,17,-1998,2343,44,32,156,2,-2010,-1354,44,32,69,0,-2022,-3150,44,32,72,11,-2045,2839,44,32,75,5,-2069,-1083,44,32,84,4,-2081,2969,44,32,165,17,-2081,1752,44,32,72,7,-2081,-3055,44,32,159,11,-2128,-1992,44,32,159,15,-2175,-433,44,32,75,17,-2187,1941,44,32,72,10,-2187,217,44,32,81,2,-2199,-1154,44,32,90,11,-2211,-1532,44,32,174,17,-2246,1445,44,32,81,11,-2258,-1839,44,32,162,7,-2341,-2063,44,32,159,2,-2353,-1520,44,32,84,9,-2364,618,44,32,162,10,-2364,-1295,44,32,87,9,-2364,-1354,44,32,87,19,-2471,2473,44,32,144,1,-2471,854,44,32,66,15,-2482,-1118,44,32,174,2,-2494,2555,44,32,54,14,-2494,-752,44,32,171,7,-2506,1197,44,32,141,0,-2530,1740,44,32,171,0,-2530,-2606,44,32,75,17,-2530,-3008,44,32,72,7,-2553,-2276,44,32,156,15,-2565,16,44,32,81,2,-2565,-2890,44,32,171,7,-2589,949,44,32,81,15,-2601,1929,44,32,72,5,-2601,1717,44,32,162,7,-2601,358,44,32,78,9,-2601,-929,44,32,174,7,-2601,-1154,44,32,174,0,-2601,-1532,44,32,177,7,-2601,-2689,44,32,81,7,-2612,2390,44,32,54,13,-2648,1776,44,32,162,17,-2648,99,44,32,78,17,-2648,-1697,44,32,177,14,-2719,-1803,44,32,78,14,-2742,-728,44,32,177,10,-2742,-2571,44,32,78,0,-2754,2425,44,32,54,17,-2754,665,44,32,144,7,3849,701,44,32,87,11,3471,1292,44,32,153,17,3412,736,44,32,60,14,3246,406,44,32,156,3,2916,-173,44,32,60,2,2715,701,44,32,162,5,1900,-646,44,32,159,7,1770,760,44,32,168,0,1368,2520,44,32,63,0,1274,3370,44,32,69,0,1026,3040,44,32,162,12,990,2142,44,32,54,10,978,-1910,44,32,78,15,671,-1567,44,32,81,7,660,-2807,44,32,60,7,329,-2642,44,32,69,7,-155,3477,44,32,99,0,-711,-2890,44,32,72,2,-1100,2614,44,32,150,15,-1278,630,44,32,18,2,-1360,1197,44,32,159,2,-1419,2662,44,32,81,17,-1585,819,44,32,144,15,-1597,1197,44,32,66,16,-2010,1847,44,32,69,7,-2081,1032,44,32,150,15,-2116,854,44,32,60,14,-2660,2154,44,32,63,15,2597,2154,44,32,150,15,2538,547,44,32,69,7,2526,-386,44,32,78,17,2443,701,44,32,162,0,2148,2969,44,32,66,5,2136,-3032,44,32,60,0,1864,99,44,32,153,12,1439,925,44,32,78,11,1156,-2571,44,32,75,2,1097,-31,44,32,72,10,423,-2158,44,32,168,7,-155,1504,44,32,153,9,-356,1327,44,32,75,5,-746,2083,44,32,177,15,-959,2177,44,32,84,1,-1112,-669,44,32,66,18,-1266,3217,44,32,81,17,-1644,1303,44,32,66,18,-1774,-2606,44,32,165,7,3305,-421,44,32,78,17,3305,-504,44,32,171,0,3246,-1850,44,32,177,15,2927,-279,44,32,156,11,2857,583,44,32,153,12,2821,1351,44,32,75,0,2821,-1366,44,32,3,18,2774,110,44,32,156,18,2313,3170,44,32,150,4,1427,-1024,44,32,66,0,1215,2544,44,32,60,0,1085,2213,44,32,57,17,978,-1543,44,32,9,12,860,1634,44,32,84,17,754,1445,44,32,105,5,494,-776,44,32,162,2,-2,1882,44,32,0,15,-2,1528,44,32,147,5,-85,1965,44,32,90,9,-616,2473,44,32,171,17,-1018,3500,44,32,165,17,-1278,-327,44,32,63,14,-1325,-1980,44,32,84,10,-2447,-2110,44,32,153,15,2975,1929,44,32,66,0,2597,-646,44,32,174,0,1616,-1059,44,32,69,12,1215,1788,44,32,144,0,1120,-2417,44,32,75,17,482,3122,44,32,75,7,400,-2240,44,32,171,15,69,3441,44,32,93,15,-640,-1850,44,32,81,17,-852,-2654,44,32,66,9,-1561,2626,44,32,84,17,-2482,1398,44,32,66,14,-2754,2296,44,32,60,10,3329,-1850,44,32,0,2,2821,1303,44,32,168,10,2549,1788,44,32,66,14,990,3512,44,32,78,10,931,1339,44,32,48,19,282,-1732,44,32,87,11,-215,-1543,44,32,177,17,-474,1268,44,32,174,5,-793,-2760,44,32,66,15,-1006,-1614,44,32,168,14,-1301,3075,44,32,177,7,-2305,-516,44,32,168,0,1758,-2429,44,32,3,10,1746,2839,44,32,57,0,1179,-2689,44,32,63,0,-533,3536,44,32,12,11,-1136,-787,44,32,165,2,-1620,2768,44,32,78,11,-2742,-1260,44,32,84,14,3223,1610,44,32,69,7,860,-90,44,32,69,14,530,1965,44,32,3,9,-1880,-1685,44,32,150,0,2821,2331,44,32,72,0,2549,-1165,44,32,174,2,919,-2075,44,32,174,15,-439,-1354,44,32,81,11,2372,-1602,44,32,0,10,1675,323,44,32,66,5,459,3300,44,32,165,17,-1443,3323,44,32,159,10,-1537,2863,44,32,168,10,1049,4,44,32,69,2,-2471,-2819,44,32,171,7],Xr=[2222,1253,56,2257,2029,56,2178,2186,56,2311,1843,56,2408,1380,51,2751,960,50,2736,-2016,50,-1478,-938,50,2724,839,50,1956,1885,49,-592,-1346,48,2051,1852,48,2299,2257,46,1791,1064,45,3247,2115,45,-1490,-806,45,2e3,1108,44,2370,1651,43,1953,771,42,1862,751,41,2127,1264,41,2039,1185,41,-1115,1185,40,2237,1707,40,2263,1935,39,512,-1703,38,964,1064,38,2390,1755,38,4,1766,38,2024,683,37,1936,1967,37,2387,1923,36,-2680,2345,36,2169,1891,35,2458,1309,34,2154,2071,34,1944,662,33,-589,3013,32,1749,163,32,2003,866,32,2296,2124,32,1280,2776,32,28,-1511,32,2263,1640,32,2432,1699,32,-1130,1256,31,72,1775,31,3636,585,31,1374,452,30,2290,1200,30,2169,1997,30,2210,2103,30,1304,379,30,2181,1176,30,2251,1335,30,1820,845,29,2299,1288,29,2024,1778,29,2414,1858,29,-687,2339,28,54,-1458,27,1752,875,27,2656,884,27,2184,1808,27,2021,1935,27,66,3311,27,-1452,-865,26,-1177,1158,26,2169,1634,26,2189,2298,26,967,2428,26,2187,-1411,25,-1841,-463,25,-1732,1321,25,2340,2017,25,3261,-2193,25,911,2407,25,1330,325,25,2316,2186,25,2727,1037,24,2045,1253,24,2228,2254,24,1339,-1308,24,-1968,-312,24,2077,1778,24,456,2419,24,-1422,-800,24,2101,2047,24,-625,-3047,23,1953,606,23,-1608,1090,23,2210,1766,23,2181,1947,23,-2305,-2571,22,1336,-1257,22,13,3305,22,-1933,-274,22,2337,1120,22,13,3373,22,-1180,1205,21,3421,-262,21,-1079,1241,21,2405,2177,21,-2311,-2527,21,2116,-1399,21,2145,-1352,21,-1954,-1346,21,1941,833,21,-1679,1182,21,2458,1899,21,1868,860,21,2694,910,21,1563,1111,19,-1626,1129,19,2299,1474,19,232,1693,19,2396,1976,19,412,2443,19,1605,-2256,19,3421,-307,19,2290,1530,19,1395,2747,19,1770,819,19,1758,943,19,2116,1764,19,199,3187,19,1005,-3079,18,1566,-2279,18,2181,-1367,18,2228,1170,18,2012,1979,18,1005,-2439,18,1693,104,18,1115,379,18,1906,591,18,1679,783,18,424,999,18,2251,1589,18,444,1846,18,-539,3001,18,2042,-2524,17,822,-936,17,-1995,-345,17,2048,739,17,1779,910,17,-1079,1126,17,2355,1202,17,-1673,1380,17,2343,1719,17,2142,1935,17,2107,1991,17,2340,2100,17,1312,-1337,17,2547,-236,17,1936,568,17,2125,1205,17,-1543,1545,17,2122,1725,17,-1068,1882,17,2381,2009,17,-648,-2920,16,999,-2406,16,994,-2377,16,3241,-2229,16,2777,-2078,16,1829,801,16,1941,972,16,-1646,1084,16,2452,1752,16,2346,2159,16,-1227,3255,16,3211,-2217,15,-1475,-1012,15,2006,633,15,2644,830,15,-1646,1170,15,2328,1226,15,2299,1335,15,2231,2292,15,1614,-2223,15,3205,-2188,15,3453,-309,15,1962,709,15,1714,807,15,1909,966,15,-1053,1191,15,2095,1908,15,2426,1961,15,-223,2230,15,843,2584,15,-634,3030,15,-610,3057,15,181,3246,15,155,3730,15];function Dc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=a;let c=0;for(let p=0;p<i.length;++p){let d=i[p],f=0,h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,p),c+=u}}if(e){let p=0,d=[];for(let f=0;f<i.length;++f){let h=i[f].index;for(let u=0;u<h.count;++u)d.push(h.getX(u)+p);p+=i[f].attributes.position.count}l.setIndex(d)}for(let p in r){let d=h0(r[p]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;l.setAttribute(p,d)}for(let p in o){let d=o[p][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[p]=[];for(let f=0;f<d;++f){let h=[];for(let _=0;_<o[p].length;++_)h.push(o[p][_][f]);let u=h0(h);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;l.morphAttributes[p].push(u)}}}return l}function h0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let p=i[c];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*e}let o=new t(r),a=new Tn(o,e,n),l=0;for(let c=0;c<i.length;++c){let p=i[c];if(p.isInterleavedBufferAttribute){let d=l/e;for(let f=0,h=p.count;f<h;f++)for(let u=0;u<e;u++){let _=p.getComponent(f,u);a.setComponent(f+d,u,_)}}else o.set(p.array,l);l+=p.count*e}return s!==void 0&&(a.gpuType=s),a}var u0={type:"change"},Uc={type:"start"},d0={type:"end"},Qa=new Ts,f0=new bn,W2=Math.cos(70*pn.DEG2RAD),Ze=new H,vn=2*Math.PI,Te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nc=1e-6,tl=class extends Lr{constructor(t,e=null){super(t,e),this.state=Te.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new wn,this._lastTargetPosition=new H,this._quat=new wn().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new H,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new H,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=q2.bind(this),this._onPointerDown=X2.bind(this),this._onPointerUp=Y2.bind(this),this._onContextMenu=t3.bind(this),this._onMouseWheel=K2.bind(this),this._onKeyDown=$2.bind(this),this._onTouchStart=j2.bind(this),this._onTouchMove=Q2.bind(this),this._onMouseDown=Z2.bind(this),this._onMouseMove=J2.bind(this),this._interceptControlDown=e3.bind(this),this._interceptControlUp=n3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Te.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(u0),this.update(),this.state=Te.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===Te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),s<-Math.PI?s+=vn:s>Math.PI&&(s-=vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ze.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qa.origin.copy(this.object.position),Qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qa.direction))<W2?this.object.lookAt(this.target):(f0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qa.intersectPlane(f0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nc||this._lastTargetPosition.distanceToSquared(this.target)>Nc?(this.dispatchEvent(u0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vn/60*this.autoRotateSpeed*t:vn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function X2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function q2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Y2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(d0),this.state=Te.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Z2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Te.DOLLY;break;case Pi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}break;case Pi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(Uc)}function J2(i){switch(this.state){case Te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function K2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Te.NONE||(i.preventDefault(),this.dispatchEvent(Uc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(d0))}function $2(i){this.enabled!==!1&&this._handleKeyDown(i)}function j2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=Te.NONE;break}this._handleTouchStartRotate(i),this.state=Te.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=Te.NONE;break}this._handleTouchStartPan(i),this.state=Te.TOUCH_PAN;break;default:this.state=Te.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Te.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Te.TOUCH_DOLLY_ROTATE;break;default:this.state=Te.NONE}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(Uc)}function Q2(i){switch(this._trackPointer(i),this.state){case Te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Te.NONE}}function t3(i){this.enabled!==!1&&i.preventDefault()}function e3(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function n3(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ol=7,ht=()=>(ol=ol*16807%2147483647)/2147483647;function me(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new pr(s);return r.colorSpace=fn,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Vi,r.repeat.set(...Array.isArray(n)?n:[n,n])),r}var Ve=(i,t,e,n)=>me(512,512,(s,r,o)=>{s.fillStyle=i,s.fillRect(0,0,r,o);for(let a=0;a<6e3;a++){let l=ht();s.fillStyle=`rgba(${l>.5?"255,255,255":t},${.02+ht()*.05})`;let c=1+ht()*3;s.fillRect(ht()*r,ht()*o,c,c)}for(let a=0;a<e;a++){let l=ht()*r,c=ht()*o,p=30+ht()*120,d=s.createLinearGradient(0,c,0,c+p);d.addColorStop(0,`rgba(${t},.13)`),d.addColorStop(1,`rgba(${t},0)`),s.fillStyle=d,s.fillRect(l,c,1+ht()*4,p)}},n),Z=(i,t={})=>new Oe({color:i,roughness:.9,...t}),nn=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)},i3=()=>me(512,256,(i,t,e)=>{i.fillStyle="#23401a",i.fillRect(0,0,t,e);for(let n=0;n<5200;n++){let s=nn(n)*t,r=nn(n+.3)*e;i.fillStyle=["#3d6b25","#4f8330","#2f5720","#679a3c","#82ad4a"][Math.floor(nn(n+.6)*(r<e*.3?5:4))],i.beginPath(),i.ellipse(s,r,5,2.6,nn(n+.9)*3.14,0,7),i.fill()}i.fillStyle="#d3271f";for(let n=0;n<26;n++)i.beginPath(),i.arc(nn(n+70.2)*t,nn(n+80.4)*e,3.6,0,7),i.fill()},1),p0=(i,t)=>me(512,512,(e,n)=>{e.fillStyle=i,e.fillRect(0,0,n,n);for(let s=0;s<8;s++)for(let r=0;r<4;r++)e.fillStyle=`rgba(${nn(r+s*9.1)>.5?"255,250,240":"70,58,48"},${nn(r*3+s)*.1})`,e.fillRect(r*128+s%2*64,s*64,128,64);e.strokeStyle=t,e.lineWidth=2.5;for(let s=0;s<8;s++){e.beginPath(),e.moveTo(0,s*64),e.lineTo(n,s*64);for(let r=0;r<5;r++)e.moveTo(r*128+s%2*64,s*64),e.lineTo(r*128+s%2*64,s*64+64);e.stroke()}},.2),s3=()=>me(1024,128,(i,t,e)=>{i.fillStyle="#b89d74",i.fillRect(0,0,t,e);for(let n=0;n<2600;n++)i.fillStyle=["rgba(116,84,48,.32)","rgba(224,204,168,.32)","rgba(150,116,74,.35)"][n%3],i.beginPath(),i.ellipse(nn(n)*t,nn(n+.4)*e,3+nn(n+.7)*11,2+nn(n+.2)*3,.7+nn(n+.5)*.5,0,7),i.fill();i.strokeStyle="rgba(84,62,38,.5)",i.lineWidth=1.5;for(let n=0;n<18;n++)i.beginPath(),i.moveTo(n*t/18,0),i.lineTo(n*t/18,e),i.stroke()}),r3=()=>me(1024,256,(i,t,e)=>{i.fillStyle="#837b7b",i.fillRect(0,0,t,e);for(let n=0;n<48;n++)for(let s=0;s<7;s++)i.fillStyle=`rgba(${nn(n+s*5.3)>.5?"200,190,188":"30,26,28"},${nn(n*2.7+s)*.08})`,i.fillRect(n*t/48,s*e/7,t/48,e/7);i.strokeStyle="rgba(40,34,36,.3)",i.lineWidth=2;for(let n=0;n<48;n++)i.beginPath(),i.moveTo(n*t/48,0),i.lineTo(n*t/48,e),i.stroke()}),jn={},o3=()=>Object.assign(jn,{white:Z("#ffffff",{map:Ve("#f3f3f1","120,120,115",70,.12)}),plainWhite:Z("#f1f1ef"),green:Z("#0a8162"),aqua:Z("#4dbfae"),olive:Z("#8d864d"),deep:Z("#0a6b52"),blue:Z("#426a79"),ceiling:Z("#aab2b3"),slot:Z("#46575a"),glass:Z("#3d4d55",{roughness:.25}),wood:Z("#5a4030"),bronze:Z("#8a6532",{metalness:.25,roughness:.5}),dome:Z("#a17f4a",{metalness:.22,roughness:.55}),iron:Z("#23302c",{roughness:.6}),gold:Z("#e0a32e",{metalness:.3,roughness:.32,emissive:"#6a4000",emissiveIntensity:.28}),blueRoof:Z("#3f6a8c",{roughness:.6}),redRoof:Z("#8e4430",{roughness:.8}),rust:Z("#8a4a2c"),slab:Z("#a39c8c",{map:Ve("#ffffff","70,80,50",60,.12)}),tealRoof:Z("#6f9f94"),greyRoof:Z("#8d969c"),beigeRoof:Z("#b59b77"),yellow:Z("#dfc684"),cream:Z("#e3cda6"),brick:Z("#a5603c"),panel:Z("#cf9a68"),grey:Z("#6d615d",{roughness:.6}),copper:Z("#d08a5c",{roughness:.55}),dark:Z("#241e1b"),road:Z("#ffffff",{map:Ve("#94877d","60,55,50",0,.04)}),earth:Z("#ffffff",{map:Ve("#bf8c68","115,65,40",0,.03)}),forecourt:Z("#ffffff",{map:Ve("#b18d7b","95,65,50",0,.045)}),sand:Z("#ffffff",{map:Ve("#cbb192","120,95,70",0,.03)}),concrete:Z("#ffffff",{map:Ve("#cfc4b2","110,100,85",30,.06)}),path:Z("#b9b3a2"),leaf:Z("#4c7a35"),trim:Z("#e9d6b0"),hedge:Z("#ffffff",{map:i3()}),court:Z("#ffffff",{map:p0("#b9b1a6","#aaa297")}),pink:Z("#ffffff",{map:p0("#c8a596","#b89384")}),granite:Z("#ffffff",{roughness:.45,map:s3()}),lead:Z("#ffffff",{roughness:.55,map:r3()}),trunk:Z("#6f5440"),earth2:Z("#ffffff",{map:Ve("#b08a68","95,60,40",0,.05)}),paving:Z("#ffffff",{map:Ve("#b7a48a","90,75,60",0,.2)}),pavers:Z("#ffffff",{map:me(512,512,(i,t,e)=>{i.fillStyle="#8b8073",i.fillRect(0,0,t,e);for(let n=0;n<16;n++)for(let s=-1;s<8;s++){let r=150+ht()*34;i.fillStyle=`rgb(${r+14},${r+2},${r-12})`,i.beginPath(),i.roundRect(s*64+n%2*32+2,n*32+2,60,28,5),i.fill()}},.5)}),redPavers:Z("#b56a58"),ground:Z("#ffffff",{map:Ve("#b98a66","110,60,35",0,.02)}),leaves:Z("#ffffff",{side:Re,alphaTest:.45,map:me(256,256,(i,t,e)=>{for(let n=0;n<46;n++){let s=Math.sqrt(ht())*98,r=ht()*6.3,o=150+ht()*105;i.fillStyle=`rgb(${o},${o},${o*.9})`,i.save(),i.translate(128+Math.cos(r)*s,128+Math.sin(r)*s),i.rotate(ht()*6.3),i.beginPath(),i.ellipse(0,0,24,9,0,0,6.3),i.fill(),i.restore()}})})}),w=jn,K=(i,t,e,n=0,s=0,r=0,o=0)=>{let a=new rn(t,e);return a.position.set(n,s,r),a.rotation.y=o,a.castShadow=a.receiveShadow=!0,i.add(a),a},A=(i,t,e,n,s,r,o,a,l)=>K(i,new Jt(e,n,s),t,r,o+n/2,a,l),mi=(i,t,e,n,s,r,o=1)=>{let a=K(i,new Ge(e,40,18,0,Math.PI*2,0,Math.PI/2),t,n,s,r);return a.scale.y=o,a},Nt=(i,t,e,n)=>{let s=new fr(t,e,n.length),r=new tn;return n.forEach(([o,a,l,c=1,p=c,d=c,f=0],h)=>{r.position.set(o,a,l),r.scale.set(c,p,d),r.rotation.y=f,r.updateMatrix(),s.setMatrixAt(h,r.matrix)}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s),s},re=(i,t,e,n,s,r,o,a=0)=>{let l=K(i,new hi(t,e),n,s,r,o,a);return l.castShadow=!1,l},he=(i,t)=>new ci(i,{depth:t,bevelEnabled:!1,curveSegments:6}),Je=(i,t,e,n=1024,s=160)=>new Oe({transparent:!0,roughness:.8,side:Re,depthWrite:!1,map:me(n,s,r=>{r.font=t,r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.fillText(i,n/2,s/2,n*.97)})}),mt=(i,t,e=0)=>[(i+.11*e-433)*.2953,(t-1.45*e-562)*.2953];function Pe(i,t,e){let n=new Gt,s=e[0]-t[0],r=e[1]-t[1];return n.position.set(t[0],0,t[1]),n.rotation.y=Math.atan2(-r,s),i.add(n),[n,Math.hypot(s,r)]}var qc=(i,t=zt)=>{let e=new t;return i.forEach(([n,s],r)=>r?e.lineTo(n,-s):e.moveTo(n,-s)),e.closePath(),e};function en(i,t,e,n){let s=K(i,new Fe(qc(e)),t,0,n,0);return s.rotation.x=-Math.PI/2,s.castShadow=!1,s}function ji(i,t,e,n,s,r=0){let o=he(qc(n),s),a=K(i,o,[e,t],0,r,0);return a.rotation.x=-Math.PI/2,a}function Yc(i,t,e,n,s,r){let o=(t+e)/2,a=(e-t)/2,l=s+(r-s)*.5;i.lineTo(e,n),i.lineTo(e,s),i.quadraticCurveTo(e,l-(r-s)*.06,o+a*.66,l+(r-s)*.1),i.lineTo(o,r),i.lineTo(o-a*.66,l+(r-s)*.1),i.quadraticCurveTo(t,l-(r-s)*.06,t,s),i.lineTo(t,n)}var rl=(i,t,e,n,s=0)=>{let r=new De,o=s||-.2;return r.moveTo(i-t/2,o),r.lineTo(i+t/2,o),Yc(r,i-t/2,i+t/2,s+.1,e,n),r.closePath(),r};function Gs(i,t,e,n,s,r,o,a){let l=new De,c=i+(e-n)/2;l.moveTo(c,s||-.2),l.lineTo(c+(t-1)*e+n,s||-.2);for(let p=t-1;p>=0;p--)Yc(l,c+p*e,c+p*e+n,r,o,a);return l.closePath(),l}function $n(i,t,e,n,s,r,o,a=w.white,l=w.green){e||=-.3;let c=new zt;c.moveTo(0,e),c.lineTo(t,e),c.lineTo(t,n),c.lineTo(0,n),c.closePath(),c.holes=r;let p=he(c,s),d=p.groups.pop();return p.addGroup(d.start,24,0),p.addGroup(d.start+24,d.count-24,1),K(i,p,[a,l],0,0,o)}function Pn(i,t,e,n,{pitch:s=.63,depth:r=.22,x:o=0,ry:a=0,horns:l=!1,m:c=w.white}={}){let p=Math.max(1,Math.round(t/s)),d=t/p,f=new zt;f.moveTo(0,-.12),f.lineTo(t,-.12),f.lineTo(t,l?.46:0),l&&f.quadraticCurveTo(t-.1,.1,t-.35,0);for(let u=p-1;u>=0;u--){let _=d*(u+.5);l&&u===p-1||f.lineTo(_+d/2,0),f.quadraticCurveTo(_+.17,.06,_+.14,.24),f.lineTo(_+.14,.33),f.lineTo(_,.48),f.lineTo(_-.14,.33),f.lineTo(_-.14,.24),f.quadraticCurveTo(_-.17,.06,_-d/2,0)}return l&&(f.lineTo(.35,0),f.quadraticCurveTo(.1,.08,0,.46)),f.closePath(),K(i,he(f,r),c,o,e,n,a)}function Jr(i,t,e,n,s,r,o,a,l,c=w.green){let p=new zt,d=e*n,f=s+r;p.moveTo(t,s),p.lineTo(t+d,s),p.lineTo(t+d,f+o);for(let h=e;h>=0;h--){let u=t+h*n;h<e&&(p.lineTo(u+.42,f),p.quadraticCurveTo(u+.4,f+o*.75,u+.2,f+o*.8),p.lineTo(u+.17,f+o)),h>0&&(p.lineTo(u-.17,f+o),p.lineTo(u-.2,f+o*.8),p.quadraticCurveTo(u-.4,f+o*.75,u-.42,f))}p.closePath(),K(i,he(p,a),c,0,0,l)}function Vs(i,t,e,n,s,r,o){let a=[],l=[],c=Math.round((n-.3)/.17);for(let p=0;p<e;p++){for(let d=0;d<c;d++)a.push([t+p*n+.15+(n-.3)*(d+.5)/c,s+r/2,o,.03,r,.03]);l.push([t+(p+.5)*n,s+r,o,n-.2,.05,.05],[t+(p+.5)*n,s+r+.17,o,n-.2,.035,.035])}Nt(i,new Jt(1,1,1),w.plainWhite,[...a,...l])}var pi=(i,t,e,n,s,r,o=w.green)=>Nt(i,new kt(1,1,1,14),o,t.map(a=>[a,(e+n)/2,r,s,n-e,s])),le=(i,t)=>Array.from({length:i},(e,n)=>t(n));function m0(i,t,e,n,{n:s,low:r,grille:o,hall:a,sign:l,open:c=0}){let[p,d]=Pe(i,t,e),f=d/s,h=f*.8,u=7.2;$n(p,d,2.85,u,.3,[Gs(0,s,f,h,3.25,5,5.22,5.95)],-.3),Pn(p,d,u,-.26),Jr(p,0,s,f,3.25,.34,.32,.36,-.31),pi(p,le(s+1,S=>Math.min(Math.max(S*f,.1),d-.1)),3.9,5.03,.125,-.15),Vs(p,0,s,f,3.59,.42,-.15),A(p,w.ceiling,d,.4,3.2,d/2,2.86,-1.9),A(p,w.ceiling,d,.2,n-.7,d/2,6.35,-n/2),c&&A(p,w.ceiling,d,.3,n-3.6,d/2,3,-n/2-1.5);let _=d-c*f;A(p,w.blue,_,4,.2,_/2,3,-2.9),c&&A(p,w.blue,.2,4,n-3,_,3,-n/2-1.4);for(let S=1;S<s-c;S+=3)A(p,S%2?w.wood:w.slot,.9,S%2?2.1:.7,.06,(S+.5)*f,S%2?3.35:5.1,-2.77);let g=new De,m=.28,x=r[r.length-1];g.moveTo(r[0][0]+m,-.2),g.lineTo(x[0]+x[1]-m,-.2);for(let S=r.length-1;S>=0;S--)Yc(g,r[S][0]+m,r[S][0]+r[S][1]-m,1.78,2.02,2.76);g.closePath(),$n(p,d,0,2.95,.3,[g],-1.2),pi(p,r.slice(1).map(S=>S[0]),0,1.8,.15,-1.05),A(p,w.blue,d,2.95,.2,d/2,0,-4.3);for(let S=0;S<r.length;S+=2)A(p,w.slot,1.1,1.1,.06,r[S][0]+r[S][1]/2,1,-4.17);if(o){let[S,y]=r[r.length-1];Nt(p,new Jt(1,1,1),w.plainWhite,[...le(18,T=>[S+.35+T*(y-.7)/17,1.25,-1.05,.035,2.5,.035]),...le(13,T=>[S+y/2,.1+T*.2,-1.05,y-.6,.035,.035])])}if(A(p,w.concrete,d-.3,.16,4.2,d/2,0,-2.2),r[0][0]>1){let S=r[0][0];A(p,w.blue,S+.1,2.9,.12,S/2,0,-1),A(p,w.wood,.95,2.05,.06,S*.62,0,-.92),A(p,w.glass,.7,.8,.06,S*.2,1.1,-.92)}l&&re(p,3,.3,l,d*.79,3.05,.02);let M=new Gt;M.position.set(d,0,-n),M.rotation.y=Math.PI,p.add(M);let v=Math.round(d/3.3),b=d/v;if($n(M,d,0,u,.3,[...c?[]:[Gs(0,v,b,b*.86,0,1.85,2.05,2.75)],...c?[Gs(.15,c,f,h,3.6,5,5.22,5.95)]:[]],-.3),c&&(Vs(M,.15,c,f,3.6,.5,-.15),pi(M,le(c,S=>.15+(S+1)*f),3.6,5.03,.12,-.15)),Pn(M,d,u,-.26),c?a3(M,d):(pi(M,le(v-1,S=>(S+1)*b),0,1.9,.16,-.15),A(M,w.blue,d,2.9,.1,d/2,0,-2)),!c)for(let S=0;S<v;S++)A(M,w.wood,1.3,1.2,.08,(S+.5)*b,.95,-1.92),(S+.5)*b>c*f+.9&&A(M,w.glass,1.5,1.1,.1,(S+.5)*b,4.4,.01);a&&re(M,7.5,.6,Je(a,'700 96px "Instrument Sans",sans-serif',"#9c7a3c"),a.length>5?d-6:d/2,3.3,.03);for(let S of[.12,d-.12])A(p,w.white,.24,u-2.9,n-.4,S,2.9,-n/2),A(p,w.white,.24,2.95,n-1.4,S,0,-n/2-.5);return{g:p,L:d,H:u}}function a3(i,t){let e=t-7,n=5.9,s=1.35,r=18,o=3.3/n,a=3.4/n,l=[],c=Z("#c3c8c4"),p=(u,_,g,m=w.white)=>{let x=new zt(u.map(M=>new pt(e+M[0],M[1])));if(g){let M=new De;M.absarc(e+g[0],g[1],g[2],0,Math.PI*2,!0),x.holes=[M]}K(i,he(x,.16),m,0,0,_)};for(let u=0;u<r;u++){let _=e+(u+.5)*n/r;l.push([_,o*(u+.5)*n/r,.1+s/2,n/r,.2,s],[_,3.3+a*(u+.5)*n/r,.1+s/2,n/r,.2,s])}Nt(i,new Jt(1,1,1),w.concrete,l),A(i,w.white,1.1,.2,s+.2,e+n+.5,3.15,.1+s/2),A(i,w.white,1.5,.2,s+.2,e-.7,3.2,.1+s/2);let d=.1+s;p([[-.5,0],[.4,0],[n,2.95],[n+1.05,2.95],[n+1.05,4.3],[n,4.3],[0,1],[-.5,1]],d),p([[-1.5,3.05],[.1,3.05],[n,6.35],[n+1.05,6.35],[n+1.05,7.75],[n,7.7],[0,4.3],[-1.5,4.3]],d);let f=d-.5;p([[.4,0],[n+1.05,0],[n+1.05,6.4],[n,6.4],[.3,3.2],[.3,.6]],f,[3.6,3.75,.55],c),A(i,w.slot,1.3,1.3,.04,e+3.6,3.1,f-.1),A(i,w.slot,.9,.95,.05,e+4.9,.9,f+.16),A(i,w.plainWhite,.04,.95,.07,e+4.9,.9,f+.17);let h=K(i,new He(.57,.06,8,40),Z("#2c8f7c"),e+3.6,3.75,f+.17);h.castShadow=!1,A(i,w.plainWhite,.85,2,.06,e-1.7,0,.02),Nt(i,new Jt(1,1,1),w.slot,le(21,u=>[e-2.2+u%7*.2,5.5+Math.floor(u/7)*.22,.02,.13,.14,.04])),A(i,w.white,2.2,.14,.5,e-1.2,6,.2)}var Kr=(i,t,e,n,s,r,o)=>{let a=new Gt;for(let l of[-1,1]){let c=A(a,t,e,.08,n/2+.1,0,0,l*n/4);c.rotation.x=l*.09}a.position.set(s,r,o),i.add(a)};function l3(i){let[t,e]=Pe(i,mt(655,531.7,7.4),mt(626,666.7,7.4)),n=7.8,s=10,r=10.4,o=(e-r-.3)/s,a=7.9;$n(t,e,2.52,a,.3,[Gs(r,s,o,o*.9,3,4.65,4.85,5.85)],-.3),Pn(t,e,a,-.26,{horns:!0}),Jr(t,r,s,o,3,.22,.2,.36,-.31),Vs(t,r,s,o,3.22,.55,-.15),pi(t,le(s+1,c=>r+c*o),3.3,4.7,.13,-.15),A(t,w.blue,e-r,4,.2,(e+r)/2,2.8,-2.6),A(t,w.ceiling,e-r,.2,2.6,(e+r)/2,6.6,-1.5),A(t,w.ceiling,e,.4,4,e/2,2.54,-2);for(let c of[2.4,4.4,6.6,8.6])A(t,w.glass,.95,1.1,.1,c,4,0);for(let c=0;c<s;c++)A(t,c%2?w.wood:w.glass,.95,c%2?2.1:1.1,.06,r+(c+.5)*o,c%2?2.95:3.8,-2.47);$n(t,e,0,2.6,.3,[rl(e*.6,5.4,2.1,2.45)],-1.6),A(t,w.slot,5.4,2.5,.1,e*.6,0,-4);for(let c=0;c<13;c++){let p=1.6+c*3.15;Math.abs(p-e*.6)>3.6&&A(t,c%3===1?w.wood:w.glass,c%3===1?.95:1.25,c%3===1?2.05:1.1,.08,p,c%3===1?0:1,-1.29)}pi(t,le(12,c=>.15+c*(e-.3)/11),0,2.56,.07,-.14,w.deep),A(t,w.white,e,a,.3,e/2,0,-n+.15),Pn(t,e,a,-n+.05),A(t,w.white,.3,a,n-1.6,.15,0,-n/2-.8),A(t,w.white,.3,a-2.5,1.7,.15,2.5,-.9),Pn(t,n-.4,a,0,{x:.04,ry:Math.PI/2}).position.z=-.1;let l=new Gt;l.position.set(e,0,0),l.rotation.y=Math.PI/2,t.add(l),$n(l,n,2.52,a,.3,[Gs(.35,1,3.3,2.9,3,4.75,4.95,5.85)],-.3),Pn(l,n,a,-.26),Jr(l,.35,1,3.3,3,.22,.2,.36,-.31),Vs(l,.35,1,3.3,3.22,.55,-.15),A(l,w.white,n-1.6,2.6,.3,n/2+.8,0,-.35),A(l,w.wood,.9,2.05,.06,3.2,0,-.18);for(let c of[2.1,4.5])A(l,w.glass,.8,1.1,.06,c,1,-.18);Kr(t,w.redRoof,e-.6,n-.8,e/2,7.45,-n/2)}function c3(i,t){let[e,n]=Pe(i,mt(609,776,8.4),mt(617,815,8.4)),s=9.5,r=8.34,o=n/2,a=()=>[rl(o-.08,3.8,2.38,3.62),rl(o-4.18,1.65,2.12,2.93),rl(o+4.06,1.76,2.12,2.93),Gs(o-4.62,4,2.31,2.02,4.74,6.56,6.95,7.52)],l=(m,x)=>{let M=new Gt;return M.position.set(x?n:0,0,m),M.rotation.y=x,e.add(M),$n(M,n,0,r,.36,a(),-.36),Pn(M,n,r,-.24,{horns:!0}),Jr(M,o-4.62,4,2.31,4.74,.42,.3,.42,-.37),Vs(M,o-4.62,4,2.31,5.16,.42,-.18),pi(M,[o-2.31,o,o+2.31],5.46,6.6,.14,-.18),M},c=l(0,0);l(-s,Math.PI);for(let m of[.15,n-.15])A(e,w.white,.3,r,s-.7,m,0,-s/2),Pn(e,s-.3,r,-.15,{x:m<1?.02:n-.24,ry:Math.PI/2});A(e,w.blue,n-.6,.5,s-.7,o,4.1,-s/2),A(e,w.slab,n-.5,.25,s-.5,o,7.95,-s/2),A(e,w.ceiling,n-.6,.1,s-.7,o,7.84,-s/2);for(let[m,x]of[[.3,o-5.02],[o-3.33,o-2],[o+1.84,o+3.16],[o+4.96,n-.3]])A(e,w.blue,x-m,4.1,s-.72,(m+x)/2,0,-s/2);for(let m of[-3.2,-6.4])pi(e,[o-2.31,o,o+2.31],4.6,7.9,.16,m);A(e,w.blue,.1,3.3,s-.8,.36,4.6,-s/2),A(e,w.wood,.06,2.1,.9,.44,4.6,-3);for(let[m,x,M,v]of[[o-.08,3.84,1.45,2],[o-4.18,1.69,.68,1.9],[o+4.06,1.8,.72,1.9]]){let b=new zt;b.moveTo(m-x/2,0),b.lineTo(m+x/2,0),b.lineTo(m+x/2,4.1),b.lineTo(m-x/2,4.1),b.closePath();let S=new De;S.moveTo(m-M,0),S.lineTo(m+M,0),S.lineTo(m+M,v),S.absellipse(m,v,M,M*1.12,0,Math.PI,!1),S.closePath(),b.holes=[S],K(e,he(b,.25),[w.blue,w.green],0,0,-2.6);for(let y of[-1,1])h3(e,m+y*(M-.03),-2.62,M*.98,v+M*.7,y)}re(c,8.46,3,t("gate.webp"),o-.08,3.27,.035),A(c,w.slot,.28,.34,.14,o-.1,4.68,.1),re(c,.56,.16,Je("SUFHI GATE",'700 110px "Instrument Sans",sans-serif',"#6d6455",640),o+2.36,1.88,.02);let p=new Gt;p.position.set(o+.08,0,-1.67-2.46),e.add(p);let d=4.92,f=11.22;A(p,w.white,d-.04,f-8,d-.04,0,8,0),A(p,w.slab,d-.5,.1,d-.5,0,f-.06,0);let h=Je("ILORIN",'700 120px "Instrument Serif","Times New Roman",serif',"#7b5a30",512,128),u=t("medal.webp");for(let m=0;m<4;m++){let x=new Gt;x.rotation.y=-m*Math.PI/2,p.add(x);let M=new zt;M.moveTo(-d/2,-.1),M.lineTo(d/2,-.1),M.lineTo(d/2,.66),M.quadraticCurveTo(d/2-.12,.34,d/2-.55,.3),M.lineTo(-d/2+.55,.3),M.quadraticCurveTo(-d/2+.12,.34,-d/2,.66),M.closePath(),K(x,he(M,.2),w.white,0,f,d/2-.2);for(let b of[-2.15,-1.72,-1.27,1.27,1.72,2.15])A(x,w.slot,.13,2.25,.06,b,8.25,d/2-.02);A(x,w.bronze,2.66,.05,.08,0,10.5,d/2),A(x,w.plainWhite,2.3,2.2,.04,0,8.3,d/2-.01),re(x,2,.5,h,0,10.98,d/2+.03);let v=K(x,new kt(.82,.82,.12,48),w.bronze,0,9.58,d/2+.05);v.rotation.x=Math.PI/2,re(x,1.62,1.62,u,0,9.58,d/2+.12)}mi(p,w.dome,1.91,0,f,0,1.08),K(p,new kt(.03,.04,3.4,8),w.plainWhite,-.12,f+1.93,d/2-.35).rotation.z=.07;let _=K(p,new hi(.82,.5,12,1),new Oe({side:Re,roughness:.9,map:me(96,48,m=>{m.fillStyle="#0b7d4b",m.fillRect(0,0,96,48),m.fillStyle="#fff",m.fillRect(32,0,32,48)})}),-.66,f+3.25,d/2-.35),g=_.geometry.attributes.position;for(let m=0;m<g.count;m++){let x=g.getX(m)-.41;g.setZ(m,Math.sin(x*6)*.07),g.setY(m,g.getY(m)+x*.5)}_.geometry.computeVertexNormals(),A(e,Z("#7d8a3c"),2,.03,3,1.5,8.2,-5.5)}function h3(i,t,e,n,s,r){let o=new Gt,a=(f,h,u,_,g=.022)=>{let m=Math.hypot(u-f,_-h),x=K(o,new kt(g,g,m,6),w.iron,(f+u)/2,(h+_)/2,0);x.rotation.z=Math.atan2(f-u,_-h)},l=(f,h,u,_=1)=>{let g=le(16,m=>{let x=m/15*Math.PI*2.6,M=u*(1-m/19);return new H(f+_*Math.cos(x)*M,h+Math.sin(x)*M,0)});K(o,new Ps(new Dn(g),22,.016,5),w.iron)},c=s-.15;a(0,0,0,c,.035),a(n,0,n,c*.72,.035),a(0,.06,n,.06),a(0,.72,n,.72),a(0,c*.8,n,c*.62),a(0,c*.88,n,c*.7);let p=Math.max(3,Math.round(n/.2));for(let f=1;f<p;f++){let h=f*n/p,u=c*(.62-.1*Math.sin(f/p*Math.PI));a(h,.72,h,u,.014),K(o,new An(.03,.14,6),w.iron,h,u+.06,0)}let d=Math.max(2,Math.round(n/.34));for(let f=0;f<d;f++){let h=(f+.5)*n/d;l(h,.54,n/d*.4,f%2?1:-1),l(h,.24,n/d*.4,f%2?-1:1)}l(n*.3,c*.94,n*.17),l(n*.62,c*.83,n*.15,-1),o.position.set(t,.03,e),o.rotation.y=r<0?Math.PI/2-.16:Math.PI/2+.16,i.add(o)}function u3(i){let t=Z("#ffffff",{map:me(512,512,(h,u,_)=>{h.fillStyle="#0d8463",h.fillRect(0,0,u,_);for(let g=0;g<5200;g++)h.fillStyle=ht()>.5?"rgba(0,50,40,.1)":"rgba(170,240,215,.09)",h.fillRect(ht()*u,ht()*_,1+ht()*5,1+ht()*2);for(let g=0;g<12;g++){h.fillStyle=`rgba(${ht()>.6?"170,100,75":"190,205,195"},.3)`;let m=ht()*u,x=ht()*_;for(let M=0;M<12;M++)h.fillRect(m+ht()*34,x+ht()*16,2+ht()*8,1+ht()*5)}},.5)}),[e,n]=mt(574.6,780.4),s=new Gt;s.position.set(e-.84,0,n-.17),s.scale.set(1.22,1,1.22),i.add(s);let r=(h,u,_,g)=>{let m=new zt,x=h.map(b=>b[0]),M=h.map(b=>b[1]).reverse();[...x,...M].forEach(([b,S],y)=>y?m.lineTo(b,-S):m.moveTo(b,-S)),m.closePath();let v=K(s,he(m,u),_,0,g,0);v.rotation.x=-Math.PI/2},o=new Dn([[582.9,774.8],[579.7,771.4],[576.1,770.5],[573,772.3],[569,776.7],[567.1,781],[567,785],[568.4,788],[573.2,789.2],[579.5,789.9],[581.5,785.9],[581.7,780]].map(h=>{let[u,_]=mt(...h);return new H(u-e,0,_-n)}),!1,"centripetal").getSpacedPoints(110),a=h=>o.map((u,_)=>{let g=o[Math.max(_-1,0)],m=o[Math.min(_+1,o.length-1)],x=Math.hypot(m.x-g.x,m.z-g.z);return[[u.x,u.z],[u.x+(m.z-g.z)/x*h,u.z-(m.x-g.x)/x*h]]});r(a(.24),1.22,t,0),r(a(.28),.05,w.greyRoof,1.22);let l=new Dn([[583.6,773],[592,770.8],[600,769],[610,766.5]].map(h=>{let[u,_]=mt(...h);return new H(u,0,_)})).getSpacedPoints(24),c=(h,u)=>{let _=[],g=[],m=[],x=u[0].length,M=0;u.forEach((b,S)=>{S&&(M+=Math.hypot(b[0][0]-u[S-1][0][0],b[0][2]-u[S-1][0][2])),b.forEach(y=>{_.push(...y),g.push(M/4,y[1]/4)})});for(let b=1;b<u.length;b++)for(let S=1;S<x;S++){let y=(b-1)*x+S-1,T=y+1,P=y+x,C=P+1;m.push(y,T,P,T,C,P)}let v=new Se;v.setAttribute("position",new $t(_,3)),v.setAttribute("uv",new $t(g,2)),v.setIndex(m),v.computeVertexNormals(),h.side=Re,K(i,v,h)},p=l.map((h,u)=>{let _=l[Math.max(u-1,0)],g=l[Math.min(u+1,l.length-1)],m=Math.hypot(g.x-_.x,g.z-_.z)||1;return{x:h.x,z:h.z,u:(g.z-_.z)/m,v:-(g.x-_.x)/m,low:Ni(h.x,h.z)-.2,top:1.22+u/(l.length-1)*(Zc-.1)}});for(let h of[-.12,.12])c(t,p.map(u=>[[u.x+u.u*h,u.low,u.z+u.v*h],[u.x+u.u*h,u.top,u.z+u.v*h]]));let d=Z("#8d969c");c(d,p.map(h=>[[h.x-h.u*.14,h.top,h.z-h.v*.14],[h.x-h.u*.14,h.top+.05,h.z-h.v*.14],[h.x+h.u*.14,h.top+.05,h.z+h.v*.14],[h.x+h.u*.14,h.top,h.z+h.v*.14]])),c(t,[p[0],p[0]].map((h,u)=>[[h.x+h.u*(u?.12:-.12),h.low,h.z+h.v*(u?.12:-.12)],[h.x+h.u*(u?.12:-.12),h.top,h.z+h.v*(u?.12:-.12)]])),ji(s,w.concrete,w.concrete,a(.12).map(h=>h[1]),.3);let f=Z("#c9c5b8");[[.75,1.15,.03,1],[.35,.4,.1,0],[-.05,-.4,0,0],[-.5,-1.05,-.05,0]].forEach(([h,u,_,g])=>{let m=new Gt,x=g?w.green:f;m.position.set(h,.3,u),m.rotation.x=_,m.scale.set(.82,1,.82),s.add(m),K(m,new kt(.085,.095,.74,12),x,0,.37,0);for(let M=0;M<(g?9:2);M++){let v=K(m,new He(.088,.014,5,14),x,0,g?.06+M*.075:.08+M*.56,0);v.rotation.x=Math.PI/2+.2}g||K(m,new kt(.095,.095,.26,12),w.deep,0,.36,0);for(let M of[-1,1])K(m,new Ge(.05,10,8),Z("#55504a"),0,.79,M*.07).scale.set(1,1.7,.8)})}function el(i,t,e){let s="#6f675c",r="#98907f",o="#e9e6da";return new Oe({roughness:.9,map:me(Math.round(t*90),Math.round(e*90),a=>{a.scale(90,90),a.fillStyle="#dec583",a.fillRect(0,0,t,e),a.lineJoin="round";let l=(m,x)=>{a.strokeStyle=m,a.lineWidth=x,a.stroke()},c=(m,x,M,v=.2)=>{a.beginPath();for(let b=0;b<4;b++){let S=b*Math.PI/2-Math.PI/2,y=S+Math.PI/4;a.lineTo(m+Math.cos(S)*M,x+Math.sin(S)*M*1.2),a.quadraticCurveTo(m+Math.cos(y)*M*v,x+Math.sin(y)*M*v,m+Math.cos(S+Math.PI/2)*M,x+Math.sin(S+Math.PI/2)*M*1.2)}a.closePath()},p=(m,x,M)=>{c(m,x,M*1.12),a.fillStyle=s,a.fill(),l("#fff",.03);for(let v of[-1,1]){a.save(),a.translate(m,x),a.rotate(v*.78);for(let[b,S,y]of[[.27,s,0],[.22,o,1],[.17,r,1],[.1,s,1],[.05,o,1]])a.beginPath(),a.roundRect(-M*b,-M*1.22+(.27-b)*M,M*b*2,M*2.44-(.27-b)*2*M,M*b),a.fillStyle=S,a.fill();a.restore()}a.save(),a.translate(m,x),a.rotate(.78),a.strokeStyle=o,a.lineWidth=M*.035;for(let v=-2;v<=2;v++)a.beginPath(),a.moveTo(v*M*.1,-M*.26),a.lineTo(v*M*.1,M*.26),a.stroke(),a.beginPath(),a.moveTo(-M*.26,v*M*.1),a.lineTo(M*.26,v*M*.1),a.stroke();a.restore()},d=(m,x,M)=>{c(m,x,M*.5,.25),a.fillStyle=o,a.fill(),l(s,M*.13),c(m,x,M*.2),a.fillStyle=s,a.fill(),a.beginPath(),a.moveTo(m,x-M*.6),a.lineTo(m,x-M),a.moveTo(m,x+M*.6),a.lineTo(m,x+M*1.05),l(s,M*.09)},f=(m,x,M,v)=>{for(let[b,S]of[[.5,s],[.4,o],[.34,r],[.26,o]])a.beginPath(),a.moveTo(m-v*b,M),a.lineTo(m-v*b,x+v*.4),a.quadraticCurveTo(m-v*b,x+v*(.5-b),m,x+v*(.5-b)-(b>.45?v*.22:0)),a.quadraticCurveTo(m+v*b,x+v*(.5-b),m+v*b,x+v*.4),a.lineTo(m+v*b,M),a.closePath(),a.fillStyle=S,a.fill();for(let b=x+v;b<M-v*.2;b+=v*.62)a.beginPath(),a.moveTo(m,b-v*.3),a.lineTo(m+v*.17,b),a.lineTo(m,b+v*.3),a.lineTo(m-v*.17,b),a.closePath(),l(s,v*.06)},h=(m,x,M,v)=>{for(let b=0;b<v;b++){let S=x+b*M*1.12;for(let y of[-1,1]){a.save(),a.translate(m,S),a.rotate(y*Math.PI/4);for(let[T,P]of[[.27,s],[.22,o],[.18,r],[.12,s],[.07,o]])a.beginPath(),a.roundRect(-M*T,-M*.72+(.27-T)*M,M*2*T,M*1.44-(.27-T)*2*M,M*T),a.fillStyle=P,a.fill();a.restore()}}a.beginPath(),a.moveTo(m,x-M*.62),a.lineTo(m,x-M*.85),a.moveTo(m,x+(v-1)*M*1.12+M*.6),a.lineTo(m,x+(v-1)*M*1.12+M*.9),l(s,.06)},u=(m,x,M,v)=>{a.save(),a.translate(m,x),a.scale(M,v);for(let[b,S]of[[1,s],[.8,r]]){a.beginPath();for(let y=0;y<4;y++){let T=y*Math.PI/2;a.lineTo(Math.cos(T)*b,Math.sin(T)*b),a.quadraticCurveTo(Math.cos(T+Math.PI/4)*.3*b,Math.sin(T+Math.PI/4)*.3*b,Math.cos(T+Math.PI/2)*b,Math.sin(T+Math.PI/2)*b)}a.closePath(),a.fillStyle=S,a.fill()}a.fillStyle=o;for(let[b,S]of[[0,0],[0,.3],[0,-.3],[.26,0],[-.26,0],[.13,.15],[-.13,.15],[.13,-.15],[-.13,-.15]])a.beginPath(),a.moveTo(b,S-.11),a.lineTo(b+.08,S),a.lineTo(b,S+.11),a.lineTo(b-.08,S),a.closePath(),a.fill();a.restore()},_=(m,x,M)=>{a.beginPath(),a.moveTo(m,x),a.lineTo(m+.13,x+.46),a.lineTo(m+.03,x+.43),a.lineTo(m+.03,x+.6),a.lineTo(m-.03,x+.6),a.lineTo(m-.03,x+.43),a.lineTo(m-.13,x+.46),a.closePath(),a.fillStyle=s,a.fill(),a.beginPath(),a.moveTo(m,x+.6),a.lineTo(m,M),l(s,.045);for(let v of[.48,.97])a.beginPath(),a.ellipse(m,x+(M-x)*v,.05,.075,0,0,7),a.fillStyle=o,a.fill(),l(s,.02)},g=(m,x,M)=>h(m,x,M,1);if(i==="stars"){let m=x=>t-x;for(let x=5.49;x<t;x+=1.77)u(m(x),1.24,.87,.75),u(m(x),2.57,.3,.52);f(m(4.46),.72,e,.72),f(m(2),.72,e,.72),p(m(3.05),1.25,.62);{let x=m(3.05);a.beginPath(),a.moveTo(x,2.02),a.lineTo(x,2.35),l(s,.07),c(x,2.75,.24,.3),a.fillStyle=o,a.fill(),l(s,.07);for(let M of[-1,1])a.beginPath(),a.arc(x+M*.27,2.84,.07,0,7),l(s,.05);a.beginPath(),a.moveTo(x,3),a.lineTo(x,3.35),l(s,.06)}h(m(.9),.93,.62,3),_(m(.22),.4,2.85)}else if(i==="side"){_(.2,.4,2.85);for(let m of[.85,1.85,3.3,4.2]){for(let[x,M]of[[.4,s],[.33,o],[.27,s]])a.beginPath(),a.moveTo(m-x,e),a.lineTo(m-x,1.75-x*.2),a.lineTo(m,1.85-x),a.lineTo(m+x,1.75-x*.2),a.lineTo(m+x,e),a.closePath(),a.fillStyle=M,a.fill();for(let[x,M]of[[.21,o],[.17,s],[.14,o]])a.beginPath(),a.moveTo(m-x,e),a.lineTo(m-x,1.95),a.arc(m,1.95,x,Math.PI,0),a.lineTo(m+x,e),a.closePath(),a.fillStyle=M,a.fill();for(let x of[2.06,2.34,2.62])c(m,x,.1,.4),a.fillStyle="#fff",a.fill(),l(s,.035);a.beginPath(),a.moveTo(m,.5),a.lineTo(m,1.48),l(s,.035),u(m,.88,.2,.24),u(m,.52,.08,.14)}for(let m of[1.12,2.2])g(2.58,m,.42)}else if(i==="crosses"){for(let m of[9.4,7.45,5.6])p(t-m,1.5,.66);for(let[m,x,M]of[[t-4.22,t-2.28,t-.56]])f(m,1.05,e,.7),p(x,1.92,1.12),d(x,3.4,.42),f(M,1.05,e,.66)}else{f(.74,1,e,.66),p(2.45,1.92,1.12),d(2.45,3.4,.42),f(4.2,1,e,.7);for(let m=7;m<t-1;m+=1.7)c(m,1.5,.55,.45),a.fillStyle=r,a.fill(),l(s,.06)}})})}function M0(i,t,e,n,s,r,o=.2,a=0){let l=Math.round(t/s),c=t/l,p=new zt;p.moveTo(0,-.1),p.lineTo(t,-.1),p.lineTo(t,0);for(let d=l-1;d>=0;d--){let f=(d+.5)*c;p.quadraticCurveTo(f+c*.42,c*.45,f+c*.08,c*.5),a&&p.lineTo(f,c*.5+a),p.lineTo(f-c*.08,c*.5),p.quadraticCurveTo(f-c*.42,c*.45,d*c,0)}p.closePath(),K(i,he(p,o),r,0,e,n)}function Fc(i,t,e,n,s,r,o=.2){let a=Math.round(t/s),l=t/a,c=l/2,p=[],d=new zt;d.moveTo(0,-.12),d.lineTo(t,-.12),d.lineTo(t,.1);for(let f=a-1;f>=0;f--){let h=(f+.5)*l,u=new De;d.absellipse(h,.1,c,c*.95,0,Math.PI,!1),u.moveTo(h-c*.7,.04),u.lineTo(h+c*.7,.04),u.lineTo(h+c*.7,.1),u.absellipse(h,.1,c*.7,c*.66,0,Math.PI,!1),u.closePath(),p.push(u)}d.closePath(),d.holes=p,K(i,he(d,o),r,0,e,n)}var $i=(i,t,e,n,s,r)=>{A(i,w.plainWhite,s+.2,r+.2,.1,t,e-.1,n),A(i,w.glass,s,r,.06,t,e,n+.05),A(i,w.plainWhite,.07,r,.05,t,e,n+.09),A(i,w.plainWhite,s,.07,.05,t,e+r*.62,n+.09)};function f3(i,t,e,n=0){let r=Math.round(t/1.05),o=t/r,a=new zt;a.moveTo(0,2.7),a.lineTo(t,2.7),a.lineTo(t,2.7-.62);for(let l=r-1;l>=0;l--){let c=(l+.5)*o,p=o/2-.11;a.lineTo(c+p,2.7-.62),a.absarc(c,2.7-.62+.02,p,0,Math.PI,!1),a.lineTo(l*o,2.7-.62)}a.closePath(),K(i,he(a,.22),e,0,0,.5),A(i,e,t+n,.14,.86,t/2,2.7,.4);for(let l=0;l<=r;l++)A(i,e,.2,2.7-.5,.6,Math.min(Math.max(l*o,.1),t-.1),0,.4)}function d3(i,t){let e=Z("#ffffff",{map:me(1024,1024,(d,f,h)=>{d.fillStyle="#d3c3a4",d.fillRect(0,0,f,h);for(let m=0;m<2600;m++)d.fillStyle=`rgba(${["150,105,70","235,222,195","120,100,75","205,170,125"][m%4]},.07)`,d.beginPath(),d.ellipse(ht()*f,ht()*h,6+ht()*60,3+ht()*16,ht()*.6-.3,0,7),d.fill();let u=5,_=le(u+1,m=>le(u+1,x=>[(x+(x%u?(ht()-.5)*.35:0))*f/u,(m+(m%u?(ht()-.5)*.35:0))*h/u]));for(let m=0;m<=u;m++)_[u][m][0]=_[0][m][0],_[m][u][1]=_[m][0][1];let g=(m,x,M)=>{d.beginPath(),d.moveTo(...m);for(let v=1;v<9;v++)d.lineTo(m[0]+(x[0]-m[0])*v/9+(ht()-.5)*7,m[1]+(x[1]-m[1])*v/9+(ht()-.5)*7);d.lineTo(...x),d.strokeStyle="rgba(150,112,78,.35)",d.lineWidth=M*2.6,d.stroke(),d.strokeStyle="rgba(88,66,48,.85)",d.lineWidth=M,d.stroke()};for(let m=0;m<=u;m++)for(let x=0;x<=u;x++)x<u&&g(_[m][x],_[m][x+1],2.4),m<u&&g(_[m][x],_[m+1][x],2.4),x<u&&m<u&&ht()>.72&&g(_[m][x],_[m+1][x+1],1.3)},.06666666666666667)});en(i,e,[[641,773],[645,750],[700,742],[722,775],[726,830],[712,838],[655,845],[645,812]].map(d=>mt(...d)),.05);{let[d]=Pe(i,mt(645,776),mt(654,824)),f=new zt([[0,0],[1.9,.2],[1.6,1.5],[.2,1.75]].map(g=>new pt(...g)));f.holes=[new De([[.2,.2],[1.65,.38],[1.42,1.32],[.36,1.52]].map(g=>new pt(...g)))];let h=K(d,he(f,.3),w.aqua,.9,0,-.6);h.rotation.x=-Math.PI/2;let u=A(d,w.earth,1.35,.16,1.25,1.85,0,-1.45);u.castShadow=!1;let _=[];for(let g=0;g<26;g++){let m=g/25;_.push([1.4-m*.6+Math.sin(g*2.1)*.07,.055,-.4+m*2.2-(m>.2,0),.12+Math.abs(Math.sin(g*1.7))*.14,.03,.3,Math.sin(g*3.3)*.5])}Nt(d,new Jt(1,1,1),w.dark,_).castShadow=!1}let[n,,s,r,o]=(()=>{let d=mt(719,785,5),f=mt(726,836,5),[h,u]=Pe(i,d,f),_=[(f[0]-d[0])/u,(f[1]-d[1])/u];return[h,u,d,_,[-_[1],_[0]]]})(),a=(d,f)=>[s[0]+r[0]*d+o[0]*f,s[1]+r[1]*d+o[1]*f];{let[u,_]=Pe(i,a(-15.3,4.7),a(-2.7,4.7)),g;A(u,w.yellow,_-.04,5.96,11.5,_/2,0,-11.5/2-.02),re(u,_,5.96,el("stars",_,5.96),_/2,5.96/2,.01),Fc(u,_,5.96,-.2,.9,w.yellow),A(u,w.rust,_-.4,.12,11.5-.4,_/2,5.96,-11.5/2-.1);for(let I=5.3;I<_-.5;I+=1.2){let F=new zt;g=_-I,F.moveTo(g-.46,.06),F.lineTo(g+.46,.06),F.lineTo(g+.46,2.62),F.quadraticCurveTo(g+.42,2.8,g+.25,2.8),F.lineTo(g-.25,2.8),F.quadraticCurveTo(g-.42,2.8,g-.46,2.62),F.closePath(),K(u,new Fe(F),w.dark,0,0,.02).castShadow=!1,A(u,w.beigeRoof,.9,.34,.04,g,.06,.02)}g=_-3.05,$i(u,g,1,.03,.95,1.3),A(u,w.yellow,1.5,.08,.3,g,2.44,.14),g=_-.9;let m=(I,F,k,E,N=0)=>{let z=new zt;z.moveTo(g-I,N),z.lineTo(g+I,N),z.lineTo(g+I,F-I),z.absarc(g,F-I,I,0,Math.PI,!1),z.closePath(),K(u,new Fe(z),k,0,0,E).castShadow=!1},x=Z("#a3bb42");m(.62,2.82,w.deep,.02),m(.57,2.77,x,.03),A(u,w.slot,1.1,2.18,.03,g,.02,.03),m(.37,1.88,x,.07,.22),m(.25,1.72,w.slot,.08,.35);for(let I=0;I<4;I++){let F=K(u,new kt(.1,.1,.03,12),w.slot,g,2.46,.05);F.scale.set(.45,1,2.1),F.rotation.set(Math.PI/2,I*Math.PI/4,0)}let[M,v]=Pe(i,a(-2.7,4.7),a(-2.7,0)),b=5.96;re(M,v,b,el("side",v,b),v/2,b/2,.01),Fc(M,v,5.96,-.2,.9,w.yellow);let S=6,y=v/S,T=3.06,P=new zt;P.moveTo(0,T),P.lineTo(v,T),P.lineTo(v,2.5);for(let I=S-1;I>=0;I--){let F=(I+.5)*y,k=y/2-.08;P.lineTo(F+k,2.5),P.absarc(F,2.56,k,0,Math.PI,!1),P.lineTo(I*y,2.5)}P.closePath(),K(M,he(P,.4),w.yellow,0,0,0);for(let I=0;I<=S;I++)A(M,w.yellow,.16,2.5,.34,Math.min(Math.max(I*y,.08),v-.08),0,.17);A(M,w.olive,v,2.5,.03,v/2,.02,.02),A(M,w.plainWhite,.85,.6,.35,v-.6,.12,.8);let C=K(M,new kt(.22,.22,.02,20),w.slot,v-.75,.42,.985);C.rotation.x=Math.PI/2}{let _=[-2.5,-1.62,-.7,.24,8.17,9.09,10.02,10.9];{let I=new Gt;I.position.x=-2.7,n.add(I);let F=new De;F.moveTo(11.5- -2.7,-.2),F.lineTo(13- -2.7-.1,-.2),F.lineTo(13- -2.7-.1,2.1),F.lineTo(11.5- -2.7,2.1),F.closePath();let k=_.map(E=>{let N=Math.max(E- -2.7,.4)-(E<-2?.17:0),z=new De,D=E<-2?.2:.35;return z.moveTo(N-D,.02),z.lineTo(N+D,.02),z.lineTo(N+D,3.42),z.quadraticCurveTo(N+D-.02,3.77,N,3.77),z.quadraticCurveTo(N-D+.02,3.77,N-D,3.42),z.closePath(),z});$n(I,13- -2.7,0,4.52,.34,[...k,F],-.34,w.white,w.white),A(I,w.white,11.4- -2.7,4.52-.1,.1,(11.4- -2.7)/2,0,-.34-.05),A(I,w.slot,1.5,2.2,.1,12.3- -2.7,0,-1.6),M0(I,13- -2.7,4.52,-.3,.66,w.white,.3,.07)}for(let I of _){let F=Math.max(I,-2.3000000000000003),k=.02-.34;A(n,w.beigeRoof,.66,1.26,.03,F,1.12,k),A(n,w.glass,.58,1.18,.04,F,1.16,k+.01);for(let E of[1.5,1.9]){let N=A(n,w.slot,.58,.03,.2,F,E,k+.1);N.rotation.x=.5}}for(let[I,F]of[[.085,8219208],[.105,8219208],[.125,8219208],[.145,16777215]]){let k=t("verse.webp").clone();k.color.setHex(F),re(n,9.65,1.537,k,4.17,4.19,I)}for(let I of[12,12.9]){A(n,w.greyRoof,.8,1.15,.45,I,.08,.75);for(let F of[.4,.9]){let k=K(n,new kt(.24,.24,.02,18),w.slot,I,F,.98);k.rotation.x=Math.PI/2}}A(n,w.concrete,.6,.22,.6,-1.25,0,2.4),K(n,new kt(.05,.07,6,10),w.greyRoof,-1.25,3,2.4),A(n,w.slot,1.5,.06,.06,-1.25,5.94,2.4),K(n,new Ge(.2,14,10),w.plainWhite,-1.25-.05,6.2,2.4+.12),A(n,w.plainWhite,.18,.34,.1,-1.25,1.9,2.4+.08);{A(n,w.greyRoof,.1,5.6,.1,8.75,0,2.2),A(n,w.concrete,.5,.12,.5,8.75,0,2.2);let k=A(n,w.beigeRoof,.55,.06,.8,8.75,5.55,2.2+.25);k.rotation.x=.45}let g=new Gt;g.position.x=.7,n.add(g);let m=6.89,x=2.11,M=3.1,v=4;A(g,w.white,m,M,x,m/2,0,x/2);let b=[[.26,1.78],[1.9,3.3],[3.5,4.9],[5.14,6.6]],S=new zt,y=2.64;S.moveTo(-.02,y);for(let[I,F]of b){let k=(I+F)/2;S.lineTo(I,y),S.bezierCurveTo(I+.04,3.08,I+.3,3.26,k,3.26),S.bezierCurveTo(F-.3,3.26,F-.04,3.08,F,y)}S.lineTo(m-.1,y),S.lineTo(m-.1,3.22);for(let[I,F]of[...b].reverse()){let k=(I+F)/2;S.bezierCurveTo(k+.62,3.2,k+.5,3.45,k,3.45),S.bezierCurveTo(k-.5,3.45,k-.62,3.2,I-.06,3.2)}S.lineTo(-.02,3.2),S.closePath(),K(g,he(S,v-x),w.white,0,0,x),A(g,w.slot,m-.3,.04,v-.5,m/2,3.2,v/2-.2),A(g,w.white,.14,.95,v,m-.17,y-.02,v/2);let T=3.27,P=Z("#33508e",{roughness:.15}),C=1.08;re(g,2.6,.39,t("hall.webp"),T,2.555,x+.02),A(g,w.plainWhite,1.23,2.27,.08,T,0,x),A(g,w.slot,.015,2.16,.02,T,.04,x+.045),A(g,w.bronze,.04,.2,.06,T+.04,1.06,x+.05);for(let I of[-.28,.28]){let F=(k,E,N,z,D)=>{let U=new zt;U.moveTo(-.14-N,k*C-N),U.lineTo(.14+N,k*C-N),U.lineTo(.14+N,E*C),E>1.6&&U.absarc(0,E*C,.14+N,0,Math.PI,!1),U.lineTo(-.14-N,E*C),U.closePath(),K(g,new Fe(U),D,T+I,0,x+z).castShadow=!1};for(let[k,E,N]of[[.012,.045,w.bronze],[0,.05,P]])F(1.5,1.8,k,E,N),F(.58,1.36+k,k,E,N);F(.15,.45,0,.05,w.bronze)}for(let I of[1.15,5.7]){A(g,w.plainWhite,1.82,1.54,.06,I,.76,x),A(g,w.glass,1.7,1.42,.05,I,.82,x+.02),A(g,Z(I<3?"#1c2a52":"#2a211f",{roughness:.2}),.66,1.36,.03,I-.05,.85,x+.035),I<3&&A(g,Z("#cbbfa8"),.5,1.36,.03,I+.6,.85,x+.036);for(let F of[-.76,-.6,-.4,-.1,.32,.52,.71])A(g,w.plainWhite,Math.abs(F+.1)<.4||F===.32?.05:.022,1.42,.03,I+F,.82,x+.05)}A(g,w.plainWhite,.04,1.5,1.4,m,.78,x/2+.2),A(g,w.glass,.05,1.4,1.28,m+.01,.83,x/2+.2),A(g,w.plainWhite,.03,1.4,.05,m+.04,.83,x/2+.2);for(let I of[2.3,4.34])A(g,w.slot,.2,.26,.1,I,1.5,x+.05),A(g,w.ceiling,.12,.18,.04,I,1.54,x+.11);A(g,w.trunk,1.9,.07,.35,1.5,.45,x+.9);for(let I of[.65,1.5,2.35])A(g,w.trunk,.07,.45,.3,I,0,x+.9);for(let I of[-2.7+.15,13-.1])A(n,w.white,.25,4.52,7,I,0,-3.9);A(n,w.rust,13- -2.7,.1,4,(13+-2.7)/2,4.3,-2.4)}{let d=mt(748,801,10),f=new Gt;f.position.set(d[0]+.4,0,d[1]),f.rotation.y=-1.43+Math.PI/2,i.add(f);let h=-2.75,u=5.6,_=u-h,g=(h+u)/2,m=15,x=6.9,M=2.93;A(f,w.white,_,x,m,g,0,0),A(f,w.slab,_-.5,.06,m-.5,g,x,0),A(f,w.white,_+.4,.14,m+.4,g,x-.2,0),Nt(f,new Jt(.22,.2,.3),w.white,le(16,b=>[h-.12,x-.3,-7+b*.93]));for(let[b,S,y,T]of[[h,m/2-.2,_,0],[h,-m/2,_,0],[h,m/2,m,Math.PI/2],[u-.2,m/2,m,Math.PI/2]])Pn(f,y,x+.1,S,{x:b,ry:T,pitch:1.5,horns:!0});A(f,w.white,M*2+.3,x+1.45,M*2+.3,0,0,0),A(f,w.white,M*2+.6,.16,M*2+.6,0,x+1.4,0);for(let b of[-1,1])for(let S of[-1,1])A(f,w.white,1.1,b<0?x+2.35:2.35,1.1,b*M,b<0?0:x,S*M),K(f,new kt(.42,.72,.22,8),w.white,b*M,x+2.46,S*M),K(f,new Ge(.36,18,12),w.dome,b*M,x+2.62,S*M);mi(f,w.dome,2.5,0,x+1.6,0,1),K(f,new kt(.02,.03,1,6),w.greyRoof,0,x+4.5,0),K(f,new kt(.03,.05,6,6),w.greyRoof,1.6,x+4,3.4);let v=new Oe({roughness:.9,map:me(64,128,b=>{b.fillStyle="#6f6a60",b.fillRect(0,0,64,128),b.strokeStyle="#e9e5da",b.lineWidth=5;for(let S=0;S<4;S++)for(let y=0;y<8;y++)b.beginPath(),b.arc(8+S*16,8+y*16,7,0,7),b.stroke()})});for(let b=0;b<4;b++){let S=new Gt;S.rotation.y=b*Math.PI/2,f.add(S);for(let y of[-1.42,0,1.42])A(S,w.ceiling,.7,1.12,.03,y,b===3?6.35:x+.2,M+.14),re(S,.58,1,v,y,b===3?6.91:x+.76,M+.17)}for(let b of[-5.3,5.3])A(f,w.beigeRoof,.06,1.3,1.5,h,5,b),A(f,w.glass,.07,1.1,1.3,h-.01,5.1,b)}{let d=mt(752,828,6.6),f=mt(710.4,833,6.6),h=mt(719,898,6.6),u=6.95,[_,g]=Pe(i,d,f),[m,x]=Pe(i,f,h);A(m,w.yellow,x,u,g-.1,x/2,0,-g/2),A(m,w.beigeRoof,x-.5,.2,g-.5,x/2,u,-g/2);let M=4.1;re(_,g,M,el("crosses",g,M),g/2,u-M/2,.08),re(m,x,M,el("long",x,M),x/2,u-M/2,.03);for(let[v,b]of[[_,g],[m,x]]){Fc(v,b,u,-.14,.9,w.yellow,.24),f3(v,b,w.yellow,v===_?.9:.3),A(v,w.olive,b-.1,2.62,.04,b/2,.16,v===_?.08:.04),A(v,Z("#b9c79b"),b+.1,.16,1.15,b/2,0,.45),v===_&&$i(v,b-1.02,.35,.1,.72,1.62);for(let S of v===_?[2.4,5.4]:[2.44,5.9,9.4,12.9,16.4])$i(v,S,.85,.06,v===_?.75:1.2,1.2)}}{let d=mt(752,828,6.6),f=mt(710.4,833,6.6),h=mt(719,898,6.6),[u,_]=Pe(i,d,f),[g]=Pe(i,f,h),m=(M,v)=>Z("#ffffff",{map:me(M*256,80,(b,S,y)=>{b.fillStyle="#e4e2da",b.fillRect(0,0,S,y),b.fillStyle="#c08363",v(b,S,y)})}),x=(M,v,b,S)=>{A(M,w.plainWhite,b,.32,.05,v,2.6,.86),re(M,b,.32,S,v,2.76,.89)};x(g,1.6,2.5,m(2.5,(M,v,b)=>{M.font='800 50px "Instrument Sans",sans-serif',M.textAlign="center",M.textBaseline="middle",M.fillText("SHEHU ZULKARNAINI HALL",v/2,b/2+3,v*.8)})),x(u,_-1.55,1.9,m(1.9,(M,v,b)=>{M.font='800 50px "Instrument Sans",sans-serif',M.textAlign="center",M.textBaseline="middle",M.fillText("SHEHU ZULKARNAINI HALL",v/2,b/2+3,v*.88)}))}{let d=mt(707.2,844.7,6.4),f=mt(653,850,6.4),[h,u]=Pe(i,d,f),_=6.4,g=11.5,m=9.2,x=.86,M=1.88,v=2.5,b=new De;b.moveTo(x+.1,3.3),b.lineTo(x+4*M-.1,3.3);for(let S=3;S>=0;S--){let y=x+S*M;b.lineTo(y+M-.1,4.64),b.absarc(y+M/2,4.64,M/2-.1,0,Math.PI,!1),b.lineTo(y+.1,4.64)}b.closePath(),$n(h,m,v,_,.3,[b],-.3,w.white,w.aqua),Pn(h,m,_,-.26),re(h,2.75,.34,Je("SHEHU SHITTA CHAMBERS",'800 96px "Instrument Sans",sans-serif',"#a98442"),3.75,2.7,.02),A(h,w.white,m,.2,2,m/2,v,-1.1);for(let S of[.12,m-.12])A(h,w.white,.24,_-v,2,S,v,-1.1),A(h,Z("#6f9da0"),.2,_-v-.5,1.6,S+(S<1?.08:-.08),v+.25,-1.15);Jr(h,x,4,M,3.1,.2,.15,.36,-.31,w.aqua),A(h,w.aqua,4*M+.1,.24,.06,x+2*M,2.88,0),Vs(h,x,4,M,3.3,.45,-.15),pi(h,le(3,S=>x+(S+1)*M),3.5,4.74,.11,-.15,w.aqua);for(let S of[2.6,4.5,6.4])$i(h,S,3.55,-1.9,1,1.2);A(h,Z("#2c8f7c"),m-.3,3.2,.1,m/2,2.7,-1.95),A(h,w.ceiling,m,.2,2,m/2,5.95,-1.1),A(h,w.white,m-1.55,v,1.4,(m+1.55)/2,0,-1.4);for(let S of[3.14,5.79])$i(h,S,1.15,-.7,1,1.04);A(h,w.slot,1.25,2.01,.06,8.27,.1,-.69);{let S=A(h,w.plainWhite,.66,2,.05,8.58,.1,-.64);S.castShadow=!1}A(h,w.aqua,1.6,.12,.5,8.27,0,-.5);for(let S of[1.68,4.5,7.2,m-.15])A(h,w.white,.28,v,.75,S,0,-.42);{let S=new zt;S.moveTo(.2,0),S.lineTo(1.5,0),S.lineTo(1.5,1.6),S.absarc(.85,1.6,.65,0,Math.PI,!1),S.closePath(),K(h,new Fe(S),w.slot,0,0,-.9).castShadow=!1;let y=Z("#27406f"),T=[];for(let P=0;P<7;P++)T.push([.28+P*.19,1,-.86,.05,2,.04]);for(let P of[.1,.95,1.6])T.push([.85,P,-.86,1.3,.07,.04]);Nt(h,new Jt(1,1,1),y,T),A(h,y,1.25,.85,.03,.85,.1,-.87)}A(h,w.white,u,_-.2,g-2,u/2,0,-g/2-1),A(h,w.white,u-m,_,.9,(u+m)/2,0,-1.65),Pn(h,u-m,_,-1.4,{x:m}),Nt(h,new Jt(1,1,1),w.slot,le(98,S=>[9.27+S%7*.22,1.76+Math.floor(S/7)*.237,-1.19,.14,.14,.04]));{let y=u-10.95,T=10.95+y/2;A(h,w.white,y,_-v,1.5,T,v,-.75),Pn(h,y,_,-.26,{x:10.95});for(let C of[10.95+.15,14,u-.15])A(h,w.white,.28,v,.5,C,0,-1);for(let C of[12.54,14.85])$i(h,C,3.75,0,.98,1.22);for(let C of[13,14.95])$i(h,C,1.1,-1.18,1,1.13);K(h,new kt(.06,.08,6,10),w.greyRoof,13.45,3,1.5);let P=A(h,w.slot,.7,.05,.34,13.45,6,1.6);P.rotation.x=.3,A(h,w.concrete,.55,.14,.55,13.45,0,1.5)}Kr(h,w.rust,u-.6,g-2.4,u/2,_-.25,-g/2-.8)}let l=[[[645,712],[661,712],[684,716],[676,764],[645,756],4.6,"white","greyRoof"],[[686,701],[842,703],[842,732],[686,734],4,"yellow","rust"],[[756,860],[790,860],[788,905],[754,905],5.5,"yellow","tealRoof"],[[792,803],[822,803],[842,838],[836,888],[790,886],4.2,"yellow","blueRoof"],[[792,890],[824,892],[822,935],[786,930],4,"yellow","redRoof"],[[765,800],[790,803],[788,850],[772,848],3.6,"white","slab"],[[720,905],[752,900],[755,862],[722,862],8,"yellow","slab"]];for(let d of l){let f=d.pop(),h=d.pop(),u=d.pop();ji(i,w[h],w[f],d.map(_=>mt(..._,u)),u)}en(i,w.sand,[[766,740],[819,740],[819,795],[766,795]].map(d=>mt(...d)),.06);let[c,p]=mt(794,774,3);K(i,new kt(2.6,2.6,2.3,28),w.yellow,c,1.15,p),K(i,new An(3.5,1.9,28),w.rust,c,3.2,p)}var nl=()=>jn.render??=new Oe({roughness:.95,map:me(512,256,(i,t,e)=>{i.fillStyle="#cdb88f",i.fillRect(0,0,t,e);let n=i.createLinearGradient(0,e*.35,0,e);n.addColorStop(0,"rgba(150,112,70,0)"),n.addColorStop(.35,"rgba(150,112,70,.55)"),n.addColorStop(1,"rgba(118,86,56,.8)"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<2600;s++)i.fillStyle=ht()>.5?"rgba(255,240,205,.1)":"rgba(70,50,30,.1)",i.fillRect(ht()*t,ht()*e,1+ht()*6,1+ht()*5);for(let s=0;s<9;s++){i.fillStyle=`rgba(${ht()>.5?"120,98,76":"226,208,170"},.5)`;let r=ht()*t,o=e*(.55+ht()*.4);i.beginPath();for(let a=0;a<9;a++)i.lineTo(r+Math.cos(a*.7)*(8+ht()*20),o+Math.sin(a*.7)*(5+ht()*12));i.fill()}})});function p3(i){let t=d=>d.map(f=>mt(...f));en(i,w.earth2,t([[1226,905],[1318,915],[1258,1112],[1196,1112],[1204,1040],[1222,990]]),.05);let n=(d,f,h)=>{let[u,_]=Pe(i,mt(...d),mt(...f)),g=Math.round(_/3.9),m=_/g,x=[],M=[],v=[];for(let C=0;C<g;C++){let I=(C+.5)*m,F=new De;if(F.moveTo(I-.53,0),F.lineTo(I+.53,0),F.lineTo(I+.53,2.1),F.lineTo(I-.53,2.1),F.closePath(),x.push(F),C<g-1)for(let E=0;E<4;E++)M.push([I+m/2-.42+E*.28,1.72,.01,.17,.17,.05]);let k=C%4;if(k===0){for(let E=0;E<8;E++)v.push([I-.46+E*.13,1.05,.02,.028,2.1,.028]);for(let E of[.12,.75,1.4,2.04])v.push([I,E,.02,1.04,.045,.035])}if(k===2){let E=new Gt;E.position.set(I-.5,0,.1),E.rotation.y=-1.1,u.add(E);for(let N of[.15,.5,.85,1.2])A(E,w.iron,1,.05,.04,.5,N,0);for(let N of[0,1])A(E,w.iron,.05,1.3,.04,N,0,0)}k===3&&[0,.28,.56].forEach((E,N)=>{let z=A(u,w.beigeRoof,.2,1.5-N*.12,.05,I-.36+E,0,.06);z.rotation.z=(N-1)*.03});for(let E of[-.56,.56])A(u,w.trunk,.07,2.16,.1,I+E,0,.02);A(u,w.trunk,1.2,.08,.1,I,2.1,.02)}let b=new zt;b.moveTo(0,0),b.lineTo(_,0),b.lineTo(_,2.75),b.lineTo(0,2.75),b.closePath(),b.holes=x;let S=K(u,he(b,.22),nl(),0,0,-.22),y=S.geometry.attributes.uv,T=S.geometry.attributes.position;for(let C=0;C<y.count;C++)y.setXY(C,T.getX(C)/5.5,T.getY(C)/2.75);nl().map.wrapS=Vi,Nt(u,new Jt(1,1,1),w.dark,M),Nt(u,new Jt(1,1,1),w.iron,v),A(u,w.dark,_-.3,2.75-.1,.1,_/2,0,-1.6),A(u,nl(),_,2.75-.35,.2,_/2,0,-h);for(let C of[.1,_-.1])A(u,nl(),.2,2.75-.15,h,C,0,-h/2);let P=A(u,w.rust,_+.6,.06,h+.9,_/2,2.75+.02,-h/2+.2);return P.rotation.x=.07,A(u,w.trunk,_+.6,.16,.06,_/2,2.75+.05,.64),A(u,w.concrete,_,.14,1.1,_/2,0,.55),A(u,w.slab,_,.2,.18,_/2,0,1.35),u};n([1235,908],[1304,922],4.4),n([1317,908],[1257,1108],4.8);let s=new Oe({roughness:.95,map:me(512,512,(d,f,h)=>{d.fillStyle="#cdb496",d.fillRect(0,0,f,h);for(let u=0;u<8;u++)for(let _=-1;_<5;_++)d.fillStyle=["#b39a80","#a98f76","#bda387","#b09478"][Math.floor(ht()*4)],d.fillRect(_*128+u%2*64+4,u*64+4,120,56);for(let u=0;u<1800;u++)d.fillStyle=ht()>.5?"rgba(255,240,220,.1)":"rgba(80,55,35,.1)",d.fillRect(ht()*f,ht()*h,1+ht()*5,1+ht()*4)},.55)}),[r]=Pe(i,mt(1207,1050),mt(1224,985)),o=(d,f,h,u,_,g)=>{let m=new zt;return m.moveTo(0,0),m.lineTo(d,0),m.lineTo(d,f),m.lineTo(0,f),m.closePath(),K(r,he(m,h),s,u,_,g)};o(19,1.1,.22,0,0,0),o(8,.5,.22,0,1.1,0),o(1,.9,.22,11,1.1,0);for(let[d,f,h,u]of[[8.5,.35,5.2,.2],[8.5,1.75,5.2,.2],[8.5,.35,.2,1.6],[13.5,.35,.2,1.6]])A(r,w.slab,h,.72,u,d+h/2,0,f+u/2);A(r,w.trunk,4.8,.3,1.2,11.1,0,1.05);let a=Oc(r,10.1,3.35,"black"),l=Oc(r,11.3,3.5,"grey");a.rotation.y=Math.PI-.1,l.rotation.y=Math.PI+.2;let c=Oc(i,...mt(1268,950),"bay");c.rotation.y=2.2;let p=A(i,w.trunk,.5,.3,.35,...(([d,f])=>[d,0,f])(mt(1273,968)));p.rotation.y=.4}function m3(i){en(i,w.pavers,[[728,893],[760,897],[840,940],[905,955],[1030,992],[1092,1005],[1140,1018],[1160,1080],[1140,1150],[1075,1180],[1035,1130],[960,1085],[880,1020],[800,985],[738,932]].map(y=>mt(...y)),.045);let t=5.91,e=[[1066,1066],[1081,1069],[1090,1034],[1111,1040],[1115,1026],[1138,1030],[1127,1076],[1158,1088],[1145,1142],[1122,1136],[1111,1136],[1100,1180],[1079,1176],[1083,1160],[1060,1153],[1068,1121],[1053,1116]].map(y=>mt(...y,t)),n=Z("#ffffff",{roughness:.6,map:me(512,512,(y,T,P)=>{y.fillStyle="#cfa894",y.fillRect(0,0,T,P);for(let C=0;C<900;C++){y.strokeStyle=ht()>.5?"rgba(170,110,90,.14)":"rgba(245,220,205,.2)",y.lineWidth=1+ht()*4;let I=ht()*T,F=ht()*P;y.beginPath(),y.moveTo(I,F),y.lineTo(I+ht()*40-20,F+ht()*50),y.stroke()}y.strokeStyle="rgba(120,80,66,.45)",y.lineWidth=2;for(let C=0;C<8;C++){y.beginPath(),y.moveTo(0,C*64),y.lineTo(T,C*64);for(let I=0;I<5;I++)y.moveTo(I*128+C%2*64,C*64),y.lineTo(I*128+C%2*64,C*64+64);y.stroke()}},.24)}),s=Z("#27375c",{roughness:.15}),r=Z("#ffffff",{map:Ve("#8f7350","50,35,20",30,.5)}),o=Z("#8a5f58"),a=[],l=ji(i,n,w.slab,e,t);l.castShadow=!0;let c=new Cs([[.085,0],[.085,.07],[.06,.1],[.085,.15],[.08,.22],[.045,.36],[.042,.46],[.065,.5],[.065,.54],[.05,.57],[.075,.62],[.075,.67]].map(([y,T])=>new pt(y,T*.89)),10),p=(y,T,P,C)=>{A(y,r,T,.05,.3,T/2,P,C),A(y,r,T,.18,.3,T/2,P+.64,C),A(y,w.slab,T,.04,.36,T/2,P+.82,C);let I=Math.round(T/.31);Nt(y,c,r,le(I,F=>[(F+.5)*T/I,P+.05,C]));for(let F of[.14,T-.14])A(y,r,.28,.82,.32,F,P,C)},d=(y,T,P,C)=>{let I=(F,k,E,N)=>{let z=new zt;z.moveTo(-F,-k),z.lineTo(F,-k),z.lineTo(F,1.15),C?z.absarc(0,1.15,F,0,Math.PI,!1):(z.lineTo(F,1.35+k),z.lineTo(-F,1.35+k)),z.lineTo(-F,-k),z.closePath(),K(y,new Fe(z),N,T,P,E).castShadow=!1};I(.78,.16,.02,o),I(.6,0,.04,s),A(y,w.plainWhite,.06,C?1.7:1.35,.04,T,P,.05),A(y,w.plainWhite,1.2,.06,.04,T,P+.85,.05)};e.forEach((y,T)=>{let P=e[(T+1)%e.length],[C,I]=Pe(i,P,y);if(p(C,I,t,-.2),I<5||T===e.length-1)return;let F=Math.round(I/4.3);for(let k=0;k<F;k++){let E=(k+.5)*I/F;d(C,E,1.2,!1),d(C,E,3.75,!0)}});{let[y,T]=mt(1081,1098,t+1),P=4.35,C=new Gt,I=Z("#6f6050");C.position.set(y-.09,t,T+.34),i.add(C);let F=Z("#ffffff",{roughness:.75,map:Ve("#94836f","70,55,40",90,.07)});K(C,new kt(P-.12,P-.12,.95,40),w.cream,0,.47,0),K(C,new He(P,.17,10,48).rotateX(Math.PI/2),F,0,.98,0);for(let E=0;E<18;E++){let N=E*Math.PI/9,z=A(C,s,.46,.55,.05,Math.sin(N)*(P-.12),.2,Math.cos(N)*(P-.12),N);z.castShadow=!1}let k=le(21,E=>{let N=E/20,z=N*Math.PI/2;return new pt(Math.max(P*Math.cos(z)**.82*(1-.16*N*N),.66),1+4.3*Math.sin(z)**1.08)});K(C,new Cs([...k,new pt(.42,5.5),new pt(.27,5.8),new pt(.2,6.2),new pt(0,6.25)],48),F);for(let E=0;E<9;E++){let N=E*Math.PI*2/9,z=k.map(D=>new H(Math.sin(N)*(D.x+.015),D.y+.01,Math.cos(N)*(D.x+.015)));K(C,new Ps(new Dn(z),20,.022,5),I)}}let[f]=Pe(i,mt(1066,1066,t),mt(1053,1116,t)),h=new Gt,u=11.2,_=4.2;h.position.x=2.25,f.add(h),A(h,n,u,.8,_,u/2,2.75,_/2),A(h,o,u+.06,.04,_+.03,u/2,3.07,_/2),A(h,w.slab,u+1,.16,_+.8,u/2,0,_/2),Nt(h,new Jt(.5,2.7,.5),n,[.25,1.6,2.82,4.04,5.14,6.24,7.36,8.54,9.69,u-.25].map(y=>[y,1.4,_-.3]));for(let y of[.25,u-.25])A(h,n,.5,2.7,.5,y,.05,.3);let g=new Gt;g.position.z=_,h.add(g),p(g,u,3.55,-.18);for(let y of[.15,u-.15]){let T=new Gt;T.position.x=y,T.rotation.y=Math.PI/2,h.add(T),T.position.z=_,p(T,_,3.55,0)}A(h,Z("#8f6f64"),u-.6,2.6,.03,u/2,.16,0),A(h,Z("#5d4a43"),u-.6,.03,_-.7,u/2,2.72,_/2);{let y=new zt;y.moveTo(-1,0),y.lineTo(1,0),y.lineTo(1,1.65),y.absellipse(0,1.65,1,.75,0,Math.PI,!1),y.closePath(),K(h,new Fe(y),w.dark,u/2,.16,.03);for(let T of[-.47,.47])A(h,w.wood,.86,1.75,.06,u/2+T,.16,.03),A(h,w.bronze,.5,1.2,.03,u/2+T,.45,.07);for(let T of[1.9,u-1.9]){A(h,o,1.75,1.85,.06,T,.7,.02),A(h,w.beigeRoof,1.45,1.55,.05,T,.85,.05);for(let P of[-.35,.35])for(let[C,I]of[[.92,.85],[1.85,.45]])A(h,s,.6,I,.04,T+P,C,.07)}}{let y=new zt,T=Z("#ffffff",{roughness:.6,map:Ve("#cf9a2c","120,75,20",30,.2)});y.moveTo(-1.42,0),y.lineTo(1.42,0),y.absellipse(0,0,1.42,1.59,0,Math.PI,!1),y.closePath(),K(h,new Fe(y),T,u/2,3.56,.05);for(let[P,C]of[[-.95,"#4f7fb5"],[-.33,"#2b1d24"],[.33,"#2b1d24"],[.95,"#4f7fb5"]])A(h,Z(C),.36,.75,.03,u/2+P,4.05,.07);for(let P of[[.012,1.5,0,3.6],[.012,1.5,-.66,3.6],[.012,1.5,.66,3.6],[1.5,.014,0,4.85]])A(h,o,P[0],P[1],.02,u/2+P[2],P[3],.065)}re(h,2.42,.25,new Oe({roughness:.7,map:me(1024,106,(y,T,P)=>{y.fillStyle="#d3dae2",y.fillRect(0,0,T,P),y.fillStyle="#24312f",y.font='800 66px "Instrument Sans",sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText("SULTAN SAAD ABUBAKAR III VILLA",T/2,P/2+4,T*.92)})}),5.65,3.38,_+.03);{let y=K(f,new kt(.065,.065,1.6,10),w.aqua,6.7,t-.1,.5);y.rotation.z=Math.PI/2+.13,y.rotation.y=.5}{let y=Z("#ffffff",{roughness:.45,map:me(64,512,(k,E,N)=>{k.fillStyle="#8f6c35",k.fillRect(0,0,E,N);for(let z=0;z<900;z++)k.fillStyle=`rgba(${ht()>.6?"225,200,150":"70,45,15"},.16)`,k.fillRect(ht()*E,ht()*N,3+ht()*9,2+ht()*3);k.strokeStyle="#3c2c14",k.lineWidth=3;for(let z=0;z<=N;z+=64)k.beginPath(),k.moveTo(0,z),k.lineTo(E,z),k.stroke()},.15)}),T=_+1.7,P=10.2,C=new Gt;C.position.x=.33,h.add(C);let I=new zt;I.moveTo(0,.2),I.quadraticCurveTo(.4,.42,0,.64),I.lineTo(-.2,.64),I.lineTo(-.2,.2),I.closePath();let F=K(C,new ci(I,{depth:P+.2,bevelEnabled:!1,curveSegments:10}),y,P+.1,0,T);F.rotation.y=-Math.PI/2,A(C,w.plainWhite,P+.3,.2,.34,P/2,0,T-.05),A(C,w.plainWhite,P+.4,.12,.34,P/2,.64,T-.02),A(C,w.earth2,P,.66,1.1,P/2,0,T-.7);for(let k of[0,P])A(C,y,.3,.7,1.4,k,0,T-.7);Qi(C,le(60,k=>[[3,3.3,5.4,5.9,6.5,7,7.5,8,8.6,9.2,9.7][k%11]+ht()*.5-.25,.85+ht()*.55,T-.75+ht()*.4,.2+ht()*.16,.18+ht()*.16,.22,k]),"#5a6a3c")}let[m,x]=mt(996,1043);K(i,new kt(4.3,4.3,.28,36),w.concrete,m,.14,x),K(i,new kt(3.9,3.9,.34,36),w.earth2,m,.17,x),Qi(i,le(70,y=>{let T=y*2.4,P=3.5*Math.sqrt(y/70);return[m+Math.cos(T)*P,.62,x+Math.sin(T)*P,.62+ht()*.12,.5+ht()*.12,.62,T]})),S0(i,[[1036,990,4.5],[1060,998,4.5]].map(([y,T,P])=>[...mt(y,T),P])),E3(i,[[...mt(1045,1066,2),4.9,0],[...mt(1036.5,1097,2),6.1,.07]]);let[M,v]=mt(1160,1036),b=new Gt;b.position.set(M,0,v),b.rotation.y=-.2,i.add(b);let S=Z("#777a7c");for(let y of[-1.5,1.5])for(let T of[-1.5,1.5])A(b,S,.14,9,.14,y,0,T);for(let y of[2.8,5.8,8.8])for(let T of[-1.5,1.5])A(b,S,3,.1,.08,0,y,T),A(b,S,.08,.1,3,T,y,0);A(b,S,4.6,.12,4.6,0,9,0),A(b,w.greyRoof,2.7,1.9,2.7,0,9.12,0)}function g3(i){let t=Z("#ffffff",{map:me(512,512,(a,l,c)=>{a.fillStyle="#dcc28a",a.fillRect(0,0,l,c);for(let p=0;p<70;p++){let d=ht()*l,f=20+ht()*130,h=a.createLinearGradient(0,0,0,f);h.addColorStop(0,"rgba(70,60,45,.4)"),h.addColorStop(1,"rgba(70,60,45,0)"),a.fillStyle=h,a.fillRect(d,0,3+ht()*16,f)}for(let p=0;p<26;p++)a.fillStyle="rgba(235,225,200,.35)",a.beginPath(),a.ellipse(ht()*l,c*(.6+ht()*.4),8+ht()*40,5+ht()*18,0,0,7),a.fill()},.3)}),e=Z("#e4d6ba",{map:Ve("#ffffff","120,100,70",40,.12)}),n=Z("#6b4a3c"),s=(a,l)=>a.slice(1).forEach((c,p)=>{let d=mt(...a[p]),f=mt(...c),h=Math.hypot(f[0]-d[0],f[1]-d[1]),u=Math.atan2(d[1]-f[1],f[0]-d[0]),_=Math.max(1,Math.round(h/4));A(i,t,h,l,.22,(d[0]+f[0])/2,0,(d[1]+f[1])/2,u);for(let g=0;g<=_;g++)A(i,t,.38,l+.06,.36,d[0]+(f[0]-d[0])*g/_,0,d[1]+(f[1]-d[1])*g/_,u)});s([[850,940],[921,974],[926,964],[950,967],[1012,993],[1036,1003],[1042,991]],2.7),s([[1090,1005],[1092,999],[1136,1011]],2.7),en(i,w.redPavers,[[846,958],[884,976],[1010,1014],[1008,1024],[880,988],[842,970]].map(a=>mt(...a)),.052);{let[a,l]=Pe(i,mt(1042,991,4),mt(1090,1005,4)),c=l*.45,p=4,d=new De;d.moveTo(c-1.5,-.2),d.lineTo(c+1.5,-.2),d.lineTo(c+1.5,2.25),d.quadraticCurveTo(c,3.05,c-1.5,2.25),d.closePath(),$n(a,l,0,p,.3,[d],-.3,e,e),A(a,t,l+.2,.16,.5,l/2,p,-.15),A(a,Z("#2f6f74"),3.4,3.1,.06,c,0,-.9);let f=[],h=[];for(let g=0;g<12;g++)f.push([c-1.38+g*.25,.62,-.12,.035,1.2,.035]);for(let g=0;g<8;g++)h.push([c-1.25+g*.36,1.85,-.14,.13,.95,.02]);for(let g of[.1,1.2,1.42,2.35])f.push([c,g,-.12,2.9,.06,.06]);for(let g of[-1.46,0,1.46])f.push([c+g,1.15,-.12,.08,2.4,.08]);Nt(a,new Jt(1,1,1),Z("#8a7350"),f),Nt(a,new Jt(1,1,1),w.plainWhite,h),re(a,4.2,.62,Je("SHEHU ALIYU II HALL",'800 108px "Instrument Sans",sans-serif',"#2c4a46"),c,3.42,.02);let u=27,_=new Gt;_.position.z=-u/2-.4,a.add(_),A(_,e,l-.6,4.2,u,l/2,0,0),Kr(a,w.redRoof,l,u,l/2,4.2,-u/2-.4)}let r=(a,l,c,p=1.2,d=1.3)=>{A(a,Z("#4a3b30"),p+.14,d+.14,.06,l,c-.07,.02),A(a,w.glass,p,d,.05,l,c,.04);for(let f of[-.25,.25])A(a,Z("#4a3b30"),.05,d,.03,l+f*p,c,.07)},o=(a,l,c,p,d)=>{let[f,h]=Pe(i,mt(...a,p),mt(...l,p));A(f,e,h,p,c,h/2,0,-c/2);let u=new Se,_=[[-.9,0,-.9],[h+.9,0,-.9],[h+.9,0,c+.9],[-.9,0,c+.9],[c*.42,2.1,c/2],[h-c*.42,2.1,c/2]].map(([g,m,x])=>[g,m+p,-x]);return u.setAttribute("position",new $t([[0,1,5],[0,5,4],[2,3,4],[2,4,5],[1,2,5],[3,0,4]].flat().flatMap(g=>_[g]),3)),u.setAttribute("uv",new $t(new Float32Array(36),2)),u.computeVertexNormals(),K(f,u,Z(d,{roughness:.75,side:Re})),A(f,n,h+1.8,.14,c+1.8,h/2,p-.1,-c/2),[f,h]};{let[a,l]=o([1050,1149],[997.5,1119],12.5,6.2,"#c98f74"),c=(l-.5)/5;for(let h=0;h<5;h++){let u=.25+(h+.5)*c;A(a,Z("#7d93a3"),c-.5,2.5,.06,u,0,.01);let _=le(9,g=>[u-(c-.7)/2+g*(c-.7)/8,1.25,.05,.03,2.4,.03]);Nt(a,new Jt(1,1,1),Z("#5f7484"),_),r(a,u,4.1)}let p=[];for(let h=0;h<16;h++)p.push([l+.8,(h+1)*.1,-1-h*.3,1.3,(h+1)*.2,.32]);Nt(a,new Jt(1,1,1),w.concrete,p),A(a,w.concrete,1.5,.2,3,l+.8,3,-7.2);let d=[];for(let h=0;h<16;h+=2)d.push([l+1.42,(h+1)*.2+.45,-1-h*.3,.04,.9,.04]);for(let h=0;h<6;h++)d.push([l+1.5,3.65,-5.9-h*.5,.04,.9,.04]);Nt(a,new Jt(1,1,1),w.green,d);let f=A(a,w.green,.06,.06,5.7,l+1.42,2.65,-3.2);f.rotation.x=.588,A(a,w.green,.06,.06,2.8,l+1.5,4.08,-7.2)}{let[a,l]=mt(987,1128),c=new Gt,p=Z("#8d3f35"),d=[];c.position.set(a,0,l),c.rotation.y=-.7,i.add(c);for(let f of[-1.1,1.1])for(let h of[-1.1,1.1])d.push([f,4,h,.12,8,.12]);for(let f of[2,4,6,8])for(let h of[-1.1,1.1])d.push([0,f,h,2.2,.08,.08],[h,f,0,.08,.08,2.2]);Nt(c,new Jt(1,1,1),p,d),K(c,new kt(1.15,1.15,2.1,22),w.dark,0,9.1,0),mi(c,w.dark,1.15,0,10.15,0,.3)}{let[a,l]=o([985,1112],[921,1055],9.8,6.2,"#cf7a66");for(let c=0;c<7;c++){let p=(c+.5)*l/7;c!==3&&r(a,p,1,1.4,1.3),r(a,p,4.1,1.4,1.3)}A(a,w.wood,1.5,2.3,.08,l/2,0,.02),re(a,5.2,.55,Je("ABDULLAHI GWANDU",'800 112px "Instrument Sans",sans-serif',"#4b3a2c"),4.2,3.05,.03)}{let a=[[824,984],[850,1012],[880,1036],[908,1062]].map(l=>mt(...l));a.slice(1).forEach((l,c)=>{let p=a[c],d=Math.hypot(l[0]-p[0],l[1]-p[1]),f=Math.atan2(p[1]-l[1],l[0]-p[0]);A(i,w.hedge,d,1.2,1.1,(p[0]+l[0])/2,0,(p[1]+l[1])/2,f),A(i,w.concrete,d,.22,.2,(p[0]+l[0])/2+Math.sin(f)*-.9,0,(p[1]+l[1])/2-Math.cos(f)*.9,f)})}Qi(i,[[1050,1001,1],[1056,1004,.8],[1074,1009,.9],[1080,1010,.7],[1104,1012,.8],[1116,1014,.7],[1030,1006,1.1]].map(([a,l,c],p)=>{let[d,f]=mt(a,l);return[d,c*.7,f,c,c,c,p]}));{let[a,l]=mt(1200,946),c=[],p=34,d=11;for(let f=0;f<d;f++){let h=3.4*(1-f/d*.7),u=(f+.5)*p/d;for(let _ of[-1,1])for(let g of[-1,1])c.push([a+_*h/2,u,l+g*h/2,.14,p/d,.14]);for(let _ of[-1,1])c.push([a+_*h/2,u,l,.08,.08,h],[a,u,l+_*h/2,h,.08,.08])}Nt(i,new Jt(1,1,1),Z("#8c8f92"),c)}{let[a,l]=mt(1008,1106),c=new Gt;c.position.set(a,0,l),c.rotation.y=.9,i.add(c);let p=new zt;[[-1.5,.75],[1.4,.75],[1.55,1.2],[1.2,1.95],[.3,2.05],[-.4,1.7],[-1.35,1.75],[-1.65,1.25]].forEach((d,f)=>f?p.lineTo(...d):p.moveTo(...d)),K(c,new ci(p,{depth:1.1,bevelThickness:.16,bevelSize:.12,bevelSegments:3}).translate(0,0,-.55),Z("#23272d",{roughness:.8}));for(let[d,f]of[[-1.1,.55],[1.15,.45]])for(let h of[-.85,.85]){K(c,new He(f,.04,8,28),w.plainWhite,d,f,h);let u=[];for(let _=0;_<6;_++)u.push(_);for(let _ of u){let g=A(c,w.plainWhite,f*1.9,.035,.035,d,f-.0175,h);g.rotation.z=_*Math.PI/6}}for(let d of[-.3,.3])A(c,w.plainWhite,2.6,.06,.06,-2.7,.62,d)}}function _3(i){let t=[[1142,776],[1258,823],[1218,935],[1110,915]].map(p=>mt(...p));en(i,Z("#9a5f50"),t,.06);let e=(p,d,f)=>[p[0]+(d[0]-p[0])*f,p[1]+(d[1]-p[1])*f],n=(p,d)=>e(e(t[0],t[1],p),e(t[3],t[2],p),d),s=(p,d,f,h,u,_)=>en(i,p,[n(d,f),n(h,f),n(h,u),n(d,u)],_),r=Z("#85827f"),o=Z("#d9d4c8");for(let[p,d]of[[.14,.5],[.53,.89]]){s(o,.2,p,.83,d,.07);for(let[_,g]of[[.2,.33],[.33,.515],[.515,.7],[.7,.83]])s(r,_+.004,p+.006,g-.004,d-.006,.08);let f=n(.515,p-.01),h=n(.515,d+.01),u=Math.hypot(h[0]-f[0],h[1]-f[1]);A(i,w.dark,u,.95,.04,(f[0]+h[0])/2,.08,(f[1]+h[1])/2,Math.atan2(f[1]-h[1],h[0]-f[0]))}let a=new Oe({transparent:!0,alphaTest:.3,side:Re,roughness:.6,map:me(64,64,p=>{p.strokeStyle="#8d9292",p.lineWidth=5,p.beginPath(),p.moveTo(0,0),p.lineTo(64,64),p.moveTo(64,0),p.lineTo(0,64),p.stroke()},2.4)});t.forEach((p,d)=>{let f=t[(d+1)%4],h=Math.hypot(f[0]-p[0],f[1]-p[1]),u=Math.atan2(p[1]-f[1],f[0]-p[0]),g=re(i,h,3.6,a.clone(),(p[0]+f[0])/2,1.9,(p[1]+f[1])/2,u).geometry.attributes.uv;for(let m=0;m<g.count;m++)g.setXY(m,g.getX(m)*h,g.getY(m)*3.6);A(i,w.cream,h,1.1,.18,(p[0]+f[0])/2,0,(p[1]+f[1])/2,u);for(let m=0;m<=8;m++){let[x,M]=e(p,f,m/8);K(i,new kt(.04,.04,3.9,6),w.greyRoof,x,1.95,M)}});let l=[],c=Z("#8c8f92");for(let[p,d,f]of[[1630,1536,70],[1572,1601,48]]){let[h,u]=mt(p,d),_=Math.round(f/4);for(let g=0;g<_;g++){let m=2.6*(1-g/_*.75),x=(g+.5)*f/_;for(let M of[-1,1])for(let v of[-1,1])l.push([h+M*m/2,x,u+v*m/2,.16,f/_,.16]);for(let M of[-1,1])l.push([h+M*m/2,x,u,.1,.1,m],[h,x,u+M*m/2,m,.1,.1])}}Nt(i,new Jt(1,1,1),c,l)}function Oc(i,t,e,n){let s={bay:"#92502f",black:"#2a2422",grey:"#cfc9c0"}[n],r=new Gt,o=Z(s,{roughness:.42}),a=n,l=a==="grey"?Z("#d8c9a4"):Z("#17110f",{roughness:.5}),c=w.dark,p=(_,g,m=18)=>{let x=[],M=[];g.forEach(([S,y,T,P,C=0,I=0],F)=>{for(let k=0;k<=m;k++){let E=k/m*Math.PI*2,N=Math.cos(E)*P;if(x.push(I+Math.sin(E)*T,S+N*Math.cos(C),y-N*Math.sin(C)),F&&k<m){let z=F*(m+1)+k,D=z-m-1;M.push(D,D+1,z,z,D+1,z+1)}}});let v=new Se;return v.setAttribute("position",new $t(x,3)),v.setIndex(M),v.computeVertexNormals(),K(r,v,_)},d=Z(s,{roughness:.42,side:Re});p(d,[[1.16,-1.02,.02,.03],[1.18,-.98,.15,.2],[1.2,-.86,.25,.31],[1.21,-.66,.29,.35],[1.2,-.4,.28,.33],[1.16,-.1,.28,.33],[1.14,.2,.27,.34],[1.17,.46,.25,.36],[1.2,.64,.21,.3],[1.19,.78,.12,.2],[1.19,.83,.02,.05]]),p(d,[[1.3,.42,.16,.33,.5],[1.42,.62,.15,.28,.7],[1.58,.8,.115,.22,.8],[1.73,.94,.095,.18,.75],[1.83,1.06,.09,.155,.35],[1.83,1.16,.095,.15,-.25],[1.76,1.26,.09,.14,-.75],[1.65,1.36,.075,.115,-.95],[1.53,1.46,.06,.085,-1],[1.45,1.53,.06,.075,-1],[1.41,1.57,.035,.045,-1]]);let f=(_,g)=>p(d,g.map(([m,x,M,v])=>[m,x,M,v??M,-Math.PI/2,_]),12);for(let _ of[-.13,.13]){f(_,[[1.16,.56,.1,.15],[.95,.57,.08,.11],[.75,.58,.058,.07],[.54,.59,.055,.06],[.48,.59,.045],[.3,.585,.033,.04],[.16,.59,.04,.045],[.08,.62,.045,.05]]),f(_*1.15,[[1.2,-.7,.13,.23],[.98,-.7,.11,.19],[.8,-.76,.075,.11],[.62,-.86,.052,.08],[.52,-.87,.045,.055],[.32,-.82,.035,.042],[.16,-.8,.042,.046],[.08,-.77,.046,.05]]);for(let[g,m]of[[1,.64],[1.15,-.755]])K(r,new kt(.05,.068,.09,12),c,_*g,.045,m)}for(let _ of[-.055,.055]){let g=K(r,new An(.035,.15,8),o,_,2.02,1.07);g.rotation.x=-.15,K(r,new Ge(.02,10,8),c,_*1.55,1.77,1.23)}let h=[],u=new kt(.5,.18,1,5).translate(0,-.5,0);for(let _=0;_<46;_++){let g=_/45,m=1.6+g*.4-g*g*.02,x=.5+g*.6;for(let M of[-1,1])h.push([M*(.05+.02*Math.sin(_*2.3)),m+.02,x-(1-g)*.05,.07,(M>0?.5:.26)+.1*Math.sin(_*1.7),.045,_])}for(let _=0;_<6;_++)h.push([(_-2.5)*.02,1.99,1.16+_%2*.02,.03,.22,.03,_]);if(Nt(r,u,l,h),p(Z(a==="grey"?"#d8c9a4":"#17110f",{side:Re}),[[1.36,-.97,.03,.03,-1.2],[1.25,-1.06,.05,.05,-1.5],[1,-1.09,.075,.07,-1.57],[.7,-1.08,.085,.07,-1.57],[.42,-1.05,.06,.05,-1.57],[.3,-1.04,.01,.01,-1.57]],10),a==="black"){let _=K(r,new Ge(.05,10,8),w.plainWhite,0,1.79,1.35);_.scale.set(.8,1.6,.5),_.rotation.x=-.9}if(a==="grey"){let _=Z("#7b7572",{roughness:.5});for(let g=0;g<26;g++){let m=(g%2?1:-1)*(.75+ht()*.9),x=-.8+ht()*1.3;K(r,new Ge(1,8,6),_,Math.sin(m)*.265,1.17+Math.cos(m)*.31,x).scale.set(.035+Math.abs(Math.cos(m))*.05,.04+ht()*.07,.05+ht()*.08)}}if(a==="bay"){let _=K(r,new He(.2,.012,6,28),w.plainWhite,0,1.52,.78);_.scale.set(.66,1.18,1),_.rotation.x=-.75}return r.position.set(t,.12,e),i.add(r),r}var x3=(()=>{let i={};return t=>i[t]??=(()=>{let e=new Ge(1,t*6,14,0,Math.PI*2,0,Math.PI/2),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getZ(s),a=Math.atan2(o,r),l=.93+.07*Math.abs(Math.cos(a*t/2));n.setX(s,r*l),n.setZ(s,o*l)}return e.computeVertexNormals(),e})()})(),g0=(i,t,e,n,s,r,o=14,a=1)=>{let l=K(i,x3(o),t,n,s,r);return l.scale.set(e,e*a,e),l},_0=(i,t,e,n,s=1)=>{K(i,new kt(.06*s,.14*s,2.4*s,8),w.gold,t,e+1.1*s,n);for(let[o,a]of[[.35,.34],[.95,.26],[1.45,.18]])K(i,new Ge(a*s,12,8),w.gold,t,e+o*s,n);let r=K(i,new He(.34*s,.065*s,8,20,Math.PI*1.55),w.gold,t,e+2.6*s,n);r.rotation.z=Math.PI*.72},x0=(i,t,e,n,s,r)=>{let o=jn.cap??=Z("#ffffff",{roughness:.6,alphaTest:.5,map:me(1536,256,(l,c,p)=>{l.fillStyle="#5d5557",l.fillRect(0,0,c,p*.6);for(let d=0;d<12;d++){let f=(h,u)=>[(d+.5+h/2)*c/12,u*p];l.beginPath(),l.moveTo(...f(-1,.59)),l.quadraticCurveTo(...f(-.3,.6),...f(-.26,.73)),l.quadraticCurveTo(...f(-.62,.72),...f(-.52,.83)),l.quadraticCurveTo(...f(-.2,.82),...f(0,.98)),l.quadraticCurveTo(...f(.2,.82),...f(.52,.83)),l.quadraticCurveTo(...f(.62,.72),...f(.26,.73)),l.quadraticCurveTo(...f(.3,.6),...f(1,.59)),l.closePath(),l.fill()}})}),a=K(i,new Ge(t*1.008,72,10,0,Math.PI*2,0,.6),o,e,n,s);a.scale.y=r,a.castShadow=!1},Vc=(i,t,e,n,s,r=.42,o=11,a=0,l=!0,c=w.plainWhite)=>{let p=new Gt;p.position.set(t,a,e),i.add(p);let d=[c,w.brick];for(let f=0;f<o;f++){let h=Math.PI*(f+.5)/o,u=A(p,d[f%2],r,Math.PI*(n+r/2)/o*1.02,.14,Math.cos(h)*(n+r/2),0,0);u.position.y=s+Math.sin(h)*(n+r/2),u.rotation.z=h}if(l){let f=Math.round(s/.55);for(let h of[-1,1])for(let u=0;u<f;u++)A(p,d[(f-u+1)%2],r,s/f*1.01,.14,h*(n+r/2),u*s/f,0)}},$r=(i,t,e,n=0)=>{let s=new De;return s.moveTo(i-t,n),s.lineTo(i+t,n),s.lineTo(i+t,e),s.absarc(i,e,t,0,Math.PI,!1),s.closePath(),s},al=(i,t,e,n,s,r,o,a=w.cream)=>{let l=new zt;return l.moveTo(-t/2,0),l.lineTo(t/2,0),l.lineTo(t/2,e),l.lineTo(-t/2,e),l.closePath(),l.holes=s,K(i,he(l,n),[o,a],0,0,r)};function y3(i,t,e){let n=new Gt,s=(l,c,p,d,f)=>K(n,new kt(p,c,d,8).rotateY(Math.PI/8),l,0,f+d/2,0),r=jn.shaft??=Z("#ffffff",{map:me(128,256,(l,c,p)=>{l.fillStyle="#e0cba8",l.fillRect(0,0,c,p),l.strokeStyle="rgba(120,98,72,.4)",l.lineWidth=1.5;for(let d=0;d<8;d++)l.strokeRect(-4,d*32,c+8,32),l.beginPath(),l.moveTo(d%2?40:88,d*32),l.lineTo(d%2?40:88,d*32+32),l.stroke()},[8,3])});{let l=new zt;l.moveTo(-2.3,0),l.lineTo(2.3,0),l.lineTo(2.3,4.9),l.lineTo(-2.3,4.9),l.closePath(),K(n,he(l,4.6),Hs(),0,0,-2.3)}A(n,w.brick,4.8,.7,4.8,0,4.85,0),A(n,w.cream,4.2,.9,4.2,0,5.5,0),s(w.cream,2.35,1.85,2,6.4),s(r,1.85,1.72,1.6,8.4);for(let l=0;l<8;l++){let c=new Gt;c.rotation.y=l*Math.PI/4,n.add(c);for(let[p,d,f,h]of[[w.brick,.92,1.45,0],[w.trim,.46,1.02,.03]]){let u=A(c,p,d,f,.08,0,0,1.9404000000000001+h);u.position.y=7.4,u.rotation.x=-.245}}s(w.brick,1.85,1.85,.2,10);let o=jn.rail??=Z("#ffffff",{side:Re,alphaTest:.5,map:me(256,192,(l,c,p)=>{l.strokeStyle="#dcc6a0",l.lineWidth=13,l.strokeRect(6,6,c-12,p-12),l.lineWidth=8;for(let d of[46,128,210])for(let f of[52,140])for(let h of[0,Math.PI/4])l.save(),l.translate(d,f),l.rotate(h),l.strokeRect(-25,-25,50,50),l.restore();for(let d of[87,169])l.beginPath(),l.arc(d,96,22,0,7),l.stroke()},[8,1])}),a=(l,c)=>{s(w.brick,c+.07,c+.07,.16,l),s(w.cream,c,c*1.38,1.7,l+.16),s(w.brick,c*1.42,c*1.62,.3,l+1.86),s(w.cream,c*1.5,c*1.7,.22,l+2.16),s(w.brick,c*1.74,c*1.74,.5,l+2.38);{let p=K(n,new kt(c*1.63,c*1.63,.9,8,1,!0).rotateY(Math.PI/8),o,0,l+3.37,0);p.castShadow=!1}A(n,w.dark,.42,1.15,.2,0,l+2.9,c*.86);for(let p=0;p<8;p++){let d=p*Math.PI/4,f=new Gt;f.rotation.y=d,n.add(f);let h=A(f,w.brick,.62,1.05,.08,0,l+.48,c*1.18*.94);h.rotation.x=.27;let u=A(f,w.cream,.3,.72,.08,0,l+.64,c*1.18*.94+.03);u.rotation.x=.27;let _=d+Math.PI/8;A(n,w.brick,.2,1.05,.2,Math.sin(_)*c*1.66,l+2.88,Math.cos(_)*c*1.66)}};s(r,1.62,1.5,10.6,10.1),a(20.7,1.5),s(r,1.38,1.26,11.9,24.1),a(35.95,1.26),s(w.cream,.98,.95,2.3,39.35),s(w.brick,1.2,1.2,.22,41.6),K(n,new An(1.08,5.8,8).rotateY(Math.PI/8),w.gold,0,44.7,0),K(n,new kt(.03,.03,.9),w.gold,0,47.8,0);for(let[l,c,p]of[[11.4,8,1.5],[26,8.4,1.27]])for(let d=0;d<4;d++){let f=new Gt;f.rotation.y=d*Math.PI/2,n.add(f),A(f,w.brick,.56,c+.3,.1,0,l-.15,p*.985);for(let h of[.33,.66])A(f,w.trim,.32,.05,.1,0,l+c*h,p*.985+.04);A(f,w.dark,.32,c,.1,0,l,p*.985+.03)}n.position.set(t,0,e),i.add(n)}var Yr=(i,t,e,n,s,r)=>{let o=new zt,a=e-n;return[[-a,-e],[a,-e],[e,-a],[e,a],[a,e],[-a,e],[-e,a],[-e,-a]].forEach((l,c)=>c?o.lineTo(...l):o.moveTo(...l)),o.closePath(),K(i,he(o,r).rotateX(-Math.PI/2),t,0,s,0)},il=(i,t,e,n,s)=>{let r=s-n;Yr(i,w.brick,t-.3,e,n,r*.3),Yr(i,w.brick,t-.12,e,n+r*.3,r*.45),Yr(i,w.brick,t,e,n+r*.75,r*.22),Yr(i,w.cream,t-.1,e,s-.02,.02)},Hs=()=>jn.ashlar??=new Oe({roughness:.85,map:me(256,256,(i,t)=>{for(let e=0;e<4;e++)for(let n=-1;n<3;n++)i.fillStyle=["#dfcfb2","#d9c8aa","#e2d3b8","#dccbaf"][(n+4+e*3)%4],i.fillRect(n*128+e%2*64,e*64,128,64);i.strokeStyle="rgba(120,98,72,.55)",i.lineWidth=2;for(let e=0;e<4;e++){i.strokeRect(-9,e*64,t+18,64);for(let n=0;n<3;n++)i.beginPath(),i.moveTo(n*128+e%2*64,e*64),i.lineTo(n*128+e%2*64,e*64+64),i.stroke()}},[.56,.56])});function v3(i){let t=new Gt,e=new Oe({roughness:.85,map:me(512,512,(D,U)=>{let W=U/2;D.fillStyle="#a14d2b",D.fillRect(0,0,U,U),D.lineJoin="miter";let O=(V,ft,vt,J)=>{D.strokeStyle=vt,D.lineWidth=J*W;for(let ot=-1;ot<3;ot++)for(let Mt=-1;Mt<3;Mt++){let Tt=ot*W+V,xt=Mt*W+ft,Vt=(ot+Mt)%2?-1:1,oe=.195*W;D.strokeRect(Tt-oe,xt-oe,oe*2,oe*2);for(let tt of[0,1]){D.beginPath();for(let[lt,gt]of[[.2,.2],[.36,.2],[.5,-.01],[.64,.2],[.8,.2]])tt?D.lineTo(Tt+gt*Vt*W,xt+lt*W):D.lineTo(Tt+lt*W,xt+gt*Vt*W);D.stroke()}}};O(3,7,"#5f2814",.15),O(0,0,"#ecd9ae",.15),O(0,0,"#c9b184",.018)},2.2)}),n=Z("#b98068",{roughness:.8}),s=Z("#b9b4a8",{roughness:.5}),r=Z("#7a6a58"),o=Z("#4a2c1b",{roughness:.5}),a=Z("#84745f"),l=Z("#c4a67a",{roughness:.7}),c=Z("#4a3628"),p=Z("#6b3f2e",{roughness:.7}),d=Z("#dcc47c",{roughness:.7}),f=Z("#b9a98a",{roughness:.4}),h=Z("#ffffff",{roughness:.6,map:me(256,128,(D,U,W)=>{for(let O=0;O<12;O++)for(let V=0;V<4;V++)D.fillStyle=(O+V)%2?["#b08d76","#a47c64","#bd9d86"][(O*5+V)%3]:["#e0d3bf","#d6c7b1"][(O+V*3)%2],D.fillRect(O*U/12,V*W/4,U/12-1,W/4-1)})}),u=(D,U,W,O)=>{K(D,new kt(.17,.1,.34,6),f,U,W,O);for(let V=0;V<6;V++){let ft=V*Math.PI/3,vt=A(D,w.dark,.022,.36,.022,U+Math.sin(ft)*.14,W-.18,O+Math.cos(ft)*.14);vt.castShadow=!1}K(D,new An(.2,.26,6),w.dark,U,W+.3,O),K(D,new An(.11,.16,6).rotateX(Math.PI),w.dark,U,W-.24,O)},_=new Se;{let D=[];for(let U=0;U<34;U++){let W=U*2.4,O=Math.cos(W),V=Math.sin(W),ft=1.15-U/34*1.05,vt=(ot,Mt,Tt)=>[O*ot-V*Tt,Mt,V*ot+O*Tt],J=ot=>[1.05*ot,ft*ot-.75*ot*ot*(.5+ft*.5)];for(let ot=0;ot<16;ot++){let Mt=(ot+1.5)/17.5,[Tt,xt]=J(Mt),[Vt,oe]=J(Math.min(1,Mt+.045)),tt=.17*Math.sin(Math.PI*(Mt*.85+.1));for(let lt of[-1,1])D.push(...vt(Tt,xt,0),...vt(Vt,oe,0),...vt(Tt+.09,xt+.03,lt*tt))}}_.setAttribute("position",new $t(D,3)),_.computeVertexNormals()}let g=i("takbir.webp"),m=Z("#ffffff",{map:Ve("#b56136","90,40,20",0,.1)}),x={south:i("south.webp"),west:i("west.webp"),westRight:i("west-right.webp"),southRight:i("south-right.webp"),southLeft:i("south-left.webp"),northRight:i("north-right.webp"),north:i("north.webp"),northLeft:i("north-left.webp"),east:i("east.webp"),eastFlank:i("east-flank.webp"),eastRight:i("east-right.webp")},M=Hs(),v=new Oe({roughness:.7,map:me(128,64,(D,U,W)=>{for(let O=0;O<8;O++)for(let V=0;V<4;V++)D.fillStyle=["#b9a68d","#a38d74","#cdbda4","#93806b"][(O*3+V*5+O*V%3)%4],D.fillRect(O*16,V*16,15,15)},[6,1])}),b=new Oe({color:"#ffffff",metalness:.32,roughness:.34,emissive:"#5a3600",emissiveIntensity:.25,map:me(1024,256,(D,U,W)=>{D.fillStyle="#e0a838",D.fillRect(0,0,U,W);for(let O=0;O<64;O++)for(let V=0;V<14;V++)D.fillStyle=`rgba(${ht()>.5?"255,225,140":"120,70,0"},${ht()*.14})`,D.fillRect(O*16,V*18.3,16,18.3);D.strokeStyle="rgba(110,66,8,.2)",D.lineWidth=1;for(let O=0;O<64;O++)D.beginPath(),D.moveTo(O*16,0),D.lineTo(O*16,W),D.stroke();for(let O=0;O<14;O++)D.beginPath(),D.moveTo(0,O*18.3),D.lineTo(U,O*18.3),D.stroke()})});A(t,w.path,58,.3,58,0,0,0);let S=(D,U,W,O,V,ft,vt)=>{let J=new zt;return J.moveTo(-U/2,0),J.lineTo(U/2,0),J.lineTo(U/2,W),J.lineTo(-U/2,W),J.closePath(),K(D,he(J,O),M,V,ft,vt-O/2)},y=23.9,T=5.55,P=19.9,C=7.48,I=16.4,F=9.47,k=8.7,E=16.13,N=20.9;A(t,M,N*2,T-1,N*2,0,.2,0),A(t,w.trim,y*2-.9,.25,y*2-.9,0,4.72,0),il(t,y,.01,4.85,T),A(t,w.cream,P*2-.7,C-T,P*2-.7,0,T-.3,0),il(t,P,.01,6.86,C),Yr(t,M,I-.35,2.6,C-.3,F-C),il(t,I,2.7,8.84,F);{let D=k-.45,U=D-1.9,W=F,O=15.35,V=[],ft=[],vt=(...ot)=>ot.forEach(([Mt,Tt,xt])=>{V.push(Mt,Tt,xt),ft.push(Mt+xt,Tt)});for(let ot=0;ot<4;ot++){let Mt=ot*Math.PI/2,Tt=(xt,Vt,oe)=>[xt*Math.round(Math.cos(Mt))+oe*Math.round(Math.sin(Mt)),Vt,oe*Math.round(Math.cos(Mt))-xt*Math.round(Math.sin(Mt))];vt(Tt(-D,W,D),Tt(D,W,D),Tt(U,O,D)),vt(Tt(-D,W,D),Tt(U,O,D),Tt(-U,O,D)),vt(Tt(D,W,D),Tt(D,O,U),Tt(U,O,D))}let J=new Se;J.setAttribute("position",new $t(V,3)),J.setAttribute("uv",new $t(ft,2)),J.computeVertexNormals(),K(t,J,M,0,0,0)}il(t,k,2.1,15.24,E);for(let D=0;D<4;D++){let U=new Gt;U.rotation.y=D*Math.PI/2,t.add(U);let W=y-.45;if(D!==1)for(let tt of[-1,1]){let lt=new zt;lt.moveTo(-5.75,0),lt.lineTo(5.75,0),lt.lineTo(5.75,4.5),lt.lineTo(-5.75,4.5),lt.closePath(),lt.holes=le(4,gt=>$r((gt-1.5)*1.99,.8,3.12,.6)),K(U,he(lt,.4),M,tt*13.7,.35,W-.28),A(U,w.pink,11.4,.3,W-N,tt*13.7,.2,(W+N)/2),S(U,.4,4.4,3,tt*8.1,.3,22.3),A(U,a,11.3,4.25,.04,tt*13.7,.5,N+.02),A(U,a,.04,4.25,2.1,tt*8.33,.5,22),A(U,a,11.3,.04,2.2,tt*13.7,4.68,22.05);for(let gt=0;gt<4;gt++){let Y=tt*(10.71+gt*1.99),nt=N+.03;if(Vc(U,Y,W+.12,.76,2.52,.23,9,.95,!0,w.trim),gt){A(U,w.brick,1.02,2.65,.1,Y,.95,nt),A(U,w.slot,.68,2.3,.06,Y,1.1,nt+.05);for(let it of[1.85,2.6])A(U,w.dark,.68,.05,.05,Y,it,nt+.08);A(U,w.brick,1.25,.22,.16,Y,3.5,nt+.02)}else A(U,w.brick,1.5,3.2,.1,Y,.5,nt),A(U,o,1.2,2.95,.08,Y,.5,nt+.04),A(U,w.dark,.03,2.4,.04,Y,.5,nt+.09),re(U,1.1,.45,e,Y,3.15,nt+.1)}u(U,tt*14.69,3.35,22.2),A(U,w.dark,.03,.95,.03,tt*14.69,3.8,22.2)}for(let tt of[-1,1])for(let lt=0;lt<3;lt++)g0(U,w.copper,1.55,tt*(9.65+lt*3.7),T-.15,21.9,14,.83),g0(U,w.copper,1.58,tt*(8+lt*3.58),C-.15,16.5,14,.81);let O=26.46,V=16.32,ft=9.58,vt=[[-4.82,.77,3.55],[-2.63,.77,3.55],[0,1.21,5.05],[2.63,.77,3.55],[4.82,.77,3.55]];D!==1&&al(U,V,9.1,.5,vt.map(tt=>$r(...tt)),O-.5,M,w.cream);let J=(tt,lt,gt,Y,nt=[])=>{let it=new zt;it.moveTo(tt,gt),it.lineTo(lt,gt),it.lineTo(lt,Y),it.lineTo(tt,Y),it.closePath(),it.holes=nt;let _t=K(U,new Fe(it),e,0,0,O+.03);_t.castShadow=!1},ot=(tt,lt,gt,Y)=>A(U,w.trim,gt,Y,.1,tt,lt,O+.02),Mt=(tt,lt,gt,Y)=>{ot((tt+lt)/2,Y-.12,lt-tt,.12),ot(tt+.06,gt,.12,Y-gt),ot(lt-.06,gt,.12,Y-gt)};if(D!==1){for(let tt of[-1,1]){let[lt,gt]=tt<0?[-8.04,-6]:[6,8.04];J(lt+.12,gt-.12,.72,6.86),Mt(lt,gt,.6,6.98),ot((lt+gt)/2,.6,gt-lt,.12),re(U,gt-lt,.34,v,(lt+gt)/2,.44,O+.06)}{let tt=new zt,lt=5.7,gt=6.86;tt.moveTo(-lt,3.6);for(let[nt,it,_t]of vt){let dt=it+.42;tt.lineTo(Math.max(nt-dt,-lt),_t);for(let Ot=0;Ot<=14;Ot++){let Dt=Math.PI*(1-Ot/14);tt.lineTo(pn.clamp(nt+Math.cos(Dt)*dt,-lt,lt),_t+Math.sin(Dt)*dt)}}tt.lineTo(lt,3.6),tt.lineTo(lt,gt),tt.lineTo(-lt,gt),tt.closePath();let Y=K(U,new Fe(tt),e,0,0,O+.03);Y.castShadow=!1,Mt(-5.82,5.82,3.55,6.98)}for(let[tt,lt,gt]of vt){Vc(U,tt,O+.06,lt,gt-.35,.3,lt>1?11:7,.35,!0,w.trim);let Y=K(U,new He(lt+.37,.06,6,28,Math.PI),w.trim,tt,gt,O+.05);Y.castShadow=!1}{let tt=K(U,new kt(.28,.28,.12,16).rotateX(Math.PI/2),w.brick,0,6.87,O+.1);tt.castShadow=!1}A(U,r,V-1,6.4,.1,0,.3,O-2.94);for(let tt of[-2.63,0,2.63])A(U,o,tt?1.5:2,tt?3.3:4.2,.08,tt,.35,O-2.86),re(U,tt?1.2:1.6,.55,w.slot,tt,tt?3.2:4.05,O-2.8),A(U,w.slot,.04,tt?2.5:3.3,.03,tt,.4,O-2.81)}let Tt=(tt,lt,gt,Y,nt)=>{let it=new Gt;it.position.set(gt,0,Y),it.rotation.y=nt,U.add(it),A(it,w.trim,lt,1.36,.08,0,7.54,0),re(it,lt-.26,1.1,tt,0,8.22,.05);let _t=K(it,new kt(.12,.12,lt+.2,8).rotateZ(Math.PI/2),w.brick,0,7.14,.03);_t.castShadow=!1},xt=["south","east","north","west"][D];if(D!==1)Tt(x[xt]||m,16.14,0,O+.03,0);else{let tt=O+.9,lt=(Y,nt,it,_t,dt,Ot)=>{S(U,Y,nt,it,_t,dt,Ot)};lt(V,9.1,.5,0,0,O-.25),lt(8.5,9.1,1.2,0,0,O+.27);let gt=(Y,nt,it,_t=.75,dt=6.82)=>{let Ot=new zt;Ot.moveTo(Y,_t),Ot.lineTo(nt,_t),Ot.lineTo(nt,dt),Ot.lineTo(Y,dt),Ot.closePath();let Dt=K(U,new Fe(Ot),e,0,0,it+.03);Dt.castShadow=!1;for(let Wt of[Y,nt])A(U,w.trim,.12,dt-_t+.18,.1,Wt,_t-.08,it+.02);for(let Wt of[_t-.12,dt-.02])A(U,w.trim,nt-Y+.12,.12,.1,(Y+nt)/2,Wt,it+.02)};for(let Y of[-1,1]){let[nt,it]=Y<0?[-8.04,-4.37]:[4.37,8.04];gt(nt,it,O),Tt(Y>0?x.eastFlank:m,3.8,Y*6.2,O+.03,0),gt(...Y<0?[-4.09,-2.82]:[2.82,4.09],tt-.03,1.76)}gt(-4.09,4.09,tt-.03,.4,1.44),Tt(x.east,8.4,0,tt,0);for(let Y of[-1,1]){let nt=new zt;nt.moveTo(-.31,.75),nt.lineTo(.31,.75),nt.lineTo(.31,6.82),nt.lineTo(-.31,6.82),nt.closePath();let it=Y*4.26,_t=O+.43,dt=K(U,new Fe(nt),e,it+Y*.02,0,_t,Y*Math.PI/2);dt.castShadow=!1;for(let Ot of[-.36,.36])A(U,w.trim,.05,6.3,.1,it,.64,_t+Ot);for(let Ot of[.63,6.8])A(U,w.trim,.05,.12,.8,it,Ot,_t);A(U,w.trim,.06,1.36,.82,it,7.54,_t),re(U,.6,1.1,m,it+Y*.04,8.22,_t,Y*Math.PI/2),A(U,w.brick,.14,.2,.86,it,7.04,_t)}re(U,4.9,5.07,g,0,4.24,tt+.03);for(let Y of[-2.51,2.51])A(U,w.trim,.14,5.22,.1,Y,1.64,tt);for(let Y of[1.62,6.8])A(U,w.trim,5.16,.12,.1,0,Y,tt);for(let[Y,nt,it]of[[.06,9.03,.2],[.22,9.21,.26],[.35,9.45,.19]])A(U,w.brick,8.5+Y*2,it,1.4,0,nt,tt-.7+Y);for(let Y of[-1,1]){S(U,11.4,4.45,2.6,Y*13.7,.35,W-1.18);for(let[nt,it]of[[9.35,1.05],[10.85,.62],[12.8,.62],[14.4,.62],[16.4,.62],[18.05,.62]]){let _t=it>1,dt=2.95,Ot=_t?.45:.6;if(A(U,n,it+.42,dt+.05,.07,Y*nt,Ot,W+.13),A(U,n,it+.75,.36,.1,Y*nt,Ot+dt,W+.14),A(U,_t?w.dark:w.slot,it,dt,.06,Y*nt,Ot,W+.15),_t)for(let Dt of[-1,1])for(let Wt=0;Wt<4;Wt++)K(U,new Ge(.1,8,6),w.dark,Y*nt+Dt*.26,Ot+.5+Wt*.68,W+.18).scale.set(.8,1.6,.35);else{for(let Dt of[-1,1])A(U,s,.045,dt,.05,Y*nt+Dt*(it/2-.02),Ot,W+.17);for(let Dt=0;Dt<5;Dt++)A(U,s,it,.05,.05,Y*nt,Ot+Dt*(dt-.05)/4,W+.17);for(let Dt=0;Dt<4;Dt++){let Wt=K(U,new He(.17,.018,4,8),r,Y*nt,Ot+.37+Dt*dt/4,W+.18);Wt.castShadow=!1}}}Y>0&&(re(U,1.35,.2,Je("\u0645\u0643\u062A\u0628 \u0627\u0644\u0625\u0645\u0627\u0645 \u0627\u0644\u062C\u0627\u0645\u0639",'700 112px "Geeza Pro","Noto Naskh Arabic",serif',"#23201d",1024,150),9.35,4.22,W+.16),re(U,1.35,.17,Je("OFFICE OF THE CHIEF IMAM",'800 76px "Instrument Sans",sans-serif',"#23201d",1024,120),9.35,4.02,W+.16))}}for(let tt of[-1,1]){let lt=new zt;lt.moveTo(-4.35,0),lt.lineTo(4.35,0),lt.lineTo(4.35,9.1),lt.lineTo(-4.35,9.1),lt.closePath();let gt=K(U,he(lt,.4),M,tt*(V/2-.4),0,O-4.35,tt*Math.PI/2);Tt(x[xt+(tt>0?"Right":"Left")]||m,8.5,tt*(V/2+.03),O-4.35,tt*Math.PI/2)}if(D===1){A(U,n,.08,3,1.04,V/2+.02,.6,O-1.5),A(U,n,.12,.34,1.35,V/2+.03,3.6,O-1.5),A(U,w.slot,.06,2.95,.62,V/2+.06,.6,O-1.5);for(let tt=0;tt<5;tt++)A(U,s,.06,.05,.62,V/2+.08,.6+tt*.725,O-1.5)}A(U,w.cream,V-.4,.3,8.7,0,ft-.4,O-4.4),A(U,M,V-.6,3.6,.3,0,5.6,O-8.55);for(let[tt,lt,gt]of[[.06,9.03,.18],[.22,9.21,.24],[.35,9.45,.13]]){A(U,w.brick,V+tt*2,gt,.6,0,lt,O-.3+tt);for(let Y of[-1,1])A(U,w.brick,.6,gt,8.7,Y*(V/2-.3+tt),lt,O-4.35)}let Vt=K(U,new Ge(2.81,36,20,0,Math.PI*2,0,Math.PI*.55),b,0,ft+.42,O-3.6);if(Vt.scale.y=1.185,x0(U,2.81,0,ft+.42,O-3.6,1.185),_0(U,0,13.2,O-3.6,.77),D!==1)for(let tt=0;tt<3;tt++)A(U,l,12,.14,2.1-tt*.42,0,.12+tt*.14,O+1-tt*.21);if(D===3)for(let tt of[-1,1]){A(U,h,2.2,.62,1.5,tt*7.15,.28,O+.85),A(U,w.dark,1.9,.02,1.2,tt*7.15,.9,O+.85);let lt=8.9,gt=18.9,Y=24,nt=27.2,it=[],_t=[];A(U,c,gt-lt,.1,nt-Y,tt*(lt+gt)/2,.28,(Y+nt)/2);let dt=(Wt,ne,ge,X)=>{let Ne=Math.hypot(ge-Wt,X-ne),ce=Math.round(Ne/.29),we=Math.atan2(ne-X,ge-Wt);for(let ve=0;ve<=ce;ve++)_t.push([Wt+(ge-Wt)*ve/ce,.88,ne+(X-ne)*ve/ce]);for(let ve of[.62,1.2])it.push([(Wt+ge)/2,ve,(ne+X)/2,Ne,1,1,we]);let wt=Math.round(Ne);for(let ve=0;ve<wt;ve++)A(U,ve%2?d:p,Ne/wt*.99,.26,.24,Wt+(ge-Wt)*(ve+.5)/wt,.26,ne+(X-ne)*(ve+.5)/wt,we)};dt(tt*lt,nt,tt*gt,nt),dt(tt*lt,Y,tt*lt,nt),dt(tt*gt,Y,tt*gt,nt),Nt(U,new Jt(.05,1.15,.05),w.dark,_t),Nt(U,new Jt(1,.045,.045),w.dark,it);for(let Wt of[.75,-.75]){let ne=A(U,w.dark,1.35,.045,.045,tt*(lt+1.4),.88,nt+.04);ne.rotation.z=Wt}Qi(U,le(5,Wt=>[tt*(lt+2.6+Wt*1.75),.95,25.5+Wt%2*.5,.72+Wt*7%4*.09]));let Ot=tt*(lt+.95),Dt=25.1;K(U,new kt(.045,.06,2.7,10),w.dark,Ot,1.6,Dt),K(U,new kt(.12,.2,.5,10),w.dark,Ot,.5,Dt),A(U,w.dark,.7,.05,.05,Ot,2.85,Dt);for(let Wt of[-1,1])u(U,Ot+Wt*.34,3.2,Dt)}for(let tt of D===0?[-1]:[]){let lt=le(4,gt=>[tt*(10.71+gt*1.99),25.9]);A(U,w.pink,10,.02,.9,tt*13.7,.3,24.3);for(let[gt,Y]of lt){for(let[nt,it,_t,dt]of[[0,.6,1.36,.16],[0,-.6,1.36,.16],[.6,0,.16,1.1],[-.6,0,.16,1.1]])A(U,p,_t,.2,dt,gt+nt,.3,Y+it);A(U,c,1.1,.06,1.1,gt,.3,Y)}Nt(U,new kt(.15,.2,.6,9),w.trunk,lt.map(([gt,Y])=>[gt,.6,Y])),Nt(U,_,Z("#4d7a38",{side:Re}),lt.map(([gt,Y],nt)=>[gt,.9,Y,1.3,1.45,1.3,nt*1.3]))}let oe=K(U,new kt(7.25,7.25,.75,48),w.cream,0,F+.3,8.7);oe.castShadow=!1,K(U,new kt(7.5,7.35,.4,48),w.brick,0,F+.85,8.7);for(let tt=0;tt<13;tt++){let lt=(tt-6)*.235,gt=A(U,w.brick,.5,.5,.1,Math.sin(lt)*7.25,F+.08,8.7+Math.cos(lt)*7.25);gt.rotation.y=lt}mi(U,w.lead,7.4,0,F+1.05,8.9,.67),mi(U,w.lead,2.8,10.85,F,10.85,1.04)}M3(t);for(let D of[-1,1])for(let U of[-1,1])y3(t,D*21.6,U*21.6);for(let D of[-1,1])for(let U of[-1,1])K(t,new kt(1.46,1.46,.95,24),w.lead,D*5.65,E+.48,U*5.65),mi(t,w.lead,1.46,D*5.65,E+.95,U*5.65,1.03);K(t,new kt(5.55,5.75,1.4,48),w.brick,0,E+.7,0),Nt(t,new Jt(.34,.7,.2),w.cream,le(40,D=>{let U=D/40*Math.PI*2;return[Math.sin(U)*5.66,E+.95,Math.cos(U)*5.66,1,1,1,U]})),K(t,new kt(5.95,5.6,.45,48),w.brick,0,E+1.6,0),K(t,new kt(5.7,5.95,.4,48),w.brick,0,E+2,0);let z=K(t,new Ge(5.5,64,28,0,Math.PI*2,0,Math.PI*.55),b,0,E+3,0);return z.scale.y=1.11,x0(t,5.5,0,E+3,0,1.11),_0(t,0,25.1,0,1.48),t}function M3(i){let t=[],e=[],n=[],s=[],r=[],o=Z("#4a3628"),a=Z("#ddd8cc",{roughness:.6}),l=(f,h,u,_,g=.08)=>{let m=Math.hypot(u-f,_-h),x=Math.round(m/.75),M=Math.atan2(h-_,u-f);for(let v=0;v<x;v++)(v%2?e:t).push([f+(u-f)*(v+.5)/x,g,h+(_-h)*(v+.5)/x,m/x*.99,1,1,M])},c=28.3;for(let f of[-1,1])for(let h of[-1,1])l(f*9,h*c,f*c,h*c,.34),l(f*c,h*9,f*c,h*c,.34);for(let[f,h,u,_]of[[10.3,24.7,30.1,33.6],[-26.8,-11.5,31.2,34.4],[8.5,27,-33.6,-31],[-27,-11.5,-33.8,-31],[31.7,34.8,-28,-11],[31.7,34.8,-8,.5]]){let g=h-f,m=_-u,x=g>m,M=Math.round(Math.max(g,m)/1.15);A(i,o,g,.12,m,(f+h)/2,.02,(u+_)/2);let v=[[f,u,h,u],[h,u,h,_],[h,_,f,_],[f,_,f,u]];for(let[b,S,y,T]of v){l(b,S,y,T);let P=Math.hypot(y-b,T-S),C=Math.atan2(S-T,y-b),I=Math.round(P/.32);for(let F of[.45,.95])n.push([(b+y)/2,F-.1,(S+T)/2,P,1,1,C]);for(let F=0;F<I;F++)s.push([b+(y-b)*F/I,.5,S+(T-S)*F/I])}for(let b=0;b<M;b++){let S=(b+.5)/M,y=(b%2-.5)*.7;r.push([x?f+g*S:(f+h)/2+y,.4,x?(u+_)/2+y:u+m*S,.62+b*7%4*.08])}}let p=new Jt(1,.22,.2);Nt(i,p,w.brick,t),Nt(i,p,w.cream,e),Nt(i,new Jt(1,.04,.04),w.dark,n),Nt(i,new Jt(.035,.85,.035),w.dark,s),Qi(i,r);let d=[[25.9,-25.6],[25.9,-20.2],[25.9,-15.6],[25.9,-11.6],[22.4,-26],[17.2,-26],[12.6,-26]];Nt(i,new kt(.05,.07,1.1,7),w.trunk,d.map(([f,h])=>[f,.85,h])),Nt(i,new kt(.5,.55,.18,14),w.brick,d.map(([f,h])=>[f,.38,h])),Qi(i,d.map(([f,h],u)=>[f,1.65,h,.42+u%3*.06]),"#8aa63c");for(let[f,h]of[[17.15,-4.9],[4.8,17.15],[-4.3,17.15],[3.6,-17.15],[-4.7,-17.15],[-17.15,-4.6]]){A(i,a,1.25,2.1,1.25,f,7.45,h);for(let u of[-.31,.31])for(let _ of[-.31,.31])K(i,new kt(.24,.24,.03,16),w.dark,f+u,9.57,h+_)}}function S3(i,[t,e],n,s,r,o){let a=new Gt;a.position.set(t,.6,e),a.rotation.y=n,i.add(a);let l=jn.gate??=(()=>{let h=(u,_,g,m)=>{for(let x of[0,Math.PI/4])u.save(),u.translate(_,g),u.rotate(x),u.strokeRect(-m,-m,m*2,m*2),u.restore()};return{stone:new Oe({roughness:.75,map:me(512,512,(u,_,g)=>{u.fillStyle="#b9a184",u.fillRect(0,0,_,g);for(let m=0;m<8;m++)for(let x=-1;x<4;x++)u.fillStyle=["#e2cfb0","#dcc7a6","#e6d5b8","#d8c3a3"][Math.floor(ht()*4)],u.fillRect(x*170.7+m%2*85+1.5,m*64+1.5,168,61);for(let m=0;m<90;m++)u.fillStyle="rgba(150,110,70,.07)",u.fillRect(ht()*_,ht()*g,30+ht()*90,2)},.36)}),iron:new Oe({transparent:!0,side:Re,roughness:.5,alphaTest:.4,map:me(512,768,(u,_,g)=>{u.strokeStyle="#23211f",u.lineWidth=11,u.strokeRect(6,6,_-12,g-12),u.beginPath(),u.moveTo(0,300),u.lineTo(_,300),u.moveTo(0,530),u.lineTo(_,530),u.moveTo(_/2,300),u.lineTo(_/2,g),u.lineWidth=20,u.stroke(),u.lineWidth=8;for(let[m,x]of[[128,415],[384,415],[128,650],[384,650]]){h(u,m,x,42),h(u,m,x,78);for(let M=0;M<8;M++){let v=M*Math.PI/4;u.beginPath(),u.moveTo(m+Math.cos(v)*56,x+Math.sin(v)*56),u.lineTo(m+Math.cos(v)*118,x+Math.sin(v)*112),u.stroke()}}for(let m of[130,175,220])u.beginPath(),u.arc(_/2,300,m,Math.PI,0),u.stroke();h(u,_/2,150,46),h(u,_/2,150,84)})}),star:(()=>{let u=new zt;for(let g=0;g<16;g++){let m=g*Math.PI/8,x=g%2?.13:.2;(g?u.lineTo.bind(u):u.moveTo.bind(u))(Math.cos(m)*x,Math.sin(m)*x)}u.closePath();let _=new De;return _.absarc(0,0,.035,0,7,!0),u.holes=[_],he(u,.05)})(),black:Z("#2b2624",{roughness:.4}),rib:Z("#b98a1f",{metalness:.3,roughness:.4}),marble:Z("#e9d5bb",{roughness:.4}),red:Z("#8c4330",{roughness:.4}),cap:Z("#b8582c",{roughness:.7}),coping:Z("#5a322b")}})(),c=(h,u,_,g,m,x,M)=>[[0,.09],[1,0]].forEach(([v,b])=>{let S=g+v*x/2;for(let T=0;T<M;T++){let P=Math.PI*(T+.5)/M,C=1+.1*(1-Math.abs(Math.cos(P))),I=A(h,(T+v)%2?l.marble:l.red,x/2,Math.PI*(S+x/4)/M*1.06,.16,u+Math.cos(P)*(S+x/4),0,_-.06+(1-v)*-.06);I.position.y=m+Math.sin(P)*(S+x/4)*C,I.rotation.z=P}let y=Math.max(3,Math.round(m/.42));for(let T of[-1,1])for(let P=0;P<y;P++)A(h,(P+v+y)%2?l.marble:l.red,x/2,m/y*1.005,.16,u+T*(S+x/4),P*m/y,_-.06+(1-v)*-.06)}),p=(h,u,_)=>{let g=new De;g.moveTo(h-u,.01),g.lineTo(h+u,.01);for(let m=0;m<=20;m++){let x=m/20*Math.PI;g.lineTo(h+Math.cos(x)*u,_+Math.sin(x)*u*(1+.1*(1-Math.abs(Math.cos(x)))))}return g.closePath(),g},d=(h,u,_,g,m)=>{let x=g+_*1.1,M=new zt(p(u,_,g).getPoints()),v=K(h,new Fe(M,1),l.iron,0,0,m),b=v.geometry.attributes.uv,S=v.geometry.attributes.position;for(let y=0;y<b.count;y++)b.setXY(y,(S.getX(y)-u+_)/(2*_),S.getY(y)/x)};for(let[h,u]of[[2.5,0],[-2.5,Math.PI]]){let _=new Gt;_.position.z=h,_.rotation.y=u,a.add(_),al(_,6.6,6.3,.5,[p(0,1.45,2.75)],-.5,l.stone),c(_,0,.1,1.45,2.75,.84,17),d(_,0,1.45,2.75,-.3);for(let g of[-1,1]){let m=[[3.3,5.1],[4.75,5.1],[4.75,4.55],[7.6,3.25]],x=new zt;if(x.moveTo(g*3.3,0),x.lineTo(g*7.6,0),[...m].reverse().forEach(([v,b])=>x.lineTo(g*v,b)),x.closePath(),x.holes=[p(g*5.35,.78,1.75)],K(_,he(x,.4),l.stone,0,0,-.6),m.slice(1).forEach(([v,b],S)=>{let[y,T]=m[S],P=Math.hypot(v-y,b-T),C=A(_,l.coping,P+.1,.09,.5,g*(v+y)/2,0,-.4);C.position.y=(b+T)/2,C.rotation.z=g*Math.atan2(b-T,v-y)}),o===1&&u){for(let v=0;v<9;v++){let b=Math.PI*(v+.5)/9,S=A(_,v%2?l.marble:l.red,.3,.33,.14,g*5.35+Math.cos(b)*.93,0,-.16);S.position.y=1.75+Math.sin(b)*1,S.rotation.z=b}A(_,l.stone,1.6,2.7,.06,g*5.35,0,-.62),A(_,l.black,.95,2.1,.06,g*5.35,.05,-.56);for(let v of[-1,1])A(_,l.black,.2,.1,.12,g*5.35+v*1.05,2.95-v*g*.12,-.14);A(_,l.red,1.5,.15,.5,g*5.35,0,-.05)}else c(_,g*5.35,-.1,.78,1.75,.6,13),d(_,g*5.35,.78,1.75,-.42);for(let v=0;v<5;v++)K(_,l.star,l.black,g*2.72,1.5+v*.5,0);let M=K(_,new kt(.34,.34,.06,32),w.deep,g*2.5,4.25,.02);M.rotation.x=Math.PI/2,o&&re(_,.6,.6,new Oe({transparent:!0,depthWrite:!1,map:me(128,128,v=>{v.textAlign="center",v.fillStyle="#f4efe0";let[b,S]=g<0?["GATE",o]:["\u0628\u0627\u0628","\u0660\u0661\u0662\u0663\u0664\u0665\u0666"[o]];v.font='700 30px "Instrument Sans",sans-serif',v.fillText(b,64,g<0?48:104),v.fillStyle="#e3b54e",v.font='700 58px "Instrument Sans",sans-serif',v.fillText(S,64,g<0?100:64)})}),g*2.5,4.25,.06);for(let v of[0,1.1,2.2]){let b=K(_,new He(.15,.022,6,20),l.black,g*2.55,5.85,.03);b.scale.x=.6,b.rotation.z=v}A(_,l.black,.5,.03,.03,g*2.75,5.84,.03)}re(_,4.1,.56,Je(s,'700 118px "Geeza Pro","Noto Kufi Arabic",sans-serif',"#1d1a18",1024,170),0,5.95,.02),re(_,3.5,.34,Je(r,'700 96px "Instrument Sans",sans-serif',"#1d1a18",1024,110),0,5.52,.02)}for(let h of[-1,1])A(a,l.stone,.5,6.3,4.2,h*3.05,0,0);for(let h=0;h<4;h++)A(a,l.cap,17+h*.7,.15,6.4+h*.7,0,-.15*h-.14,0);for(let[h,u,_]of[[6.3,.1,.12],[6.4,.14,.2],[6.54,.14,.32],[6.68,.14,.46],[6.82,.1,.54]])A(a,l.cap,6.6+_*2,u,5+_*2,0,h,0);let f=2.4;mi(a,w.gold,f,0,6.9,0,.98);for(let h=0;h<18;h++){let u=K(a,new He(f,.035,5,18,Math.PI/2),l.rib,0,6.9,0,h*Math.PI/9);u.scale.y=.98}}function y0(i,[t,e],n,s){let r=new Gt;r.position.set(t,0,e),r.rotation.y=n,i.add(r);let o=Z("#ffffff",{map:me(512,256,(S,y,T)=>{S.fillStyle="#8d7361",S.fillRect(0,0,y,T);for(let P=0;P<22;P++)for(let C=-1;C<12;C++)S.fillStyle=["#a9745a","#b98d72","#c9ad90","#96705c","#d3c0a6","#a5826a"][Math.floor(ht()*6)],S.fillRect(C*46+P%3*15+1,P*11.7+1,44,10)},[1.6,1.2])}),a=Z("#9ed9e2"),l=Z("#13a07c"),c=Z("#9a4a38"),p=Z("#a08a68"),d=(S,y,T,P,C=0)=>{let I=new zt,F=[[0,0],[0,1.22],[.16,1.1],[.75,.52],[.75,.4],[.95,.4],[.95,.28],[y/2-.62,.28],[y/2-.62,.42],[y/2-.42,.42],[y/2-.42,.62],[y/2,.62]];F.forEach((k,E)=>E?I.lineTo(...k):I.moveTo(...k)),[...F].reverse().forEach(([k,E])=>I.lineTo(y-k,E)),I.closePath(),K(S,he(I,.28),w.white,P,T,-.28-C)},f=(S,y,T,P,C=.33)=>{let I=K(S,new kt(C,C,.07,26),l,T,P,.04);I.rotation.x=Math.PI/2;for(let F of[-1,1]){let k=K(S,new He(C*.2,.028,6,14),w.plainWhite,T,P,.09);k.scale.set(1,3.1,1),k.rotation.z=F*Math.PI/4}for(let F=0;F<2;F++){let k=A(S,w.plainWhite,.03,C*1.7,.02,0,0,0);k.position.set(T,P,.09),k.rotation.z=F*Math.PI/2}},h=(S,y,T,P,C,I)=>{let F=new Jt(y,T,P),k=F.attributes.position;for(let E=0;E<k.count;E++)k.getY(E)<0&&(k.setX(E,k.getX(E)+Math.sign(k.getX(E))*.28),k.setZ(E,k.getZ(E)+Math.sign(k.getZ(E))*.28));F.computeVertexNormals(),K(S,F,o,C,T/2,I)},u=6,_=7.25,g=4.5,m=3.5,x=5.3,M=.2,v=g/2+M-x/2,b=S=>S<0?4.33:4.7;for(let[S,y]of[[g/2,0],[-g/2,Math.PI]]){let T=new Gt;T.position.z=S,T.rotation.y=y,r.add(T);let P=(E,N)=>N>0?[[1.5+E,0],[1.22+E,2.4],[1+E,4.95]]:[[-1-E,4.95],[-1.22-E,2.4],[-1.5-E,0]],C=(E,N)=>{let z=new E,D=P(N,1),U=P(N,-1);return z.moveTo(...D[0]),z.lineTo(...D[1]),z.lineTo(...D[2]),z.absarc(0,4.95,1+N,0,Math.PI,!1),z.lineTo(...U[1]),z.lineTo(...U[2]),z.closePath(),z};al(T,u,_,.4,[C(De,0)],-.4,w.white,a),d(T,u,_,-u/2);let I=C(zt,.2);I.holes=[C(De,0)],K(T,he(I,.16),w.white,0,0,0);let F=C(zt,.32);F.holes=[C(De,.2)],K(T,he(F,.1),l,0,0,0);let k=[];for(let E=0;E<=16;E++){let N=E/16*Math.PI;k.push([Math.cos(N)*1.37,4.95+Math.sin(N)*1.37,N])}for(let E=1;E<9;E++)for(let N of[-1,1])k.push([N*(1.37+E*.025),4.95-E*.28,0]);for(let[E,N,z]of k){let D=A(T,l,.1,.14,.1,0,0,0);D.position.set(E,N,.05),D.rotation.z=z}{let E=new zt;[[-.22,6.05],[.22,6.05],[.5,6.82],[-.5,6.82]].forEach((D,U)=>U?E.lineTo(...D):E.moveTo(...D)),E.closePath(),K(T,he(E,.2),l,0,0,0);let N=new zt;[[-.17,5.85],[.17,5.85],[.27,6.45],[-.27,6.45]].forEach((D,U)=>U?N.lineTo(...D):N.moveTo(...D)),N.closePath(),K(T,he(N,.3),w.plainWhite,0,0,0);let z=new zt;[[-.5,6],[.5,6],[.95,6.66],[-.95,6.66]].forEach((D,U)=>U?z.lineTo(...D):z.moveTo(...D)),z.closePath(),K(T,new Fe(z),a,0,0,.02)}A(T,a,u+.02,.6,.04,0,6.65,0),A(T,l,u+.2,.12,.2,0,_-.08,.02);for(let E of[-1,1])A(T,l,u/2-.85,.12,.2,E*(u/4+.475),6.59,.02);re(T,2.5,.31,Je(s,'700 100px "Instrument Sans",sans-serif',"#3b3a30",1024,127),0,6.95,.05);for(let E of[-1,1])f(T,l,E*2.04,5.87);{let E=new Gt;E.position.z=-.25,T.add(E),A(E,a,2.2,1.2,.12,0,3.22,-.07),f(E,l,0,3.82,.32)}Nt(T,new Jt(.03,.42,.03),w.iron,le(13,E=>[(E-6)*.165,4.63,-.3])),A(T,w.iron,2.1,.05,.05,0,4.84,-.3);for(let E of[-1,1]){let N=new Gt,z=b(y?-E:E),D=E*(1.24-z/2),U=E*(3.04-z/2);N.position.set(E*(u/2+z/2),0,y?-(v-x/2)-g/2:M),T.add(N),al(N,z,m,.35,[$r(D,.46,1.95)],-.35,w.white,w.brick),d(N,z,m,-z/2),A(N,l,z+.16,.1,.16,0,m-.06,.02);for(let[O,V]of[[-z/2,D-.66],[D+.66,z/2]])h(N,V-O,2.25,.24,(O+V)/2,.03),A(N,l,V-O+.1,.1,.4,(O+V)/2,2.25,.08);let W=K(N,new He(.58,.09,6,18,Math.PI),l,D,1.95,.2);W.castShadow=!1;for(let O=0;O<=8;O++){let V=O/8*Math.PI,ft=A(N,l,.1,.12,.14,0,0,0);ft.position.set(D+Math.cos(V)*.7,1.95+Math.sin(V)*.7,.2),ft.rotation.z=V}A(N,l,.24,.32,.2,D,2.58,.16);for(let O of[-.58,.58])A(N,l,.16,1.95,.34,D+O,0,.08);{let O=[];for(let V=0;V<4;V++)O.push([D-.36+V*.24,1.15,-.2,.03,2.3,.03]);for(let V=0;V<9;V++)O.push([D,.14+V*.27,-.2,.84,.03,.03]);Nt(N,new Jt(1,1,1),w.iron,O);for(let V=0;V<4;V++)for(let ft of[-.21,.21]){let vt=K(N,new He(.15,.018,4,8),w.iron,D+ft,.35+V*.5,-.18);vt.castShadow=!1}}A(N,w.plainWhite,.62,.72,.1,U,1.57,.2),A(N,w.glass,.46,.56,.06,U,1.65,.23);{let O=A(N,w.plainWhite,.5,.4,.03,U,1.77,.36);O.rotation.x=-.5}for(let O of[-1.6,1.6])A(N,w.slot,.12,.2,.14,O,2.75,.06);A(N,c,1.2,1,1.1,D+E*.1-E*.1,0,1.05),A(N,p,1.25,.06,1.15,D,1,1.05);for(let O=0;O<4;O++)A(N,c,.42,.8-O*.2,1,D-E*(.8+O*.3),0,1.05);A(N,c,2.2,.36,.7,E*(z/2-1.15),0,.85),A(N,p,2.3,.06,.8,E*(z/2-1.15),.36,.85)}}for(let S of[-1,1]){let y=new Gt;y.position.set(S*u/2,0,0),y.rotation.y=S*Math.PI/2,r.add(y),A(y,w.white,g-.6,_,.4,0,0,-.2),d(y,g-.04,_,-g/2+.02,.02),A(y,a,g,.6,.04,0,6.65,0);for(let I of[6.59,_-.08])A(y,l,g+.16,.12,.2,0,I,.02);f(y,l,0,5.7);let T=b(S),P=new Gt;P.position.set(S*(u/2+T),0,v),P.rotation.y=S*Math.PI/2,r.add(P),A(P,w.white,x-.4,m,.35,0,0,-.18),d(P,x-.04,m,-x/2+.02,.02),A(P,l,x+.1,.1,.16,0,m-.06,.02),A(P,l,x+.1,.1,.34,0,2.25,.06),A(P,c,x-.5,2.1,.2,0,0,.02);for(let I of[-.6,.6])A(P,w.plainWhite,.4,1.3,.1,I,.7,.12),A(P,w.glass,.26,1.12,.06,I,.8,.16);A(r,w.slab,T-.3,.15,x-.4,S*(u/2+T/2),m-.1,v),A(r,Z("#6d4436"),.1,1.9,g-.8,S*1.55,0,0),A(r,w.yellow,.08,1.5,g-.8,S*1.56,1.9,0);let C=new Gt;C.position.set(S*1.48,0,.6),C.rotation.y=S>0?Math.PI/2-.2:Math.PI/2+.2,r.add(C),Nt(C,new Jt(1,1,1),w.iron,[...le(8,I=>[.1+I*.2,1.3,0,.04,2.6,.04]),...le(10,I=>[.8,.1+I*.28,0,1.5,.04,.04])])}A(r,w.slab,u-.4,.2,g-.4,0,_-.2,0),A(r,w.slab,3.2,.14,g-.5,0,3.22,0),K(r,new kt(1.05,1.05,.9,28),w.white,0,_+.4,0),mi(r,w.dome,1.05,0,_+.82,0,1)}function b3(i){let[t,e]=mt(641,953),n=new Gt;n.position.set(t,0,e),n.rotation.y=Math.PI+.314,i.add(n);let s=[[0,3.8],[1.4,3.7],[2.7,3.22],[5.25,2.465],[6.84,1.81],[7.93,1.445],[8.3,1.2]],r=[[4.2,0],[4.28,2.26],[4.93,4.67],[4.6,4.66],[4.4,4.33],[4.08,4.1],[3.7,4.05],[3.32,4.12],[3.1,4.3],[2.95,4.6],[1.19,9.4],[1.12,10.14],[.91,10.14],[.74,9.72],[.58,9.5]],o=u=>{let _=Math.max(s.findIndex(x=>x[0]>=u),1),[g,m]=[s[_-1],s[_]];return g[1]+(m[1]-g[1])*(u-g[0])/(m[0]-g[0])},a=(u,_)=>[u,...le(27,m=>.3*(m+1)).filter(m=>m>u+.05&&m<8.25),8.3].map(m=>[o(m)-.165*_,m]),l=(u,_,g,m)=>{let[x,M]=_.at(-1);u.quadraticCurveTo(g*x*.62,m,0,m),u.quadraticCurveTo(-g*x*.62,m,-g*x,M)};{let u=new zt,_=a(0,0);r.forEach((g,m)=>m?u.lineTo(...g):u.moveTo(...g)),[...r].reverse().forEach(([g,m])=>u.lineTo(-g,m)),_.forEach(([g,m])=>u.lineTo(-g,m)),l(u,_,-1,9.12),[..._].reverse().slice(1).forEach(([g,m])=>u.lineTo(g,m)),u.closePath();for(let g of[-1,1]){let m=new De;[[3.9,2.6],[4.02,2.68],[4.17,3.2],[4.19,3.42],[4.05,3.62],[3.86,3.67],[3.66,3.6],[3.57,3.45],[3.6,3.2],[3.8,2.68]].forEach(([M,v],b)=>b?m.lineTo(g*M,v):m.moveTo(g*M,v)),m.closePath(),u.holes.push(m)}K(n,he(u,.84),w.white,0,0,-.42)}[[5.25,.68],[6.84,.52],[7.93,.36]].forEach(([u,_],g)=>{let m=new zt,x=a(u,0).map(([v,b])=>[v+.05,b]),M=a(u,g+1);x.forEach(([v,b],S)=>S?m.lineTo(v,b):m.moveTo(v,b)),l(m,x,1,9.17),[...x].reverse().slice(1).forEach(([v,b])=>m.lineTo(-v,b)),M.forEach(([v,b])=>m.lineTo(-v,b)),l(m,M,-1,9.12-.19*(g+1)),[...M].reverse().slice(1).forEach(([v,b])=>m.lineTo(v,b)),m.closePath(),K(n,he(m,_),w.white,0,0,-_/2)});for(let[u,_]of[["KOFAR",-1],["SHITTA",1]])for(let g of[1,-1]){let m=new Gt;m.rotation.y=g>0?0:Math.PI,n.add(m),re(m,2.75,.56,Je(u,'800 116px "Instrument Sans",sans-serif',"#12966f",600,122),_*1.66,7.75,.435).rotation.z=-_*1.2}for(let u of[.43,-.43]){let _=K(n,new kt(.035,.035,.02,12),w.slot,0,9.3,u);_.rotation.x=Math.PI/2}let c=Z("#ffffff",{roughness:.7,map:Ve("#4f7f96","120,60,40",60,.3)}),p=Z("#ffffff",{roughness:.75,map:Ve("#426a80","130,62,38",70,.35)}),d=Z("#ffffff",{roughness:.8,map:Ve("#cfc8bd","120,70,45",30,.4)}),f=2.7,h=(u,_,g,m,x,M=d,v=0)=>{let b=Math.hypot(g-u,m-_),S=K(n,new kt(x,x,b,5),M,(u+g)/2,(_+m)/2,v);S.rotation.z=Math.atan2(u-g,m-_)};{let u=new zt;[[-3.75,.12],[3.75,.12],[3.7,1.45],[3.2,f],[-3.2,f],[-3.7,1.45]].forEach((_,g)=>g?u.lineTo(..._):u.moveTo(..._)),u.closePath(),K(n,he(u,.05),c,0,0,-.025)}for(let u of[.05,-.05]){for(let[_,g]of[[2.62,3.2],[2.38,3.3],[2.12,3.4],[.2,3.6]])A(n,p,g*2,.07,.06,0,_,u);for(let _ of[-1,1]){for(let g=0;g<10;g++)A(n,p,.04,1.95,.05,_*(.2+g*.36),.2,u);for(let g of[.75,2.15,3.2]){A(n,p,.5,.05,.06,_*g,1.05,u),A(n,p,.5,.05,.06,_*g,1.5,u);for(let m=-1;m<2;m++)h(_*g-.2+m*.08,1.07,_*g+.2+m*.08,1.5,.012,p,u*1.3),h(_*g+.2+m*.08,1.07,_*g-.2+m*.08,1.5,.012,p,u*1.3);h(_*g,1.05,_*g-.3,.22,.022,p,u),h(_*g,1.05,_*g+.3,.22,.022,p,u)}}}for(let u of[-.05,.05])A(n,d,.06,5.2,.07,u,0,0);{let u=new zt;u.moveTo(-.14,5.22),u.lineTo(.1,5.22),u.lineTo(.04,5.58),u.closePath(),K(n,he(u,.06),d,0,0,-.03)}for(let u of[-1,1]){h(0,5,u*2.1,4.98,.03),h(u*2.1,4.98,u*3.17,f,.03);for(let _=1;_<18;_++)h(.04*u,f,u*2.1*_/18,4.99,.013);for(let _=0;_<19;_++)h(.04*u,f,u*(2.1+1.07*_/19),4.98-2.28*_/19,.013);for(let _=0;_<7;_++)K(n,new He(.11,.01,4,14,4.6),d,u*(.28+_*.28),5.11,0)}}function T3(i){let t=Z("#22ab90",{roughness:.6}),e=Z("#ffffff",{roughness:.9,map:Ve("#eeeef0","110,100,110",40,.3)}),n=(M,v,b=0)=>Z("#ffffff",{roughness:.9,map:me(Math.round(M*90),Math.round(v*90),(S,y,T)=>{S.fillStyle="#eeeef0",S.fillRect(0,0,y,T),S.strokeStyle="#14916e",S.lineWidth=6;for(let P=0,C=T;C>0;P++,C-=33){S.beginPath(),S.moveTo(0,C),S.lineTo(y,C+ht()*3-1.5);for(let I=P%2*34+b;I<y;I+=68)S.moveTo(I,C),S.lineTo(I+ht()*3-1.5,C-33);S.stroke()}})}),s=0,r=(M,v,b,S=.75,y=!0)=>{let[T,P]=Pe(i,M,v);return b+=.006*s++,A(T,e,P,b,.3,P/2,0,-.15),y&&A(T,t,P+.06,.09,.38,P/2,b,-.15),S&&A(T,t,P,S,.02,P/2,0,.01),[T,P]},o=mt(603,893),a=mt(622,942),l=mt(593,895),c=mt(628,958.5),p=mt(570,902),d=mt(612,945),f=mt(618,962);r(a,o,2.75),r(o,l,2.75),r(l,d,2.75);{let M=qc([o,a,mt(612,946),l]),v=K(i,he(M,.1),w.slab,0,2.6,0);v.rotation.x=-Math.PI/2}{let[M,v]=Pe(i,c,a);A(M,e,v,2.6,.3,v/2,0,-.15),re(M,v,2.6,n(v,2.6),v/2,1.3,.02),A(M,w.grey,v*.8,.06,1.4,v/2,2.62,.3).rotation.x=.16,r(d,f,2.6,0),ji(i,w.slab,w.slab,[[612,945],[622,942],[628,958.5],[618,962]].map(b=>mt(...b)),2.5)}{let[M,v]=r(l,p,3.2,.7);A(M,t,1.15,2.35,.06,v*.3,0,.03),A(M,t,.5,3.4,.42,v,0,-.15);let[b,S]=Pe(i,p,mt(556,909));A(b,e,S,3,.3,S/2,0,-.15),re(b,S,3,n(S,3),S/2,1.5,.02)}{let M=mt(638,902),v=mt(653,948),[b,S]=Pe(i,v,M);{let y=b;A(y,e,S,2.1,.3,S/2,0,-.15);let T=new zt;T.moveTo(0,0);for(let P=0;P<S-.3;P+=.78)T.lineTo(P+.02,.2),T.lineTo(P+.14,.62),T.lineTo(P+.27,.2),T.quadraticCurveTo(P+.5,.05,P+.78,.18);T.lineTo(S,0),T.closePath(),K(y,he(T,.1),e,0,2.1,-.3),Nt(y,new kt(.22,.22,.75,10),w.grey,le(Math.floor(S/1.55),P=>[.9+P*1.55,2.2,.28]))}}let h=1.8,u=5.6,_=4.7,[g,m]=mt(578,922.5),x=new Gt;x.position.set(g,0,m),x.rotation.y=Math.PI+.36,i.add(x),A(x,e,u,_,u,0,0,0),A(x,e,u+.16,.12,u+.16,0,_-.05,0),A(x,e,u+.04,.4,u+.04,0,_,0);for(let M=0;M<4;M++){let v=new Gt;v.rotation.y=M*Math.PI/2,x.add(v),M&&re(v,2.3,_-.1,n(2.3,_-.1),0,(_-.1)/2,u/2+.015);for(let S of[-1,1]){let y=u/2-1.15;re(v,y,_-.1,n(y,_-.1,S*9),S*(1.15+y/2),(_-.1)/2,u/2+.015);let T=A(v,e,.5,_+.2,.2,S*(u/2-.3),0,u/2+.05);T.castShadow=!0,re(v,.5,_-.1,n(.5,_-.1),S*(u/2-.3),(_-.1)/2,u/2+.16)}let b=new zt;b.moveTo(-.24,0),b.lineTo(.24,0),b.lineTo(.24,.25),b.quadraticCurveTo(.16,.55,0,.62),b.quadraticCurveTo(-.16,.55,-.24,.25),b.closePath();for(let S of[-1,1])K(v,he(b,.25),e,S*(u/2-.32),_+.35,u/2-.25)}K(x,new kt(h,h,.5,36),t,0,_+.55,0),mi(x,t,h,0,_+.78,0,.82);{let M=new zt,v=1.05,b=u/2+.02;M.moveTo(-v,0),M.lineTo(-v,2.75),M.lineTo(v,2.75),M.lineTo(v,0),M.closePath(),K(x,new Fe(M),t,0,0,b);let S=new zt;[[-.62,0],[-.62,1.95],[-.5,1.98],[-.48,2.1],[-.34,2.14],[-.3,2.3],[.3,2.3],[.34,2.14],[.48,2.1],[.5,1.98],[.62,1.95],[.62,0]].forEach((y,T)=>T?S.lineTo(...y):S.moveTo(...y)),S.closePath(),K(x,new Fe(S),w.dark,0,0,b+.01),A(x,e,2.1,1.6,.06,0,2.75,u/2),re(x,1.75,1.35,new Oe({roughness:.9,map:me(700,540,(y,T,P)=>{y.fillStyle="#eeeef0",y.fillRect(0,0,T,P),y.strokeStyle="#14916e",y.lineWidth=9,y.beginPath(),y.moveTo(12,P-12),y.lineTo(20,110),y.lineTo(T*.5,14),y.lineTo(T-14,60),y.lineTo(T-20,P-12),y.closePath(),y.stroke(),y.fillStyle="#14916e",y.textAlign="center",y.textBaseline="middle",y.direction="rtl",y.font='600 74px "Geeza Pro","Noto Naskh Arabic",serif',["\u0628\u0646\u064A \u0627\u0644\u0645\u0633\u062C\u062F","\u0623\u0645\u064A\u0631 \u0627\u0644\u0648\u0631\u0646 \u0641\u064A \u0634\u0647\u0631","\u0627\u0644\u0644\u0647 \u062C\u0645\u0627\u062F \u0627\u0644\u0622\u062E\u0631","\u0647\u062C\u0631\u0629 \u0633\u0646\u0629 \u0661\u0663\u0665\u0661"].forEach((C,I)=>y.fillText(C,T/2,138+I*108,T*.8))})}),0,3.5,u/2+.07)}}function w3(i){let[e]=Pe(i,mt(566,1056,6.8),mt(535,1094,6.8)),n=12.6,s=18.5,r=Z("#ffffff",{map:Ve("#c99f92","110,70,60",30,.1)}),o=Z("#9c655b"),a=Z("#d9bfa4"),l=(u,_,g,m)=>{for(let M of[-1,1]){let v=K(u,new He(m*.27,.07,6,24),w.plainWhite,_,g,.1);v.scale.set(1,2.9,.5),v.rotation.z=M*Math.PI/4}let x=new zt;for(let[M,v]of[[1,x],[.88,x.holes]]){let b=v===x?x:new De;for(let S=0;S<4;S++){let y=S*Math.PI/2,T=y+Math.PI/2;S||b.moveTo(Math.cos(y)*m*M,Math.sin(y)*m*M),b.quadraticCurveTo(Math.cos(y+Math.PI/4)*m*.36*M,Math.sin(y+Math.PI/4)*m*.36*M,Math.cos(T)*m*M,Math.sin(T)*m*M)}v!==x&&v.push(b)}K(u,new Fe(x),w.plainWhite,_,g,.09)};A(e,r,n,6.2,s,n/2,0,-s/2),A(e,o,n+.04,1.4,s+.04,n/2,6.2,-s/2),A(e,r,n+.12,.12,s+.12,n/2,6.16,-s/2),A(e,r,n/2,.1,.14,n*.3,6.72,0),A(e,r,n*.39,.1,.14,n*.8,6.98,0);let c=(u,_,g=_/2)=>{let m=new zt;[[0,0],[0,.85],[.25,.85],[.3,.62],[.52,.6],[.95,0],[g-.65,0],[g-.25,.6],[g+.25,.6],[g+.65,0],[_-.95,0],[_-.52,.6],[_-.3,.62],[_-.25,.85],[_,.85],[_,0],[_,-.2],[0,-.2]].forEach((M,v)=>v?m.lineTo(...M):m.moveTo(...M)),m.closePath(),K(u,he(m,.25),o,0,7.6,-.25)};c(e,n,7.83);let p=new Gt;p.position.x=n,p.rotation.y=Math.PI/2,e.add(p);for(let u=0;u<3;u++){let _=new Gt;_.position.x=u*s/3,p.add(_),c(_,s/3),A(_,w.slot,s/3-1.4,2.6,.06,s/6,3.2,0),Nt(_,new Jt(.03,.9,.03),w.iron,le(14,g=>[.9+g*.25,3.7,.1])),A(_,r,.5,6,.5,.25,0,.2)}A(e,o,3.5,3.3,.08,4.1,2.9,0);{let u=new zt;u.moveTo(-1.5,0),u.lineTo(1.5,0),u.lineTo(1.5,.6),u.quadraticCurveTo(1.3,1.9,0,2.6),u.quadraticCurveTo(-1.3,1.9,-1.5,.6),u.closePath(),K(e,new Fe(u),w.slot,4.1,3.45,.06);for(let _ of[-.5,.15,.85])A(e,w.plainWhite,.5,1.5,.03,4.1+_,4.1,.06),A(e,w.glass,.4,1.4,.03,4.1+_,4.15,.08);Nt(e,new Jt(.03,1.1,.03),w.iron,le(22,_=>[2.65+_*.138,4,.14])),A(e,w.iron,3,.05,.05,4.1,4.55,.14)}A(e,w.slot,3.4,2.4,.06,4.1,.1,0),A(e,Z("#0f5d4b"),3.65,2.44,.1,9.95,3.86,0),l(e,9.95,5.08,1.08),re(e,4.6,.36,Je("MUHAMMADU BEERE ABDULSALAM",'800 92px "Instrument Sans",sans-serif',"#d9dade",1024,80),4.3,6.42,.06);let d=new Gt;d.position.set(10.07,0,3.9),d.scale.set(.94,.91,1),e.add(d);let f=new zt;f.moveTo(-2.6,0),f.lineTo(-2.6,3.9),f.lineTo(2.6,3.9),f.lineTo(2.6,0),f.lineTo(2.1,0),f.lineTo(2.1,2.5),f.quadraticCurveTo(0,3.5,-2.1,2.5),f.lineTo(-2.1,0),f.closePath(),K(d,he(f,.5),a,0,0,-.25);let h=new zt;h.moveTo(-2.35,2.2),h.lineTo(-2.35,2.95),h.lineTo(-2.1,2.85),h.quadraticCurveTo(0,3.55,2.1,2.85),h.lineTo(2.35,2.95),h.lineTo(2.35,2.2),h.lineTo(2.1,2.4),h.quadraticCurveTo(0,3.25,-2.1,2.4),h.closePath(),K(d,he(h,.66),o,0,0,-.33),A(d,a,5.5,.1,.7,0,3.9,0);for(let u of[-2,2])K(d,new kt(.05,.08,.14,8),w.plainWhite,u,4.07,0),K(d,new Ge(.13,12,8),w.plainWhite,u,4.25,0);re(d,3.9,.39,Je("KOFAR DAUDU B\u1EB8\u1EB8R\u1EB8",'800 104px "Instrument Sans",sans-serif',"#2a2422",1200,120),0,3.62,.27)}function S0(i,t){let e=new Se,n=[];for(let s=0;s<26;s++){let r=s*2.4,o=Math.cos(r),a=Math.sin(r),l=1.5-s/26*1.7,c=(d,f,h)=>[o*d-a*h,f,a*d+o*h],p=d=>[2.7*d,l*d*1.25-1.9*d*d];for(let d=0;d<5;d++){let[f,h]=p(d/5),[u,_]=p((d+1)/5);n.push(...c(f,h,-.03),...c(u,_,0),...c(f,h,.03))}for(let d=1;d<19;d++){let f=d/19,[h,u]=p(f),[_,g]=p(Math.min(f+.05,1)),m=.62*Math.sin(Math.PI*(f*.8+.14));for(let x of[-1,1])n.push(...c(h,u,0),...c(_,g,0),...c(h+.26,u-.16-f*.3,x*m))}}e.setAttribute("position",new $t(n,3)),e.computeVertexNormals(),Nt(i,new kt(.2,.3,1,9).translate(0,.5,0),w.trunk,t.map(([s,r,o])=>[s,0,r,1,o,1])),Nt(i,e,Z("#5b7f3c",{side:Re}),t.map(([s,r,o],a)=>[s,o,r,1,1,1,a]))}function Qi(i,t,e="#5d8c34"){let n=[];for(let o=0;o<170;o++){let a=1-2*(o+.5)/170,l=Math.sqrt(1-a*a),c=o*2.39996,p=[Math.cos(c)*l,a,Math.sin(c)*l],d=.9+ht()*.28,f=()=>(ht()-.5)*.34,h=p.map(u=>u*d);n.push(h[0]+f(),h[1]+f(),h[2]+f(),h[0]+f(),h[1]+f(),h[2]+f(),h[0]+f(),h[1]+f(),h[2]+f())}let r=new Se;r.setAttribute("position",new $t(n,3)),r.computeVertexNormals(),Nt(i,new Ge(.92,9,6),w.hedge,t),Nt(i,r,Z(e,{side:Re}),t)}function E3(i,t){let e=r=>{let o=[];for(let l=0;l<(r?22:26);l++){let c=l*2.4,p=Math.cos(c),d=Math.sin(c),f=r?-1.32-l%3*.11:1.35-l/24*1.65,h=r?.55+l%4*.16:.95+l%4*.08,u=r?1.55:1.25,_=Math.cos(f),g=Math.sin(f),m=r?.35:.75,x=(v,b,S=0)=>[p*(_*v)-d*b,g*v-S,d*(_*v)+p*b],M=18;o.push(...x(0,-.02),...x(h,0),...x(0,.02));for(let v=0;v<M;v++){let b=(v/(M-1)-.5)*(r?.95:3.7),S=.085,y=P=>{let C=h+Math.cos(P)*.62*u,I=Math.sin(P)*.62*u;return[...x(C,I,v%2*.04*m)]},T=P=>{let C=h+Math.cos(P)*u,I=Math.sin(P)*u;return x(C,I,.14+Math.abs(P)*.05)};o.push(...x(h,0),...y(b-S),...y(b+S),...y(b-S),...T(b),...y(b+S))}}let a=new Se;return a.setAttribute("position",new $t(o,3)),a.computeVertexNormals(),a},n=e(!1),s=e(!0);for(let[r,o,a,l]of t){let c=new Gt;c.position.set(r,0,o),c.rotation.z=-l,i.add(c),K(c,new kt(.14,.2,a,10),Z("#ab9278"),0,a/2,0),K(c,new kt(.34,.16,.9,10),w.trunk,0,a-.2,0),K(c,n,Z("#5c8a45",{side:Re}),0,a,0),K(c,s,Z("#a9825a",{side:Re}),0,a-.1,0)}}function A3(i,t){let e=Z("#ffffff",{map:Ve("#8c9c44","190,140,95",0,.12)}),n=[];for(let o of t){let a=o.map(d=>mt(...d));en(i,e,a,.045);let l=a.map(d=>d[0]),c=a.map(d=>d[1]),p=1500;for(let d=0;d<p;d++){let f=Math.min(...l)+ht()*(Math.max(...l)-Math.min(...l)),h=Math.min(...c)+ht()*(Math.max(...c)-Math.min(...c));R3([f,h],a)&&n.push([f,.1,h,.7+ht(),.3+ht()*.8,.7+ht(),d])}}let s=new Se,r=[];for(let o=0;o<9;o++){let a=o*2.4,l=Math.cos(a),c=Math.sin(a);r.push(l*.05-c*.03,-.12,c*.05+l*.03,l*.05+c*.03,-.12,c*.05-l*.03,l*.28,.16+o%3*.06,c*.28)}s.setAttribute("position",new $t(r,3)),s.computeVertexNormals(),Nt(i,s,Z("#86a53a",{side:Re}),n)}function Hc(i,t,e=0){let n=[],s=[];for(let[c,p,d,f]of t){s.push([c,f/2,p,d*.1+.05,f,d*.1+.05]);for(let h=0;h<16;h++){let u=h*2.4,_=d*Math.sqrt(h/16)*.82,g=d*(.3+ht()*.2);n.push([c+Math.cos(u)*_,f+d*(.1+ht()*.45),p+Math.sin(u)*_,g,g*.8,g,u])}}Nt(i,new kt(1,1.3,1,7),w.trunk,s);let r=Nt(i,(()=>{let c=new Ge(1,11,8),p=c.attributes.position;for(let d=0;d<p.count;d++){let f=.86+.28*Math.abs(Math.sin(p.getX(d)*9+p.getY(d)*7)*Math.cos(p.getZ(d)*8));p.setXYZ(d,p.getX(d)*f,p.getY(d)*f,p.getZ(d)*f)}return c.computeVertexNormals(),c})(),Z("#ffffff"),n),o=new te;if(n.forEach((c,p)=>r.setColorAt(p,o.set(["#47702f","#557f38","#3d6329","#658a40"][p%4]))),e){let c=[];n.forEach(([p,d,f,h],u)=>{if(t[Math.floor(u/16)][2]<e)for(let _=0;_<30;_++){let g=nn(u*30+_)*1.5-.5,m=nn(u*30+_+.5)*6.28,x=Math.sqrt(1-Math.min(g*g,1));c.push([p+Math.cos(m)*x*h*1.04,d+g*h*.84,f+Math.sin(m)*x*h*1.04,.03+nn(u+_*3.7)*.03])}}),Nt(i,new Ge(1,6,4),Z("#f6efdc"),c).castShadow=!1}let a=n.map((c,p)=>[c,p]).filter(([c])=>Math.hypot(c[0]-95,c[2]-80)<195);if(!a.length)return;let l=Nt(i,b0(),w.leaves,a.map(([c])=>c));l.userData.web=!0,l.castShadow=!1,a.forEach(([,c],p)=>l.setColorAt(p,o.set(["#6f9a48","#7fae57","#5f8a40","#93b860"][c%4])))}var qr;function b0(){if(qr)return qr;let i=[],t=[],e=[],n=54,s=new H,r=new H,o=new H;for(let a=0;a<n;a++){let l=1-2*(a+.5)/n,c=Math.sqrt(1-l*l),p=a*2.39996;s.set(Math.cos(p)*c,l,Math.sin(p)*c),r.set(ht()-.5,ht()-.5,ht()-.5).cross(s).normalize(),o.crossVectors(s,r).addScaledVector(s,.5-ht()).normalize();let d=.34+ht()*.16,f=.93+ht()*.14,h=(u,_)=>[s.x*f+(r.x*u+o.x*_)*d,s.y*f+(r.y*u+o.y*_)*d,s.z*f+(r.z*u+o.z*_)*d];for(let[u,_]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])i.push(...h(u,_)),t.push(s.x,s.y,s.z),e.push((u+1)/2,(_+1)/2)}qr=new Se;for(let[a,l,c]of[["position",i,3],["normal",t,3],["uv",e,2]])qr.setAttribute(a,new $t(l,c));return qr}var R3=([i,t],e)=>{let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[o,a]=e[s],[l,c]=e[r];a>t!=c>t&&i<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n};var an=i=>i.map(t=>mt(...t));function sl(i,t,e,n,s){let r=[],o=[];return e.forEach(([a,l],c)=>{let[p,d]=e[Math.max(c-1,0)],[f,h]=e[Math.min(c+1,e.length-1)],u=Math.hypot(f-p,h-d),_=-(h-d)/u*n/2,g=(f-p)/u*n/2;r.push([a+_,l+g]),o.unshift([a-_,l-g])}),en(i,t,[...r,...o],s)}var Bc=[[2,640],[0,612],[335,346],[345,378],[372,378],[395,352],[612,438],[600,560],[556,716],[470,742],[330,776],[150,812],[50,815],[48,770]],C3=[[205,852],[330,826],[430,806],[520,775],[585,850],[592,900],[545,985],[485,1062],[380,985],[240,940],[160,925]],P3=[[600,470],[700,480],[845,690],[850,900],[760,920],[600,925],[560,780]],I3=[[100,846],[250,832],[400,806],[500,768],[565,705],[602,610],[632,510]],Wc=[[[-260,20],[0,135],[250,300],[370,306],[560,362],[860,438],[1280,690],[1600,900]],[[-250,735],[0,527],[200,379],[290,316],[370,304]],[[905,450],[960,330],[1060,130],[1150,-60],[1190,-260]],[[-160,800],[0,850],[105,960],[150,1080],[155,1500]],[[150,985],[250,965],[350,1005],[480,1082],[560,1020],[640,975],[660,1080],[680,1450]]],Zc=.79,Zr=an([[654.5,534],[625.5,669],[609,776],[617,815],[646.4,885.3],[655,900],[840,930],[848,700],[700,692],[684,620],[684,534]]);function Ni(i,t){let e=1/0,n=!1;Zr.forEach(([r,o],a)=>{let[l,c]=Zr[(a+1)%Zr.length],p=l-r,d=c-o,f=Math.min(1,Math.max(0,((i-r)*p+(t-o)*d)/(p*p+d*d)));e=Math.min(e,Math.hypot(i-r-p*f,t-o-d*f)),o>t!=c>t&&i<r+(t-o)/d*p&&(n=!n)});let s=n?1:Math.min(1,Math.max(0,1-(e-2)/6.5));return Zc*s*s*(3-2*s)}function L3(i){let t=Zr.map(f=>f[0]),e=Zr.map(f=>f[1]),n=Math.min(...t)-10,s=Math.min(...e)-10,r=Math.ceil((Math.max(...t)+10-n)/1.2),o=Math.ceil((Math.max(...e)+10-s)/1.2),a=[],l=[],c=[];for(let f=0;f<=o;f++)for(let h=0;h<=r;h++){let u=n+h*1.2,_=s+f*1.2;a.push(u,Ni(u,_)+.015,_),l.push(u,-_)}let p=f=>a[f*3+1];for(let f=0;f<o;f++)for(let h=0;h<r;h++){let u=f*(r+1)+h,_=u+1,g=u+r+1,m=g+1;Math.max(p(u),p(_),p(g),p(m))>.03&&c.push(u,g,_,_,g,m)}let d=new Se;d.setAttribute("position",new $t(a,3)),d.setAttribute("uv",new $t(l,2)),d.setIndex(c),d.computeVertexNormals(),K(i,d,w.forecourt).castShadow=!1}function D3(i){let t=[[[700,288],[768,488],[515,568],[486,470]],[[753,202],[895,152],[930,250],[783,305]],[[793,345],[950,290],[990,415],[835,465]],[[938,75],[1030,45],[1082,193],[965,237]],[[1147,12],[1270,55],[1293,110],[1175,148]],[[868,530],[1008,490],[1040,610],[903,660]],[[912,690],[1062,640],[1086,718],[945,752]],[[1108,635],[1218,590],[1247,668],[1140,708]],[[1308,512],[1397,497],[1387,630],[1345,632]],[[568,652],[790,562],[863,755],[640,830]]].map(a=>a.map(([l,c])=>[(l-1207)*.1543,(c-358)*.1543])),e=Math.cos(.337),n=Math.sin(.337),s=a=>a.map(([l,c])=>[l*e+c*n,c*e-l*n]);t[3]=s([[-24.7,-57],[-9.6,-57],[-9.4,-34.7],[-28.8,-34.7]]),t[4]=s([[7,-60],[29,-46.7],[29.2,-34.9],[7,-34.9]]),t[8]=s([[24.4,35],[16.9,48.9],[9.3,49.8],[9.3,35]]);let r=[],o=[[],[]];for(let a of t){en(i,w.pink,a,.11);let l=a.reduce((f,h)=>f+h[0],0)/4,c=a.reduce((f,h)=>f+h[1],0)/4,p=(f,h,u)=>a.forEach((_,g)=>{let m=a[(g+1)%4],x=S=>[l+(S[0]-l)*f,c+(S[1]-c)*f],[M,v]=[x(_),x(m)],b=Math.hypot(v[0]-M[0],v[1]-M[1]);u(M,v,b,Math.atan2(M[1]-v[1],v[0]-M[0]),h)});for(let f of[.86,.8,.58,.5])p(f,.16,(h,u,_,g,m)=>r.push([(h[0]+u[0])/2,.118,(h[1]+u[1])/2,_+m,1,m,g]));let d=Math.min(...a.map(f=>Math.hypot(f[0]-l,f[1]-c)))*.2;for(let f of[0,Math.PI/4])for(let h=0;h<4;h++){let u=.337+f+h*Math.PI/2;r.push([l+Math.sin(u)*d,.119,c+Math.cos(u)*d,d*2,1,.14,u])}p(1,0,(f,h,u,_)=>{let g=Math.round(u/.55);for(let m=0;m<g;m++){let x=(m+.5)/g;o[m%2].push([f[0]+(h[0]-f[0])*x,.17,f[1]+(h[1]-f[1])*x,u/g,1,1,_])}})}Nt(i,new Jt(1,.012,1),Z("#ead5c6"),r).castShadow=!1,Nt(i,new Jt(1,.2,.2),Z("#e6d3a8"),o[0]),Nt(i,new Jt(1,.2,.2),Z("#70402f"),o[1])}function N3(i,t,e){let n=new Oe({roughness:.85,map:me(512,512,(v,b,S)=>{v.fillStyle="#9c7a4c",v.fillRect(0,0,b,S);for(let y=0;y<8;y++)for(let T=-1;T<5;T++)v.fillStyle=["#cba873","#c5a16b","#d0ae7a","#c8a56f"][(T*3+y*5+20)%4],v.fillRect(T*128+y%2*64+1.5,y*64+1.5,125,61)})}),s=new Oe({transparent:!0,alphaTest:.4,side:Re,roughness:.5,map:me(256,256,(v,b)=>{v.strokeStyle="#6d6a66",v.lineWidth=12,v.strokeRect(6,6,b-12,b-12),v.lineWidth=9;let S=(...y)=>{v.beginPath(),v.moveTo(y[0],y[1]);for(let T=2;T<y.length;T+=2)v.lineTo(y[T],y[T+1]);v.stroke()};S(128,0,128,256),S(0,128,256,128),S(0,0,256,256),S(256,0,0,256),S(128,40,216,128,128,216,40,128,128,40),v.strokeRect(66,66,124,124),v.lineWidth=12,v.beginPath(),v.arc(128,128,14,0,7),v.stroke()})}),r=[],o=[],a=[],l=[],c=[],p=[],d=[],f=[],h=[],u=[],_=[],g=[];for(let v of t)v.forEach((b,S)=>{if(!S)return;let y=v[S-1],T=Math.hypot(b[0]-y[0],b[1]-y[1]),P=Math.atan2(y[1]-b[1],b[0]-y[0]),C=Math.cos(P),I=Math.sin(P),F=Math.max(1,Math.round(T/8.2)),k=T/F,E=(N,z,D,U,W,O,V)=>{let ft=y[0]+C*z+I*D,vt=y[1]-I*z+C*D;e(ft,vt)&&N.push([ft,U+O/2,vt,W,O,V,P])};for(let N=0;N<F;N++){let z=N*k,D=k-.7-3.1,U=1.7;E(p,z+.35,U,0,.7,2.75,.6),E(d,z+.35,U-.31,.75,.16,1.8,.03),E(f,z+.35,U,2.75,.86,.13,.76),E(h,z+.35,U,2.88,1,1,1);for(let[W,O]of[[1.475,1.55],[k-.775,1.55]])E(l,z+W,U,0,O,.62,.3),E(a,z+W,U,.62,O,.5,.31),E(c,z+W,U,1.12,O,1.42,1);E(r,z+2.25+D/2,U,0,D,2.62,.36),E(o,z+2.25+D/2,U,2.62,D+.14,.12,.5);for(let W of[.62,.95])E(a,z+2.25+D/2,U,W,D+.01,.17,.38);for(let W=0;W<3;W++){let O=z+(W+.5)*k/3,V=k/3;E(u,O,.75,0,V,1.05,.85),E(_,O,0,0,V,.48,.3);for(let vt of[.6,1.2])E(g,O,0,vt,V,.04,.04);let ft=Math.round(V/.16);for(let vt=0;vt<ft;vt++)E(g,O+((vt+.5)/ft-.5)*V,0,.47,.022,.8,.022)}}});let m=new Jt(1,1,1),x=(v,b)=>Nt(i,m,v,b);x(n,[...r,...l,...p]),x(Z("#8a4434"),a),x(w.brick,[...o,...f]),x(Z("#7d3f30"),d),x(Z("#7d4034"),_),x(w.iron,g),x(w.hedge,u),Nt(i,new hi(1,1),s,c).castShadow=!1;let M=(v,b,S)=>Nt(i,v.translate(0,b-.5,0),S,h);M(new kt(.17,.1,.42,6),.42,Z("#4a433b",{roughness:.4})),M(new An(.21,.3,6),.78,w.dark),M(new kt(.03,.09,.22,8),.11,w.dark),M(new Ge(.035,8,6),.96,w.dark)}function zc(i,t,e){let s=t.map(u=>mt(...u,4.9)),r=Math.hypot(s[1][0]-s[0][0],s[1][1]-s[0][1]),o=3/r,a=(u,_)=>[_[0]+(u[0]-_[0])*o,_[1]+(u[1]-_[1])*o],l=a(s[0],s[1]),c=a(s[3],s[2]);ji(i,Hs(),w.slab,[s[0],l,c,s[3]],4.9-.06),ji(i,w.cream,w.slab,s,.12,4.9-.12),en(i,w.pink,s,.14);let p=(u,_,g,m)=>{let[x,M]=Pe(i,u,_),v=new zt;v.moveTo(0,0),v.lineTo(M,0),v.lineTo(M,4.9),v.lineTo(0,4.9),v.closePath(),v.holes=g(M).map(([b,S])=>$r(b,S,m)),K(x,he(v,.36),Hs(),0,0,-.36);for(let[b,S]of g(M))Vc(x,b,.02,S,m,S>.9?.34:.27,7,0,!1,w.trim);return[x,M]},[d,f]=p(s[2],s[1],u=>{let _=u/5*.345;return le(5,g=>[(g+.5)*u/5,_])},2.15);e&&(re(d,4.2,.62,Je("\u0645\u0643\u0627\u0646 \u0627\u0644\u0648\u0636\u0648\u0621 \u0644\u0644\u0631\u062C\u0627\u0644",'700 112px "Geeza Pro","Noto Naskh Arabic",serif',"#2a211c",1024,160),f/2,4.28,.05),re(d,3.4,.5,Je("MEN ABLUTION",'700 110px "Instrument Sans",sans-serif',"#2a211c",1024,150),f/2,3.72,.05)),p(s[1],l,u=>[[u/2,1]],2.35),p(c,s[2],u=>[[u/2,1]],2.35);let h=Z("#8d6f55");for(let[u,_]of[[l,s[0]],[s[3],c]]){let[g,m]=Pe(i,u,_),x=Math.floor((m-1)/1.75);for(let M=0;M<x;M++){let v=m/2+(M-(x-1)/2)*1.75;A(g,h,.74,2.2,.05,v,1.95,0),A(g,w.glass,.5,2.05,.04,v,2.02,.02),A(g,h,.84,.12,.14,v,4.12,.02)}}s.forEach((u,_)=>{let g=s[(_+1)%4],m=Math.hypot(g[0]-u[0],g[1]-u[1]),x=Math.atan2(u[1]-g[1],g[0]-u[0]);for(let[M,v,b]of[[0,.14,.36],[.14,.16,.56],[.3,.12,.74]])A(i,w.brick,m+b,v,b,(u[0]+g[0])/2,4.9+M,(u[1]+g[1])/2,x)})}function U3(i){let[e,n]=Pe(i,mt(594,468,7.2),mt(568,548,7.2)),s=Z("#96583a",{roughness:.7}),r=(c,p,d,f)=>{A(e,s,d+.36,f+.36,.1,c,p-.18,.02),A(e,s,d+.62,.16,.2,c,p+f+.1,.05),A(e,w.glass,d,f,.06,c,p,.06),A(e,w.slot,.05,f,.05,c,p,.09)};for(let[c,p]of[[.1,1.5],[.28,1.5],[.56,1.05],[.67,1.05],[.93,1.05]])r(c*n,4.5,p,1.35),c<.9&&r(c*n,1.15,p,1.35);A(e,w.brick,n,.22,.1,n/2,3.55,.02),re(e,n,.42,new Oe({roughness:.85,map:me(64,64,(c,p)=>{c.fillStyle="#e3c25f",c.fillRect(0,0,p,p),c.strokeStyle="#f4ead0",c.lineWidth=9,c.beginPath(),c.moveTo(0,12),c.lineTo(32,48),c.lineTo(64,12),c.stroke(),c.fillStyle="#f4ead0",c.fillRect(0,54,p,10)},[Math.round(n/.42),1])}),n/2,6.98,.03),re(e,2.5,.28,Je("\u0645\u0628\u0646\u0649 \u0627\u0644\u0625\u062F\u0627\u0631\u0629",'700 112px "Geeza Pro","Noto Naskh Arabic",serif',"#23201d",1024,150),n*.42,6.5,.04),re(e,2.5,.22,Je("ADMINISTRATIVE BLOCK",'800 84px "Instrument Sans",sans-serif',"#23201d",1024,110),n*.42,6.22,.04);let o=n*.74,a=Math.round(o/.3);Nt(e,new Jt(.04,1,.04),w.dark,le(a,c=>[c*o/a,.62,2.5]));for(let c of[.35,1])A(e,w.dark,o,.04,.04,o/2,c,2.5);for(let c=0,p=Math.round(o/.9);c<p;c++)A(e,c%2?w.cream:w.brick,o/p*.99,.2,.2,(c+.5)*o/p,.04,2.68);Qi(e,le(Math.round(o/.9),c=>[.5+c*.9,.45,1.75,.5+c*7%4*.04]));let l=n*.84;A(e,w.cream,3,.4,1.7,l,3.05,.85),A(e,w.brick,3.3,.2,2,l,3.45,.85);for(let c of[-1.2,.5,1.2])A(e,w.cream,.32,3.05,.32,l+c,0,1.45);A(e,w.slot,1.1,2.3,.05,l+.3,.1,.03),A(e,w.pink,3.4,.14,2,l,0,1);{let c=new Gt;c.position.set(-3.4,0,-2.2),e.add(c);let p=new zt;p.moveTo(-2,0),p.lineTo(2,0),p.lineTo(2,3.5),p.lineTo(-2,3.5),p.closePath(),K(c,he(p,3.2),Hs(),0,0,-1.6);for(let[d,f]of[[.15,3.45],[.4,3.6]])A(c,w.brick,4+d*2,.17,3.2+d*2,0,f,0);K(c,new Fe(new zt($r(.9,.5,2.1).getPoints())),w.slot,0,0,1.63),A(c,s,1.25,1.6,.08,-.8,1.1,1.62),A(c,w.glass,.95,1.3,.06,-.8,1.25,1.66)}}function F3(i){let t=en(i,w.ground,le(48,x=>[Math.cos(x/24*Math.PI)*780,Math.sin(x/24*Math.PI)*780]).reverse(),-.06);t.castShadow=!1,en(i,w.forecourt,an(P3),0),Wc.forEach((x,M)=>sl(i,w.road,an(x),M<2?15:M<4?11:6,.02+M*.002));for(let x of Wc.slice(0,2))sl(i,w.path,an(x),.9,.06);sl(i,w.road,an(I3),11,.03),en(i,w.earth,an(C3),.035),en(i,w.forecourt,an([[556,700],[628,690],[606,780],[640,900],[585,860],[520,772]]),.028),en(i,w.court,an(Bc),.08),D3(i);let e=an([[484,733],[570,616],[367,389],[166,478],[158,466],[24,599],[14,585],[8,808],[367,378],[364,352]]),n=(x,M)=>e.every(([v,b])=>Math.hypot(v-x,b-M)>8.2),s=an([[-9,598],[324,332]]),r=an([[398,342],[616,429]]);en(i,w.court,an([[0,612],[335,346],[328,337],[-5,603]]),.08),en(i,w.court,an([[395,352],[612,438],[615,433],[397,346]]),.08);for(let x of[s,r])sl(i,w.concrete,x.map(([M,v])=>[M-(x===s?1.4:-.6),v-1.9]),3,.05);N3(i,[s,r,an([...Bc.slice(6),Bc[0]])],n);let o=new Dn(an([[612,470],[590,600],[558,730],[480,758],[330,792],[160,828]]).map(x=>new H(x[0],0,x[1]))).getSpacedPoints(190),a=Nt(i,new Jt(.98,.2,.22),Z("#ffffff"),o.slice(1).map((x,M)=>[(x.x+o[M].x)/2,.12,(x.z+o[M].z)/2,1,1,1,Math.atan2(o[M].z-x.z,x.x-o[M].x)])),l=new te;for(let x=0;x<190;x++)a.setColorAt(x,l.set(x%2?"#22211f":"#f0efec"));zc(i,[[205,444],[262,396],[284,420],[228,468]],!0),zc(i,[[60,564],[122,514],[140,540],[82,588]]),zc(i,[[52,788],[130,788],[130,822],[52,822]]);for(let[x,M]of[[[[568,548],[594,468],[606,472],[584,552]],7.2],[[[-60,640],[2,650],[50,780],[20,800],[-60,810]],7.5]]){let v=x.map(b=>mt(...b,M));ji(i,Hs(),M>7.3?w.tealRoof:w.slab,v,M),v.forEach((b,S)=>{let y=v[(S+1)%v.length],T=Math.hypot(y[0]-b[0],y[1]-b[1]),P=Math.atan2(b[1]-y[1],y[0]-b[0]);A(i,w.brick,T+.5,.35,.5,(b[0]+y[0])/2,M,(b[1]+y[1])/2,P)})}U3(i);{let[x,M]=Pe(i,[-27,-54.5],[-33.3,-51.9]);A(x,w.slot,M,4.2,.35,M/2,3.6,0),A(x,Z("#1b1c20",{roughness:.45}),M-.12,4.08,.02,M/2,3.66,.19);for(let v of[.8,M/2,M-.8])A(x,w.greyRoof,.25,3.6,.25,v,0,0)}let[c,p]=mt(228,645,1.5);{let x=new Gt;x.position.set(c,0,p),x.rotation.y=.337,i.add(x);let M=Z("#ffffff",{map:me(512,32,(b,S,y)=>{b.fillStyle="#6e6a70",b.fillRect(0,0,S,y),b.fillStyle="#4a474d";for(let T=0;T<64;T++)b.fillRect(T*8,0,1.6,y)})}),v=(b,S,y,T,P,C=40)=>K(x,new kt(y,S,T,C).rotateY(Math.PI/C),b,0,P+T/2,0);v(w.pink,5,5,.12,.02),v(w.granite,3.9,3.9,.72,.1),v(w.granite,3.35,3.35,1.25,.1),v(w.slot,3.05,3.05,.03,1.33),v(w.greyRoof,2.35,2.35,.42,1.2,8),v(M,2.4,1,.62,1.62,8),v(w.greyRoof,.85,.85,.34,2.24,24);for(let b=0;b<4;b++){let S=new Gt;S.rotation.y=Math.PI/4+b*Math.PI/2,x.add(S),A(S,w.granite,.5,1.5,1.35,0,.1,3.55)}}let d=mt(172,738,3.5),f=new Gt;f.position.set(d[0],0,d[1]),f.rotation.y=.34,i.add(f);let h=new An(Math.SQRT1_2,1,4,1,!0).rotateY(Math.PI/4),u=5.4,_=5.6;for(let[x,M]of[[0,"#8c7068"],[1,"#e9e3d8"]])Nt(f,h,Z(M,{side:Re}),le(24,v=>[(v%6-2.5)*u,3.85,(Math.floor(v/6)-1.5)*_,u,.9,_]).filter((v,b)=>(b%6+Math.floor(b/6))%2===x));Nt(f,new kt(.06,.06,3.4),w.slot,le(35,x=>[(x%7-3)*u,1.7,(Math.floor(x/7)-2)*_])),[[484,741,.337-.1,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0630\u0648 \u0627\u0644\u0642\u0631\u0646\u064A\u0646 \u0627\u0644\u063A\u0645\u0628\u0631\u064A","SHEIKH SULU GAMBARI GATE",2],[570,624,Math.PI/2+.2,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0639\u0627\u0644\u0645","SHEIKH ALIMI GATE",1],[367,397,.05,"\u0628\u0627\u0628 \u0627\u0644\u062F\u0643\u062A\u0648\u0631 \u0623\u0628\u0648\u0628\u0643\u0631 \u0633\u0631\u0643\u064A","DR. ABUBAKAR SARAKI GATE",6],[168,487,.7,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0622\u062F\u0645 \u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0627\u0644\u0625\u0644\u0648\u0631\u064A","SHEIKH ADAM ABDULLAHI AL-ILORY GATE",5],[24,608,.7,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0645\u062D\u0645\u062F \u0643\u0645\u0627\u0644 \u0627\u0644\u062F\u064A\u0646","SHEIKH MOHAMMAD KAMALDEEN GATE",4],[8,815,Math.PI/2,"","",3]].forEach(([x,M,...v])=>S3(i,mt(x,M,7),...v)),y0(i,mt(126,862,8.6),Math.PI/2,"KOFAR SHEIKH ALIMI"),y0(i,mt(656,508,8),-.28,"KOFAR SHEIKH ABDULSALAMI"),b3(i),T3(i),S0(i,[[180,498,6],[240,542,6],[270,522,5.5],[288,462,6],[330,500,5],[350,494,5],[322,562,6.5],[350,662,6],[342,692,5.5],[332,720,5.5],[402,694,5],[420,688,5.5],[382,745,6],[490,418,6],[522,488,5],[520,466,5],[70,754,7],[160,664,5.5],[535,672,5],[505,678,4.5],[305,618,4.5]].map(([x,M,v])=>[...mt(x,M,4),v])),Hc(i,[[300,392,4,4],[318,400,4.6,4],[240,496,3.2,2.6],[210,486,2,2],[268,576,2.8,2.6],[332,458,1.8,2],[440,420,2.2,2.2],[466,406,2.2,2.2],[405,388,2.2,2.2],[425,722,3.8,3.2],[280,718,2.2,2.2],[304,680,1.9,2],[258,664,1.9,2],[137,608,1.8,2],[38,650,2.6,2.4],[42,672,2.4,2.4],[300,764,2,2],[215,608,2,1.6],[240,692,1.8,1.8],[525,672,1.5,1.8]].map(([x,M,v,b])=>[...mt(x,M,3),v,b]),3);for(let[x,M,v,b]of[[208,590,14,1.35],[152,663,12,-.3],[105,690,11,-.3],[248,712,12,1.2],[268,766,5,1.4],[265,632,5,-.3],[308,618,7,-.3],[385,432,13,1.35]]){let[S,y]=mt(x,M,1),T=new Gt,P=Math.round(v/1.1);T.position.set(S,0,y),T.rotation.y=-b-.05,i.add(T);let C=A(T,w.hedge,v,1.1,1.7,0,.08,0),I=C.geometry.attributes.uv;for(let E=0;E<I.count;E++)I.setX(E,I.getX(E)*(E<8?.6:v/2.4));let F=Nt(T,b0(),w.leaves,le(Math.round(v/.55)*3,E=>[(Math.floor(E/3)+.5)*.55-v/2,1.1,(E%3-1)*.6,.42,.2,.42,E])),k=new te;for(let E=0;E<F.count;E++)F.setColorAt(E,k.set(["#5f9238","#74a746","#4f7f30","#86b552"][E*7%4]));F.userData.web=!0,F.castShadow=!1;for(let E of[0,1])Nt(T,new Jt(1,.2,.2),Z(E?"#d9bf83":"#633a2c"),le(P*2,N=>[(N%P+.5)*v/P-v/2,.16,N<P?1.1:-1.1,v/P]).filter((N,z)=>(z+(z>=P?1:0))%2===E))}let m=[[596,655],[595,769.5],[541,770],[470,780],[420,796],[360,808],[300,818],[240,826],[560,860],[598,880],[345,636],[280,640],[240,640],[360,480],[455,700],[500,690]].map(x=>mt(...x));Nt(i,new kt(.06,.09,6.4,8),w.greyRoof,m.map(([x,M])=>[x,3.2+Ni(x,M),M])),Nt(i,new Jt(1.5,.06,.95).rotateX(.3),w.slot,m.map(([x,M],v)=>[x,6.5+Ni(x,M),M,1,1,1,v])),Nt(i,new Jt(.2,.09,.8).translate(0,0,.6),w.plainWhite,m.map(([x,M],v)=>[x,5.7+Ni(x,M),M,1,1,1,v])),A3(i,[[[500,962],[512,950],[525,962],[538,985],[522,1005],[512,1025],[488,1058],[470,1052],[440,1030],[466,1032],[488,1030],[508,1e3],[498,980]],[[465,975],[488,968],[496,990],[486,1014],[462,1012],[452,994]],[[200,925],[240,925],[282,945],[330,960],[342,985],[325,978],[280,952],[240,950],[205,955]]]),Hc(i,[[...mt(572,948,5),6,5],[...mt(592,958,5),6.4,5.6],[...mt(584,975,5),4.8,4.6]]),O3(i),w3(i),z3(i),B3(i),G3(i),p3(i),m3(i),g3(i),_3(i)}function O3(i){let t=an([[160,958],[215,955],[280,957],[330,984],[400,1020],[488,1064],[520,1030],[552,990]]),e=[],n=[];t.slice(1).forEach((h,u)=>{let _=t[u],g=Math.hypot(h[0]-_[0],h[1]-_[1]),m=Math.atan2(_[1]-h[1],h[0]-_[0]),x=Math.round(g/3.4);for(let M=0;M<x;M++){let v=P=>[_[0]+(h[0]-_[0])*P,_[1]+(h[1]-_[1])*P],[b,S]=v((M+.5)/x),[y,T]=v(M/x);e.push([b,1.1,S,g/x,2.2,.2,m]),n.push([y,1.15,T,.45,2.3,.34,m])}}),Nt(i,new Jt(1,1,1),Z("#ffffff",{map:Ve("#d2bba4","90,60,50",40,.12)}),e),Nt(i,new Jt(1,1,1),Z("#74303a"),n),Nt(i,new Jt(1,1,1),Z("#8f4a4a"),e.map(([h,,u,_,,,g])=>[h,2.24,u,_,.1,.3,g])),Nt(i,new He(.24,.012,4,12),Z("#4a3a34"),e.flatMap(([h,,u,_,,,g])=>le(6,m=>{let x=((m+.5)/6-.5)*_;return[h+Math.cos(g)*x,2.5,u-Math.sin(g)*x,1,1,1,g+(m%2?1:2.1)]})));let[s,r]=mt(168,945),o=new Gt,a=Z("#8b8d90",{roughness:.6}),l=[],c=[];o.position.set(s,0,r),o.rotation.y=.5,i.add(o);for(let h=0;h<4;h++)for(let u=0;u<3;u++)l.push([(h-1.5)*2.1,4.6,(u-1)*2.2,.16,9.2,.16]);for(let h of[2.6,5.2,7.6]){for(let u=0;u<3;u++)c.push([0,h,(u-1)*2.2,6.4,.12,.1]);for(let u=0;u<4;u++)c.push([(u-1.5)*2.1,h,0,.1,.12,4.5])}Nt(o,new Jt(1,1,1),a,[...l,...c]),A(o,a,7.6,.25,5.4,0,9.2,0);for(let h of[-1,1]){let u=K(o,new kt(1.45,1.45,5,28),Z("#a08d80"),h*1.65,10.95,0);u.rotation.x=Math.PI/2}let p=new Gt,[d,f]=mt(150,916,5);p.position.set(d,0,f),p.rotation.y=-.25,i.add(p),A(p,Z("#d9b24a"),12,5.4,10,0,0,0);for(let h of[-1,1]){let u=A(p,w.redRoof,12.8,.12,5.6,0,5.75,h*2.6);u.rotation.x=h*.22}for(let h of[1.2,3.6])for(let u of[-3,0,3])A(p,w.glass,1,1.1,.1,u,h,5),A(p,w.glass,.1,1.1,1,6,h,u)}function B3(i){let t=an([[380,296],[470,320],[560,344],[700,378],[860,420]]),e=new Dn(t.map(([d,f])=>new H(d,0,f))),n=e.getSpacedPoints(120),s=n.length*2,r=new te,o=le(s,d=>{let f=n[d>>1],h=d%2?0:2.3;return[f.x+(ht()-.5)*1.4,2.15+ht()*.4,f.z-5.2-h+ht()*.8,1+ht()*.35,.55,1+ht()*.35,ht()*3]}),a=Nt(i,new An(1.05,1,8),Z("#ffffff",{roughness:.8}),o);for(let d=0;d<s;d++)a.setColorAt(d,r.set(["#d9c9b4","#b98a6a","#8f97a8","#c7a6a0","#e6e1d6","#4f78a3","#3f8f78","#a8533f","#c9a24e"][Math.floor(ht()*9)]));Nt(i,new kt(.025,.025,2.2,5),w.greyRoof,o.map(([d,,f])=>[d,1.1,f])),Nt(i,new Jt(1,1,1),w.beigeRoof,o.filter((d,f)=>f%3).map(([d,,f,,,,h])=>[d,.4,f,1.5,.8,.8,h]));let l=w.haze=new ws({color:"#a3afb4",fog:!1,toneMapped:!1}),c=new zt;c.moveTo(-95,-4);for(let[d,f]of[[-70,2.5],[-48,5],[-30,8],[-14,14],[0,17],[12,15.5],[22,12],[42,7],[66,4],[110,1.5],[150,-4]])c.lineTo(d,f);c.closePath();let p=new rn(new Fe(c),l);p.position.set(-10,0,-760),i.add(p)}function z3(i){let t=E=>{let N=new zt;return E.forEach((z,D)=>D?N.lineTo(...z):N.moveTo(...z)),N.closePath(),N},e=(E,N,z)=>new ci(E,{depth:N-z*2,bevelThickness:z,bevelSize:z,bevelSegments:2}).translate(0,0,-N/2+z),n=E=>Dc(E.map(N=>{let z=N.index?N.toNonIndexed():N;for(let D of Object.keys(z.attributes))["position","normal","uv"].includes(D)||z.deleteAttribute(D);return z.clearGroups(),z})),s=(E,N,z,D,U,W)=>new Jt(E,N,z).translate(D,U,W),r=new zt;r.moveTo(-2.08,.36);for(let E of[-1.32,1.3])r.lineTo(E-.4,.3),r.absarc(E,.32,.4,Math.PI,0,!0);r.lineTo(2.1,.34),r.quadraticCurveTo(2.2,.5,2.12,.68),r.quadraticCurveTo(1.7,.84,1.05,.9),r.lineTo(-1.5,.96),r.quadraticCurveTo(-2.05,.97,-2.14,.84),r.quadraticCurveTo(-2.2,.55,-2.08,.36);let o=[[-1.62,.93],[1.12,.89]],a=[[-.95,1.42],[.3,1.43]],l=.78,c=.58,p=(E,N=0)=>{let z=[],D=[];for(let W of E){let[O,V,ft,vt]=W.map(ot=>new H(...ot)),J=new H().crossVectors(V.clone().sub(O),ft.clone().sub(O)).normalize().multiplyScalar(N);for(let ot of[O,V,ft,O,ft,vt])z.push(ot.x+J.x,ot.y+J.y,ot.z+J.z),D.push(0,0)}let U=new Se;return U.setAttribute("position",new $t(z,3)),U.setAttribute("uv",new $t(D,2)),U.computeVertexNormals(),U},d=(E,N,z)=>{let D=[o[0][0]+(o[1][0]-o[0][0])*E,o[0][1]+(o[1][1]-o[0][1])*E],U=[a[0][0]+(a[1][0]-a[0][0])*E,a[0][1]+(a[1][1]-a[0][1])*E];return[D[0]+(U[0]-D[0])*N,D[1]+(U[1]-D[1])*N,z*(l+(c-l)*N)]},f=(E,N,z,D,U)=>U>0?[d(E,z,1),d(N,z,1),d(N,D,1),d(E,D,1)]:[d(N,z,-1),d(E,z,-1),d(E,D,-1),d(N,D,-1)],h=(E,N,z)=>{let D=ft=>{let[vt,J,ot]=d(E,ft,1);return[[vt,J,ot*.9],[vt,J,-ot*.9]]},[U,W]=D(N),[O,V]=D(z);return E?[U,W,V,O]:[W,U,O,V]},u=n([new ci(r,{depth:1.5,bevelThickness:.12,bevelSize:.05,bevelSegments:3,curveSegments:8}).translate(0,0,-.75),p([f(0,1,0,1,1),f(0,1,0,1,-1),[d(1,0,1),d(1,0,-1),d(1,1,-1),d(1,1,1)],[d(0,0,-1),d(0,0,1),d(0,1,1),d(0,1,-1)]]),s(1.3,.05,1.18,-.325,1.43,0),...[-1,1].map(E=>s(.16,.12,.2,.82,.98,E*.94))]),_=p([...[-1,1].flatMap(E=>[f(.13,.46,.1,.9,E),f(.5,.86,.1,.9,E)]),h(1,.08,.92),h(0,.12,.9)],.012),g=n([...[-1,1].flatMap(E=>[s(.012,.5,.01,-.38,.66,E*.872),s(.012,.5,.01,.72,.64,E*.872),s(1.75,.07,.03,0,.36,E*.87),s(.14,.025,.02,-.22,.78,E*.875),s(.14,.025,.02,.86,.76,E*.875)]),s(.06,.12,1.5,2.14,.42,0),s(.06,.12,1.5,-2.13,.46,0),s(.04,.13,.7,2.15,.62,0),...[-1.32,1.3].flatMap(E=>[-1,1].map(N=>new kt(.32,.32,.2,22).rotateX(Math.PI/2).translate(E,.32,N*.76)))]),m=n([-1.32,1.3].flatMap(E=>[-1,1].flatMap(N=>[new He(.2,.025,6,20).translate(E,.32,N*.862),new kt(.05,.05,.02,10).rotateX(Math.PI/2).translate(E,.32,N*.868),...le(5,z=>s(.36,.045,.015,0,0,0).rotateZ(z*Math.PI/5).translate(E,.32,N*.862))]))),x=new kt(.31,.31,1.76,14).rotateX(Math.PI/2),M=[];for(let[E,N,z]of[[616,830,-.36],[621,839,-.36],[626,848,-.36],[630,857,-.36],[634,866,-.36],[638,875,-.36],[606,755,.18],[607,744,.18]]){let[D,U]=mt(E,N);M.push([D,U,z+.05])}for(let E=0;E<6;E++)M.push([...mt(268+E*12,858+E*4),1.25]),E<5&&M.push([...mt(162+E*15,876+E%2*8,0),1.4]),E<3&&M.push([...mt(525+E*5,910+E*14),.6]);for(let[E,N,z]of[[585,880,.7],[570,888,.7],[558,896,.7],[165,831,.1],[620,560,1.3]])M.push([...mt(E,N),z]);for(let E=0;E<26;E++){let N=Wc[E%3===2?1:0],z=1+Math.floor(ht()*(N.length-2)),D=ht(),[U,W]=mt(...N[z]),[O,V]=mt(...N[z+1]),ft=Math.hypot(O-U,V-W),vt=ht()>.5?3.6:-3.6;M.push([U+(O-U)*D-(V-W)/ft*vt,W+(V-W)*D+(O-U)/ft*vt,Math.atan2(W-V,O-U)])}let v=[[1046,1128,.95,1,"#a9adab"],[1031,1117,-2.19,1.06,"#15181f"],[1003,1096,-2.19,1.36,"#1d4fa0"],[954,1060,1.05,1,"#d9d9d4"],[961,1067,1.05,1,"#6e2d27"],[971,1073,1.05,1,"#4b5259"],[979,1083,1.05,1,"#8f9496"]],b=M.length;for(let[E,N,z,D]of v)M.push([...mt(E,N),z,D]);let S=M.map(([E,N,z,D=1])=>[E,.02+Ni(E,N),N,D,1,1,z]),y=Z("#ffffff",{roughness:.28,metalness:.15}),T=Nt(i,u,y,S),P=new te;M.forEach((E,N)=>{P.set(v[N-b]?.[4]??["#1d2022","#b39a6c","#8f9496","#e9e9e6","#2b3036","#a6acb0","#3d3a3c","#e9e9e6"][N]??["#e9e9e6","#4b5259","#b8a27a","#a6acb0","#2b3036","#7a2a26","#35506d","#d9d9d4"][Math.floor(ht()*8)]),T.setColorAt(N,P)});let C=new Gt,[I,F]=mt(612.5,820.5);C.position.set(I,Ni(I,F),F),C.rotation.y=-.31,i.add(C),K(C,e(t([[-2.3,.4],[2.2,.4],[2.28,.95],[2,1.15],[1.45,1.9],[1.1,1.98],[-2.2,1.98],[-2.32,1.1]]),1.7,.08),w.plainWhite);for(let E of[-1,1])for(let[N,z]of[[.75,.75],[-.25,1],[-1.45,1.1]])A(C,w.glass,z,.5,.03,N,1.25,E*.855);A(C,w.glass,.03,.5,1.35,-2.3,1.3,0);let k=A(C,w.glass,.03,.78,1.4,1.76,1.16,0);k.rotation.z=.63;for(let E of[-.7,.7])A(C,Z("#b3261e"),.05,.3,.14,-2.36,.85,E),A(C,Z("#f2efe2"),.05,.16,.3,2.29,.8,E*.9);for(let E of[-1.45,1.4])K(C,x,w.dark,E,.34,0);for(let[E,N]of[[-2.19,"#b3261e"],[2.13,"#f2efe2"]])Nt(i,new Jt(.1,.13,.34),Z(N),M.flatMap(([z,D,U,W=1])=>[-.62,.62].map(O=>[z+Math.cos(U)*E*W+Math.sin(U)*O,.7+Ni(z,D),D-Math.sin(U)*E*W+Math.cos(U)*O,1,1,1,U])));Nt(i,_,w.glass,S),Nt(i,g,w.dark,S),Nt(i,m,Z("#c3c6c8",{roughness:.35,metalness:.5}),S)}var k3=240;function G3(i){let t=[],e=[],n=[],s=new te;for(let d=0;d<Lc.length;d+=6){let[f,h,u,_,g,m]=Lc.slice(d,d+6),x=u/10,M=_/10,v=ja[m]==="#e79078",b=v||x*M>110&&ja[m]>"#a",S=f===k3?3.2:b?5.6+ht():2.8+ht()*.9,y=g*Math.PI/180;t.push([f/10,S/2-.2,h/10,x-.7,S+.4,M-.7,y]),e.push([f/10,S,h/10,x+1,M*(.13+ht()*.05),M+1,y]),n.push(ja[m])}let r=new Se,o=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.4,1,0],[.4,1,0]];r.setAttribute("position",new $t([[3,2,5],[3,5,4],[1,0,4],[1,4,5],[2,1,5],[0,3,4]].flat().flatMap(d=>o[d]),3)),r.computeVertexNormals();let a=Nt(i,new Jt(1,1,1),Z("#ffffff"),t),l=Nt(i,r,Z("#ffffff",{roughness:.75}),e),c=["#cdb79a","#bfa283","#dccdb4","#b39375","#c9b48e","#a98c74"];t.forEach((d,f)=>a.setColorAt(f,s.set(c[Math.floor(ht()*6)]))),n.forEach((d,f)=>l.setColorAt(f,s.set(d))),a.castShadow=l.castShadow=!1;let p=[];for(let d=0;d<Xr.length;d+=3){let f=Xr[d+2]/10;p.push([Xr[d]/10,Xr[d+1]/10,f,2+f*.75])}Hc(i,p)}var kc=[[[-.52,.73,.5,"#fff0d8",3],["#2a67b0","#82b2dd","#d3dbdf"],["#ffffff","#b4c2d0"],["#dfeaf5","#b98f6c",1.05]],[[-.66,.6,.46,"#ffe7c4",3.1],["#2b62a6","#8bb1d2","#ded9cd"],["#fffaf0","#b1bac6"],["#dde5ee","#bd906a",1.05]],[[-.76,.4,.52,"#ffd3a0",3.2],["#335e9a","#a5b4c2","#eed3ad"],["#fff0d6","#b3aab2"],["#d9d9e2","#c08f66",1.1]],[[-.76,.25,.6,"#ffb873",3.3],["#3a5c96","#c2a7a2","#f6c48a"],["#ffe2b8","#ab8890"],["#dccfcf","#c99468",1.45]]].map(([i,t,e,n])=>({from:new H(i[0],i[1],i[2]).normalize(),sun:new te(i[3]),power:i[4],sky:t.map(s=>new te(s)),cloud:e.map(s=>new te(s)),over:new te(n[0]),under:new te(n[1]),soft:n[2]}));function V3(){let i=()=>({value:new te}),t=new rn(new Ge(800,40,24),new Nn({side:on,depthWrite:!1,fog:!1,uniforms:{top:i(),mid:i(),low:i(),lit:i(),shade:i(),glow:i(),sun:{value:new H},time:{value:0}},vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; varying vec3 d; uniform vec3 top, mid, low, lit, shade, glow, sun; uniform float time;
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
      }`}));return t.renderOrder=-1,t.frustumCulled=!1,t.castShadow=!1,t}function Xc({sun:i,soft:t,dome:e,scene:n},s){let r=Math.min(Math.floor(s),kc.length-1),o=s-r,a=kc[r],l=kc[r+1]??a,c=e.material.uniforms,p=(f,h,u)=>f.lerpColors(h,u,o),d=c.sun.value.copy(a.from).lerp(l.from,o).normalize();i.position.copy(i.target.position).addScaledVector(d,175),p(i.color,a.sun,l.sun),i.intensity=pn.lerp(a.power,l.power,o),t.intensity=pn.lerp(a.soft,l.soft,o),p(t.color,a.over,l.over),p(t.groundColor,a.under,l.under),["top","mid","low"].forEach((f,h)=>p(c[f].value,a.sky[h],l.sky[h])),p(c.lit.value,a.cloud[0],l.cloud[0]),p(c.shade.value,a.cloud[1],l.cloud[1]),c.glow.value.copy(i.color),n.fog.color.copy(c.low.value),w.haze.color.copy(c.low.value).multiplyScalar(.62).lerp(c.top.value,.12)}function H3(i=()=>{},t=4096){ol=7,o3();for(let f in jn)jn[f].name=f;let e=new bs,n=new Er,s=f=>{let h=n.load("media/model/"+f,i);return h.colorSpace=fn,h.anisotropy=8,new Oe({map:h,transparent:!0,roughness:.7,depthWrite:!1})},r=V3(),o=new Rr,a=new Ir;a.castShadow=!0,e.fog=new lr("#cfd8dd",190,640),e.add(r,o,a,a.target),Object.assign(a.shadow.camera,{left:-135,right:135,top:105,bottom:-105,near:10,far:400}),a.target.position.set(20,0,45),a.shadow.mapSize.set(t,t),a.shadow.bias=-4e-4,a.shadow.normalBias=.06,F3(e);let l=v3(s);l.rotation.y=.337,e.add(l),ol=871137739;let c=new Gt;c.position.y=Zc,e.add(c),L3(e),l3(c);let p=m0(c,mt(629.2,673,7.4),mt(611.2,773,7.4),6.8,{n:17,low:le(8,f=>[3.1+f*3.27,3.27]),hall:"SHEHU ABDULSALAM HALL"}),d=m0(c,mt(618.4,814.3,7.4),mt(646.4,885.3,7.4),6,{n:13,low:[[.1,1.75],...le(6,f=>[1.85+f*3.42,3.42])],grille:!0,open:5,sign:Je("SHEHU SHITTA CHAMBERS",'800 100px "Instrument Sans",sans-serif',"#a5835f",1400,120)});Kr(p.g,w.blueRoof,p.L-.5,6.1,p.L/2,6.77,-3.4),Kr(d.g,w.blueRoof,d.L-.5,5.3,d.L/2,6.77,-3);{let f=new Gt;f.position.set(d.L,0,0),f.rotation.y=Math.PI/2,d.g.add(f),Pn(f,6,7.2,-.2);let h=u=>{let _=new zt;return _.moveTo(2.9-u,3.3-u),_.lineTo(5.3+u,3.3-u),_.lineTo(5.3+u,5),_.quadraticCurveTo(5.25+u,5.45+u*.6,4.1,5.85+u),_.quadraticCurveTo(2.95-u,5.45+u*.6,2.9-u,5),_.closePath(),_};K(f,he(h(.1),.05),w.green,0,0,.01),K(f,new Fe(h(0)),w.blue,0,0,.07),A(f,w.slot,.8,.5,.03,4.2,4.85,.07),A(f,w.green,.16,2.4,.2,2.6,2.9,.05),A(f,w.green,2.9,.4,.1,4.1,2.9,.02)}{let f=Z("#ffffff",{map:Ve("#dcb75c","110,80,40",60,.12)}),h=6.9;for(let[u,_]of[[[666,887],[709,890]],[[660,862],[666,887]]]){let[g,m]=Pe(c,mt(...u,h),mt(..._,h));if(A(g,f,m,h,.35,m/2,0,-.18),M0(g,m,h,-.3,1.05,f,.3,.12),m>9)for(let x of[.2,m/2,m-.2])A(g,f,.4,h+.55,.5,x,0,-.1)}}return c3(c,s),u3(e),d3(c,s),e.userData.light={sun:a,soft:o,dome:r,scene:e},Xc(e.userData.light,0),W3(e)}function W3(i){i.updateMatrixWorld(!0);let t=new Map,e=[];i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.material.transparent||n.material.isMeshBasicMaterial||n.material.isShaderMaterial)return;e.push(n);let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrixWorld),r=s.attributes.position.count;s.attributes.uv||s.setAttribute("uv",new $t(new Float32Array(r*2),2));for(let{start:o,count:a,materialIndex:l}of Array.isArray(n.material)?s.groups:[{start:0,count:r}]){let c=l===void 0?n.material:n.material[l],p=new Se;for(let[f,h]of[["position",3],["normal",3],["uv",2]])p.setAttribute(f,new $t(s.attributes[f].array.slice(o*h,(o+a)*h),h));let d=c.uuid+n.castShadow;t.has(d)||t.set(d,{m:c,cast:n.castShadow,parts:[]}),t.get(d).parts.push(p)}});for(let n of e)n.removeFromParent();for(let{m:n,cast:s,parts:r}of t.values())K(i,Dc(r),n).castShadow=s;return i}var X3=60,v0=i=>[Math.atan2(i.x,i.z),Math.asin(pn.clamp(i.y/i.length(),-1,1))],q3=([i,t])=>new H(Math.sin(i)*Math.cos(t),Math.sin(t),Math.cos(i)*Math.cos(t)),Gc=(i,t,e)=>pn.smoothstep(e,i,t);function Y3(i,t,e,n,s){let r=Math.hypot(e.x-i.x,e.z-i.z),o=s??(r<7?[]:[[.12,.75],[.5,1],[.88,.75]].map(([g,m])=>[i.x+(e.x-i.x)*g,Math.max(i.y,e.y)+(14+Math.min(r*.2,26))*m,i.z+(e.z-i.z)*g])),a=new Dn([i,...o.map(g=>new H(...g)),e],!1,"centripetal");a.arcLengthDivisions=400;let l=a.getLength(),c=96,p=v0(t.clone().sub(i)),d=v0(n.clone().sub(e)),f=[],h=[],u=l>14?1:0,_=new H;for(let g=0;g<=c;g++){let m=g/c;a.getTangentAt(m,_);let x=Math.hypot(_.x,_.z),M=x<.25?d:[Math.atan2(_.x,_.z),pn.clamp(Math.asin(_.y/_.length())*.6-Gc(6,30,a.getPointAt(m).y)*.3,-.6,.2)],v=Gc(0,.3,m),b=Gc(u?.45:0,u?.92:1,m),S=(C,I,F)=>C+pn.euclideanModulo(I-C+Math.PI,Math.PI*2)*F-Math.PI*F,y=u?S(p[0],M[0],v):p[0];y=S(y,d[0],b);let T=u?p[1]+(M[1]-p[1])*v:p[1];T+=(d[1]-T)*b;let P=f.at(-1)??p[0];f.push(P+pn.euclideanModulo(y-P+Math.PI,Math.PI*2)-Math.PI),h.push(T)}for(let g=0;g<320;g++)for(let m of[f,h])for(let x=1;x<c;x++)m[x]=(m[x-1]+m[x]*2+m[x+1])/4;return{length:l,at(g){let m=Math.min(g,1)*c,x=Math.min(Math.floor(m),c-1),M=m-x;return{p:a.getPointAt(Math.min(g,1)),d:q3([f[x]+(f[x+1]-f[x])*M,h[x]+(h[x+1]-h[x])*M])}}}}function i_(i,{calm:t=!1,onTouch:e=()=>{}}={}){let n=Math.min(screen.width,screen.height)<700,s=new Ja({antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.5:1.75)),s.shadowMap.enabled=!0,s.shadowMap.type=Wi,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0,s.toneMapping=Dr,s.toneMappingExposure=1.02;let r=()=>{},o=H3(()=>r(),n?2048:4096),a=o.userData.light,l=new _n(45,1,.3,1700),c=new zs(s),p=new bs;p.add(new rn(a.dome.geometry,a.dome.material));let d=null,f=()=>{let O=c.fromScene(p,0,1,1700);o.environment=O.texture,o.environmentIntensity=.4,d?.dispose(),d=O},h=new tl(l,s.domElement),u=new H(0,1,0);Object.assign(h,{enableDamping:!t,dampingFactor:.07,enablePan:!1,zoomSpeed:.7}),s.domElement.addEventListener("wheel",O=>{!O.ctrlKey&&!O.metaKey?O.stopImmediatePropagation():M||(O.preventDefault(),O.stopImmediatePropagation(),W(Math.exp(O.deltaY*.002)))},{capture:!0,passive:!1}),s.domElement.style.touchAction="pan-y",i.append(s.domElement);let _=null,g=!0,m=0,x=!1,M=!0,v=0,b=1,S=null,y=0,T=()=>l.aspect<1?62:45,P=()=>{l.fov=T()*b,l.updateProjectionMatrix()},C=()=>{let O=i.clientWidth,V=i.clientHeight;!O||!V||(s.setSize(O,V,!1),l.aspect=O/V,l.setViewOffset(O,V,0,V*(O<V?.13:.05),O,V),P(),r())};r=()=>{m||(m=requestAnimationFrame(N))};function I(O,V){M=V>X3,h.minDistance=M?12:.01,h.maxDistance=M?210:1,h.enableZoom=M,h.rotateSpeed=M?.55:-.32,h.minPolarAngle=M?.15:Math.PI*.32,h.maxPolarAngle=M?Math.PI*.49:Math.PI*.72,h.target.copy(l.position).addScaledVector(O,M?V:.1),h.update()}let F=O=>l.lookAt(l.position.clone().add(O));function k(O){v=O,Xc(a,O),s.shadowMap.needsUpdate=!0}let E=O=>{let V=O.x>130?195:20,ft=O.x>130?135:45;return a.sun.target.position.x===V?!1:(a.sun.target.position.set(V,0,ft),!0)};function N(O){if(m=0,!g)return;let V=pn.clamp(O-y,0,200);y=O;let ft=!1;if(_){let J=_;J.run=(J.run??0)+V;let ot=Math.min(J.run/J.ms,1),Mt=ot*ot*ot*(ot*(ot*6-15)+10),{p:Tt,d:xt}=J.path.at(Mt);l.position.copy(Tt),F(xt),b=pn.lerp(J.lens,1,Mt),P();let Vt=J.path.length>90?ot>.5&&E(J.p1):ot>.2&&E(J.p1);if(J.mood!==J.from||Vt){let oe=pn.lerp(J.from,J.mood,Mt);!n||ot===1||Vt?k(oe):(v=oe,Xc(a,oe))}ot===1&&(_=null,J.mood!==J.from&&f(),I(xt,J.far),x=J.drifting,J.done?.()),ft=!0}else if(S){S.run+=V;let J=Math.min(S.run/S.ms,1);b=1-.1*J*(2-J),P(),ft=J<1,ft||(S=null)}let vt=!1;_||(h.autoRotate=x&&M,h.autoRotateSpeed=.22,vt=h.update()),a.dome.material.uniforms.time.value+=V/1e3,a.dome.position.copy(l.position),s.render(o,l),(ft||vt||x||_)&&r()}h.addEventListener("start",()=>{if(_){let O=l.getWorldDirection(new H),V=_.mood;_=null,V!==v&&(k(v),f()),I(O,10)}x=!1,S=null,e(),r()}),h.addEventListener("change",r);let z=new ResizeObserver(C);z.observe(i);let D=new IntersectionObserver(([O])=>{g=O.isIntersecting,g&&r()});D.observe(i);let U=()=>{document.hidden||r()};document.addEventListener("visibilitychange",U),f();function W(O){if(x=!1,S=null,!_){if(M){let V=l.position.clone().sub(h.target);V.setLength(Math.min(210,Math.max(12,V.length()*O))),l.position.copy(h.target).add(V)}else b=Math.min(1.3,Math.max(.35,b*O)),P();r()}}return{go([O,V,ft,vt,J,ot],{via:Mt,from:Tt,light:xt=0,still:Vt=!1,drifting:oe=!1,slow:tt=1,done:lt}={}){let gt=new H(O,V,ft),Y=new H(vt,J,ot),nt=gt.distanceTo(Y);if(x=!1,S=null,_=null,y=performance.now(),Tt&&(l.position.set(...Tt.slice(0,3)),F(new H(...Tt.slice(3)).sub(l.position))),t||Vt){b=1,P(),l.position.copy(gt);let _t=Y.clone().sub(gt).normalize();F(_t),I(_t,nt);let dt=E(gt);(xt!==v||dt)&&(k(xt),f()),x=oe&&!t,r(),lt?.();return}let it=Y3(l.position.clone(),l.position.clone().add(l.getWorldDirection(new H)),gt,Y,Mt);_={path:it,p1:gt,far:nt,from:v,mood:xt,lens:b,drifting:oe,done:lt,ms:Math.min(1700+it.length*42,7600)*tt},r()},hold(O){!t&&!_&&!M&&(S={run:0,ms:O},y=performance.now(),r())},turn(O){if(x=!1,S=null,_)return;let V=l.position.clone().sub(h.target).applyAxisAngle(u,O);M?l.position.copy(h.target).add(V):h.target.copy(l.position).sub(V),r()},zoom:W,stop(){cancelAnimationFrame(m),z.disconnect(),D.disconnect(),document.removeEventListener("visibilitychange",U),h.dispose(),d?.dispose(),c.dispose(),s.dispose(),s.domElement.remove()}}}export{Zc as RISE,H3 as build,Y3 as leg,i_ as start};
