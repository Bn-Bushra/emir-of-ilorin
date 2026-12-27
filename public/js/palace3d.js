/* Includes three.js 0.187.0, MIT licence, (c) three.js authors, https://threejs.org/license */
var Fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Oi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},W0=0,Jl=1,X0=2;var $i=1,q0=2,zs=3,Bi=0,an=1,Se=2,ji=0,Gs=1,Kl=2,$l=3,jl=4,Y0=5;var Qi=100,Z0=101,J0=102,K0=103,$0=104,j0=200,Q0=201,th=202,eh=203,Ql=204,tc=205,nh=206,ih=207,sh=208,rh=209,oh=210,ah=211,lh=212,ch=213,hh=214,Io=0,Lo=1,Do=2,bs=3,No=4,Uo=5,Fo=6,Oo=7,ec=0,uh=1,fh=2,ti=0,nc=1,ic=2,sc=3,Br=4,rc=5,oc=6,ac=7;var lc=300,ts=301,Vs=302,ha=303,ua=304,Ci=1e3,Kn=1001,Bo=1002,nn=1003,dh=1004;var kr=1005;var yn=1006,fa=1007;var mi=1008;var vn=1009,cc=1010,hc=1011,Hs=1012,da=1013,qn=1014,On=1015,Yn=1016,pa=1017,ma=1018,es=1020,uc=35902,fc=35899,dc=1021,pc=1022,Zn=1023,ui=1026,gi=1027,ga=1028,_a=1029,ki=1030,xa=1031;var ya=1033,zr=33776,Gr=33777,Vr=33778,Hr=33779,va=35840,Ma=35841,Sa=35842,ba=35843,Ta=36196,wa=37492,Aa=37496,Ea=37488,Ra=37489,Wr=37490,Ca=37491,Pa=37808,Ia=37809,La=37810,Da=37811,Na=37812,Ua=37813,Fa=37814,Oa=37815,Ba=37816,ka=37817,za=37818,Ga=37819,Va=37820,Ha=37821,Wa=36492,Xa=36494,qa=36495,Ya=36283,Za=36284,Xr=36285,Ja=36286;var lr=2300,ko=2301,Ro=2302,kl=2303,zl=2400,Gl=2401,Vl=2402;var ph=3200;var Ka=0,mh=1,_i="",fn="srgb",cr="srgb-linear",hr="linear",Ce="srgb";var Co=7680;var gh=519,_h=512,xh=513,yh=514,mc=515,vh=516,Mh=517,gc=518,_c=519,Sh=35044;var xc="300 es",Nn=2e3,Ts=2001;function Bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ku(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bh(){let i=ws("canvas");return i.style.display="block",i}var u0={},As=null;function yc(...i){let t="THREE."+i.shift();As?As("log",t,...i):console.log(t,...i)}function Th(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=Th(i);let t="THREE."+i.shift();if(As)As("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=Th(i);let t="THREE."+i.shift();if(As)As("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ir(...i){let t=i.join(" ");t in u0||(u0[t]=!0,se(...i))}function wh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ah={[Io]:Io,[Do]:Fo,[No]:No,[bs]:Uo,[Lo]:Lo,[Fo]:Do,[Oo]:Oo,[Uo]:bs},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],f0=1234567,sr=Math.PI/180,Es=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function vc(i,t){return(i%t+t)%t}function zu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gu(i,t,e){return i!==t?(e-i)/(t-i):0}function rr(i,t,e){return(1-e)*i+e*t}function Vu(i,t,e,n){return rr(i,t,1-Math.exp(-e*n))}function Hu(i,t=1){return t-Math.abs(vc(i,t*2)-t)}function Wu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yu(i,t){return i+Math.random()*(t-i)}function Zu(i){return i*(.5-Math.random())}function Ju(i){i!==void 0&&(f0=i);let t=f0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ku(i){return i*sr}function $u(i){return i*Es}function ju(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Qu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),f=o((t+n)/2),m=r((t-n)/2),h=o((t-n)/2),u=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*f,c*m,c*h,a*l);break;case"YZY":i.set(c*h,a*f,c*m,a*l);break;case"ZXZ":i.set(c*m,c*h,a*f,a*l);break;case"XZX":i.set(a*f,c*d,c*u,a*l);break;case"YXY":i.set(c*u,a*f,c*d,a*l);break;case"ZYZ":i.set(c*d,c*u,a*f,a*l);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eh(i,t){if(t.constructor===Float32Array)return i;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rh(i,t){if(t.constructor===Float32Array)return i;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var mn={DEG2RAD:sr,RAD2DEG:Es,generateUUID:ns,clamp:ge,euclideanModulo:vc,mapLinear:zu,inverseLerp:Gu,lerp:rr,damp:Vu,pingpong:Hu,smoothstep:Wu,smootherstep:Xu,randInt:qu,randFloat:Yu,randFloatSpread:Zu,seededRandom:Ju,degToRad:Ku,radToDeg:$u,isPowerOfTwo:ju,ceilPowerOfTwo:Qu,floorPowerOfTwo:Mc,setQuaternionFromProperEuler:tf,normalize:Rh,denormalize:Eh},Mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],m=n[s+3],h=r[o+0],u=r[o+1],d=r[o+2],_=r[o+3];if(m!==_||c!==h||l!==u||f!==d){let g=c*h+l*u+f*d+m*_;g<0&&(h=-h,u=-u,d=-d,_=-_,g=-g);let p=1-a;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);p=Math.sin(p*y)/M,a=Math.sin(a*y)/M,c=c*p+h*a,l=l*p+u*a,f=f*p+d*a,m=m*p+_*a}else{c=c*p+h*a,l=l*p+u*a,f=f*p+d*a,m=m*p+_*a;let y=1/Math.sqrt(c*c+l*l+f*f+m*m);c*=y,l*=y,f*=y,m*=y}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],m=r[o],h=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+f*m+c*u-l*h,t[e+1]=c*d+f*h+l*m-a*u,t[e+2]=l*d+f*u+a*h-c*m,t[e+3]=f*d-a*m-c*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),m=a(r/2),h=c(n/2),u=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=h*f*m+l*u*d,this._y=l*u*m-h*f*d,this._z=l*f*d+h*u*m,this._w=l*f*m-h*u*d;break;case"YXZ":this._x=h*f*m+l*u*d,this._y=l*u*m-h*f*d,this._z=l*f*d-h*u*m,this._w=l*f*m+h*u*d;break;case"ZXY":this._x=h*f*m-l*u*d,this._y=l*u*m+h*f*d,this._z=l*f*d+h*u*m,this._w=l*f*m-h*u*d;break;case"ZYX":this._x=h*f*m-l*u*d,this._y=l*u*m+h*f*d,this._z=l*f*d-h*u*m,this._w=l*f*m+h*u*d;break;case"YZX":this._x=h*f*m+l*u*d,this._y=l*u*m+h*f*d,this._z=l*f*d-h*u*m,this._w=l*f*m-h*u*d;break;case"XZY":this._x=h*f*m-l*u*d,this._y=l*u*m-h*f*d,this._z=l*f*d+h*u*m,this._w=l*f*m+h*u*d;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],m=e[10],h=n+a+m;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>m){let u=2*Math.sqrt(1+n-a-m);this._w=(f-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>m){let u=2*Math.sqrt(1+a-n-m);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+f)/u}else{let u=2*Math.sqrt(1+m-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(d0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(d0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+c*l+o*m-a*f,this.y=n+c*f+a*l-r*m,this.z=s+c*m+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gl.copy(this).projectOnVector(t),this.sub(gl)}reflect(t){return this.sub(gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new Y,d0=new An,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],m=n[7],h=n[2],u=n[5],d=n[8],_=s[0],g=s[3],p=s[6],y=s[1],M=s[4],v=s[7],T=s[2],S=s[5],x=s[8];return r[0]=o*_+a*y+c*T,r[3]=o*g+a*M+c*S,r[6]=o*p+a*v+c*x,r[1]=l*_+f*y+m*T,r[4]=l*g+f*M+m*S,r[7]=l*p+f*v+m*x,r[2]=h*_+u*y+d*T,r[5]=h*g+u*M+d*S,r[8]=h*p+u*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],m=f*o-a*l,h=a*c-f*r,u=l*r-o*c,d=e*m+n*h+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=m*_,t[1]=(s*l-f*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(f*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_l.makeScale(t,e)),this}rotate(t){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_l=new ce,p0=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),m0=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ef(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var Me=ef();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=ws("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nf=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xl(s[o].image)):r.push(xl(s[o]))}else r=xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var sf=0,yl=new Y,dn=class i extends Xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=yn,o=mi,a=Zn,c=vn,l=i.DEFAULT_ANISOTROPY,f=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ns(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=lc;dn.DEFAULT_ANISOTROPY=1;var Ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],m=c[8],h=c[1],u=c[5],d=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(m-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(m+_)<.1&&Math.abs(d+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(u+1)/2,T=(p+1)/2,S=(f+h)/4,x=(m+_)/4,b=(d+g)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(m-_)*(m-_)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(m-_)/y,this.z=(h-f)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends Xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Go{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ur=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,f,m,h,u,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,m,h,u,d,_,g)}set(t,e,n,s,r,o,a,c,l,f,m,h,u,d,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=m,p[14]=h,p[3]=u,p[7]=d,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let h=o*f,u=o*m,d=a*f,_=a*m;e[0]=c*f,e[4]=-c*m,e[8]=l,e[1]=u+d*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=d+u*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*f,u=c*m,d=l*f,_=l*m;e[0]=h+_*a,e[4]=d*a-u,e[8]=o*l,e[1]=o*m,e[5]=o*f,e[9]=-a,e[2]=u*a-d,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*f,u=c*m,d=l*f,_=l*m;e[0]=h-_*a,e[4]=-o*m,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*f,e[9]=_-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*f,u=o*m,d=a*f,_=a*m;e[0]=c*f,e[4]=d*l-u,e[8]=h*l+_,e[1]=c*m,e[5]=_*l+h,e[9]=u*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,u=o*l,d=a*c,_=a*l;e[0]=c*f,e[4]=_-h*m,e[8]=d*m+u,e[1]=m,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=u*m+d,e[10]=h-_*m}else if(t.order==="XZY"){let h=o*c,u=o*l,d=a*c,_=a*l;e[0]=c*f,e[4]=-m,e[8]=l*f,e[1]=h*m+_,e[5]=o*f,e[9]=u*m-d,e[2]=d*m-u,e[6]=a*f,e[10]=_*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rf,t,of)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),bi.crossVectors(n,Sn),bi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),bi.crossVectors(n,Sn)),bi.normalize(),so.crossVectors(Sn,bi),s[0]=bi.x,s[4]=so.x,s[8]=Sn.x,s[1]=bi.y,s[5]=so.y,s[9]=Sn.y,s[2]=bi.z,s[6]=so.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],m=n[5],h=n[9],u=n[13],d=n[2],_=n[6],g=n[10],p=n[14],y=n[3],M=n[7],v=n[11],T=n[15],S=s[0],x=s[4],b=s[8],I=s[12],R=s[1],A=s[5],P=s[9],L=s[13],w=s[2],D=s[6],B=s[10],N=s[14],U=s[3],G=s[7],O=s[11],z=s[15];return r[0]=o*S+a*R+c*w+l*U,r[4]=o*x+a*A+c*D+l*G,r[8]=o*b+a*P+c*B+l*O,r[12]=o*I+a*L+c*N+l*z,r[1]=f*S+m*R+h*w+u*U,r[5]=f*x+m*A+h*D+u*G,r[9]=f*b+m*P+h*B+u*O,r[13]=f*I+m*L+h*N+u*z,r[2]=d*S+_*R+g*w+p*U,r[6]=d*x+_*A+g*D+p*G,r[10]=d*b+_*P+g*B+p*O,r[14]=d*I+_*L+g*N+p*z,r[3]=y*S+M*R+v*w+T*U,r[7]=y*x+M*A+v*D+T*G,r[11]=y*b+M*P+v*B+T*O,r[15]=y*I+M*L+v*N+T*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],m=t[6],h=t[10],u=t[14],d=t[3],_=t[7],g=t[11],p=t[15],y=c*u-l*h,M=a*u-l*m,v=a*h-c*m,T=o*u-l*f,S=o*h-c*f,x=o*m-a*f;return e*(_*y-g*M+p*v)-n*(d*y-g*T+p*S)+s*(d*M-_*T+p*x)-r*(d*v-_*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],f=t[10];return e*(o*f-a*l)-n*(r*f-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],m=t[9],h=t[10],u=t[11],d=t[12],_=t[13],g=t[14],p=t[15],y=e*a-n*o,M=e*c-s*o,v=e*l-r*o,T=n*c-s*a,S=n*l-r*a,x=s*l-r*c,b=f*_-m*d,I=f*g-h*d,R=f*p-u*d,A=m*g-h*_,P=m*p-u*_,L=h*p-u*g,w=y*L-M*P+v*A+T*R-S*I+x*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/w;return t[0]=(a*L-c*P+l*A)*D,t[1]=(s*P-n*L-r*A)*D,t[2]=(_*x-g*S+p*T)*D,t[3]=(h*S-m*x-u*T)*D,t[4]=(c*R-o*L-l*I)*D,t[5]=(e*L-s*R+r*I)*D,t[6]=(g*v-d*x-p*M)*D,t[7]=(f*x-h*v+u*M)*D,t[8]=(o*P-a*R+l*b)*D,t[9]=(n*R-e*P-r*b)*D,t[10]=(d*S-_*v+p*y)*D,t[11]=(m*v-f*S-u*y)*D,t[12]=(a*I-o*A-c*b)*D,t[13]=(e*A-n*I+s*b)*D,t[14]=(_*M-d*T-g*y)*D,t[15]=(f*T-m*M+h*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,m=a+a,h=r*l,u=r*f,d=r*m,_=o*f,g=o*m,p=a*m,y=c*l,M=c*f,v=c*m,T=n.x,S=n.y,x=n.z;return s[0]=(1-(_+p))*T,s[1]=(u+v)*T,s[2]=(d-M)*T,s[3]=0,s[4]=(u-v)*S,s[5]=(1-(h+p))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(d+M)*x,s[9]=(g-y)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),c=ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vn.copy(this);let l=1/o,f=1/a,m=1/c;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=f,Vn.elements[5]*=f,Vn.elements[6]*=f,Vn.elements[8]*=m,Vn.elements[9]*=m,Vn.elements[10]*=m,e.setFromRotationMatrix(Vn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Nn,c=!1){let l=this.elements,f=2*r/(e-t),m=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),d,_;if(c)d=r/(o-r),_=o*r/(o-r);else if(a===Nn)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ts)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=m,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,c=!1){let l=this.elements,f=2/(e-t),m=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),d,_;if(c)d=1/(o-r),_=o/(o-r);else if(a===Nn)d=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ts)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=m,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new Y,Vn=new De,rf=new Y(0,0,0),of=new Y(1,1,1),bi=new Y,so=new Y,Sn=new Y,g0=new De,_0=new An,fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],m=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ge(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return g0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(g0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _0.setFromEuler(this),this.setFromQuaternion(_0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},af=0,x0=new Y,cs=new An,ri=new De,ro=new Y,Ks=new Y,lf=new Y,cf=new An,y0=new Y(1,0,0),v0=new Y(0,1,0),M0=new Y(0,0,1),S0={type:"added"},hf={type:"removed"},hs={type:"childadded",child:null},vl={type:"childremoved",child:null},sn=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new fi,n=new An,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ce}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(y0,t)}rotateY(t){return this.rotateOnAxis(v0,t)}rotateZ(t){return this.rotateOnAxis(M0,t)}translateOnAxis(t,e){return x0.copy(t).applyQuaternion(this.quaternion),this.position.add(x0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(y0,t)}translateY(t){return this.translateOnAxis(v0,t)}translateZ(t){return this.translateOnAxis(M0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Ks,ro,this.up):ri.lookAt(ro,Ks,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ri),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(S0),hs.child=t,this.dispatchEvent(hs),hs.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hf),vl.child=t,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(S0),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,lf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let m=c[l];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),m=o(t.shapes),h=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};sn.DEFAULT_UP=new Y(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pt=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},uf={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],h=f.position.distanceTo(m.position),u=.02,d=.005;l.inputState.pinching&&h>u+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=u-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=vc(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ml(o,r,t+1/3),this.g=Ml(o,r,t),this.b=Ml(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=Ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Me.workingToColorSpace(un.copy(this),t),Math.round(ge(un.r*255,0,255))*65536+Math.round(ge(un.g*255,0,255))*256+Math.round(ge(un.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let m=o-a;switch(l=f<=.5?m/(o+a):m/(2-o-a),o){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=fn){Me.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(oo);let n=rr(Ti.h,oo.h,e),s=rr(Ti.s,oo.s,e),r=rr(Ti.l,oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new re;re.NAMES=Ch;var dr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new Y,oi=new Y,Sl=new Y,ai=new Y,us=new Y,fs=new Y,b0=new Y,bl=new Y,Tl=new Y,wl=new Y,Al=new Ve,El=new Ve,Rl=new Ve,Ri=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),oi.subVectors(n,e),Sl.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(oi),c=Hn.dot(Sl),l=oi.dot(oi),f=oi.dot(Sl),m=o*l-a*a;if(m===0)return r.set(0,0,0),null;let h=1/m,u=(l*c-a*f)*h,d=(o*f-a*c)*h;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(o,ai.y),c.addScaledVector(a,ai.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Al.setScalar(0),El.setScalar(0),Rl.setScalar(0),Al.fromBufferAttribute(t,e),El.fromBufferAttribute(t,n),Rl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Al,r.x),o.addScaledVector(El,r.y),o.addScaledVector(Rl,r.z),o}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),oi.subVectors(t,e),Hn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Hn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,n),fs.subVectors(r,n),bl.subVectors(t,n);let c=us.dot(bl),l=fs.dot(bl);if(c<=0&&l<=0)return e.copy(n);Tl.subVectors(t,s);let f=us.dot(Tl),m=fs.dot(Tl);if(f>=0&&m<=f)return e.copy(s);let h=c*m-f*l;if(h<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(n).addScaledVector(us,o);wl.subVectors(t,r);let u=us.dot(wl),d=fs.dot(wl);if(d>=0&&u<=d)return e.copy(r);let _=u*l-c*d;if(_<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(fs,a);let g=f*d-u*m;if(g<=0&&m-f>=0&&u-d>=0)return b0.subVectors(r,s),a=(m-f)/(m-f+(u-d)),e.copy(s).addScaledVector(b0,a);let p=1/(g+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(us,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),lo.subVectors(this.max,$s),ds.subVectors(t.a,$s),ps.subVectors(t.b,$s),ms.subVectors(t.c,$s),wi.subVectors(ps,ds),Ai.subVectors(ms,ps),Xi.subVectors(ds,ms);let e=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return!Cl(e,ds,ps,ms,lo)||(e=[1,0,0,0,1,0,0,0,1],!Cl(e,ds,ps,ms,lo))?!1:(co.crossVectors(wi,Ai),e=[co.x,co.y,co.z],Cl(e,ds,ps,ms,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Wn=new Y,ao=new jn,ds=new Y,ps=new Y,ms=new Y,wi=new Y,Ai=new Y,Xi=new Y,$s=new Y,lo=new Y,co=new Y,qi=new Y;function Cl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),f=n.dot(qi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Ye=new Y,ho=new Mt,ff=0,wn=class extends Xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ff++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?Sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Eh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rh(t,this.array)}};var pr=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},df=new jn,js=new Y,Pl=new Y,Pi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Pl)),this.expandByPoint(js.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pf=0,Dn=new De,Il=new sn,gs=new Y,bn=new jn,Qs=new jn,en=new Y,be=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(bn.min,Qs.min),bn.expandByPoint(en),en.addVectors(bn.max,Qs.max),bn.expandByPoint(en)):(bn.expandByPoint(Qs.min),bn.expandByPoint(Qs.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)en.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(t,l),en.add(gs)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new Y,c[I]=new Y;let f=new Y,m=new Y,h=new Y,u=new Mt,d=new Mt,_=new Mt,g=new Y,p=new Y;function y(I,R,A){l[I]=l[R]=l[A]=1,f.fromBufferAttribute(n,I),m.fromBufferAttribute(n,R),h.fromBufferAttribute(n,A),u.fromBufferAttribute(r,I),d.fromBufferAttribute(r,R),_.fromBufferAttribute(r,A),m.sub(f),h.sub(f),d.sub(u),_.sub(u);let P=1/(d.x*_.y-_.x*d.y);isFinite(P)&&(g.copy(m).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(P),p.copy(h).multiplyScalar(d.x).addScaledVector(m,-_.x).multiplyScalar(P),a[I].add(g),a[R].add(g),a[A].add(g),c[I].add(p),c[R].add(p),c[A].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,R=M.length;I<R;++I){let A=M[I],P=A.start,L=A.count;for(let w=P,D=P+L;w<D;w+=3)y(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let v=new Y,T=new Y,S=new Y,x=new Y;function b(I){S.fromBufferAttribute(s,I),x.copy(S);let R=a[I];v.copy(R),v.sub(S.multiplyScalar(S.dot(R))).normalize(),T.crossVectors(x,R);let P=T.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,R=n.count;I<R;++I)l[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,l=new Y,f=new Y,m=new Y;if(t)for(let h=0,u=t.count;h<u;h+=3){let d=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,m=a.normalized,h=new l.constructor(c.length*f),u=0,d=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*f;for(let p=0;p<f;p++)h[d++]=l[u++]}return new wn(h,f,m)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,m=l.length;f<m;f++){let h=l[f],u=t(h,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let m=0,h=l.length;m<h;m++){let u=l[m];f.push(u.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],m=r[l];for(let h=0,u=m.length;h<u;h++)f.push(m[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ll=new Y,mf=new Y,gf=new ce,Tn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ll.subVectors(n,e).cross(mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ll),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gf.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_f=0,Ii=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Gs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=tc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new Y,Dl=new Y,uo=new Y,fo=new Y,Is=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dl.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),fo.copy(this.origin).sub(Dl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(uo),a=fo.dot(this.direction),c=-fo.dot(uo),l=fo.lengthSq(),f=Math.abs(1-o*o),m,h,u,d;if(f>0)if(m=o*c-a,h=o*a-c,d=r*f,m>=0)if(h>=-d)if(h<=d){let _=1/f;m*=_,h*=_,u=m*(m+o*h+2*a)+h*(o*m+h+2*c)+l}else h=r,m=Math.max(0,-(o*h+a)),u=-m*m+h*(h+2*c)+l;else h=-r,m=Math.max(0,-(o*h+a)),u=-m*m+h*(h+2*c)+l;else h<=-d?(m=Math.max(0,-(-o*r+a)),h=m>0?-r:Math.min(Math.max(-r,-c),r),u=-m*m+h*(h+2*c)+l):h<=d?(m=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+l):(m=Math.max(0,-(o*r+a)),h=m>0?r:Math.min(Math.max(-r,-c),r),u=-m*m+h*(h+2*c)+l);else h=o>0?-r:r,m=Math.max(0,-(o*h+a)),u=-m*m+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Dl).addScaledVector(uo,h),u}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-h.z)*m,c=(t.max.z-h.z)*m):(a=(t.max.z-h.z)*m,c=(t.min.z-h.z)*m),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,m=t.x-o.x,h=t.y-o.y,u=t.z-o.z,d=e.x-o.x,_=e.y-o.y,g=e.z-o.z,p=n.x-o.x,y=n.y-o.y,M=n.z-o.z,v=Math.abs(c),T=Math.abs(l),S=Math.abs(f),x,b,I,R,A,P,L,w,D,B,N,U;if(v>=T&&v>=S?(I=c,P=m,D=d,U=p,c>=0?(x=l,b=f,R=h,A=u,L=_,w=g,B=y,N=M):(x=f,b=l,R=u,A=h,L=g,w=_,B=M,N=y)):T>=S?(I=l,P=h,D=_,U=y,l>=0?(x=f,b=c,R=u,A=m,L=g,w=d,B=M,N=p):(x=c,b=f,R=m,A=u,L=d,w=g,B=p,N=M)):(I=f,P=u,D=g,U=M,f>=0?(x=c,b=l,R=m,A=h,L=d,w=_,B=p,N=y):(x=l,b=c,R=h,A=m,L=_,w=d,B=y,N=p)),I===0)return null;let G=x/I,O=b/I,z=1/I,X=R-G*P,$=A-O*P,H=L-G*D,Q=w-O*D,ht=B-G*U,vt=N-O*U,mt=ht*Q-vt*H,St=X*vt-$*ht,Ht=H*$-Q*X;if(s){if(mt<0||St<0||Ht<0)return null}else if((mt<0||St<0||Ht<0)&&(mt>0||St>0||Ht>0))return null;let yt=mt+St+Ht;if(yt===0)return null;let tt=z*(mt*P+St*D+Ht*U);return(yt>0?tt<0:tt>0)?null:this.at(tt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ls=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},T0=new De,Yi=new Is,po=new Pi,w0=new Y,mo=new Y,go=new Y,_o=new Y,Nl=new Y,xo=new Y,A0=new Y,yo=new Y,on=class extends sn{constructor(t=new be,e=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],m=r[c];f!==0&&(Nl.fromBufferAttribute(m,t),o?xo.addScaledVector(Nl,f):xo.addScaledVector(Nl.sub(e),f))}e.add(xo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(po.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(po,w0)===null||Yi.origin.distanceToSquared(w0)>(t.far-t.near)**2))&&(T0.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(T0),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=h.length;d<_;d++){let g=h[d],p=o[g.materialIndex],y=Math.max(g.start,u.start),M=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,T=M;v<T;v+=3){let S=a.getX(v),x=a.getX(v+1),b=a.getX(v+2);s=vo(this,p,t,n,l,f,m,S,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=d,p=_;g<p;g+=3){let y=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=vo(this,o,t,n,l,f,m,y,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,_=h.length;d<_;d++){let g=h[d],p=o[g.materialIndex],y=Math.max(g.start,u.start),M=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,T=M;v<T;v+=3){let S=v,x=v+1,b=v+2;s=vo(this,p,t,n,l,f,m,S,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let g=d,p=_;g<p;g+=3){let y=g,M=g+1,v=g+2;s=vo(this,o,t,n,l,f,m,y,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function xf(i,t,e,n,s,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Bi,a),c===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(yo);return l<e.near||l>e.far?null:{distance:l,point:yo.clone(),object:i}}function vo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,mo),i.getVertexPosition(c,go),i.getVertexPosition(l,_o);let f=xf(i,t,e,n,mo,go,_o,A0);if(f){let m=new Y;Ri.getBarycoord(A0,mo,go,_o,m),s&&(f.uv=Ri.getInterpolatedAttribute(s,a,c,l,m,new Mt)),r&&(f.uv1=Ri.getInterpolatedAttribute(r,a,c,l,m,new Mt)),o&&(f.normal=Ri.getInterpolatedAttribute(o,a,c,l,m,new Y),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new Y,materialIndex:0};Ri.getNormal(mo,go,_o,h.normal),f.face=h,f.barycoord=m}return f}var gr=class extends dn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=nn,f=nn,m,h){super(null,o,a,c,l,f,s,r,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new De,E0=new De,Mo=[],R0=new jn,yf=new De,tr=new on,er=new Pi,_r=class extends on{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),R0.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(R0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),er.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),E0.multiplyMatrices(n,_s),tr.matrixWorld=E0,tr.raycast(t,Mo);for(let o=0,a=Mo.length;o<a;o++){let c=Mo[o];c.instanceId=r,c.object=this,e.push(c)}Mo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gr(new Float32Array(s*this.count),s,this.count,ga,On));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zi=new Pi,vf=new Mt(.5,.5),So=new Y,Li=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],m=r[5],h=r[6],u=r[7],d=r[8],_=r[9],g=r[10],p=r[11],y=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,u-f,p-d,T-y).normalize(),s[1].setComponents(l+o,u+f,p+d,T+y).normalize(),s[2].setComponents(l+a,u+m,p+_,T+M).normalize(),s[3].setComponents(l-a,u-m,p-_,T-M).normalize(),n)s[4].setComponents(c,h,g,v).normalize(),s[5].setComponents(l-c,u-h,p-g,T-v).normalize();else if(s[4].setComponents(l-c,u-h,p-g,T-v).normalize(),e===Nn)s[5].setComponents(l+c,u+h,p+g,T+v).normalize();else if(e===Ts)s[5].setComponents(c,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=vf.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},C0=new De,Ho=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];C0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(C0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Li),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xr=class extends dn{constructor(t=[],e=ts,n,s,r,o,a,c,l,f){super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yr=class extends dn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends dn{constructor(t,e,n=qn,s,r,o,a=nn,c=nn,l,f=ui,m=1){if(f!==ui&&f!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:m};super(h,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vr=class extends di{constructor(t,e=qn,n=ts,s,r,o=nn,a=nn,c,l=ui){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wt=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],m=[],h=0,u=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(m,2));function d(_,g,p,y,M,v,T,S,x,b,I){let R=v/x,A=T/b,P=v/2,L=T/2,w=S/2,D=x+1,B=b+1,N=0,U=0,G=new Y;for(let O=0;O<B;O++){let z=O*A-L;for(let X=0;X<D;X++){let $=X*R-P;G[_]=$*y,G[g]=z*M,G[p]=w,l.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[p]=S>0?1:-1,f.push(G.x,G.y,G.z),m.push(X/x),m.push(1-O/b),N+=1}}for(let O=0;O<b;O++)for(let z=0;z<x;z++){let X=h+z+D*O,$=h+z+D*(O+1),H=h+(z+1)+D*(O+1),Q=h+(z+1)+D*O;c.push(X,$,Q),c.push($,H,Q),U+=6}a.addGroup(u,U,I),u+=U,h+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Et=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],h=[],u=[],d=0,_=[],g=n/2,p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function y(){let v=new Y,T=new Y,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let I=[],R=b/r,A=R*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,w=L*c+a,D=Math.sin(w),B=Math.cos(w);T.x=A*D,T.y=-R*n+g,T.z=A*B,m.push(T.x,T.y,T.z),v.set(D,x,B).normalize(),h.push(v.x,v.y,v.z),u.push(L,1-R),I.push(d++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=_[I][b],A=_[I+1][b],P=_[I+1][b+1],L=_[I][b+1];(t>0||I!==0)&&(f.push(R,A,L),S+=3),(e>0||I!==r-1)&&(f.push(A,P,L),S+=3)}l.addGroup(p,S,0),p+=S}function M(v){let T=d,S=new Mt,x=new Y,b=0,I=v===!0?t:e,R=v===!0?1:-1;for(let P=1;P<=s;P++)m.push(0,g*R,0),h.push(0,R,0),u.push(.5,.5),d++;let A=d;for(let P=0;P<=s;P++){let w=P/s*c+a,D=Math.cos(w),B=Math.sin(w);x.x=I*B,x.y=g*R,x.z=I*D,m.push(x.x,x.y,x.z),h.push(0,R,0),S.x=D*.5+.5,S.y=B*.5*R+.5,u.push(S.x,S.y),d++}for(let P=0;P<s;P++){let L=T+P,w=A+P;v===!0?f.push(w,w+1,L):f.push(w+1,w,L),b+=3}l.addGroup(p,b,v===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pn=class i extends Et{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],h=n[s+1]-f,u=(o-f)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Mt:new Y);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],o=[],a=new Y,c=new De;for(let u=0;u<=t;u++){let d=u/t;s[u]=this.getTangentAt(d,new Y)}r[0]=new Y,o[0]=new Y;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ge(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,d))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ge(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],u*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),h=c-this.aX,u=l-this.aY;c=h*f-u*m+this.aX,l=h*m+u*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wo=class extends Ns{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,m){let h=(o-r)/l-(a-r)/(l+f)+(a-o)/f,u=(a-o)/f-(c-o)/(f+m)+(c-a)/m;h*=f,u*=f,s(o,a,h,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var P0=new Y,I0=new Y,Ul=new bc,Fl=new bc,Ol=new bc,Un=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(I0.subVectors(s[0],s[1]).add(s[0]),l=I0);let m=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(P0.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=P0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(m),u),_=Math.pow(m.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(f),u);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),Ul.initNonuniformCatmullRom(l.x,m.x,h.x,f.x,d,_,g),Fl.initNonuniformCatmullRom(l.y,m.y,h.y,f.y,d,_,g),Ol.initNonuniformCatmullRom(l.z,m.z,h.z,f.z,d,_,g)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(l.x,m.x,h.x,f.x,this.tension),Fl.initCatmullRom(l.y,m.y,h.y,f.y,this.tension),Ol.initCatmullRom(l.z,m.z,h.z,f.z,this.tension));return n.set(Ul.calc(c),Fl.calc(c),Ol.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function L0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Mf(i,t){let e=1-i;return e*e*t}function Sf(i,t){return 2*(1-i)*i*t}function bf(i,t){return i*i*t}function or(i,t,e,n){return Mf(i,t)+Sf(i,e)+bf(i,n)}function Tf(i,t){let e=1-i;return e*e*e*t}function wf(i,t){let e=1-i;return 3*e*e*i*t}function Af(i,t){return 3*(1-i)*i*i*t}function Ef(i,t){return i*i*i*t}function ar(i,t,e,n,s){return Tf(i,t)+wf(i,e)+Af(i,n)+Ef(i,s)}var Sr=class extends Rn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends Rn{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y),ar(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},br=class extends Rn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Rn{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends Rn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wr=class extends Rn{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y),or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(L0(a,c.x,l.x,f.x,m.x),L0(a,c.y,l.y,f.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Yo=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:Un,CubicBezierCurve:Sr,CubicBezierCurve3:Xo,EllipseCurve:Ns,LineCurve:br,LineCurve3:qo,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:wr,SplineCurve:Ar}),Zo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},we=class extends Zo{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new br(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Tr(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Sr(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ar(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Ns(t,e,n,s,r,o,a,c);if(this.curves.length>0){let m=l.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bt=class extends we{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new we().fromJSON(s))}return this}};function Rf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ph(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Df(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let f=a,m=c;for(let h=e;h<s;h+=e){let u=i[h],d=i[h+1];u<a&&(a=u),d<c&&(c=d),u>f&&(f=u),d>m&&(m=d)}l=Math.max(f-a,m-c),l=l!==0?32767/l:0}return Er(r,o,e,a,c,l,0),o}function Ph(i,t,e,n,s){let r;if(s===Wf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=D0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=D0(o/n|0,i[o],i[o+1],r);return r&&Us(r,r.next)&&(Cr(r),r=r.next),r}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Us(e,e.next)||We(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Bf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Pf(i,n,s,r):Cf(i)){t.push(c.i,i.i,l.i),Cr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=If(Ji(i),t),Er(i,t,e,n,s,r,2)):o===2&&Lf(i,t,e,n,s,r):Er(Ji(i),t,e,n,s,r,1);break}}}function Cf(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,f=Math.min(s,r,o),m=Math.min(a,c,l),h=Math.max(s,r,o),u=Math.max(a,c,l),d=n.next;for(;d!==t;){if(d.x>=f&&d.x<=h&&d.y>=m&&d.y<=u&&nr(s,a,r,c,o,l,d.x,d.y)&&We(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Pf(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,m=r.y,h=o.y,u=Math.min(a,c,l),d=Math.min(f,m,h),_=Math.max(a,c,l),g=Math.max(f,m,h),p=Hl(u,d,t,e,n),y=Hl(_,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=y;){if(M.x>=u&&M.x<=_&&M.y>=d&&M.y<=g&&M!==s&&M!==o&&nr(a,f,c,m,l,h,M.x,M.y)&&We(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=_&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&nr(a,f,c,m,l,h,v.x,v.y)&&We(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=_&&M.y>=d&&M.y<=g&&M!==s&&M!==o&&nr(a,f,c,m,l,h,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=_&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&nr(a,f,c,m,l,h,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function If(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Us(n,s)&&Lh(n,e,e.next,s)&&Rr(n,s)&&Rr(s,n)&&(t.push(n.i,e.i,s.i),Cr(e),Cr(e.next),e=i=s),e=e.next}while(e!==i);return Ji(e)}function Lf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gf(o,a)){let c=Dh(o,a);o=Ji(o,o.next),c=Ji(c,c.next),Er(o,t,e,n,s,r,0),Er(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Df(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Ph(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(zf(l))}s.sort(Nf);for(let r=0;r<s.length;r++)e=Uf(s[r],e);return e}function Nf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Uf(i,t){let e=Ff(i,t);if(!e)return t;let n=Dh(e,i);return Ji(n,n.next),Ji(e,e.next)}function Ff(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Us(i,e))return e;do{if(Us(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ih(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);Rr(e,i)&&(m<f||m===f&&(e.x>o.x||e.x===o.x&&Of(o,e)))&&(o=e,f=m)}e=e.next}while(e!==a);return o}function Of(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Bf(i,t,e,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kf(s)}function kf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ih(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function nr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ih(i,t,e,n,s,r,o,a)}function Gf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vf(i,t)&&(Rr(i,t)&&Rr(t,i)&&Hf(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Us(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Us(i,t){return i.x===t.x&&i.y===t.y}function Lh(i,t,e,n){let s=To(We(i,t,e)),r=To(We(i,t,n)),o=To(We(e,n,i)),a=To(We(e,n,t));return!!(s!==r&&o!==a||s===0&&bo(i,e,t)||r===0&&bo(i,n,t)||o===0&&bo(e,i,n)||a===0&&bo(e,t,n))}function bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function To(i){return i>0?1:i<0?-1:0}function Vf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rr(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Hf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dh(i,t){let e=Wl(i.i,i.x,i.y),n=Wl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function D0(i,t,e,n){let s=Wl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xl=class{static triangulate(t,e,n=2){return Rf(t,e,n)}},$n=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];N0(t),U0(n,t);let o=t.length;e.forEach(N0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,U0(n,e[c]);let a=Xl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function N0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function U0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pi=class i extends be{constructor(t=new bt([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Xf,M,v=!1,T,S,x,b;if(p){M=p.getSpacedPoints(f),v=!0,h=!1;let j=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(f,j),S=new Y,x=new Y,b=new Y}h||(g=0,u=0,d=0,_=0);let I=a.extractPoints(l),R=I.shape,A=I.holes;if(!$n.isClockWise(R)){R=R.reverse();for(let j=0,et=A.length;j<et;j++){let rt=A[j];$n.isClockWise(rt)&&(A[j]=rt.reverse())}}function L(j){let rt=10000000000000001e-36,ft=j[0];for(let gt=1;gt<=j.length;gt++){let kt=gt%j.length,At=j[kt],Zt=At.x-ft.x,$t=At.y-ft.y,de=Zt*Zt+$t*$t,J=Math.max(Math.abs(At.x),Math.abs(At.y),Math.abs(ft.x),Math.abs(ft.y)),Oe=rt*J*J;if(de<=Oe){j.splice(kt,1),gt--;continue}ft=At}}L(R),A.forEach(L);let w=A.length,D=R;for(let j=0;j<w;j++){let et=A[j];R=R.concat(et)}function B(j,et,rt){return et||ae("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(et,rt)}let N=R.length;function U(j,et,rt){let ft,gt,kt,At=j.x-et.x,Zt=j.y-et.y,$t=rt.x-j.x,de=rt.y-j.y,J=At*At+Zt*Zt,Oe=At*de-Zt*$t;if(Math.abs(Oe)>Number.EPSILON){let pe=Math.sqrt(J),Ae=Math.sqrt($t*$t+de*de),It=et.x-Zt/pe,Ne=et.y+At/pe,Xt=rt.x-de/Ae,le=rt.y+$t/Ae,V=((Xt-It)*de-(le-Ne)*$t)/(At*de-Zt*$t);ft=It+At*V-j.x,gt=Ne+Zt*V-j.y;let F=ft*ft+gt*gt;if(F<=2)return new Mt(ft,gt);kt=Math.sqrt(F/2)}else{let pe=!1;At>Number.EPSILON?$t>Number.EPSILON&&(pe=!0):At<-Number.EPSILON?$t<-Number.EPSILON&&(pe=!0):Math.sign(Zt)===Math.sign(de)&&(pe=!0),pe?(ft=-Zt,gt=At,kt=Math.sqrt(J)):(ft=At,gt=Zt,kt=Math.sqrt(J/2))}return new Mt(ft/kt,gt/kt)}let G=[];for(let j=0,et=D.length,rt=et-1,ft=j+1;j<et;j++,rt++,ft++)rt===et&&(rt=0),ft===et&&(ft=0),G[j]=U(D[j],D[rt],D[ft]);let O=[],z,X=G.concat();for(let j=0,et=w;j<et;j++){let rt=A[j];z=[];for(let ft=0,gt=rt.length,kt=gt-1,At=ft+1;ft<gt;ft++,kt++,At++)kt===gt&&(kt=0),At===gt&&(At=0),z[ft]=U(rt[ft],rt[kt],rt[At]);O.push(z),X=X.concat(z)}let $;if(g===0)$=$n.triangulateShape(D,A);else{let j=[],et=[];for(let rt=0;rt<g;rt++){let ft=rt/g,gt=u*Math.cos(ft*Math.PI/2),kt=d*Math.sin(ft*Math.PI/2)+_;for(let At=0,Zt=D.length;At<Zt;At++){let $t=B(D[At],G[At],kt);St($t.x,$t.y,-gt),ft===0&&j.push($t)}for(let At=0,Zt=w;At<Zt;At++){let $t=A[At];z=O[At];let de=[];for(let J=0,Oe=$t.length;J<Oe;J++){let pe=B($t[J],z[J],kt);St(pe.x,pe.y,-gt),ft===0&&de.push(pe)}ft===0&&et.push(de)}}$=$n.triangulateShape(j,et)}let H=$.length,Q=d+_;for(let j=0;j<N;j++){let et=h?B(R[j],X[j],Q):R[j];v?(x.copy(T.normals[0]).multiplyScalar(et.x),S.copy(T.binormals[0]).multiplyScalar(et.y),b.copy(M[0]).add(x).add(S),St(b.x,b.y,b.z)):St(et.x,et.y,0)}for(let j=1;j<=f;j++)for(let et=0;et<N;et++){let rt=h?B(R[et],X[et],Q):R[et];v?(x.copy(T.normals[j]).multiplyScalar(rt.x),S.copy(T.binormals[j]).multiplyScalar(rt.y),b.copy(M[j]).add(x).add(S),St(b.x,b.y,b.z)):St(rt.x,rt.y,m/f*j)}for(let j=g-1;j>=0;j--){let et=j/g,rt=u*Math.cos(et*Math.PI/2),ft=d*Math.sin(et*Math.PI/2)+_;for(let gt=0,kt=D.length;gt<kt;gt++){let At=B(D[gt],G[gt],ft);St(At.x,At.y,m+rt)}for(let gt=0,kt=A.length;gt<kt;gt++){let At=A[gt];z=O[gt];for(let Zt=0,$t=At.length;Zt<$t;Zt++){let de=B(At[Zt],z[Zt],ft);v?St(de.x,de.y+M[f-1].y,M[f-1].x+rt):St(de.x,de.y,m+rt)}}}ht(),vt();function ht(){let j=s.length/3;if(h){let et=0,rt=N*et;for(let ft=0;ft<H;ft++){let gt=$[ft];Ht(gt[2]+rt,gt[1]+rt,gt[0]+rt)}et=f+g*2,rt=N*et;for(let ft=0;ft<H;ft++){let gt=$[ft];Ht(gt[0]+rt,gt[1]+rt,gt[2]+rt)}}else{for(let et=0;et<H;et++){let rt=$[et];Ht(rt[2],rt[1],rt[0])}for(let et=0;et<H;et++){let rt=$[et];Ht(rt[0]+N*f,rt[1]+N*f,rt[2]+N*f)}}n.addGroup(j,s.length/3-j,0)}function vt(){let j=s.length/3,et=0;mt(D,et),et+=D.length;for(let rt=0,ft=A.length;rt<ft;rt++){let gt=A[rt];mt(gt,et),et+=gt.length}n.addGroup(j,s.length/3-j,1)}function mt(j,et){let rt=j.length;for(;--rt>=0;){let ft=rt,gt=rt-1;gt<0&&(gt=j.length-1);for(let kt=0,At=f+g*2;kt<At;kt++){let Zt=N*kt,$t=N*(kt+1),de=et+ft+Zt,J=et+gt+Zt,Oe=et+gt+$t,pe=et+ft+$t;yt(de,J,Oe,pe)}}}function St(j,et,rt){c.push(j),c.push(et),c.push(rt)}function Ht(j,et,rt){tt(j),tt(et),tt(rt);let ft=s.length/3,gt=y.generateTopUV(n,s,ft-3,ft-2,ft-1);lt(gt[0]),lt(gt[1]),lt(gt[2])}function yt(j,et,rt,ft){tt(j),tt(et),tt(ft),tt(et),tt(rt),tt(ft);let gt=s.length/3,kt=y.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);lt(kt[0]),lt(kt[1]),lt(kt[3]),lt(kt[1]),lt(kt[2]),lt(kt[3])}function tt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function lt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yo[s.type]().fromJSON(s)),new i(n,t.options)}},Xf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],f=t[s*3+1];return[new Mt(r,o),new Mt(a,c),new Mt(l,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],m=t[n*3+2],h=t[s*3],u=t[s*3+1],d=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new Mt(o,1-c),new Mt(l,1-m),new Mt(h,1-d),new Mt(_,1-p)]:[new Mt(a,1-c),new Mt(f,1-m),new Mt(u,1-d),new Mt(g,1-p)]}};function qf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ki=class i extends be{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,m=new Y,h=new Mt,u=new Y,d=new Y,_=new Y,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-g,u.z=p*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-g,u.z=p*0,d.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(d)}for(let y=0;y<=e;y++){let M=n+y*f*s,v=Math.sin(M),T=Math.cos(M);for(let S=0;S<=t.length-1;S++){m.x=t[S].x*v,m.y=t[S].y,m.z=t[S].x*T,o.push(m.x,m.y,m.z),h.x=y/e,h.y=S/(t.length-1),a.push(h.x,h.y);let x=c[3*S+0]*v,b=c[3*S+1],I=c[3*S+0]*T;l.push(x,b,I)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,T=v,S=v+t.length,x=v+t.length+1,b=v+1;r.push(T,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Qn=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,m=t/a,h=e/c,u=[],d=[],_=[],g=[];for(let p=0;p<f;p++){let y=p*h-o;for(let M=0;M<l;M++){let v=M*m-r;d.push(v,-y,0),_.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let M=y+l*p,v=y+l*(p+1),T=y+1+l*(p+1),S=y+1+l*p;u.push(M,v,S),u.push(v,T,S)}this.setIndex(u),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pe=class i extends be{constructor(t=new bt([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function l(f){let m=s.length/3,h=f.extractPoints(e),u=h.shape,d=h.holes;$n.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=d.length;g<p;g++){let y=d[g];$n.isClockWise(y)===!0&&(d[g]=y.reverse())}let _=$n.triangulateShape(u,d);for(let g=0,p=d.length;g<p;g++){let y=d[g];u=u.concat(y)}for(let g=0,p=u.length;g<p;g++){let y=u[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=_.length;g<p;g++){let y=_[g],M=y[0]+m,v=y[1]+m,T=y[2]+m;n.push(M,v,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Yf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Yf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ge=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],m=new Y,h=new Y,u=[],d=[],_=[],g=[];for(let p=0;p<=n;p++){let y=[],M=p/n,v=o+M*a,T=t*Math.cos(v),S=Math.sqrt(t*t-T*T),x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let I=b/e,R=s+I*r;m.x=-S*Math.cos(R),m.y=T,m.z=S*Math.sin(R),d.push(m.x,m.y,m.z),h.copy(m).normalize(),_.push(h.x,h.y,h.z),g.push(I+x,1-M),y.push(l++)}f.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let M=f[p][y+1],v=f[p][y],T=f[p+1][y],S=f[p+1][y+1];(p!==0||o>0)&&u.push(M,v,S),(p!==n-1||c<Math.PI)&&u.push(v,T,S)}this.setIndex(u),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ze=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],f=[],m=[],h=new Y,u=new Y,d=new Y;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let p=0;p<=s;p++){let y=p/s*r;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),l.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),f.push(d.x,d.y,d.z),m.push(p/s),m.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,M=(s+1)*(_-1)+g,v=(s+1)*_+g;c.push(p,y,v),c.push(y,M,v)}this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Fs=class i extends be{constructor(t=new wr(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Y,c=new Y,l=new Mt,f=new Y,m=[],h=[],u=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function _(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),y(),p()}function g(M){f=t.getPointAt(M/e,f);let v=o.normals[M],T=o.binormals[M];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,b=Math.sin(x),I=-Math.cos(x);c.x=I*v.x+b*T.x,c.y=I*v.y+b*T.y,c.z=I*v.z+b*T.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,m.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let T=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),x=(s+1)*M+v,b=(s+1)*(M-1)+v;d.push(T,S,b),d.push(S,x,b)}}function y(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)l.x=M/e,l.y=v/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Yo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(F0(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(F0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function F0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Nh={clone:is,merge:gn},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jo=class extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ko=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$o=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends Di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gl:r=t,a=2*e-n;break;case Vl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gl:o=t,c=2*n-e;break;case Vl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,u=this._weightNext,d=(n-e)/(s-e),_=d*d,g=_*d,p=-h*g+2*h*_-h*d,y=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*d+1,M=(-1-u)*g+(1.5+u)*_+.5*d,v=u*g-u*_;for(let T=0;T!==a;++T)r[T]=p*o[f+T]+y*o[l+T]+M*o[c+T]+v*o[m+T];return r}},Qo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(s-e),m=1-f;for(let h=0;h!==a;++h)r[h]=o[l+h]*m+o[c+h]*f;return r}},ta=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ea=class extends Di{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this.inTangents,m=this.outTangents;if(!f||!m){let d=(n-e)/(s-e),_=1-d;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*d;return r}let h=a*2,u=t-1;for(let d=0;d!==a;++d){let _=o[l+d],g=o[c+d],p=u*h+d*2,y=m[p],M=m[p+1],v=t*h+d*2,T=f[v],S=f[v+1],x=jf(n,e,y,T,s);r[d]=Uh(x,_,M,S,g)}return r}};function Uh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $f(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Uh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=$f(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wo(t.settings)&&(n.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case kl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wo(this.settings)&&(O0(this.settings.inTangents,t),O0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wo(this.settings)&&(B0(this.settings.inTangents,t),B0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ae("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ae("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ku(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ae("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let m=a*n,h=m-n,u=m+n;for(let d=0;d!==n;++d){let _=e[m+d];if(_!==e[h+d]||_!==e[u+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let m=a*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[m+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function O0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function B0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=ko;var Ni=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=lr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};na.prototype.ValueTypeName="color";var ia=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ia.prototype.ValueTypeName="number";var sa=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)An.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pr=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=lr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="vector";var Po={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(k0(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!k0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function k0(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var oa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return l.push(f,m),this},this.removeHandler=function(f){let m=l.indexOf(f);return m!==-1&&l.splice(m,2),this},this.getHandler=function(f){for(let m=0,h=l.length;m<h;m+=2){let u=l[m],d=l[m+1];if(u.global&&(u.lastIndex=0),u.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fh=new oa,Os=class{constructor(t){this.manager=t!==void 0?t:Fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=new WeakMap,aa=class extends Os{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Po.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let m=ys.get(o);m===void 0&&(m=[],ys.set(o,m)),m.push({onLoad:e,onError:s})}return o}let a=ws("img");function c(){f(),e&&e(this);let m=ys.get(this)||[];for(let h=0;h<m.length;h++){let u=m[h];u.onLoad&&u.onLoad(this)}ys.delete(this),r.manager.itemEnd(t)}function l(m){f(),s&&s(m),Po.remove(`image:${t}`);let h=ys.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onError&&d.onError(m)}ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Po.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ir=class extends Os{constructor(t){super(t)}load(t,e,n,s){let r=new dn,o=new aa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Lr=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Dr=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bl=new De,z0=new Y,G0=new Y,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;z0.setFromMatrixPosition(t.matrixWorld),e.position.copy(z0),G0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(G0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ao=new Y,Eo=new An,Jn=new Y,Nr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ao,Eo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Eo,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ao,Eo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Eo,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ei=new Y,V0=new Mt,H0=new Mt,xn=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Es*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,V0,H0),e.subVectors(H0,V0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ur=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ql=class extends la{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new ql}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vs=-90,Ms=1,Bs=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(vs,Ms,t,e);s.layers=this.layers,this.add(s);let r=new xn(vs,Ms,t,e);r.layers=this.layers,this.add(r);let o=new xn(vs,Ms,t,e);o.layers=this.layers,this.add(o);let a=new xn(vs,Ms,t,e);a.layers=this.layers,this.add(a);let c=new xn(vs,Ms,t,e);c.layers=this.layers,this.add(c);let l=new xn(vs,Ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,h,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ca=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wc="\\[\\]\\.:\\/",Qf=new RegExp("["+wc+"]","g"),Ac="[^"+wc+"]",t1="[^"+wc.replace("\\.","")+"]",e1=/((?:WC+[\/:])*)/.source.replace("WC",Ac),n1=/(WCOD+)?/.source.replace("WCOD",t1),i1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),s1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),r1=new RegExp("^"+e1+n1+i1+s1+"$"),o1=["material","materials","bones","map"],Yl=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qf,"")}static parseTrackName(t){let e=r1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);o1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Yl;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l5=new Float32Array(1);var ks=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Zl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Or=class extends Xn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ec(i,t,e,n){let s=a1(n);switch(e){case dc:return i*t;case ga:return i*t/s.components*s.byteLength;case _a:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case xa:return i*t*2/s.components*s.byteLength;case pc:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case ya:return i*t*4/s.components*s.byteLength;case zr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:case ba:return Math.max(i,16)*Math.max(t,8)/4;case va:case Sa:return Math.max(i,8)*Math.max(t,8)/2;case Ta:case wa:case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Wr:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wa:case Xa:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ya:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xr:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a1(i){switch(i){case vn:case cc:return{byteLength:1,components:1};case Hs:case hc:case Yn:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case qn:case da:case On:return{byteLength:4,components:1};case uc:case fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function su(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function p1(i){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,m=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,c,l){let f=c.array,m=c.updateRanges;if(i.bindBuffer(l,a),m.length===0)i.bufferSubData(l,0,f);else{m.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<m.length;u++){let d=m[h],_=m[u];_.start<=d.start+d.count+1?d.count=Math.max(d.count,_.start+_.count-d.start):(++h,m[h]=_)}m.length=h+1;for(let u=0,d=m.length;u<d;u++){let _=m[u];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var m1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g1=`#ifdef USE_ALPHAHASH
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
#endif`,_1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M1=`#ifdef USE_AOMAP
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
#endif`,S1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b1=`#ifdef USE_BATCHING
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
#endif`,T1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R1=`#ifdef USE_IRIDESCENCE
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
#endif`,C1=`#ifdef USE_BUMPMAP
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B1=`#define PI 3.141592653589793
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
} // validated`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W1="gl_FragColor = linearToOutputTexel( gl_FragColor );",X1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ed=`#ifdef USE_GRADIENTMAP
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
}`,nd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,od=`#ifdef USE_ENVMAP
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
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ud=`PhysicalMaterial material;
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
#endif`,fd=`uniform sampler2D dfgLUT;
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
}`,dd=`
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Md=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Td=`#if defined( USE_POINTS_UV )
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
#endif`,wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Od=`#ifdef USE_NORMALMAP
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
#endif`,Bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qd=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mp=`uniform sampler2D t2D;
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform float backgroundBlurriness;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,Mp=`#if DEPTH_PACKING == 3200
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
}`,Sp=`#define DISTANCE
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
}`,bp=`#define DISTANCE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`uniform float scale;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Pp=`#define LAMBERT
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
}`,Ip=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Dp=`#define MATCAP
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
}`,Np=`#define NORMAL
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
}`,Up=`#define NORMAL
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
}`,Fp=`#define PHONG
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
}`,Op=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,kp=`#define STANDARD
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
}`,zp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 color;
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
}`,qp=`uniform float rotation;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:m1,alphahash_pars_fragment:g1,alphamap_fragment:_1,alphamap_pars_fragment:x1,alphatest_fragment:y1,alphatest_pars_fragment:v1,aomap_fragment:M1,aomap_pars_fragment:S1,batching_pars_vertex:b1,batching_vertex:T1,begin_vertex:w1,beginnormal_vertex:A1,bsdfs:E1,iridescence_fragment:R1,bumpmap_pars_fragment:C1,clipping_planes_fragment:P1,clipping_planes_pars_fragment:I1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:D1,color_fragment:N1,color_pars_fragment:U1,color_pars_vertex:F1,color_vertex:O1,common:B1,defaultnormal_vertex:k1,displacementmap_pars_vertex:z1,displacementmap_vertex:G1,emissivemap_fragment:V1,emissivemap_pars_fragment:H1,colorspace_fragment:W1,colorspace_pars_fragment:X1,envmap_fragment:q1,envmap_common_pars_fragment:Y1,envmap_pars_fragment:Z1,envmap_pars_vertex:J1,envmap_physical_pars_fragment:od,envmap_vertex:K1,fog_vertex:$1,fog_pars_vertex:j1,fog_fragment:Q1,fog_pars_fragment:td,gradientmap_pars_fragment:ed,lightmap_pars_fragment:nd,lights_lambert_fragment:id,lights_lambert_pars_fragment:sd,lights_pars_begin:rd,lights_toon_fragment:ad,lights_toon_pars_fragment:ld,lights_phong_fragment:cd,lights_phong_pars_fragment:hd,lights_physical_fragment:ud,lights_physical_pars_fragment:fd,lights_fragment_begin:dd,lights_fragment_maps:pd,lights_fragment_end:md,lightprobes_pars_fragment:gd,logdepthbuf_fragment:_d,logdepthbuf_pars_fragment:xd,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:vd,map_fragment:Md,map_pars_fragment:Sd,map_particle_fragment:bd,map_particle_pars_fragment:Td,metalnessmap_fragment:wd,metalnessmap_pars_fragment:Ad,morphinstance_vertex:Ed,morphcolor_vertex:Rd,morphnormal_vertex:Cd,morphtarget_pars_vertex:Pd,morphtarget_vertex:Id,normal_fragment_begin:Ld,normal_fragment_maps:Dd,normal_pars_fragment:Nd,normal_pars_vertex:Ud,normal_vertex:Fd,normalmap_pars_fragment:Od,clearcoat_normal_fragment_begin:Bd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Gd,opaque_fragment:Vd,packing:Hd,premultiplied_alpha_fragment:Wd,project_vertex:Xd,dithering_fragment:qd,dithering_pars_fragment:Yd,roughnessmap_fragment:Zd,roughnessmap_pars_fragment:Jd,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:$d,shadowmap_vertex:jd,shadowmask_pars_fragment:Qd,skinbase_vertex:tp,skinning_pars_vertex:ep,skinning_vertex:np,skinnormal_vertex:ip,specularmap_fragment:sp,specularmap_pars_fragment:rp,tonemapping_fragment:op,tonemapping_pars_fragment:ap,transmission_fragment:lp,transmission_pars_fragment:cp,uv_pars_fragment:hp,uv_pars_vertex:up,uv_vertex:fp,worldpos_vertex:dp,background_vert:pp,background_frag:mp,backgroundCube_vert:gp,backgroundCube_frag:_p,cube_vert:xp,cube_frag:yp,depth_vert:vp,depth_frag:Mp,distance_vert:Sp,distance_frag:bp,equirect_vert:Tp,equirect_frag:wp,linedashed_vert:Ap,linedashed_frag:Ep,meshbasic_vert:Rp,meshbasic_frag:Cp,meshlambert_vert:Pp,meshlambert_frag:Ip,meshmatcap_vert:Lp,meshmatcap_frag:Dp,meshnormal_vert:Np,meshnormal_frag:Up,meshphong_vert:Fp,meshphong_frag:Op,meshphysical_vert:Bp,meshphysical_frag:kp,meshtoon_vert:zp,meshtoon_frag:Gp,points_vert:Vp,points_frag:Hp,shadow_vert:Wp,shadow_frag:Xp,sprite_vert:qp,sprite_frag:Yp},Gt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},ni={basic:{uniforms:gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:gn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:gn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:gn([Gt.points,Gt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:gn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:gn([Gt.common,Gt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:gn([Gt.sprite,Gt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:gn([Gt.common,Gt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:gn([Gt.lights,Gt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ni.physical={uniforms:gn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var $a={r:0,b:0,g:0},Zp=new De,ru=new ce;ru.set(-1,0,0,0,1,0,0,0,1);function Jp(i,t,e,n,s,r){let o=new re(0),a=s===!0?0:1,c,l,f=null,m=0,h=null;function u(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function d(y){let M=!1,v=u(y);v===null?g(o,a):v&&v.isColor&&(g(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,M){let v=u(M);v&&v.isCubeTexture?(l===void 0&&(l=new on(new Wt(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:is(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zp.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ru),l.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ce,(f!==v||m!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,m=v.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new on(new Qn(2,2),new Fn({name:"BackgroundMaterial",uniforms:is(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||m!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,m=v.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,M){y.getRGB($a,Tc(i)),e.buffers.color.setClear($a.r,$a.g,$a.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:d,addToRenderList:_,dispose:p}}function Kp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(A,P,L,w,D){let B=!1,N=m(A,w,L,P);r!==N&&(r=N,l(r.object)),B=u(A,w,L,D),B&&d(A,w,L,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(A,P,L,w),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function f(A){return i.deleteVertexArray(A)}function m(A,P,L,w){let D=w.wireframe===!0,B=n[P.id];B===void 0&&(B={},n[P.id]=B);let N=A.isInstancedMesh===!0?A.id:0,U=B[N];U===void 0&&(U={},B[N]=U);let G=U[L.id];G===void 0&&(G={},U[L.id]=G);let O=G[D];return O===void 0&&(O=h(c()),G[D]=O),O}function h(A){let P=[],L=[],w=[];for(let D=0;D<e;D++)P[D]=0,L[D]=0,w[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:w,object:A,attributes:{},index:null}}function u(A,P,L,w){let D=r.attributes,B=P.attributes,N=0,U=L.getAttributes();for(let G in U)if(U[G].location>=0){let z=D[G],X=B[G];if(X===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),z===void 0||z.attribute!==X||X&&z.data!==X.data)return!0;N++}return r.attributesNum!==N||r.index!==w}function d(A,P,L,w){let D={},B=P.attributes,N=0,U=L.getAttributes();for(let G in U)if(U[G].location>=0){let z=B[G];z===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(z=A.instanceColor));let X={};X.attribute=z,z&&z.data&&(X.data=z.data),D[G]=X,N++}r.attributes=D,r.attributesNum=N,r.index=w}function _(){let A=r.newAttributes;for(let P=0,L=A.length;P<L;P++)A[P]=0}function g(A){p(A,0)}function p(A,P){let L=r.newAttributes,w=r.enabledAttributes,D=r.attributeDivisors;L[A]=1,w[A]===0&&(i.enableVertexAttribArray(A),w[A]=1),D[A]!==P&&(i.vertexAttribDivisor(A,P),D[A]=P)}function y(){let A=r.newAttributes,P=r.enabledAttributes;for(let L=0,w=P.length;L<w;L++)P[L]!==A[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function M(A,P,L,w,D,B,N){N===!0?i.vertexAttribIPointer(A,P,L,D,B):i.vertexAttribPointer(A,P,L,w,D,B)}function v(A,P,L,w){_();let D=w.attributes,B=L.getAttributes(),N=P.defaultAttributeValues;for(let U in B){let G=B[U];if(G.location>=0){let O=D[U];if(O===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),O!==void 0){let z=O.normalized,X=O.itemSize,$=t.get(O);if($===void 0)continue;let H=$.buffer,Q=$.type,ht=$.bytesPerElement,vt=Q===i.INT||Q===i.UNSIGNED_INT||O.gpuType===da;if(O.isInterleavedBufferAttribute){let mt=O.data,St=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Ht=O.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let yt=0;yt<G.locationSize;yt++)p(G.location+yt,mt.meshPerAttribute);A.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let yt=0;yt<G.locationSize;yt++)g(G.location+yt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let yt=0;yt<G.locationSize;yt++)M(G.location+yt,X/G.locationSize,Q,z,St*ht,(Ht+X/G.locationSize*yt)*ht,vt)}else{if(O.isInstancedBufferAttribute){for(let mt=0;mt<G.locationSize;mt++)p(G.location+mt,O.meshPerAttribute);A.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let mt=0;mt<G.locationSize;mt++)g(G.location+mt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let mt=0;mt<G.locationSize;mt++)M(G.location+mt,X/G.locationSize,Q,z,X*ht,X/G.locationSize*mt*ht,vt)}}else if(N!==void 0){let z=N[U];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(G.location,z);break;case 3:i.vertexAttrib3fv(G.location,z);break;case 4:i.vertexAttrib4fv(G.location,z);break;default:i.vertexAttrib1fv(G.location,z)}}}}y()}function T(){I();for(let A in n){let P=n[A];for(let L in P){let w=P[L];for(let D in w){let B=w[D];for(let N in B)f(B[N].object),delete B[N];delete w[D]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let L in P){let w=P[L];for(let D in w){let B=w[D];for(let N in B)f(B[N].object),delete B[N];delete w[D]}}delete n[A.id]}function x(A){for(let P in n){let L=n[P];for(let w in L){let D=L[w];if(D[A.id]===void 0)continue;let B=D[A.id];for(let N in B)f(B[N].object),delete B[N];delete D[A.id]}}}function b(A){for(let P in n){let L=n[P],w=A.isInstancedMesh===!0?A.id:0,D=L[w];if(D!==void 0){for(let B in D){let N=D[B];for(let U in N)f(N[U].object),delete N[U];delete D[B]}delete L[w],Object.keys(L).length===0&&delete n[P]}}}function I(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function $p(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),e.update(l,n,f))}function a(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let h=0;for(let u=0;u<f;u++)h+=l[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function jp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==vn&&x!==On&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(se("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:S}}function Qp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Tn,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let u=m.length!==0||h||n!==0||s;return s=h,n=m.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){e=f(m,h,0)},this.setState=function(m,h,u){let d=m.clippingPlanes,_=m.clipIntersection,g=m.clipShadows,p=i.get(m);if(!s||d===null||d.length===0||r&&!g)r?f(null):l();else{let y=r?0:n,M=y*4,v=p.clippingState||null;c.value=v,v=f(d,h,M,u);for(let T=0;T!==M;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,h,u,d){let _=m!==null?m.length:0,g=null;if(_!==0){if(g=c.value,d!==!0||g===null){let p=u+_*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=u;M!==_;++M,v+=4)o.copy(m[M]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Zr=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wt(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ji});r.uniforms.tEquirect.value=e;let o=new on(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=yn),new Bs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Oh=256,t2=3,e2=20,ou=256,au=16,n2=3,i2=new Y,s2=new re,Xs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new on(new Wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=i2}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,h=c.autoClearColor,u=c.autoClearDepth,d=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(s2));let g=new Bs(n,s,f);return g.position.copy(a),g.update(c,t),c.autoClear=m,c.autoClearColor=h,c.autoClearDepth=u,c.autoClearStencil=d,t.background=_,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Oh,Mc(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===Vs?this._setSize(t.image.length===0?Oh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bh(t,!1,!1),n=Math.log2(t)-t2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r2(),this._integrationMaterial=o2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/au);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-n2)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(ou*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=a2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Bh(i,t,e){return new Zr(i,{minFilter:mi,generateMipmaps:t,type:Yn,colorSpace:cr,depthBuffer:e})}function Jr(i,t,e){return new Fn({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:an,blending:ji,depthTest:!1,depthWrite:!1})}function r2(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ou}u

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
	`)}function o2(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:au}},`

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
	`)}function a2(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e2}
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
	`)}function kh(){return Jr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zh(){return Jr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function l2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?o(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===ha||u===ua)if(t.has(h)){let d=t.get(h).texture;return a(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let _=new Zr(d.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,d=u===ha||u===ua,_=u===ts||u===Vs;if(d||_){let g=e.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Xs(i)),g=d?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return d&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new Xs(i)),g=d?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function a(h,u){return u===ha?h.mapping=ts:u===ua&&(h.mapping=Vs),h}function c(h){let u=0,d=6;for(let _=0;_<d;_++)h[_]!==void 0&&u++;return u===d}function l(h){let u=h.target;u.removeEventListener("dispose",l);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function c2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function h2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function f(d){let _=d.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function m(d){let _=d.index,g=d.attributes.position,p=0;if(g===void 0)return;let y=_!==null?_.array.length:g.array.length/3-1,M=g.count>=65535?mr:pr,v=new M(Math.ceil(y/3)*6,1),T=v.array;if(_!==null){let x=_.array;p=_.version;for(let b=0,I=0;b<y;b+=3){let R=x[b+0],A=x[b+1],P=x[b+2];T[I++]=R,T[I++]=A,T[I++]=A,T[I++]=P,T[I++]=P,T[I++]=R}}else{p=g.version;for(let x=0,b=0;x<y;x+=3){let I=x+0,R=x+1,A=x+2;T[b++]=I,T[b++]=R,T[b++]=R,T[b++]=A,T[b++]=A,T[b++]=I}}v.version=p;let S=r.get(d);S&&t.remove(S),r.set(d,v)}function h(d){let _=r.get(d);if(_){let g=d.index;g!==null&&_.version<g.version&&m(d)}else m(d);return r.get(d)}function u(){for(let d in s){let _=s[d].deref();_!==void 0&&c(_)}}return{get:l,update:f,getWireframeAttribute:h,dispose:u}}function u2(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,h){i.drawElements(n,h,r,m*o),e.update(h,n,1)}function l(m,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,m*o,u),e.update(h,n,u))}function f(m,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function f2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d2(i,t,e){let n=new WeakMap,s=new Ve;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==m){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;u===!0&&(M=1),d===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*T*4*m),x=new ur(S,v,T,m);x.type=On,x.needsUpdate=!0;let b=M*4;for(let R=0;R<m;R++){let A=g[R],P=p[R],L=y[R],w=v*T*4*R;for(let D=0;D<A.count;D++){let B=D*b;u===!0&&(s.fromBufferAttribute(A,D),S[w+B+0]=s.x,S[w+B+1]=s.y,S[w+B+2]=s.z,S[w+B+3]=0),d===!0&&(s.fromBufferAttribute(P,D),S[w+B+4]=s.x,S[w+B+5]=s.y,S[w+B+6]=s.z,S[w+B+7]=0),_===!0&&(s.fromBufferAttribute(L,D),S[w+B+8]=s.x,S[w+B+9]=s.y,S[w+B+10]=s.z,S[w+B+11]=L.itemSize===4?s.w:1)}}h={count:m,texture:x,size:new Mt(v,T)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];let d=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function p2(i,t,e,n,s){let r=new WeakMap;function o(l){let f=s.render.frame,m=l.geometry,h=t.get(l,m);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function a(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var m2={[nc]:"LINEAR_TONE_MAPPING",[ic]:"REINHARD_TONE_MAPPING",[sc]:"CINEON_TONE_MAPPING",[Br]:"ACES_FILMIC_TONE_MAPPING",[oc]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[rc]:"CUSTOM_TONE_MAPPING"};function g2(i,t,e,n,s,r){let o=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,f=new be;f.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let m=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new on(f,m),u=new Ur(-1,1,1,-1,0,1),d=null,_=null,g=!1,p,y=null,M=[],v=!1;this.setSize=function(T,S){o.setSize(T,S),a!==null&&a.setSize(T,S),c!==null&&c.setSize(T,S);for(let x=0;x<M.length;x++){let b=M[x];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){M=T,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,x=o.height;M.length>0&&a===null&&(a=new En(S,x,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),c=new En(S,x,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(I=>I.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new di(S,x),r===!0&&(l.format=gi,l.type=es)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let I=0;I<M.length;I++){let R=M[I];R.setSize&&R.setSize(S,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,S){if(g||T.toneMapping===ti&&M.length===0)return!1;if(y=S,S!==null){let x=S.width,b=S.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return v===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=ti,!0},this.hasRenderPass=function(){return v},this.end=function(T,S){T.toneMapping=p,g=!0;let x=o,b=a;for(let I=0;I<M.length;I++){let R=M[I];R.enabled!==!1&&(R.render(T,b,x,S),R.needsSwap!==!1&&(x=b,b=b===a?c:a))}if(d!==T.outputColorSpace||_!==T.toneMapping){d=T.outputColorSpace,_=T.toneMapping,m.defines={},Me.getTransfer(d)===Ce&&(m.defines.SRGB_TRANSFER="");let I=m2[_];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(h,u),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),f.dispose(),m.dispose()}}var lu=new dn,cu=new di(1,1),hu=new vr(1),uu=new ur,fu=new Vo,du=new xr,Gh=[],Vh=[],Hh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tl(i,t){let e=Vh[t];e===void 0&&(e=new Int32Array(t),Vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function v2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function M2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;Xh.set(n),i.uniformMatrix2fv(this.addr,!1,Xh),$e(e,n)}}function S2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;Wh.set(n),i.uniformMatrix3fv(this.addr,!1,Wh),$e(e,n)}}function b2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),$e(e,n)}}function T2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function A2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function E2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function R2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function P2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function I2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function el(i){return i.version===0&&(i.compareFunction=_c,i.needsUpdate=!0),i}function L2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=el(cu):r=lu,e.setTexture2D(t||r,s)}function D2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fu,s)}function N2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=el(hu):r=du,e.setTextureCube(t||r,s)}function U2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uu,s)}function F2(i){switch(i){case 5126:return _2;case 35664:return x2;case 35665:return y2;case 35666:return v2;case 35674:return M2;case 35675:return S2;case 35676:return b2;case 5124:case 35670:return T2;case 35667:case 35671:return w2;case 35668:case 35672:return A2;case 35669:case 35673:return E2;case 5125:return R2;case 36294:return C2;case 36295:return P2;case 36296:return I2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return U2}}function O2(i,t){i.uniform1fv(this.addr,t)}function B2(i,t){let e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function k2(i,t){let e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function z2(i,t){let e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function G2(i,t){let e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function V2(i,t){let e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H2(i,t){let e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W2(i,t){i.uniform1iv(this.addr,t)}function X2(i,t){i.uniform2iv(this.addr,t)}function q2(i,t){i.uniform3iv(this.addr,t)}function Y2(i,t){i.uniform4iv(this.addr,t)}function Z2(i,t){i.uniform1uiv(this.addr,t)}function J2(i,t){i.uniform2uiv(this.addr,t)}function K2(i,t){i.uniform3uiv(this.addr,t)}function $2(i,t){i.uniform4uiv(this.addr,t)}function j2(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=el(cu):o=lu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Q2(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fu,r[o])}function tm(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=el(hu):o=du;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function em(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||uu,r[o])}function nm(i){switch(i){case 5126:return O2;case 35664:return B2;case 35665:return k2;case 35666:return z2;case 35674:return G2;case 35675:return V2;case 35676:return H2;case 5124:case 35670:return W2;case 35667:case 35671:return X2;case 35668:case 35672:return q2;case 35669:case 35673:return Y2;case 5125:return Z2;case 36294:return J2;case 36295:return K2;case 36296:return $2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return em}}var Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F2(e.type)}},Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nm(e.type)}},Lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function qh(i,t){i.seq.push(t),i.map[t.id]=t}function im(i,t,e){let n=i.name,s=n.length;for(Rc.lastIndex=0;;){let r=Rc.exec(n),o=Rc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qh(e,l===void 0?new Pc(a,i,t):new Ic(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Lc(a),qh(e,m)),e=m}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);im(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sm=37297,rm=0;function om(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zh=new ce;function am(i){Me._getMatrix(Zh,Me.workingColorSpace,i);let t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case hr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+om(i.getShaderSource(t),a)}else return r}function lm(i,t){let e=am(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cm={[nc]:"Linear",[ic]:"Reinhard",[sc]:"Cineon",[Br]:"ACESFilmic",[oc]:"AgX",[ac]:"Neutral",[rc]:"Custom"};function hm(i,t){let e=cm[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new Y;function um(){Me.getLuminanceCoefficients(ja);let i=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function dm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Yr(i){return i!==""}function Kh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $h(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(i){return i.replace(mm,gm)}function gm(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dc(e)}var _m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(i){return i.replace(_m,xm)}function xm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ym={[$i]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function vm(i){return ym[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mm={[Vs]:"ENVMAP_MODE_REFRACTION"};function Sm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bm={[ec]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[fh]:"ENVMAP_BLENDING_ADD"};function Tm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bm[i.combine]||"ENVMAP_BLENDING_NONE"}function wm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=vm(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Sm(e),m=Tm(e),h=fm(e),u=dm(r),d=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Yr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Yr).join(`
`),g.length>0&&(g+=`
`)):(_=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),g=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?xe.tonemapping_pars_fragment:"",e.toneMapping!==ti?hm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,lm("linearToOutputTexel",e.outputColorSpace),um(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),o=Dc(o),o=Kh(o,e),o=$h(o,e),a=Dc(a),a=Kh(a,e),a=$h(a,e),o=jh(o),a=jh(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+_+o,M=p+g+a,v=Yh(s,s.VERTEX_SHADER,y),T=Yh(s,s.FRAGMENT_SHADER,M);s.attachShader(d,v),s.attachShader(d,T),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(R){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(d)||"",P=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(T)||"",w=A.trim(),D=P.trim(),B=L.trim(),N=!0,U=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,T);else{let G=Jh(s,v,"vertex"),O=Jh(s,T,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+w+`
`+G+`
`+O)}else w!==""?se("WebGLProgram: Program Info Log:",w):(D===""||B==="")&&(U=!1);U&&(R.diagnostics={runnable:N,programLog:w,vertexShader:{log:D,prefix:_},fragmentShader:{log:B,prefix:g}})}s.deleteShader(v),s.deleteShader(T),x=new Ws(s,d),b=pm(s,d)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(d,sm)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rm++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=T,this}var Am=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uc(t),e.set(t,n)),n}},Uc=class{constructor(t){this.id=Am++,this.code=t,this.usedTimes=0}};function Em(i){return i===ki||i===Wr||i===Xr}function Rm(i,t,e,n,s,r){let o=new fr,a=new Nc,c=new Set,l=[],f=new Map,m=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return c.add(x),x===0?"uv":`uv${x}`}function d(x,b,I,R,A,P){let L=R.fog,w=A.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||D,B),U=h[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&se("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let O=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,z=O!==void 0?O.length:0,X=0;w.morphAttributes.position!==void 0&&(X=1),w.morphAttributes.normal!==void 0&&(X=2),w.morphAttributes.color!==void 0&&(X=3);let $,H,Q,ht;if(U){let zt=ni[U];$=zt.vertexShader,H=zt.fragmentShader}else{$=x.vertexShader,H=x.fragmentShader;let zt=a.getVertexShaderStage(x),Ie=a.getFragmentShaderStage(x);a.update(x,zt,Ie),Q=zt.id,ht=Ie.id}let vt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),St=A.isInstancedMesh===!0,Ht=A.isBatchedMesh===!0,yt=!!x.map,tt=!!x.matcap,lt=!!N,j=lt&&N.isPMREMTexture===!0,et=!!x.aoMap,rt=!!x.lightMap,ft=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,kt=!!x.displacementMap,At=!!x.emissiveMap,Zt=!!x.metalnessMap,$t=!!x.roughnessMap,de=x.anisotropy>0,J=x.clearcoat>0,Oe=x.diffuseRoughness>0,pe=x.dispersion>0,Ae=x.retroreflectivity>0,It=x.iridescence>0,Ne=x.sheen>0,Xt=x.transmission>0,le=de&&!!x.anisotropyMap,V=J&&!!x.clearcoatMap,F=J&&!!x.clearcoatNormalMap,it=J&&!!x.clearcoatRoughnessMap,Tt=Oe&&!!x.diffuseRoughnessMap,xt=It&&!!x.iridescenceMap,Lt=It&&!!x.iridescenceThicknessMap,Ot=Ne&&!!x.sheenColorMap,ut=Ne&&!!x.sheenRoughnessMap,pt=!!x.specularMap,Nt=!!x.specularColorMap,q=!!x.specularIntensityMap,_t=Xt&&!!x.transmissionMap,ct=Xt&&!!x.thicknessMap,Ut=!!x.gradientMap,Ct=!!x.alphaMap,Dt=x.alphaTest>0,te=!!x.alphaHash,_e=!!x.extensions,Rt=ti;x.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let ie=j?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,me={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:H,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ht,batchingColor:Ht&&A._colorsTexture!==null,instancing:St,instancingColor:St&&A.instanceColor!==null,instancingMorph:St&&A.morphTexture!==null,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:yt,matcap:tt,envMap:lt,envMapMode:lt&&N.mapping,envMapPMREM:j,envMapMaxLod:j?ie.length-1:null,envMapSize:j?ie[0].width:null,aoMap:et,lightMap:rt,bumpMap:ft,normalMap:gt,displacementMap:kt,emissiveMap:At,normalMapObjectSpace:gt&&x.normalMapType===mh,normalMapTangentSpace:gt&&x.normalMapType===Ka,packedNormalMap:gt&&x.normalMapType===Ka&&Em(x.normalMap.format),metalnessMap:Zt,roughnessMap:$t,anisotropy:de,anisotropyMap:le,clearcoat:J,clearcoatMap:V,clearcoatNormalMap:F,clearcoatRoughnessMap:it,diffuseRoughness:Oe,diffuseRoughnessMap:Tt,dispersion:pe,retroreflection:Ae,iridescence:It,iridescenceMap:xt,iridescenceThicknessMap:Lt,sheen:Ne,sheenColorMap:Ot,sheenRoughnessMap:ut,specularMap:pt,specularColorMap:Nt,specularIntensityMap:q,transmission:Xt,transmissionMap:_t,thicknessMap:ct,gradientMap:Ut,opaque:x.transparent===!1&&x.blending===Gs&&x.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Dt,alphaHash:te,combine:x.combine,mapUv:yt&&u(x.map.channel),aoMapUv:et&&u(x.aoMap.channel),lightMapUv:rt&&u(x.lightMap.channel),bumpMapUv:ft&&u(x.bumpMap.channel),normalMapUv:gt&&u(x.normalMap.channel),displacementMapUv:kt&&u(x.displacementMap.channel),emissiveMapUv:At&&u(x.emissiveMap.channel),metalnessMapUv:Zt&&u(x.metalnessMap.channel),roughnessMapUv:$t&&u(x.roughnessMap.channel),anisotropyMapUv:le&&u(x.anisotropyMap.channel),clearcoatMapUv:V&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:F&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:ut&&u(x.sheenRoughnessMap.channel),specularMapUv:pt&&u(x.specularMap.channel),specularColorMapUv:Nt&&u(x.specularColorMap.channel),specularIntensityMapUv:q&&u(x.specularIntensityMap.channel),transmissionMapUv:_t&&u(x.transmissionMap.channel),thicknessMapUv:ct&&u(x.thicknessMap.channel),alphaMapUv:Ct&&u(x.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(gt||de),vertexNormals:!!w.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!w.attributes.uv&&(yt||Ct),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||w.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:mt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:X,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:yt&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:At&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Se,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:_e&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&x.extensions.multiDraw===!0||Ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=h[x.type],I;if(b){let R=ni[b];I=Nh.clone(R.uniforms)}else I=x.uniforms;return I}function M(x,b){let I=f.get(b);return I!==void 0?++I.usedTimes:(I=new wm(i,b,x,s),l.push(I),f.set(b,I)),I}function v(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),f.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:l,dispose:S}}function Cm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function tu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function eu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,d,_,g,p){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:u,material:d,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},i[t]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=d,y.materialVariant=o(h),y.groupOrder=_,y.renderOrder=h.renderOrder,y.z=g,y.group=p),t++,y}function c(h,u,d,_,g,p,y){y.reversedDepth===!0&&(g=-g);let M=a(h,u,d,_,g,p);d.transmission>0?n.push(M):d.transparent===!0?s.push(M):e.push(M)}function l(h,u,d,_,g,p){let y=a(h,u,d,_,g,p);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function f(h,u){e.length>1&&e.sort(h||Pm),n.length>1&&n.sort(u||tu),s.length>1&&s.sort(u||tu)}function m(){for(let h=t,u=i.length;h<u;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:f}}function Im(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new eu,i.set(n,[o])):s>=r.length?(o=new eu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new re};break;case"SpotLight":e={position:new Y,direction:new Y,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function Dm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nm=0;function Um(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fm(i){let t=new Lm,e=Dm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);let s=new Y,r=new De,o=new De;function a(l){let f=0,m=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,d=0,_=0,g=0,p=0,y=0,M=0,v=0,T=0,S=0,x=0,b=0,I=0,R=0;l.sort(Um);for(let P=0,L=l.length;P<L;P++){let w=l[P],D=w.color,B=w.intensity,N=w.distance,U=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===ki?U=w.shadow.map.texture:U=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)f+=D.r*B,m+=D.g*B,h+=D.b*B;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],B);R++}else if(w.isSunLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let O=w.shadow,z=e.get(w);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[d]=z,n.sunShadowMap[d]=U;let X=O.getViewportCount();for(let $=0;$<X;$++)n.sunShadowMatrix[_+$]=O.getMatrix($),n.sunShadowCascade[_+$]=O._cascadeData[$];_+=X,d++}n.sun[u]=G,u++}else if(w.isDirectionalLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let O=w.shadow,z=e.get(w);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.directionalShadow[g]=z,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=w.shadow.matrix,T++}n.directional[g]=G,g++}else if(w.isSpotLight){let G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(D).multiplyScalar(B),G.distance=N,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[y]=G;let O=w.shadow;if(w.map&&(n.spotLightMap[b]=w.map,b++,O.updateMatrices(w),w.castShadow&&I++),n.spotLightMatrix[y]=O.matrix,w.castShadow){let z=e.get(w);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=U,x++}y++}else if(w.isRectAreaLight){let G=t.get(w);G.color.copy(D).multiplyScalar(B),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[M]=G,M++}else if(w.isPointLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let O=w.shadow,z=e.get(w);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=w.shadow.matrix,S++}n.point[p]=G,p++}else if(w.isHemisphereLight){let G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(B),G.groundColor.copy(w.groundColor).multiplyScalar(B),n.hemi[v]=G,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=h;let A=n.hash;(A.sunLength!==u||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==y||A.rectAreaLength!==M||A.hemiLength!==v||A.numSunShadows!==d||A.numDirectionalShadows!==T||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==b||A.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=p,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,A.sunLength=u,A.directionalLength=g,A.pointLength=p,A.spotLength=y,A.rectAreaLength=M,A.hemiLength=v,A.numSunShadows=d,A.numDirectionalShadows=T,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=b,A.numLightProbes=R,n.version=Nm++)}function c(l,f){let m=0,h=0,u=0,d=0,_=0,g=0,p=f.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let v=l[y];if(v.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),m++}else if(v.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(v.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function nu(i){let t=new Fm(i),e=[],n=[],s=[];function r(m){f.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function c(){t.setup(e),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function l(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Om(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nu(i),t.set(s,[a])):r>=o.length?(a=new nu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,km=`uniform sampler2D shadow_pass;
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
}`,zm=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Gm=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],iu=new De,qr=new Y,Cc=new Y;function Vm(i,t,e){let n=new Li,s=new Mt,r=new Mt,o=new Ve,a=new Ko,c=new $o,l={},f=e.maxTextureSize,m={[Bi]:an,[an]:Bi,[Se]:Se},h=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Bm,fragmentShader:km}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let d=new be;d.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new on(d,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let p=this.type;this.render=function(S,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===q0&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$i);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=p!==this.type;L&&x.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(D=>D.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,D=S.length;w<D;w++){let B=S[w],N=B.shadow;if(N===void 0){se("WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let U=N.getFrameExtents();s.multiply(U),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/U.x),s.x=r.x*U.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/U.y),s.y=r.y*U.y,N.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=G,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===zs){if(B.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new En(s.x,s.y,{format:ki,type:Yn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),N.map.texture.name=B.name+".shadowMap",N.map.depthTexture=new di(s.x,s.y,On),N.map.depthTexture.name=B.name+".shadowMapDepth",N.map.depthTexture.format=ui,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=nn,N.map.depthTexture.magFilter=nn}else B.isPointLight?(N.map=new Zr(s.x),N.map.depthTexture=new vr(s.x,qn)):(N.map=new En(s.x,s.y),N.map.depthTexture=new di(s.x,s.y,qn)),N.map.depthTexture.name=B.name+".shadowMap",N.map.depthTexture.format=ui,this.type===$i?(N.map.depthTexture.compareFunction=G?gc:mc,N.map.depthTexture.minFilter=yn,N.map.depthTexture.magFilter=yn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=nn,N.map.depthTexture.magFilter=nn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let O=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();B.isPointLight!==!0&&N.updateMatrices(B,b);let z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let X=0;X<O;X++){let $=N.getCamera(X);if(B.isPointLight){let H=N.camera,Q=N.matrix,ht=B.distance||H.far;ht!==H.far&&(H.far=ht,H.updateProjectionMatrix()),qr.setFromMatrixPosition(B.matrixWorld),H.position.copy(qr),Cc.copy(H.position),Cc.add(zm[X]),H.up.copy(Gm[X]),H.lookAt(Cc),H.updateMatrixWorld(),Q.makeTranslation(-qr.x,-qr.y,-qr.z),iu.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N._frustum.setFromProjectionMatrix(iu,H.coordinateSystem,H.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,X),i.clear();else{X===0&&(i.setRenderTarget(N.map),i.clear());let H=N.getViewport(X);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),P.viewport(o)}n=N.getFrustum(X),v(x,b,$,B,z,this.type)}N.isPointLightShadow!==!0&&this.type===zs&&y(N,b),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,A)};function y(S,x){let b=t.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new En(s.x,s.y,{format:ki,type:Yn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,h,_,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,u,_,null)}function M(S,x,b,I){let R=null,A=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)R=A;else if(R=b.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=R.uuid,L=x.uuid,w=l[P];w===void 0&&(w={},l[P]=w);let D=w[L];D===void 0&&(D=R.clone(),w[L]=D,x.addEventListener("dispose",T)),R=D}if(R.visible=x.visible,R.wireframe=x.wireframe,I===zs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:m[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=i.properties.get(R);P.light=b}return R}function v(S,x,b,I,R,A){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===zs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let w=t.update(S),D=S.material;if(Array.isArray(D)){let B=w.groups;for(let N=0,U=B.length;N<U;N++){let G=B[N],O=D[G.materialIndex];if(O&&O.visible){let z=M(S,O,I,A);S.onBeforeShadow(i,S,x,b,w,z,G),i.renderBufferDirect(b,null,w,z,S,G),S.onAfterShadow(i,S,x,b,w,z,G)}}}else if(D.visible){let B=M(S,D,I,A);S.onBeforeShadow(i,S,x,b,w,B,null),i.renderBufferDirect(b,null,w,B,S,null),S.onAfterShadow(i,S,x,b,w,B,null)}}let L=S.children;for(let w=0,D=L.length;w<D;w++)v(L[w],x,b,I,R,A)}function T(S){S.target.removeEventListener("dispose",T);for(let b in l){let I=l[b],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Hm(i,t){function e(){let q=!1,_t=new Ve,ct=null,Ut=new Ve(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!q&&(i.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){q=Ct},setClear:function(Ct,Dt,te,_e,Rt){Rt===!0&&(Ct*=_e,Dt*=_e,te*=_e),_t.set(Ct,Dt,te,_e),Ut.equals(_t)===!1&&(i.clearColor(Ct,Dt,te,_e),Ut.copy(_t))},reset:function(){q=!1,ct=null,Ut.set(-1,0,0,0)}}}function n(){let q=!1,_t=!1,ct=null,Ut=null,Ct=null;return{setReversed:function(Dt){if(_t!==Dt){let te=t.get("EXT_clip_control");Dt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),_t=Dt;let _e=Ct;Ct=null,this.setClear(_e)}},getReversed:function(){return _t},setTest:function(Dt){Dt?mt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(Dt){ct!==Dt&&!q&&(i.depthMask(Dt),ct=Dt)},setFunc:function(Dt){if(_t&&(Dt=Ah[Dt]),Ut!==Dt){switch(Dt){case Io:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=Dt}},setLocked:function(Dt){q=Dt},setClear:function(Dt){Ct!==Dt&&(Ct=Dt,_t&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){q=!1,ct=null,Ut=null,Ct=null,_t=!1}}}function s(){let q=!1,_t=null,ct=null,Ut=null,Ct=null,Dt=null,te=null,_e=null,Rt=null;return{setTest:function(ie){q||(ie?mt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(ie){_t!==ie&&!q&&(i.stencilMask(ie),_t=ie)},setFunc:function(ie,me,zt){(ct!==ie||Ut!==me||Ct!==zt)&&(i.stencilFunc(ie,me,zt),ct=ie,Ut=me,Ct=zt)},setOp:function(ie,me,zt){(Dt!==ie||te!==me||_e!==zt)&&(i.stencilOp(ie,me,zt),Dt=ie,te=me,_e=zt)},setLocked:function(ie){q=ie},setClear:function(ie){Rt!==ie&&(i.clearStencil(ie),Rt=ie)},reset:function(){q=!1,_t=null,ct=null,Ut=null,Ct=null,Dt=null,te=null,_e=null,Rt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,f={},m={},h={},u=new WeakMap,d=[],_=null,g=!1,p=null,y=null,M=null,v=null,T=null,S=null,x=null,b=new re(0,0,0),I=0,R=!1,A=null,P=null,L=null,w=null,D=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,U=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=U>=1):G.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=U>=2);let O=null,z={},X=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),H=new Ve().fromArray(X),Q=new Ve().fromArray($);function ht(q,_t,ct,Ut){let Ct=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(q,Dt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<ct;te++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(_t+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Dt}let vt={};vt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(bs),ft(!1),gt(Jl),mt(i.CULL_FACE),et(ji);function mt(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function St(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function Ht(q,_t){return h[q]!==_t?(i.bindFramebuffer(q,_t),h[q]=_t,q===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_t),q===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function yt(q,_t){let ct=d,Ut=!1;if(q){ct=u.get(_t),ct===void 0&&(ct=[],u.set(_t,ct));let Ct=q.textures;if(ct.length!==Ct.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,te=Ct.length;Dt<te;Dt++)ct[Dt]=i.COLOR_ATTACHMENT0+Dt;ct.length=Ct.length,Ut=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(ct)}function tt(q){return _!==q?(i.useProgram(q),_=q,!0):!1}let lt={[Qi]:i.FUNC_ADD,[Z0]:i.FUNC_SUBTRACT,[J0]:i.FUNC_REVERSE_SUBTRACT};lt[K0]=i.MIN,lt[$0]=i.MAX;let j={[j0]:i.ZERO,[Q0]:i.ONE,[th]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[oh]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[tc]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function et(q,_t,ct,Ut,Ct,Dt,te,_e,Rt,ie){if(q===ji){g===!0&&(St(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),q!==Y0){if(q!==p||ie!==R){if((y!==Qi||T!==Qi)&&(i.blendEquation(i.FUNC_ADD),y=Qi,T=Qi),ie)switch(q){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kl:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",q);break}else switch(q){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",q);break}M=null,v=null,S=null,x=null,b.set(0,0,0),I=0,p=q,R=ie}return}Ct=Ct||_t,Dt=Dt||ct,te=te||Ut,(_t!==y||Ct!==T)&&(i.blendEquationSeparate(lt[_t],lt[Ct]),y=_t,T=Ct),(ct!==M||Ut!==v||Dt!==S||te!==x)&&(i.blendFuncSeparate(j[ct],j[Ut],j[Dt],j[te]),M=ct,v=Ut,S=Dt,x=te),(_e.equals(b)===!1||Rt!==I)&&(i.blendColor(_e.r,_e.g,_e.b,Rt),b.copy(_e),I=Rt),p=q,R=!1}function rt(q,_t){q.side===Se?St(i.CULL_FACE):mt(i.CULL_FACE);let ct=q.side===an;_t&&(ct=!ct),ft(ct),q.blending===Gs&&q.transparent===!1?et(ji):et(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ut=q.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),At(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(q){A!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),A=q)}function gt(q){q!==W0?(mt(i.CULL_FACE),q!==P&&(q===Jl?i.cullFace(i.BACK):q===X0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),P=q}function kt(q){q!==L&&(N&&i.lineWidth(q),L=q)}function At(q,_t,ct){q?(mt(i.POLYGON_OFFSET_FILL),(w!==_t||D!==ct)&&(w=_t,D=ct,o.getReversed()&&(_t=-_t,ct=-ct),i.polygonOffset(_t,ct))):St(i.POLYGON_OFFSET_FILL)}function Zt(q){q?mt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function $t(q){q===void 0&&(q=i.TEXTURE0+B-1),O!==q&&(i.activeTexture(q),O=q)}function de(q,_t,ct){ct===void 0&&(O===null?ct=i.TEXTURE0+B-1:ct=O);let Ut=z[ct];Ut===void 0&&(Ut={type:void 0,texture:void 0},z[ct]=Ut),(Ut.type!==q||Ut.texture!==_t)&&(O!==ct&&(i.activeTexture(ct),O=ct),i.bindTexture(q,_t||vt[q]),Ut.type=q,Ut.texture=_t)}function J(){let q=z[O];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Oe(){try{i.compressedTexImage2D(...arguments)}catch(q){ae("WebGLState:",q)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(q){ae("WebGLState:",q)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(q){ae("WebGLState:",q)}}function It(){try{i.texSubImage3D(...arguments)}catch(q){ae("WebGLState:",q)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(q){ae("WebGLState:",q)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(q){ae("WebGLState:",q)}}function le(){try{i.texStorage2D(...arguments)}catch(q){ae("WebGLState:",q)}}function V(){try{i.texStorage3D(...arguments)}catch(q){ae("WebGLState:",q)}}function F(){try{i.texImage2D(...arguments)}catch(q){ae("WebGLState:",q)}}function it(){try{i.texImage3D(...arguments)}catch(q){ae("WebGLState:",q)}}function Tt(q){return m[q]!==void 0?m[q]:i.getParameter(q)}function xt(q,_t){m[q]!==_t&&(i.pixelStorei(q,_t),m[q]=_t)}function Lt(q){H.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),H.copy(q))}function Ot(q){Q.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Q.copy(q))}function ut(q,_t){let ct=l.get(_t);ct===void 0&&(ct=new WeakMap,l.set(_t,ct));let Ut=ct.get(q);Ut===void 0&&(Ut=i.getUniformBlockIndex(_t,q.name),i.uniformBlockBinding(_t,Ut,Ut),ct.set(q,Ut))}function pt(q,_t,ct){let Ct=l.get(_t).get(q);c[Ct]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,ct),c[Ct]=ct)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},O=null,z={},h={},c={},u=new WeakMap,d=[],_=null,g=!1,p=null,y=null,M=null,v=null,T=null,S=null,x=null,b=new re(0,0,0),I=0,R=!1,A=null,P=null,L=null,w=null,D=null,H.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:St,bindFramebuffer:Ht,drawBuffers:yt,useProgram:tt,setBlending:et,setMaterial:rt,setFlipSided:ft,setCullFace:gt,setLineWidth:kt,setPolygonOffset:At,setScissorTest:Zt,activeTexture:$t,bindTexture:de,unbindTexture:J,compressedTexImage2D:Oe,compressedTexImage3D:pe,texImage2D:F,texImage3D:it,pixelStorei:xt,getParameter:Tt,updateUBOMapping:ut,uniformBlockBinding:pt,texStorage2D:le,texStorage3D:V,texSubImage2D:Ae,texSubImage3D:It,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Xt,scissor:Lt,viewport:Ot,reset:Nt}}function Wm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,f=new WeakMap,m=new Set,h,u=new WeakMap,d=new Set,_=new FinalizationRegistry(V=>d.delete(V)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(V,F){return g?new OffscreenCanvas(V,F):ws("canvas")}function y(V,F,it){let Tt=1,xt=le(V);if((xt.width>it||xt.height>it)&&(Tt=it/Math.max(xt.width,xt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let Lt=Math.floor(Tt*xt.width),Ot=Math.floor(Tt*xt.height);h===void 0&&(h=p(Lt,Ot));let ut=F?p(Lt,Ot):h;return ut.width=Lt,ut.height=Ot,ut.getContext("2d").drawImage(V,0,0,Lt,Ot),se("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Lt+"x"+Ot+")."),ut}else return"data"in V&&se("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),V;return V}function M(V){return V.generateMipmaps}function v(V){i.generateMipmap(V)}function T(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(V,F,it,Tt,xt,Lt=!1){if(V!==null){if(i[V]!==void 0)return i[V];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Ot;Tt&&(Ot=t.get("EXT_texture_norm16"),Ot||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=F;if(F===i.RED&&(it===i.FLOAT&&(ut=i.R32F),it===i.HALF_FLOAT&&(ut=i.R16F),it===i.UNSIGNED_BYTE&&(ut=i.R8),it===i.UNSIGNED_SHORT&&Ot&&(ut=Ot.R16_EXT),it===i.SHORT&&Ot&&(ut=Ot.R16_SNORM_EXT)),F===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(ut=i.R8UI),it===i.UNSIGNED_SHORT&&(ut=i.R16UI),it===i.UNSIGNED_INT&&(ut=i.R32UI),it===i.BYTE&&(ut=i.R8I),it===i.SHORT&&(ut=i.R16I),it===i.INT&&(ut=i.R32I)),F===i.RG&&(it===i.FLOAT&&(ut=i.RG32F),it===i.HALF_FLOAT&&(ut=i.RG16F),it===i.UNSIGNED_BYTE&&(ut=i.RG8),it===i.UNSIGNED_SHORT&&Ot&&(ut=Ot.RG16_EXT),it===i.SHORT&&Ot&&(ut=Ot.RG16_SNORM_EXT)),F===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(ut=i.RG8UI),it===i.UNSIGNED_SHORT&&(ut=i.RG16UI),it===i.UNSIGNED_INT&&(ut=i.RG32UI),it===i.BYTE&&(ut=i.RG8I),it===i.SHORT&&(ut=i.RG16I),it===i.INT&&(ut=i.RG32I)),F===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),it===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),it===i.UNSIGNED_INT&&(ut=i.RGB32UI),it===i.BYTE&&(ut=i.RGB8I),it===i.SHORT&&(ut=i.RGB16I),it===i.INT&&(ut=i.RGB32I)),F===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),it===i.UNSIGNED_INT&&(ut=i.RGBA32UI),it===i.BYTE&&(ut=i.RGBA8I),it===i.SHORT&&(ut=i.RGBA16I),it===i.INT&&(ut=i.RGBA32I)),F===i.RGB&&(it===i.UNSIGNED_SHORT&&Ot&&(ut=Ot.RGB16_EXT),it===i.SHORT&&Ot&&(ut=Ot.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),F===i.RGBA){let pt=Lt?hr:Me.getTransfer(xt);it===i.FLOAT&&(ut=i.RGBA32F),it===i.HALF_FLOAT&&(ut=i.RGBA16F),it===i.UNSIGNED_BYTE&&(ut=pt===Ce?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&Ot&&(ut=Ot.RGBA16_EXT),it===i.SHORT&&Ot&&(ut=Ot.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function x(V,F){let it;return V?F===null||F===qn||F===es?it=i.DEPTH24_STENCIL8:F===On?it=i.DEPTH32F_STENCIL8:F===Hs&&(it=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===qn||F===es?it=i.DEPTH_COMPONENT24:F===On?it=i.DEPTH_COMPONENT32F:F===Hs&&(it=i.DEPTH_COMPONENT16),it}function b(V,F){return M(V)===!0||V.isFramebufferTexture&&V.minFilter!==nn&&V.minFilter!==yn?Math.log2(Math.max(F.width,F.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?F.mipmaps.length:1}function I(V){let F=new WeakRef(V);n.get(V).__ref=F,d.add(F),_.register(V,F,F)}function R(V){let F=n.get(V).__ref;F!==void 0&&(d.delete(F),_.unregister(F))}function A(V){L(V.target)}function P(V){w(V.target)}function L(V){V.removeEventListener("dispose",A),R(V),B(V),V.isVideoTexture&&f.delete(V),V.isHTMLTexture&&m.delete(V)}function w(V){V.removeEventListener("dispose",P),R(V),U(V)}function D(){for(let V of d){let F=V.deref();F!==void 0&&(F.isRenderTarget===!0?w(F):L(F))}d.clear(),m.clear()}function B(V){let F=n.get(V);if(F.__webglInit===void 0)return;let it=V.source,Tt=u.get(it);if(Tt){let xt=Tt[F.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&N(V),Object.keys(Tt).length===0&&u.delete(it)}n.remove(V)}function N(V){let F=n.get(V);i.deleteTexture(F.__webglTexture);let it=V.source,Tt=u.get(it);delete Tt[F.__cacheKey],o.memory.textures--}function U(V){let F=n.get(V);F.__depthDisposeCallback&&F.__depthDisposeCallback();let it=V.depthTexture;if(it&&it.renderTarget===V&&L(it),V.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(F.__webglFramebuffer[xt]))for(let Lt=0;Lt<F.__webglFramebuffer[xt].length;Lt++)i.deleteFramebuffer(F.__webglFramebuffer[xt][Lt]);else i.deleteFramebuffer(F.__webglFramebuffer[xt]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[xt])}else{if(Array.isArray(F.__webglFramebuffer))for(let xt=0;xt<F.__webglFramebuffer.length;xt++)i.deleteFramebuffer(F.__webglFramebuffer[xt]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let xt=0;xt<F.__webglColorRenderbuffer.length;xt++)F.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[xt]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let Tt=V.textures;for(let xt=0,Lt=Tt.length;xt<Lt;xt++){let Ot=n.get(Tt[xt]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),o.memory.textures--),n.remove(Tt[xt])}n.remove(V)}let G=0;function O(){G=0}function z(){return G}function X(V){G=V}function $(){let V=G;return V>=s.maxTextures&&se("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,V}function H(V){let F=[];return F.push(V.wrapS),F.push(V.wrapT),F.push(V.wrapR||0),F.push(V.magFilter),F.push(V.minFilter),F.push(V.anisotropy),F.push(V.internalFormat),F.push(V.format),F.push(V.type),F.push(V.generateMipmaps),F.push(V.mipmapsAutoUpdate),F.push(V.premultiplyAlpha),F.push(V.flipY),F.push(V.unpackAlignment),F.push(V.colorSpace),F.join()}function Q(V,F){let it=n.get(V);if(V.isVideoTexture&&Ne(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&it.__version!==V.version){let Tt=V.image;if(Tt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(it,V,F);return}}else V.isExternalTexture&&(it.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+F)}function ht(V,F){let it=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&it.__version!==V.version){rt(it,V,F);return}else V.isExternalTexture&&(it.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+F)}function vt(V,F){let it=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&it.__version!==V.version){rt(it,V,F);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+F)}function mt(V,F){let it=n.get(V);if(V.version>0&&it.__version!==V.version){ft(it,V,F);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+F)}let St={[Ci]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},Ht={[nn]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},yt={[_h]:i.NEVER,[_c]:i.ALWAYS,[xh]:i.LESS,[mc]:i.LEQUAL,[yh]:i.EQUAL,[gc]:i.GEQUAL,[vh]:i.GREATER,[Mh]:i.NOTEQUAL};function tt(V,F){if(F.type===On&&t.has("OES_texture_float_linear")===!1&&(F.magFilter===yn||F.magFilter===fa||F.magFilter===kr||F.magFilter===mi||F.minFilter===yn||F.minFilter===fa||F.minFilter===kr||F.minFilter===mi)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,St[F.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,St[F.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,St[F.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,Ht[F.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,Ht[F.minFilter]),F.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,yt[F.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===nn||F.minFilter!==kr&&F.minFilter!==mi||F.type===On&&t.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(V,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function lt(V,F){let it=!1;V.__webglInit===void 0&&(V.__webglInit=!0,F.addEventListener("dispose",A),I(F));let Tt=F.source,xt=u.get(Tt);xt===void 0&&(xt={},u.set(Tt,xt));let Lt=H(F);if(Lt!==V.__cacheKey){xt[Lt]===void 0&&(xt[Lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,it=!0),xt[Lt].usedTimes++;let Ot=xt[V.__cacheKey];Ot!==void 0&&(xt[V.__cacheKey].usedTimes--,Ot.usedTimes===0&&N(F)),V.__cacheKey=Lt,V.__webglTexture=xt[Lt].texture}return it}function j(V,F,it){return Math.floor(Math.floor(V/it)/F)}function et(V,F,it,Tt){let Lt=V.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,it,Tt,F.data);else{Lt.sort((q,_t)=>q.start-_t.start);let Ot=0;for(let q=1;q<Lt.length;q++){let _t=Lt[Ot],ct=Lt[q],Ut=_t.start+_t.count,Ct=j(ct.start,F.width,4),Dt=j(_t.start,F.width,4);ct.start<=Ut+1&&Ct===Dt&&j(ct.start+ct.count-1,F.width,4)===Ct?_t.count=Math.max(_t.count,ct.start+ct.count-_t.start):(++Ot,Lt[Ot]=ct)}Lt.length=Ot+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),pt=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let q=0,_t=Lt.length;q<_t;q++){let ct=Lt[q],Ut=Math.floor(ct.start/4),Ct=Math.ceil(ct.count/4),Dt=Ut%F.width,te=Math.floor(Ut/F.width),_e=Ct,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,te),e.texSubImage2D(i.TEXTURE_2D,0,Dt,te,_e,Rt,it,Tt,F.data)}V.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function rt(V,F,it){let Tt=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(Tt=i.TEXTURE_3D);let xt=lt(V,F),Lt=F.source;e.bindTexture(Tt,V.__webglTexture,i.TEXTURE0+it);let Ot=n.get(Lt);if(Lt.version!==Ot.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)===!1){let Rt=Me.getPrimaries(Me.workingColorSpace),ie=F.colorSpace===_i?null:Me.getPrimaries(F.colorSpace),me=F.colorSpace===_i||Rt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment);let pt=y(F.image,!1,s.maxTextureSize);pt=Xt(F,pt);let Nt=r.convert(F.format,F.colorSpace),q=r.convert(F.type),_t=S(F.internalFormat,Nt,q,F.normalized,F.colorSpace,F.isVideoTexture);tt(Tt,F);let ct,Ut=F.mipmaps,Ct=F.isVideoTexture!==!0,Dt=Ot.__version===void 0||xt===!0,te=Lt.dataReady,_e=b(F,pt);if(F.isDepthTexture)_t=x(F.format===gi,F.type),Dt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,_t,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,_t,pt.width,pt.height,0,Nt,q,null));else if(F.isDataTexture)if(Ut.length>0){Ct&&Dt&&e.texStorage2D(i.TEXTURE_2D,_e,_t,Ut[0].width,Ut[0].height);for(let Rt=0,ie=Ut.length;Rt<ie;Rt++)ct=Ut[Rt],Ct?te&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,ct.width,ct.height,Nt,q,ct.data):e.texImage2D(i.TEXTURE_2D,Rt,_t,ct.width,ct.height,0,Nt,q,ct.data);F.generateMipmaps=!1}else Ct?(Dt&&e.texStorage2D(i.TEXTURE_2D,_e,_t,pt.width,pt.height),te&&et(F,pt,Nt,q)):e.texImage2D(i.TEXTURE_2D,0,_t,pt.width,pt.height,0,Nt,q,pt.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){Ct&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,_t,Ut[0].width,Ut[0].height,pt.depth);for(let Rt=0,ie=Ut.length;Rt<ie;Rt++)if(ct=Ut[Rt],F.format!==Zn)if(Nt!==null)if(Ct){if(te)if(F.layerUpdates.size>0){let me=Ec(ct.width,ct.height,F.format,F.type);for(let zt of F.layerUpdates){let Ie=ct.data.subarray(zt*me/ct.data.BYTES_PER_ELEMENT,(zt+1)*me/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,zt,ct.width,ct.height,1,Nt,Ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,ct.width,ct.height,pt.depth,Nt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,_t,ct.width,ct.height,pt.depth,0,ct.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?te&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,ct.width,ct.height,pt.depth,Nt,q,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,_t,ct.width,ct.height,pt.depth,0,Nt,q,ct.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{Ct&&Dt&&e.texStorage2D(i.TEXTURE_2D,_e,_t,Ut[0].width,Ut[0].height);for(let Rt=0,ie=Ut.length;Rt<ie;Rt++)ct=Ut[Rt],F.format!==Zn?Nt!==null?Ct?te&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,ct.width,ct.height,Nt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,_t,ct.width,ct.height,0,ct.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?te&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,ct.width,ct.height,Nt,q,ct.data):e.texImage2D(i.TEXTURE_2D,Rt,_t,ct.width,ct.height,0,Nt,q,ct.data)}else if(F.isDataArrayTexture)if(Ct){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,_t,pt.width,pt.height,pt.depth),te)if(F.layerUpdates.size>0){let Rt=Ec(pt.width,pt.height,F.format,F.type);for(let ie of F.layerUpdates){let me=pt.data.subarray(ie*Rt/pt.data.BYTES_PER_ELEMENT,(ie+1)*Rt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,pt.width,pt.height,1,Nt,q,me)}F.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Nt,q,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,pt.width,pt.height,pt.depth,0,Nt,q,pt.data);else if(F.isData3DTexture)Ct?(Dt&&e.texStorage3D(i.TEXTURE_3D,_e,_t,pt.width,pt.height,pt.depth),te&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Nt,q,pt.data)):e.texImage3D(i.TEXTURE_3D,0,_t,pt.width,pt.height,pt.depth,0,Nt,q,pt.data);else if(F.isFramebufferTexture){if(Dt)if(Ct)e.texStorage2D(i.TEXTURE_2D,_e,_t,pt.width,pt.height);else{let Rt=pt.width,ie=pt.height;for(let me=0;me<_e;me++)e.texImage2D(i.TEXTURE_2D,me,_t,Rt,ie,0,Nt,q,null),Rt>>=1,ie>>=1}}else if(F.isHTMLTexture){if("texElementImage2D"in i){let Rt=i.canvas;if(Rt.hasAttribute("layoutsubtree")||Rt.setAttribute("layoutsubtree","true"),pt.parentNode!==Rt){Rt.appendChild(pt),m.add(F),Rt.onpaint=ie=>{let me=ie.changedElements;for(let zt of m)me.includes(zt.image)&&(zt.needsUpdate=!0)},Rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pt);else{let me=i.RGBA,zt=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,me,zt,Ie,pt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(Ct&&Dt){let Rt=le(Ut[0]);e.texStorage2D(i.TEXTURE_2D,_e,_t,Rt.width,Rt.height)}for(let Rt=0,ie=Ut.length;Rt<ie;Rt++)ct=Ut[Rt],Ct?te&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Nt,q,ct):e.texImage2D(i.TEXTURE_2D,Rt,_t,Nt,q,ct);F.generateMipmaps=!1}else if(Ct){if(Dt){let Rt=le(pt);e.texStorage2D(i.TEXTURE_2D,_e,_t,Rt.width,Rt.height)}te&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,q,pt)}else e.texImage2D(i.TEXTURE_2D,0,_t,Nt,q,pt);M(F)&&F.mipmapsAutoUpdate===!0&&v(Tt),Ot.__version=Lt.version,F.onUpdate&&F.onUpdate(F)}V.__version=F.version}function ft(V,F,it){if(F.image.length!==6)return;let Tt=lt(V,F),xt=F.source;e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+it);let Lt=n.get(xt);if(xt.version!==Lt.__version||Tt===!0){e.activeTexture(i.TEXTURE0+it);let Ot=Me.getPrimaries(Me.workingColorSpace),ut=F.colorSpace===_i?null:Me.getPrimaries(F.colorSpace),pt=F.colorSpace===_i||Ot===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Nt=F.isCompressedTexture||F.image[0].isCompressedTexture,q=F.image[0]&&F.image[0].isDataTexture,_t=[];for(let zt=0;zt<6;zt++)!Nt&&!q?_t[zt]=y(F.image[zt],!0,s.maxCubemapSize):_t[zt]=q?F.image[zt].image:F.image[zt],_t[zt]=Xt(F,_t[zt]);let ct=_t[0],Ut=r.convert(F.format,F.colorSpace),Ct=r.convert(F.type),Dt=S(F.internalFormat,Ut,Ct,F.normalized,F.colorSpace),te=F.isVideoTexture!==!0,_e=Lt.__version===void 0||Tt===!0,Rt=xt.dataReady,ie=b(F,ct);tt(i.TEXTURE_CUBE_MAP,F);let me;if(F.isDepthTexture){if(Dt=x(F.format===gi,F.type),_e)if(te)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,ct.width,ct.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Dt,ct.width,ct.height,0,Ut,Ct,null)}else if(Nt){te&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Dt,ct.width,ct.height);for(let zt=0;zt<6;zt++){me=_t[zt].mipmaps;for(let Ie=0;Ie<me.length;Ie++){let Qe=me[Ie];F.format!==Zn?Ut!==null?te?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ie,0,0,Qe.width,Qe.height,Ut,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ie,Dt,Qe.width,Qe.height,0,Qe.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ie,0,0,Qe.width,Qe.height,Ut,Ct,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ie,Dt,Qe.width,Qe.height,0,Ut,Ct,Qe.data)}}}else{if(me=F.mipmaps,te&&_e){me.length>0&&ie++;let zt=le(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Dt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(q){te?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,_t[zt].width,_t[zt].height,Ut,Ct,_t[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Dt,_t[zt].width,_t[zt].height,0,Ut,Ct,_t[zt].data);for(let Ie=0;Ie<me.length;Ie++){let Mi=me[Ie].image[zt].image;te?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ie+1,0,0,Mi.width,Mi.height,Ut,Ct,Mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ie+1,Dt,Mi.width,Mi.height,0,Ut,Ct,Mi.data)}}else{te?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Ut,Ct,_t[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Dt,Ut,Ct,_t[zt]);for(let Ie=0;Ie<me.length;Ie++){let Qe=me[Ie];te?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ie+1,0,0,Ut,Ct,Qe.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ie+1,Dt,Ut,Ct,Qe.image[zt])}}}M(F)&&F.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Lt.__version=xt.version,F.onUpdate&&F.onUpdate(F)}V.__version=F.version}function gt(V,F,it,Tt,xt,Lt){let Ot=r.convert(it.format,it.colorSpace),ut=r.convert(it.type),pt=S(it.internalFormat,Ot,ut,it.normalized,it.colorSpace),Nt=n.get(F),q=n.get(it);if(q.__renderTarget=F,!Nt.__hasExternalTextures){let _t=Math.max(1,F.width>>Lt),ct=Math.max(1,F.height>>Lt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Lt,pt,_t,ct,F.depth,0,Ot,ut,null):e.texImage2D(xt,Lt,pt,_t,ct,0,Ot,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,V),It(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,xt,q.__webglTexture,0,Ae(F)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,xt,q.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(V,F,it){if(i.bindRenderbuffer(i.RENDERBUFFER,V),F.depthBuffer){let Tt=F.depthTexture,xt=Tt&&Tt.isDepthTexture?Tt.type:null,Lt=x(F.stencilBuffer,xt),Ot=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;It(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(F),Lt,F.width,F.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(F),Lt,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,V)}else{let Tt=F.textures;for(let xt=0;xt<Tt.length;xt++){let Lt=Tt[xt],Ot=r.convert(Lt.format,Lt.colorSpace),ut=r.convert(Lt.type),pt=S(Lt.internalFormat,Ot,ut,Lt.normalized,Lt.colorSpace);It(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(F),pt,F.width,F.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(F),pt,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,pt,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(V,F,it){let Tt=F.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,V),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(F.depthTexture);xt.__renderTarget=F;let Lt=Tt?F.depthTexture.image[0]:F.depthTexture.image;(!xt.__webglTexture||Lt.width!==F.width||Lt.height!==F.height)&&(Lt.width=F.width,Lt.height=F.height,F.depthTexture.needsUpdate=!0),Tt?mt(F.depthTexture,0):Q(F.depthTexture,0);let Ot=xt.__webglTexture,ut=Ae(F),pt=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,Nt=F.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(F.depthTexture.format===ui)It(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,pt,Ot,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,pt,Ot,0);else if(F.depthTexture.format===gi)It(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,pt,Ot,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,pt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(V){let F=n.get(V),it=V.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==V.depthTexture){let Tt=V.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),Tt){let xt=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,Tt.removeEventListener("dispose",xt)};Tt.addEventListener("dispose",xt),F.__depthDisposeCallback=xt}F.__boundDepthTexture=Tt}if(V.depthTexture&&!F.__autoAllocateDepthBuffer)if(it)for(let Tt=0;Tt<6;Tt++)At(F.__webglFramebuffer[Tt],V,Tt);else V.texture.mipmaps.length>0?At(F.__webglFramebuffer[0],V,0):At(F.__webglFramebuffer,V,0);else if(it){F.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[Tt]),F.__webglDepthbuffer[Tt]===void 0)F.__webglDepthbuffer[Tt]=i.createRenderbuffer(),kt(F.__webglDepthbuffer[Tt],V,!1);else{let xt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=F.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Lt)}}else if(V.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),kt(F.__webglDepthbuffer,V,!1);else{let xt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(V,F,it){let Tt=n.get(V);F!==void 0&&gt(Tt.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Zt(V)}function de(V){let F=V.texture,it=n.get(V),Tt=n.get(F);V.addEventListener("dispose",P),I(V);let xt=V.textures,Lt=V.isWebGLCubeRenderTarget===!0,Ot=xt.length>1;if(Ot||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=F.version,o.memory.textures++),Lt){it.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(F.mipmaps.length>0){it.__webglFramebuffer[ut]=[];for(let pt=0;pt<F.mipmaps.length;pt++)it.__webglFramebuffer[ut][pt]=i.createFramebuffer()}else it.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(F.mipmaps.length>0){it.__webglFramebuffer=[];for(let ut=0;ut<F.mipmaps.length;ut++)it.__webglFramebuffer[ut]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let ut=0,pt=xt.length;ut<pt;ut++){let Nt=n.get(xt[ut]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&It(V)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let ut=0;ut<xt.length;ut++){let pt=xt[ut];it.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[ut]);let Nt=r.convert(pt.format,pt.colorSpace),q=r.convert(pt.type),_t=S(pt.internalFormat,Nt,q,pt.normalized,pt.colorSpace,V.isXRRenderTarget===!0),ct=Ae(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,_t,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,it.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(it.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),tt(i.TEXTURE_CUBE_MAP,F);for(let ut=0;ut<6;ut++)if(F.mipmaps.length>0)for(let pt=0;pt<F.mipmaps.length;pt++)gt(it.__webglFramebuffer[ut][pt],V,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,pt);else gt(it.__webglFramebuffer[ut],V,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);M(F)?v(i.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let ut=0,pt=xt.length;ut<pt;ut++){let Nt=xt[ut],q=n.get(Nt),_t=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(_t=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,q.__webglTexture),tt(_t,Nt),gt(it.__webglFramebuffer,V,Nt,i.COLOR_ATTACHMENT0+ut,_t,0),M(Nt)&&v(_t)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(ut=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Tt.__webglTexture),tt(ut,F),F.mipmaps.length>0)for(let pt=0;pt<F.mipmaps.length;pt++)gt(it.__webglFramebuffer[pt],V,F,i.COLOR_ATTACHMENT0,ut,pt);else gt(it.__webglFramebuffer,V,F,i.COLOR_ATTACHMENT0,ut,0);M(F)?v(ut):F.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}V.depthBuffer&&Zt(V)}function J(V){let F=V.textures;for(let it=0,Tt=F.length;it<Tt;it++){let xt=F[it];if(M(xt)&&xt.mipmapsAutoUpdate===!0){let Lt=T(V),Ot=n.get(xt).__webglTexture;e.bindTexture(Lt,Ot),v(Lt),e.unbindTexture()}}}let Oe=[];function pe(V){if(V.samples>0){if(It(V)===!1){let F=V.textures,it=V.width,Tt=V.height,xt=i.COLOR_BUFFER_BIT,Lt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(V),ut=F.length>1;if(ut)for(let Nt=0;Nt<F.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Nt=0;Nt<F.length;Nt++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);let q=n.get(F[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,it,Tt,0,0,it,Tt,xt,i.NEAREST),c===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+Nt),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&Oe.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Nt=0;Nt<F.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);let q=n.get(F[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&c){let F=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function Ae(V){return Math.min(s.maxSamples,V.samples)}function It(V){let F=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function Ne(V){let F=o.render.frame;f.get(V)!==F&&(f.set(V,F),V.update())}function Xt(V,F){let it=V.colorSpace,Tt=V.format,xt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||it!==cr&&it!==_i&&(Me.getTransfer(it)===Ce?(Tt!==Zn||xt!==vn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",it)),F}function le(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=O,this.getTextureUnits=z,this.setTextureUnits=X,this.setTexture2D=Q,this.setTexture2DArray=ht,this.setTexture3D=vt,this.setTextureCube=mt,this.rebindTextures=$t,this.setupRenderTarget=de,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=It,this.dispose=D}function Xm(i,t){function e(n,s=_i){let r,o=Me.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return i.BYTE;if(n===hc)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===dc)return i.ALPHA;if(n===pc)return i.RGB;if(n===Zn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===ga)return i.RED;if(n===_a)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===xa)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===zr||n===Gr||n===Vr||n===Hr)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===Ma||n===Sa||n===ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===wa||n===Aa||n===Ea||n===Ra||n===Wr||n===Ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ta||n===wa)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ea)return r.COMPRESSED_R11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wr)return r.COMPRESSED_RG11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===ka||n===za||n===Ga||n===Va||n===Ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Da)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Xa||n===qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ya||n===Za||n===Xr||n===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ym=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fn({vertexShader:qm,fragmentShader:Ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new on(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends Xn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,m=null,h=null,u=null,d=null,_=typeof XRWebGLBinding<"u",g=new Fc,p={},y=e.getContextAttributes(),M=null,v=null,T=[],S=[],x=new Mt,b=null,I=null,R=new xn;R.viewport=new Ve;let A=new xn;A.viewport=new Ve;let P=[R,A],L=new ca,w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Q=T[H];return Q===void 0&&(Q=new Cs,T[H]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(H){let Q=T[H];return Q===void 0&&(Q=new Cs,T[H]=Q),Q.getGripSpace()},this.getHand=function(H){let Q=T[H];return Q===void 0&&(Q=new Cs,T[H]=Q),Q.getHandSpace()};function B(H){let Q=S.indexOf(H.inputSource);if(Q===-1)return;let ht=T[Q];ht!==void 0&&(ht.update(H.inputSource,H.frame,l||o),ht.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",U);for(let H=0;H<T.length;H++){let Q=S[H];Q!==null&&(S[H]=null,T[H].disconnect(Q))}w=null,D=null,g.reset();for(let H in p)delete p[H];if(t.setRenderTarget(M),u=null,h=null,m=null,s=null,v=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",N),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,vt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?gi:ui,vt=y.stencil?es:qn);let St={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(St),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new En(h.textureWidth,h.textureHeight,{format:Zn,type:vn,depthTexture:new di(h.textureWidth,h.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new En(u.framebufferWidth,u.framebufferHeight,{format:Zn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(H){for(let Q=0;Q<H.removed.length;Q++){let ht=H.removed[Q],vt=S.indexOf(ht);vt>=0&&(S[vt]=null,T[vt].disconnect(ht))}for(let Q=0;Q<H.added.length;Q++){let ht=H.added[Q],vt=S.indexOf(ht);if(vt===-1){for(let St=0;St<T.length;St++)if(St>=S.length){S.push(ht),vt=St;break}else if(S[St]===null){S[St]=ht,vt=St;break}if(vt===-1)break}let mt=T[vt];mt&&mt.connect(ht)}}function G(H,Q){Q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Q=H.near,ht=H.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),L.near=A.near=R.near=Q,L.far=A.far=R.far=ht,(w!==L.near||D!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),w=L.near,D=L.far),L.layers.mask=H.layers.mask|6,R.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;let vt=H.parent,mt=L.cameras;G(L,vt);for(let St=0;St<mt.length;St++)G(mt[St],vt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),O(H,L,vt)};function O(H,Q,ht){ht===null?H.matrix.copy(Q.matrixWorld):(H.matrix.copy(ht.matrixWorld),H.matrix.invert(),H.matrix.multiply(Q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Es*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(H){c=H,h!==null&&(h.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(H){return p[H]};let z=null;function X(H,Q){if(f=Q.getViewerPose(l||o),d=Q,f!==null){let ht=f.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let vt=!1;ht.length!==L.cameras.length&&(L.cameras.length=0,vt=!0);for(let yt=0;yt<ht.length;yt++){let tt=ht[yt],lt=null;if(u!==null)lt=u.getViewport(tt);else{let et=m.getViewSubImage(h,tt);lt=et.viewport,yt===0&&(t.setRenderTargetTextures(v,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(v))}let j=P[yt];j===void 0&&(j=new xn,j.layers.enable(yt),j.viewport=new Ve,P[yt]=j),j.matrix.fromArray(tt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(tt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(lt.x,lt.y,lt.width,lt.height),yt===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),vt===!0&&L.cameras.push(j)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=n.getBinding();let yt=m.getDepthInformation(ht[0]);yt&&yt.isValid&&yt.texture&&g.init(yt,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),m=n.getBinding();for(let yt=0;yt<ht.length;yt++){let tt=ht[yt].camera;if(tt){let lt=p[tt];lt||(lt=new Mr,p[tt]=lt);let j=m.getCameraImage(tt);lt.sourceTexture=j}}}}for(let ht=0;ht<T.length;ht++){let vt=S[ht],mt=T[ht];vt!==null&&mt!==void 0&&mt.update(vt,Q,l||o)}z&&z(H,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),d=null}let $=new su;$.setAnimationLoop(X),this.setAnimationLoop=function(H){z=H},this.dispose=function(){}}},Zm=new De,pu=new ce;pu.set(-1,0,0,0,1,0,0,0,1);function Jm(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Tc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,M,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),m(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&u(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),d(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===an&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===an&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pu),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function m(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Km(i,t,e,n){let s={},r={};function o(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,M){let v=s[y.id];v===void 0&&(d(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",g));let T=M.program;n.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let M=i.createBuffer(),v=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(y){let M=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=v.length;S<x;S++){let b=v[S];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)f(b[I],S,I,T);else f(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,v,T){if(h(y,M,v,T)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let R=x[I],A=_(R,!0);m(R,y.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function m(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function h(y,M,v,T){let S=y.value,x=M+"_"+v;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let b=T[x],I=!1;for(let R=0;R<S.length;R++)u(S[R],b,R)===!0&&(I=!0);return I}return u(S,T,x)}function u(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let T=M[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function d(y){let M=y.uniforms,v=0,T=16;for(let x=0,b=M.length;x<b;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,A=I.length;R<A;R++){let P=I[R],L=Array.isArray(P.value)?P.value:[P.value],w=Array.isArray(M[x])||Array.isArray(P.value),D=v;for(let N=0,U=L.length;N<U;N++){let G=L[N],O=_(G,w),z=v%T,X=z%O.boundary,$=z+X;v+=X,$!==0&&T-$<O.storage&&(v+=T-$),N===0&&(D=v),v+=O.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((v-D)/Float32Array.BYTES_PER_ELEMENT),P.__offset=D}}let S=v%T;return S>0&&(v+=T-S),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):se("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let M=y.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var $m=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function jm(){return ei===null&&(ei=new gr($m,16,16,ki,Yn),ei.name="DFG_LUT",ei.minFilter=yn,ei.magFilter=yn,ei.wrapS=Kn,ei.wrapT=Kn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Qa=class{constructor(t={}){let{canvas:e=bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:u=vn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=u,g=new Set([ya,xa,_a]),p=new Set([vn,qn,Hs,es,pa,ma]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,S=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,P=null,L=null,w=null,D=null;this._outputColorSpace=fn;let B=0,N=0,U=null,G=-1,O=null,z=new Ve,X=new Ve,$=null,H=new re(0),Q=0,ht=e.width,vt=e.height,mt=1,St=null,Ht=null,yt=new Ve(0,0,ht,vt),tt=new Ve(0,0,ht,vt),lt=!1,j=new Li,et=new Ho,rt=!1,ft=!1,gt=new De,kt=new Y,At=new Ve,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function de(){return U===null?mt:1}let J=n;function Oe(k,K){return e.getContext(k,K)}let pe,Ae,It,Ne,Xt,le,V,F,it,Tt,xt,Lt,Ot,ut,pt,Nt,q,_t,ct,Ut,Ct,Dt,te;try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",zt,!1),J===null){let K="webgl2";if(J=Oe(K,k),J===null)throw Oe(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(k){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),ae("WebGLRenderer: "+k.message),k}function _e(){pe=new c2(J),pe.init(),Ct=new Xm(J,pe),Ae=new jp(J,pe,t,Ct),It=new Hm(J,pe),Ae.reversedDepthBuffer&&h&&It.buffers.depth.setReversed(!0),L=J.createFramebuffer(),w=J.createFramebuffer(),D=J.createFramebuffer(),Ne=new f2(J),Xt=new Cm,le=new Wm(J,pe,It,Xt,Ae,Ct,Ne),V=new l2(R),F=new p1(J),Dt=new Kp(J,F),it=new h2(J,F,Ne,Dt),Tt=new p2(J,it,F,Dt,Ne),_t=new d2(J,Ae,le),pt=new Qp(Xt),xt=new Rm(R,V,pe,Ae,Dt,pt),Lt=new Jm(R,Xt),Ot=new Im,ut=new Om(pe),q=new Jp(R,V,It,Tt,d,c),Nt=new Vm(R,Tt,Ae),te=new Km(J,Ne,Ae,It),ct=new $p(J,pe,Ne),Ut=new u2(J,pe,Ne),Ne.programs=xt.programs,R.capabilities=Ae,R.extensions=pe,R.properties=Xt,R.renderLists=Ot,R.shadowMap=Nt,R.state=It,R.info=Ne}_!==vn&&(I=new g2(_,e.width,e.height,a,s,r));let Rt=new Oc(R,J);this.xr=Rt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let k=pe.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=pe.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(k){k!==void 0&&(mt=k,this.setSize(ht,vt,!1))},this.getSize=function(k){return k.set(ht,vt)},this.setSize=function(k,K,at=!0){if(Rt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=k,vt=K,e.width=Math.floor(k*mt),e.height=Math.floor(K*mt),at===!0&&(e.style.width=k+"px",e.style.height=K+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,k,K)},this.getDrawingBufferSize=function(k){return k.set(ht*mt,vt*mt).floor()},this.setDrawingBufferSize=function(k,K,at){ht=k,vt=K,mt=at,e.width=Math.floor(k*at),e.height=Math.floor(K*at),this.setViewport(0,0,k,K)},this.setEffects=function(k){if(_===vn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let K=0;K<k.length;K++)if(k[K].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(z)},this.getViewport=function(k){return k.copy(yt)},this.setViewport=function(k,K,at,nt){k.isVector4?yt.set(k.x,k.y,k.z,k.w):yt.set(k,K,at,nt),It.viewport(z.copy(yt).multiplyScalar(de()).round())},this.getScissor=function(k){return k.copy(tt)},this.setScissor=function(k,K,at,nt){k.isVector4?tt.set(k.x,k.y,k.z,k.w):tt.set(k,K,at,nt),It.scissor(X.copy(tt).multiplyScalar(de()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(k){It.setScissorTest(lt=k)},this.setOpaqueSort=function(k){St=k},this.setTransparentSort=function(k){Ht=k},this.getClearColor=function(k){return k.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(k=!0,K=!0,at=!0){let nt=0;if(k){let st=!1;if(U!==null){let Bt=U.texture.format;st=g.has(Bt)}if(st){let Bt=U.texture.type,Yt=p.has(Bt),Ft=q.getClearColor(),Vt=q.getClearAlpha(),jt=Ft.r,fe=Ft.g,ye=Ft.b;Yt?(y[0]=jt,y[1]=fe,y[2]=ye,y[3]=Vt,J.clearBufferuiv(J.COLOR,0,y)):(M[0]=jt,M[1]=fe,M[2]=ye,M[3]=Vt,J.clearBufferiv(J.COLOR,0,M))}else nt|=J.COLOR_BUFFER_BIT}K&&(nt|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(nt|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&J.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),P=k},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),q.dispose(),Ot.dispose(),ut.dispose(),le.dispose(),Xt.dispose(),V.dispose(),Tt.dispose(),it.dispose(),Dt.dispose(),te.dispose(),xt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",e0),Rt.removeEventListener("sessionend",n0),Vi.stop()};function ie(k){k.preventDefault(),yc("WebGLRenderer: Context Lost."),A=!0}function me(){yc("WebGLRenderer: Context Restored."),A=!1;let k=Ne.autoReset,K=Nt.enabled,at=Nt.autoUpdate,nt=Nt.needsUpdate,st=Nt.type;_e(),Ne.autoReset=k,Nt.enabled=K,Nt.autoUpdate=at,Nt.needsUpdate=nt,Nt.type=st}function zt(k){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Ie(k){let K=k.target;K.removeEventListener("dispose",Ie),Qe(K)}function Qe(k){Mi(k),Xt.remove(k)}function Mi(k){let K=Xt.get(k).programs;K!==void 0&&(K.forEach(function(at){xt.releaseProgram(at)}),k.isShaderMaterial&&xt.releaseShaderCache(k))}this.renderBufferDirect=function(k,K,at,nt,st,Bt){K===null&&(K=Zt);let Yt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Ft=Uu(k,K,at,nt,st);It.setMaterial(nt,Yt);let Vt=at.index,jt=1;if(nt.wireframe===!0){if(Vt=it.getWireframeAttribute(at),Vt===void 0)return;jt=2}let fe=at.drawRange,ye=at.attributes.position,Jt=fe.start*jt,ve=(fe.start+fe.count)*jt;Bt!==null&&(Jt=Math.max(Jt,Bt.start*jt),ve=Math.min(ve,(Bt.start+Bt.count)*jt)),Vt!==null?(Jt=Math.max(Jt,0),ve=Math.min(ve,Vt.count)):ye!=null&&(Jt=Math.max(Jt,0),ve=Math.min(ve,ye.count));let qe=ve-Jt;if(qe<0||qe===1/0)return;Dt.setup(st,nt,Ft,at,Vt);let Be,Ue=ct;if(Vt!==null&&(Be=F.get(Vt),Ue=Ut,Ue.setIndex(Be)),st.isMesh)nt.wireframe===!0?(It.setLineWidth(nt.wireframeLinewidth*de()),Ue.setMode(J.LINES)):Ue.setMode(J.TRIANGLES);else if(st.isLine){let ln=nt.linewidth;ln===void 0&&(ln=1),It.setLineWidth(ln*de()),st.isLineSegments?Ue.setMode(J.LINES):st.isLineLoop?Ue.setMode(J.LINE_LOOP):Ue.setMode(J.LINE_STRIP)}else st.isPoints?Ue.setMode(J.POINTS):st.isSprite&&Ue.setMode(J.TRIANGLES);if(st.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ue.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let ln=st._multiDrawStarts,Kt=st._multiDrawCounts,_n=st._multiDrawCount,Ee=Vt?F.get(Vt).bytesPerElement:1,Hi=Xt.get(nt).currentProgram.getUniforms();for(let cn=0;cn<_n;cn++)Hi.setValue(J,"_gl_DrawID",cn),Ue.render(ln[cn]/Ee,Kt[cn])}else if(st.isInstancedMesh)Ue.renderInstances(Jt,qe,st.count);else if(at.isInstancedBufferGeometry){let ln=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Kt=Math.min(at.instanceCount,ln);Ue.renderInstances(Jt,qe,Kt)}else Ue.render(Jt,qe)};function t0(k,K,at,nt){P!==null&&k.isNodeMaterial&&P.setObject(nt,k),rt===!0&&pt.setState(k,at,!1),k.transparent===!0&&k.side===Se&&k.forceSinglePass===!1?(k.side=an,k.needsUpdate=!0,Js(k,K,nt),k.side=Bi,k.needsUpdate=!0,Js(k,K,nt),k.side=Se):Js(k,K,nt)}this.compile=function(k,K,at=null){at===null&&(at=k),P!==null&&P.renderStart(k,K,at),S=ut.get(at),S.init(K),b.push(S),at.traverseVisible(function(st){st.isLight&&st.layers.test(K.layers)&&(S.pushLight(st),st.castShadow&&S.pushShadow(st))}),k!==at&&k.traverseVisible(function(st){st.isLight&&st.layers.test(K.layers)&&(S.pushLight(st),st.castShadow&&S.pushShadow(st))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),ft=this.localClippingEnabled,rt=pt.init(this.clippingPlanes,ft),rt===!0&&pt.setGlobalState(this.clippingPlanes,K),P!==null&&Nt.render(S.state.shadowsArray,at,K);let nt=new Set;return k.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Bt=st.material;if(Bt)if(Array.isArray(Bt))for(let Yt=0;Yt<Bt.length;Yt++){let Ft=Bt[Yt];t0(Ft,at,K,st),nt.add(Ft)}else t0(Bt,at,K,st),nt.add(Bt)}),S=b.pop(),P!==null&&P.renderEnd(),nt},this.compileAsync=function(k,K,at=null){let nt=this.compile(k,K,at);return new Promise(st=>{function Bt(){if(nt.forEach(function(Yt){let Vt=Xt.get(Yt).currentProgram;(Vt===void 0||Vt.isReady())&&nt.delete(Yt)}),nt.size===0){st(k);return}setTimeout(Bt,10)}pe.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let pl=null;function Du(k){pl&&pl(k)}function e0(){Vi.stop()}function n0(){Vi.start()}let Vi=new su;Vi.setAnimationLoop(Du),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(k){pl=k,Rt.setAnimationLoop(k),k===null?Vi.stop():Vi.start()},Rt.addEventListener("sessionstart",e0),Rt.addEventListener("sessionend",n0),this.render=function(k,K){if(K!==void 0&&K.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(k,K);let at=Rt.enabled===!0&&Rt.isPresenting===!0,nt=I!==null&&(U===null||at)&&I.begin(R,U);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(K),K=Rt.getCamera()),k.isScene===!0&&k.onBeforeRender(R,k,K,U),S=ut.get(k,b.length),S.init(K),S.state.textureUnits=le.getTextureUnits(),b.push(S),gt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?et.setFromArrayCamera(K):j.setFromProjectionMatrix(gt,Nn,K.reversedDepth),ft=this.localClippingEnabled,rt=pt.init(this.clippingPlanes,ft),T=Ot.get(k,x.length),T.init(),x.push(T),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Yt=R.xr.getDepthSensingMesh();Yt!==null&&ml(Yt,K,-1/0,R.sortObjects)}ml(k,K,0,R.sortObjects),T.finish(),P!==null&&P.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(St,Ht),$t=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,$t&&q.addToRenderList(T,k),this.info.autoReset===!0&&this.info.reset(),rt===!0&&pt.beginShadows();let st=S.state.shadowsArray;if(Nt.render(st,k,K),rt===!0&&pt.endShadows(),(nt&&I.hasRenderPass())===!1){let Yt=T.opaque,Ft=T.transmissive;if(S.setupLights(),K.isArrayCamera){let Vt=K.cameras;if(Ft.length>0)for(let jt=0,fe=Vt.length;jt<fe;jt++){let ye=Vt[jt];s0(Yt,Ft,k,ye)}$t&&q.render(k);for(let jt=0,fe=Vt.length;jt<fe;jt++){let ye=Vt[jt];i0(T,k,ye,ye.viewport)}}else Ft.length>0&&s0(Yt,Ft,k,K),$t&&q.render(k),i0(T,k,K)}U!==null&&N===0&&(le.updateMultisampleRenderTarget(U),le.updateRenderTargetMipmap(U)),nt&&I.end(R),k.isScene===!0&&k.onAfterRender(R,k,K),Dt.resetDefaultState(),G=-1,O=null,b.pop(),b.length>0?(S=b[b.length-1],le.setTextureUnits(S.state.textureUnits),rt===!0&&pt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,P!==null&&P.renderEnd()};function ml(k,K,at,nt){if(k.visible===!1)return;if(k.layers.test(K.layers)){if(k.isGroup)at=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(K);else if(k.isLight)S.pushLight(k),k.castShadow&&S.pushShadow(k);else if(k.isSprite){let Yt=K.isArrayCamera?et:j;if(!k.frustumCulled||k.intersectsFrustum(Yt)){nt&&At.setFromMatrixPosition(k.matrixWorld).applyMatrix4(gt);let Ft=Tt.update(k),Vt=k.material;Vt.visible&&T.push(k,Ft,Vt,at,At.z,null,K)}}else if(k.isMesh||k.isLine||k.isPoints){let Yt=K.isArrayCamera?et:j;if(!k.frustumCulled||k.intersectsFrustum(Yt)){let Ft=Tt.update(k),Vt=k.material;if(nt&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),At.copy(k.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),At.copy(Ft.boundingSphere.center)),At.applyMatrix4(k.matrixWorld).applyMatrix4(gt)),Array.isArray(Vt)){let jt=Ft.groups;for(let fe=0,ye=jt.length;fe<ye;fe++){let Jt=jt[fe],ve=Vt[Jt.materialIndex];ve&&ve.visible&&T.push(k,Ft,ve,at,At.z,Jt,K)}}else Vt.visible&&T.push(k,Ft,Vt,at,At.z,null,K)}}}let Bt=k.children;for(let Yt=0,Ft=Bt.length;Yt<Ft;Yt++)ml(Bt[Yt],K,at,nt)}function i0(k,K,at,nt){let{opaque:st,transmissive:Bt,transparent:Yt}=k;S.setupLightsView(at),rt===!0&&pt.setGlobalState(R.clippingPlanes,at),nt&&It.viewport(z.copy(nt)),st.length>0&&no(st,K,at),Bt.length>0&&no(Bt,K,at),Yt.length>0&&no(Yt,K,at),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function s0(k,K,at,nt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[nt.id]===void 0){let Jt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[nt.id]=new En(1,1,{generateMipmaps:!0,type:Jt?Yn:vn,minFilter:mi,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Bt=S.state.transmissionRenderTarget[nt.id],Yt=nt.viewport||z;Bt.setSize(Yt.z*R.transmissionResolutionScale,Yt.w*R.transmissionResolutionScale);let Ft=R.getRenderTarget(),Vt=R.getActiveCubeFace(),jt=R.getActiveMipmapLevel();R.setRenderTarget(Bt),R.getClearColor(H),Q=R.getClearAlpha(),Q<1&&R.setClearColor(16777215,.5),R.clear(),$t&&q.render(at);let fe=R.toneMapping;R.toneMapping=ti;let ye=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),S.setupLightsView(nt),rt===!0&&pt.setGlobalState(R.clippingPlanes,nt),no(k,at,nt),le.updateMultisampleRenderTarget(Bt),le.updateRenderTargetMipmap(Bt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ve=0,qe=K.length;ve<qe;ve++){let Be=K[ve],{object:Ue,geometry:ln,material:Kt,group:_n}=Be;if(Kt.side===Se&&Ue.layers.test(nt.layers)){let Ee=Kt.side;Kt.side=an,Kt.needsUpdate=!0,r0(Ue,at,nt,ln,Kt,_n),Kt.side=Ee,Kt.needsUpdate=!0,Jt=!0}}Jt===!0&&(le.updateMultisampleRenderTarget(Bt),le.updateRenderTargetMipmap(Bt))}R.setRenderTarget(Ft,Vt,jt),R.setClearColor(H,Q),ye!==void 0&&(nt.viewport=ye),R.toneMapping=fe}function no(k,K,at){let nt=K.isScene===!0?K.overrideMaterial:null;for(let st=0,Bt=k.length;st<Bt;st++){let Yt=k[st],{object:Ft,geometry:Vt,group:jt}=Yt,fe=Yt.material;fe.allowOverride===!0&&nt!==null&&(fe=nt),Ft.layers.test(at.layers)&&r0(Ft,K,at,Vt,fe,jt)}}function r0(k,K,at,nt,st,Bt){P!==null&&st.isNodeMaterial&&P.setObject(k,st),k.onBeforeRender(R,K,at,nt,st,Bt),k.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),st.onBeforeRender(R,K,at,nt,k,Bt),st.transparent===!0&&st.side===Se&&st.forceSinglePass===!1?(st.side=an,st.needsUpdate=!0,R.renderBufferDirect(at,K,nt,st,k,Bt),st.side=Bi,st.needsUpdate=!0,R.renderBufferDirect(at,K,nt,st,k,Bt),st.side=Se):R.renderBufferDirect(at,K,nt,st,k,Bt),k.onAfterRender(R,K,at,nt,st,Bt)}function o0(k){let K=0;for(let at of k)at.texture!==null&&K++;return K}function Js(k,K,at){K.isScene!==!0&&(K=Zt);let nt=Xt.get(k),st=S.state.lights,Bt=S.state.shadowsArray,Yt=st.state.version,Ft=xt.getParameters(k,st.state,Bt,K,at,S.state.lightProbeGridArray),Vt=xt.getProgramCacheKey(Ft),jt=nt.programs;nt.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?K.environment:null,nt.fog=K.fog;let fe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;nt.envMap=V.get(k.envMap||nt.environment,fe),nt.envMapRotation=nt.environment!==null&&k.envMap===null?K.environmentRotation:k.envMapRotation,jt===void 0&&(k.addEventListener("dispose",Ie),jt=new Map,nt.programs=jt,nt.programVariants=new Map);let ye=jt.get(Vt);if(ye!==void 0){if(nt.currentProgram===ye&&nt.lightsStateVersion===Yt)return l0(k,Ft),ye}else Ft.uniforms=xt.getUniforms(k),P!==null&&k.isNodeMaterial&&P.build(k,at,Ft),k.onBeforeCompile(Ft,R),ye=xt.acquireProgram(Ft,Vt),jt.set(Vt,ye),nt.uniforms=Ft.uniforms;let Jt=nt.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Jt.clippingPlanes=pt.uniform),l0(k,Ft),nt.needsLights=Ou(k),nt.lightsStateVersion=Yt,nt.needsLights&&(Jt.ambientLightColor.value=st.state.ambient,Jt.lightProbe.value=st.state.probe,Jt.sunLights.value=st.state.sun,Jt.sunLightShadows.value=st.state.sunShadow,Jt.directionalLights.value=st.state.directional,Jt.directionalLightShadows.value=st.state.directionalShadow,Jt.spotLights.value=st.state.spot,Jt.spotLightShadows.value=st.state.spotShadow,Jt.rectAreaLights.value=st.state.rectArea,Jt.ltc_1.value=st.state.rectAreaLTC1,Jt.ltc_2.value=st.state.rectAreaLTC2,Jt.pointLights.value=st.state.point,Jt.pointLightShadows.value=st.state.pointShadow,Jt.hemisphereLights.value=st.state.hemi,Jt.sunShadowMatrix.value=st.state.sunShadowMatrix,Jt.sunShadowCascade.value=st.state.sunShadowCascade,Jt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Jt.spotLightMatrix.value=st.state.spotLightMatrix,Jt.spotLightMap.value=st.state.spotLightMap,Jt.pointShadowMatrix.value=st.state.pointShadowMatrix),nt.numLightProbeGrids=o0(S.state.lightProbeGridArray),nt.currentProgram=ye,nt.uniformsList=null,ye}function Nu(k,K,at,nt,st){let Bt=Xt.get(k),Yt=Bt.currentProgram.id+","+nt+","+st,Ft=Bt.programVariants.get(Yt);return Ft===void 0?(Ft=Js(k,K,at),Bt.programVariants.set(Yt,Ft)):(Bt.currentProgram=Ft,Bt.uniformsList=null,Bt.outputColorSpace=nt,Bt.toneMapping=st),Ft}function a0(k){if(k.uniformsList===null){let K=k.currentProgram.getUniforms();k.uniformsList=Ws.seqWithValue(K.seq,k.uniforms)}return k.uniformsList}function l0(k,K){let at=Xt.get(k);at.outputColorSpace=K.outputColorSpace,at.batching=K.batching,at.batchingColor=K.batchingColor,at.instancing=K.instancing,at.instancingColor=K.instancingColor,at.instancingMorph=K.instancingMorph,at.skinning=K.skinning,at.morphTargets=K.morphTargets,at.morphNormals=K.morphNormals,at.morphColors=K.morphColors,at.morphTargetsCount=K.morphTargetsCount,at.numClippingPlanes=K.numClippingPlanes,at.numIntersection=K.numClipIntersection,at.vertexAlphas=K.vertexAlphas,at.vertexTangents=K.vertexTangents,at.toneMapping=K.toneMapping}function Uu(k,K,at,nt,st){K.isScene!==!0&&(K=Zt),le.resetTextureUnits();let Bt=K.fog,Yt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?K.environment:null,Ft=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Me.workingColorSpace,Vt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,jt=V.get(nt.envMap||Yt,Vt),fe=nt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ye=!!at.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Jt=!!at.morphAttributes.position,ve=!!at.morphAttributes.normal,qe=!!at.morphAttributes.color,Be=ti;nt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Be=R.toneMapping);let Ue=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ln=Ue!==void 0?Ue.length:0,Kt=Xt.get(nt),_n=S.state.lights;if(rt===!0&&(ft===!0||k!==O)){let He=k===O&&nt.id===G;pt.setState(nt,k,He)}let Ee=!1,Hi=!1;nt.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==_n.state.version||st.isBatchedMesh&&Kt.batching===!1||!st.isBatchedMesh&&Kt.batching===!0||st.isBatchedMesh&&Kt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Kt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Kt.instancing===!1||!st.isInstancedMesh&&Kt.instancing===!0||st.isSkinnedMesh&&Kt.skinning===!1||!st.isSkinnedMesh&&Kt.skinning===!0||st.isInstancedMesh&&Kt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Kt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Kt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Kt.instancingMorph===!1&&st.morphTexture!==null||Kt.envMap!==jt||nt.fog===!0&&Kt.fog!==Bt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==pt.numPlanes||Kt.numIntersection!==pt.numIntersection)||Kt.vertexAlphas!==fe||Kt.vertexTangents!==ye||Kt.morphTargets!==Jt||Kt.morphNormals!==ve||Kt.morphColors!==qe||Kt.morphTargetsCount!==ln||Kt.numLightProbeGrids!==o0(S.state.lightProbeGridArray)?Ee=!0:(Kt.outputColorSpace!==Ft||Kt.toneMapping!==Be)&&(Hi=!0):(Ee=!0,Kt.__version=nt.version);let cn=Kt.currentProgram;(Ee===!0||Hi===!0)&&(cn=Hi===!0?Nu(nt,K,st,Ft,Be):Js(nt,K,st),P&&nt.isNodeMaterial&&P.onUpdateProgram(nt,cn,Kt));let io=!1,Si=!1,Wi=!1,Te=cn.getUniforms(),rn=Kt.uniforms;if(It.useProgram(cn.program)&&(io=!0,Si=!0,Wi=!0),nt.id!==G&&(G=nt.id,Si=!0),io||O!==k){It.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Te.setValue(J,"projectionMatrix",k.projectionMatrix),Te.setValue(J,"viewMatrix",k.matrixWorldInverse);let tn=Te.map.cameraPosition;tn!==void 0&&tn.setValue(J,kt.setFromMatrixPosition(k.matrixWorld)),Ae.logarithmicDepthBuffer&&Te.setValue(J,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Te.setValue(J,"isOrthographic",k.isOrthographicCamera===!0),O!==k&&(O=k,Si=!0,Wi=!0)}if(Kt.needsLights&&(_n.state.sunShadowMap.length>0&&Te.setValue(J,"sunShadowMap",_n.state.sunShadowMap,le),_n.state.directionalShadowMap.length>0&&Te.setValue(J,"directionalShadowMap",_n.state.directionalShadowMap,le),_n.state.spotShadowMap.length>0&&Te.setValue(J,"spotShadowMap",_n.state.spotShadowMap,le),_n.state.pointShadowMap.length>0&&Te.setValue(J,"pointShadowMap",_n.state.pointShadowMap,le)),st.isSkinnedMesh){Te.setOptional(J,st,"bindMatrix"),Te.setOptional(J,st,"bindMatrixInverse");let He=st.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Te.setValue(J,"boneTexture",He.boneTexture,le))}st.isBatchedMesh&&(Te.setOptional(J,st,"batchingTexture"),Te.setValue(J,"batchingTexture",st._matricesTexture,le),Te.setOptional(J,st,"batchingIdTexture"),Te.setValue(J,"batchingIdTexture",st._indirectTexture,le),Te.setOptional(J,st,"batchingColorTexture"),st._colorsTexture!==null&&Te.setValue(J,"batchingColorTexture",st._colorsTexture,le));let Gn=at.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&_t.update(st,at,cn),(Si||Kt.receiveShadow!==st.receiveShadow)&&(Kt.receiveShadow=st.receiveShadow,Te.setValue(J,"receiveShadow",st.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&K.environment!==null&&(rn.envMapIntensity.value=K.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=jm()),Si){if(Te.setValue(J,"toneMappingExposure",R.toneMappingExposure),Kt.needsLights&&Fu(rn,Wi),Bt&&nt.fog===!0&&Lt.refreshFogUniforms(rn,Bt),Lt.refreshMaterialUniforms(rn,nt,mt,vt,S.state.transmissionRenderTarget[k.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let He=v,tn=0;for(let si of S.state.lightProbeGridArray)si.texture!==null&&(He.textures[tn]=si.texture,He.min[tn]=si.boundingBox.min,He.max[tn]=si.boundingBox.max,He.resolution[tn]=si.resolution,tn++);for(let si in He)He[si].length=tn;rn.probesSH.value=He.textures,rn.probesMin.value=He.min,rn.probesMax.value=He.max,rn.probesResolution.value=He.resolution}Ws.upload(J,a0(Kt),rn,le)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Ws.upload(J,a0(Kt),rn,le),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Te.setValue(J,"center",st.center),Te.setValue(J,"modelViewMatrix",st.modelViewMatrix),Te.setValue(J,"normalMatrix",st.normalMatrix),Te.setValue(J,"modelMatrix",st.matrixWorld),nt.uniformsGroups!==void 0){let He=nt.uniformsGroups;for(let tn=0,si=He.length;tn<si;tn++){let h0=He[tn];te.update(h0,cn),te.bind(h0,cn)}}return cn}function Fu(k,K){k.ambientLightColor.needsUpdate=K,k.lightProbe.needsUpdate=K,k.sunLights.needsUpdate=K,k.sunLightShadows.needsUpdate=K,k.directionalLights.needsUpdate=K,k.directionalLightShadows.needsUpdate=K,k.pointLights.needsUpdate=K,k.pointLightShadows.needsUpdate=K,k.spotLights.needsUpdate=K,k.spotLightShadows.needsUpdate=K,k.rectAreaLights.needsUpdate=K,k.hemisphereLights.needsUpdate=K}function Ou(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(k,K,at){let nt=Xt.get(k);nt.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Xt.get(k.texture).__webglTexture=K,Xt.get(k.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:at,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,K){let at=Xt.get(k);at.__webglFramebuffer=K,at.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(k,K=0,at=0){U=k,B=K,N=at;let nt=null,st=!1,Bt=!1;if(k){let Ft=Xt.get(k);if(Ft.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(J.FRAMEBUFFER,Ft.__webglFramebuffer),z.copy(k.viewport),X.copy(k.scissor),$=k.scissorTest,It.viewport(z),It.scissor(X),It.setScissorTest($),G=-1;return}else if(Ft.__webglFramebuffer===void 0)le.setupRenderTarget(k);else if(Ft.__hasExternalTextures)le.rebindTextures(k,Xt.get(k.texture).__webglTexture,Xt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let fe=k.depthTexture;if(Ft.__boundDepthTexture!==fe){if(fe!==null&&Xt.has(fe)&&(k.width!==fe.image.width||k.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(k)}}let Vt=k.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Bt=!0);let jt=Xt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(jt[K])?nt=jt[K][at]:nt=jt[K],st=!0):k.samples>0&&le.useMultisampledRTT(k)===!1?nt=Xt.get(k).__webglMultisampledFramebuffer:Array.isArray(jt)?nt=jt[at]:nt=jt,z.copy(k.viewport),X.copy(k.scissor),$=k.scissorTest}else z.copy(yt).multiplyScalar(mt).floor(),X.copy(tt).multiplyScalar(mt).floor(),$=lt;if(at!==0&&(nt=L),It.bindFramebuffer(J.FRAMEBUFFER,nt)&&It.drawBuffers(k,nt),It.viewport(z),It.scissor(X),It.setScissorTest($),st){let Ft=Xt.get(k.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ft.__webglTexture,at)}else if(Bt){let Ft=K;for(let Vt=0;Vt<k.textures.length;Vt++){let jt=Xt.get(k.textures[Vt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Vt,jt.__webglTexture,at,Ft)}}else if(k!==null&&at!==0){let Ft=Xt.get(k.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ft.__webglTexture,at)}G=-1};function c0(k){let K=Xt.get(k);return(K.__readFormat!==k.format||K.__readType!==k.type)&&(K.__readFormat=k.format,K.__readType=k.type,K.__formatReadable=Ae.textureFormatReadable(k.format),K.__typeReadable=Ae.textureTypeReadable(k.type)),K}this.readRenderTargetPixels=function(k,K,at,nt,st,Bt,Yt,Ft=0){if(!(k&&k.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Xt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Yt!==void 0&&(Vt=Vt[Yt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt){It.bindFramebuffer(J.FRAMEBUFFER,Vt);try{let jt=k.textures[Ft],fe=jt.format,ye=jt.type;k.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ft);let Jt=c0(jt);if(Jt.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=k.width-nt&&at>=0&&at<=k.height-st&&J.readPixels(K,at,nt,st,Ct.convert(fe),Ct.convert(ye),Bt)}finally{let jt=U!==null?Xt.get(U).__webglFramebuffer:null;It.bindFramebuffer(J.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(k,K,at,nt,st,Bt,Yt,Ft=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Xt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Yt!==void 0&&(Vt=Vt[Yt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt)if(K>=0&&K<=k.width-nt&&at>=0&&at<=k.height-st){It.bindFramebuffer(J.FRAMEBUFFER,Vt);let jt=k.textures[Ft],fe=jt.format,ye=jt.type;k.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ft);let Jt=c0(jt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,ve),J.bufferData(J.PIXEL_PACK_BUFFER,Bt.byteLength,J.STREAM_READ),J.readPixels(K,at,nt,st,Ct.convert(fe),Ct.convert(ye),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let qe=U!==null?Xt.get(U).__webglFramebuffer:null;It.bindFramebuffer(J.FRAMEBUFFER,qe);let Be=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await wh(J,Be,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,ve),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Bt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(ve),J.deleteSync(Be),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,K=null,at=0){let nt=Math.pow(2,-at),st=Math.floor(k.image.width*nt),Bt=Math.floor(k.image.height*nt),Yt=K!==null?K.x:0,Ft=K!==null?K.y:0;le.setTexture2D(k,0),J.copyTexSubImage2D(J.TEXTURE_2D,at,0,0,Yt,Ft,st,Bt),It.unbindTexture()},this.copyTextureToTexture=function(k,K,at=null,nt=null,st=0,Bt=0){let Yt,Ft,Vt,jt,fe,ye,Jt,ve,qe,Be=k.isCompressedTexture?k.mipmaps[Bt]:k.image;if(at!==null)Yt=at.max.x-at.min.x,Ft=at.max.y-at.min.y,Vt=at.isBox3?at.max.z-at.min.z:1,jt=at.min.x,fe=at.min.y,ye=at.isBox3?at.min.z:0;else{let Te=Math.pow(2,-st);Yt=Math.floor(Be.width*Te),Ft=Math.floor(Be.height*Te),k.isDataArrayTexture?Vt=Be.depth:k.isData3DTexture?Vt=Math.floor(Be.depth*Te):Vt=1,jt=0,fe=0,ye=0}nt!==null?(Jt=nt.x,ve=nt.y,qe=nt.z):(Jt=0,ve=0,qe=0);let Ue=Ct.convert(K.format),ln=Ct.convert(K.type),Kt;K.isData3DTexture?(le.setTexture3D(K,0),Kt=J.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(le.setTexture2DArray(K,0),Kt=J.TEXTURE_2D_ARRAY):(le.setTexture2D(K,0),Kt=J.TEXTURE_2D),It.activeTexture(J.TEXTURE0),It.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,K.flipY),It.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),It.pixelStorei(J.UNPACK_ALIGNMENT,K.unpackAlignment);let _n=It.getParameter(J.UNPACK_ROW_LENGTH),Ee=It.getParameter(J.UNPACK_IMAGE_HEIGHT),Hi=It.getParameter(J.UNPACK_SKIP_PIXELS),cn=It.getParameter(J.UNPACK_SKIP_ROWS),io=It.getParameter(J.UNPACK_SKIP_IMAGES);It.pixelStorei(J.UNPACK_ROW_LENGTH,Be.width),It.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Be.height),It.pixelStorei(J.UNPACK_SKIP_PIXELS,jt),It.pixelStorei(J.UNPACK_SKIP_ROWS,fe),It.pixelStorei(J.UNPACK_SKIP_IMAGES,ye);let Si=k.isDataArrayTexture||k.isData3DTexture,Wi=K.isDataArrayTexture||K.isData3DTexture;if(k.isDepthTexture){let Te=Xt.get(k),rn=Xt.get(K),Gn=Xt.get(Te.__renderTarget),He=Xt.get(rn.__renderTarget);It.bindFramebuffer(J.READ_FRAMEBUFFER,Gn.__webglFramebuffer),It.bindFramebuffer(J.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let tn=0;tn<Vt;tn++)Si&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xt.get(k).__webglTexture,st,ye+tn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xt.get(K).__webglTexture,Bt,qe+tn)),J.blitFramebuffer(jt,fe,jt+Yt,fe+Ft,Jt,ve,Jt+Yt,ve+Ft,J.DEPTH_BUFFER_BIT,J.NEAREST);It.bindFramebuffer(J.READ_FRAMEBUFFER,null),It.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(st!==0||k.isRenderTargetTexture||Xt.has(k)){let Te=Xt.get(k),rn=Xt.get(K);It.bindFramebuffer(J.READ_FRAMEBUFFER,w),It.bindFramebuffer(J.DRAW_FRAMEBUFFER,D);for(let Gn=0;Gn<Vt;Gn++)Si?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Te.__webglTexture,st,ye+Gn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Te.__webglTexture,st),Wi?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,rn.__webglTexture,Bt,qe+Gn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,rn.__webglTexture,Bt),st!==0?J.blitFramebuffer(jt,fe,jt+Yt,fe+Ft,Jt,ve,Jt+Yt,ve+Ft,J.COLOR_BUFFER_BIT,J.NEAREST):Wi?J.copyTexSubImage3D(Kt,Bt,Jt,ve,qe+Gn,jt,fe,Yt,Ft):J.copyTexSubImage2D(Kt,Bt,Jt,ve,jt,fe,Yt,Ft);It.bindFramebuffer(J.READ_FRAMEBUFFER,null),It.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Wi?k.isDataTexture||k.isData3DTexture?J.texSubImage3D(Kt,Bt,Jt,ve,qe,Yt,Ft,Vt,Ue,ln,Be.data):K.isCompressedArrayTexture?J.compressedTexSubImage3D(Kt,Bt,Jt,ve,qe,Yt,Ft,Vt,Ue,Be.data):J.texSubImage3D(Kt,Bt,Jt,ve,qe,Yt,Ft,Vt,Ue,ln,Be):k.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Bt,Jt,ve,Yt,Ft,Ue,ln,Be.data):k.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Bt,Jt,ve,Be.width,Be.height,Ue,Be.data):J.texSubImage2D(J.TEXTURE_2D,Bt,Jt,ve,Yt,Ft,Ue,ln,Be);It.pixelStorei(J.UNPACK_ROW_LENGTH,_n),It.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ee),It.pixelStorei(J.UNPACK_SKIP_PIXELS,Hi),It.pixelStorei(J.UNPACK_SKIP_ROWS,cn),It.pixelStorei(J.UNPACK_SKIP_IMAGES,io),Bt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&J.generateMipmap(Kt),It.unbindTexture()},this.initRenderTarget=function(k){Xt.get(k).__webglFramebuffer===void 0&&le.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?le.setTextureCube(k,0):k.isData3DTexture?le.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?le.setTexture2DArray(k,0):le.setTexture2D(k,0),It.unbindTexture()},this.resetState=function(){B=0,N=0,U=null,It.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var nl=["#784a39","#d8c9b3","#a38f7c","#e6dac5","#9c6d53","#86503c","#fffffa","#6d3a2a","#939cbe","#8f8b85","#895b46","#824634","#b6a38c","#f6ebd6","#78655a","#8d7d70","#e79078","#764130","#c1b4a2","#a19a93"],Bc=[-1283,434,337,188,107,15,592,2277,399,138,86,5,2305,-635,182,175,81,7,2911,244,251,109,61,3,-2161,-576,204,193,78,17,3025,307,247,100,62,3,1488,-3088,220,161,8,17,-1495,3544,239,138,74,11,1454,1781,184,155,144,0,1945,-374,208,139,73,13,3081,-37,183,141,65,5,-1093,-2247,265,87,82,19,3138,365,242,97,62,3,367,3208,338,70,77,17,-160,-2496,192,139,90,7,1655,1884,209,94,144,1,3200,-1241,165,136,74,17,-269,-2319,168,115,90,7,-337,3399,143,134,80,11,1870,-3138,195,94,0,7,3298,-802,174,118,0,17,1101,3141,146,121,71,17,3572,-838,142,136,85,1,3307,-1150,151,125,5,17,3304,1303,166,128,164,17,-2281,-3123,162,99,72,11,-1100,3415,164,129,63,17,-2147,-2662,140,137,169,18,3903,-207,139,133,0,7,2782,-905,129,126,82,17,-1955,2011,142,138,140,7,167,-1738,115,114,168,16,2854,-1873,158,104,165,9,2809,197,211,74,60,3,3092,-1263,146,95,73,12,-707,2141,142,86,0,13,240,1602,193,73,51,13,-2649,2474,123,111,49,6,-2671,901,132,128,54,11,-1367,-2720,126,120,162,11,2851,-1733,155,95,82,0,2196,-1540,140,103,69,3,879,-2798,150,99,53,16,-929,3136,180,47,90,13,916,2477,144,91,153,1,1852,462,161,76,157,2,3069,126,222,43,152,1,-402,-3146,180,83,163,17,551,-2966,165,88,54,11,-697,1517,148,91,6,0,3390,637,172,78,158,1,929,-664,126,72,167,3,-318,-2620,115,94,90,7,2677,2796,111,104,56,11,961,3071,144,81,161,13,976,-2688,178,70,55,16,-2521,-884,116,100,84,11,2528,-1424,111,78,8,11,-957,-2195,150,75,67,9,644,3798,139,76,4,7,1751,365,111,106,76,2,-169,1840,106,93,94,17,-1821,-1053,136,77,90,0,794,1593,136,50,90,9,170,2496,107,104,103,17,2546,-3005,141,60,77,13,-2323,2506,105,74,48,6,-935,-1978,150,57,75,3,951,-2578,101,84,177,16,3041,-1701,89,81,178,17,-2709,2567,112,87,143,17,-1829,1224,165,59,146,0,-2173,1425,98,96,177,3,-1917,1861,101,82,146,7,3115,2129,80,76,157,1,209,-1481,97,71,0,18,826,2025,117,72,173,19,39,-879,112,79,175,3,3570,-88,107,78,87,9,865,332,86,83,0,9,-53,-2146,138,63,79,18,3459,501,101,84,164,16,-1007,-2044,92,72,162,3,1911,3410,90,84,45,2,1915,-215,109,74,176,0,2362,-2013,83,68,84,18,-760,-3036,114,64,73,12,-1374,2946,164,49,82,7,2561,-2677,77,53,90,13,-2706,60,86,85,73,7,1644,2233,130,54,137,7,-1756,-1260,118,53,0,19,-12,-2410,78,60,86,1,52,-2412,90,74,76,17,1020,-658,122,53,72,3,1124,-552,93,76,66,3,962,1508,85,77,161,19,-2769,-644,133,41,90,2,-1505,-274,118,59,90,7,2119,-568,82,82,166,2,1407,-1722,84,69,160,3,2147,-1169,92,60,162,1,-1418,-2501,127,52,86,9,-1777,-2758,116,54,158,19,3244,1826,100,44,145,18,-89,-3168,115,35,0,5,-706,2750,92,53,0,1,1784,-2686,75,65,18,18,3100,-1812,79,61,171,18,-935,2992,77,41,90,3,-2614,-867,84,66,8,9,-953,2862,81,67,84,3,-929,1681,65,59,0,6,339,1993,71,64,13,19,2688,-2818,74,53,90,9,-2204,-156,103,49,81,7,-1214,3337,74,60,67,12,-1700,-1068,59,53,90,19,2126,-1120,93,48,159,15,-1704,101,88,57,121,1,-595,-3144,84,57,79,2,-1911,-1248,77,44,90,19,-2691,1697,74,53,151,18,1544,-2943,89,44,90,19,1774,-2270,77,62,90,11,-410,3870,76,57,114,2,-374,-1359,69,66,86,9,2288,-1791,68,65,174,3,-1744,-1781,77,55,146,2,75,3189,68,65,90,12,344,-2953,73,56,135,11,-1888,-2756,76,52,167,18,-937,1458,68,50,90,6,698,3552,71,56,0,19,3184,-2138,65,56,0,17,1229,-1005,68,51,147,10,486,-834,62,55,69,6,-724,3521,69,51,104,10,2171,-1271,59,57,63,13,1135,3446,72,48,58,2,2930,2257,100,35,0,12,335,2381,71,47,0,14,-2769,-1856,83,41,90,7,3937,22,151,109,93,5,3819,-333,151,109,0,5,3630,-1396,151,109,87,17,3548,-1537,151,109,87,17,3489,-1006,151,109,12,5,3477,-1230,151,109,90,11,3453,-486,151,109,174,0,3359,-947,151,109,99,5,3335,-1656,151,109,177,17,3323,93,151,109,159,5,3311,1605,151,109,66,17,3205,-1974,151,109,177,17,3134,1534,151,109,165,5,3122,-722,151,109,177,4,3111,1664,151,109,159,11,3063,1983,151,109,63,0,3051,-841,151,109,171,11,3016,-994,151,109,168,5,3004,-604,151,109,0,17,2922,2349,151,109,165,17,2827,-380,151,109,165,17,2792,-2577,151,109,3,17,2768,-652,151,109,168,17,2744,1203,151,109,165,0,2744,-1431,151,109,6,15,2638,2408,151,109,159,5,2603,-474,151,109,78,17,2591,152,151,109,159,18,2520,-2423,151,109,90,5,2496,-1927,151,109,87,17,2461,-1171,151,109,84,0,2402,-155,151,109,162,0,2355,-805,151,109,87,11,2284,-451,151,109,168,11,2154,2845,151,109,66,19,2095,-73,151,109,162,18,2083,518,151,109,66,9,2083,-2849,151,109,153,0,2012,3246,151,109,150,0,2e3,-687,151,109,159,0,1941,2620,151,109,153,11,1941,-2317,151,109,99,11,1894,-2919,151,109,66,17,1847,2219,151,109,54,5,1847,-1880,151,109,66,17,1799,-3002,151,109,72,17,1706,-580,151,109,69,1,1669,-1384,151,109,75,0,1587,2349,151,109,144,10,1540,-2636,151,109,6,17,1528,3435,151,109,162,11,1528,2821,151,109,156,0,1492,2254,151,109,54,0,1457,2065,151,109,147,17,1421,81,151,109,69,9,1351,3294,151,109,153,17,1339,778,151,109,84,0,1327,2420,151,109,153,0,1292,2266,151,109,150,11,1209,1947,151,109,141,17,1197,2384,151,109,60,17,1185,3305,151,109,75,17,1185,-2837,151,109,138,0,1150,45,151,109,66,10,1138,-2329,151,109,168,7,1079,2585,151,109,159,0,1079,2361,151,109,63,5,1079,199,151,109,153,9,984,2254,151,109,147,17,949,163,151,109,66,9,949,-2258,151,109,81,9,925,3459,151,109,63,11,902,2715,151,109,66,17,878,-1974,151,109,84,9,854,3636,151,109,174,17,854,1841,151,109,168,5,843,2325,151,109,63,0,736,3093,151,109,165,17,665,-770,151,109,75,17,465,-1573,151,109,78,17,370,-1963,151,109,78,17,299,-3073,151,109,144,11,264,-2069,151,109,165,17,240,2242,151,109,96,17,228,1853,151,109,27,12,217,2065,151,109,90,17,87,1983,151,109,90,0,51,2597,151,109,102,10,-43,1616,151,109,63,10,-55,3069,151,109,93,17,-55,2880,151,109,9,17,-91,2195,151,109,84,11,-102,2691,151,109,3,17,-173,-994,151,109,174,5,-315,1817,151,109,177,17,-386,-2270,151,109,84,17,-398,3695,151,109,15,17,-398,2845,151,109,177,17,-409,1534,151,109,84,17,-445,1923,151,109,177,17,-457,-2624,151,109,87,11,-657,2550,151,109,171,11,-717,-1904,151,109,81,7,-739,-1466,151,109,84,1,-881,-1419,151,109,168,1,-917,-2943,151,109,168,5,-929,3483,151,109,78,17,-976,1581,151,109,0,17,-1035,-3073,151,109,78,11,-1059,-1526,151,109,78,0,-1106,1805,151,109,174,7,-1118,2242,151,109,168,5,-1154,-2955,151,109,171,5,-1154,-3097,151,109,81,11,-1201,-2754,151,109,75,9,-1248,-734,151,109,96,11,-1260,-876,151,109,177,11,-1295,-994,151,109,9,11,-1390,-262,151,109,81,9,-1390,-2317,151,109,78,17,-1413,-1939,151,109,84,17,-1437,2372,151,109,168,11,-1449,-1112,151,109,3,0,-1590,-143,151,109,84,18,-1626,-2223,151,109,87,7,-1638,1687,151,109,72,17,-1650,3435,151,109,168,11,-1650,-2884,151,109,87,18,-1697,1817,151,109,162,7,-1709,2679,151,109,174,0,-1768,-2081,151,109,78,5,-1814,3117,151,109,81,3,-1815,-734,151,109,168,0,-1862,-3061,151,109,78,17,-1885,778,151,109,108,1,-1898,3258,151,109,171,19,-1921,-2258,151,109,168,17,-1992,1227,151,109,153,17,-2004,3093,151,109,78,17,-2027,2432,151,109,66,6,-2110,-2412,151,109,72,11,-2145,2397,151,109,66,6,-2239,2290,151,109,153,6,-2264,-344,151,109,165,11,-2264,-1077,151,109,177,17,-2276,-1219,151,109,90,0,-2288,-1384,151,109,87,19,-2358,-2352,151,109,159,5,-2370,-203,151,109,174,7,-2405,2385,151,109,54,6,-2406,-510,151,109,78,7,-2417,-699,151,109,75,7,-2429,2750,151,109,150,17,-2477,-37,151,109,81,7,-2524,2987,151,109,69,11,-2524,-1620,151,109,87,5,-2559,801,151,109,156,19,-2559,152,151,109,168,17,-2559,-663,151,109,81,7,-2583,-2813,151,109,171,7,-2618,-1053,151,109,81,17,-2630,-415,151,109,171,11,-1661,849,151,109,132,12,-2381,2231,151,109,153,6,-2618,577,151,109,153,0,193,-2234,151,109,75,17,-31,3825,151,109,102,17,3312,318,151,109,66,3,1292,-2553,151,109,81,17,819,3754,151,109,168,17,725,3400,151,109,168,0,264,3424,151,109,177,11,-1095,2880,151,109,78,17,1516,270,151,109,156,5,1020,-2943,151,109,54,17,-1921,-2447,151,109,168,11,-279,2089,151,109,162,11,-409,-2045,151,109,78,11,-1532,2738,151,109,78,11,1457,2927,151,109,159,0,1103,-1679,151,109,78,17,512,-2471,151,109,0,17,311,3010,151,109,84,17,-2524,1534,151,109,60,11,1055,-1892,151,109,75,17,760,-2553,151,109,93,17,-1047,-2766,151,109,75,17,3666,837,151,109,66,5,1587,1983,151,109,144,9,1055,1593,151,109,63,0,2425,69,151,109,69,5,1528,2656,151,109,63,4,1907,-911,151,109,60,3,-2523,2314,151,109,57,6,-504,2042,151,109,177,17,2402,2833,151,109,57,17,-2075,-155,151,109,171,7,1658,1061,151,109,78,0,1528,-1065,151,109,69,10,394,-2577,151,109,78,11,-126,3577,151,109,12,17,-539,-2246,151,109,81,0,2933,-2293,151,109,87,0,2969,-1301,151,109,165,5,996,-970,151,109,75,0,3784,-923,151,109,78,0,1504,-2116,151,109,87,17,3193,2278,151,109,168,10,1941,2361,151,109,54,5,1292,2892,151,109,159,14,-2110,1853,151,109,165,17,-2441,-2565,151,109,159,17,-952,-639,151,109,39,1,1929,3069,151,109,54,10,-1118,2396,151,109,75,0,902,1227,151,109,135,15,1032,-1289,151,109,165,0,-1957,-545,151,109,165,17,-609,1688,151,109,90,13,2650,1463,151,109,162,0,63,-1915,151,109,159,5,1729,3176,151,109,51,19,2177,-864,151,109,81,17,3642,364,151,109,159,17,3819,364,127,92,171,17,3701,-510,127,92,171,11,3642,-262,127,92,90,17,3453,1380,127,92,63,17,3406,1888,127,92,66,17,3276,-640,127,92,177,5,3230,483,127,92,66,3,3217,1404,127,92,171,2,3205,-2305,127,92,0,7,3181,1227,127,92,75,9,3158,-1679,127,92,90,11,3122,-1089,127,92,171,5,3028,1817,127,92,156,19,3028,1156,127,92,75,17,3016,-1514,127,92,84,17,2969,-333,127,92,159,11,2768,2538,127,92,162,11,2626,2656,127,92,60,0,2567,884,127,92,75,5,2556,-1714,127,92,90,6,2508,-2565,127,92,87,5,2461,-321,127,92,168,17,2449,518,127,92,72,17,2449,-1597,127,92,93,17,2449,-2116,127,92,168,17,2414,2479,127,92,57,5,2343,-37,127,92,72,11,2284,-1348,127,92,171,8,2036,-1006,127,92,159,11,1811,2868,127,92,51,5,1811,-2364,127,92,9,11,1681,-2730,127,92,105,5,1622,-2837,127,92,12,5,1599,-1560,127,92,75,3,1516,-1774,127,92,168,17,1457,-2341,127,92,87,7,1410,1002,127,92,165,0,1410,-2471,127,92,87,17,1398,1923,127,92,54,11,1363,-1549,127,92,177,3,1339,-2860,127,92,54,17,1327,2136,127,92,54,11,1292,2679,127,92,153,5,1292,1841,127,92,144,0,1292,624,127,92,171,15,1197,1687,127,92,147,17,1162,2798,127,92,159,11,1126,-1514,127,92,0,11,925,2112,127,92,57,11,819,-1774,127,92,171,11,795,2183,127,92,159,5,784,-1443,127,92,174,11,748,2939,127,92,66,4,748,-2801,127,92,57,16,606,-1431,127,92,174,7,512,2738,127,92,78,11,453,2868,127,92,75,11,441,2183,127,92,0,11,347,-911,127,92,78,19,287,3624,127,92,9,5,217,-1608,127,92,87,11,205,-1845,127,92,165,16,169,-2530,127,92,75,11,51,2219,127,92,90,17,-102,-2293,127,92,90,7,-161,3128,127,92,87,17,-161,-1868,127,92,168,7,-244,2727,127,92,90,17,-256,3672,127,92,12,17,-256,2490,127,92,90,11,-303,-1006,127,92,84,15,-327,3140,127,92,87,0,-433,1675,127,92,90,17,-457,-1703,127,92,171,17,-492,2172,127,92,3,17,-504,3140,127,92,87,0,-516,-2778,127,92,87,17,-575,-1537,127,92,81,17,-752,-2116,127,92,84,11,-929,3294,127,92,87,11,-953,-1726,127,92,174,17,-976,2338,127,92,81,3,-1189,-2282,127,92,81,5,-1224,3128,127,92,84,11,-1354,-1655,127,92,60,1,-1390,1758,127,92,162,17,-1413,2231,127,92,78,7,-1425,3235,127,92,69,17,-1543,-1998,127,92,84,5,-1579,-1100,127,92,90,5,-1721,-1183,127,92,0,9,-1780,-581,127,92,81,10,-1780,-2364,127,92,90,17,-1803,-888,127,92,162,0,-1874,175,127,92,6,17,-1874,-1372,127,92,141,11,-1910,-1053,127,92,81,17,-1945,-2140,127,92,159,5,-1957,1628,127,92,165,11,-2099,2786,127,92,72,17,-2264,1652,127,92,165,17,-2288,2703,127,92,150,7,-2323,3022,127,92,69,7,-2394,-864,127,92,81,17,-2417,-2022,127,92,156,7,-2417,-2742,127,92,171,7,-2429,1723,127,92,174,17,-2441,-2990,127,92,162,7,-2465,-1242,127,92,87,11,-2477,-1396,127,92,87,17,-2559,-2093,127,92,153,7,-2666,-746,127,92,84,7,-2689,-2518,127,92,72,17,-2701,754,127,92,153,7,2803,2219,127,92,72,0,-657,3152,127,92,99,10,-1473,2987,127,92,81,11,2060,-1230,127,92,69,3,1421,-1915,127,92,81,7,1221,-923,127,92,63,1,1173,2207,127,92,54,17,1941,-120,127,92,162,11,-2713,-1443,127,92,177,17,2992,-2506,127,92,87,2,2862,-215,127,92,63,11,2047,2550,127,92,150,0,1091,1758,127,92,147,7,984,3802,127,92,171,7,902,-2400,127,92,168,11,3513,1747,127,92,69,3,3230,188,127,92,156,1,866,3317,127,92,159,17,429,1699,127,92,153,7,2898,1475,127,92,63,0,1847,2514,127,92,60,11,606,3707,127,92,0,11,-1650,-2577,127,92,72,17,-1886,-2648,127,92,78,0,-2158,-37,127,92,171,7,1587,-1927,127,92,69,5,-2713,-203,127,92,168,7,-468,-1915,127,92,168,14,-1236,2987,127,92,87,11,-2205,1545,127,92,75,17,3807,22,127,92,3,11,2874,-498,127,92,171,17,1610,778,127,92,81,0,-976,2526,127,92,78,10,-1780,-2908,127,92,174,7,1055,1923,127,92,60,17,-244,1959,127,92,174,2,-1319,-2530,127,92,165,9,3394,-1396,127,92,177,11,1811,-781,127,92,60,1,-1898,34,127,92,174,11,-173,-2034,127,92,165,17,-1366,1286,127,92,69,2,-1768,955,127,92,105,18,819,-1266,127,92,81,17,1221,-711,127,92,72,17,169,-2825,127,92,153,11,-2606,-85,127,92,81,17,1776,3294,127,92,54,14,3559,1557,127,92,60,0,1693,2656,127,92,150,0,63,-1207,127,92,87,0,-1024,1451,127,92,93,0,-1130,1675,127,92,171,5,-2654,2042,127,92,63,17,-1768,1959,127,92,153,7,1327,1699,127,92,54,5,358,3778,127,92,99,17,63,-2175,127,92,81,17,-870,-3108,127,92,168,17,-657,-2329,127,92,168,0,2544,2573,127,92,57,0,-1579,2006,127,92,162,9,-1650,2927,127,92,81,11,-1744,2561,127,92,171,5,-1768,2160,127,92,51,5,-1071,-911,127,92,162,5,854,-2140,127,92,174,15,-1118,3766,127,92,9,17,2721,2065,127,92,150,0,3914,258,103,80,168,17,3843,-722,103,80,72,19,3489,-1738,103,80,84,17,3323,1463,103,80,81,7,3311,-1786,103,80,0,15,3311,-2093,103,80,0,11,2981,-2128,103,80,78,2,2933,-1112,103,80,168,0,2922,1888,103,80,63,10,2910,-1431,103,80,87,0,2874,955,103,80,78,5,2851,-1998,103,80,78,5,2803,-2400,103,80,84,17,2803,-2754,103,80,96,9,2792,2408,103,80,72,17,2768,2715,103,80,159,9,2768,-1112,103,80,171,4,2709,-226,103,80,162,17,2709,-2671,103,80,6,17,2697,1297,103,80,162,17,2674,-2471,103,80,3,17,2638,1770,103,80,66,10,2638,-805,103,80,177,5,2603,-297,103,80,78,17,2544,2290,103,80,153,10,2496,-1041,103,80,0,10,2355,459,103,80,162,11,2307,3081,103,80,150,2,2095,-2967,103,80,147,7,1953,187,103,80,153,11,1941,-1998,103,80,48,18,1835,-1526,103,80,75,3,1835,-2801,103,80,72,17,1823,-392,103,80,69,17,1799,2349,103,80,54,5,1776,-2577,103,80,3,19,1693,3412,103,80,66,0,1681,2538,103,80,150,0,1575,-1230,103,80,72,5,1563,-1431,103,80,165,0,1551,1026,103,80,168,15,1528,589,103,80,84,4,1339,3164,103,80,72,11,1303,-1750,103,80,162,17,1244,305,103,80,60,5,1232,3176,103,80,162,5,1209,3518,103,80,156,17,1185,-1998,103,80,75,11,1114,-1053,103,80,156,17,1067,-1159,103,80,63,19,984,1404,103,80,150,0,902,-1159,103,80,78,11,866,2975,103,80,72,11,819,93,103,80,69,5,784,2455,103,80,66,0,595,1829,103,80,84,1,595,1640,103,80,69,3,583,-2577,103,80,177,16,547,-2152,103,80,87,7,536,-1041,103,80,156,0,476,-1431,103,80,171,7,429,-2979,103,80,147,17,417,2644,103,80,84,17,370,1841,103,80,63,17,335,-1408,103,80,87,17,335,-1644,103,80,87,17,323,2101,103,80,93,17,299,-2730,103,80,63,17,276,3223,103,80,78,0,110,2337,103,80,96,0,-20,1959,103,80,90,12,-31,3211,103,80,0,0,-102,-1408,103,80,84,7,-209,-616,103,80,27,4,-220,3459,103,80,96,17,-232,3294,103,80,177,5,-256,3884,103,80,12,10,-315,-2459,103,80,87,0,-339,-1809,103,80,171,17,-339,-2730,103,80,174,17,-374,2301,103,80,174,17,-445,1805,103,80,87,7,-539,3459,103,80,96,11,-551,2396,103,80,87,12,-551,1439,103,80,87,3,-622,-1089,103,80,81,5,-646,2254,103,80,177,0,-693,2963,103,80,3,5,-693,2868,103,80,87,13,-776,-1691,103,80,84,7,-1e3,-1278,103,80,75,5,-1047,2112,103,80,84,17,-1059,3270,103,80,81,17,-1095,1983,103,80,93,17,-1213,2809,103,80,69,11,-1236,2172,103,80,165,17,-1248,2502,103,80,162,17,-1248,1829,103,80,165,11,-1331,-1809,103,80,72,10,-1354,-722,103,80,99,17,-1449,2845,103,80,78,17,-1473,-2766,103,80,75,19,-1567,10,103,80,0,11,-1591,-262,103,80,177,1,-1638,-2412,103,80,87,7,-1827,1392,103,80,147,9,-1839,1770,103,80,159,17,-1933,-1774,103,80,63,3,-2004,-2612,103,80,78,1,-2063,-2530,103,80,168,7,-2075,2904,103,80,165,11,-2122,1286,103,80,162,0,-2228,447,103,80,0,17,-2252,1864,103,80,165,7,-2264,-2683,103,80,78,17,-2299,-652,103,80,75,11,-2358,1498,103,80,165,7,-2488,-297,103,80,174,7,-2500,-2352,103,80,156,7,-2547,2821,103,80,57,10,-2595,-2435,103,80,69,11,-2725,-2825,103,80,174,7,3807,199,103,80,156,7,3099,2396,103,80,165,11,1811,2750,103,80,147,17,1788,1983,103,80,147,0,1445,-1171,103,80,66,11,-2158,128,103,80,81,7,-2417,-1526,103,80,87,15,2213,34,103,80,66,8,2e3,-1880,103,80,69,18,1421,-49,103,80,162,19,1232,-2423,103,80,78,7,-1248,-1963,103,80,171,10,-1945,2679,103,80,75,17,-2099,2030,103,80,66,7,914,1699,103,80,72,17,465,-1207,103,80,171,0,-598,-1927,103,80,81,17,-2028,-463,103,80,165,0,-2299,-1986,103,80,69,5,3512,423,103,80,162,16,3406,-1963,103,80,3,10,2520,2998,103,80,159,14,1693,2136,103,80,54,4,1055,-2813,103,80,144,7,-1307,1132,103,80,66,2,-1910,3365,103,80,168,15,3170,-947,103,80,177,5,1811,-533,103,80,72,5,1374,-2742,103,80,144,17,1150,2502,103,80,153,17,831,-2282,103,80,171,9,217,-1301,103,80,174,5,-480,2656,103,80,93,11,-1236,1463,103,80,0,17,-1673,-533,103,80,9,10,2567,-947,103,80,0,11,1244,-2943,103,80,147,7,1008,293,103,80,66,9,-811,-2010,103,80,171,7,3689,258,103,80,54,17,3300,2018,103,80,57,1,2059,-2163,103,80,93,0,654,-1915,103,80,177,17,-1626,2325,103,80,165,7,2532,-1289,103,80,171,17,1221,-1632,103,80,75,11,-2063,-2187,103,80,159,5,-2583,-1455,103,80,177,7,-1791,3459,103,80,165,17,-2725,152,103,80,168,9,654,-1195,103,80,171,17,-1957,2183,103,80,147,17,276,2609,103,80,99,11,-126,-1183,103,80,84,10,2626,-1526,103,80,6,5,1327,-1112,103,80,156,0,-303,1416,103,80,72,17,-1189,-2069,103,80,165,9,-1602,-1230,103,80,81,15,3630,-392,103,80,87,0,3311,943,103,80,150,2,2744,-533,103,80,168,17,488,-3061,103,80,147,17,-2063,104,103,80,84,0,3087,-2045,103,80,78,7,-1496,-2152,103,80,174,17,2626,-120,103,80,69,0,713,3282,103,80,75,0,1386,211,103,80,66,15,-457,3400,103,80,87,0,-2110,1581,103,80,72,11,795,-1136,103,80,78,10,-445,2431,103,80,90,17,-1437,1900,103,80,78,7,-2181,-2305,103,80,153,17,-339,-1915,103,80,171,7,-2299,2845,103,80,159,0,984,3270,103,80,72,0,3429,1593,103,80,66,7,-2713,-1561,103,80,87,11,-2039,-2825,103,80,165,11,2047,-2423,103,80,0,0,-150,2585,103,80,0,17,-1945,1392,103,80,66,9,-1496,-2589,103,80,162,18,3111,778,103,80,156,0,-1969,-3108,103,80,75,11,358,2290,103,80,6,5,-1780,2916,103,80,165,0,1114,3743,103,80,177,18,169,2668,103,80,102,17,2071,317,103,80,66,0,-1201,2053,103,80,87,0,2874,1227,103,80,78,5,3787,-235,86,68,0,11,3586,663,86,68,84,19,3527,757,86,68,150,10,3515,-1428,86,68,177,17,3456,-672,86,68,174,19,3456,-1605,86,68,84,17,3421,-129,86,68,162,2,3409,13,86,68,72,13,3373,-401,86,68,168,0,3314,-23,86,68,72,3,3243,-519,86,68,81,17,3114,1383,86,68,75,2,3043,-1393,86,68,81,18,2995,1619,86,68,69,5,2995,1029,86,68,78,0,2984,2080,86,68,159,17,2972,-696,86,68,0,11,2913,2493,86,68,162,0,2783,1442,86,68,69,0,2736,166,86,68,66,3,2736,-93,86,68,69,5,2724,-1912,86,68,168,5,2700,-11,86,68,159,0,2688,2210,86,68,69,5,2641,-590,86,68,171,17,2641,-2243,86,68,78,9,2617,-1062,86,68,90,5,2617,-2550,86,68,3,5,2558,-719,86,68,0,5,2428,-1771,86,68,90,0,2346,-1227,86,68,84,8,2145,-2562,86,68,81,11,1720,2423,86,68,57,10,1696,-1594,86,68,78,12,1672,946,86,68,171,5,1637,-1723,86,68,75,4,1637,-3094,86,68,87,5,1625,663,86,68,81,9,1590,2482,86,68,150,7,1590,887,86,68,171,0,1495,-2728,86,68,9,17,1483,-2846,86,68,6,0,1472,-2964,86,68,177,17,1424,2163,86,68,144,17,1342,-649,86,68,69,1,1330,3616,86,68,171,11,1330,-3082,86,68,162,0,1283,3450,86,68,63,11,1283,155,86,68,153,17,1271,1596,86,68,54,11,1129,-719,86,68,75,11,1117,-956,86,68,69,17,1105,2033,86,68,51,0,1105,-2125,86,68,168,10,1082,1359,86,68,144,5,1046,3367,86,68,72,17,1023,2671,86,68,159,15,987,-1629,86,68,90,0,940,2600,86,68,159,17,869,1454,86,68,174,15,857,-23,86,68,159,14,857,-1582,86,68,0,0,751,1359,86,68,111,5,727,-1546,86,68,84,5,727,-1664,86,68,81,17,727,-3117,86,68,153,17,633,3013,86,68,72,17,621,3214,86,68,72,17,621,-2007,86,68,84,5,586,3438,86,68,81,11,527,-2834,86,68,57,17,515,-1912,86,68,84,11,420,3001,86,68,171,17,397,-790,86,68,162,9,373,-1286,86,68,84,15,349,2883,86,68,84,7,349,-2149,86,68,75,11,326,-2468,86,68,81,7,290,3923,86,68,3,11,220,3320,86,68,171,11,184,-838,86,68,168,10,184,-1145,86,68,87,3,172,-1393,86,68,0,0,149,-2420,86,68,75,11,113,2115,86,68,90,7,66,-2668,86,68,162,17,-64,-968,86,68,84,5,-123,-2172,86,68,78,11,-147,-2763,86,68,78,17,-158,2789,86,68,3,17,-158,1607,86,68,162,17,-206,-3129,86,68,75,13,-217,1525,86,68,72,15,-336,3545,86,68,6,17,-336,-1286,86,68,174,11,-383,2647,86,68,0,0,-477,3592,86,68,102,17,-477,2304,86,68,84,17,-501,-2976,86,68,81,0,-513,2919,86,68,87,17,-536,3285,86,68,90,11,-666,1348,86,68,177,3,-702,-2432,86,68,78,7,-725,3781,86,68,18,13,-796,-2928,86,68,72,2,-820,-1818,86,68,81,17,-844,-1912,86,68,171,7,-855,-708,86,68,135,1,-973,2753,86,68,174,5,-997,1974,86,68,87,0,-1009,1348,86,68,9,5,-1080,2552,86,68,60,19,-1103,-2444,86,68,162,18,-1162,-1511,86,68,78,11,-1257,2659,86,68,69,11,-1257,-3046,86,68,81,5,-1269,-2361,86,68,168,17,-1304,2576,86,68,75,11,-1399,2600,86,68,171,17,-1410,1489,86,68,174,10,-1422,3119,86,68,75,7,-1422,2021,86,68,75,10,-1446,426,86,68,111,12,-1505,-2468,86,68,165,7,-1647,2139,86,68,159,19,-1694,3214,86,68,159,17,-1729,1572,86,68,162,17,-1729,-2657,86,68,72,17,-1836,-1735,86,68,60,15,-1977,-2987,86,68,75,11,-2013,3238,86,68,81,9,-2025,214,86,68,177,9,-2119,1194,86,68,156,7,-2155,-1038,86,68,87,17,-2166,-1464,86,68,84,0,-2202,-2468,86,68,159,7,-2214,1182,86,68,63,0,-2226,1997,86,68,69,17,-2296,1950,86,68,159,7,-2403,2576,86,68,51,6,-2415,391,86,68,81,18,-2426,1879,86,68,72,13,-2438,1596,86,68,78,17,-2438,603,86,68,69,7,-2497,-176,86,68,174,17,-2497,-2905,86,68,78,7,-2698,-1346,86,68,87,11,-2710,2245,86,68,153,11,-2710,-1121,86,68,84,7,-2722,2671,86,68,144,17,-2722,-2220,86,68,159,15,-2733,1796,86,68,72,17,2925,1714,86,68,63,1,2641,-2031,86,68,75,0,2617,-1216,86,68,171,11,2499,2718,86,68,60,17,1720,568,86,68,75,2,810,2659,86,68,147,17,231,-2917,86,68,57,5,-182,2163,86,68,78,17,-288,-1582,86,68,174,7,-678,3639,86,68,105,4,-1151,-542,86,68,72,12,-1316,1690,86,68,165,11,-2355,-1641,86,68,87,15,-2604,2919,86,68,66,17,3704,-684,86,68,75,17,2086,2942,86,68,159,9,1767,-1357,86,68,75,3,-395,-2917,86,68,177,11,-1233,-2645,86,68,162,7,-2226,2635,86,68,150,7,3007,698,86,68,153,4,2298,-979,86,68,93,15,1897,-2645,86,68,174,17,1271,899,86,68,81,11,-1836,1643,86,68,162,17,-2190,-3117,86,68,72,7,3137,-625,86,68,177,5,2960,-1794,86,68,78,17,2795,-755,86,68,81,5,1082,1466,86,68,57,17,916,-2999,86,68,51,11,-1316,-1086,86,68,15,0,-1529,3143,86,68,75,17,-2166,1088,86,68,153,7,3291,1726,86,68,153,0,2783,1619,86,68,153,0,1672,-2621,86,68,9,17,1330,2021,86,68,147,0,1294,-802,86,68,156,2,692,2824,86,68,150,4,-182,-1369,86,68,84,13,-477,-2373,86,68,84,7,-1481,-1806,86,68,99,10,-1670,1501,86,68,78,0,-1812,-2220,86,68,81,7,-2403,-389,86,68,171,7,-2604,-1346,86,68,0,5,3539,72,86,68,78,15,-347,3001,86,68,93,10,-2344,-2456,86,68,66,15,-2698,-2704,86,68,174,17,-52,-1983,86,68,165,17,-2214,2942,86,68,75,17,1483,674,86,68,171,2,727,1111,86,68,15,5,-347,2529,86,68,87,17,-938,2115,86,68,174,5,-1966,-1452,86,68,150,17,-2155,-282,86,68,78,7,3102,-2172,86,68,174,17,2676,84,86,68,156,3,822,1938,86,68,174,11,-277,2942,86,68,96,7,-430,-1286,86,68,174,11,-572,3887,86,68,24,11,1814,615,86,68,78,17,397,-3117,86,68,147,11,-2285,3143,86,68,162,7,-2639,1844,86,68,81,17,1094,3521,86,68,159,5,-2107,3037,86,68,165,0,54,-1015,86,68,87,5,-678,-2527,86,68,171,7,2523,-625,86,68,177,10,1176,1489,86,68,57,1,822,1123,86,68,105,0,2865,2671,86,68,78,14,1944,2730,86,68,147,11,1058,2151,86,68,54,0,-2615,2222,86,68,60,11,-147,1442,86,68,153,5,2192,-1038,86,68,177,17,-17,2056,86,68,0,5,857,-2550,86,68,84,7,-1588,-743,86,68,6,5,-1222,2316,86,68,168,9,2263,-1251,86,68,81,9,1389,-2113,86,68,90,17,2995,-471,86,68,84,0,2039,-2739,86,68,168,9,1413,603,86,68,81,5,78,2706,86,68,12,14,-1505,-2255,86,68,81,7,-371,2174,86,68,57,10,-28,-1783,86,68,162,17,-584,-2125,86,68,81,17,-2226,-1912,86,68,159,11,-2107,3297,86,68,0,5,1224,-1145,86,68,63,5,-312,-1204,86,68,84,9,3828,503,74,53,78,1,3805,-418,74,53,177,10,3710,609,74,53,84,18,3675,668,74,53,177,1,3639,-1269,74,53,90,17,3616,172,74,53,159,10,3604,-1021,74,53,9,5,3556,1401,74,53,54,7,3533,-1340,74,53,177,11,3521,-1115,74,53,96,5,3497,1637,74,53,156,17,3474,-572,74,53,177,13,3474,-855,74,53,84,5,3438,-1481,74,53,87,17,3415,1011,74,53,54,2,3403,-595,74,53,84,6,3356,-182,74,53,72,2,3356,-1316,74,53,87,17,3344,-1056,74,53,12,5,3332,1838,74,53,63,14,3332,-111,74,53,162,13,3297,-217,74,53,72,3,3273,-903,74,53,90,5,3261,-135,74,53,72,13,3249,-430,74,53,168,11,3238,1956,74,53,57,2,3214,-1777,74,53,177,19,3178,1897,74,53,150,12,3131,1850,74,53,63,1,3072,-1611,74,53,90,17,3025,-2355,74,53,87,3,3001,2204,74,53,165,9,2966,-135,74,53,153,2,2930,1318,74,53,165,10,2930,-796,74,53,174,4,2930,-2403,74,53,177,5,2919,-1623,74,53,78,7,2907,-1221,74,53,165,11,2883,1791,74,53,60,1,2871,-867,74,53,81,4,2860,2582,74,53,75,11,2765,-1718,74,53,78,18,2718,-406,74,53,78,17,2718,-1812,74,53,78,11,2671,1649,74,53,66,5,2600,-2781,74,53,87,17,2588,609,74,53,159,7,2588,-2119,74,53,78,0,2564,-2225,74,53,168,10,2529,-2745,74,53,174,15,2458,-442,74,53,168,5,2446,-548,74,53,84,7,2434,2617,74,53,60,0,2422,2960,74,53,60,14,2387,-1328,74,53,84,1,2293,78,74,53,156,11,2281,-1068,74,53,90,15,2281,-1647,74,53,177,1,2257,598,74,53,159,5,2234,373,74,53,156,0,2210,-2899,74,53,66,5,2198,-147,74,53,75,3,2186,562,74,53,66,10,2186,-2745,74,53,75,5,2163,-2639,74,53,171,11,2115,-2355,74,53,87,4,2104,-206,74,53,165,0,2080,-784,74,53,69,19,2068,-2627,74,53,171,1,2033,-1966,74,53,168,1,1997,-1103,74,53,69,3,1997,-2615,74,53,84,19,1985,290,74,53,63,11,1974,3338,74,53,57,11,1962,-808,74,53,57,19,1926,-2426,74,53,6,17,1915,279,74,53,156,17,1903,3196,74,53,57,17,1903,2806,74,53,54,5,1856,-1635,74,53,168,10,1844,3362,74,53,51,0,1808,3090,74,53,138,9,1808,-300,74,53,159,4,1761,1212,74,53,168,4,1749,-2887,74,53,72,11,1737,-702,74,53,60,14,1726,2960,74,53,51,5,1726,-1269,74,53,78,4,1714,-3041,74,53,171,17,1643,1176,74,53,165,15,1643,-1127,74,53,75,5,1607,-466,74,53,162,5,1596,-2048,74,53,162,5,1584,2133,74,53,144,0,1560,3031,74,53,156,15,1537,149,74,53,159,17,1478,1105,74,53,72,11,1466,-1304,74,53,69,10,1442,-1422,74,53,72,10,1407,3621,74,53,84,5,1407,3480,74,53,63,0,1371,1602,74,53,144,11,1324,1519,74,53,54,5,1289,2570,74,53,150,7,1289,468,74,53,168,17,1265,-584,74,53,72,0,1253,739,74,53,84,7,1241,-2084,74,53,171,17,1194,-64,74,53,162,10,1182,243,74,53,150,5,1147,326,74,53,150,11,1147,-1221,74,53,57,18,1088,-1422,74,53,87,0,1005,1696,74,53,153,17,1005,-1718,74,53,78,17,993,-135,74,53,72,7,993,-1198,74,53,72,13,981,2818,74,53,66,0,981,-2001,74,53,78,0,958,3704,74,53,78,10,958,-2474,74,53,171,17,946,-1824,74,53,78,17,922,-595,74,53,165,15,922,-3123,74,53,51,10,863,-808,74,53,81,18,828,1743,74,53,168,5,733,3196,74,53,165,17,710,3621,74,53,0,0,686,-2863,74,53,57,17,674,-938,74,53,162,12,663,2925,74,53,66,3,639,-3123,74,53,60,11,627,3586,74,53,90,5,615,-1812,74,53,81,5,615,-2828,74,53,57,3,603,1743,74,53,168,1,603,1519,74,53,138,12,592,2039,74,53,0,12,568,-359,74,53,69,12,568,-1221,74,53,87,7,556,2511,74,53,177,17,544,-2048,74,53,84,7,521,2641,74,53,171,0,485,2275,74,53,90,17,485,-2296,74,53,174,7,438,-891,74,53,72,19,403,3669,74,53,96,11,391,-1009,74,53,168,6,391,-1080,74,53,84,18,379,2759,74,53,84,2,379,-2308,74,53,84,14,344,2535,74,53,93,17,344,-1729,74,53,177,11,332,-1151,74,53,177,2,320,-1529,74,53,87,7,273,3751,74,53,99,7,273,3125,74,53,78,11,273,1932,74,53,9,2,273,-1080,74,53,177,1,273,-1966,74,53,165,9,261,-950,74,53,84,3,261,-1151,74,53,87,3,225,2358,74,53,9,5,202,2747,74,53,9,11,178,-1056,74,53,87,1,166,-950,74,53,84,19,131,-1635,74,53,174,11,131,-2084,74,53,165,7,119,3645,74,53,15,11,84,-2556,74,53,165,7,1,-1363,74,53,87,14,-11,2369,74,53,87,17,-23,-1103,74,53,177,14,-93,1838,74,53,93,11,-141,3881,74,53,12,17,-141,2074,74,53,171,11,-141,1956,74,53,90,12,-153,3019,74,53,90,5,-200,-1753,74,53,81,17,-247,2298,74,53,0,17,-247,-1198,74,53,84,6,-247,-2781,74,53,171,17,-294,1554,74,53,81,0,-318,-2840,74,53,174,0,-330,3822,74,53,15,11,-377,-1056,74,53,81,18,-389,2039,74,53,78,9,-412,3173,74,53,87,0,-412,2747,74,53,90,5,-412,1306,74,53,174,5,-412,-1611,74,53,171,17,-436,-2733,74,53,177,11,-471,-1800,74,53,168,15,-483,-1115,74,53,81,18,-495,-1044,74,53,81,18,-495,-2875,74,53,174,17,-507,1578,74,53,93,7,-519,1330,74,53,84,1,-519,-1635,74,53,171,5,-542,2842,74,53,177,0,-554,2275,74,53,177,0,-554,1932,74,53,87,17,-578,-1741,74,53,78,17,-590,1318,74,53,177,3,-590,-2025,74,53,81,17,-625,-1210,74,53,171,1,-649,-2155,74,53,84,11,-660,1590,74,53,3,13,-672,1897,74,53,0,19,-684,3031,74,53,9,3,-684,-1647,74,53,84,17,-708,2452,74,53,171,5,-708,1779,74,53,0,19,-719,-1328,74,53,84,7,-719,-1788,74,53,171,17,-743,1354,74,53,90,3,-767,-3135,74,53,168,11,-779,-1599,74,53,84,7,-838,-1493,74,53,174,1,-849,-1718,74,53,84,7,-861,-1186,74,53,168,5,-885,-796,74,53,129,1,-908,3610,74,53,156,7,-920,1968,74,53,177,10,-920,1826,74,53,93,5,-956,2251,74,53,174,3,-1015,2948,74,53,84,17,-1015,1720,74,53,177,10,-1038,-1812,74,53,81,0,-1038,-2651,74,53,162,17,-1050,3007,74,53,171,7,-1074,-1918,74,53,78,1,-1121,-2603,74,53,159,13,-1133,3220,74,53,171,11,-1157,1389,74,53,93,5,-1227,1554,74,53,168,17,-1239,1011,74,53,144,2,-1251,-1777,74,53,72,2,-1251,-2875,74,53,81,14,-1310,184,74,53,27,18,-1322,3019,74,53,87,17,-1346,-383,74,53,87,9,-1346,-454,74,53,177,3,-1357,1873,74,53,75,17,-1369,-867,74,53,93,7,-1428,-1694,74,53,39,1,-1464,326,74,53,117,12,-1475,2452,74,53,165,17,-1487,1732,74,53,75,7,-1487,-182,74,53,171,9,-1499,2629,74,53,174,11,-1535,3326,74,53,162,17,-1605,1543,74,53,78,7,-1617,-997,74,53,0,0,-1653,54,74,53,120,11,-1653,-2001,74,53,87,2,-1724,-820,74,53,81,9,-1759,-3041,74,53,174,7,-1783,-2462,74,53,177,7,-1818,1058,74,53,105,12,-1853,-2107,74,53,72,5,-1865,1472,74,53,162,7,-1877,2712,74,53,75,10,-1889,-2922,74,53,165,7,-1936,-666,74,53,168,15,-1948,-430,74,53,75,7,-1972,-2745,74,53,75,7,-1983,2783,74,53,75,17,-1983,1507,74,53,165,17,-1995,-1836,74,53,66,13,-2054,-1446,74,53,156,5,-2078,-300,74,53,78,0,-2090,-938,74,53,81,0,-2090,-1765,74,53,72,7,-2090,-1895,74,53,69,10,-2149,-1127,74,53,90,17,-2149,-1800,74,53,72,7,-2149,-2214,74,53,66,10,-2231,42,74,53,81,17,-2255,2074,74,53,66,0,-2267,2169,74,53,66,0,-2267,196,74,53,168,15,-2267,-123,74,53,84,17,-2314,-466,74,53,168,17,-2350,-1907,74,53,156,15,-2361,-1221,74,53,87,7,-2373,-1056,74,53,87,7,-2385,716,74,53,69,11,-2397,-2651,74,53,78,7,-2420,3007,74,53,159,5,-2444,2062,74,53,66,17,-2456,1968,74,53,72,15,-2479,-595,74,53,75,7,-2491,385,74,53,81,1,-2515,66,74,53,171,15,-2515,-418,74,53,81,0,-2562,2110,74,53,150,7,-2598,-1221,74,53,87,19,-2621,-2603,74,53,168,7,-2657,-324,74,53,168,7,-2668,-619,74,53,174,17,-2680,-926,74,53,84,7,-2704,1011,74,53,84,10,-2716,-111,74,53,168,17,-2739,2145,74,53,66,17,-2739,1070,74,53,174,17,-2739,-430,74,53,81,11,-2739,-855,74,53,177,7,3580,562,74,53,84,1,3509,668,74,53,75,12,2883,78,74,53,63,3,2694,255,74,53,66,1,2541,2464,74,53,147,0,2529,-170,74,53,162,0,2127,-643,74,53,168,5,1997,2263,74,53,147,5,1832,-631,74,53,69,7,1478,2381,74,53,147,9,639,-1351,74,53,177,17,521,1743,74,53,75,0,355,-2804,74,53,63,11,-282,-1387,74,53,174,5,-1216,-631,74,53,171,5,-1535,1082,74,53,69,16,-1783,846,74,53,105,18,-2255,-206,74,53,81,7,-2267,-784,74,53,165,2,3887,-418,74,53,174,5,2399,-1848,74,53,0,17,2033,-584,74,53,168,10,1915,1035,74,53,165,0,1324,-1907,74,53,78,11,1241,-2686,74,53,63,17,1040,2464,74,53,156,17,792,-3017,74,53,144,11,674,-1115,74,53,165,0,556,-938,74,53,159,17,-306,-1718,74,53,171,11,-542,2558,74,53,90,17,-1405,3586,74,53,72,12,-2220,-2237,74,53,156,4,-2515,-2686,74,53,81,7,3568,834,74,53,54,5,3202,1720,74,53,63,17,2092,-1316,74,53,156,1,1785,704,74,53,78,0,1052,-572,74,53,72,2,970,1802,74,53,63,7,792,-2722,74,53,147,16,-1204,-2474,74,53,162,18,-1889,1543,74,53,165,19,3568,1672,74,53,156,13,2718,-324,74,53,168,4,2552,2771,74,53,150,0,2352,2724,74,53,150,5,1537,-2403,74,53,84,0,863,3551,74,53,171,17,-2397,-300,74,53,174,7,-2562,2428,74,53,144,6,3745,893,74,53,90,9,3072,2310,74,53,168,0,1938,-1021,74,53,66,3,934,-879,74,53,171,7,651,-2225,74,53,177,7,-814,-2391,74,53,162,0,-1558,1897,74,53,165,17,-1853,2617,74,53,168,18,-1972,137,74,53,87,0,3923,350,74,53,81,0,3840,-64,74,53,0,10,2493,-2273,74,53,171,5,2104,-2497,74,53,177,10,1005,2003,74,53,150,17,852,1365,74,53,30,10,710,-2674,74,53,72,7,-1109,-418,74,53,138,12,-2149,1743,74,53,75,0,3497,1483,74,53,153,0,3025,-1103,74,53,78,5,2257,2842,74,53,153,17,1218,1543,74,53,54,1,993,1294,74,53,48,2,-271,-2107,74,53,165,0,-1877,1271,74,53,141,9,-2728,-28,74,53,168,7,3403,-64,74,53,162,1,3285,1188,74,53,168,5,1135,-3017,74,53,48,17,922,-1292,74,53,78,12,816,-2875,74,53,147,16,-566,-1824,74,53,78,17,-2031,763,74,53,147,15,1466,1956,74,53,54,5,1371,-843,74,53,153,5,1064,-867,74,53,162,0,-1582,-3135,74,53,177,17,-1830,-1635,74,53,153,17,-1913,-926,74,53,162,17,-2373,2641,74,53,51,7,-2468,2877,74,53,69,7,-2527,633,74,53,66,7,3686,-76,74,53,90,10,2576,1637,74,53,69,0,1241,2121,74,53,51,17,710,-1777,74,53,171,11,-2373,-2828,74,53,81,7,-1310,2913,74,53,81,5,-1322,-2887,74,53,78,11,-2657,-2119,74,53,72,7,1903,409,74,53,156,9,1418,-950,74,53,63,0,698,-2001,74,53,90,7,-176,-1092,74,53,84,10,-1227,-477,74,53,165,2,-1712,-1009,74,53,177,15,-2066,1483,74,53,162,17,2706,-1198,74,53,171,5,1336,1094,74,53,72,2,462,-2225,74,53,81,17,2930,2169,74,53,72,0,-944,-1859,74,53,168,17,-1617,2830,74,53,168,11,2883,2121,74,53,66,17,2304,-1564,74,53,87,15,1371,-2320,74,53,87,17,1182,2617,74,53,66,14,556,-3123,74,53,150,7,3108,-1458,74,53,174,10,1407,-2013,74,53,177,17,1111,-1800,74,53,75,17,-412,3562,74,53,99,17,2104,3303,74,53,72,17,1525,3539,74,53,81,11,1289,999,74,53,168,11,-696,2039,74,53,0,2,-1605,3066,74,53,81,8,-1251,1932,74,53,78,10,2588,1554,74,53,162,0,-365,-2155,74,53,171,11,-1133,-1611,74,53,78,14,438,-2096,74,53,168,7,3937,-96,56,44,177,5,3914,140,56,44,78,7,3902,-533,56,44,174,4,3855,104,56,44,81,5,3713,22,56,44,90,0,3713,-285,56,44,93,0,3630,-1207,56,44,0,10,3583,-935,56,44,0,17,3548,-2,56,44,168,3,3536,-1644,56,44,177,17,3489,589,56,44,78,2,3441,-191,56,44,165,3,3406,1463,56,44,159,17,3370,-1502,56,44,177,11,3347,-1254,56,44,177,3,3335,223,56,44,156,1,3323,-1951,56,44,90,11,3240,1545,56,44,75,17,3146,-2234,56,44,0,17,3075,1073,56,44,165,11,3016,-2258,56,44,84,19,2992,-1892,56,44,78,11,2957,1994,56,44,66,17,2933,2632,56,44,75,5,2910,-2601,56,44,90,0,2827,2101,56,44,66,14,2815,-2199,56,44,3,0,2780,1983,56,44,150,12,2780,-1786,56,44,168,18,2768,1356,56,44,72,0,2733,-1337,56,44,90,7,2697,-2884,56,44,3,0,2674,-888,56,44,84,11,2674,-1597,56,44,96,2,2650,-1348,56,44,87,17,2638,1356,56,44,69,0,2626,-1856,56,44,84,2,2579,-37,56,44,159,0,2532,-557,56,44,84,17,2508,-2671,56,44,84,3,2496,-1502,56,44,0,9,2473,3057,56,44,159,5,2449,-1360,56,44,84,17,2449,-2211,56,44,78,0,2402,-250,56,44,75,11,2366,163,56,44,63,14,2343,2573,56,44,60,5,2343,-1738,56,44,87,12,2319,2951,56,44,150,12,2272,-770,56,44,84,5,2248,506,56,44,69,2,2248,-1431,56,44,81,9,2236,2951,56,44,150,2,2225,-215,56,44,165,3,2201,-2825,56,44,66,5,2142,400,56,44,66,0,2142,-2435,56,44,87,3,2071,-3132,56,44,144,18,1941,-2211,56,44,12,17,1906,-3038,56,44,78,17,1835,1923,56,44,150,5,1835,376,56,44,159,9,1823,-167,56,44,69,0,1788,-1963,56,44,66,11,1788,-2057,56,44,150,18,1717,-1502,56,44,165,2,1717,-2317,56,44,87,0,1693,482,56,44,72,19,1681,2774,56,44,153,18,1669,-1927,56,44,156,10,1646,-2376,56,44,174,4,1634,2998,56,44,60,5,1587,-2730,56,44,102,7,1575,34,56,44,69,0,1563,-368,56,44,75,19,1551,3258,56,44,51,5,1528,825,56,44,81,11,1516,3341,56,44,150,5,1492,943,56,44,168,5,1457,-805,56,44,66,10,1433,-2601,56,44,87,7,1421,-1809,56,44,165,7,1410,1144,56,44,156,12,1374,3542,56,44,165,17,1374,908,56,44,171,2,1374,-2187,56,44,3,5,1362,2620,56,44,153,5,1315,553,56,44,171,17,1315,-132,56,44,162,15,1280,3672,56,44,168,11,1268,1486,56,44,54,3,1268,-1537,56,44,84,3,1244,2479,56,44,60,17,1232,1049,56,44,78,7,1232,-2282,56,44,84,17,1209,2727,56,44,69,0,1209,-2553,56,44,78,7,1197,-3097,56,44,51,5,1185,3057,56,44,159,2,1173,-1372,56,44,12,5,1173,-2104,56,44,78,17,1138,2703,56,44,69,17,1079,305,56,44,63,0,1067,-1998,56,44,168,11,1032,3471,56,44,159,5,1008,-1786,56,44,165,17,973,3010,56,44,165,19,961,-2152,56,44,171,15,937,-26,56,44,66,2,925,1569,56,44,171,0,925,-1431,56,44,90,5,914,3246,56,44,75,10,914,-1738,56,44,81,10,902,57,56,44,69,15,890,1959,56,44,75,5,854,-616,56,44,165,15,854,-1856,56,44,84,11,843,3412,56,44,156,17,843,3116,56,44,165,14,843,-734,56,44,81,18,843,-1644,56,44,171,18,784,-852,56,44,174,17,784,-1620,56,44,84,17,725,1274,56,44,21,14,654,-2719,56,44,66,7,642,-2152,56,44,87,0,630,3329,56,44,168,0,630,-1030,56,44,159,17,618,1971,56,44,90,19,559,2573,56,44,87,17,488,2349,56,44,93,7,476,3187,56,44,78,7,476,1959,56,44,96,0,465,3246,56,44,78,17,441,2561,56,44,177,17,441,-1904,56,44,81,17,406,-2447,56,44,87,7,370,3920,56,44,0,7,323,2467,56,44,102,17,276,-1018,56,44,84,3,205,-1998,56,44,162,15,146,1734,56,44,39,2,75,1876,56,44,6,2,51,2857,56,44,105,10,39,-2494,56,44,78,17,-8,3589,56,44,18,5,-8,-1278,56,44,174,0,-31,-2967,56,44,168,14,-43,2786,56,44,9,17,-43,-2518,56,44,81,17,-55,-2766,56,44,75,11,-67,2573,56,44,96,12,-67,-1856,56,44,75,7,-79,-1278,56,44,174,14,-91,1770,56,44,0,11,-102,-3120,56,44,165,9,-173,2857,56,44,96,11,-209,3376,56,44,0,11,-220,1392,56,44,153,5,-256,-1325,56,44,84,10,-268,-1124,56,44,174,13,-279,2868,56,44,3,17,-279,1723,56,44,87,17,-386,2927,56,44,0,17,-386,-994,56,44,171,9,-421,1392,56,44,84,5,-433,-2849,56,44,87,7,-445,-1561,56,44,171,7,-457,-1219,56,44,81,0,-504,-2447,56,44,87,0,-516,-2045,56,44,78,11,-528,1758,56,44,90,17,-563,-2896,56,44,171,7,-587,-2435,56,44,84,0,-598,3388,56,44,99,10,-610,2183,56,44,90,17,-657,-1467,56,44,84,1,-693,1687,56,44,90,3,-693,-1585,56,44,174,7,-728,1439,56,44,177,1,-740,3660,56,44,99,17,-740,3459,56,44,12,3,-764,-1148,56,44,168,11,-799,-2707,56,44,156,2,-858,-1313,56,44,168,1,-882,-2199,56,44,81,19,-906,3695,56,44,117,18,-906,1746,56,44,93,15,-906,-2140,56,44,78,19,-1012,1286,56,44,12,10,-1083,3648,56,44,87,12,-1095,1356,56,44,9,10,-1095,-722,56,44,51,12,-1154,2738,56,44,66,11,-1213,1286,56,44,87,15,-1236,-1632,56,44,162,14,-1248,-2163,56,44,168,0,-1260,1628,56,44,75,5,-1307,2124,56,44,75,10,-1319,2715,56,44,162,11,-1319,-3144,56,44,81,7,-1354,3636,56,44,72,12,-1378,3518,56,44,162,12,-1378,-3144,56,44,171,7,-1390,-155,56,44,165,9,-1402,3412,56,44,69,17,-1473,-2352,56,44,168,7,-1484,530,56,44,54,15,-1508,-1266,56,44,168,18,-1532,-1195,56,44,84,18,-1543,1203,56,44,66,12,-1555,1475,56,44,78,4,-1555,-2754,56,44,165,19,-1591,3282,56,44,72,11,-1638,3530,56,44,78,11,-1638,-1549,56,44,69,5,-1650,-2116,56,44,90,9,-1673,2443,56,44,171,17,-1709,2325,56,44,69,9,-1709,-663,56,44,177,2,-1756,778,56,44,18,2,-1756,-1077,56,44,87,14,-1827,3022,56,44,171,3,-1850,-652,56,44,81,15,-1874,1947,56,44,153,7,-1898,3128,56,44,81,18,-1910,3435,56,44,165,18,-1921,2597,56,44,165,0,-1921,-1148,56,44,177,17,-1933,-2553,56,44,171,17,-1957,-2352,56,44,168,17,-1992,1782,56,44,69,0,-2004,-49,56,44,81,19,-2004,-982,56,44,81,0,-2016,-1266,56,44,3,9,-2028,-238,56,44,168,0,-2051,1959,56,44,156,17,-2051,-2742,56,44,78,17,-2099,1120,56,44,153,7,-2099,919,56,44,63,2,-2122,-1537,56,44,168,17,-2134,494,56,44,93,15,-2134,45,56,44,171,17,-2134,-1939,56,44,69,10,-2146,-2541,56,44,78,7,-2169,2750,56,44,72,17,-2181,-1573,56,44,174,0,-2205,-1821,56,44,162,17,-2217,-1986,56,44,72,14,-2264,3081,56,44,162,11,-2288,2585,56,44,144,17,-2311,695,56,44,75,0,-2311,-569,56,44,165,11,-2311,-935,56,44,84,17,-2323,-108,56,44,81,0,-2358,211,56,44,81,5,-2358,-2943,56,44,75,7,-2429,1392,56,44,69,3,-2429,-2860,56,44,171,7,-2441,1451,56,44,69,3,-2465,-2482,56,44,66,12,-2547,-770,56,44,171,7,-2571,-2187,56,44,153,5,-2606,-1597,56,44,87,7,-2618,-179,56,44,171,11,-2630,2762,56,44,144,13,-2713,-1006,56,44,81,7,-2713,-1195,56,44,174,15,-2736,506,56,44,57,7,-2748,-923,56,44,84,7,3878,541,56,44,168,5,2862,-1301,56,44,87,17,2721,2609,56,44,72,0,2555,-817,56,44,93,17,2496,2502,56,44,147,0,2461,2396,56,44,147,2,2248,2408,56,44,144,2,2225,3046,56,44,150,19,2225,2679,56,44,60,14,1587,2750,56,44,153,17,1410,530,56,44,171,0,1398,-1278,56,44,66,17,1339,2821,56,44,159,14,1197,3424,56,44,72,0,925,-793,56,44,81,7,772,2561,56,44,66,0,630,-2896,56,44,147,0,524,1356,56,44,120,11,512,-722,56,44,162,2,476,-2872,56,44,57,17,276,-2979,56,44,141,10,122,-2352,56,44,165,14,39,1640,56,44,60,5,-1803,2750,56,44,168,15,-1850,-1821,56,44,150,2,-1992,1097,56,44,150,15,-2028,3305,56,44,174,2,-2406,790,56,44,66,11,-2583,-2518,56,44,159,11,-2654,-2,56,44,171,7,-2748,849,56,44,69,7,3217,-1018,56,44,90,4,3181,-829,56,44,84,4,2674,2136,56,44,153,10,2461,-722,56,44,87,10,1870,-2482,56,44,3,15,1327,-581,56,44,159,18,1303,-1443,56,44,9,5,1138,1404,56,44,57,11,996,1876,56,44,60,17,961,2361,56,44,153,15,784,3270,56,44,75,17,193,3636,56,44,102,5,-8,2502,56,44,9,0,-244,2632,56,44,174,5,-587,3105,56,44,93,15,-799,1297,56,44,90,15,-1095,3128,56,44,171,5,-1224,-1880,56,44,78,10,-1508,896,56,44,60,10,-1768,104,56,44,114,0,-2039,1581,56,44,75,5,-2063,-3108,56,44,159,0,-2087,1392,56,44,165,2,-2099,-1396,56,44,78,0,-2748,1864,56,44,165,11,2851,-1077,56,44,171,5,2792,2620,56,44,165,14,2296,-911,56,44,0,9,1941,-1148,56,44,66,15,1729,-1786,56,44,162,4,1173,1026,56,44,171,0,1150,2077,56,44,48,7,1126,-167,56,44,162,2,1079,-2518,56,44,78,14,937,-2742,56,44,57,16,890,-132,56,44,162,0,618,3081,56,44,162,11,193,3506,56,44,3,11,-563,-2364,56,44,81,9,-929,-1207,56,44,75,5,-1165,3282,56,44,75,17,-1189,-2376,56,44,168,5,-1390,1085,56,44,66,2,-1402,482,56,44,111,18,-1413,-368,56,44,0,9,-1473,1309,56,44,159,2,-1543,2408,56,44,75,17,-1886,-2352,56,44,171,7,-1910,-770,56,44,75,7,-2358,1616,56,44,168,14,-2547,-982,56,44,81,11,3689,1061,56,44,48,0,2485,140,56,44,66,5,2189,-510,56,44,78,11,2e3,-900,56,44,66,12,1941,2231,56,44,54,5,1658,-1242,56,44,168,5,1244,-1408,56,44,15,5,1209,1427,56,44,144,1,1150,1593,56,44,57,0,1079,-628,56,44,165,13,-598,2124,56,44,0,17,-634,-2955,56,44,168,15,-1083,1569,56,44,84,7,-1224,-392,56,44,66,2,-1295,-1715,56,44,156,1,-1567,2916,56,44,171,10,-1744,1888,56,44,156,17,-2217,1758,56,44,78,0,-2642,1014,56,44,0,0,3737,683,56,44,87,15,3063,-368,56,44,57,5,2685,1581,56,44,159,0,1764,-1904,56,44,69,17,1646,3246,56,44,147,9,1599,3176,56,44,150,2,1386,-1467,56,44,6,5,1244,-132,56,44,162,2,1209,-1065,56,44,156,0,1114,-2719,56,44,150,17,347,1923,56,44,9,2,276,-1219,56,44,84,18,98,-1372,56,44,87,7,75,-1797,56,44,72,5,-468,2550,56,44,0,18,-551,-1230,56,44,171,5,-835,-2837,56,44,72,18,-1130,-2671,56,44,72,7,-1366,2821,56,44,165,17,-2335,81,56,44,171,17,-2382,-959,56,44,174,7,-2417,-1939,56,44,153,7,3134,707,56,44,63,14,2437,-1691,56,44,0,17,1941,-2128,56,44,117,0,1693,3494,56,44,162,5,1339,-1656,56,44,75,0,1292,-1030,56,44,156,0,-67,1498,56,44,147,10,-1035,-675,56,44,42,1,-1154,-982,56,44,171,4,-1224,3400,56,44,162,5,-1236,2242,56,44,165,19,-2158,2656,56,44,66,17,-2736,-356,56,44,168,7,3217,1475,56,44,171,0,1693,2892,56,44,57,0,1540,754,56,44,81,0,1067,-3049,56,44,48,11,1032,1805,56,44,147,17,-941,-841,56,44,42,12,-2169,-770,56,44,162,15,-2347,1994,56,44,159,7,-2748,-285,56,44,165,17,3370,1675,56,44,66,17,2532,2361,56,44,150,5,2449,-628,56,44,84,17,39,3672,56,44,15,11,-150,-1278,56,44,84,14,-1177,-1384,56,44,159,5,-1461,2112,56,44,165,12,949,1947,56,44,156,0,-79,2963,56,44,6,17,-1402,-486,56,44,90,3,-1969,-368,56,44,165,15,-2571,-2022,56,44,150,7,-2748,967,56,44,75,19,2626,2266,56,44,69,0,2189,-285,56,44,165,0,51,-1738,56,44,72,10,866,3199,56,44,75,0,-1437,-592,56,44,0,10,-2276,1097,56,44,57,14,2898,-1514,56,44,174,12,2343,624,56,44,165,10,1398,2821,56,44,69,9,453,-1053,56,44,75,0,-988,3069,56,44,177,12,-1354,2065,56,44,75,10,-2264,104,56,44,78,7,665,3152,56,44,165,0,-929,-2352,56,44,69,15,807,175,56,44,159,2,-1106,1451,56,44,90,10,1811,-1443,56,44,72,3,890,-994,56,44,81,0,-1591,967,56,44,60,12,-1803,2030,56,44,150,17,-79,-1053,56,44,177,5,-2276,624,56,44,171,12,2449,2148,56,44,156,12,2177,305,56,44,66,0,-2181,1345,56,44,78,15,-1083,3057,56,44,171,17,665,-1289,56,44,177,0,-1189,-2860,56,44,168,15,-1768,3329,56,44,69,10,-2252,-37,56,44,81,17,1847,-2034,56,44,138,18,3051,2101,56,44,69,17,-1095,-829,56,44,63,2,3931,-303,44,32,171,17,3908,406,44,32,171,0,3872,-480,44,32,84,4,3813,-468,44,32,174,10,3802,559,44,32,168,18,3790,288,44,32,162,7,3790,-516,44,32,81,2,3754,-575,44,32,168,2,3648,1421,44,32,129,19,3648,984,44,32,60,14,3530,1032,44,32,48,15,3506,-398,44,32,177,0,3459,1055,44,32,141,15,3459,-917,44,32,0,5,3447,1681,44,32,69,2,3447,-350,44,32,171,5,3424,-1130,44,32,6,17,3376,488,44,32,69,15,3376,-279,44,32,75,15,3353,1221,44,32,168,5,3294,429,44,32,156,3,3235,-2063,44,32,90,7,3223,-67,44,32,162,5,3199,1138,44,32,165,15,3176,1988,44,32,150,12,3176,1788,44,32,63,9,3140,2012,44,32,60,12,3093,1445,44,32,165,0,3093,-1957,44,32,81,0,3069,-528,44,32,177,17,3046,1492,44,32,72,0,3034,-2417,44,32,177,17,3022,1551,44,32,72,5,3010,-2004,44,32,75,5,3010,-2205,44,32,81,19,2963,453,44,32,153,15,2963,-1721,44,32,171,17,2963,-2051,44,32,165,12,2951,1173,44,32,78,17,2951,654,44,32,63,2,2951,-929,44,32,168,10,2904,-717,44,32,87,17,2904,-2453,44,32,177,11,2868,2414,44,32,162,0,2833,1929,44,32,63,5,2833,866,44,32,78,0,2821,-2276,44,32,0,2,2821,-2477,44,32,177,11,2809,370,44,32,153,15,2809,-138,44,32,63,4,2786,1114,44,32,78,5,2750,-2299,44,32,84,5,2750,-2831,44,32,9,6,2738,1516,44,32,69,5,2727,-468,44,32,168,0,2727,-799,44,32,171,10,2715,1977,44,32,57,1,2703,-1543,44,32,99,11,2703,-2760,44,32,6,17,2691,-2571,44,32,96,17,2668,2579,44,32,156,0,2656,-1910,44,32,78,15,2644,642,44,32,159,0,2620,-374,44,32,168,11,2620,-717,44,32,87,15,2609,2744,44,32,150,0,2597,-2606,44,32,0,17,2561,-2063,44,32,165,0,2526,28,44,32,69,0,2526,-1791,44,32,0,15,2502,2024,44,32,144,19,2502,1681,44,32,69,0,2455,-976,44,32,90,10,2443,-1425,44,32,87,7,2420,-1910,44,32,87,0,2396,-2299,44,32,81,14,2384,-2240,44,32,78,15,2360,-1449,44,32,87,15,2325,-1850,44,32,174,0,2313,-1496,44,32,87,4,2242,-3114,44,32,156,14,2219,-2961,44,32,159,5,2195,-1213,44,32,165,9,2183,-622,44,32,78,10,2171,-2689,44,32,168,5,2160,-2925,44,32,153,7,2148,3146,44,32,150,12,2148,-1224,44,32,162,9,2136,-1437,44,32,165,14,2112,-1071,44,32,162,11,2089,-2288,44,32,3,5,2077,-2087,44,32,93,17,2065,3134,44,32,147,15,2006,-2914,44,32,60,7,1994,-2488,44,32,0,17,1923,-2760,44,32,69,10,1888,3311,44,32,144,0,1864,1764,44,32,162,12,1805,63,44,32,156,18,1782,2591,44,32,60,14,1782,-1567,44,32,78,3,1770,2154,44,32,54,10,1758,2296,44,32,54,5,1746,2496,44,32,60,10,1746,-1850,44,32,69,7,1723,-1709,44,32,165,4,1723,-2382,44,32,90,0,1711,725,44,32,168,2,1652,-2028,44,32,159,10,1628,-279,44,32,72,9,1628,-2429,44,32,84,4,1616,559,44,32,171,10,1616,288,44,32,63,0,1616,-1295,44,32,165,17,1569,2567,44,32,153,15,1557,99,44,32,69,0,1545,701,44,32,81,12,1534,-421,44,32,72,18,1534,-1319,44,32,69,0,1498,-2217,44,32,0,17,1463,-2784,44,32,30,17,1439,2425,44,32,60,5,1427,3418,44,32,60,15,1416,2319,44,32,150,17,1404,2236,44,32,57,5,1404,-2949,44,32,66,7,1392,-705,44,32,156,1,1380,2981,44,32,159,5,1380,-126,44,32,162,15,1368,4,44,32,69,9,1345,63,44,32,69,9,1333,-43,44,32,159,14,1309,-528,44,32,69,15,1309,-929,44,32,63,5,1297,-976,44,32,153,0,1286,-43,44,32,69,10,1286,-669,44,32,72,17,1286,-2654,44,32,159,17,1262,-3032,44,32,147,7,1250,819,44,32,87,11,1250,547,44,32,171,5,1250,-2760,44,32,51,0,1215,-811,44,32,153,5,1191,-291,44,32,162,0,1144,-3150,44,32,138,17,1132,-90,44,32,72,10,1120,1646,44,32,60,2,1108,-3091,44,32,48,17,1085,-2583,44,32,75,14,1073,3630,44,32,84,2,1049,63,44,32,156,2,1049,-2394,44,32,78,7,1038,-2335,44,32,81,7,1026,-1071,44,32,156,17,1014,3618,44,32,174,2,1002,-835,44,32,78,5,978,2744,44,32,66,5,967,-1142,44,32,162,3,955,-2866,44,32,147,17,943,-1484,44,32,6,18,931,264,44,32,159,9,908,-197,44,32,165,9,908,-2701,44,32,150,16,896,-1638,44,32,177,4,872,240,44,32,162,9,872,-1402,44,32,177,10,849,3052,44,32,165,5,849,2532,44,32,156,15,849,1563,44,32,177,14,849,-2217,44,32,171,15,813,3453,44,32,72,17,813,2874,44,32,150,10,801,3831,44,32,168,5,801,2815,44,32,147,2,789,2083,44,32,165,5,778,1693,44,32,81,5,766,-1024,44,32,75,12,766,-1343,44,32,84,17,754,3819,44,32,174,7,754,3571,44,32,87,2,754,-787,44,32,81,10,742,1173,44,32,15,0,730,-1827,44,32,174,5,695,-882,44,32,165,5,695,-1484,44,32,171,0,683,-3055,44,32,150,4,671,-2477,44,32,6,17,636,-2075,44,32,84,10,612,-1721,44,32,168,15,600,1445,44,32,129,5,589,3370,44,32,168,5,577,-693,44,32,165,2,565,3512,44,32,177,2,530,2036,44,32,90,7,518,3748,44,32,93,7,494,-2063,44,32,81,11,482,2024,44,32,3,7,482,-1142,44,32,168,7,482,-1850,44,32,174,11,471,1362,44,32,33,12,459,-2358,44,32,84,7,447,3441,44,32,81,9,435,2083,44,32,96,0,435,-2665,44,32,162,11,423,3595,44,32,96,2,412,-2051,44,32,168,7,400,-1484,44,32,171,7,388,2107,44,32,96,17,388,-2370,44,32,174,7,376,-2866,44,32,150,11,341,-1071,44,32,87,9,329,1292,44,32,33,10,329,-799,44,32,75,15,293,3689,44,32,9,10,293,1764,44,32,129,5,293,-528,44,32,162,2,282,-2252,44,32,78,5,246,2473,44,32,15,14,234,-2606,44,32,162,7,234,-2748,44,32,63,17,234,-3150,44,32,63,11,223,3052,44,32,84,11,211,3772,44,32,99,17,211,1965,44,32,3,17,199,2567,44,32,12,17,163,3453,44,32,90,11,163,-2630,44,32,162,7,152,2177,44,32,90,17,140,3512,44,32,96,10,140,-1260,44,32,174,7,140,-1543,44,32,87,10,128,1882,44,32,105,15,104,-2288,44,32,75,0,81,-2760,44,32,66,17,69,-1295,44,32,177,19,57,-2087,44,32,168,7,57,-2335,44,32,78,13,45,-2004,44,32,162,17,22,-1827,44,32,162,7,10,2307,44,32,177,17,-14,-1437,44,32,87,9,-61,-1165,44,32,87,17,-73,3489,44,32,12,5,-108,3241,44,32,87,11,-108,1540,44,32,150,14,-179,3819,44,32,12,11,-179,3229,44,32,84,0,-215,3028,44,32,0,0,-226,3571,44,32,99,7,-238,2815,44,32,3,0,-238,2579,44,32,174,0,-250,2402,44,32,3,11,-250,2177,44,32,165,7,-250,-2618,44,32,84,2,-274,-2016,44,32,75,17,-285,-917,44,32,174,14,-297,3607,44,32,102,17,-309,3300,44,32,87,11,-309,2603,44,32,87,0,-309,-1650,44,32,81,0,-321,1492,44,32,168,17,-321,-1130,44,32,84,9,-344,1988,44,32,168,9,-356,2709,44,32,0,10,-368,-1721,44,32,81,10,-392,-1543,44,32,171,7,-392,-2370,44,32,177,7,-404,-2524,44,32,177,7,-415,-953,44,32,171,13,-427,-1059,44,32,81,1,-439,3252,44,32,177,10,-451,2922,44,32,177,15,-486,1481,44,32,174,0,-498,2792,44,32,87,14,-498,-988,44,32,171,18,-510,-1508,44,32,81,17,-533,1658,44,32,93,18,-557,-3020,44,32,168,7,-569,-1e3,44,32,168,15,-581,3158,44,32,3,11,-604,1929,44,32,87,0,-628,3311,44,32,99,15,-640,3241,44,32,99,11,-640,1445,44,32,177,3,-652,-1165,44,32,171,2,-652,-2099,44,32,171,5,-663,3760,44,32,108,1,-687,3571,44,32,12,15,-687,2697,44,32,174,0,-699,-1118,44,32,171,0,-711,-1260,44,32,81,17,-722,2296,44,32,87,5,-722,1599,44,32,3,3,-734,1894,44,32,90,15,-746,-2370,44,32,165,14,-793,1351,44,32,90,3,-829,-1236,44,32,78,4,-841,-3020,44,32,78,17,-876,-2784,44,32,165,15,-900,2047,44,32,87,2,-900,-1532,44,32,171,1,-911,3382,44,32,174,15,-911,2756,44,32,90,14,-911,2603,44,32,174,2,-911,2189,44,32,174,18,-911,-2725,44,32,162,2,-923,2449,44,32,171,15,-947,-1343,44,32,165,3,-970,-516,44,32,132,13,-970,-1803,44,32,171,0,-982,-2099,44,32,165,1,-994,2685,44,32,75,11,-994,1847,44,32,0,12,-994,1670,44,32,0,0,-1006,-1933,44,32,78,1,-1018,-2866,44,32,168,2,-1041,-1378,44,32,75,11,-1041,-2406,44,32,75,18,-1053,2485,44,32,66,19,-1065,-1283,44,32,69,5,-1065,-1626,44,32,168,14,-1065,-2583,44,32,72,13,-1136,-1756,44,32,78,10,-1159,3146,44,32,81,7,-1171,2520,44,32,63,11,-1183,1055,44,32,141,2,-1195,-2146,44,32,165,7,-1207,1729,44,32,165,5,-1207,1622,44,32,75,5,-1219,3217,44,32,171,11,-1219,618,44,32,15,2,-1230,2886,44,32,168,0,-1230,2378,44,32,168,0,-1230,-3150,44,32,171,0,-1254,-2949,44,32,81,0,-1266,-2807,44,32,78,9,-1289,-1496,44,32,153,15,-1313,-634,44,32,93,0,-1325,3205,44,32,78,10,-1325,1528,44,32,174,2,-1325,-2158,44,32,81,7,-1337,2366,44,32,78,15,-1337,1398,44,32,84,10,-1348,-799,44,32,6,7,-1384,3063,44,32,171,7,-1384,-2146,44,32,174,17,-1396,-2087,44,32,84,10,-1408,-2595,44,32,165,18,-1419,2473,44,32,75,0,-1419,1162,44,32,69,2,-1419,-728,44,32,96,11,-1431,-1236,44,32,102,18,-1443,1244,44,32,159,2,-1455,252,44,32,123,12,-1467,-669,44,32,93,5,-1478,-1732,44,32,120,5,-1478,-2075,44,32,84,0,-1490,2260,44,32,78,14,-1490,2024,44,32,165,9,-1490,1114,44,32,69,6,-1502,-1874,44,32,177,2,-1514,358,44,32,30,12,-1526,-1496,44,32,48,18,-1561,-2630,44,32,72,18,-1573,1150,44,32,66,16,-1573,-2347,44,32,171,11,-1597,2213,44,32,75,2,-1597,-811,44,32,93,0,-1597,-1307,44,32,165,9,-1597,-1520,44,32,156,5,-1597,-2654,44,32,72,17,-1597,-2984,44,32,177,1,-1608,-941,44,32,90,0,-1632,-2063,44,32,0,19,-1644,-2984,44,32,177,1,-1667,2047,44,32,156,0,-1667,1906,44,32,159,17,-1691,937,44,32,21,12,-1691,-2713,44,32,162,11,-1703,2095,44,32,57,0,-1726,3524,44,32,78,0,-1738,2827,44,32,78,10,-1750,1705,44,32,69,17,-1750,1421,44,32,153,9,-1786,3394,44,32,162,11,-1786,16,44,32,111,10,-1809,2095,44,32,54,7,-1809,1870,44,32,156,17,-1809,748,44,32,18,12,-1821,-3150,44,32,171,17,-1833,984,44,32,105,18,-1856,-1142,44,32,177,7,-1868,-2051,44,32,156,5,-1892,2780,44,32,75,5,-1892,2107,44,32,147,12,-1904,-185,44,32,171,0,-1904,-1850,44,32,153,2,-1975,-161,44,32,81,0,-1975,-1154,44,32,84,7,-1986,1894,44,32,156,17,-1998,2343,44,32,156,2,-2010,-1354,44,32,69,0,-2022,-3150,44,32,72,11,-2045,2839,44,32,75,5,-2069,-1083,44,32,84,4,-2081,2969,44,32,165,17,-2081,1752,44,32,72,7,-2081,-3055,44,32,159,11,-2128,-1992,44,32,159,15,-2175,-433,44,32,75,17,-2187,1941,44,32,72,10,-2187,217,44,32,81,2,-2199,-1154,44,32,90,11,-2211,-1532,44,32,174,17,-2246,1445,44,32,81,11,-2258,-1839,44,32,162,7,-2341,-2063,44,32,159,2,-2353,-1520,44,32,84,9,-2364,618,44,32,162,10,-2364,-1295,44,32,87,9,-2364,-1354,44,32,87,19,-2471,2473,44,32,144,1,-2471,854,44,32,66,15,-2482,-1118,44,32,174,2,-2494,2555,44,32,54,14,-2494,-752,44,32,171,7,-2506,1197,44,32,141,0,-2530,1740,44,32,171,0,-2530,-2606,44,32,75,17,-2530,-3008,44,32,72,7,-2553,-2276,44,32,156,15,-2565,16,44,32,81,2,-2565,-2890,44,32,171,7,-2589,949,44,32,81,15,-2601,1929,44,32,72,5,-2601,1717,44,32,162,7,-2601,358,44,32,78,9,-2601,-929,44,32,174,7,-2601,-1154,44,32,174,0,-2601,-1532,44,32,177,7,-2601,-2689,44,32,81,7,-2612,2390,44,32,54,13,-2648,1776,44,32,162,17,-2648,99,44,32,78,17,-2648,-1697,44,32,177,14,-2719,-1803,44,32,78,14,-2742,-728,44,32,177,10,-2742,-2571,44,32,78,0,-2754,2425,44,32,54,17,-2754,665,44,32,144,7,3849,701,44,32,87,11,3471,1292,44,32,153,17,3412,736,44,32,60,14,3246,406,44,32,156,3,2916,-173,44,32,60,2,2715,701,44,32,162,5,1900,-646,44,32,159,7,1770,760,44,32,168,0,1368,2520,44,32,63,0,1274,3370,44,32,69,0,1026,3040,44,32,162,12,990,2142,44,32,54,10,978,-1910,44,32,78,15,671,-1567,44,32,81,7,660,-2807,44,32,60,7,329,-2642,44,32,69,7,-155,3477,44,32,99,0,-711,-2890,44,32,72,2,-1100,2614,44,32,150,15,-1278,630,44,32,18,2,-1360,1197,44,32,159,2,-1419,2662,44,32,81,17,-1585,819,44,32,144,15,-1597,1197,44,32,66,16,-2010,1847,44,32,69,7,-2081,1032,44,32,150,15,-2116,854,44,32,60,14,-2660,2154,44,32,63,15,2597,2154,44,32,150,15,2538,547,44,32,69,7,2526,-386,44,32,78,17,2443,701,44,32,162,0,2148,2969,44,32,66,5,2136,-3032,44,32,60,0,1864,99,44,32,153,12,1439,925,44,32,78,11,1156,-2571,44,32,75,2,1097,-31,44,32,72,10,423,-2158,44,32,168,7,-155,1504,44,32,153,9,-356,1327,44,32,75,5,-746,2083,44,32,177,15,-959,2177,44,32,84,1,-1112,-669,44,32,66,18,-1266,3217,44,32,81,17,-1644,1303,44,32,66,18,-1774,-2606,44,32,165,7,3305,-421,44,32,78,17,3305,-504,44,32,171,0,3246,-1850,44,32,177,15,2927,-279,44,32,156,11,2857,583,44,32,153,12,2821,1351,44,32,75,0,2821,-1366,44,32,3,18,2774,110,44,32,156,18,2313,3170,44,32,150,4,1427,-1024,44,32,66,0,1215,2544,44,32,60,0,1085,2213,44,32,57,17,978,-1543,44,32,9,12,860,1634,44,32,84,17,754,1445,44,32,105,5,494,-776,44,32,162,2,-2,1882,44,32,0,15,-2,1528,44,32,147,5,-85,1965,44,32,90,9,-616,2473,44,32,171,17,-1018,3500,44,32,165,17,-1278,-327,44,32,63,14,-1325,-1980,44,32,84,10,-2447,-2110,44,32,153,15,2975,1929,44,32,66,0,2597,-646,44,32,174,0,1616,-1059,44,32,69,12,1215,1788,44,32,144,0,1120,-2417,44,32,75,17,482,3122,44,32,75,7,400,-2240,44,32,171,15,69,3441,44,32,93,15,-640,-1850,44,32,81,17,-852,-2654,44,32,66,9,-1561,2626,44,32,84,17,-2482,1398,44,32,66,14,-2754,2296,44,32,60,10,3329,-1850,44,32,0,2,2821,1303,44,32,168,10,2549,1788,44,32,66,14,990,3512,44,32,78,10,931,1339,44,32,48,19,282,-1732,44,32,87,11,-215,-1543,44,32,177,17,-474,1268,44,32,174,5,-793,-2760,44,32,66,15,-1006,-1614,44,32,168,14,-1301,3075,44,32,177,7,-2305,-516,44,32,168,0,1758,-2429,44,32,3,10,1746,2839,44,32,57,0,1179,-2689,44,32,63,0,-533,3536,44,32,12,11,-1136,-787,44,32,165,2,-1620,2768,44,32,78,11,-2742,-1260,44,32,84,14,3223,1610,44,32,69,7,860,-90,44,32,69,14,530,1965,44,32,3,9,-1880,-1685,44,32,150,0,2821,2331,44,32,72,0,2549,-1165,44,32,174,2,919,-2075,44,32,174,15,-439,-1354,44,32,81,11,2372,-1602,44,32,0,10,1675,323,44,32,66,5,459,3300,44,32,165,17,-1443,3323,44,32,159,10,-1537,2863,44,32,168,10,1049,4,44,32,69,2,-2471,-2819,44,32,171,7],Kr=[2222,1253,56,2257,2029,56,2178,2186,56,2311,1843,56,2408,1380,51,2751,960,50,2736,-2016,50,-1478,-938,50,2724,839,50,1956,1885,49,-592,-1346,48,2051,1852,48,2299,2257,46,1791,1064,45,3247,2115,45,-1490,-806,45,2e3,1108,44,2370,1651,43,1953,771,42,1862,751,41,2127,1264,41,2039,1185,41,-1115,1185,40,2237,1707,40,2263,1935,39,512,-1703,38,964,1064,38,2390,1755,38,4,1766,38,2024,683,37,1936,1967,37,2387,1923,36,-2680,2345,36,2169,1891,35,2458,1309,34,2154,2071,34,1944,662,33,-589,3013,32,1749,163,32,2003,866,32,2296,2124,32,1280,2776,32,28,-1511,32,2263,1640,32,2432,1699,32,-1130,1256,31,72,1775,31,3636,585,31,1374,452,30,2290,1200,30,2169,1997,30,2210,2103,30,1304,379,30,2181,1176,30,2251,1335,30,1820,845,29,2299,1288,29,2024,1778,29,2414,1858,29,-687,2339,28,54,-1458,27,1752,875,27,2656,884,27,2184,1808,27,2021,1935,27,66,3311,27,-1452,-865,26,-1177,1158,26,2169,1634,26,2189,2298,26,967,2428,26,2187,-1411,25,-1841,-463,25,-1732,1321,25,2340,2017,25,3261,-2193,25,911,2407,25,1330,325,25,2316,2186,25,2727,1037,24,2045,1253,24,2228,2254,24,1339,-1308,24,-1968,-312,24,2077,1778,24,456,2419,24,-1422,-800,24,2101,2047,24,-625,-3047,23,1953,606,23,-1608,1090,23,2210,1766,23,2181,1947,23,-2305,-2571,22,1336,-1257,22,13,3305,22,-1933,-274,22,2337,1120,22,13,3373,22,-1180,1205,21,3421,-262,21,-1079,1241,21,2405,2177,21,-2311,-2527,21,2116,-1399,21,2145,-1352,21,-1954,-1346,21,1941,833,21,-1679,1182,21,2458,1899,21,1868,860,21,2694,910,21,1563,1111,19,-1626,1129,19,2299,1474,19,232,1693,19,2396,1976,19,412,2443,19,1605,-2256,19,3421,-307,19,2290,1530,19,1395,2747,19,1770,819,19,1758,943,19,2116,1764,19,199,3187,19,1005,-3079,18,1566,-2279,18,2181,-1367,18,2228,1170,18,2012,1979,18,1005,-2439,18,1693,104,18,1115,379,18,1906,591,18,1679,783,18,424,999,18,2251,1589,18,444,1846,18,-539,3001,18,2042,-2524,17,822,-936,17,-1995,-345,17,2048,739,17,1779,910,17,-1079,1126,17,2355,1202,17,-1673,1380,17,2343,1719,17,2142,1935,17,2107,1991,17,2340,2100,17,1312,-1337,17,2547,-236,17,1936,568,17,2125,1205,17,-1543,1545,17,2122,1725,17,-1068,1882,17,2381,2009,17,-648,-2920,16,999,-2406,16,994,-2377,16,3241,-2229,16,2777,-2078,16,1829,801,16,1941,972,16,-1646,1084,16,2452,1752,16,2346,2159,16,-1227,3255,16,3211,-2217,15,-1475,-1012,15,2006,633,15,2644,830,15,-1646,1170,15,2328,1226,15,2299,1335,15,2231,2292,15,1614,-2223,15,3205,-2188,15,3453,-309,15,1962,709,15,1714,807,15,1909,966,15,-1053,1191,15,2095,1908,15,2426,1961,15,-223,2230,15,843,2584,15,-634,3030,15,-610,3057,15,181,3246,15,155,3730,15];function kc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new be;c.morphTargetsRelative=a;let l=0;for(let f=0;f<i.length;++f){let m=i[f],h=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in m.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(m.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in m.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(m.morphAttributes[d]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=m.index.count;else if(m.attributes.position!==void 0)d=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0,m=[];for(let h=0;h<i.length;++h){let u=i[h].index;for(let d=0;d<u.count;++d)m.push(u.getX(d)+f);f+=i[h].attributes.position.count}c.setIndex(m)}for(let f in r){let m=mu(r[f]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,m)}for(let f in o){let m=o[f][0].length;if(m!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<m;++h){let u=[];for(let _=0;_<o[f].length;++_)u.push(o[f][_][h]);let d=mu(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(d)}}}return c}function mu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let f=i[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new wn(o,e,n),c=0;for(let l=0;l<i.length;++l){let f=i[l];if(f.isInterleavedBufferAttribute){let m=c/e;for(let h=0,u=f.count;h<u;h++)for(let d=0;d<e;d++){let _=f.getComponent(h,d);a.setComponent(h+m,d,_)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}var gu={type:"change"},Gc={type:"start"},xu={type:"end"},il=new Is,_u=new Tn,Qm=Math.cos(70*mn.DEG2RAD),je=new Y,Mn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zc=1e-6,sl=class extends Or{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Oi.ROTATE,TWO:Oi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new An,this._lastTargetPosition=new Y,this._quat=new An().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ks,this._sphericalDelta=new ks,this._scale=1,this._panOffset=new Y,this._rotateStart=new Mt,this._rotateEnd=new Mt,this._rotateDelta=new Mt,this._panStart=new Mt,this._panEnd=new Mt,this._panDelta=new Mt,this._dollyStart=new Mt,this._dollyEnd=new Mt,this._dollyDelta=new Mt,this._dollyDirection=new Y,this._mouse=new Mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=e3.bind(this),this._onPointerDown=t3.bind(this),this._onPointerUp=n3.bind(this),this._onContextMenu=c3.bind(this),this._onMouseWheel=r3.bind(this),this._onKeyDown=o3.bind(this),this._onTouchStart=a3.bind(this),this._onTouchMove=l3.bind(this),this._onMouseDown=i3.bind(this),this._onMouseMove=s3.bind(this),this._interceptControlDown=h3.bind(this),this._interceptControlUp=u3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gu),this.update(),this.state=Re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=je.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new Y(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new Y(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(il.origin.copy(this.object.position),il.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(il.direction))<Qm?this.object.lookAt(this.target):(_u.setFromNormalAndCoplanarPoint(this.object.up,this.target),il.intersectPlane(_u,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zc||this._lastTargetPosition.distanceToSquared(this.target)>zc?(this.dispatchEvent(gu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mn/60*this.autoRotateSpeed*t:Mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;je.copy(s).sub(this.target);let r=je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function t3(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function e3(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function n3(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xu),this.state=Re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function i3(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case Fi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case Fi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Gc)}function s3(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function r3(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(Gc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xu))}function o3(i){this.enabled!==!1&&this._handleKeyDown(i)}function a3(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Oi.ROTATE:if(this.enableRotate===!1){this.state=Re.NONE;break}this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case Oi.PAN:if(this.enablePan===!1){this.state=Re.NONE;break}this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case Oi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case Oi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Gc)}function l3(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function c3(i){this.enabled!==!1&&i.preventDefault()}function h3(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function u3(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ul=7,dt=()=>(ul=ul*16807%2147483647)/2147483647;function oe(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new yr(s);return r.colorSpace=fn,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Ci,r.repeat.set(...Array.isArray(n)?n:[n,n])),r}var Le=(i,t,e,n)=>oe(512,512,(s,r,o)=>{s.fillStyle=i,s.fillRect(0,0,r,o);for(let a=0;a<6e3;a++){let c=dt();s.fillStyle=`rgba(${c>.5?"255,255,255":t},${.02+dt()*.05})`;let l=1+dt()*3;s.fillRect(dt()*r,dt()*o,l,l)}for(let a=0;a<e;a++){let c=dt()*r,l=dt()*o,f=30+dt()*120,m=s.createLinearGradient(0,l,0,l+f);m.addColorStop(0,`rgba(${t},.13)`),m.addColorStop(1,`rgba(${t},0)`),s.fillStyle=m,s.fillRect(c,l,1+dt()*4,f)}},n),W=(i,t={})=>new Fe({color:i,roughness:.9,...t}),f3={plaster:["plaster",2.4,.95,.004,.5],paint:["plaster",2.4,1.1,.004,.3],stone:["stone",1.8,.9,.003,.22],asphalt:["asphalt",4,1,.006,0],sand:["sand",3.4,.75,.007,0],laterite:["laterite",3,.7,.009,0],concrete:["concrete",3,.8,.003,0],roof:["roof",3.2,.75,.004,0],metal:["metal",1.6,.8,.002,0],wood:["wood",1.2,1,.003,0],bark:["bark",1.3,1.3,.012,0],palm:["palm",1.4,1.2,.008,0]},Ru=()=>null;function zn(i,t){let[e,n,s,r,o]=f3[t],a={value:Ru(e)},c={value:[1/n,s,r,o]};return i.userData.skin=t,i.customProgramCacheKey=()=>"skin",i.onBeforeCompile=l=>{l.uniforms.skinMap=a,l.uniforms.skinSet=c,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt; varying vec3 vOut;`).replace("#include <project_vertex>",`#include <project_vertex>
      vec4 sAt = vec4(transformed, 1.); vec3 sOut = objectNormal;
      #ifdef USE_INSTANCING
        sAt = instanceMatrix * sAt; sOut = mat3(instanceMatrix) * sOut;
      #endif
      vAt = (modelMatrix * sAt).xyz; vOut = mat3(modelMatrix) * sOut;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt; varying vec3 vOut; uniform sampler2D skinMap; uniform float skinSet[4]; float skinHigh;`).replace("#include <map_fragment>",`#include <map_fragment>
      { vec3 n = abs(vOut); bool lies = n.y > max(n.x, n.z); vec2 q = lies ? vAt.xz : vec2(n.x > n.z ? vAt.z : vAt.x, vAt.y);
        vec3 near = texture2D(skinMap, q * skinSet[0]).rgb, broad = texture2D(skinMap, q.yx * skinSet[0] * 0.17 + 0.37).rgb;
        vec3 d = near * 1.3 + broad * 0.7; skinHigh = dot(near, vec3(0.333));
        diffuseColor.rgb *= max(vec3(0.), 1. + (d - 1.) * skinSet[1]);
        if (skinSet[3] > 0. && !lies) {
          float run = texture2D(skinMap, vec2(q.x * 0.55, q.y * 0.035)).g, foot = smoothstep(2.1, 0.5, vAt.y - broad.r * 1.4);
          diffuseColor.rgb *= 1. - skinSet[3] * 0.55 * smoothstep(0.55, 0.72, run);
          diffuseColor.rgb *= mix(vec3(1.), vec3(0.86, 0.71, 0.59), foot * skinSet[3]);
        } }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition), u = cross(b, normal), v = cross(normal, a); float k = dot(a, u);
        normal = normalize(abs(k) * normal - sign(k) * (dFdx(skinHigh) * u + dFdy(skinHigh) * v) * skinSet[2] * 5.); }`)},i}var ue=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)},d3=()=>oe(512,256,(i,t,e)=>{i.fillStyle="#23401a",i.fillRect(0,0,t,e);for(let n=0;n<5200;n++){let s=ue(n)*t,r=ue(n+.3)*e;i.fillStyle=["#3d6b25","#4f8330","#2f5720","#679a3c","#82ad4a"][Math.floor(ue(n+.6)*(r<e*.3?5:4))],i.beginPath(),i.ellipse(s,r,5,2.6,ue(n+.9)*3.14,0,7),i.fill()}i.fillStyle="#d3271f";for(let n=0;n<26;n++)i.beginPath(),i.arc(ue(n+70.2)*t,ue(n+80.4)*e,3.6,0,7),i.fill()},1),Yc=(i,t)=>oe(512,512,(e,n)=>{e.fillStyle=i,e.fillRect(0,0,n,n);for(let s=0;s<8;s++)for(let r=0;r<4;r++)e.fillStyle=`rgba(${ue(r+s*9.1)>.5?"255,250,240":"70,58,48"},${ue(r*3+s)*.1})`,e.fillRect(r*128+s%2*64,s*64,128,64);e.strokeStyle=t,e.lineWidth=2.5;for(let s=0;s<8;s++){e.beginPath(),e.moveTo(0,s*64),e.lineTo(n,s*64);for(let r=0;r<5;r++)e.moveTo(r*128+s%2*64,s*64),e.lineTo(r*128+s%2*64,s*64+64);e.stroke()}},.2),p3=()=>oe(1024,128,(i,t,e)=>{i.fillStyle="#b89d74",i.fillRect(0,0,t,e);for(let n=0;n<2600;n++)i.fillStyle=["rgba(116,84,48,.32)","rgba(224,204,168,.32)","rgba(150,116,74,.35)"][n%3],i.beginPath(),i.ellipse(ue(n)*t,ue(n+.4)*e,3+ue(n+.7)*11,2+ue(n+.2)*3,.7+ue(n+.5)*.5,0,7),i.fill();i.strokeStyle="rgba(84,62,38,.5)",i.lineWidth=1.5;for(let n=0;n<18;n++)i.beginPath(),i.moveTo(n*t/18,0),i.lineTo(n*t/18,e),i.stroke()}),m3=()=>oe(1024,256,(i,t,e)=>{i.fillStyle="#6d5a55",i.fillRect(0,0,t,e);for(let n=0;n<48;n++)for(let s=0;s<7;s++)i.fillStyle=`rgba(${ue(n+s*5.3)>.5?"200,190,188":"30,26,28"},${ue(n*2.7+s)*.08})`,i.fillRect(n*t/48,s*e/7,t/48,e/7);i.strokeStyle="rgba(40,34,36,.3)",i.lineWidth=2;for(let n=0;n<48;n++)i.beginPath(),i.moveTo(n*t/48,0),i.lineTo(n*t/48,e),i.stroke()}),Ln={},g3=()=>{Object.assign(Ln,{white:W("#ffffff",{map:Le("#f3f3f1","120,120,115",70,.12)}),plainWhite:W("#f1f1ef"),whitewash:W("#f1f1ef"),green:W("#0a8162"),aqua:W("#4dbfae"),olive:W("#8d864d"),deep:W("#0a6b52"),blue:W("#426a79"),ceiling:W("#aab2b3"),slot:W("#46575a"),glass:W("#3d4d55",{roughness:.25}),wood:W("#5a4030"),bronze:W("#8a6532",{metalness:.25,roughness:.5}),dome:W("#a17f4a",{metalness:.22,roughness:.55}),iron:W("#23302c",{roughness:.6}),gold:W("#e0a32e",{metalness:.3,roughness:.32,emissive:"#6a4000",emissiveIntensity:.28}),blueRoof:W("#3f6a8c",{roughness:.6}),redRoof:W("#8e4430",{roughness:.8}),rust:W("#8a4a2c"),slab:W("#a39c8c",{map:Le("#ffffff","70,80,50",60,.12)}),tealRoof:W("#76a283"),greyRoof:W("#8d969c"),beigeRoof:W("#b59b77"),yellow:W("#d8ca80"),cream:W("#e3cda6"),brick:W("#9c6450"),panel:W("#cf9a68"),grey:W("#6d615d",{roughness:.6}),copper:W("#d08a5c",{roughness:.55}),dark:W("#241e1b"),road:W("#ffffff",{map:Le("#94877d","60,55,50",0,.04)}),earth:W("#ffffff",{map:Le("#bf8c68","115,65,40",0,.03)}),forecourt:W("#ffffff",{map:Le("#b18d7b","95,65,50",0,.045)}),sand:W("#ffffff",{map:Le("#cbb192","120,95,70",0,.03)}),lime:W("#b9c596",{map:Le("#ffffff","70,80,50",40,.14)}),concrete:W("#ffffff",{map:Le("#cfc4b2","110,100,85",30,.06)}),path:W("#b9b3a2"),leaf:W("#4c7a35"),trim:W("#e9d6b0"),hedge:W("#ffffff",{map:d3()}),court:W("#ffffff",{map:Yc("#c2b199","#ae9d86")}),pink:W("#ffffff",{map:Yc("#c8a596","#b89384")}),granite:W("#ffffff",{roughness:.45,map:p3()}),lead:W("#ffffff",{roughness:.55,map:m3()}),trunk:W("#6f5440"),earth2:W("#ffffff",{map:Le("#b08a68","95,60,40",0,.05)}),paving:W("#ffffff",{map:Le("#b7a48a","90,75,60",0,.2)}),pavers:W("#f0dfc4",{map:oe(512,512,(i,t,e)=>{i.fillStyle="#8b8073",i.fillRect(0,0,t,e);for(let n=0;n<16;n++)for(let s=-1;s<8;s++){let r=150+dt()*34;i.fillStyle=`rgb(${r+14},${r+2},${r-12})`,i.beginPath(),i.roundRect(s*64+n%2*32+2,n*32+2,60,28,5),i.fill()}},.5)}),redPavers:W("#b56a58"),ground:W("#ffffff",{map:Le("#b98a66","110,60,35",0,.02)}),leaves:W("#ffffff",{side:Se,alphaTest:.45,map:oe(256,256,(i,t,e)=>{for(let n=0;n<84;n++){let s=Math.sqrt(dt())*108,r=dt()*6.3,o=120+dt()*135;i.fillStyle=`rgb(${o},${o},${o*.9})`,i.save(),i.translate(128+Math.cos(r)*s,128+Math.sin(r)*s),i.rotate(dt()*6.3),i.beginPath(),i.moveTo(-20,0),i.quadraticCurveTo(0,-11,20,0),i.quadraticCurveTo(0,11,-20,0),i.fill(),i.restore()}})})}),Object.entries({plaster:["white","whitewash","cream","yellow","panel","trim"],paint:["green","deep","aqua","olive","blue"],stone:["brick","granite","pink","copper"],asphalt:["road"],sand:["earth","forecourt","earth2","sand"],laterite:["ground"],concrete:["court","concrete","path","slab","paving","pavers","redPavers"],roof:["blueRoof","redRoof","rust","tealRoof","beigeRoof"],metal:["iron"],wood:["wood"]}).forEach(([i,t])=>t.forEach(e=>zn(Ln[e],i)))},E=Ln,Z=(i,t,e,n=0,s=0,r=0,o=0)=>{let a=new on(t,e);return a.position.set(n,s,r),a.rotation.y=o,a.castShadow=a.receiveShadow=!0,i.add(a),a},C=(i,t,e,n,s,r,o,a,c)=>Z(i,new Wt(e,n,s),t,r,o+n/2,a,c),vi=(i,t,e,n,s,r,o=1)=>{let a=Z(i,new Ge(e,40,18,0,Math.PI*2,0,Math.PI/2),t,n,s,r);return a.scale.y=o,a},wt=(i,t,e,n)=>{let s=new _r(t,e,n.length),r=new sn;return n.forEach(([o,a,c,l=1,f=l,m=l,h=0],u)=>{r.position.set(o,a,c),r.scale.set(l,f,m),r.rotation.y=h,r.updateMatrix(),s.setMatrixAt(u,r.matrix)}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s),s},ne=(i,t,e,n,s,r,o,a=0)=>{let c=Z(i,new Qn(t,e),n,s,r,o,a);return c.castShadow=!1,c},qt=(i,t)=>new pi(i,{depth:t,bevelEnabled:!1,curveSegments:9}),ke=(i,t,e,n=1024,s=160)=>new Fe({transparent:!0,roughness:.8,side:Se,depthWrite:!1,map:oe(n,s,r=>{r.font=t,r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.fillText(i,n/2,s/2,n*.97)})}),ot=(i,t,e=0)=>[(i+.11*e-433)*.2953,(t-1.45*e-562)*.2953];function he(i,t,e){let n=new Pt,s=e[0]-t[0],r=e[1]-t[1];return n.position.set(t[0],0,t[1]),n.rotation.y=Math.atan2(-r,s),i.add(n),[n,Math.hypot(s,r)]}var fl=(i,t=bt)=>{let e=new t;return i.forEach(([n,s],r)=>r?e.lineTo(n,-s):e.moveTo(n,-s)),e.closePath(),e};function Je(i,t,e,n){let s=Z(i,new Pe(fl(e)),t,0,n,0);return s.rotation.x=-Math.PI/2,s.castShadow=!1,s}function Bn(i,t,e,n,s,r=0){let o=qt(fl(n),s),a=Z(i,o,[e,t],0,r,0);return a.rotation.x=-Math.PI/2,a}function jc(i,t,e,n,s,r){let o=(t+e)/2,a=(e-t)/2,c=s+(r-s)*.5;i.lineTo(e,n),i.lineTo(e,s),i.quadraticCurveTo(e,c-(r-s)*.06,o+a*.66,c+(r-s)*.1),i.lineTo(o,r),i.lineTo(o-a*.66,c+(r-s)*.1),i.quadraticCurveTo(t,c-(r-s)*.06,t,s),i.lineTo(t,n)}var cl=(i,t,e,n,s=0)=>{let r=new we,o=s||-.2;return r.moveTo(i-t/2,o),r.lineTo(i+t/2,o),jc(r,i-t/2,i+t/2,s+.1,e,n),r.closePath(),r};function Ys(i,t,e,n,s,r,o,a){let c=new we,l=i+(e-n)/2;c.moveTo(l,s||-.2),c.lineTo(l+(t-1)*e+n,s||-.2);for(let f=t-1;f>=0;f--)jc(c,l+f*e,l+f*e+n,r,o,a);return c.closePath(),c}function In(i,t,e,n,s,r,o,a=E.white,c=E.green){e||=-.3;let l=new bt;l.moveTo(0,e),l.lineTo(t,e),l.lineTo(t,n),l.lineTo(0,n),l.closePath(),l.holes=r;let f=qt(l,s),m=f.groups.pop();return f.addGroup(m.start,24,0),f.addGroup(m.start+24,m.count-24,1),Z(i,f,[a,c],0,0,o)}function Pn(i,t,e,n,{pitch:s=.63,depth:r=.22,x:o=0,ry:a=0,horns:c=!1,m:l=E.white}={}){let f=Math.max(1,Math.round(t/s)),m=t/f,h=new bt;h.moveTo(0,-.12),h.lineTo(t,-.12),h.lineTo(t,c?.46:0),c&&h.quadraticCurveTo(t-.1,.1,t-.35,0);for(let d=f-1;d>=0;d--){let _=m*(d+.5);c&&d===f-1||h.lineTo(_+m/2,0),h.quadraticCurveTo(_+.17,.06,_+.14,.24),h.lineTo(_+.14,.33),h.lineTo(_,.48),h.lineTo(_-.14,.33),h.lineTo(_-.14,.24),h.quadraticCurveTo(_-.17,.06,_-m/2,0)}return c&&(h.lineTo(.35,0),h.quadraticCurveTo(.1,.08,0,.46)),h.closePath(),Z(i,qt(h,r),l,o,e,n,a)}function to(i,t,e,n,s,r,o,a,c,l=E.green){let f=new bt,m=e*n,h=s+r;f.moveTo(t,s),f.lineTo(t+m,s),f.lineTo(t+m,h+o);for(let u=e;u>=0;u--){let d=t+u*n;u<e&&(f.lineTo(d+.42,h),f.quadraticCurveTo(d+.4,h+o*.75,d+.2,h+o*.8),f.lineTo(d+.17,h+o)),u>0&&(f.lineTo(d-.17,h+o),f.lineTo(d-.2,h+o*.8),f.quadraticCurveTo(d-.4,h+o*.75,d-.42,h))}f.closePath(),Z(i,qt(f,a),l,0,0,c)}function os(i,t,e,n,s,r,o){let a=[],c=[],l=Math.round((n-.3)/.17);for(let f=0;f<e;f++){for(let m=0;m<l;m++)a.push([t+f*n+.15+(n-.3)*(m+.5)/l,s+r/2,o,.03,r,.03]);c.push([t+(f+.5)*n,s+r,o,n-.2,.05,.05],[t+(f+.5)*n,s+r+.17,o,n-.2,.035,.035])}wt(i,new Wt(1,1,1),E.plainWhite,[...a,...c])}var yi=(i,t,e,n,s,r,o=E.green)=>wt(i,new Et(1,1,1,14),o,t.map(a=>[a,(e+n)/2,r,s,n-e,s])),ee=(i,t)=>Array.from({length:i},(e,n)=>t(n));function yu(i,t,e,n,{n:s,low:r,grille:o,hall:a,sign:c,open:l=0,steps:f}){let[m,h]=he(i,t,e),u=h/s,d=u*.8,_=7.2;In(m,h,2.85,_,.3,[Ys(0,s,u,d,3.25,5,5.22,5.95)],-.3),Pn(m,h,_,-.26),to(m,0,s,u,3.25,.34,.32,.36,-.31),yi(m,ee(s+1,b=>Math.min(Math.max(b*u,.1),h-.1)),3.9,5.03,.125,-.15),os(m,0,s,u,3.59,.42,-.15),C(m,E.ceiling,h,.4,3.2,h/2,2.86,-1.9),C(m,E.ceiling,h,.2,n-.7,h/2,6.35,-n/2),l&&C(m,E.ceiling,h,.3,n-3.6,h/2,3,-n/2-1.5);let g=h-l*u;C(m,E.blue,g,4,.2,g/2,3,-2.9),l&&C(m,E.blue,.2,4,n-3,g,3,-n/2-1.4);for(let b=1;b<s-l;b+=3)C(m,b%2?E.wood:E.slot,.9,b%2?2.1:.7,.06,(b+.5)*u,b%2?3.35:5.1,-2.77);let p=new we,y=.28,M=r[r.length-1];p.moveTo(r[0][0]+y,-.2),p.lineTo(M[0]+M[1]-y,-.2);for(let b=r.length-1;b>=0;b--)jc(p,r[b][0]+y,r[b][0]+r[b][1]-y,1.78,2.02,2.76);p.closePath(),In(m,h,0,2.95,.3,[p],-1.2),yi(m,r.slice(1).map(b=>b[0]),0,1.8,.15,-1.05),C(m,E.blue,h,2.95,.2,h/2,0,-4.3);for(let b=0;b<r.length;b+=2)C(m,E.slot,1.1,1.1,.06,r[b][0]+r[b][1]/2,1,-4.17);if(o){let[b,I]=r[r.length-1];wt(m,new Wt(1,1,1),E.plainWhite,[...ee(18,R=>[b+.35+R*(I-.7)/17,1.25,-1.05,.035,2.5,.035]),...ee(13,R=>[b+I/2,.1+R*.2,-1.05,I-.6,.035,.035])])}if(C(m,E.concrete,h-.3,.16,4.2,h/2,0,-2.2),r[0][0]>1){let b=r[0][0];C(m,E.blue,b+.1,2.9,.12,b/2,0,-1),C(m,E.wood,.95,2.05,.06,b*.62,0,-.92),C(m,E.glass,.7,.8,.06,b*.2,1.1,-.92)}c&&ne(m,3,.3,c,h*.79,3.05,.02);let v=new Pt;v.position.set(h,0,-n),v.rotation.y=Math.PI,m.add(v);let T=Math.round(h/3.3),S=h/T,x=l?0:Math.ceil(14/S);if(In(v,h,0,_,.3,[...l?[]:[Ys(x*S,T-x,S,S*.86,0,1.85,2.05,2.75)],...l?[Ys(.15,l,u,d,3.6,5,5.22,5.95)]:[]],-.3),l&&(os(v,.15,l,u,3.6,.5,-.15),yi(v,ee(l,b=>.15+(b+1)*u),3.6,5.03,.12,-.15)),Pn(v,h,_,-.26),_3(v,h,...f),l||(yi(v,ee(T-1-x,b=>(b+1+x)*S),0,1.9,.16,-.15),C(v,E.blue,h,2.9,.1,h/2,0,-2)),!l)for(let b=x;b<T;b++)C(v,E.wood,1.3,1.2,.08,(b+.5)*S,.95,-1.92),(b+.5)*S>l*u+.9&&C(v,E.glass,1.5,1.1,.1,(b+.5)*S,4.4,.01);a&&ne(v,7.5,.6,ke(a,'700 96px "Instrument Sans",sans-serif',"#9c7a3c"),a.length>5?h-6:h/2,3.3,.03);for(let b of[.12,h-.12])C(m,E.white,.24,_-2.9,n-.4,b,2.9,-n/2),C(m,E.white,.24,2.95,n-1.4,b,0,-n/2-.5);return{g:m,L:h,H:_}}function _3(i,t,e,n,s){let r=g=>new Mt(e+n*g[0],g[1]),o=s/2,a=[],c=10,l=n>0,f=(g,p,y,M,v,T,S)=>C(i,g,y-p,v,S,e+n*(p+y)/2,M,T),m=(g,p,y=[])=>{let M=new bt(g.map(r));M.holes=y,Z(i,qt(M,.14),E.white,0,0,p)};for(let g of[0,3.25]){m([[-.4,1.5],[1.8,1.5],[5.5,0],[7.6,0],[7.6,1.4],[5.5,1.4],[1.8,2.85],[-.4,2.85]].map(([p,y])=>[p,y+g]),s-.14);for(let p=0;p<c;p++){let y=3.7/c,M=1.65/c;a.push([e+n*(5.5-(p+.5)*y),g+p*M+.2,(o+s)/2-.07,y,M,o-.14],[e+n*(1.8+(p+.5)*y),g+1.65+p*M,o/2,y,M+.12,o])}Z(i,qt(new bt([[1.8,1.5],[5.5,0],[5.5,.14],[1.8,1.64]].map(([p,y])=>r([p,y+g]))),o-.14),E.white,0,0,o),f(E.white,-.4,1.8,g+1.5,.15,o,s)}wt(i,new Wt(1,1,1),E.concrete,a),f(E.white,5.5,7.6,3.2,.15,o,s),f(E.white,7.46,7.6,3.2,1.35,o,s);let h=g=>{let p=new we;return p.absarc(e+n*3.3,g,.5,0,Math.PI*2,!0),p},u=new we([[.05,1.8],[1.45,1.8],[1.45,4.6],[.05,4.6]].map(r));if(m([[-.4,0],[5.4,0],[5.4,2.55],[5.5,2.95],[5.8,3.25],[5.5,3.3],[5.5,7.6],[2.95,7.6],[2.6,7.7],[2.35,7.9],[2.2,8.15],[1.5,7.95],[1.5,4.75],[-.4,4.75]],o,[h(3.35),h(6.4),u]),l)for(let g of[3.35,6.4])Z(i,new Ze(.5,.035,6,36),E.aqua,e+n*3.3,g,o+.14).castShadow=!1;f(E.white,-.4,1.7,7.5,.16,o,s+.1),f(E.white,1.7,5.5,7.4,.12,o/2,o),f(E.wood,5.6,6.8,5,.72,.03,.06),f(E.white,5.5,14,6.95,.12,.1,.2);let[d,_]=l?[8.2,18]:[9.6,6];wt(i,new Wt(1,1,1),E.slot,ee(_*2,g=>[e+n*(d+g%_*.34),6.42-Math.floor(g/_)*.28,.02,.24,.2,.05])),l?f(E.aqua,6.2,7.1,0,2,.03,.05):f(E.plainWhite,10.4,12.1,0,2.6,.02,.05)}var eo=(i,t,e,n,s,r,o)=>{let a=new Pt;for(let c of[-1,1]){let l=C(a,t,e,.08,n/2+.1,0,0,c*n/4);l.rotation.x=c*.09}a.position.set(s,r,o),i.add(a)};function x3(i){let[t,e]=he(i,ot(655,531.7,7.4),ot(626,666.7,7.4)),n=7.8,s=10,r=10.4,o=(e-r-.3)/s,a=7.9;In(t,e,2.52,a,.3,[Ys(r,s,o,o*.9,3,4.65,4.85,5.85)],-.3),Pn(t,e,a,-.26,{horns:!0}),to(t,r,s,o,3,.22,.2,.36,-.31),os(t,r,s,o,3.22,.55,-.15),yi(t,ee(s+1,l=>r+l*o),3.3,4.7,.13,-.15),C(t,E.blue,e-r,4,.2,(e+r)/2,2.8,-2.6),C(t,E.ceiling,e-r,.2,2.6,(e+r)/2,6.6,-1.5),C(t,E.ceiling,e,.4,4,e/2,2.54,-2);for(let l of[2.4,4.4,6.6,8.6])C(t,E.glass,.95,1.1,.1,l,4,0);for(let l=0;l<s;l++)C(t,l%2?E.wood:E.glass,.95,l%2?2.1:1.1,.06,r+(l+.5)*o,l%2?2.95:3.8,-2.47);In(t,e,0,2.6,.3,[cl(e*.6,5.4,2.1,2.45)],-1.6),C(t,E.slot,5.4,2.5,.1,e*.6,0,-4);for(let l=0;l<13;l++){let f=1.6+l*3.15;Math.abs(f-e*.6)>3.6&&C(t,l%3===1?E.wood:E.glass,l%3===1?.95:1.25,l%3===1?2.05:1.1,.08,f,l%3===1?0:1,-1.29)}yi(t,ee(12,l=>.15+l*(e-.3)/11),0,2.56,.07,-.14,E.deep),C(t,E.white,e,a,.3,e/2,0,-n+.15),Pn(t,e,a,-n+.05),C(t,E.white,.3,a,n-1.6,.15,0,-n/2-.8),C(t,E.white,.3,a-2.5,1.7,.15,2.5,-.9),Pn(t,n-.4,a,0,{x:.04,ry:Math.PI/2}).position.z=-.1;let c=new Pt;c.position.set(e,0,0),c.rotation.y=Math.PI/2,t.add(c),In(c,n,2.52,a,.3,[Ys(.35,1,3.3,2.9,3,4.75,4.95,5.85)],-.3),Pn(c,n,a,-.26),to(c,.35,1,3.3,3,.22,.2,.36,-.31),os(c,.35,1,3.3,3.22,.55,-.15),C(c,E.white,n-1.6,2.6,.3,n/2+.8,0,-.35),C(c,E.wood,.9,2.05,.06,3.2,0,-.18);for(let l of[2.1,4.5])C(c,E.glass,.8,1.1,.06,l,1,-.18);eo(t,E.redRoof,e-.6,n-.8,e/2,7.45,-n/2)}function y3(i,t){let[e,n]=he(i,ot(609,776,8.4),ot(617,815,8.4)),s=9.5,r=8.34,o=n/2,a=()=>[cl(o-.08,3.8,2.38,3.62),cl(o-4.18,1.65,2.12,2.93),cl(o+4.06,1.76,2.12,2.93),Ys(o-4.62,4,2.31,2.02,4.74,6.56,6.95,7.52)],c=(M,v,T)=>{let S=new we,x=v/2;return S.moveTo(M-x,-.2),S.lineTo(M+x,-.2),S.lineTo(M+x,T-x),S.absarc(M,T-x,x,0,Math.PI,!1),S.closePath(),S},l=(M,v)=>{let T=new Pt;return T.position.set(v?n:0,0,M),T.rotation.y=v,e.add(T),In(T,n,0,r,.36,v?[c(o+.08,3.7,3.7),c(o+4.18,1.6,2.95),c(o-4.06,1.7,2.95),a()[3]]:a(),-.36),Pn(T,n,r,-.24,{horns:!0}),to(T,o-4.62,4,2.31,4.74,.42,.3,.42,-.37),os(T,o-4.62,4,2.31,5.16,.42,-.18),yi(T,[o-2.31,o,o+2.31],5.46,6.6,.14,-.18),T},f=l(0,0);l(-s,Math.PI);let m=zn(new Fe({roughness:.95,map:oe(512,512,(M,v,T)=>{M.fillStyle="#9ccacc",M.fillRect(0,0,v,T);for(let S=0;S<520;S++){let x=ue(S)*v,b=ue(S+.3)*T,I=10+ue(S+.6)*34,R=5+ue(S+.9)*12;M.fillStyle=["rgba(176,212,212,.45)","rgba(70,118,126,.26)"][S%2],M.beginPath(),M.ellipse(x,b,I,R,ue(S+.5)-.5,0,7),M.fill(),M.strokeStyle="rgba(48,86,94,.34)",M.lineWidth=1.6,M.beginPath(),M.ellipse(x,b+2,I,R,ue(S+.5)-.5,.3,2.6),M.stroke()}},.33)}),"plaster");for(let M of[.15,n-.15])C(e,E.white,.3,r,s-.7,M,0,-s/2),Pn(e,s-.3,r,-.15,{x:M<1?.02:n-.24,ry:Math.PI/2});C(e,W("#8fb4b6"),n-.6,.5,s-.7,o,4.1,-s/2),C(e,E.slab,n-.5,.25,s-.5,o,7.95,-s/2),C(e,E.ceiling,n-.6,.1,s-.7,o,7.84,-s/2);for(let[M,v]of[[.3,o-5.02],[o-3.33,o-2],[o+1.84,o+3.16],[o+4.96,n-.3]])C(e,m,v-M,4.1,s-.72,(M+v)/2,0,-s/2);for(let M of[-3.6,-5,-6.4,-7.8])C(e,E.plainWhite,n-.6,.18,.2,o,3.93,M);for(let M of[-3.2,-6.4])yi(e,[o-2.31,o,o+2.31],4.6,7.9,.16,M);C(e,E.blue,.1,3.3,s-.8,.36,4.6,-s/2),C(e,E.wood,.06,2.1,.9,.44,4.6,-3);for(let[M,v,T,S]of[[o-.08,3.84,1.45,2],[o-4.18,1.69,.68,1.9],[o+4.06,1.8,.72,1.9]]){let x=new bt;x.moveTo(M-v/2,0),x.lineTo(M+v/2,0),x.lineTo(M+v/2,4.1),x.lineTo(M-v/2,4.1),x.closePath();let b=new we;b.moveTo(M-T,0),b.lineTo(M+T,0),b.lineTo(M+T,S),b.absellipse(M,S,T,T*1.12,0,Math.PI,!1),b.closePath(),x.holes=[b],Z(e,qt(x,.25),[m,E.green],0,0,-2.6);for(let I of[-1,1])C(e,W("#7a6850"),Math.min(v/2-T,.5),.26,.27,M+I*(T+Math.min(v/2-T,.5)/2+.03),S-.13,-2.47);for(let I of[-1,1])v3(e,M+I*(T-.03),-2.62,T*.98,S+T*.7,I)}ne(f,8.46,3,t("gate.webp"),o-.08,3.27,.035),C(f,E.slot,.28,.34,.14,o-.1,4.68,.1),C(f,W("#ffffff",{map:oe(512,150,(M,v,T)=>{let S=M.createLinearGradient(0,0,0,T);S.addColorStop(0,"#a3968a"),S.addColorStop(.6,"#b0a7a0"),S.addColorStop(1,"#c3cbd8"),M.fillStyle=S,M.fillRect(0,0,v,T),M.font='800 104px "Instrument Sans",sans-serif',M.textAlign="center",M.textBaseline="middle";let x=M.createLinearGradient(0,30,0,120);x.addColorStop(0,"rgba(226,220,212,.35)"),x.addColorStop(1,"#eceae8"),M.fillStyle=x,M.fillText("SHEHU GATE",v/2,T/2+8,v*.92)},1)}),.78,.23,.02,o+2.36,1.77,.045);let h=new Pt;h.position.set(o+.08,0,-1.67-2.46),e.add(h);let u=4.92,d=11.22;C(h,E.white,u-.04,d-8,u-.04,0,8,0),C(h,E.slab,u-.5,.1,u-.5,0,d-.06,0);let _=ke("ILORIN",'700 120px "Instrument Serif","Times New Roman",serif',"#7b5a30",512,128),g=t("medal.webp");for(let M=0;M<4;M++){let v=new Pt;v.rotation.y=-M*Math.PI/2,h.add(v);let T=new bt;T.moveTo(-u/2,-.1),T.lineTo(u/2,-.1),T.lineTo(u/2,.66),T.quadraticCurveTo(u/2-.12,.34,u/2-.55,.3),T.lineTo(-u/2+.55,.3),T.quadraticCurveTo(-u/2+.12,.34,-u/2,.66),T.closePath(),Z(v,qt(T,.2),E.white,0,d,u/2-.2);for(let x of[-2.15,-1.72,-1.27,1.27,1.72,2.15])C(v,E.slot,.13,2.25,.06,x,8.25,u/2-.02);C(v,E.bronze,2.66,.05,.08,0,10.5,u/2),C(v,E.plainWhite,2.3,2.2,.04,0,8.3,u/2-.01),ne(v,2,.5,_,0,10.98,u/2+.03);let S=Z(v,new Et(.82,.82,.12,48),E.bronze,0,9.58,u/2+.05);S.rotation.x=Math.PI/2,ne(v,1.62,1.62,g,0,9.58,u/2+.12)}vi(h,E.dome,1.91,0,d,0,1.08),Z(h,new Et(.03,.04,3.4,8),E.plainWhite,-.12,d+1.93,u/2-.35).rotation.z=.07;let p=Z(h,new Qn(.82,.5,12,1),new Fe({side:Se,roughness:.9,map:oe(96,48,M=>{M.fillStyle="#0b7d4b",M.fillRect(0,0,96,48),M.fillStyle="#fff",M.fillRect(32,0,32,48)})}),-.66,d+3.25,u/2-.35),y=p.geometry.attributes.position;for(let M=0;M<y.count;M++){let v=y.getX(M)-.41;y.setZ(M,Math.sin(v*6)*.07),y.setY(M,y.getY(M)+v*.5)}p.geometry.computeVertexNormals(),C(e,W("#7d8a3c"),2,.03,3,1.5,8.2,-5.5)}function v3(i,t,e,n,s,r){let o=new Pt,a=(h,u,d,_,g=.022)=>{let p=Math.hypot(d-h,_-u),y=Z(o,new Et(g,g,p,6),E.iron,(h+d)/2,(u+_)/2,0);y.rotation.z=Math.atan2(h-d,_-u)},c=(h,u,d,_=1)=>{let g=ee(16,p=>{let y=p/15*Math.PI*2.6,M=d*(1-p/19);return new Y(h+_*Math.cos(y)*M,u+Math.sin(y)*M,0)});Z(o,new Fs(new Un(g),22,.016,5),E.iron)},l=s-.15;a(0,0,0,l,.035),a(n,0,n,l*.72,.035),a(0,.06,n,.06),a(0,.72,n,.72),a(0,l*.8,n,l*.62),a(0,l*.88,n,l*.7);let f=Math.max(3,Math.round(n/.2));for(let h=1;h<f;h++){let u=h*n/f,d=l*(.62-.1*Math.sin(h/f*Math.PI));a(u,.72,u,d,.014),Z(o,new pn(.03,.14,6),E.iron,u,d+.06,0)}let m=Math.max(2,Math.round(n/.34));for(let h=0;h<m;h++){let u=(h+.5)*n/m;c(u,.54,n/m*.4,h%2?1:-1),c(u,.24,n/m*.4,h%2?-1:1)}c(n*.3,l*.94,n*.17),c(n*.62,l*.83,n*.15,-1),o.position.set(t,.03,e),o.rotation.y=r<0?Math.PI/2-.16:Math.PI/2+.16,i.add(o)}function M3(i){let t=W("#ffffff",{map:oe(512,512,(v,T,S)=>{v.fillStyle="#286a5a",v.fillRect(0,0,T,S);for(let x=0;x<9e3;x++){let b=dt()*T,I=dt()*S,R=1.5+dt()*3,A=1.5+dt()*3;v.fillStyle="rgba(0,30,24,.2)",v.fillRect(b+.5,I+1.5,R,A),v.fillStyle="rgba(120,205,180,.12)",v.fillRect(b,I,R,A)}for(let x=0;x<12;x++){v.fillStyle=`rgba(${dt()>.6?"170,100,75":"190,205,195"},.3)`;let b=dt()*T,I=dt()*S;for(let R=0;R<12;R++)v.fillRect(b+dt()*34,I+dt()*16,2+dt()*8,1+dt()*5)}},.5)}),[e,n]=ot(574.6,780.4),s=new Pt;s.position.set(e-.84,0,n-.17),s.scale.set(1.22,1,1.22),i.add(s);let r=(v,T,S,x)=>{let b=new bt,I=v.map(P=>P[0]),R=v.map(P=>P[1]).reverse();[...I,...R].forEach(([P,L],w)=>w?b.lineTo(P,-L):b.moveTo(P,-L)),b.closePath();let A=Z(s,qt(b,T),S,0,x,0);A.rotation.x=-Math.PI/2},o=new Un([[582.9,774.8],[579.7,771.4],[576.1,770.5],[573,772.3],[569,776.7],[567.1,781],[567,785],[568.4,788],[573.2,789.2],[579.5,789.9],[581.5,785.9],[581.7,780]].map(v=>{let[T,S]=ot(...v);return new Y(T-e,0,S-n)}),!1,"centripetal").getSpacedPoints(110),a=v=>o.map((T,S)=>{let x=o[Math.max(S-1,0)],b=o[Math.min(S+1,o.length-1)],I=Math.hypot(b.x-x.x,b.z-x.z);return[[T.x,T.z],[T.x+(b.z-x.z)/I*v,T.z-(b.x-x.x)/I*v]]});r(a(.24),1.22,t,0);let c=W("#6b9385");r(a(.27),.03,c,1.22);let l=new Un([[583.6,773],[592,770.8],[600,769],[610,766.5]].map(v=>{let[T,S]=ot(...v);return new Y(T,0,S)})).getSpacedPoints(24),f=(v,T)=>{let S=[],x=[],b=[],I=T[0].length,R=0;T.forEach((P,L)=>{L&&(R+=Math.hypot(P[0][0]-T[L-1][0][0],P[0][2]-T[L-1][0][2])),P.forEach(w=>{S.push(...w),x.push(R/4,w[1]/4)})});for(let P=1;P<T.length;P++)for(let L=1;L<I;L++){let w=(P-1)*I+L-1,D=w+1,B=w+I,N=B+1;b.push(w,D,B,D,N,B)}let A=new be;A.setAttribute("position",new Qt(S,3)),A.setAttribute("uv",new Qt(x,2)),A.setIndex(b),A.computeVertexNormals(),v.side=Se,Z(i,A,v)},m=l.map((v,T)=>{let S=l[Math.max(T-1,0)],x=l[Math.min(T+1,l.length-1)],b=Math.hypot(x.x-S.x,x.z-S.z)||1;return{x:v.x,z:v.z,u:(x.z-S.z)/b,v:-(x.x-S.x)/b,low:ii(v.x,v.z)-.2,top:1.22+T/(l.length-1)*(Qc-.1)}});for(let v of[-.12,.12])f(t,m.map(T=>[[T.x+T.u*v,T.low,T.z+T.v*v],[T.x+T.u*v,T.top,T.z+T.v*v]]));f(c,m.map(v=>[[v.x-v.u*.14,v.top,v.z-v.v*.14],[v.x-v.u*.14,v.top+.05,v.z-v.v*.14],[v.x+v.u*.14,v.top+.05,v.z+v.v*.14],[v.x+v.u*.14,v.top,v.z+v.v*.14]])),f(t,[m[0],m[0]].map((v,T)=>[[v.x+v.u*(T?.12:-.12),v.low,v.z+v.v*(T?.12:-.12)],[v.x+v.u*(T?.12:-.12),v.top,v.z+v.v*(T?.12:-.12)]])),Bn(s,E.concrete,E.concrete,a(.12).map(v=>v[1]),.3);let h=W("#e4e1d6"),u=W("#22705f"),d=W("#33302b"),_=v=>v.flatMap((T,S)=>{let x=v[S+1],b=I=>[T[0]+(x[0]-T[0])*I,T[1]+(x[1]-T[1])*I];return x?[T,b(.06),b(.94)]:[T]}),g=(v,T,S)=>Z(v,new Ki(_(S).map(x=>new Mt(...x)),18),T,0,0,0),p=(v,T,S,x,b)=>{for(let I of[-1,1]){let R=Z(v,new Et(b*.8,b,x,10),h,0,T+x/2-.03,I*S);R.rotation.x=I*.07,Z(v,new Ge(b*.8,10,8),h,0,T+x-.03,I*(S+x*.035))}},y=(v,T,S=.05)=>[[v-.012,T],[v+.008,T+.008],[v+.008,T+S-.008],[v-.012,T+S]];[[.75,1.15,.05,v=>{g(v,u,[[.07,0],[.066,.26],...ee(12,T=>[[.058,.27+T*.045],[.07,.292+T*.045]]).flat(),[.055,.83],[0,.86]])}],[.35,.4,.06,v=>{g(v,h,[[.065,0],[.066,.22]]),g(v,u,[[.066,.22],[.08,.24],[.078,.44],[.066,.46]]),g(v,h,[[.066,.46],...y(.076,.47,.06),...y(.076,.56,.04),...y(.078,.64),[.062,.7],[.062,.8],[0,.8]]),p(v,.8,.032,.11,.032);for(let T=0;T<6;T++)Z(v,new Wt(.012,.012,.11),E.deep,.078,.265+T*.03,0).rotation.x=.6;for(let T of[.34,.6])Z(v,new Ge(.016,8,6),d,.075,T,0);for(let T of[.05,.11,.17])Z(v,new Wt(.01,.012,.07),d,.064,T,0).rotation.x=.5}],[-.05,-.4,0,v=>{g(v,h,[[.07,0],[.066,.27]]),g(v,u,[[.066,.27],[.082,.28],[.082,.31],[.074,.33],[.074,.47]]),g(v,h,[[.074,.47],...y(.088,.475,.06),[.08,.545],...y(.088,.555,.04),[.082,.62],[.088,.8],[0,.8]]);for(let T of[-1,1])Z(v,new Wt(.02,.12,.028),d,T*.067,.395,0);p(v,.8,.055,.13,.03)}],[-.5,-1.05,-.04,v=>{g(v,h,[[.075,0],[.07,.13]]),g(v,u,[[.07,.13],[.092,.15],[.084,.2],[.094,.23],[.085,.27],[.094,.31],[.088,.36]]),g(v,h,[[.088,.36],...y(.1,.365,.05),[.076,.44],[.082,.54],...y(.1,.555),...y(.1,.625),[.08,.7],[.092,.76],[0,.77]]),p(v,.77,.066,.17,.03),Z(v,new Et(.03,.03,.01,10),d,0,.772,0)}]].forEach(([v,T,S,x],b)=>{let I=new Pt;I.position.set(v,.3,T),I.rotation.x=S,I.scale.set(.82,1,.82),s.add(I),x(I),b&&Z(s,new Et(.13,.17,.02,11),h,v,.305,T)})}function rl(i,t,e){let s="#6f675c",r="#98907f",o="#e9e6da";return new Fe({roughness:.9,map:oe(Math.round(t*90),Math.round(e*90),a=>{a.scale(90,90),a.fillStyle="#d8ca80",a.fillRect(0,0,t,e),a.lineJoin="round";let c=(p,y)=>{a.strokeStyle=p,a.lineWidth=y,a.stroke()},l=(p,y,M,v=.2)=>{a.beginPath();for(let T=0;T<4;T++){let S=T*Math.PI/2-Math.PI/2,x=S+Math.PI/4;a.lineTo(p+Math.cos(S)*M,y+Math.sin(S)*M*1.2),a.quadraticCurveTo(p+Math.cos(x)*M*v,y+Math.sin(x)*M*v,p+Math.cos(S+Math.PI/2)*M,y+Math.sin(S+Math.PI/2)*M*1.2)}a.closePath()},f=(p,y,M)=>{l(p,y,M*1.12),a.fillStyle=s,a.fill(),c("#fff",.03);for(let v of[-1,1]){a.save(),a.translate(p,y),a.rotate(v*.78);for(let[T,S,x]of[[.27,s,0],[.22,o,1],[.17,r,1],[.1,s,1],[.05,o,1]])a.beginPath(),a.roundRect(-M*T,-M*1.22+(.27-T)*M,M*T*2,M*2.44-(.27-T)*2*M,M*T),a.fillStyle=S,a.fill();a.restore()}a.save(),a.translate(p,y),a.rotate(.78),a.strokeStyle=o,a.lineWidth=M*.035;for(let v=-2;v<=2;v++)a.beginPath(),a.moveTo(v*M*.1,-M*.26),a.lineTo(v*M*.1,M*.26),a.stroke(),a.beginPath(),a.moveTo(-M*.26,v*M*.1),a.lineTo(M*.26,v*M*.1),a.stroke();a.restore()},m=(p,y,M)=>{l(p,y,M*.5,.25),a.fillStyle=o,a.fill(),c(s,M*.13),l(p,y,M*.2),a.fillStyle=s,a.fill(),a.beginPath(),a.moveTo(p,y-M*.6),a.lineTo(p,y-M),a.moveTo(p,y+M*.6),a.lineTo(p,y+M*1.05),c(s,M*.09)},h=(p,y,M,v)=>{for(let[T,S]of[[.5,s],[.4,o],[.34,r],[.26,o]])a.beginPath(),a.moveTo(p-v*T,M),a.lineTo(p-v*T,y+v*.4),a.quadraticCurveTo(p-v*T,y+v*(.5-T),p,y+v*(.5-T)-(T>.45?v*.22:0)),a.quadraticCurveTo(p+v*T,y+v*(.5-T),p+v*T,y+v*.4),a.lineTo(p+v*T,M),a.closePath(),a.fillStyle=S,a.fill();for(let T=y+v;T<M-v*.2;T+=v*.62)a.beginPath(),a.moveTo(p,T-v*.3),a.lineTo(p+v*.17,T),a.lineTo(p,T+v*.3),a.lineTo(p-v*.17,T),a.closePath(),c(s,v*.06)},u=(p,y,M,v)=>{for(let T=0;T<v;T++){let S=y+T*M*1.12;for(let x of[-1,1]){a.save(),a.translate(p,S),a.rotate(x*Math.PI/4);for(let[b,I]of[[.27,s],[.22,o],[.18,r],[.12,s],[.07,o]])a.beginPath(),a.roundRect(-M*b,-M*.72+(.27-b)*M,M*2*b,M*1.44-(.27-b)*2*M,M*b),a.fillStyle=I,a.fill();a.restore()}}a.beginPath(),a.moveTo(p,y-M*.62),a.lineTo(p,y-M*.85),a.moveTo(p,y+(v-1)*M*1.12+M*.6),a.lineTo(p,y+(v-1)*M*1.12+M*.9),c(s,.06)},d=(p,y,M,v)=>{a.save(),a.translate(p,y),a.scale(M,v);for(let[T,S]of[[1,s],[.8,r]]){a.beginPath();for(let x=0;x<4;x++){let b=x*Math.PI/2;a.lineTo(Math.cos(b)*T,Math.sin(b)*T),a.quadraticCurveTo(Math.cos(b+Math.PI/4)*.3*T,Math.sin(b+Math.PI/4)*.3*T,Math.cos(b+Math.PI/2)*T,Math.sin(b+Math.PI/2)*T)}a.closePath(),a.fillStyle=S,a.fill()}a.fillStyle=o;for(let[T,S]of[[0,0],[0,.3],[0,-.3],[.26,0],[-.26,0],[.13,.15],[-.13,.15],[.13,-.15],[-.13,-.15]])a.beginPath(),a.moveTo(T,S-.11),a.lineTo(T+.08,S),a.lineTo(T,S+.11),a.lineTo(T-.08,S),a.closePath(),a.fill();a.restore()},_=(p,y,M)=>{a.beginPath(),a.moveTo(p,y),a.lineTo(p+.13,y+.46),a.lineTo(p+.03,y+.43),a.lineTo(p+.03,y+.6),a.lineTo(p-.03,y+.6),a.lineTo(p-.03,y+.43),a.lineTo(p-.13,y+.46),a.closePath(),a.fillStyle=s,a.fill(),a.beginPath(),a.moveTo(p,y+.6),a.lineTo(p,M),c(s,.045);for(let v of[.48,.97])a.beginPath(),a.ellipse(p,y+(M-y)*v,.05,.075,0,0,7),a.fillStyle=o,a.fill(),c(s,.02)},g=(p,y,M)=>u(p,y,M,1);if(i==="stars"){let p=y=>t-y;for(let y of[5.7,7.3,8.9])d(p(y),1.24,.87,.75),d(p(y),2.57,.3,.52);h(p(4.46),.72,e,.72),h(p(2),.72,e,.72),f(p(3.05),1.25,.62);{let y=p(3.05);a.beginPath(),a.moveTo(y,2.02),a.lineTo(y,2.35),c(s,.07),l(y,2.75,.24,.3),a.fillStyle=o,a.fill(),c(s,.07);for(let M of[-1,1])a.beginPath(),a.arc(y+M*.27,2.84,.07,0,7),c(s,.05);a.beginPath(),a.moveTo(y,3),a.lineTo(y,3.35),c(s,.06)}u(p(.9),.93,.62,3),_(p(.22),.4,2.85)}else if(i==="side"){_(.2,.4,2.85);for(let p of[.85,1.85,3.3,4.2]){for(let[y,M]of[[.4,s],[.33,o],[.27,s]])a.beginPath(),a.moveTo(p-y,e),a.lineTo(p-y,1.75-y*.2),a.lineTo(p,1.85-y),a.lineTo(p+y,1.75-y*.2),a.lineTo(p+y,e),a.closePath(),a.fillStyle=M,a.fill();for(let[y,M]of[[.21,o],[.17,s],[.14,o]])a.beginPath(),a.moveTo(p-y,e),a.lineTo(p-y,1.95),a.arc(p,1.95,y,Math.PI,0),a.lineTo(p+y,e),a.closePath(),a.fillStyle=M,a.fill();for(let y of[2.06,2.34,2.62])l(p,y,.1,.4),a.fillStyle="#fff",a.fill(),c(s,.035);a.beginPath(),a.moveTo(p,.5),a.lineTo(p,1.48),c(s,.035),d(p,.88,.2,.24),d(p,.52,.08,.14)}for(let p of[1.12,2.2])g(2.58,p,.42)}else if(i==="crosses"){for(let p of[9.4,7.45,5.6])f(t-p,1.5,.66);for(let[p,y,M]of[[t-4.22,t-2.28,t-.56]])h(p,1.05,e,.7),f(y,1.92,1.12),m(y,3.4,.42),h(M,1.05,e,.66)}else{h(.74,1,e,.66),f(2.45,1.92,1.12),m(2.45,3.4,.42),h(4.2,1,e,.7);for(let p=7;p<t-1;p+=1.7)l(p,1.5,.55,.45),a.fillStyle=r,a.fill(),c(s,.06)}})})}function Cu(i,t,e,n,s,r,o=.2,a=0){let c=Math.round(t/s),l=t/c,f=new bt;f.moveTo(0,-.1),f.lineTo(t,-.1),f.lineTo(t,0);for(let m=c-1;m>=0;m--){let h=(m+.5)*l;f.quadraticCurveTo(h+l*.42,l*.45,h+l*.08,l*.5),a&&f.lineTo(h,l*.5+a),f.lineTo(h-l*.08,l*.5),f.quadraticCurveTo(h-l*.42,l*.45,m*l,0)}f.closePath(),Z(i,qt(f,o),r,0,e,n)}function Vc(i,t,e,n,s,r,o=.2){let a=Math.round(t/s),c=t/a,l=c/2,f=[],m=new bt;m.moveTo(0,-.12),m.lineTo(t,-.12),m.lineTo(t,.1);for(let h=a-1;h>=0;h--){let u=(h+.5)*c,d=new we;m.absellipse(u,.1,l,l*.95,0,Math.PI,!1),d.moveTo(u-l*.7,.04),d.lineTo(u+l*.7,.04),d.lineTo(u+l*.7,.1),d.absellipse(u,.1,l*.7,l*.66,0,Math.PI,!1),d.closePath(),f.push(d)}m.closePath(),m.holes=f,Z(i,qt(m,o),r,0,e,n)}var ss=(i,t,e,n,s,r)=>{C(i,E.plainWhite,s+.2,r+.2,.1,t,e-.1,n),C(i,E.glass,s,r,.06,t,e,n+.05),C(i,E.plainWhite,.07,r,.05,t,e,n+.09),C(i,E.plainWhite,s,.07,.05,t,e+r*.62,n+.09)};function S3(i,t,e,n=0){let r=Math.round(t/1.05),o=t/r,a=new bt;a.moveTo(0,2.7),a.lineTo(t,2.7),a.lineTo(t,2.7-.62);for(let c=r-1;c>=0;c--){let l=(c+.5)*o,f=o/2-.11;a.lineTo(l+f,2.7-.62),a.absarc(l,2.7-.62+.02,f,0,Math.PI,!1),a.lineTo(c*o,2.7-.62)}a.closePath(),Z(i,qt(a,.22),e,0,0,.5),C(i,e,t+n,.14,.86,t/2,2.7,.4);for(let c=0;c<=r;c++)C(i,e,.2,2.7-.5,.6,Math.min(Math.max(c*o,.1),t-.1),0,.4)}function b3(i,t){let e=W("#ffffff",{map:oe(1024,1024,(m,h,u)=>{m.fillStyle="#d3c3a4",m.fillRect(0,0,h,u);for(let p=0;p<2600;p++)m.fillStyle=`rgba(${["150,105,70","235,222,195","120,100,75","205,170,125"][p%4]},.07)`,m.beginPath(),m.ellipse(dt()*h,dt()*u,6+dt()*60,3+dt()*16,dt()*.6-.3,0,7),m.fill();let d=5,_=ee(d+1,p=>ee(d+1,y=>[(y+(y%d?(dt()-.5)*.35:0))*h/d,(p+(p%d?(dt()-.5)*.35:0))*u/d]));for(let p=0;p<=d;p++)_[d][p][0]=_[0][p][0],_[p][d][1]=_[p][0][1];let g=(p,y,M)=>{m.beginPath(),m.moveTo(...p);for(let v=1;v<9;v++)m.lineTo(p[0]+(y[0]-p[0])*v/9+(dt()-.5)*7,p[1]+(y[1]-p[1])*v/9+(dt()-.5)*7);m.lineTo(...y),m.strokeStyle="rgba(150,112,78,.35)",m.lineWidth=M*2.6,m.stroke(),m.strokeStyle="rgba(88,66,48,.85)",m.lineWidth=M,m.stroke()};for(let p=0;p<=d;p++)for(let y=0;y<=d;y++)y<d&&g(_[p][y],_[p][y+1],2.4),p<d&&g(_[p][y],_[p+1][y],2.4),y<d&&p<d&&dt()>.72&&g(_[p][y],_[p+1][y+1],1.3)},.06666666666666667)});Je(i,zn(e,"concrete"),[[638,773],[643,738],[700,736],[722,775],[726,830],[712,838],[655,845],[645,812]].map(m=>ot(...m)),.05);{let[m]=he(i,ot(645,776),ot(654,824)),h=new bt([[0,0],[1.9,.2],[1.6,1.5],[.2,1.75]].map(_=>new Mt(..._)));h.holes=[new we([[.2,.2],[1.65,.38],[1.42,1.32],[.36,1.52]].map(_=>new Mt(..._)))];let u=Z(m,qt(h,.3),E.aqua,.9,0,-.6);u.rotation.x=-Math.PI/2;let d=C(m,E.earth,1.35,.16,1.25,1.85,0,-1.45);d.castShadow=!1}{let[m,h]=he(i,ot(647,781),ot(645.5,746)),u=[];C(m,E.dark,h,.02,.62,h/2,.045,0).castShadow=!1;for(let d=.3;d<h;d+=.62){let _=Math.round(d*10),g=d>h*.62&&d<h*.8;g&&ue(_)>.45||u.push([d,g?.16:.07,(ue(_+.3)-.5)*(g?.5:.06),.56,.09,.8,(ue(_+.6)-.5)*(g?1.2:.06)])}wt(m,new Wt(1,1,1),E.concrete,u)}let[n,,s,r,o]=(()=>{let m=ot(719,785,5),h=ot(726,836,5),[u,d]=he(i,m,h),_=[(h[0]-m[0])/d,(h[1]-m[1])/d];return[u,d,m,_,[-_[1],_[0]]]})(),a=(m,h)=>[s[0]+r[0]*m+o[0]*h,s[1]+r[1]*m+o[1]*h];{let[d,_]=he(i,a(-12.2,4.7),a(-2.7,4.7)),g;C(d,E.yellow,_-.04,5.96,11.5,_/2,0,-11.5/2-.02),ne(d,_,5.96,rl("stars",_,5.96),_/2,5.96/2,.01),Vc(d,_,5.96,-.2,.9,E.yellow),C(d,E.rust,_-.4,.12,11.5-.4,_/2,5.96,-11.5/2-.1);for(let[A,P]of[[4.95,5.72],[5.98,6.93],[7.17,7.78],[8,9.3]]){let L=new bt;g=_-(A+P)/2;let w=(P-A)/2,D=w-.21;L.moveTo(g-w,.06),L.lineTo(g+w,.06),L.lineTo(g+w,2.62),L.quadraticCurveTo(g+(w-.04),2.8,g+D,2.8),L.lineTo(g-D,2.8),L.quadraticCurveTo(g-(w-.04),2.8,g-w,2.62),L.closePath(),Z(d,new Pe(L),E.dark,0,0,.02).castShadow=!1,C(d,E.beigeRoof,.9,.34,.04,g,.06,.02)}g=_-3.05,ss(d,g,1,.03,.95,1.3),C(d,E.yellow,1.5,.08,.3,g,2.44,.14),g=_-.9;let p=(A,P,L,w,D=0)=>{let B=new bt;B.moveTo(g-A,D),B.lineTo(g+A,D),B.lineTo(g+A,P-A),B.absarc(g,P-A,A,0,Math.PI,!1),B.closePath(),Z(d,new Pe(B),L,0,0,w).castShadow=!1},y=W("#a5c83a");p(.62,2.82,E.deep,.02),p(.57,2.77,y,.03),C(d,E.slot,1.1,2.18,.03,g,.02,.03),p(.37,1.88,y,.07,.22),p(.25,1.72,E.slot,.08,.35);for(let A=0;A<4;A++){let P=Z(d,new Et(.1,.1,.03,12),E.slot,g,2.46,.05);P.scale.set(.45,1,2.1),P.rotation.set(Math.PI/2,A*Math.PI/4,0)}let[M,v]=he(i,a(-2.7,4.7),a(-2.7,0)),T=5.96;ne(M,v,T,rl("side",v,T),v/2,T/2,.01),Vc(M,v,5.96,-.2,.9,E.yellow);let S=6,x=v/S,b=3.06,I=new bt;I.moveTo(0,b),I.lineTo(v,b),I.lineTo(v,2.5);for(let A=S-1;A>=0;A--){let P=(A+.5)*x,L=x/2-.08;I.lineTo(P+L,2.5),I.absarc(P,2.56,L,0,Math.PI,!1),I.lineTo(A*x,2.5)}I.closePath(),Z(M,qt(I,.4),E.yellow,0,0,0);for(let A=0;A<=S;A++)C(M,E.yellow,.16,2.5,.34,Math.min(Math.max(A*x,.08),v-.08),0,.17);C(M,E.olive,v,2.5,.03,v/2,.02,.02),C(M,E.plainWhite,.85,.6,.35,v-.6,.12,.8);let R=Z(M,new Et(.22,.22,.02,20),E.slot,v-.75,.42,.985);R.rotation.x=Math.PI/2}{let _=[-2.5,-1.62,-.7,.24,8.17,9.09,10.02,10.9];{let A=new Pt;A.position.x=-2.7,n.add(A);let P=new we;P.moveTo(11.5- -2.7,-.2),P.lineTo(13- -2.7-.1,-.2),P.lineTo(13- -2.7-.1,2.1),P.lineTo(11.5- -2.7,2.1),P.closePath();let L=_.map(w=>{let D=Math.max(w- -2.7,.4)-(w<-2?.17:0),B=new we,N=w<-2?.2:.35;return B.moveTo(D-N,.02),B.lineTo(D+N,.02),B.lineTo(D+N,3.42),B.quadraticCurveTo(D+N-.02,3.77,D,3.77),B.quadraticCurveTo(D-N+.02,3.77,D-N,3.42),B.closePath(),B});In(A,13- -2.7,0,4.52,.34,[...L,P],-.34,E.white,E.white),C(A,E.white,11.4- -2.7,4.52-.1,.1,(11.4- -2.7)/2,0,-.34-.05),C(A,E.slot,1.5,2.2,.1,12.3- -2.7,0,-1.6),Cu(A,13- -2.7,4.52,-.3,.66,E.white,.3,.07)}for(let A of _){let P=Math.max(A,-2.3000000000000003),L=.02-.34;C(n,E.beigeRoof,.66,1.26,.03,P,1.12,L),C(n,E.glass,.58,1.18,.04,P,1.16,L+.01);for(let w of[1.5,1.9]){let D=C(n,E.slot,.58,.03,.2,P,w,L+.1);D.rotation.x=.5}}for(let[A,P]of[[.085,8219208],[.105,8219208],[.125,8219208],[.145,16777215]]){let L=t("verse.webp").clone();L.color.setHex(P),ne(n,9.65,1.537,L,4.17,4.19,A)}for(let A of[12,12.9]){C(n,E.greyRoof,.8,1.15,.45,A,.08,.75);for(let P of[.4,.9]){let L=Z(n,new Et(.24,.24,.02,18),E.slot,A,P,.98);L.rotation.x=Math.PI/2}}C(n,E.concrete,.6,.22,.6,-1.25,0,2.4),Z(n,new Et(.05,.07,6,10),E.greyRoof,-1.25,3,2.4),C(n,E.slot,1.5,.06,.06,-1.25,5.94,2.4),Z(n,new Ge(.2,14,10),E.plainWhite,-1.25-.05,6.2,2.4+.12),C(n,E.plainWhite,.18,.34,.1,-1.25,1.9,2.4+.08);{C(n,E.greyRoof,.1,5.6,.1,8.75,0,2.2),C(n,E.concrete,.5,.12,.5,8.75,0,2.2);let L=C(n,E.beigeRoof,.55,.06,.8,8.75,5.55,2.2+.25);L.rotation.x=.45}let g=new Pt;g.position.x=.7,n.add(g);let p=6.89,y=2.11,M=3.1,v=4;C(g,E.white,p,M,y,p/2,0,y/2);let T=[[.26,1.78],[1.9,3.3],[3.5,4.9],[5.14,6.6]],S=new bt,x=2.64;S.moveTo(-.02,x);for(let[A,P]of T){let L=(A+P)/2;S.lineTo(A,x),S.bezierCurveTo(A+.04,3.08,A+.3,3.26,L,3.26),S.bezierCurveTo(P-.3,3.26,P-.04,3.08,P,x)}S.lineTo(p-.1,x),S.lineTo(p-.1,3.22);for(let[A,P]of[...T].reverse()){let L=(A+P)/2;S.bezierCurveTo(L+.62,3.2,L+.5,3.45,L,3.45),S.bezierCurveTo(L-.5,3.45,L-.62,3.2,A-.06,3.2)}S.lineTo(-.02,3.2),S.closePath(),Z(g,qt(S,v-y),E.white,0,0,y),C(g,E.slot,p-.3,.04,v-.5,p/2,3.2,v/2-.2),C(g,E.white,.14,.95,v,p-.17,x-.02,v/2);let b=3.27,I=W("#33508e",{roughness:.15}),R=1.08;ne(g,2.6,.39,t("hall.webp"),b,2.555,y+.02),C(g,E.plainWhite,1.23,2.27,.08,b,0,y),C(g,E.slot,.015,2.16,.02,b,.04,y+.045),C(g,E.bronze,.04,.2,.06,b+.04,1.06,y+.05);for(let A of[-.28,.28]){let P=(L,w,D,B,N)=>{let U=new bt;U.moveTo(-.14-D,L*R-D),U.lineTo(.14+D,L*R-D),U.lineTo(.14+D,w*R),w>1.6&&U.absarc(0,w*R,.14+D,0,Math.PI,!1),U.lineTo(-.14-D,w*R),U.closePath(),Z(g,new Pe(U),N,b+A,0,y+B).castShadow=!1};for(let[L,w,D]of[[.012,.045,E.bronze],[0,.05,I]])P(1.5,1.8,L,w,D),P(.58,1.36+L,L,w,D);P(.15,.45,0,.05,E.bronze)}for(let A of[1.15,5.7]){C(g,E.plainWhite,1.82,1.54,.06,A,.76,y),C(g,E.glass,1.7,1.42,.05,A,.82,y+.02),C(g,W(A<3?"#1c2a52":"#2a211f",{roughness:.2}),.66,1.36,.03,A-.05,.85,y+.035),A<3&&C(g,W("#cbbfa8"),.5,1.36,.03,A+.6,.85,y+.036);for(let P of[-.76,-.6,-.4,-.1,.32,.52,.71])C(g,E.plainWhite,Math.abs(P+.1)<.4||P===.32?.05:.022,1.42,.03,A+P,.82,y+.05)}C(g,E.plainWhite,.04,1.5,1.4,p,.78,y/2+.2),C(g,E.glass,.05,1.4,1.28,p+.01,.83,y/2+.2),C(g,E.plainWhite,.03,1.4,.05,p+.04,.83,y/2+.2);for(let A of[2.3,4.34])C(g,E.slot,.2,.26,.1,A,1.5,y+.05),C(g,E.ceiling,.12,.18,.04,A,1.54,y+.11);C(g,E.trunk,1.9,.07,.35,1.5,.45,y+.9);for(let A of[.65,1.5,2.35])C(g,E.trunk,.07,.45,.3,A,0,y+.9);for(let A of[-2.7+.15,13-.1])C(n,E.white,.25,4.52,7,A,0,-3.9);C(n,E.rust,13- -2.7,.1,4,(13+-2.7)/2,4.3,-2.4)}{let m=ot(748,801,10),h=new Pt;h.position.set(m[0]+.4,0,m[1]),h.rotation.y=-1.43+Math.PI/2,i.add(h);let u=-2.75,d=5.6,_=d-u,g=(u+d)/2,p=15,y=6.9,M=2.93;C(h,E.white,_,y,p,g,0,0),C(h,E.slab,_-.5,.06,p-.5,g,y,0),C(h,E.white,_+.4,.14,p+.4,g,y-.2,0),wt(h,new Wt(.22,.2,.3),E.white,ee(16,T=>[u-.12,y-.3,-7+T*.93]));for(let[T,S,x,b]of[[u,p/2-.2,_,0],[u,-p/2,_,0],[u,p/2,p,Math.PI/2],[d-.2,p/2,p,Math.PI/2]])Pn(h,x,y+.1,S,{x:T,ry:b,pitch:1.5,horns:!0});C(h,E.white,M*2+.3,y+1.45,M*2+.3,0,0,0),C(h,E.white,M*2+.6,.16,M*2+.6,0,y+1.4,0);for(let T of[-1,1])for(let S of[-1,1])C(h,E.white,1.1,T<0?y+2.35:2.35,1.1,T*M,T<0?0:y,S*M),Z(h,new Et(.42,.72,.22,8),E.white,T*M,y+2.46,S*M),Z(h,new Ge(.36,18,12),E.dome,T*M,y+2.62,S*M);vi(h,E.dome,2.5,0,y+1.6,0,1),Z(h,new Et(.02,.03,1,6),E.greyRoof,0,y+4.5,0),Z(h,new Et(.03,.05,6,6),E.greyRoof,1.6,y+4,3.4);let v=new Fe({roughness:.9,map:oe(64,128,T=>{T.fillStyle="#6f6a60",T.fillRect(0,0,64,128),T.strokeStyle="#e9e5da",T.lineWidth=5;for(let S=0;S<4;S++)for(let x=0;x<8;x++)T.beginPath(),T.arc(8+S*16,8+x*16,7,0,7),T.stroke()})});for(let T=0;T<4;T++){let S=new Pt;S.rotation.y=T*Math.PI/2,h.add(S);for(let x of[-1.42,0,1.42])C(S,E.ceiling,.7,1.12,.03,x,T===3?6.35:y+.2,M+.14),ne(S,.58,1,v,x,T===3?6.91:y+.76,M+.17)}for(let T of[-5.3,5.3])C(h,E.beigeRoof,.06,1.3,1.5,u,5,T),C(h,E.glass,.07,1.1,1.3,u-.01,5.1,T)}{let m=ot(752,828,6.6),h=ot(710.4,833,6.6),u=ot(719,898,6.6),d=6.95,[_,g]=he(i,m,h),[p,y]=he(i,h,u);C(p,E.yellow,y,d,g-.1,y/2,0,-g/2),C(p,E.beigeRoof,y-.5,.2,g-.5,y/2,d,-g/2);let M=4.1;ne(_,g,M,rl("crosses",g,M),g/2,d-M/2,.08),ne(p,y,M,rl("long",y,M),y/2,d-M/2,.03);for(let[v,T]of[[_,g],[p,y]]){Vc(v,T,d,-.14,.9,E.yellow,.24),S3(v,T,E.yellow,v===_?.9:.3),C(v,E.olive,T-.1,2.62,.04,T/2,.16,v===_?.08:.04),C(v,W("#b9c79b"),T+.1,.16,1.15,T/2,0,.45),v===_&&ss(v,T-1.02,.35,.1,.72,1.62);for(let S of v===_?[2.4,5.4]:[2.44,5.9,9.4,12.9,16.4])ss(v,S,.85,.06,v===_?.75:1.2,1.2)}}{let m=ot(752,828,6.6),h=ot(710.4,833,6.6),u=ot(719,898,6.6),[d,_]=he(i,m,h),[g]=he(i,h,u),p=(M,v)=>W("#ffffff",{map:oe(M*256,80,(T,S,x)=>{T.fillStyle="#e4e2da",T.fillRect(0,0,S,x),T.fillStyle="#c08363",v(T,S,x)})}),y=(M,v,T,S)=>{C(M,E.plainWhite,T,.32,.05,v,2.6,.86),ne(M,T,.32,S,v,2.76,.89)};y(g,1.6,2.5,p(2.5,(M,v,T)=>{M.font='800 50px "Instrument Sans",sans-serif',M.textAlign="center",M.textBaseline="middle",M.fillText("SHEHU ZULKARNAINI HALL",v/2,T/2+3,v*.8)})),y(d,_-1.55,1.9,p(1.9,(M,v,T)=>{M.font='800 50px "Instrument Sans",sans-serif',M.textAlign="center",M.textBaseline="middle",M.fillText("SHEHU ZULKARNAINI HALL",v/2,T/2+3,v*.88)}))}{let m=ot(707.2,844.7,6.4),h=ot(653,850,6.4),[u,d]=he(i,m,h),_=6.4,g=11.5,p=9.2,y=.86,M=1.88,v=2.5,T=new we;T.moveTo(y+.1,3.3),T.lineTo(y+4*M-.1,3.3);for(let S=3;S>=0;S--){let x=y+S*M;T.lineTo(x+M-.1,4.64),T.absarc(x+M/2,4.64,M/2-.1,0,Math.PI,!1),T.lineTo(x+.1,4.64)}T.closePath(),In(u,p,v,_,.3,[T],-.3,E.white,E.aqua),Pn(u,p,_,-.26),ne(u,2.75,.34,ke("SHEHU SHITTA CHAMBERS",'800 104px "Instrument Sans",sans-serif',"#6a4034"),3.75,2.7,.02),C(u,E.white,p,.2,2,p/2,v,-1.1);for(let S of[.12,p-.12])C(u,E.white,.24,_-v,2,S,v,-1.1),C(u,W("#6f9da0"),.2,_-v-.5,1.6,S+(S<1?.08:-.08),v+.25,-1.15);to(u,y,4,M,3.1,.2,.15,.36,-.31,E.aqua),C(u,E.aqua,4*M+.1,.24,.06,y+2*M,2.88,0),os(u,y,4,M,3.3,.45,-.15),yi(u,ee(3,S=>y+(S+1)*M),3.5,4.74,.11,-.15,E.aqua);for(let S of[2.6,4.5,6.4])ss(u,S,3.55,-1.9,1,1.2);C(u,W("#2c8f7c"),p-.3,3.2,.1,p/2,2.7,-1.95),C(u,E.ceiling,p,.2,2,p/2,5.95,-1.1),C(u,E.white,p-1.55,v,1.4,(p+1.55)/2,0,-1.4);for(let S of[3.14,5.79])ss(u,S,1.15,-.7,1,1.04);C(u,E.slot,1.25,2.01,.06,8.27,.1,-.69);{let S=C(u,E.plainWhite,.66,2,.05,8.58,.1,-.64);S.castShadow=!1}C(u,E.aqua,1.6,.12,.5,8.27,0,-.5);for(let S of[1.68,4.5,7.2,p-.15])C(u,E.white,.28,v,.75,S,0,-.42);{let S=new bt;S.moveTo(.2,0),S.lineTo(1.5,0),S.lineTo(1.5,1.6),S.absarc(.85,1.6,.65,0,Math.PI,!1),S.closePath(),Z(u,new Pe(S),E.slot,0,0,-.9).castShadow=!1;let x=W("#27406f"),b=[];for(let I=0;I<7;I++)b.push([.28+I*.19,1,-.86,.05,2,.04]);for(let I of[.1,.95,1.6])b.push([.85,I,-.86,1.3,.07,.04]);wt(u,new Wt(1,1,1),x,b),C(u,x,1.25,.85,.03,.85,.1,-.87)}C(u,E.white,d,_-.2,g-2,d/2,0,-g/2-1),C(u,E.white,d-p,_,.9,(d+p)/2,0,-1.65),Pn(u,d-p,_,-1.4,{x:p}),wt(u,new Wt(1,1,1),E.slot,ee(98,S=>[9.27+S%7*.22,1.76+Math.floor(S/7)*.237,-1.19,.14,.14,.04]));{let x=d-10.95,b=10.95+x/2;C(u,E.white,x,_-v,1.5,b,v,-.75),Pn(u,x,_,-.26,{x:10.95});for(let R of[10.95+.15,14,d-.15])C(u,E.white,.28,v,.5,R,0,-1);for(let R of[12.54,14.85])ss(u,R,3.75,0,.98,1.22);for(let R of[13,14.95])ss(u,R,1.1,-1.18,1,1.13);Z(u,new Et(.06,.08,6,10),E.greyRoof,13.45,3,1.5);let I=C(u,E.slot,.7,.05,.34,13.45,6,1.6);I.rotation.x=.3,C(u,E.concrete,.55,.14,.55,13.45,0,1.5)}eo(u,E.rust,d-.6,g-2.4,d/2,_-.25,-g/2-.8)}T3(i,a(-12.2,4.7));let c=[[[686,701],[842,703],[842,732],[686,734],4,"yellow","rust"],[[756,860],[790,860],[788,905],[767,905],[767,892],[755,892],6.4,"lime","tealRoof"],[[792,803],[822,803],[842,838],[836,888],[790,886],4.2,"yellow","blueRoof"],[[792,890],[824,892],[822,935],[786,930],4,"yellow","redRoof"],[[765,800],[790,803],[788,850],[772,848],3.6,"white","slab"],[[720,905],[752,900],[755,862],[722,862],8,"yellow","slab"]];for(let m of c){let h=m.pop(),u=m.pop(),d=m.pop();Bn(i,E[u],E[h],m.map(_=>ot(..._,d)),d)}Je(i,E.sand,[[766,740],[819,740],[819,795],[766,795]].map(m=>ot(...m)),.06);let[l,f]=ot(794,774,3);Z(i,new Et(2.6,2.6,2.3,28),E.yellow,l,1.15,f),Z(i,new pn(3.5,1.9,28),E.rust,l,3.2,f)}function T3(i,t){let[e,n]=he(i,ot(646,749,6.2),ot(674,756,6.2)),s=13,r=5.72,o=6.95,a=-1.3,c=W("#1d7f78"),l=E.white,f=W("#ffffff",{roughness:.6,side:Se,map:oe(256,256,(y,M,v)=>{y.fillStyle="#26352f",y.fillRect(0,0,M,v);for(let T=0;T<8;T++){y.fillStyle="rgba(6,12,10,.75)",y.fillRect(0,T*32,M,7),y.fillStyle="rgba(120,150,138,.28)",y.fillRect(0,T*32+7,M,4),y.fillStyle="rgba(8,16,13,.45)";for(let S=0;S<8;S++)y.fillRect(S*32+T%2*16,T*32,4,32)}},.5)});C(e,l,n-.7,r,s+a-.2,n/2,0,(a-s)/2);for(let[y,M]of[[.9,3.9],[5.1,8]]){C(e,c,M-y,2.35,.08,(y+M)/2,.03,a);for(let v=1;v<4;v++)C(e,E.deep,.03,2.3,.03,y+(M-y)*v/4,.05,a+.045)}C(e,l,n-.3,.3,1.25,n/2,2.72,a/2-.05);{let y=[],v=(n-.4)/6;for(let T=0;T<6;T++){let S=.2+(T+.5)*v;y.push([S,3.42,-.12,v-.1,.04,.04,0]);for(let x of[.75,-.75,0,Math.PI/2])T%2&&y.push([S,3.42,-.12,.8,.035,.035,x]);for(let x=0;x<=8;x++)T%2||y.push([S-v/2+.06+x*(v-.12)/8,3.42,-.12,.03,.66,.03,0]);y.push([.2+T*v,3.42,-.12,.08,.74,.08,0])}for(let[T,S,x,b,I,R,A]of y)C(e,E.plainWhite,b,I,R,T,S-I/2,x).rotation.z=A;C(e,c,n-.4,.06,.07,n/2,3.84,-.12),C(e,E.plainWhite,n-.4,.05,.06,n/2,3.06,-.12)}for(let y of[.2,n/2,n-.2])Z(e,new Et(.05,.05,r-3,8),c,y,(r+3)/2,-.12);for(let y of[.25,.53,.8])C(e,E.beigeRoof,1.36,1.26,.06,n*y,3.72,a),C(e,E.glass,1.24,1.14,.06,n*y,3.78,a+.02),C(e,E.slot,.05,1.14,.03,n*y,3.78,a+.06);{let y=[[-.5,r,.45],[n+.5,r,.45],[n+.5,r,-s-.3],[-.5,r,-s-.3],[n/2,o+1,-3.6],[n/2,o+1,-s-.3]],M=[[0,1,4],[1,2,5],[1,5,4],[3,0,4],[3,4,5],[2,3,5]],v=[],T=[];M.forEach(([b,I,R],A)=>{for(let P of[b,I,R]){let[L,w,D]=y[P];v.push(L,w,D),T.push(A?D:L,Math.hypot(w-r,A?Math.min(L+.5,n+.5-L):.45-D))}});let S=new be;S.setAttribute("position",new Qt(v,3)),S.setAttribute("uv",new Qt(T,2)),S.computeVertexNormals(),Z(e,S,f);let x=W("#2f6673");C(e,x,n+1,.16,.05,n/2,r-.12,.44);for(let b of[-.5,n+.5])C(e,x,.05,.16,s+.75,b,r-.12,.075-s/2);C(e,E.white,n+.9,.05,s+.6,n/2,r-.06,.08-s/2),C(e,E.plainWhite,.3,.16,.3,n/2,o+.92,-3.6),C(e,l,n-.7,.3,s+a-.2,n/2,r-.2,(a-s)/2)}C(e,l,1.3,.22,2.4,-.3,2.72,-2.6),os(e,-.95,1,1.25,2.94,.9,-1.45),C(e,c,.22,2.72,.12,-.75,0,-1.6);{let y=new Pt;y.position.set(.35,0,-2.6),y.rotation.y=-Math.PI/2,e.add(y),C(y,E.dark,.9,2.05,.05,0,0,.01)}let m=n-.35,h=e.rotation.y,u=[e.position.x+Math.cos(h)*m+Math.sin(h)*a,e.position.z-Math.sin(h)*m+Math.cos(h)*a],[d,_]=he(i,u,t),g=new we,p=_-.75;g.moveTo(p-.42,.02),g.lineTo(p+.42,.02),g.lineTo(p+.42,1.75),g.absarc(p,1.75,.42,0,Math.PI,!1),g.closePath(),Z(d,new Et(.045,.06,6.2,10),E.greyRoof,_-1.9,3.1,.7),C(d,E.concrete,.5,.14,.5,_-1.9,0,.7),C(d,E.slot,.6,.05,.85,_-1.9,6.2,.85).rotation.x=.45,In(d,_,0,2.9,.22,[g],-.22,l,E.plainWhite),C(d,E.beigeRoof,_,.07,.3,_/2,2.9,-.11),C(d,E.wood,.95,2.2,.06,.85,.02,.01),C(d,l,.25,2.9,.3,1.75,0,-.05)}function w3(i){let t=(...r)=>{let o=new Pt;return o.position.y=Math.min(...r.map(a=>ii(...ot(...a)))),i.add(o),o};{let r=d=>_=>{let g=_*(d.length-1),p=Math.min(Math.floor(g),d.length-2),y=g-p;return ot(d[p][0]+(d[p+1][0]-d[p][0])*y,d[p][1]+(d[p+1][1]-d[p][1])*y)},o=r([[652,878.5],[668,878],[710,881],[722,894],[756,903],[782,912],[840,941],[870,948]]),a=r([[660,896],[690,909],[716,911],[728,930],[745,940],[800,985],[830,1e3]]),c=72,l=14,f=[],m=[],h=[];for(let d=0;d<=c;d++)for(let _=0;_<=l;_++){let g=o(d/c),p=a(d/c),y=g[0]+(p[0]-g[0])*_/l,M=g[1]+(p[1]-g[1])*_/l;if(f.push(y,ii(y,M)+.06,M),m.push(y,-M),d<c&&_<l){let v=d*(l+1)+_;h.push(v,v+1,v+l+1,v+1,v+l+2,v+l+1)}}let u=new be;u.setAttribute("position",new Qt(f,3)),u.setAttribute("uv",new Qt(m,2)),u.setIndex(h),u.computeVertexNormals(),Z(i,u,E.pavers).castShadow=!1}let e=W("#ffffff",{roughness:1,map:Le("#e6e2d8","95,85,75",120,.3)}),n=(r,o,a)=>{C(r,E.plainWhite,.8,.55,.32,o,a,.2);let c=Z(r,new Et(.19,.19,.02,14),E.slot,o-.12,a+.28,.37);c.rotation.x=Math.PI/2},s=(r,o,a,c,l)=>{C(r,E.plainWhite,c+.12,l+.12,.05,o,a-.06,.02),C(r,E.glass,c,l,.05,o,a,.04),C(r,E.plainWhite,.05,l,.04,o,a,.06)};{let[r,o]=he(t([659,894],[641,901]),ot(659,894),ot(637,902.6));C(r,e,o,2.7,.35,o/2,0,-.18),C(r,e,.75,3.1,.5,.35,0,-.18),ne(r,.95,.26,ke("SHITTA GATE",'800 100px "Instrument Sans",sans-serif',"#4a4744"),.62,1.95,.09),C(r,E.slab,.95,.12,.6,.35,3.1,-.18)}{let[r]=he(t([663,881]),ot(660,880.5),ot(669,880.5)),o=ee(13,a=>[.1+a*.2,1.2,0,.03,2.1,.03]);for(let a of[.15,1.1,2.25])o.push([1.3,a,0,2.6,.07,.05]);wt(r,new Wt(1,1,1),E.iron,o)}{let[r,o]=he(t([736,892]),ot(720,905,8),ot(752,900,8));for(let y of[2,o-2])s(r,y,4.7,1.2,1.3),n(r,y+1.5,4.6);let a=W("#e6dcae"),c=o*.5,l=o+.2,f=2.3,m=3.2,h=new bt;h.moveTo(0,0),h.lineTo(f,0),h.lineTo(f,m),h.lineTo(0,m+.85),h.closePath();let u=Z(r,qt(h,l-c),a,c,0,0);u.rotation.y=-Math.PI/2,u.position.x=l;let d=C(r,E.beigeRoof,l-c+.5,.14,Math.hypot(f+.45,1),(c+l)/2,m+.4,f/2+.18);d.rotation.x=.354;let _=new Pt;_.position.set(c-.02,0,0),_.rotation.y=-Math.PI/2,r.add(_);let g=(y,M,v)=>{let T=new bt;T.moveTo(-y,0),T.lineTo(y,0),T.lineTo(y,1.75),T.absarc(0,1.75,y,0,Math.PI,!1),T.closePath(),Z(_,new Pe(T),M,f/2-.05,.05,v)};g(1,W("#d8b99a"),.01),g(.93,W("#e9e2be"),.02),g(.42,W("#c3c79c"),.03);let p=new Pt;p.position.z=f,r.add(p),n(p,c+1.1,1.5),C(p,E.slot,.3,.8,.04,c+.5,2.1,.01),C(p,E.slot,.6,.35,.04,c+1.1,2.1,.01),C(p,W("#34465a"),.85,2.05,.06,l-.7,.05,.02),C(r,E.hedge,c-.7,1.05,.8,(c-.3)/2,.05,.65),C(r,E.concrete,c-.5,.2,.16,(c-.3)/2,0,1.18)}{let r=t([768,896]),[o,a]=ot(767,887),[,c]=ot(767,898.5),[l,f]=ot(762.5,909),m=ot(779,900)[0],h=6.4,u=f-c;C(r,E.lime,m-o,h,c-a,(o+m)/2,0,(a+c)/2),C(r,E.lime,m-l,h+.35,u,(l+m)/2,0,(c+f)/2),C(r,E.slab,m-l+.1,.1,u+.1,(l+m)/2,h+.35,(c+f)/2),C(r,E.slab,m-o+.5,.12,c-a,(o+m)/2-.2,h,(a+c)/2);let[d,_]=he(r,[o,a],[o,c]),[g,p]=he(r,[l,c],[l,f]),y=W("#8d9a76"),M=[];ne(g,p*.86,p*.86*.1,ke("MADRASAT SHEIKH ALIMI",'800 92px "Instrument Sans",sans-serif',"#4c5340",1280,128),p/2,5.45,.004),ne(g,p*.6,p*.075,ke("\u0645\u062F\u0631\u0633\u0629   \u0627\u0644\u0634\u064A\u062E   \u0639\u0627\u0644\u0645",'700 84px "Geeza Pro","Noto Kufi Arabic",sans-serif',"#4c5340",1024,128),p/2,5.95,.004),C(d,y,_*.52,h-.5,.03,_*.26,0,.01);for(let S of[_*.13,_*.39])s(d,S,4.05,.62,.95),s(d,S,2.35,.62,.4);n(d,_*.4,1.75);{let S=new bt;S.moveTo(-.5,0),S.lineTo(.5,0),S.lineTo(.5,1.75),S.quadraticCurveTo(0,2.1,-.5,1.75),S.closePath(),Z(d,new Pe(S),E.dark,_*.16,0,.035)}for(let S of[.06,_*.27,_*.52])Z(d,new Et(.055,.055,h-.1,8),E.plainWhite,S,h/2,.09);C(d,E.lime,_*.48,.2,.22,_*.76,3.05,.08),C(d,E.glass,1.05,1.75,.03,_*.76,3.55,.02);for(let S=0;S<5;S++)M.push([_*.76-.525+S*.2625,4.425,.05,.035,1.75,.03]);for(let S=0;S<5;S++)M.push([_*.76,3.55+S*.4375,.05,1.08,.035,.03]);wt(d,new Wt(1,1,1),E.iron,M),C(d,E.dark,1.15,2.5,.04,_*.76,0,.02),C(d,E.wood,.95,2.05,.04,_*.76,0,.04);let[v,T]=he(r,[l,f],[m,f]);for(let S of[1,4.1])s(v,T*.6,S,1.3,1.2)}{let[r,o]=he(t([690,909.5],[667,899.5]),ot(690,909.5),ot(667,899.5));C(r,e,o,1.95,.25,o/2,0,-.13);let a=[];for(let l=0;l<Math.floor(o/.3);l++)for(let f of[1.45,1.68])a.push([.2+l*.3,f,.005,.17,.13,.03]);wt(r,new Wt(1,1,1),E.dark,a);let c=C(r,W("#8f9ba3",{roughness:.5}),1.5,2.3,.05,o-.8,.05,.5);c.rotation.y=-.5}{let[r,o]=he(t([716,911.5],[691,910]),ot(716,911.5),ot(691,910)),a=W("#4a4541",{roughness:.8}),c=o-2.4,l=W("#6b7a86",{roughness:.6}),f=[],m=[],h=C(r,a,o+.9,.06,4.2,o/2,2.95,-1);h.rotation.x=.16,C(r,E.greyRoof,o*.45,.9,.05,o*.75,3.2,-.7);for(let g=0;g<5;g++)f.push([g*c/4,1.42,0,.1,2.84,.1]);for(let g of[.3,1.05,2.05])f.push([c/2,g,0,c,.06,.05]);for(let g of[c*.5+.06,c*.75-.06])f.push([g,1.02,.07,.06,2,.05]);for(let g of[.1,2])f.push([c*.625,g,.07,c/4,.06,.05]);wt(r,new Wt(1,1,1),l,f);let u=C(r,l,Math.hypot(c/4,1.8),.05,.04,c*.625,1.05,.07);u.rotation.z=-Math.atan2(1.8,c/4);for(let g=0;g*.14<c;g++)m.push([g*.14,1.2,.02,.01,1.75,.01]);for(let g=0;g<12;g++)m.push([c/2,.36+g*.15,.02,c,.01,.01]);wt(r,new Wt(1,1,1),E.iron,m),C(r,E.cream,2.4,2.35,.18,o-1.2,0,0);let d=[];for(let g=0;g<6;g++)for(let p=0;p<4;p++)d.push([c+.4+g*.32,.62+p*.42+g%2*.2,.092,.045,.24,.01]);wt(r,new Wt(1,1,1),E.slot,d),C(r,E.concrete,2.6,.18,.5,o-1.2,0,.3),C(r,E.dark,o,2.45,.08,o/2,0,-2.7),C(r,E.dark,.08,2.5,2.7,0,0,-1.4),C(r,E.dark,.08,2.5,2.7,o,0,-1.4),C(r,E.dark,o,.04,2.7,o/2,0,-1.4),C(r,E.wood,1.6,.5,.3,c*.35,.9,-.9),C(r,E.wood,1.2,.9,.5,c*.85,0,-1.1);let _=Z(r,new pn(.3,.42,16,1,!0),W("#c9ccca",{side:Se}),o-.4,2.35,.45);_.rotation.x=-.5}}var ol=()=>Ln.render??=new Fe({roughness:.95,map:oe(512,256,(i,t,e)=>{i.fillStyle="#cdb88f",i.fillRect(0,0,t,e);let n=i.createLinearGradient(0,e*.35,0,e);n.addColorStop(0,"rgba(150,112,70,0)"),n.addColorStop(.35,"rgba(150,112,70,.55)"),n.addColorStop(1,"rgba(118,86,56,.8)"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<2600;s++)i.fillStyle=dt()>.5?"rgba(255,240,205,.1)":"rgba(70,50,30,.1)",i.fillRect(dt()*t,dt()*e,1+dt()*6,1+dt()*5);for(let s=0;s<9;s++){i.fillStyle=`rgba(${dt()>.5?"120,98,76":"226,208,170"},.5)`;let r=dt()*t,o=e*(.55+dt()*.4);i.beginPath();for(let a=0;a<9;a++)i.lineTo(r+Math.cos(a*.7)*(8+dt()*20),o+Math.sin(a*.7)*(5+dt()*12));i.fill()}})});function A3(i){let t=m=>m.map(h=>ot(...h));Je(i,E.earth2,t([[1226,905],[1318,915],[1258,1112],[1196,1112],[1204,1040],[1222,990]]),.05);let n=(m,h,u)=>{let[d,_]=he(i,ot(...m),ot(...h)),g=Math.round(_/3.9),p=_/g,y=[],M=[],v=[];for(let R=0;R<g;R++){let A=(R+.5)*p,P=new we;if(P.moveTo(A-.53,0),P.lineTo(A+.53,0),P.lineTo(A+.53,2.1),P.lineTo(A-.53,2.1),P.closePath(),y.push(P),R<g-1)for(let w=0;w<4;w++)M.push([A+p/2-.42+w*.28,1.72,.01,.17,.17,.05]);let L=R%4;if(L===0){for(let w=0;w<8;w++)v.push([A-.46+w*.13,1.05,.02,.028,2.1,.028]);for(let w of[.12,.75,1.4,2.04])v.push([A,w,.02,1.04,.045,.035])}if(L===2){let w=new Pt;w.position.set(A-.5,0,.1),w.rotation.y=-1.1,d.add(w);for(let D of[.15,.5,.85,1.2])C(w,E.iron,1,.05,.04,.5,D,0);for(let D of[0,1])C(w,E.iron,.05,1.3,.04,D,0,0)}L===3&&[0,.28,.56].forEach((w,D)=>{let B=C(d,E.beigeRoof,.2,1.5-D*.12,.05,A-.36+w,0,.06);B.rotation.z=(D-1)*.03});for(let w of[-.56,.56])C(d,E.trunk,.07,2.16,.1,A+w,0,.02);C(d,E.trunk,1.2,.08,.1,A,2.1,.02)}let T=new bt;T.moveTo(0,0),T.lineTo(_,0),T.lineTo(_,2.75),T.lineTo(0,2.75),T.closePath(),T.holes=y;let S=Z(d,qt(T,.22),ol(),0,0,-.22),x=S.geometry.attributes.uv,b=S.geometry.attributes.position;for(let R=0;R<x.count;R++)x.setXY(R,b.getX(R)/5.5,b.getY(R)/2.75);ol().map.wrapS=Ci,wt(d,new Wt(1,1,1),E.dark,M),wt(d,new Wt(1,1,1),E.iron,v),C(d,E.dark,_-.3,2.75-.1,.1,_/2,0,-1.6),C(d,ol(),_,2.75-.35,.2,_/2,0,-u);for(let R of[.1,_-.1])C(d,ol(),.2,2.75-.15,u,R,0,-u/2);let I=C(d,E.rust,_+.6,.06,u+.9,_/2,2.75+.02,-u/2+.2);return I.rotation.x=.07,C(d,E.trunk,_+.6,.16,.06,_/2,2.75+.05,.64),C(d,E.concrete,_,.14,1.1,_/2,0,.55),C(d,E.slab,_,.2,.18,_/2,0,1.35),d};n([1235,908],[1304,922],4.4),n([1317,908],[1257,1108],4.8);let s=new Fe({roughness:.95,map:oe(512,512,(m,h,u)=>{m.fillStyle="#cdb496",m.fillRect(0,0,h,u);for(let d=0;d<8;d++)for(let _=-1;_<5;_++)m.fillStyle=["#b39a80","#a98f76","#bda387","#b09478"][Math.floor(dt()*4)],m.fillRect(_*128+d%2*64+4,d*64+4,120,56);for(let d=0;d<1800;d++)m.fillStyle=dt()>.5?"rgba(255,240,220,.1)":"rgba(80,55,35,.1)",m.fillRect(dt()*h,dt()*u,1+dt()*5,1+dt()*4)},.55)}),[r]=he(i,ot(1207,1050),ot(1224,985)),o=(m,h,u,d,_,g)=>{let p=new bt;return p.moveTo(0,0),p.lineTo(m,0),p.lineTo(m,h),p.lineTo(0,h),p.closePath(),Z(r,qt(p,u),s,d,_,g)};o(19,1.1,.22,0,0,0),o(8,.5,.22,0,1.1,0),o(1,.9,.22,11,1.1,0);for(let[m,h,u,d]of[[8.5,.35,5.2,.2],[8.5,1.75,5.2,.2],[8.5,.35,.2,1.6],[13.5,.35,.2,1.6]])C(r,E.slab,u,.72,d,m+u/2,0,h+d/2);C(r,E.trunk,4.8,.3,1.2,11.1,0,1.05);let a=Hc(r,10.1,3.35,"black"),c=Hc(r,11.3,3.5,"grey");a.rotation.y=Math.PI-.1,c.rotation.y=Math.PI+.2;let l=Hc(i,...ot(1268,950),"bay");l.rotation.y=2.2;let f=C(i,E.trunk,.5,.3,.35,...(([m,h])=>[m,0,h])(ot(1273,968)));f.rotation.y=.4}function E3(i){Je(i,E.pavers,[[728,893],[760,897],[840,940],[905,955],[1030,992],[1092,1005],[1140,1018],[1160,1080],[1140,1150],[1075,1180],[1035,1130],[960,1085],[880,1020],[800,985],[738,932]].map(x=>ot(...x)),.045);let t=5.91,e=[[1066,1066],[1081,1069],[1090,1034],[1111,1040],[1115,1026],[1138,1030],[1127,1076],[1158,1088],[1145,1142],[1122,1136],[1111,1136],[1100,1180],[1079,1176],[1083,1160],[1060,1153],[1068,1121],[1053,1116]].map(x=>ot(...x,t)),n=W("#ffffff",{roughness:.6,map:oe(512,512,(x,b,I)=>{x.fillStyle="#cfa894",x.fillRect(0,0,b,I);for(let R=0;R<900;R++){x.strokeStyle=dt()>.5?"rgba(170,110,90,.14)":"rgba(245,220,205,.2)",x.lineWidth=1+dt()*4;let A=dt()*b,P=dt()*I;x.beginPath(),x.moveTo(A,P),x.lineTo(A+dt()*40-20,P+dt()*50),x.stroke()}x.strokeStyle="rgba(120,80,66,.45)",x.lineWidth=2;for(let R=0;R<8;R++){x.beginPath(),x.moveTo(0,R*64),x.lineTo(b,R*64);for(let A=0;A<5;A++)x.moveTo(A*128+R%2*64,R*64),x.lineTo(A*128+R%2*64,R*64+64);x.stroke()}},.24)}),s=W("#27375c",{roughness:.15}),r=W("#ffffff",{map:Le("#8f7350","50,35,20",30,.5)}),o=W("#8a5f58"),a=[],c=Bn(i,n,E.slab,e,t);c.castShadow=!0;let l=new Ki([[.085,0],[.085,.07],[.06,.1],[.085,.15],[.08,.22],[.045,.36],[.042,.46],[.065,.5],[.065,.54],[.05,.57],[.075,.62],[.075,.67]].map(([x,b])=>new Mt(x,b*.89)),10),f=(x,b,I,R)=>{C(x,r,b,.05,.3,b/2,I,R),C(x,r,b,.18,.3,b/2,I+.64,R),C(x,E.slab,b,.04,.36,b/2,I+.82,R);let A=Math.round(b/.31);wt(x,l,r,ee(A,P=>[(P+.5)*b/A,I+.05,R]));for(let P of[.14,b-.14])C(x,r,.28,.82,.32,P,I,R)},m=(x,b,I,R)=>{let A=(P,L,w,D)=>{let B=new bt;B.moveTo(-P,-L),B.lineTo(P,-L),B.lineTo(P,1.15),R?B.absarc(0,1.15,P,0,Math.PI,!1):(B.lineTo(P,1.35+L),B.lineTo(-P,1.35+L)),B.lineTo(-P,-L),B.closePath(),Z(x,new Pe(B),D,b,I,w).castShadow=!1};A(.78,.16,.02,o),A(.6,0,.04,s),C(x,E.plainWhite,.06,R?1.7:1.35,.04,b,I,.05),C(x,E.plainWhite,1.2,.06,.04,b,I+.85,.05)};e.forEach((x,b)=>{let I=e[(b+1)%e.length],[R,A]=he(i,I,x);if(f(R,A,t,-.2),A<5||b===e.length-1)return;let P=Math.round(A/4.3);for(let L=0;L<P;L++){let w=(L+.5)*A/P;m(R,w,1.2,!1),m(R,w,3.75,!0)}});{let[x,b]=ot(1081,1098,t+1),I=4.35,R=new Pt,A=W("#6f6050");R.position.set(x-.09,t,b+.34),i.add(R);let P=W("#ffffff",{roughness:.75,map:Le("#93835f","70,58,38",90,.07)});Z(R,new Et(I-.12,I-.12,.95,40),E.cream,0,.47,0),Z(R,new Ze(I,.17,10,48).rotateX(Math.PI/2),P,0,.98,0);for(let w=0;w<18;w++){let D=w*Math.PI/9,B=C(R,s,.46,.55,.05,Math.sin(D)*(I-.12),.2,Math.cos(D)*(I-.12),D);B.castShadow=!1}let L=ee(21,w=>{let D=w/20,B=D*Math.PI/2;return new Mt(Math.max(I*Math.cos(B)**.82*(1-.16*D*D),.66),1+4.3*Math.sin(B)**1.08)});Z(R,new Ki([...L,new Mt(.42,5.5),new Mt(.27,5.8),new Mt(.2,6.2),new Mt(0,6.25)],48),P),Z(R,new Et(.05,.07,1.1,8),A,0,6.7,0),Z(R,new Ge(.17,12,10),A,0,6.75,0);for(let w=0;w<9;w++){let D=w*Math.PI*2/9,B=L.map(N=>new Y(Math.sin(D)*(N.x+.015),N.y+.01,Math.cos(D)*(N.x+.015)));Z(R,new Fs(new Un(B),20,.022,5),A)}}let[h]=he(i,ot(1066,1066,t),ot(1053,1116,t)),u=new Pt,d=11.2,_=4.2;u.position.x=2.25,h.add(u),C(u,n,d,.8,_,d/2,2.75,_/2),C(u,o,d+.06,.04,_+.03,d/2,3.07,_/2),C(u,E.slab,d+1,.16,_+.8,d/2,0,_/2),wt(u,new Wt(.5,2.7,.5),n,[.25,1.6,2.82,4.04,5.14,6.24,7.36,8.54,9.69,d-.25].map(x=>[x,1.4,_-.3]));for(let x of[.25,d-.25])C(u,n,.5,2.7,.5,x,.05,.3);let g=new Pt;g.position.z=_,u.add(g),f(g,d,3.55,-.18);for(let x of[.15,d-.15]){let b=new Pt;b.position.x=x,b.rotation.y=Math.PI/2,u.add(b),b.position.z=_,f(b,_,3.55,0)}C(u,W("#8f6f64"),d-.6,2.6,.03,d/2,.16,0),C(u,W("#5d4a43"),d-.6,.03,_-.7,d/2,2.72,_/2);{let x=new bt;x.moveTo(-1,0),x.lineTo(1,0),x.lineTo(1,1.65),x.absellipse(0,1.65,1,.75,0,Math.PI,!1),x.closePath(),Z(u,new Pe(x),E.dark,d/2,.16,.03);for(let b of[-.47,.47])C(u,E.wood,.86,1.75,.06,d/2+b,.16,.03),C(u,E.bronze,.5,1.2,.03,d/2+b,.45,.07);for(let b of[1.9,d-1.9]){C(u,o,1.75,1.85,.06,b,.7,.02),C(u,E.beigeRoof,1.45,1.55,.05,b,.85,.05);for(let I of[-.35,.35])for(let[R,A]of[[.92,.85],[1.85,.45]])C(u,s,.6,A,.04,b+I,R,.07)}}{let x=new bt,b=W("#ffffff",{roughness:.6,map:Le("#cf9a2c","120,75,20",30,.2)});x.moveTo(-1.42,0),x.lineTo(1.42,0),x.absellipse(0,0,1.42,1.59,0,Math.PI,!1),x.closePath(),Z(u,new Pe(x),b,d/2,3.56,.05);for(let[I,R]of[[-.95,"#4f7fb5"],[-.33,"#2b1d24"],[.33,"#2b1d24"],[.95,"#4f7fb5"]])C(u,W(R),.36,.75,.03,d/2+I,4.05,.07);for(let I of[[.012,1.5,0,3.6],[.012,1.5,-.66,3.6],[.012,1.5,.66,3.6],[1.5,.014,0,4.85]])C(u,o,I[0],I[1],.02,d/2+I[2],I[3],.065)}ne(u,2.42,.25,new Fe({roughness:.7,map:oe(1024,106,(x,b,I)=>{x.fillStyle="#d3dae2",x.fillRect(0,0,b,I),x.fillStyle="#24312f",x.font='800 66px "Instrument Sans",sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillText("SULTAN SAAD ABUBAKAR III VILLA",b/2,I/2+4,b*.92)})}),5.65,3.38,_+.03);{let x=Z(h,new Et(.065,.065,1.6,10),E.aqua,6.7,t-.1,.5);x.rotation.z=Math.PI/2+.13,x.rotation.y=.5}{let x=W("#ffffff",{roughness:.45,map:oe(64,512,(L,w,D)=>{L.fillStyle="#8f6c35",L.fillRect(0,0,w,D);for(let B=0;B<900;B++)L.fillStyle=`rgba(${dt()>.6?"225,200,150":"70,45,15"},.16)`,L.fillRect(dt()*w,dt()*D,3+dt()*9,2+dt()*3);L.strokeStyle="#3c2c14",L.lineWidth=3;for(let B=0;B<=D;B+=64)L.beginPath(),L.moveTo(0,B),L.lineTo(w,B),L.stroke()},.15)}),b=_+1.7,I=10.2,R=new Pt;R.position.x=.33,u.add(R);let A=new bt;A.moveTo(0,.2),A.quadraticCurveTo(.4,.42,0,.64),A.lineTo(-.2,.64),A.lineTo(-.2,.2),A.closePath();let P=Z(R,new pi(A,{depth:I+.2,bevelEnabled:!1,curveSegments:10}),x,I+.1,0,b);P.rotation.y=-Math.PI/2,C(R,E.whitewash,I+.3,.2,.34,I/2,0,b-.05),C(R,E.whitewash,I+.4,.12,.34,I/2,.64,b-.02),C(R,E.earth2,I,.66,1.1,I/2,0,b-.7);for(let L of[0,I])C(R,x,.3,.7,1.4,L,0,b-.7);Gi(R,ee(60,L=>[[3,3.3,5.4,5.9,6.5,7,7.5,8,8.6,9.2,9.7][L%11]+dt()*.5-.25,.85+dt()*.55,b-.75+dt()*.4,.2+dt()*.16,.18+dt()*.16,.22,L]),"#5a6a3c")}let[p,y]=ot(996.7,1048);Z(i,new Et(2.3,2.3,.28,36),E.concrete,p,.14,y),Z(i,new Et(2.05,2.05,.34,36),E.earth2,p,.17,y),Gi(i,ee(70,x=>{let b=x*2.4,I=1.75*Math.sqrt(x/70),R=.4+dt()*.1,A=.36+dt()*.1;return[p+Math.cos(b)*I,.52,y+Math.sin(b)*I,R,A,.4,b]}).filter((x,b)=>b%2)),Pu(i,[[1036,990,4.5],[1060,998,4.5]].map(([x,b,I])=>[...ot(x,b),I])),k3(i,[[...ot(1045,1066,2),4.9,0],[...ot(1036.5,1097,2),6.1,.07]]);let[M,v]=ot(1160,1036),T=new Pt;T.position.set(M,0,v),T.rotation.y=-.2,i.add(T);let S=W("#777a7c");for(let x of[-1.5,1.5])for(let b of[-1.5,1.5])C(T,S,.14,9,.14,x,0,b);for(let x of[2.8,5.8,8.8])for(let b of[-1.5,1.5])C(T,S,3,.1,.08,0,x,b),C(T,S,.08,.1,3,b,x,0);C(T,S,4.6,.12,4.6,0,9,0),C(T,W("#ffffff",{map:oe(256,256,(x,b,I)=>{x.fillStyle="#b9ae9c",x.fillRect(0,0,b,I);for(let R=0;R<32;R++)x.fillStyle=R%2?"rgba(60,45,35,.3)":"rgba(255,250,240,.2)",x.fillRect(R*8,0,4,I);for(let R=0;R<40;R++)x.fillStyle="rgba(122,62,34,.4)",x.fillRect(ue(R)*b,ue(R+.5)*I*.7,6+ue(R+.2)*40,12+ue(R+.8)*90)})}),2.7,1.9,2.7,0,9.12,0)}function R3(i){let t=W("#ffffff",{map:oe(512,512,(a,c,l)=>{a.fillStyle="#dcc28a",a.fillRect(0,0,c,l);for(let f=0;f<70;f++){let m=dt()*c,h=20+dt()*130,u=a.createLinearGradient(0,0,0,h);u.addColorStop(0,"rgba(70,60,45,.4)"),u.addColorStop(1,"rgba(70,60,45,0)"),a.fillStyle=u,a.fillRect(m,0,3+dt()*16,h)}for(let f=0;f<26;f++)a.fillStyle="rgba(235,225,200,.35)",a.beginPath(),a.ellipse(dt()*c,l*(.6+dt()*.4),8+dt()*40,5+dt()*18,0,0,7),a.fill()},.3)}),e=W("#e4d6ba",{map:Le("#ffffff","120,100,70",40,.12)}),n=W("#6b4a3c"),s=(a,c)=>a.slice(1).forEach((l,f)=>{let m=ot(...a[f]),h=ot(...l),u=Math.hypot(h[0]-m[0],h[1]-m[1]),d=Math.atan2(m[1]-h[1],h[0]-m[0]),_=Math.max(1,Math.round(u/4));C(i,t,u,c,.22,(m[0]+h[0])/2,0,(m[1]+h[1])/2,d);for(let g=0;g<=_;g++)C(i,t,.38,c+.06,.36,m[0]+(h[0]-m[0])*g/_,0,m[1]+(h[1]-m[1])*g/_,d)});s([[850,940],[921,974],[926,964],[950,967],[1012,993],[1036,1003],[1042,991]],2.7),s([[1090,1005],[1092,999],[1136,1011]],2.7);{let a=[];for(let[c,l,f]of[[872,976,6.2],[940,1008,6.2]]){let[m,h]=ot(c,l);for(let u of[1,.66,.34])for(let d of[0,Math.PI/4])for(let _=0;_<4;_++){let g=d+.5+_*Math.PI/2,p=f*u*.72;a.push([m+Math.sin(g)*p,h+Math.cos(g)*p,p*2,g])}}a.forEach(([c,l,f,m],h)=>C(i,E.redPavers,f+.3,.012,.34,c,.046+h%8*.0015,l,m))}{let[a,c]=he(i,ot(1042,991,4),ot(1090,1005,4)),l=c*.45,f=4,m=new we;m.moveTo(l-1.5,-.2),m.lineTo(l+1.5,-.2),m.lineTo(l+1.5,2.25),m.quadraticCurveTo(l,3.05,l-1.5,2.25),m.closePath(),In(a,c,0,f,.3,[m],-.3,e,e),C(a,t,c+.2,.16,.5,c/2,f,-.15),C(a,W("#2f6f74"),3.4,3.1,.06,l,0,-.9);let h=[],u=[];for(let g=0;g<12;g++)h.push([l-1.38+g*.25,.62,-.12,.035,1.2,.035]);for(let g=0;g<8;g++)u.push([l-1.25+g*.36,1.85,-.14,.13,.95,.02]);for(let g of[.1,1.2,1.42,2.35])h.push([l,g,-.12,2.9,.06,.06]);for(let g of[-1.46,0,1.46])h.push([l+g,1.15,-.12,.08,2.4,.08]);wt(a,new Wt(1,1,1),W("#8a7350"),h),wt(a,new Wt(1,1,1),E.plainWhite,u),ne(a,4.2,.62,ke("SHEHU ALIYU II HALL",'800 108px "Instrument Sans",sans-serif',"#2c4a46"),l,3.42,.02);let d=27,_=new Pt;_.position.z=-d/2-.4,a.add(_),C(_,e,c-.6,4.2,d,c/2,0,0),eo(a,E.redRoof,c,d,c/2,4.2,-d/2-.4)}let r=(a,c,l,f=1.2,m=1.3)=>{C(a,W("#4a3b30"),f+.14,m+.14,.06,c,l-.07,.02),C(a,E.glass,f,m,.05,c,l,.04);for(let h of[-.25,.25])C(a,W("#4a3b30"),.05,m,.03,c+h*f,l,.07)},o=(a,c,l,f,m,h=e,u=0)=>{let[d,_]=he(i,ot(...a,f),ot(...c,f));C(d,h,_,f,l-u,_/2,0,-(l+u)/2);let g=new be,p=[[-.9,0,-.9],[_+.9,0,-.9],[_+.9,0,l+.9],[-.9,0,l+.9],[l*.42,2.1,l/2],[_-l*.42,2.1,l/2]].map(([y,M,v])=>[y,M+f,-v]);return g.setAttribute("position",new Qt([[0,1,5],[0,5,4],[2,3,4],[2,4,5],[1,2,5],[3,0,4]].flat().flatMap(y=>p[y]),3)),g.setAttribute("uv",new Qt(new Float32Array(36),2)),g.computeVertexNormals(),Z(d,g,W(m,{roughness:.75,side:Se})),C(d,n,_+1.8,.14,l+1.8,_/2,f-.1,-l/2),[d,_]};{let[a,c]=o([1050,1149],[997.5,1119],12.5,6.2,"#c98f74",W("#d8d4c9",{map:Le("#ffffff","120,110,95",40,.1)})),l=(c-.5)/5;for(let u=0;u<5;u++){let d=.25+(u+.5)*l;C(a,W("#7a7f83"),l-.5,2.5,.06,d,0,.01);let _=ee(9,g=>[d-(l-.7)/2+g*(l-.7)/8,1.25,.05,.03,2.4,.03]);wt(a,new Wt(1,1,1),W("#5d6265"),_),r(a,d,4.1)}let f=[];for(let u=0;u<16;u++)f.push([c+.8,(u+1)*.1,-1-u*.3,1.3,(u+1)*.2,.32]);wt(a,new Wt(1,1,1),E.concrete,f),C(a,E.concrete,1.5,.2,3,c+.8,3,-7.2);let m=[];for(let u=0;u<16;u+=2)m.push([c+1.42,(u+1)*.2+.45,-1-u*.3,.04,.9,.04]);for(let u=0;u<6;u++)m.push([c+1.5,3.65,-5.9-u*.5,.04,.9,.04]);wt(a,new Wt(1,1,1),E.green,m);let h=C(a,E.green,.06,.06,5.7,c+1.42,2.65,-3.2);h.rotation.x=.588,C(a,E.green,.06,.06,2.8,c+1.5,4.08,-7.2)}{let[a,c]=ot(987,1128),l=new Pt,f=W("#8d3f35"),m=[];l.position.set(a,0,c),l.rotation.y=-.7,i.add(l);for(let h of[-1.1,1.1])for(let u of[-1.1,1.1])m.push([h,4,u,.12,8,.12]);for(let h of[2,4,6,8])for(let u of[-1.1,1.1])m.push([0,h,u,2.2,.08,.08],[u,h,0,.08,.08,2.2]);wt(l,new Wt(1,1,1),f,m),Z(l,new Et(1.15,1.15,2.1,22),E.dark,0,9.1,0),vi(l,E.dark,1.15,0,10.15,0,.3)}{let a=W("#dcc795",{map:Le("#ffffff","120,95,55",40,.1)}),c=W("#e9e3d4"),l=W("#c4584a",{roughness:.7}),f=1.7,m=3.15,[h,u]=o([985,1112],[921,1055],9.8,6.2,"#cf7a66",a,f),d=u/2,_=3.7,g=3.75,p=d+g-1.95,y=d+g+1.6,M=new we;M.moveTo(p,.02),M.lineTo(y,.02),M.lineTo(y,2.2),M.quadraticCurveTo(y,2.72,y-.55,2.72),M.lineTo(p+.35,2.72),M.quadraticCurveTo(p,2.72,p,2.4),M.closePath();let v=(R,A,P)=>{let L=new we;return L.moveTo(R-A,m+.16),L.lineTo(R+A,m+.16),L.lineTo(R+A,P),L.absarc(R,P,A,0,Math.PI,!1),L.closePath(),L};In(h,u,0,m,.3,[M],-.3,a,a),In(h,u,m,6.2,.3,[v(d-g,_/2,4.05),v(d,.95,4.75),v(d+g,_/2,4.05)],-.3,a,a),C(h,a,u,.2,f,d,m-.05,-f/2);for(let R of[.15,u-.15])C(h,a,.3,6.2,f,R,0,-f/2);C(h,c,u+.05,.14,.1,d,m-.02,.03);for(let R of[d-1.6,d+1.6])C(h,c,.3,6.2,.2,R,0,.08);let T=W("#c9cccd",{roughness:.45}),S=W("#ffffff",{map:oe(128,256,(R,A,P)=>{R.fillStyle="#e2d8bf",R.fillRect(0,0,A,P),R.strokeStyle="#6b5236",R.lineWidth=5;for(let L of[12,70])for(let[w,D]of[[14,130],[160,82]])R.strokeRect(L,w,46,D)},1)}),x=[];for(let[R,A]of[[d-g,_],[d,1.9],[d+g,_]]){for(let P of[m+.28,m+.95])x.push([R,P,-.12,A,.045,.045]);for(let P=0;P<=A/.16;P++)x.push([R-A/2+P*.16,m+.6,-.12,.022,.7,.022])}wt(h,new Wt(1,1,1),T,x),C(h,c,u-.6,.08,f-.3,d,5.98,-f/2-.1);for(let[R,A,P]of[[d-g,_/2,4.05],[d,.95,4.75],[d+g,_/2,4.05]]){Z(h,new Ze(A+.05,.07,6,28,Math.PI),c,R,P,.02);for(let L of[-1,1])C(h,c,.14,P-m-.1,.1,R+L*(A+.05),m+.1,.02)}{let R=new Pt,A=W("#c9b58a");R.position.z=-f,h.add(R);for(let P of[-1,0,1])C(R,A,P?_+.6:2.6,2.8,.02,d+P*g,m+.15,.01);for(let P of[-1,1])C(R,S,1,2.1,.07,d+P*g+P*.85,m+.15,.03),r(R,d+P*g-P*.7,m+.95,1.5,1.2),C(R,E.slot,.16,.3,.14,d+P*g+P*.18,m+1.45,.1);C(R,E.wood,.95,2.1,.07,d,m+.15,.03)}for(let R of[-1,1])for(let A of[7.3,10.6])r(h,d+R*A,4.15,1.25,1.3),r(h,d+R*A,.95,1.25,1.2);r(h,d-g,.95,1.5,1.2),C(h,c,1.1,2.3,.05,d+.65,.05,.02),C(h,S,.92,2.15,.06,d+.65,.1,.04);for(let R of[p-.06,y+.06])C(h,a,.12,m-.1,f,R,0,-f/2-.02);{let R=new Pt;R.position.z=-f,h.add(R),r(R,p+.95,.95,1.5,1.2),C(R,S,1,2.1,.07,y-.8,.05,.03);let A=[];for(let P=p+.05;P<y-1.4;P+=.18)A.push([P,.42,-.15,.03,.7,.03]);for(let P of[.1,.78])A.push([(p+y-1.35)/2,P,-.15,y-p-1.35,.04,.04]);wt(h,new Wt(1,1,1),T,A)}let b=(R,A,P,L=6.1)=>{let w=N=>{let U=new bt;return U.moveTo(-A/2-N,-N*.4),U.lineTo(A/2+N,-N*.4),U.lineTo(0,P+N),U.closePath(),U};Z(h,qt(w(.22),4.4),l,R,L+.12,-3.55),Z(h,qt(w(0),.12),a,R,L,.82);let D=Math.atan2(P,A/2),B=Math.hypot(P,A/2)+.3;for(let N of[-1,1]){let U=C(h,c,B,.16,.16,0,0,0);U.position.set(R+N*A/4,L+P/2+.1,.92),U.rotation.z=-N*D}};for(let R of[-1,1])b(d+R*g,4.6,1.75),b(d+R*8.9,3.4,1.15);{let R=new bt([[-1.5,5.6],[1.5,5.6],[1.62,7.75],[1.25,7.75],[1,6.75],[-1,6.75],[-1.25,7.75],[-1.62,7.75]].map(P=>new Mt(...P)));Z(h,qt(R,.35),a,d,0,.05);let A=new Pt;A.position.set(d,7.15,.46),A.rotation.z=Math.PI/4,h.add(A);for(let P of[-.42,-.14,.14,.42])C(A,E.plainWhite,1.05,.075,.05,0,P-.0375,0),C(A,E.plainWhite,.075,1.05,.05,P,-.525,.012);for(let P of[0,1,2,3])for(let L of[-.28,.28]){let w=Z(A,new Ze(.14,.036,6,14,Math.PI),E.plainWhite,0,0,0);w.rotation.z=P*Math.PI/2;let D=Math.cos(w.rotation.z),B=Math.sin(w.rotation.z);w.position.set(D*L-B*.52,B*L+D*.52,0)}}for(let R of[d-7.8,d+7.4])ne(h,3.3,.36,ke("ABDULLAHI GWANDU VILLA",'800 104px "Instrument Sans",sans-serif',"#3f3a26",1200,128),R,m+.36,.03);let I=Math.round(u/.6);for(let R of[0,1])wt(h,new Wt(.6,.2,.16),R?E.plainWhite:E.dark,ee(I,A=>[(A+.5)*.6,.1,1.75]).filter((A,P)=>P%2===R&&(A[0]<d-.3||A[0]>y)));Gi(h,ee(44,R=>[.6+R*(u-1.2)/43,.62,1.05,.5,.62,.48,R]).filter(R=>R[0]<d-.6||R[0]>y+.3))}{let a=[[824,984],[850,1012],[880,1036],[908,1062]].map(c=>ot(...c));a.slice(1).forEach((c,l)=>{let f=a[l],m=Math.hypot(c[0]-f[0],c[1]-f[1]),h=Math.atan2(f[1]-c[1],c[0]-f[0]);C(i,E.hedge,m,1.2,1.1,(f[0]+c[0])/2,0,(f[1]+c[1])/2,h);for(let u=0,d=Math.round(m/.6);u<d;u++){let _=(u+.5)/d;C(i,u%2?E.plainWhite:E.dark,m/d,.2,.18,f[0]+(c[0]-f[0])*_-Math.sin(h)*.9,0,f[1]+(c[1]-f[1])*_-Math.cos(h)*.9,h)}})}Gi(i,[[1050,1001,1],[1056,1004,.8],[1074,1009,.9],[1080,1010,.7],[1104,1012,.8],[1116,1014,.7],[1030,1006,1.1]].map(([a,c,l],f)=>{let[m,h]=ot(a,c);return[m,l*.7,h,l,l,l,f]}));{let[a,c]=ot(1200,946),l=[],f=34,m=11;for(let h=0;h<m;h++){let u=3.4*(1-h/m*.7),d=(h+.5)*f/m;for(let _ of[-1,1])for(let g of[-1,1])l.push([a+_*u/2,d,c+g*u/2,.14,f/m,.14]);for(let _ of[-1,1])l.push([a+_*u/2,d,c,.08,.08,u],[a,d,c+_*u/2,u,.08,.08])}wt(i,new Wt(1,1,1),W("#8c8f92"),l)}{let[a,c]=ot(1008,1106),l=new Pt;l.position.set(a,0,c),l.rotation.y=.9,i.add(l);let f=new bt;[[-1.5,.75],[1.4,.75],[1.55,1.2],[1.2,1.95],[.3,2.05],[-.4,1.7],[-1.35,1.75],[-1.65,1.25]].forEach((m,h)=>h?f.lineTo(...m):f.moveTo(...m)),Z(l,new pi(f,{depth:1.1,bevelThickness:.16,bevelSize:.12,bevelSegments:3}).translate(0,0,-.55),W("#23272d",{roughness:.8}));for(let[m,h]of[[-1.1,.55],[1.15,.45]])for(let u of[-.85,.85]){Z(l,new Ze(h,.04,8,28),E.plainWhite,m,h,u);let d=[];for(let _=0;_<6;_++)d.push(_);for(let _ of d){let g=C(l,E.plainWhite,h*1.9,.035,.035,m,h-.0175,u);g.rotation.z=_*Math.PI/6}}for(let m of[-.3,.3])C(l,E.plainWhite,2.6,.06,.06,-2.7,.62,m)}}function C3(i){let t=[[1142,776],[1258,823],[1218,935],[1110,915]].map(f=>ot(...f));Je(i,W("#9a5f50"),t,.06);let e=(f,m,h)=>[f[0]+(m[0]-f[0])*h,f[1]+(m[1]-f[1])*h],n=(f,m)=>e(e(t[0],t[1],f),e(t[3],t[2],f),m),s=(f,m,h,u,d,_)=>Je(i,f,[n(m,h),n(u,h),n(u,d),n(m,d)],_),r=W("#85827f"),o=W("#d9d4c8");for(let[f,m]of[[.14,.5],[.53,.89]]){s(o,.2,f,.83,m,.07);for(let[_,g]of[[.2,.33],[.33,.515],[.515,.7],[.7,.83]])s(r,_+.004,f+.006,g-.004,m-.006,.08);let h=n(.515,f-.01),u=n(.515,m+.01),d=Math.hypot(u[0]-h[0],u[1]-h[1]);C(i,E.dark,d,.95,.04,(h[0]+u[0])/2,.08,(h[1]+u[1])/2,Math.atan2(h[1]-u[1],u[0]-h[0]))}let a=new Fe({transparent:!0,alphaTest:.3,side:Se,roughness:.6,map:oe(64,64,f=>{f.strokeStyle="#8d9292",f.lineWidth=5,f.beginPath(),f.moveTo(0,0),f.lineTo(64,64),f.moveTo(64,0),f.lineTo(0,64),f.stroke()},2.4)});t.forEach((f,m)=>{let h=t[(m+1)%4],u=Math.hypot(h[0]-f[0],h[1]-f[1]),d=Math.atan2(f[1]-h[1],h[0]-f[0]),g=ne(i,u,3.6,a.clone(),(f[0]+h[0])/2,1.9,(f[1]+h[1])/2,d).geometry.attributes.uv;for(let p=0;p<g.count;p++)g.setXY(p,g.getX(p)*u,g.getY(p)*3.6);C(i,E.cream,u,1.1,.18,(f[0]+h[0])/2,0,(f[1]+h[1])/2,d);for(let p=0;p<=8;p++){let[y,M]=e(f,h,p/8);Z(i,new Et(.04,.04,3.9,6),E.greyRoof,y,1.95,M)}});let c=[],l=W("#8c8f92");for(let[f,m,h]of[[1630,1536,70],[1572,1601,48]]){let[u,d]=ot(f,m),_=Math.round(h/4);for(let g=0;g<_;g++){let p=2.6*(1-g/_*.75),y=(g+.5)*h/_;for(let M of[-1,1])for(let v of[-1,1])c.push([u+M*p/2,y,d+v*p/2,.16,h/_,.16]);for(let M of[-1,1])c.push([u+M*p/2,y,d,.1,.1,p],[u,y,d+M*p/2,p,.1,.1])}}wt(i,new Wt(1,1,1),l,c)}function Hc(i,t,e,n){let s={bay:"#92502f",black:"#2a2422",grey:"#cfc9c0"}[n],r=new Pt,o=W(s,{roughness:.42}),a=n,c=a==="grey"?W("#d8c9a4"):W("#17110f",{roughness:.5}),l=E.dark,f=(_,g,p=18)=>{let y=[],M=[];g.forEach(([S,x,b,I,R=0,A=0],P)=>{for(let L=0;L<=p;L++){let w=L/p*Math.PI*2,D=Math.cos(w)*I;if(y.push(A+Math.sin(w)*b,S+D*Math.cos(R),x-D*Math.sin(R)),P&&L<p){let B=P*(p+1)+L,N=B-p-1;M.push(N,N+1,B,B,N+1,B+1)}}});let v=new be;return v.setAttribute("position",new Qt(y,3)),v.setIndex(M),v.computeVertexNormals(),Z(r,v,_)},m=W(s,{roughness:.42,side:Se});f(m,[[1.16,-1.02,.02,.03],[1.18,-.98,.15,.2],[1.2,-.86,.25,.31],[1.21,-.66,.29,.35],[1.2,-.4,.28,.33],[1.16,-.1,.28,.33],[1.14,.2,.27,.34],[1.17,.46,.25,.36],[1.2,.64,.21,.3],[1.19,.78,.12,.2],[1.19,.83,.02,.05]]),f(m,[[1.3,.42,.16,.33,.5],[1.42,.62,.15,.28,.7],[1.58,.8,.115,.22,.8],[1.73,.94,.095,.18,.75],[1.83,1.06,.09,.155,.35],[1.83,1.16,.095,.15,-.25],[1.76,1.26,.09,.14,-.75],[1.65,1.36,.075,.115,-.95],[1.53,1.46,.06,.085,-1],[1.45,1.53,.06,.075,-1],[1.41,1.57,.035,.045,-1]]);let h=(_,g)=>f(m,g.map(([p,y,M,v])=>[p,y,M,v??M,-Math.PI/2,_]),12);for(let _ of[-.13,.13]){h(_,[[1.16,.56,.1,.15],[.95,.57,.08,.11],[.75,.58,.058,.07],[.54,.59,.055,.06],[.48,.59,.045],[.3,.585,.033,.04],[.16,.59,.04,.045],[.08,.62,.045,.05]]),h(_*1.15,[[1.2,-.7,.13,.23],[.98,-.7,.11,.19],[.8,-.76,.075,.11],[.62,-.86,.052,.08],[.52,-.87,.045,.055],[.32,-.82,.035,.042],[.16,-.8,.042,.046],[.08,-.77,.046,.05]]);for(let[g,p]of[[1,.64],[1.15,-.755]])Z(r,new Et(.05,.068,.09,12),l,_*g,.045,p)}for(let _ of[-.055,.055]){let g=Z(r,new pn(.035,.15,8),o,_,2.02,1.07);g.rotation.x=-.15,Z(r,new Ge(.02,10,8),l,_*1.55,1.77,1.23)}let u=[],d=new Et(.5,.18,1,5).translate(0,-.5,0);for(let _=0;_<46;_++){let g=_/45,p=1.6+g*.4-g*g*.02,y=.5+g*.6;for(let M of[-1,1])u.push([M*(.05+.02*Math.sin(_*2.3)),p+.02,y-(1-g)*.05,.07,(M>0?.5:.26)+.1*Math.sin(_*1.7),.045,_])}for(let _=0;_<6;_++)u.push([(_-2.5)*.02,1.99,1.16+_%2*.02,.03,.22,.03,_]);if(wt(r,d,c,u),f(W(a==="grey"?"#d8c9a4":"#17110f",{side:Se}),[[1.36,-.97,.03,.03,-1.2],[1.25,-1.06,.05,.05,-1.5],[1,-1.09,.075,.07,-1.57],[.7,-1.08,.085,.07,-1.57],[.42,-1.05,.06,.05,-1.57],[.3,-1.04,.01,.01,-1.57]],10),a==="black"){let _=Z(r,new Ge(.05,10,8),E.plainWhite,0,1.79,1.35);_.scale.set(.8,1.6,.5),_.rotation.x=-.9}if(a==="grey"){let _=W("#7b7572",{roughness:.5});for(let g=0;g<26;g++){let p=(g%2?1:-1)*(.75+dt()*.9),y=-.8+dt()*1.3;Z(r,new Ge(1,8,6),_,Math.sin(p)*.265,1.17+Math.cos(p)*.31,y).scale.set(.035+Math.abs(Math.cos(p))*.05,.04+dt()*.07,.05+dt()*.08)}}if(a==="bay"){let _=Z(r,new Ze(.2,.012,6,28),E.plainWhite,0,1.52,.78);_.scale.set(.66,1.18,1),_.rotation.x=-.75}return r.position.set(t,.12,e),i.add(r),r}var P3=(()=>{let i={};return t=>i[t]??=(()=>{let e=new Ge(1,t*6,14,0,Math.PI*2,0,Math.PI/2),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getZ(s),a=Math.atan2(o,r),c=.93+.07*Math.abs(Math.cos(a*t/2));n.setX(s,r*c),n.setZ(s,o*c)}return e.computeVertexNormals(),e})()})(),vu=(i,t,e,n,s,r,o=14,a=1)=>{let c=Z(i,P3(o),t,n,s,r);return c.scale.set(e,e*a,e),c},Mu=(i,t,e,n,s=1)=>{Z(i,new Et(.06*s,.14*s,2.4*s,8),E.gold,t,e+1.1*s,n);for(let[o,a]of[[.35,.34],[.95,.26],[1.45,.18]])Z(i,new Ge(a*s,12,8),E.gold,t,e+o*s,n);let r=Z(i,new Ze(.34*s,.065*s,8,20,Math.PI*1.55),E.gold,t,e+2.6*s,n);r.rotation.z=Math.PI*.72},Su=(i,t,e,n,s,r)=>{let o=Ln.cap??=W("#ffffff",{roughness:.6,alphaTest:.5,map:oe(1536,256,(c,l,f)=>{c.fillStyle="#5d5557",c.fillRect(0,0,l,f*.6);for(let m=0;m<12;m++){let h=(u,d)=>[(m+.5+u/2)*l/12,d*f];c.beginPath(),c.moveTo(...h(-1,.59)),c.quadraticCurveTo(...h(-.3,.6),...h(-.26,.73)),c.quadraticCurveTo(...h(-.62,.72),...h(-.52,.83)),c.quadraticCurveTo(...h(-.2,.82),...h(0,.98)),c.quadraticCurveTo(...h(.2,.82),...h(.52,.83)),c.quadraticCurveTo(...h(.62,.72),...h(.26,.73)),c.quadraticCurveTo(...h(.3,.6),...h(1,.59)),c.closePath(),c.fill()}})}),a=Z(i,new Ge(t*1.008,72,10,0,Math.PI*2,0,.6),o,e,n,s);a.scale.y=r,a.castShadow=!1},dl=(i,t,e,n,s,r=.42,o=11,a=0,c=!0,l=E.whitewash)=>{let f=new Pt;f.position.set(t,a,e),i.add(f);let m=[l,E.brick];for(let h=0;h<o;h++){let u=Math.PI*(h+.5)/o,d=C(f,m[h%2],r,Math.PI*(n+r/2)/o*1.02,.14,Math.cos(u)*(n+r/2),0,0);d.position.y=s+Math.sin(u)*(n+r/2),d.rotation.z=u}if(c){let h=Math.round(s/.55);for(let u of[-1,1])for(let d=0;d<h;d++)C(f,m[(h-d+1)%2],r,s/h*1.01,.14,u*(n+r/2),d*s/h,0)}},Zs=(i,t,e,n=0)=>{let s=new we;return s.moveTo(i-t,n),s.lineTo(i+t,n),s.lineTo(i+t,e),s.absarc(i,e,t,0,Math.PI,!1),s.closePath(),s},rs=(i,t,e,n,s,r,o,a=E.cream)=>{let c=new bt;return c.moveTo(-t/2,0),c.lineTo(t/2,0),c.lineTo(t/2,e),c.lineTo(-t/2,e),c.closePath(),c.holes=s,Z(i,qt(c,n),[o,a],0,0,r)};function I3(i,t,e){let n=new Pt,s=(l,f,m,h,u)=>Z(n,new Et(m,f,h,8).rotateY(Math.PI/8),l,0,u+h/2,0),r=Ln.shaft??=W("#ffffff",{map:oe(128,256,(l,f,m)=>{l.fillStyle="#e0cba8",l.fillRect(0,0,f,m),l.strokeStyle="rgba(120,98,72,.4)",l.lineWidth=1.5;for(let h=0;h<8;h++)l.strokeRect(-4,h*32,f+8,32),l.beginPath(),l.moveTo(h%2?40:88,h*32),l.lineTo(h%2?40:88,h*32+32),l.stroke()},[8,3])});{let l=new bt,f=t>0?-2.2:-2;l.moveTo(f,0),l.lineTo(f+4.2,0),l.lineTo(f+4.2,4.9),l.lineTo(f,4.9),l.closePath(),Z(n,qt(l,4.2),kn(),0,0,e>0?-2.2:-2)}s(E.cream,2.46,2.46,.5,5.48),s(E.brick,2.46,2.56,.1,5.95),s(E.brick,2.56,2.56,.15,6.05),s(E.brick,2.56,2.47,.1,6.2),s(E.cream,2.46,2.45,.08,6.3),s(E.cream,2.41,2.4,.08,6.37);let o=(l,f,m,h,u,d)=>{let _=new bt;return _.moveTo(-m,0),_.lineTo(m,0),_.lineTo(h,u),_.lineTo(-h,u),_.closePath(),Z(l,qt(_,d),f,0,0,0)};s(E.cream,2.35,1.85,2,6.4),s(r,1.85,1.72,1.6,8.4);for(let l=0;l<8;l++){let f=new Pt;f.rotation.y=l*Math.PI/4,n.add(f);for(let[m,h,u,d,_,g]of[[E.brick,.4,.29,1.4,6.72,0],[E.trim,.17,.09,.95,6.93,.03]]){let p=o(f,m,h,u,d,.08);p.position.set(0,_,(2.35-(_-6.4)*.25)*.924-.04+g),p.rotation.x=-.227}}s(E.brick,1.85,1.85,.2,10);let a=Ln.rail??=W("#ffffff",{side:Se,alphaTest:.5,map:oe(256,192,(l,f,m)=>{l.strokeStyle="#dcc6a0",l.lineWidth=13,l.strokeRect(6,6,f-12,m-12),l.lineWidth=8;for(let h of[46,128,210])for(let u of[52,140])for(let d of[0,Math.PI/4])l.save(),l.translate(h,u),l.rotate(d),l.strokeRect(-25,-25,50,50),l.restore();for(let h of[87,169])l.beginPath(),l.arc(h,96,22,0,7),l.stroke()},[8,1])}),c=(l,f)=>{s(E.brick,f+.07,f+.07,.16,l),s(E.cream,f,f*1.38,1.7,l+.16),s(E.brick,f*1.42,f*1.62,.3,l+1.86),s(E.cream,f*1.5,f*1.7,.22,l+2.16),s(E.brick,f*1.74,f*1.74,.5,l+2.38);{let m=Z(n,new Et(f*1.63,f*1.63,.9,8,1,!0).rotateY(Math.PI/8),a,0,l+3.37,0);m.castShadow=!1}C(n,E.dark,.42,1.15,.2,0,l+2.9,f*.86);for(let m=0;m<8;m++){let h=m*Math.PI/4,u=new Pt;u.rotation.y=h,n.add(u);for(let[_,g,p,y,M,v]of[[E.brick,.25,.35,1.05,.46,0],[E.cream,.1,.17,.72,.62,.03]]){let T=Math.atan2(f*.38*.924,1.7),S=o(u,_,g,p,y,.08);S.position.set(0,l+M,(f+f*.38*(M-.16)/1.7)*.924-.04+v),S.rotation.x=T}let d=h+Math.PI/8;C(n,E.brick,.2,1.05,.2,Math.sin(d)*f*1.66,l+2.88,Math.cos(d)*f*1.66)}};s(r,1.62,1.5,10.6,10.1),c(20.7,1.5),s(r,1.38,1.26,11.9,24.1),c(35.95,1.26),s(E.cream,.98,.95,2.3,39.35),s(E.brick,1.2,1.2,.22,41.6),Z(n,new pn(1.08,5.8,8).rotateY(Math.PI/8),E.gold,0,44.7,0),Z(n,new Et(.03,.03,.9),E.gold,0,47.8,0);for(let[l,f,m]of[[11.4,8,1.5],[26,8.4,1.27]])for(let h=0;h<4;h++){let u=new Pt;u.rotation.y=h*Math.PI/2,n.add(u),C(u,E.brick,.56,f+.3,.1,0,l-.15,m*.985);for(let d of[.33,.66])C(u,E.trim,.32,.05,.1,0,l+f*d,m*.985+.04);C(u,E.dark,.32,f,.1,0,l,m*.985+.03)}n.position.set(t,0,e),i.add(n)}var jr=(i,t,e,n,s,r)=>{let o=new bt,a=e-n;return[[-a,-e],[a,-e],[e,-a],[e,a],[a,e],[-a,e],[-e,a],[-e,-a]].forEach((c,l)=>l?o.lineTo(...c):o.moveTo(...c)),o.closePath(),Z(i,qt(o,r).rotateX(-Math.PI/2),t,0,s,0)},al=(i,t,e,n,s,r=E.brick)=>{let o=s-n;jr(i,r,t-.3,e,n,o*.3),jr(i,r,t-.12,e,n+o*.3,o*.45),jr(i,r,t,e,n+o*.75,o*.22),jr(i,E.cream,t-.1,e,s-.02,.02)},kn=()=>Ln.ashlar??=zn(new Fe({roughness:.85,map:oe(256,256,(i,t)=>{for(let e=0;e<4;e++)for(let n=-1;n<3;n++)i.fillStyle=["#dfd3b3","#d9ccab","#e2d7b9","#dccfb0"][(n+4+e*3)%4],i.fillRect(n*128+e%2*64,e*64,128,64);i.strokeStyle="rgba(120,98,72,.55)",i.lineWidth=2;for(let e=0;e<4;e++){i.strokeRect(-9,e*64,t+18,64);for(let n=0;n<3;n++)i.beginPath(),i.moveTo(n*128+e%2*64,e*64),i.lineTo(n*128+e%2*64,e*64+64),i.stroke()}},[.56,.56])}),"stone");function L3(i){let t=new Pt,e=new Fe({roughness:.85,map:oe(512,512,(N,U)=>{let G=U/2;N.fillStyle="#a9653a",N.fillRect(0,0,U,U),N.lineJoin="miter";let O=(z,X,$,H)=>{N.strokeStyle=$,N.lineWidth=H*G;for(let Q=-1;Q<3;Q++)for(let ht=-1;ht<3;ht++){let vt=Q*G+z,mt=ht*G+X,St=(Q+ht)%2?-1:1,Ht=.195*G;N.strokeRect(vt-Ht,mt-Ht,Ht*2,Ht*2);for(let yt of[0,1]){N.beginPath();for(let[tt,lt]of[[.2,.2],[.36,.2],[.5,-.01],[.64,.2],[.8,.2]])yt?N.lineTo(vt+lt*St*G,mt+tt*G):N.lineTo(vt+tt*G,mt+lt*St*G);N.stroke()}}};O(3,7,"#6b3a1c",.15),O(0,0,"#f0e0b4",.15),O(0,0,"#cfba8a",.018)},2.2)}),n=W("#b98068",{roughness:.8}),s=W("#b9b4a8",{roughness:.5}),r=W("#7a6a58"),o=zn(W("#4a2c1b",{roughness:.5}),"wood"),a=W("#84745f"),c=W("#c4a67a",{roughness:.7}),l=W("#4a3628"),f=W("#6b3f2e",{roughness:.7}),m=W("#dcc47c",{roughness:.7}),h=W("#b9a98a",{roughness:.4}),u=W("#ffffff",{roughness:.6,map:oe(256,128,(N,U,G)=>{for(let O=0;O<12;O++)for(let z=0;z<4;z++)N.fillStyle=(O+z)%2?["#b08d76","#a47c64","#bd9d86"][(O*5+z)%3]:["#e0d3bf","#d6c7b1"][(O+z*3)%2],N.fillRect(O*U/12,z*G/4,U/12-1,G/4-1)})}),d=(N,U,G,O)=>{Z(N,new Et(.17,.1,.34,6),h,U,G,O);for(let z=0;z<6;z++){let X=z*Math.PI/3,$=C(N,E.dark,.022,.36,.022,U+Math.sin(X)*.14,G-.18,O+Math.cos(X)*.14);$.castShadow=!1}Z(N,new pn(.2,.26,6),E.dark,U,G+.3,O),Z(N,new pn(.11,.16,6).rotateX(Math.PI),E.dark,U,G-.24,O)},_=new be;{let N=[];for(let U=0;U<34;U++){let G=U*2.4,O=Math.cos(G),z=Math.sin(G),X=1.15-U/34*1.05,$=(Q,ht,vt)=>[O*Q-z*vt,ht,z*Q+O*vt],H=Q=>[1.05*Q,X*Q-.75*Q*Q*(.5+X*.5)];for(let Q=0;Q<16;Q++){let ht=(Q+1.5)/17.5,[vt,mt]=H(ht),[St,Ht]=H(Math.min(1,ht+.045)),yt=.17*Math.sin(Math.PI*(ht*.85+.1));for(let tt of[-1,1])N.push(...$(vt,mt,0),...$(St,Ht,0),...$(vt+.09,mt+.03,tt*yt))}}_.setAttribute("position",new Qt(N,3)),_.computeVertexNormals()}let g=i("takbir.webp"),p=W("#ffffff",{map:Le("#b56136","90,40,20",0,.1)}),y={south:i("south.webp"),west:i("west.webp"),westRight:i("west-right.webp"),southRight:i("south-right.webp"),southLeft:i("south-left.webp"),northRight:i("north-right.webp"),north:i("north.webp"),northLeft:i("north-left.webp"),east:i("east.webp"),eastFlank:i("east-flank.webp"),eastFlankLeft:i("east-flank-left.webp"),eastRight:i("east-right.webp"),eastLeft:i("east-left.webp")},M=kn(),v=new Fe({roughness:.7,map:oe(128,64,(N,U,G)=>{for(let O=0;O<8;O++)for(let z=0;z<4;z++)N.fillStyle=["#b9a68d","#a38d74","#cdbda4","#93806b"][(O*3+z*5+O*z%3)%4],N.fillRect(O*16,z*16,15,15)},[6,1])}),T=new Fe({color:"#ffffff",metalness:.32,roughness:.34,emissive:"#5a3600",emissiveIntensity:.25,map:oe(1024,256,(N,U,G)=>{N.fillStyle="#e0a838",N.fillRect(0,0,U,G);for(let O=0;O<64;O++)for(let z=0;z<14;z++)N.fillStyle=`rgba(${dt()>.5?"255,225,140":"120,70,0"},${dt()*.14})`,N.fillRect(O*16,z*18.3,16,18.3);N.strokeStyle="rgba(110,66,8,.2)",N.lineWidth=1;for(let O=0;O<64;O++)N.beginPath(),N.moveTo(O*16,0),N.lineTo(O*16,G),N.stroke();for(let O=0;O<14;O++)N.beginPath(),N.moveTo(0,O*18.3),N.lineTo(U,O*18.3),N.stroke()})});C(t,E.path,58,.3,58,0,0,0);let S=(N,U,G,O,z,X,$)=>{let H=new bt;H.moveTo(-U/2,0),H.lineTo(U/2,0),H.lineTo(U/2,G),H.lineTo(-U/2,G),H.closePath();let Q=Z(N,qt(H,O),M,z,X,$-O/2),ht=Q.geometry.attributes.uv,vt=Q.geometry.attributes.normal;for(let mt=0;mt<ht.count;mt++)Math.abs(vt.getX(mt))>.9&&ht.setXY(mt,ht.getY(mt),ht.getX(mt));return Q},x=23.9,b=5.55,I=19.9,R=7.48,A=16.4,P=9.47,L=8.7,w=16.13,D=20.9;C(t,M,D*2,b-1,D*2,0,.2,0);{let N=new Pt;N.scale.x=(x+.35)/x,N.position.x=.35,t.add(N),C(N,E.trim,x*2-.9,.25,x*2-.9,0,4.72,0),al(N,x,.01,4.85,b)}C(t,E.cream,I*2-.7,R-b,I*2-.7,0,b-.3,0),al(t,I,.01,6.86,R,E.trim),jr(t,M,A-.35,2.6,R-.3,P-R),al(t,A,2.7,8.84,P);{let N=L-.45,U=N-1.9,G=P,O=15.35,z=[],X=[],$=(...Q)=>Q.forEach(([ht,vt,mt])=>{z.push(ht,vt,mt),X.push(ht+mt,vt)});for(let Q=0;Q<4;Q++){let ht=Q*Math.PI/2,vt=(mt,St,Ht)=>[mt*Math.round(Math.cos(ht))+Ht*Math.round(Math.sin(ht)),St,Ht*Math.round(Math.cos(ht))-mt*Math.round(Math.sin(ht))];$(vt(-N,G,N),vt(N,G,N),vt(U,O,N)),$(vt(-N,G,N),vt(U,O,N),vt(-U,O,N)),$(vt(N,G,N),vt(N,O,U),vt(U,O,N))}let H=new be;H.setAttribute("position",new Qt(z,3)),H.setAttribute("uv",new Qt(X,2)),H.computeVertexNormals(),Z(t,H,M,0,0,0)}al(t,L,2.1,15.24,w);for(let N=0;N<4;N++){let U=new Pt;U.rotation.y=N*Math.PI/2,t.add(U);let G=x+(N===1?.13:-.45);if(N!==1)for(let tt of[-1,1]){let lt=new bt;lt.moveTo(-5.75,0),lt.lineTo(5.75,0),lt.lineTo(5.75,4.5),lt.lineTo(-5.75,4.5),lt.closePath(),lt.holes=ee(4,j=>Zs((j-1.5)*1.99,.8,3.12,.6)),Z(U,qt(lt,.4),M,tt*13.7,.35,G-.28),C(U,E.pink,11.4,.3,G-D,tt*13.7,.2,(G+D)/2),S(U,.4,4.4,3,tt*8.1,.3,22.3),C(U,a,11.3,4.25,.04,tt*13.7,.5,D+.02),C(U,a,.04,4.25,2.1,tt*8.33,.5,22),C(U,a,11.3,.04,2.2,tt*13.7,4.68,22.05);for(let j=0;j<4;j++){let et=tt*(10.71+j*1.99),rt=D+.03;if(dl(U,et,G+.12,.76,2.52,.23,9,.95,!0,E.trim),j){C(U,E.brick,1.02,2.65,.1,et,.95,rt),C(U,E.slot,.68,2.3,.06,et,1.1,rt+.05);for(let ft of[1.85,2.6])C(U,E.dark,.68,.05,.05,et,ft,rt+.08);C(U,E.brick,1.25,.22,.16,et,3.5,rt+.02)}else C(U,E.brick,1.5,3.2,.1,et,.5,rt),C(U,o,1.2,2.95,.08,et,.5,rt+.04),C(U,E.dark,.03,2.4,.04,et,.5,rt+.09),ne(U,1.1,.45,e,et,3.15,rt+.1)}d(U,tt*14.69,3.35,22.2),C(U,E.dark,.03,.95,.03,tt*14.69,3.8,22.2)}for(let tt of[-1,1])for(let lt=0;lt<3;lt++)vu(U,E.copper,1.55,tt*(9.65+lt*3.7),b-.15,21.9,14,.83),vu(U,E.copper,1.58,tt*(8+lt*3.58),R-.15,16.5,14,.81);let O=N===1?27.5:26.46,z=16.32,X=9.58,$=[[-4.82,.77,3.55],[-2.63,.77,3.55],[0,1.21,5.05],[2.63,.77,3.55],[4.82,.77,3.55]];N!==1&&rs(U,z,9.1,.5,$.map(tt=>Zs(...tt)),O-.5,M,E.cream);let H=(tt,lt,j,et,rt=[])=>{let ft=new bt;ft.moveTo(tt,j),ft.lineTo(lt,j),ft.lineTo(lt,et),ft.lineTo(tt,et),ft.closePath(),ft.holes=rt;let gt=Z(U,new Pe(ft),e,0,0,O+.03);gt.castShadow=!1},Q=(tt,lt,j,et)=>C(U,E.trim,j,et,.1,tt,lt,O+.02),ht=(tt,lt,j,et)=>{Q((tt+lt)/2,et-.12,lt-tt,.12),Q(tt+.06,j,.12,et-j),Q(lt-.06,j,.12,et-j)};if(N!==1){for(let tt of[-1,1]){let[lt,j]=tt<0?[-8.04,-6]:[6,8.04];H(lt+.12,j-.12,.72,6.86),ht(lt,j,.6,6.98),Q((lt+j)/2,.6,j-lt,.12),ne(U,j-lt,.34,v,(lt+j)/2,.44,O+.06)}{let tt=new bt,lt=5.7,j=6.86;tt.moveTo(-lt,3.6);for(let[rt,ft,gt]of $){let kt=ft+.42;tt.lineTo(Math.max(rt-kt,-lt),gt);for(let At=0;At<=14;At++){let Zt=Math.PI*(1-At/14);tt.lineTo(mn.clamp(rt+Math.cos(Zt)*kt,-lt,lt),gt+Math.sin(Zt)*kt)}}tt.lineTo(lt,3.6),tt.lineTo(lt,j),tt.lineTo(-lt,j),tt.closePath();let et=Z(U,new Pe(tt),e,0,0,O+.03);et.castShadow=!1,ht(-5.82,5.82,3.55,6.98)}for(let[tt,lt,j]of $){dl(U,tt,O+.06,lt,j-.35,.3,lt>1?11:7,.35,!0,E.trim);let et=Z(U,new Ze(lt+.37,.06,6,28,Math.PI),E.trim,tt,j,O+.05);et.castShadow=!1}{let tt=Z(U,new Et(.28,.28,.12,16).rotateX(Math.PI/2),E.brick,0,6.87,O+.1);tt.castShadow=!1}C(U,r,z-1,6.4,.1,0,.3,O-2.94);for(let tt of[-2.63,0,2.63])C(U,o,tt?1.5:2,tt?3.3:4.2,.08,tt,.35,O-2.86),ne(U,tt?1.2:1.6,.55,E.slot,tt,tt?3.2:4.05,O-2.8),C(U,E.slot,.04,tt?2.5:3.3,.03,tt,.4,O-2.81)}let vt=(tt,lt,j,et,rt)=>{let ft=new Pt;ft.position.set(j,0,et),ft.rotation.y=rt,U.add(ft),C(ft,E.trim,lt,1.36,.08,0,7.54,0),ne(ft,lt-.26,1.1,tt,0,8.22,.05);let gt=Z(ft,new Et(.12,.12,lt+.2,8).rotateZ(Math.PI/2),E.brick,0,7.14,.03);gt.castShadow=!1},mt=["south","east","north","west"][N];if(N!==1)vt(y[mt]||p,16.14,0,O+.03,0);else{let tt=O+.9,lt=(et,rt,ft,gt,kt,At)=>{S(U,et,rt,ft,gt,kt,At)};lt(z,9.1,.5,0,0,O-.25),lt(8.5,9.1,1.2,0,0,O+.27);let j=(et,rt,ft,gt=.75,kt=6.82)=>{let At=new bt;At.moveTo(et,gt),At.lineTo(rt,gt),At.lineTo(rt,kt),At.lineTo(et,kt),At.closePath();let Zt=Z(U,new Pe(At),e,0,0,ft+.03);Zt.castShadow=!1;for(let $t of[et,rt])C(U,E.trim,.12,kt-gt+.18,.1,$t,gt-.08,ft+.02);for(let $t of[gt-.12,kt-.02])C(U,E.trim,rt-et+.12,.12,.1,(et+rt)/2,$t,ft+.02)};for(let et of[-1,1]){let[rt,ft]=et<0?[-8.04,-4.37]:[4.37,8.04];j(rt,ft,O),vt(et>0?y.eastFlank:y.eastFlankLeft,3.8,et*6.2,O+.03,0),j(...et<0?[-4.09,-2.82]:[2.82,4.09],tt-.03,1.76)}j(-4.09,4.09,tt-.03,.4,1.44),vt(y.east,8.4,0,tt,0);for(let et of[-1,1]){let rt=new bt;rt.moveTo(-.23,.75),rt.lineTo(.23,.75),rt.lineTo(.23,6.82),rt.lineTo(-.23,6.82),rt.closePath();let ft=et*4.26,gt=O+.43,kt=Z(U,new Pe(rt),e,ft+et*.02,0,gt,et*Math.PI/2);kt.castShadow=!1;for(let Zt of[-.28,.28])C(U,E.trim,.05,6.3,.1,ft,.64,gt+Zt);for(let Zt of[.63,6.8])C(U,E.trim,.05,.12,.62,ft,Zt,gt);C(U,E.trim,.06,1.36,.68,ft,7.54,gt);let At=new bt;At.moveTo(-.23,7.67),At.lineTo(.23,7.67),At.lineTo(.23,8.77),At.lineTo(-.23,8.77),At.closePath(),Z(U,new Pe(At),e,ft+et*.04,0,gt,et*Math.PI/2).castShadow=!1,C(U,E.brick,.14,.2,.88,ft,7.04,gt)}ne(U,4.9,5.07,g,0,4.24,tt+.03);for(let et of[-2.51,2.51])C(U,E.trim,.14,5.22,.1,et,1.64,tt);for(let et of[1.62,6.8])C(U,E.trim,5.16,.12,.1,0,et,tt);for(let[et,rt,ft]of[[.06,9.03,.2],[.22,9.21,.26],[.35,9.45,.19]])C(U,E.brick,8.5+et*2,ft,1.8,0,rt,tt-.9+et);for(let et of[-1,1]){S(U,4.42,4.7,4.6,et*21.4,.2,G-2.18),S(U,11.4,4.45,2.6,et*13.7,.35,G-1.18);for(let[rt,ft]of[[9.35,1.05],[10.85,.62],[12.8,.62],[14.4,.62],[16.4,.62],[18.05,.62]]){let gt=ft>1,kt=2.95,At=gt?.45:.6;if(C(U,n,ft+.42,kt+.05,.07,et*rt,At,G+.13),C(U,n,ft+.75,.36,.1,et*rt,At+kt,G+.14),C(U,gt?E.dark:E.slot,ft,kt,.06,et*rt,At,G+.15),gt)for(let Zt of[-1,1])for(let $t=0;$t<4;$t++)Z(U,new Ge(.1,8,6),E.dark,et*rt+Zt*.26,At+.5+$t*.68,G+.18).scale.set(.8,1.6,.35);else{for(let Zt of[-1,1])C(U,s,.045,kt,.05,et*rt+Zt*(ft/2-.02),At,G+.17);for(let Zt=0;Zt<5;Zt++)C(U,s,ft,.05,.05,et*rt,At+Zt*(kt-.05)/4,G+.17);for(let Zt=0;Zt<4;Zt++){let $t=Z(U,new Ze(.17,.018,4,8),r,et*rt,At+.37+Zt*kt/4,G+.18);$t.castShadow=!1}}}et>0&&(ne(U,1.35,.2,ke("\u0645\u0643\u062A\u0628 \u0627\u0644\u0625\u0645\u0627\u0645 \u0627\u0644\u062C\u0627\u0645\u0639",'700 112px "Geeza Pro","Noto Naskh Arabic",serif',"#23201d",1024,150),9.35,4.22,G+.16),ne(U,1.35,.17,ke("OFFICE OF THE CHIEF IMAM",'800 76px "Instrument Sans",sans-serif',"#23201d",1024,120),9.35,4.02,G+.16))}}for(let tt of[-1,1]){let lt=new bt;lt.moveTo(-4.35,0),lt.lineTo(4.35,0),lt.lineTo(4.35,9.1),lt.lineTo(-4.35,9.1),lt.closePath();let j=Z(U,qt(lt,.4),M,tt*(z/2-.4),0,O-4.35,tt*Math.PI/2);vt(y[mt+(tt>0?"Right":"Left")]||p,8.5,tt*(z/2+.03),O-4.35,tt*Math.PI/2)}if(N===1)for(let[tt,lt]of[[1,O-1.5],[-1,O-2.1]]){C(U,n,.08,3,1.04,tt*(z/2+.02),.6,lt),C(U,n,.12,.34,1.35,tt*(z/2+.03),3.6,lt),C(U,E.slot,.06,2.95,.62,tt*(z/2+.06),.6,lt);for(let j=0;j<5;j++)C(U,s,.06,.05,.62,tt*(z/2+.08),.6+j*.725,lt)}C(U,E.cream,z-.4,.3,8.7,0,X-.4,O-4.4),C(U,M,z-.6,3.6,.3,0,5.6,O-8.55);for(let[tt,lt,j]of[[.06,9.03,.18],[.22,9.21,.24],[.35,9.45,.13]]){C(U,E.brick,z+tt*2,j,.6,0,lt,O-.3+tt);for(let et of[-1,1])C(U,E.brick,.6,j,8.7,et*(z/2-.3+tt),lt,O-4.35)}let St=O-(N===1?4.2:3.6),Ht=Z(U,new Ge(2.81,36,20,0,Math.PI*2,0,Math.PI*.55),T,0,X+.42,St);if(Ht.scale.y=1.185,Su(U,2.81,0,X+.42,St,1.185),Mu(U,0,13.2,St,.77),N!==1)for(let tt=0;tt<3;tt++)C(U,c,12,.14,2.1-tt*.42,0,.12+tt*.14,O+1-tt*.21);if(N===3)for(let tt of[-1,1]){C(U,u,2.2,.62,1.5,tt*7.15,.28,O+.85),C(U,E.dark,1.9,.02,1.2,tt*7.15,.9,O+.85);let lt=8.9,j=18.9,et=24,rt=27.2,ft=[],gt=[];C(U,l,j-lt,.1,rt-et,tt*(lt+j)/2,.28,(et+rt)/2);let kt=($t,de,J,Oe)=>{let pe=Math.hypot(J-$t,Oe-de),Ae=Math.round(pe/.29),It=Math.atan2(de-Oe,J-$t);for(let Xt=0;Xt<=Ae;Xt++)gt.push([$t+(J-$t)*Xt/Ae,.88,de+(Oe-de)*Xt/Ae]);for(let Xt of[.62,1.2])ft.push([($t+J)/2,Xt,(de+Oe)/2,pe,1,1,It]);let Ne=Math.round(pe);for(let Xt=0;Xt<Ne;Xt++)C(U,Xt%2?m:f,pe/Ne*.99,.26,.24,$t+(J-$t)*(Xt+.5)/Ne,.26,de+(Oe-de)*(Xt+.5)/Ne,It)};kt(tt*lt,rt,tt*j,rt),kt(tt*lt,et,tt*lt,rt),kt(tt*j,et,tt*j,rt),wt(U,new Wt(.05,1.15,.05),E.dark,gt),wt(U,new Wt(1,.045,.045),E.dark,ft);for(let $t of[.75,-.75]){let de=C(U,E.dark,1.35,.045,.045,tt*(lt+1.4),.88,rt+.04);de.rotation.z=$t}Gi(U,ee(5,$t=>[tt*(lt+2.6+$t*1.75),.95,25.5+$t%2*.5,.72+$t*7%4*.09]));let At=tt*(lt+.95),Zt=25.1;Z(U,new Et(.045,.06,2.7,10),E.dark,At,1.6,Zt),Z(U,new Et(.12,.2,.5,10),E.dark,At,.5,Zt),C(U,E.dark,.7,.05,.05,At,2.85,Zt);for(let $t of[-1,1])d(U,At+$t*.34,3.2,Zt)}for(let tt of N===0?[-1]:[]){let lt=ee(4,j=>[tt*(10.71+j*1.99),25.9]);C(U,E.pink,10,.02,.9,tt*13.7,.3,24.3);for(let[j,et]of lt){for(let[rt,ft,gt,kt]of[[0,.6,1.36,.16],[0,-.6,1.36,.16],[.6,0,.16,1.1],[-.6,0,.16,1.1]])C(U,f,gt,.2,kt,j+rt,.3,et+ft);C(U,l,1.1,.06,1.1,j,.3,et)}wt(U,new Et(.15,.2,.6,9),E.trunk,lt.map(([j,et])=>[j,.6,et])),wt(U,_,W("#4d7a38",{side:Se}),lt.map(([j,et],rt)=>[j,.9,et,1.3,1.45,1.3,rt*1.3]))}let yt=Z(U,new Et(7.25,7.25,.75,48),E.cream,0,P+.3,8.7);yt.castShadow=!1,Z(U,new Et(7.5,7.35,.4,48),E.trim,0,P+.85,8.7);for(let tt=0;tt<13;tt++){let lt=(tt-6)*.235,j=C(U,E.brick,.5,.5,.1,Math.sin(lt)*7.25,P+.08,8.7+Math.cos(lt)*7.25);j.rotation.y=lt}vi(U,E.lead,7.4,0,P+1.05,8.9,.67),vi(U,E.lead,2.8,10.85,P,10.85,1.04)}D3(t);for(let N of[-1,1])for(let U of[-1,1])I3(t,N*21.6,U*21.6);for(let N of[-1,1])for(let U of[-1,1])Z(t,new Et(1.46,1.46,.95,24),E.lead,N*5.65,w+.48,U*5.65),vi(t,E.lead,1.46,N*5.65,w+.95,U*5.65,1.03);Z(t,new Et(5.55,5.75,1.4,48),E.brick,0,w+.7,0),wt(t,new Wt(.34,.7,.2),E.cream,ee(40,N=>{let U=N/40*Math.PI*2;return[Math.sin(U)*5.66,w+.95,Math.cos(U)*5.66,1,1,1,U]})),Z(t,new Et(5.95,5.6,.45,48),E.brick,0,w+1.6,0),Z(t,new Et(5.7,5.95,.4,48),E.brick,0,w+2,0);let B=Z(t,new Ge(5.5,64,28,0,Math.PI*2,0,Math.PI*.55),T,0,w+3,0);return B.scale.y=1.11,Su(t,5.5,0,w+3,0,1.11),Mu(t,0,25.1,0,1.48),t}function D3(i){let t=[],e=[],n=[],s=[],r=[],o=W("#4a3628"),a=W("#ddd8cc",{roughness:.6}),c=(h,u,d,_,g=.08)=>{let p=Math.hypot(d-h,_-u),y=Math.round(p/.75),M=Math.atan2(u-_,d-h);for(let v=0;v<y;v++)(v%2?e:t).push([h+(d-h)*(v+.5)/y,g,u+(_-u)*(v+.5)/y,p/y*.99,1,1,M])},l=28.3;for(let h of[-1,1])for(let u of[-1,1])c(h*9,u*l,h*l,u*l,.34),c(h*l,u*9,h*l,u*l,.34);for(let[h,u,d,_]of[[10.3,24.7,30.1,33],[-24,-9,29.9,32.7],[8.5,27,-33.6,-31],[-25.6,-9.4,-31.9,-29.4],[31.7,34.8,-28,-11],[31.7,34.8,-8,.5],[-31.5,-29,-24.4,-10],[-31.3,-28.8,12.7,28.4],[-31.7,-28.4,-48.8,-34.4],[-58,-34.7,-31.6,-28.8],[-58.4,-35.2,31.9,34.6],[-31.7,-28.1,-31.6,-28]]){let g=u-h,p=_-d,y=g>p,M=Math.round(Math.max(g,p)/1.15);C(i,o,g,.12,p,(h+u)/2,.02,(d+_)/2);let v=[[h,d,u,d],[u,d,u,_],[u,_,h,_],[h,_,h,d]];for(let[T,S,x,b]of v){c(T,S,x,b);let I=Math.hypot(x-T,b-S),R=Math.atan2(S-b,x-T),A=Math.round(I/.32);for(let P of[.45,.95])n.push([(T+x)/2,P-.1,(S+b)/2,I,1,1,R]);for(let P=0;P<A;P++)s.push([T+(x-T)*P/A,.5,S+(b-S)*P/A])}for(let T=0;T<M;T++){let S=(T+.5)/M,x=(T%2-.5)*.7;r.push([y?h+g*S:(h+u)/2+x,.4,y?(d+_)/2+x:d+p*S,.62+T*7%4*.08])}}let f=new Wt(1,.22,.2);wt(i,f,E.brick,t),wt(i,f,E.cream,e),wt(i,new Wt(1,.04,.04),E.dark,n),wt(i,new Wt(.035,.85,.035),E.dark,s),Gi(i,r);let m=[[25.9,-25.6],[25.9,-20.2],[25.9,-15.6],[25.9,-11.6],[22.4,-26],[17.2,-26],[12.6,-26]];wt(i,new Et(.05,.07,1.1,7),E.trunk,m.map(([h,u])=>[h,.85,u])),wt(i,new Et(.5,.55,.18,14),E.brick,m.map(([h,u])=>[h,.38,u])),Gi(i,m.map(([h,u],d)=>[h,1.65,u,.42+d%3*.06]),"#8aa63c");for(let[h,u]of[[17.15,-4.9],[4.8,17.15],[-4.3,17.15],[3.6,-17.15],[-4.7,-17.15],[-17.15,-4.6]]){C(i,a,1.25,2.1,1.25,h,7.45,u);for(let d of[-.31,.31])for(let _ of[-.31,.31])Z(i,new Et(.24,.24,.03,16),E.dark,h+d,9.57,u+_)}}function N3(i,t,[e,n],s,r,o,a){let c=new Pt,l=a!==2,f=[0,0,0,0,4,7,8][a],m=f>4?.11:.15,h=f>4?f*m:.6;c.position.set(e,h,n),c.rotation.y=s,i.add(c);let u=Ln.gate??={stone:zn(new Fe({roughness:.75,map:oe(512,512,(A,P,L)=>{A.fillStyle="#b9a184",A.fillRect(0,0,P,L);for(let w=0;w<8;w++)for(let D=-1;D<4;D++)A.fillStyle=["#e2d5b3","#dccdaa","#e6dabb","#d8c9a7"][Math.floor(dt()*4)],A.fillRect(D*170.7+w%2*85+1.5,w*64+1.5,168,61);for(let w=0;w<90;w++)A.fillStyle="rgba(150,110,70,.07)",A.fillRect(dt()*P,dt()*L,30+dt()*90,2)},.36)}),"stone"),...Object.fromEntries([["","#36424a"],["Grey","#74777a"]].flatMap(([A,P])=>[["iron"+A,512,1168,[-1,1],[.271,.464,.688,.908],P],["ironSide"+A,384,1050,[0],[.32,.636,.92],P]]).map(([A,P,L,w,D,B])=>[A,new Fe({transparent:!0,side:Se,roughness:.5,alphaTest:.4,map:oe(P,L,(N,U,G)=>{let O=($,H,Q,ht)=>{N.lineWidth=9;for(let vt=0;vt<8;vt++){let mt=vt*Math.PI/4,St=Math.cos(mt),Ht=Math.sin(mt),yt=(tt,lt,j)=>N[tt]($+(St*lt-Ht*j)*Q,H+(Ht*lt+St*j)*ht);N.beginPath(),yt("moveTo",.2,.2),yt("lineTo",.8,.2),yt("lineTo",.96,0),yt("lineTo",.8,-.2),yt("lineTo",.2,-.2),vt%2&&(yt("moveTo",.96,0),yt("lineTo",1.4,0)),N.stroke()}};N.strokeStyle=N.fillStyle=B,N.lineWidth=34,N.strokeRect(6,6,U-12,G-12);let z=D.map($=>$*G);N.lineWidth=20;for(let $ of z)N.beginPath(),N.moveTo(0,$),N.lineTo(U,$),N.stroke();if(N.fillRect(0,z.at(-1),U,G),w.length>1){N.fillRect(U/2-14,z[0],28,G);for(let $ of[150,195,240])N.lineWidth=9,N.beginPath(),N.ellipse(U/2,z[0],$,$*1.24,0,Math.PI,0),N.stroke();for(let $=1;$<8;$++){let H=Math.PI*$/8;N.beginPath(),N.moveTo(U/2+Math.cos(H)*150,z[0]-Math.sin(H)*186),N.lineTo(U/2+Math.cos(H)*250,z[0]-Math.sin(H)*310),N.stroke()}N.clearRect(U/2-98,z[0]-212,196,200),O(U/2,z[0]-112,100,100)}let X=w.length>1?z:[.05*G,...z];for(let $=1;$<X.length;$++)for(let H of w)O(U/2+H*U/4,(X[$-1]+X[$])/2,w.length>1?108:160,(X[$]-X[$-1])/2-12)})})])),star:(()=>{let A=[],P=new bt;for(let w=0;w<16;w++){let D=w*Math.PI/8,B=w%2?.1:.135;P[w?"lineTo":"moveTo"](Math.cos(D)*B,Math.sin(D)*B)}P.closePath();let L=new we;L.absarc(0,0,.03,0,7,!0),P.holes=[L],A.push(P);for(let w=0;w<8;w++){let D=w*Math.PI/4,B=new bt;[[.115,0],[.16,.042],[.205,0],[.16,-.042]].forEach(([N,U],G)=>B[G?"lineTo":"moveTo"](Math.cos(D)*N-Math.sin(D)*U,Math.sin(D)*N+Math.cos(D)*U)),B.closePath(),A.push(B)}return qt(A,.05)})(),name:t("gate2-name.webp"),knot:Object.assign(t("gate-knot.webp"),{side:Se}),black:W("#2b2624",{roughness:.4}),apron:W("#ffffff",{map:oe(256,256,(A,P,L)=>{A.fillStyle="#8d4a35",A.fillRect(0,0,P,L);for(let w=0;w<8;w++)for(let D=0;D<8;D++)A.fillStyle=["#b0603f","#a85a3c","#b66847"][Math.floor(dt()*3)],A.fillRect(w*32+1,D*32+1,30,30)},.6)}),copper:W("#e0ad74",{metalness:.25,roughness:.38}),rib:W("#bd8149",{metalness:.25,roughness:.45}),marble:W("#e9d5bb",{roughness:.4}),red:W("#8a4b38",{roughness:.4}),cap:W("#a0654f",{roughness:.7}),coping:W("#5a322b")},d=.21,_=(A,P,L,w,D,B,N)=>[0,1,2].forEach(U=>{let G=B/3,O=w+U*G,z=L-.3+U*.13;for(let $=0;$<N;$++){let H=Math.PI*($+.5)/N,Q=1+d*(1-Math.abs(Math.cos(H))),ht=C(A,($+U)%2?u.marble:u.red,G*1.12,Math.PI*(O+G/2)/N*1.12,.26,P+Math.cos(H)*(O+G/2),0,z);ht.position.y=D+Math.sin(H)*(O+G/2)*Q,ht.rotation.z=H}let X=Math.round(D/.29)|1;for(let $ of[-1,1])for(let H=0;H<X;H++)C(A,H%2?u.marble:u.red,G*1.01,D/X*1.003,.26,P+$*(O+G/2),H*D/X,z)}),g=(A,P,L)=>{let w=new we;w.moveTo(A-P,.01),w.lineTo(A+P,.01);for(let D=0;D<=20;D++){let B=D/20*Math.PI;w.lineTo(A+Math.cos(B)*P,L+Math.sin(B)*P*(1+d*(1-Math.abs(Math.cos(B)))))}return w.closePath(),w},p=(A,P,L,w,D,B)=>{let N=w+L*(1+d),U=new bt(g(P,L,w).getPoints()),G=Z(A,new Pe(U,1),B,0,0,D),O=G.geometry.attributes.uv,z=G.geometry.attributes.position;for(let X=0;X<O.count;X++)O.setXY(X,(z.getX(X)-P+L)/(2*L),z.getY(X)/N)},y=2.42,M=2.55,v=6.56,T=3.84,[S,x]=l&&a!==3?[u.ironGrey,u.ironSideGrey]:[u.iron,u.ironSide];for(let[A,P]of[[M,0],[-M,Math.PI]]){let L=new Pt;L.position.z=A,L.rotation.y=P,c.add(L),rs(L,y*2,v,.5,[g(0,1.75,3.64)],-.5,u.stone),_(L,0,.05,1.12,3.64,.63,17),P||p(L,0,1.13,3.64,-.42,S);for(let w of[-1,1]){if(!P){let B=[[y,5.85],[3.6,5.85],[3.6,5.38],[5.08,4.49]],N=new bt;if(N.moveTo(w*y,0),N.lineTo(w*5.08,0),[...B].reverse().forEach(([X,$])=>N.lineTo(w*X,$)),N.holes=[g(w*T,1.2,2.87)],Z(L,qt(N,.4),u.stone,0,0,-.42),B.slice(1).forEach(([X,$],H)=>{let[Q,ht]=B[H],vt=Math.hypot(X-Q,$-ht),mt=C(L,u.coping,vt+.1,.09,.5,w*(X+Q)/2,0,-.22);mt.position.y=($+ht)/2,mt.rotation.z=w*Math.atan2($-ht,X-Q)}),C(L,u.stone,.3,4.4,.36,w*5.12,0,-.22),l){let X=a===6&&w>0?[[5.08,-.02,4.49],[5.7,.95,3.5],[6.4,2.5,3.5]]:a===3?[[5.08,-.02,4.49],[6.76,1.62,3.38],[8.98,2.09,3.38]]:[[5.08,-.02,4.49],[6.13,1.85,2.95],[8.54,2.1,2.95]];for(let St=1;St<3;St++){let[Ht,yt]=w>0?[X[St-1],X[St]]:[X[St],X[St-1]],tt=Math.abs(yt[0]-Ht[0]),lt=yt[1]-Ht[1],j=Math.hypot(tt,lt),et=new Pt,rt=new bt;et.position.set(w*Ht[0],0,Ht[1]),et.rotation.y=-Math.atan2(lt,tt),L.add(et),rt.moveTo(0,-h),rt.lineTo(j,-h),rt.lineTo(j,yt[2]),rt.lineTo(0,Ht[2]),rt.closePath(),Z(et,qt(rt,.38),u.stone,0,0,-.38);let ft=C(et,u.coping,Math.hypot(j,yt[2]-Ht[2])+.08,.09,.5,j/2,0,-.19);if(ft.position.y=(Ht[2]+yt[2])/2+.03,ft.rotation.z=Math.atan2(yt[2]-Ht[2],j),St===2){let gt=w>0?j:0;C(et,u.red,.13,Ht[2]+h-.02,.05,gt-w*.07,-h,.005),C(et,u.stone,.42,Ht[2]+h,.46,gt+w*.2,-h,-.19),C(et,u.coping,.5,.09,.56,gt+w*.2,Ht[2]-.01,-.19)}}{let St=X[2][0]-.2,Ht=10.4-St;C(L,u.stone,Ht,1.9+h,.3,w*(St+Ht/2),-h,-.1),C(L,u.cap,Ht+.1,.14,.46,w*(St+Ht/2),1.9,-.1),C(L,u.red,Ht,.12,.34,w*(St+Ht/2),.5,-.1)}let[$,H,Q]=X[1],ht=Q+.08,vt=w*($+.1),mt=H-.3;Z(L,new Et(.03,.05,.18,8),u.black,vt,ht+.09,mt),Z(L,new Et(.15,.07,.36,6),u.black,vt,ht+.36,mt),Z(L,new pn(.19,.2,6),u.black,vt,ht+.64,mt)}else{let X=new Pt,$=.42,H=new bt,Q=.78;X.position.set(w*5.08,0,-.02),X.rotation.y=-w*$,L.add(X),H.moveTo(0,0),H.lineTo(w*Q,0),H.lineTo(w*Q,4.08),H.lineTo(0,4.49),H.closePath(),Z(X,qt(H,.38),u.stone,0,0,-.38);let ht=C(X,u.coping,Q+.06,.09,.5,w*Q/2,0,-.19);ht.position.y=4.29,ht.rotation.z=-w*.485;let vt=5.08+Math.cos($)*Q,mt=Math.sin($)*Q-.02,St=new bt;St.moveTo(w*vt,0),St.lineTo(w*9,0),St.lineTo(w*9,4.08),St.lineTo(w*vt,4.08),St.closePath(),Z(L,qt(St,.38),u.stone,0,0,mt-.38),C(L,u.coping,9.25-vt,.09,.5,w*(vt+9.25)/2,4.05,mt-.19),C(L,u.red,.24,4.06,.44,w*9.1,0,mt-.19)}_(L,w*T,.03,.67,2.87,.58,13),p(L,w*T,.68,2.87,-.36,x);let U=new Pt;U.position.z=-.42,U.rotation.y=Math.PI,L.add(U);let G=-w*T;{let X=new Pt;X.position.x=G,U.add(X),rs(X,2.62,4.42,.05,[g(0,.97,2.87)],-.02,u.stone,u.stone)}if(a===1)for(let X of[-1,1])C(U,u.black,.2,.1,.12,G+X*1.05,2.95+X*w*.12,.06);let[O,z]=[.86,2.87];for(let X=0;X<11;X++){let $=Math.PI*(X+.5)/11,H=C(U,X%2?u.marble:u.red,.3,Math.PI*(O+.15)/11*1.1,.06,G+Math.cos($)*(O+.15),0,.05);H.position.y=z+Math.sin($)*(O+.15)*(1+d*(1-Math.abs(Math.cos($)))),H.rotation.z=$}for(let X of[-1,1])for(let $=0;$<7;$++)C(U,$%2?u.marble:u.red,.3,z/7,.06,G+X*(O+.15),$*z/7,.05);for(let X=0;X<3;X++)C(U,u.cap,2.3+X*.35,X<2?.17:.6,.6+X*.32,-w*(y+(2.3+X*.35)/2+.12),X<2?-.17*(X+1):-.94,.3+X*.16)}for(let[B,N]of[[4.3,.9],[3.78,1.12],[3.15,1.4],[2.52,1.12],[1.98,.9]])(P||w>0||B>2||a!==2)&&Z(L,u.star,u.black,w*2.07,B,0).scale.set(N,N,1);let D=Z(L,new Et(.28,.28,.06,32),E.deep,w*2.07,5.26,.02);if(D.rotation.x=Math.PI/2,a&&ne(L,.52,.52,new Fe({transparent:!0,depthWrite:!1,map:oe(128,128,B=>{B.textAlign="center",B.fillStyle="#e3b54e";let[N,U]=w<0?["GATE",a]:["\u0628\u0627\u0628","\u0660\u0661\u0662\u0663\u0664\u0665\u0666"[a]];B.font='700 30px "Instrument Sans",sans-serif',B.fillText(N,64,w<0?48:104),B.font='700 58px "Instrument Sans",sans-serif',B.fillText(U,64,w<0?100:64)})}),w*2.07,5.26,.06),a===3&&!P){let B=w>0?3.35:-3.6;C(L,u.marble,2.06,.52,.03,B,4.3,0),ne(L,1.6,.25,ke("\u0645\u062F\u062E\u0644 \u0627\u0644\u0646\u0633\u0627\u0621",'700 118px "Geeza Pro","Noto Kufi Arabic",sans-serif',"#5e2a22",1024,160),B,4.67,.035),ne(L,1.75,.2,ke("WOMEN ENTRANCE",'italic 800 100px "Alegreya",Georgia,serif',"#5e2a22",1024,117),B,4.43,.035)}ne(L,w*-.59,.59,u.knot,w*2,6.23,.012)}a===2?ne(L,3.16,.72,u.name,-.1,6.2,.012):(ne(L,3.3,.5,ke(r,'700 118px "Geeza Pro","Noto Kufi Arabic",sans-serif',"#1d1a18",1024,170),0,6.34,.02),ne(L,2.9,.26,ke(o,'700 96px "Instrument Sans",sans-serif',"#1d1a18",1024,110),0,6.02,.02))}for(let A of[-1,1]){let P=new Pt;P.position.x=A*y,P.rotation.y=A*Math.PI/2,c.add(P),rs(P,M*2-.02,v,.4,[],-.41,u.stone,u.stone),rs(P,M*2-.9,v,.02,[],-.43,u.stone,u.stone)}if(C(c,u.cap,y*2+.5,.17,M+1,0,-.17,-M/2-.2),C(c,u.cap,y*2+.9,.5,M+1.4,0,-.67,-M/2-.2),C(c,u.cap,y*2,.5,M*2,0,-.51,0),(a===4||a===5)&&C(c,u.black,.3,.22,.2,1.5,v+.55,M+.25),a<4){let[A,P,L]=a===1?[3,14.6,.56]:a===3?[3.6,17.4,.5]:[2.6,18.8,.42],w=new bt;[[0,0],[A,-L],[A,-.7],[0,-.7]].forEach((B,N)=>N?w.lineTo(...B):w.moveTo(...B)),w.closePath();let D=Z(c,qt(w,P),u.apron,P/2,-.03,M-.4);D.rotation.y=-Math.PI/2}else for(let A=0;A<f;A++){let P=.75+A*.3,L=5.2+Math.min(1,A*.16)*(a===6?.55:.9),w=a===6?L*2+.3:L*2;C(c,u.cap,w,m+.01,P+.7,a===6?-.15:0,-m*(A+1),M+(P-.7)/2),C(c,u.marble,w,.018,.03,a===6?-.15:0,-m*A-.02,M+P+.002)}for(let[A,P,L]of[[0,.09,.08],[.09,.12,.15],[.21,.13,.26],[.34,.12,.36],[.46,.09,.42]])C(c,u.cap,y*2+L*2,P,M*2+L*2,0,v+A,0);let b=2.1,I=v+.5,R=1.16;vi(c,u.copper,b,0,I,0,R);for(let A=0;A<16;A++){let P=Z(c,new Ze(b,.035,5,18,Math.PI/2),u.rib,0,I,0,A*Math.PI/8);P.scale.y=R}}function U3(i){let t=W("#ffffff",{map:oe(512,512,(l,f,m)=>{l.fillStyle="#e9e8e4",l.fillRect(0,0,f,m),l.strokeStyle="#1d1f22",l.lineWidth=6,l.lineJoin="round";let h=9,u=13,d=(_,g)=>{let p=(_%h+h)%h,y=(g%u+u)%u,M=p*17+y*5;return[(_+(g%2?.5:0)+(ue(M+.2)-.5)*.55)*f/h,(g+(ue(M+.7)-.5)*.6)*m/u]};for(let _=-1;_<=u;_++)for(let g=-1;g<=h;g++){let p=d(g,_),y=d(g+1,_),M=d(g+(ue(g*3+_*11)>.5&&_%2?1:0),_+1);l.beginPath(),l.moveTo(...p),l.lineTo(...y),l.moveTo(...p),l.lineTo(...M),l.stroke()}},.36)}),e=W("#5f9a92"),n=Xe([[716,487],[730,480],[746,479],[764,484],[800,495],[838,508]]),s=(l,f,m)=>{let h=new bt;h.moveTo(0,0),h.lineTo(l,0);let u=Math.max(2,Math.round(l/.7));for(let d=u;d>0;d--){let _=d/u*l,g=(d-1)/u*l,p=y=>f+ue(y*7+m)*.3;d===u&&h.lineTo(l,p(d)),h.quadraticCurveTo((_+g)/2,Math.max(p(d),p(d-1))+.34,g,p(d-1))}return h.closePath(),h};n.slice(1).forEach((l,f)=>{let[m,h]=he(i,l,n[f]);Z(m,qt(s(h+.1,2.35,f),.3),t,0,0,-.3)});let[r,o]=Xe([[727,482]])[0],a=new Pt,c=4.6;Je(i,E.forecourt,Xe([[598,474],[622,424],[860,492],[838,508],[764,486],[730,482],[702,484]]),.026),a.position.set(r,0,o),a.rotation.y=.3,i.add(a),C(a,E.white,c-.3,1.5,c-.3,0,2.7,0),C(a,e,c,.14,c,0,4.1,0);for(let l=0;l<4;l++){let f=new Pt;f.rotation.y=l*Math.PI/2,a.add(f);{let m=new bt;m.moveTo(0,0),m.lineTo(c,0),m.lineTo(c,2.7),m.lineTo(0,2.7),m.closePath(),Z(f,qt(m,.3),t,-c/2,0,c/2-.3)}Z(f,qt(s(c,.42,l+20),.25),E.white,-c/2,4.24+l*.002,c/2-.25)}}function bu(i,[t,e],n,s,r){let o=new Pt;o.position.set(t,0,e),o.rotation.y=n,i.add(o);let a=W(r?"#1f86bb":"#2879ab"),c=W(r?"#2a6458":"#176a58"),l=r?W("#24526c"):c,f=W(r?"#333d44":"#1f5148"),m=W("#9a4a38"),h=W("#c2a27c"),u=W("#ffffff",{map:oe(256,128,(P,L,w)=>{P.fillStyle="#a58c6c",P.fillRect(0,0,L,w);for(let D=0;D<16;D++)P.fillStyle=["#bfa583","#b99e7b","#c5ac8b","#b69a77"][Math.floor(dt()*4)],P.fillRect(D*16+1,0,14.5,w);for(let D=0;D<60;D++)P.fillStyle="rgba(90,62,36,.13)",P.fillRect(dt()*L,dt()*w,3,14)},[.6,1])}),d=W("#ffffff",{map:oe(512,256,(P,L,w)=>{P.fillStyle="#7d5f47",P.fillRect(0,0,L,w);for(let D=0;D<20;D++)for(let B=0;B<L;){let N=18+dt()*70;P.fillStyle=dt()>.86?"#dccbb0":["#b8926f","#c6a27d","#a98261","#bd9973","#9f7a5b"][Math.floor(dt()*5)],P.fillRect(B+1,D*12.8+1,N-1.5,11.4),B+=N}},[.55,.9])}),_=(P,L,w,D,B=0)=>{let N=new bt,U=[[0,0],[0,1.22],[.16,1.1],[.75,.52],[.75,.4],[.95,.4],[.95,.28],[L/2-.62,.28],[L/2-.62,.42],[L/2-.42,.42],[L/2-.42,.62],[L/2,.62]];U.forEach((G,O)=>O?N.lineTo(...G):N.moveTo(...G)),[...U].reverse().forEach(([G,O])=>N.lineTo(L-G,O)),N.closePath(),Z(P,qt(N,.28),E.white,D,w,-.28-B)},g=Ln.knot??=(()=>{let P=[],L=(U,G)=>U.map(([O,z])=>[O*Math.cos(G)-z*Math.sin(G),O*Math.sin(G)+z*Math.cos(G)]),w=(U,G)=>{let O=new U;return G.forEach((z,X)=>X?O.lineTo(...z):O.moveTo(...z)),O.closePath(),O},D=U=>[...ee(13,G=>[.78+Math.sin(G*Math.PI/12)*U,Math.cos(G*Math.PI/12)*U]),...ee(13,G=>[-.78-Math.sin(G*Math.PI/12)*U,-Math.cos(G*Math.PI/12)*U])],B=(U,G)=>ee(8,O=>{let z=O*Math.PI/4,X=O%2?G:U;return[Math.cos(z)*X,Math.sin(z)*X]});for(let U of[1,3]){let G=w(bt,L(D(.155),U*Math.PI/4));G.holes=[w(we,L(D(.09),U*Math.PI/4))],P.push(G)}let N=w(bt,B(.76,.375));return N.holes=[w(we,B(.57,.3))],P.push(N),P.map((U,G)=>qt([U],.09-G*.008))})(),p=(P,L,w,D,B=.33)=>{let N=Z(P,new Et(B,B,.07,26),f,w,D,.04);N.rotation.x=Math.PI/2;for(let U of g)Z(P,U,E.plainWhite,w,D,.07).scale.set(B,B,.4)},y=Ln.lattice??=[[2,4],[1,4]].map(([P,L])=>new Fe({transparent:!0,side:Se,roughness:.5,alphaTest:.35,map:oe(P*200,L*200,(w,D,B)=>{w.strokeStyle="#17191a";for(let N=0;N<P;N++)for(let U=0;U<L;U++){let G=N*200+100,O=U*200+100;w.lineWidth=12,w.strokeRect(N*200,U*200,200,200),w.lineWidth=8;for(let z=0;z<8;z++){let X=z*Math.PI/4,$=(H,Q,ht)=>w[H](G+(Q*Math.cos(X)-ht*Math.sin(X))*94,O+(Q*Math.sin(X)+ht*Math.cos(X))*94);w.beginPath(),$("moveTo",.2,.2),$("lineTo",.8,.2),$("lineTo",.98,0),$("lineTo",.8,-.2),$("lineTo",.2,-.2),z%2&&($("moveTo",.98,0),$("lineTo",1.45,0)),w.stroke()}}w.lineWidth=26,w.strokeRect(0,0,D,B)})})),M=(P,L,w,D,B,N)=>{let U=new Wt(L,w,D),G=U.attributes.position;for(let O=0;O<G.count;O++)G.getY(O)<0&&(G.setX(O,G.getX(O)+Math.sign(G.getX(O))*(r?0:.1)),G.setZ(O,G.getZ(O)+Math.sign(G.getZ(O))*(r?0:.1)));U.computeVertexNormals(),Z(P,U,d,B,w/2,N)},v=6,T=7.25,S=4.5,x=3.5,b=5.3,I=.2,R=S/2+I-b/2,A=P=>P<0?4.33:4.7;for(let[P,L]of[[S/2,0],[-S/2,Math.PI]]){let w=new Pt;w.position.z=P,w.rotation.y=L,o.add(w);let D=(O,z)=>z>0?[[1.5+O,0],[1.22+O,2.4],[1+O,4.95]]:[[-1-O,4.95],[-1.22-O,2.4],[-1.5-O,0]],B=(O,z)=>{let X=new O,$=D(z,1),H=D(z,-1);return X.moveTo(...$[0]),X.lineTo(...$[1]),X.lineTo(...$[2]),X.absarc(0,4.95,1+z,0,Math.PI,!1),X.lineTo(...H[1]),X.lineTo(...H[2]),X.closePath(),X};rs(w,v,T,.4,[B(we,0)],-.4,E.white,a),_(w,v,T,-v/2);let N=B(bt,.2);N.holes=[B(we,0)],Z(w,qt(N,.16),E.white,0,0,0);let U=B(bt,.32);U.holes=[B(we,.2)],Z(w,qt(U,.1),c,0,0,0);for(let O of[-1,1]){let z=new bt;[[1.5,0],[1.87,0],[1.56,2.75],[1.42,2.6],[1.24,2.3]].forEach(([X,$],H)=>H?z.lineTo(O*X,$):z.moveTo(O*X,$)),z.closePath(),Z(w,qt(z,.19),c,0,0,0)}let G=[];for(let O=0;O<=16;O++){let z=O/16*Math.PI;G.push([Math.cos(z)*1.37,4.95+Math.sin(z)*1.37,z])}for(let O=1;O<9;O++)for(let z of[-1,1])G.push([z*(1.37+O*.025),4.95-O*.28,0]);for(let[O,z,X]of G){let $=C(w,c,.1,.14,.1,0,0,0);$.position.set(O,z,.05),$.rotation.z=X}{let O=new bt;[[-.22,6.05],[.22,6.05],[.5,6.82],[-.5,6.82]].forEach(($,H)=>H?O.lineTo(...$):O.moveTo(...$)),O.closePath(),Z(w,qt(O,.2),c,0,0,0);let z=new bt;[[-.17,5.85],[.17,5.85],[.27,6.45],[-.27,6.45]].forEach(($,H)=>H?z.lineTo(...$):z.moveTo(...$)),z.closePath(),Z(w,qt(z,.3),E.plainWhite,0,0,0);let X=new bt;[[-.95,5.84],[.95,5.84],[1.56,6.66],[-1.56,6.66]].forEach(($,H)=>H?X.lineTo(...$):X.moveTo(...$)),X.closePath(),Z(w,new Pe(X),a,0,0,.02)}C(w,a,v+.02,.6,.04,0,6.65,0),C(w,l,v+.2,.12,.2,0,T-.08,.02);for(let O of[-1,1])C(w,l,v/2-1.42,.12,.2,O*(v/4+.76),6.59,.02);(!r||!L)&&ne(w,2.5,.31,ke(s,'700 100px "Instrument Sans",sans-serif',"#3b3a30",1024,127),0,6.95,.05);for(let O of[-1,1])p(w,c,O*2.04,5.87);{let O=new Pt;O.position.z=-.25,w.add(O),C(O,a,2.2,1.2,.12,0,3.22,-.07),p(O,c,0,3.82,.32)}wt(w,new Wt(.03,.42,.03),E.iron,ee(13,O=>[(O-6)*.165,4.63,-.3])),C(w,E.iron,2.1,.05,.05,0,4.84,-.3);for(let O of[-1,1]){let z=new Pt,X=A(L?-O:O),$=O*(1.24-X/2),H=O*(3.04-X/2);z.position.set(O*(v/2+X/2),0,L?-(R-b/2)-S/2:I),w.add(z),rs(z,X,x,.35,[Zs($,.46,1.95)],-.35,E.white,E.brick),_(z,X,x,-X/2),C(z,l,X+.16,.1,.16,0,x-.06,.02);for(let[yt,tt]of[[-X/2,$-.66],[$+.66,X/2]])M(z,tt-yt,2.25,.24,(yt+tt)/2,.03),C(z,l,tt-yt+.1,.1,.4,(yt+tt)/2,2.25,.08);let Q=Z(z,new Ze(.58,.09,6,18,Math.PI),c,$,1.95,.2);Q.castShadow=!1;for(let yt=0;yt<=8;yt++){let tt=yt/8*Math.PI,lt=C(z,c,.1,.12,.14,0,0,0);lt.position.set($+Math.cos(tt)*.7,1.95+Math.sin(tt)*.7,.2),lt.rotation.z=tt}C(z,c,.24,.32,.2,$,2.58,.16);for(let yt of[-.58,.58])C(z,c,.16,1.95,.34,$+yt,0,.08);ne(z,.96,2.5,y[1],$,1.25,-.2),C(z,E.plainWhite,.62,.72,.1,H,1.57,.2),C(z,E.glass,.46,.56,.06,H,1.65,.23);{let yt=C(z,E.plainWhite,.5,.4,.03,H,1.77,.36);yt.rotation.x=-.5}for(let yt of[-1.6,1.6])C(z,E.slot,.12,.2,.14,yt,2.75,.06);for(let yt=0;yt<4;yt++)C(z,m,1.08,.64-yt*.16,yt?.32:.9,$,0,yt?.98+yt*.32:.6);C(z,m,.6,.85,1.7,$+O*.86,0,.9),C(z,E.soil??h,.4,.02,1.4,$+O*.86,.85,.9);let ht=$-O*1.6,vt=1,mt=1.9,St=yt=>[[-vt-yt,0],...ee(17,tt=>[-Math.cos(tt*Math.PI/16)*(vt+yt),-mt-Math.sin(tt*Math.PI/16)*(vt+yt)]),[vt+yt,0]],Ht=(yt,tt,lt,j,et)=>{let rt=new bt;[...St(yt),...St(tt).reverse()].forEach((kt,At)=>At?rt.lineTo(...kt):rt.moveTo(...kt)),rt.closePath();let ft=qt(rt,lt),gt=ft.attributes.position;for(let kt=0;kt<gt.count;kt++)(gt.getZ(kt)>lt/2||j>0)&&gt.setZ(kt,gt.getZ(kt)+Math.max(0,1+Math.max(gt.getY(kt),-1.05)/1.05)*.4);ft.computeVertexNormals(),Z(z,ft,et,ht,j,.08).rotation.x=-Math.PI/2};Ht(0,-.2,.5,0,u),Ht(.05,-.25,.07,.5,h);{let yt=new bt;St(-.18).forEach((tt,lt)=>lt?yt.lineTo(...tt):yt.moveTo(...tt)),yt.closePath(),Z(z,new Pe(yt),E.soil??h,ht,.36,.08).rotation.x=-Math.PI/2}if(wt(z,new pn(.035,.36,4),E.leaf,ee(26,yt=>[ht+Math.sin(yt*2.4)*.7,.5,.45+yt*.618%1*1.9])),r){let yt=$+O*1.16,tt=O*X/2;C(z,m,Math.abs(tt-yt),.6,.5,(yt+tt)/2,0,.5),C(z,h,Math.abs(tt-yt)+.06,.07,.6,(yt+tt)/2,.6,.5)}}}for(let P of[-1,1]){let L=new Pt;L.position.set(P*v/2,0,0),L.rotation.y=P*Math.PI/2,o.add(L),C(L,E.white,S-.6,T,.4,0,0,-.2),_(L,S-.04,T,-S/2+.02,.02),C(L,a,S,.6,.04,0,6.65,0);for(let B of[6.59,T-.08])C(L,l,S+.16,.12,.2,0,B,.02);p(L,c,0,5.7);let w=A(P),D=new Pt;D.position.set(P*(v/2+w),0,R),D.rotation.y=P*Math.PI/2,o.add(D),C(D,E.white,b-.4,x,.35,0,0,-.18),_(D,b-.04,x,-b/2+.02,.02),C(D,l,b+.1,.1,.16,0,x-.06,.02),C(D,l,b+.1,.1,.34,0,2.25,.06),C(D,d,b-.5,2.1,.2,0,0,.02);for(let B of[-.6,.6])C(D,E.plainWhite,.4,1.3,.1,B,.7,.12),C(D,E.glass,.26,1.12,.06,B,.8,.16);if(C(o,E.slab,w-.3,.15,b-.4,P*(v/2+w/2),x-.1,R),C(o,W("#6d4436"),.1,1.9,S-.8,P*1.55,0,0),C(o,E.yellow,.08,1.5,S-.8,P*1.56,1.9,0),r)ne(o,1.5,3.1,y[0],P*.75,1.55,S/2-.55);else{let B=new Pt;B.position.set(P*1.48,0,.6),B.rotation.y=P>0?Math.PI/2-.2:Math.PI/2+.2,o.add(B),ne(B,1.5,3,y[0],.75,1.5,0)}}C(o,E.slab,v-.4,.2,S-.4,0,T-.2,0),C(o,E.slab,3.2,.14,S-.5,0,3.22,0),Z(o,new Et(1.05,1.05,.9,28),E.white,0,T+.4,0),vi(o,W(r?"#86775c":"#bfa27d",{roughness:.6}),1.05,0,T+.82,0,1)}function F3(i){let[t,e]=ot(641,953),n=new Pt;n.position.set(t,0,e),n.rotation.y=Math.PI+.314,i.add(n);let s=[[0,3.8],[1.4,3.7],[2.7,3.22],[5.25,2.465],[6.84,1.81],[7.93,1.445],[8.3,1.2]],r=[[4.2,0],[4.28,2.26],[4.93,4.67],[4.6,4.66],[4.4,4.33],[4.08,4.1],[3.7,4.05],[3.32,4.12],[3.1,4.3],[2.95,4.6],[1.19,9.4],[1.12,10.14],[.91,10.14],[.74,9.72],[.58,9.5]],o=S=>{let x=Math.max(s.findIndex(R=>R[0]>=S),1),[b,I]=[s[x-1],s[x]];return b[1]+(I[1]-b[1])*(S-b[0])/(I[0]-b[0])},a=(S,x)=>[S,...ee(27,I=>.3*(I+1)).filter(I=>I>S+.05&&I<8.25),8.3].map(I=>[o(I)-.165*x,I]),c=(S,x,b,I)=>{let[R,A]=x.at(-1);S.quadraticCurveTo(b*R*.62,I,0,I),S.quadraticCurveTo(-b*R*.62,I,-b*R,A)};{let S=new bt,x=a(0,0);r.forEach((b,I)=>I?S.lineTo(...b):S.moveTo(...b)),[...r].reverse().forEach(([b,I])=>S.lineTo(-b,I)),x.forEach(([b,I])=>S.lineTo(-b,I)),c(S,x,-1,9.12),[...x].reverse().slice(1).forEach(([b,I])=>S.lineTo(b,I)),S.closePath();for(let b of[-1,1]){let I=new we;[[3.9,2.6],[4.02,2.68],[4.17,3.2],[4.19,3.42],[4.05,3.62],[3.86,3.67],[3.66,3.6],[3.57,3.45],[3.6,3.2],[3.8,2.68]].forEach(([A,P],L)=>L?I.lineTo(b*A,P):I.moveTo(b*A,P)),I.closePath(),S.holes.push(I)}Z(n,qt(S,.84),E.white,0,0,-.42)}[[5.25,.68],[6.84,.52],[7.93,.36]].forEach(([S,x],b)=>{let I=new bt,R=a(S,0).map(([P,L])=>[P+.05,L]),A=a(S,b+1);R.forEach(([P,L],w)=>w?I.lineTo(P,L):I.moveTo(P,L)),c(I,R,1,9.17),[...R].reverse().slice(1).forEach(([P,L])=>I.lineTo(-P,L)),A.forEach(([P,L])=>I.lineTo(-P,L)),c(I,A,-1,9.12-.19*(b+1)),[...A].reverse().slice(1).forEach(([P,L])=>I.lineTo(P,L)),I.closePath(),Z(n,qt(I,x),E.white,0,0,-x/2)});for(let[S,x]of[["KOFAR",-1],["SHITTA",1]])for(let b of[1,-1]){let I=new Pt;I.rotation.y=b>0?0:Math.PI,n.add(I),ne(I,2.75,.56,ke(S,'800 116px "Instrument Sans",sans-serif',"#12966f",600,122),x*1.66,7.75,.435).rotation.z=-x*1.2}for(let S of[.43,-.43]){let x=Z(n,new Et(.035,.035,.02,12),E.slot,0,9.3,S);x.rotation.x=Math.PI/2}let l=W("#ffffff",{roughness:.7,map:Le("#4f7f96","120,60,40",60,.3)}),f=W("#ffffff",{roughness:.75,map:Le("#426a80","130,62,38",70,.35)}),m=W("#ffffff",{roughness:.8,map:Le("#cfc8bd","120,70,45",30,.4)}),h=2.7,u=(S,x,b,I,R,A=m,P=0)=>{let L=Math.hypot(b-S,I-x),w=Z(n,new Et(R,R,L,5),A,(S+b)/2,(x+I)/2,P);w.rotation.z=Math.atan2(S-b,I-x)};{let S=new bt;[[-3.75,.12],[3.75,.12],[3.7,1.45],[3.2,h],[-3.2,h],[-3.7,1.45]].forEach((x,b)=>b?S.lineTo(...x):S.moveTo(...x)),S.closePath(),Z(n,qt(S,.05),l,0,0,-.025)}for(let S of[.05,-.05]){for(let[x,b]of[[2.62,3.2],[2.38,3.3],[2.12,3.4],[.2,3.6]])C(n,f,b*2,.07,.06,0,x,S);for(let x of[-1,1]){for(let b=0;b<10;b++)C(n,f,.04,1.95,.05,x*(.2+b*.36),.2,S);for(let b of[.75,2.15,3.2]){C(n,f,.5,.05,.06,x*b,1.05,S),C(n,f,.5,.05,.06,x*b,1.5,S);for(let I=-1;I<2;I++)u(x*b-.2+I*.08,1.07,x*b+.2+I*.08,1.5,.012,f,S*1.3),u(x*b+.2+I*.08,1.07,x*b-.2+I*.08,1.5,.012,f,S*1.3);u(x*b,1.05,x*b-.3,.22,.022,f,S),u(x*b,1.05,x*b+.3,.22,.022,f,S)}}}for(let S of[-.05,.05])C(n,m,.06,5.3,.07,S,0,0);{let S=new bt;[[-.16,5.28],[0,5.42],[.16,5.28],[0,5.86]].forEach((x,b)=>b?S.lineTo(...x):S.moveTo(...x)),S.closePath(),Z(n,qt(S,.06),m,0,0,-.03)}for(let S of[-1,1]){u(0,5,S*2.1,4.98,.03),u(S*2.1,4.98,S*3.17,h,.03);for(let x=1;x<18;x++)u(.04*S,h,S*2.1*x/18,4.99,.013);for(let x=0;x<19;x++)u(.04*S,h,S*(2.1+1.07*x/19),4.98-2.28*x/19,.013);for(let x=0;x<7;x++)Z(n,new Ze(.11,.01,4,14,4.6),m,S*(.28+x*.28),5.11,0)}let d=new Pt;d.rotation.y=Math.PI,n.add(d);let _=["#3d4a55","#4b3a30","#39404a","#5a4636"].map(S=>W("#ffffff",{roughness:.9,map:Le(S,"20,15,12",90,.35)})),g=W("#ffffff",{roughness:.75,metalness:.2,map:Le("#8c8782","120,70,45",90,.4)}),p=W("#6b5240",{roughness:.95}),y=W("#8d867b",{roughness:.95});for(let S=0;S<5;S++){let x=1.6+S*2.35,b=2.25+ue(S*3.7)*.3,I=4.7+ue(S*1.9)*.25;C(d,_[S%4],2,b,2.25,I+1,0,x),C(d,E.slot,.05,b-.55,1.6,I-.005,.25,x);let R=C(d,g,3.1,.05,2.45,I+.65,b+.06,x);R.rotation.z=.09+ue(S*5.3)*.05;for(let A of[-1,1])C(d,p,.07,b-.1,.07,I-.8,0,x+A*1.1);C(d,p,.7,.55,1.7,I-.5,0,x)}{let S=["#c23a3a","#e8c23a","#2f6fb0","#e9e4da","#3a8f5a","#d9722e"].map(b=>W(b,{roughness:.7})),x=S.map(()=>[]);for(let b=0;b<5;b++)for(let I=0;I<16;I++)x[Math.floor(ue(b*17+I*3.3)*6)%6].push([4.05+ue(I*2.1+b)*.45,.64+Math.floor(I/8)*.18,.85+b*2.35+I%8*.2]);for(let b of[-2.9,-1.75]){C(d,E.dark,1.05,.06,.45,b,.2,.55);for(let I of[-1,1])for(let R of[.35,.75])C(d,E.dark,.04,1.75,.04,b+I*.5,0,R);for(let I=0;I<4;I++){C(d,E.plainWhite,1.02,.03,.42,b,.35+I*.42,.55);for(let R=0;R<6;R++)x[Math.floor(ue(b*9+I*5.1+R*2.7)*6)%6].push([b-.42+R*.165,.45+I*.42,.6])}}x.forEach((b,I)=>b.length&&wt(d,new Wt(.13,.16,.13),S[I],b))}for(let[S,x,b,I]of[[3.1,2.3,"#b8405a","#8d9a96"],[3.2,7.4,"#d8d4cc","#4a6fa8"]]){C(d,E.grey,.04,2.15,.04,S,0,x);let R=[b,I].map(A=>W(A,{roughness:.85,side:Se}));for(let A=0;A<8;A++){let P=Z(d,new pn(1.25,.5,1,1,!0,A*Math.PI/4,Math.PI/4),R[A%2],S,2.2,x);P.castShadow=!0}}Z(d,new Et(.09,.13,.26,10),E.dark,0,8.85,0);{let S=Z(d,new Et(.07,.24,.4,16,1,!0),W("#6f7478",{side:Se}),-3.88,3.1,.3);S.rotation.x=-Math.PI/2,Z(d,new Et(.08,.08,.25,10),E.dark,-3.88,3.1,.05).rotation.x=Math.PI/2}let M=[[7.6,3.5],[8.4,12],[7.9,27]],v=W("#2b2a2a"),T=8.6;for(let[S,x]of M){Z(d,new Et(.11,.17,9,8),y,S,4.5,x),C(d,p,1.9,.1,.1,S,T-.05,x);for(let b of[-.85,0,.85])Z(d,new Et(.04,.05,.16,6),E.dark,S+b,T+.13,x)}for(let S=1;S<M.length;S++)for(let x of[-.85,0,.85]){let[[b,I],[R,A]]=[M[S-1],M[S]],P=Math.hypot(R-b,A-I)*.03,L=ee(9,w=>{let D=w/8;return[b+x+(R-b)*D,T+.2-P*4*D*(1-D),I+(A-I)*D]});for(let w=1;w<9;w++){let[D,B]=[L[w-1],L[w]].map(U=>new Y(...U)),N=Z(d,new Et(.012,.012,D.distanceTo(B),4),v,...D.clone().lerp(B,.5).toArray());N.quaternion.setFromUnitVectors(new Y(0,1,0),B.clone().sub(D).normalize()),N.castShadow=!1}}}var Tu=["789,-52 785,-4 627,20|694,-46 695,4|630,-72 630,26|605,-95 584,-84 583,-52 600,-37 584,-26 586,13 605,27|531,-116 533,20|502,-114 501,8 248,-35|419,-17 433,-49 452,-25 452,2|372,-77 373,-10|345,-82 346,-10|318,-71 317,10|248,-35 292,51 194,52|146,17 190,50 150,117|885,142 881,300|806,230 832,179 850,203 847,244 827,255 803,229 674,227|748,191 746,233|676,191 662,308|640,153 637,280|609,153 608,262 568,253|568,253 551,199 569,173 577,207 575,257 566,292 534,340|535,183 506,350|499,188 443,243|340,250 396,226 406,183 391,165 387,210 397,229|340,250 334,272 357,319|293,226 289,312 123,298|266,225 265,308|239,223 241,309|219,316 189,215 163,220 158,305|178,225 190,310|122,277 108,399|879,405 873,528|850,406 844,522|818,398 815,528 707,541 735,467 756,461 776,526|641,436 663,446 672,486 656,536 504,554|540,551 571,470 591,488 612,549|501,397 493,590|399,463 477,507 405,591|334,388 332,563|294,386 292,597 280,587 292,531|239,407 305,593 288,602 279,574|180,453 211,457 220,493 199,541 107,516|107,478 83,582|810,630 806,752 744,753 748,632 810,630|744,753 648,728 707,842 602,779|600,730 590,942|565,726 533,758 531,807 555,830 576,779 565,726|510,716 497,775 422,766|465,734 465,781|425,761 437,826 430,925 404,951 374,915|332,693 332,825|273,693 245,750 256,823 286,842 304,774 295,708 273,693|228,654 217,698 194,687|209,676 191,752 195,884|151,704 138,715|146,703 140,859","693,-107 280,88 726,279 250,163 270,145 286,164 401,299 191,394 658,622 495,644 537,666 573,666 683,885"];function O3(i){let t=W("#22ab90",{roughness:.6}),e=W("#ffffff",{roughness:.9,map:Le("#eeeef0","110,100,110",40,.3)}),n=(x,b,I=0)=>W("#ffffff",{roughness:.9,map:oe(Math.round(x*90),Math.round(b*90),(R,A,P)=>{R.fillStyle="#eeeef0",R.fillRect(0,0,A,P),R.strokeStyle="#14916e",R.lineWidth=6;for(let L=0,w=P;w>0;L++,w-=33){R.beginPath(),R.moveTo(0,w),R.lineTo(A,w+dt()*3-1.5);for(let D=L%2*34+I;D<A;D+=68)R.moveTo(D,w),R.lineTo(D+dt()*3-1.5,w-33);R.stroke()}})}),s=0,r=(x,b,I,R=.75,A=!0)=>{let[P,L]=he(i,x,b);return I+=.006*s++,C(P,e,L,I,.3,L/2,0,-.15),A&&C(P,t,L+.06,.09,.38,L/2,I,-.15),R&&C(P,t,L,R,.02,L/2,0,.01),[P,L]},o=ot(603,893),a=ot(622,942),c=ot(596.3,895.4),l=ot(628,958.5),f=ot(592.8,898.6),m=ot(574.8,905.4),h=ot(578.2,913.8),u=ot(612,945),d=ot(618,962);r(a,o,2.75),r(o,c,2.75),r(c,u,2.75);{let x=fl([o,a,ot(612,946),c]),b=Z(i,qt(x,.1),E.slab,0,2.6,0);b.rotation.x=-Math.PI/2}{let[x,b]=he(i,l,a);C(x,e,b,2.6,.3,b/2,0,-.15),ne(x,b,2.6,n(b,2.6),b/2,1.3,.02),C(x,E.grey,b*.8,.06,1.4,b/2,2.62,.3).rotation.x=.16,r(u,d,2.6,0),Bn(i,E.slab,E.slab,[[612,945],[622,942],[628,958.5],[618,962]].map(I=>ot(...I)),2.5)}let _=W("#8f8b91",{roughness:.5}),g=(x,b,I,R,A,P)=>{C(x,_,b,I,.04,R,A,P),wt(x,new Et(.03,.03,b,6).rotateZ(Math.PI/2),_,ee(Math.floor(I/.17),L=>[R,A+.1+L*.17,P+.02])),C(x,E.slot,.03,I,.03,R,A,P+.06)};{let[x,b]=r(f,m,3.2,.55),[I,R]=r(m,h,3.2,.55),A=b-4;C(x,t,1.35,2.5,.06,A,0,.03),g(x,.95,2.05,A,.22,.06),C(x,E.slab,2.2,.22,.7,A,0,.36),C(I,E.slab,R-.3,.24,.5,R/2,0,.26);let P=Z(i,qt(fl([ot(593,899.7),ot(575.5,906.2),ot(578.2,913.8),ot(597.5,907)]),.1),E.slab,0,3.05,0);P.rotation.x=-Math.PI/2;let[L,w]=he(i,ot(597,897.6),ot(592.6,899.4));g(L,w,2.5,w/2,0,0),C(L,E.grey,w+.3,.05,1.1,w/2,2.55,.4).rotation.x=.2}{let x=(b,I)=>W("#ffffff",{roughness:.95,map:oe(Math.round(b*90),Math.round(I*90),(R,A,P)=>{R.fillStyle="#14916e",R.fillRect(0,0,A,P);let L=31,w=(D,B)=>[D*L+B%2*L/2+(ue(D*7.3+B*3.1)-.5)*27,B*L*.9+(ue(D*2.9+B*5.7)-.5)*24];R.fillStyle="#eceaea";for(let D=-1;D*L*.9<P+L;D++)for(let B=-1;B*L<A+L;B++){let N=w(B,D),U=D%2?1:0,G=[[1,0],[U,1],[U-1,1],[-1,0],[U-1,-1],[U,-1]].map(([z,X])=>w(B+z,D+X)),O=G.map((z,X)=>{let $=G[(X+1)%6],H=(N[0]+z[0]+$[0])/3,Q=(N[1]+z[1]+$[1])/3,ht=Math.hypot(H-N[0],Q-N[1])||1;return[H-(H-N[0])/ht*3,Q-(Q-N[1])/ht*3]});R.beginPath(),O.forEach((z,X)=>X?R.lineTo(...z):R.moveTo(...z)),R.closePath(),R.fill()}})});for(let[b,I]of[[ot(569,924.6),ot(549.7,932)],[ot(549.7,932),ot(546,966)]]){let[R,A]=he(i,b,I);C(R,e,A,2,.35,A/2,0,-.18),ne(R,A,2,x(A,2),A/2,1,.01)}}{let x=ot(638,902),b=ot(653,948),[I,R]=he(i,b,x);{let A=I;C(A,e,R,2.1,.3,R/2,0,-.15);let P=new bt;P.moveTo(0,0);for(let L=0;L<R-.3;L+=.78)P.lineTo(L+.02,.2),P.lineTo(L+.14,.62),P.lineTo(L+.27,.2),P.quadraticCurveTo(L+.5,.05,L+.78,.18);P.lineTo(R,0),P.closePath(),Z(A,qt(P,.1),e,0,2.1,-.3),wt(A,new Et(.22,.22,.75,10),E.grey,ee(Math.floor(R/1.55),L=>[.9+L*1.55,2.2,.28]))}}let p=1.8,y=4.5,M=4.7,[v,T]=ot(575.5,922.5),S=new Pt;S.position.set(v,0,T),S.rotation.y=Math.PI+.36,i.add(S),C(S,e,y,M,y,0,0,0),C(S,e,y+.16,.12,y+.16,0,M-.05,0),C(S,e,y+.04,.4,y+.04,0,M,0);for(let x=0;x<4;x++){let b=new Pt;b.rotation.y=x*Math.PI/2,S.add(b),x&&ne(b,2.32,M-.1,n(2.32,M-.1),0,(M-.1)/2,y/2+.015);for(let R of[-1,1]){let A=y/2-1.15;ne(b,A,M-.1,n(A,M-.1,R*9),R*(1.15+A/2),(M-.1)/2,y/2+.015);let P=new bt;P.moveTo(0,0),P.lineTo(.5,0),P.lineTo(.12,M+.2),P.lineTo(0,M+.2),P.closePath();let L=Z(b,qt(P,.5),e,R*(y/2-.3)+.25,0,y/2-.02);L.rotation.y=-Math.PI/2;let w=ne(b,.5,M+.1,n(.5,M+.1),R*(y/2-.3),(M+.1)/2,y/2+.305);w.rotation.x=-Math.atan(.38/(M+.2))}let I=new bt;I.moveTo(-.24,0),I.lineTo(.24,0),I.lineTo(.24,.25),I.quadraticCurveTo(.16,.55,0,.62),I.quadraticCurveTo(-.16,.55,-.24,.25),I.closePath();for(let R of[-1,1])Z(b,qt(I,.25),e,R*(y/2-.32),M+.35,y/2-.25)}Z(S,new Et(p,p,.5,36),t,0,M+.55,0),vi(S,t,p,0,M+.78,0,.82);{let x=new bt,b=1.05,I=y/2+.02;x.moveTo(-b,0),x.lineTo(-b,2.75),x.lineTo(b,2.75),x.lineTo(b,0),x.closePath(),Z(S,new Pe(x),t,0,0,I);let R=new bt;[[-.62,.4],[-.62,2.12],[-.5,2.15],[-.48,2.27],[-.34,2.31],[-.3,2.45],[.3,2.45],[.34,2.31],[.48,2.27],[.5,2.15],[.62,2.12],[.62,.4]].forEach((A,P)=>P?R.lineTo(...A):R.moveTo(...A)),R.closePath(),Z(S,new Pe(R),E.dark,0,0,I+.01),g(S,1.22,1.7,0,.42,I+.01),g(S,.8,.2,0,2.11,I+.01),g(S,.6,.13,0,2.31,I+.01),[.42,.28,.14].forEach((A,P)=>C(S,E.slab,2.3+P*.12,A,.75+P*.36,0,0,I+(.75+P*.36)/2)),C(S,e,2.1,1.6,.06,0,2.75,y/2),ne(S,1.75,1.35,new Fe({roughness:.9,map:oe(700,540,(A,P,L)=>{A.fillStyle="#eeeef0",A.fillRect(0,0,P,L),A.strokeStyle="#14916e",A.lineWidth=9,A.beginPath(),A.moveTo(12,L-12),A.lineTo(20,110),A.lineTo(P*.5,14),A.lineTo(P-14,60),A.lineTo(P-20,L-12),A.closePath(),A.stroke(),A.lineCap=A.lineJoin="round",A.lineWidth=11;let w=D=>{let[B,N]=D.split(",").map(Number);return[16+B*(P-32)/1e3,110+N*(L-122)/1e3]};for(let D of Tu[0].split("|"))A.beginPath(),D.split(" ").forEach((B,N)=>N?A.lineTo(...w(B)):A.moveTo(...w(B))),A.stroke();A.fillStyle="#14916e";for(let D of Tu[1].split(" "))A.beginPath(),A.arc(...w(D),9,0,7),A.fill()})}),0,3.5,y/2+.07)}}function B3(i){let[e]=he(i,ot(566,1056,6.8),ot(535,1094,6.8)),n=12.6,s=18.5,r=W("#ffffff",{map:Le("#c99f92","110,70,60",30,.1)}),o=W("#9c655b"),a=W("#d9bfa4"),c=(d,_,g,p)=>{for(let M of[-1,1]){let v=Z(d,new Ze(p*.27,.07,6,24),E.plainWhite,_,g,.1);v.scale.set(1,2.9,.5),v.rotation.z=M*Math.PI/4}let y=new bt;for(let[M,v]of[[1,y],[.88,y.holes]]){let T=v===y?y:new we;for(let S=0;S<4;S++){let x=S*Math.PI/2,b=x+Math.PI/2;S||T.moveTo(Math.cos(x)*p*M,Math.sin(x)*p*M),T.quadraticCurveTo(Math.cos(x+Math.PI/4)*p*.36*M,Math.sin(x+Math.PI/4)*p*.36*M,Math.cos(b)*p*M,Math.sin(b)*p*M)}v!==y&&v.push(T)}Z(d,new Pe(y),E.plainWhite,_,g,.09)};C(e,r,n,6.2,s,n/2,0,-s/2),C(e,o,n+.04,1.4,s+.04,n/2,6.2,-s/2),C(e,r,n+.12,.12,s+.12,n/2,6.16,-s/2),C(e,r,n/2,.1,.14,n*.3,6.72,0),C(e,r,n*.39,.1,.14,n*.8,6.98,0);let l=(d,_,g=_/2)=>{let p=new bt;[[0,0],[0,.85],[.25,.85],[.3,.62],[.52,.6],[.95,0],[g-.65,0],[g-.25,.6],[g+.25,.6],[g+.65,0],[_-.95,0],[_-.52,.6],[_-.3,.62],[_-.25,.85],[_,.85],[_,0],[_,-.2],[0,-.2]].forEach((M,v)=>v?p.lineTo(...M):p.moveTo(...M)),p.closePath(),Z(d,qt(p,.25),o,0,7.6,-.25)};l(e,n,7.83);let f=new Pt;f.position.x=n,f.rotation.y=Math.PI/2,e.add(f);for(let d=0;d<3;d++){let _=new Pt;_.position.x=d*s/3,f.add(_),l(_,s/3),C(_,E.slot,s/3-1.4,2.6,.06,s/6,3.2,0),wt(_,new Wt(.03,.9,.03),E.iron,ee(14,g=>[.9+g*.25,3.7,.1])),C(_,r,.5,6,.5,.25,0,.2)}C(e,o,3.5,3.3,.08,4.1,2.9,0);{let d=new bt;d.moveTo(-1.5,0),d.lineTo(1.5,0),d.lineTo(1.5,.6),d.quadraticCurveTo(1.3,1.9,0,2.6),d.quadraticCurveTo(-1.3,1.9,-1.5,.6),d.closePath(),Z(e,new Pe(d),E.slot,4.1,3.45,.06);for(let _ of[-.5,.15,.85])C(e,E.plainWhite,.5,1.5,.03,4.1+_,4.1,.06),C(e,E.glass,.4,1.4,.03,4.1+_,4.15,.08);wt(e,new Wt(.03,1.1,.03),E.iron,ee(22,_=>[2.65+_*.138,4,.14])),C(e,E.iron,3,.05,.05,4.1,4.55,.14)}C(e,E.slot,3.4,2.4,.06,4.1,.1,0),C(e,W("#0f5d4b"),3.65,2.44,.1,9.95,3.86,0),c(e,9.95,5.08,1.08),ne(e,4.6,.36,ke("MUHAMMADU BEERE ABDULSALAM",'800 92px "Instrument Sans",sans-serif',"#d9dade",1024,80),4.3,6.42,.06);let m=new Pt;m.position.set(10.07,0,3.9),m.scale.set(.94,.91,1),e.add(m);let h=new bt;h.moveTo(-2.6,0),h.lineTo(-2.6,3.9),h.lineTo(2.6,3.9),h.lineTo(2.6,0),h.lineTo(2.1,0),h.lineTo(2.1,2.5),h.quadraticCurveTo(0,3.5,-2.1,2.5),h.lineTo(-2.1,0),h.closePath(),Z(m,qt(h,.5),a,0,0,-.25);let u=new bt;u.moveTo(-2.35,2.2),u.lineTo(-2.35,2.95),u.lineTo(-2.1,2.85),u.quadraticCurveTo(0,3.55,2.1,2.85),u.lineTo(2.35,2.95),u.lineTo(2.35,2.2),u.lineTo(2.1,2.4),u.quadraticCurveTo(0,3.25,-2.1,2.4),u.closePath(),Z(m,qt(u,.66),o,0,0,-.33),C(m,a,5.5,.1,.7,0,3.9,0);for(let d of[-2,2])Z(m,new Et(.05,.08,.14,8),E.plainWhite,d,4.07,0),Z(m,new Ge(.13,12,8),E.plainWhite,d,4.25,0);ne(m,3.9,.39,ke("KOFAR DAUDU B\u1EB8\u1EB8R\u1EB8",'800 104px "Instrument Sans",sans-serif',"#2a2422",1200,120),0,3.62,.27)}function Pu(i,t){let e=new be,n=[];for(let s=0;s<26;s++){let r=s*2.4,o=Math.cos(r),a=Math.sin(r),c=1.5-s/26*1.7,l=(m,h,u)=>[o*m-a*u,h,a*m+o*u],f=m=>[2.7*m,c*m*1.25-1.9*m*m];for(let m=0;m<5;m++){let[h,u]=f(m/5),[d,_]=f((m+1)/5);n.push(...l(h,u,-.03),...l(d,_,0),...l(h,u,.03))}for(let m=1;m<19;m++){let h=m/19,[u,d]=f(h),[_,g]=f(Math.min(h+.05,1)),p=.62*Math.sin(Math.PI*(h*.8+.14));for(let y of[-1,1])n.push(...l(u,d,0),...l(_,g,0),...l(u+.26,d-.16-h*.3,y*p))}}e.setAttribute("position",new Qt(n,3)),e.computeVertexNormals(),wt(i,new Et(.2,.3,1,12).translate(0,.5,0),zn(W("#94806a"),"palm"),t.map(([s,r,o])=>[s,0,r,1,o,1])),wt(i,e,W("#5b7f3c",{side:Se}),t.map(([s,r,o],a)=>[s,o,r,1,1,1,a]))}function Gi(i,t,e="#5d8c34"){let n=[];for(let o=0;o<170;o++){let a=1-2*(o+.5)/170,c=Math.sqrt(1-a*a),l=o*2.39996,f=[Math.cos(l)*c,a,Math.sin(l)*c],m=.9+dt()*.28,h=()=>(dt()-.5)*.34,u=f.map(d=>d*m);n.push(u[0]+h(),u[1]+h(),u[2]+h(),u[0]+h(),u[1]+h(),u[2]+h(),u[0]+h(),u[1]+h(),u[2]+h())}let r=new be;r.setAttribute("position",new Qt(n,3)),r.computeVertexNormals(),wt(i,new Ge(.92,9,6),E.hedge,t),wt(i,r,W(e,{side:Se}),t)}function k3(i,t){let e=r=>{let o=[];for(let c=0;c<(r?22:26);c++){let l=c*2.4,f=Math.cos(l),m=Math.sin(l),h=r?-1.32-c%3*.11:1.35-c/24*1.65,u=r?.55+c%4*.16:.95+c%4*.08,d=r?1.55:1.25,_=Math.cos(h),g=Math.sin(h),p=r?.35:.75,y=(v,T,S=0)=>[f*(_*v)-m*T,g*v-S,m*(_*v)+f*T],M=18;o.push(...y(0,-.02),...y(u,0),...y(0,.02));for(let v=0;v<M;v++){let T=(v/(M-1)-.5)*(r?.95:3.7),S=.085,x=I=>{let R=u+Math.cos(I)*.62*d,A=Math.sin(I)*.62*d;return[...y(R,A,v%2*.04*p)]},b=I=>{let R=u+Math.cos(I)*d,A=Math.sin(I)*d;return y(R,A,.14+Math.abs(I)*.05)};o.push(...y(u,0),...x(T-S),...x(T+S),...x(T-S),...b(T),...x(T+S))}}let a=new be;return a.setAttribute("position",new Qt(o,3)),a.computeVertexNormals(),a},n=e(!1),s=e(!0);for(let[r,o,a,c]of t){let l=new Pt;l.position.set(r,0,o),l.rotation.z=-c,i.add(l),Z(l,new Et(.14,.2,a,12),zn(W("#ab9278"),"palm"),0,a/2,0),Z(l,new Et(.34,.16,.9,10),E.trunk,0,a-.2,0),Z(l,n,W("#5c8a45",{side:Se}),0,a,0),Z(l,s,W("#a9825a",{side:Se}),0,a-.1,0)}}function z3(i,t){let e=W("#ffffff",{map:Le("#8c9c44","190,140,95",0,.12)}),n=[];for(let o of t){let a=o.map(m=>ot(...m));Je(i,e,a,.045);let c=a.map(m=>m[0]),l=a.map(m=>m[1]),f=1500;for(let m=0;m<f;m++){let h=Math.min(...c)+dt()*(Math.max(...c)-Math.min(...c)),u=Math.min(...l)+dt()*(Math.max(...l)-Math.min(...l));Iu([h,u],a)&&n.push([h,.1,u,.7+dt(),.3+dt()*.8,.7+dt(),m])}}let s=new be,r=[];for(let o=0;o<9;o++){let a=o*2.4,c=Math.cos(a),l=Math.sin(a);r.push(c*.05-l*.03,-.12,l*.05+c*.03,c*.05+l*.03,-.12,l*.05-c*.03,c*.28,.16+o%3*.06,l*.28)}s.setAttribute("position",new Qt(r,3)),s.computeVertexNormals(),wt(i,s,W("#86a53a",{side:Se}),n)}function Zc(i,t,e=0){let n=[],s=[];for(let[d,_,g,p]of t){s.push([d,p/2,_,g*.1+.05,p,g*.1+.05]);for(let y=0;y<16;y++){let M=y*2.4,v=g*Math.sqrt(y/16)*.82,T=g*(.3+dt()*.2);n.push([d+Math.cos(M)*v,p+g*(.1+dt()*.45),_+Math.sin(M)*v,T,T*.8,T,M])}for(let y=0;y<12;y++){let M=y*2.4+1+d,v=ue(d*3.1+_+y),T=g*(.5+.55*ue(_*1.7+y)),S=g*(.13+v*.13);n.push([d+Math.cos(M)*T,p+g*(.05+(1.08-T/g)*(.5+v*.5)),_+Math.sin(M)*T,S,S*.75,S,M])}}let o=zn(W("#84694f"),"bark"),a=new Et(1,1,1,14,8),c=a.attributes.position;for(let d=0;d<c.count;d++){let _=c.getY(d)+.5,g=Math.atan2(c.getZ(d),c.getX(d)),p=(.86+.55*Math.exp(-_*9)+.12*_**4)*(1+(.05+.1*Math.exp(-_*7))*Math.sin(g*5+_*2));c.setX(d,c.getX(d)*p),c.setZ(d,c.getZ(d)*p)}a.computeVertexNormals(),wt(i,a,o,s);for(let d=0;d<5;d++){let _=.62+d%2*.16;wt(i,new Et(.022,.066,_,8).translate(0,_/2,0).rotateZ(-.62-d%3*.14).rotateY(d*1.257),o,t.map(([g,p,y,M],v)=>[g,M-y*.36,p,y,y,y,v*1.9]))}let l=wt(i,(()=>{let d=new Ge(1,11,8),_=d.attributes.position;for(let g=0;g<_.count;g++){let p=.86+.28*Math.abs(Math.sin(_.getX(g)*9+_.getY(g)*7)*Math.cos(_.getZ(g)*8));_.setXYZ(g,_.getX(g)*p,_.getY(g)*p,_.getZ(g)*p)}return d.computeVertexNormals(),d})(),W("#ffffff"),n),f=new re;if(n.forEach((d,_)=>l.setColorAt(_,f.set(["#47702f","#557f38","#3d6329","#658a40"][_%4]))),e){let d=[];n.forEach(([_,g,p,y],M)=>{if(t[Math.floor(M/28)][2]<e)for(let v=0;v<30;v++){let T=ue(M*30+v)*1.5-.5,S=ue(M*30+v+.5)*6.28,x=Math.sqrt(1-Math.min(T*T,1));d.push([_+Math.cos(S)*x*y*1.04,g+T*y*.84,p+Math.sin(S)*x*y*1.04,.03+ue(M+v*3.7)*.03])}}),wt(i,new Ge(1,6,4),W("#f6efdc"),d).castShadow=!1}let m=n.map((d,_)=>[d,_]).filter(([d])=>Math.hypot(d[0]-95,d[2]-80)<195);if(!m.length)return;let h=wt(i,Jc(),E.leaves,m.map(([d])=>d));h.userData.web=!0,h.castShadow=!1;let u=wt(i,Jc(),E.leaves,m.map(([[d,_,g,p,y,M,v]])=>[d,_+y*.06,g,p*1.16,y*1.2,M*1.16,v+2]));u.userData.web=!0,u.castShadow=!1,m.forEach(([,d],_)=>{h.setColorAt(_,f.set(["#55803a","#618f45","#4a7333","#6f9a4c"][d%4])),u.setColorAt(_,f.set(["#7da650","#8cb85f","#6d9846","#9bbf68"][d%4]))})}var $r;function Jc(){if($r)return $r;let i=[],t=[],e=[],n=54,s=new Y,r=new Y,o=new Y;for(let a=0;a<n;a++){let c=1-2*(a+.5)/n,l=Math.sqrt(1-c*c),f=a*2.39996;s.set(Math.cos(f)*l,c,Math.sin(f)*l),r.set(dt()-.5,dt()-.5,dt()-.5).cross(s).normalize(),o.crossVectors(s,r).addScaledVector(s,.5-dt()).normalize();let m=.34+dt()*.16,h=.93+dt()*.14,u=(d,_)=>[s.x*h+(r.x*d+o.x*_)*m,s.y*h+(r.y*d+o.y*_)*m,s.z*h+(r.z*d+o.z*_)*m];for(let[d,_]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])i.push(...u(d,_)),t.push(s.x,s.y,s.z),e.push((d+1)/2,(_+1)/2)}$r=new be;for(let[a,c,l]of[["position",i,3],["normal",t,3],["uv",e,2]])$r.setAttribute(a,new Qt(c,l));return $r}var Iu=([i,t],e)=>{let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[o,a]=e[s],[c,l]=e[r];a>t!=l>t&&i<(c-o)*(t-a)/(l-a)+o&&(n=!n)}return n};var Xe=i=>i.map(t=>ot(...t));function ll(i,t,e,n,s){let r=[],o=[];return e.forEach(([a,c],l)=>{let[f,m]=e[Math.max(l-1,0)],[h,u]=e[Math.min(l+1,e.length-1)],d=Math.hypot(h-f,u-m),_=-(u-m)/d*n/2,g=(h-f)/d*n/2;r.push([a+_,c+g]),o.unshift([a-_,c-g])}),Je(i,t,[...r,...o],s)}var Kc=[[-121,692],[0,612],[335,346],[345,378],[372,378],[395,352],[612,438],[606,474],[595.5,522],[584,552],[578,594],[552,713],[470,742],[330,776],[150,812],[50,816],[-17,822],[-50,797],[-101,762],[-124,747]],G3=[[205,852],[330,826],[430,806],[520,775],[585,850],[592,900],[545,985],[485,1062],[380,985],[240,940],[160,925]],wu=(i,t=0)=>{let e=i.map(s=>ot(...s,t)),n=[];return e.forEach(([s,r],o)=>{let[a,c]=e[(o+1)%e.length],l=Math.hypot(a-s,c-r),f=Math.max(1,Math.round(l/1.1));for(let m=0;m<f;m++){let h=m/f,u=m?(ue(o*31+m)-.5)*.9+Math.sin(m*.45+o)*.55:0;n.push([s+(a-s)*h-(c-r)/l*u,r+(c-r)*h+(a-s)/l*u])}}),n},V3=[[600,470],[700,480],[845,690],[850,900],[760,920],[600,925],[560,780]],H3=[[100,846],[250,832],[400,806],[500,768],[572,712],[610,612],[635,510]],hl=[[[-260,20],[0,135],[250,300],[370,306],[560,362],[860,438],[1280,672],[1394,729],[1536,794],[1600,823]],[[-250,735],[0,527],[200,379],[290,316],[370,304]],[[905,450],[960,330],[1060,130],[1150,-60],[1190,-260]],[[-160,800],[0,850],[105,960],[150,1080],[155,1500]],[[150,985],[250,965],[350,1005],[480,1082],[560,1020],[640,975],[660,1080],[680,1450]]],Qc=.79,Qr=Xe([[654.5,534],[625.5,669],[609,776],[617,815],[646.4,885.3],[655,900],[840,930],[848,700],[700,692],[684,620],[684,534]]);function ii(i,t){let e=1/0,n=!1;Qr.forEach(([r,o],a)=>{let[c,l]=Qr[(a+1)%Qr.length],f=c-r,m=l-o,h=Math.min(1,Math.max(0,((i-r)*f+(t-o)*m)/(f*f+m*m)));e=Math.min(e,Math.hypot(i-r-f*h,t-o-m*h)),o>t!=l>t&&i<r+(t-o)/m*f&&(n=!n)});let s=n?1:Math.min(1,Math.max(0,1-(e-2)/6.5));return Qc*s*s*(3-2*s)}function W3(i){let t=Qr.map(h=>h[0]),e=Qr.map(h=>h[1]),n=Math.min(...t)-10,s=Math.min(...e)-10,r=Math.ceil((Math.max(...t)+10-n)/1.2),o=Math.ceil((Math.max(...e)+10-s)/1.2),a=[],c=[],l=[];for(let h=0;h<=o;h++)for(let u=0;u<=r;u++){let d=n+u*1.2,_=s+h*1.2,g=ii(d,_);a.push(d,g?g+.015:-.04,_),c.push(d,-_)}let f=h=>a[h*3+1];for(let h=0;h<o;h++)for(let u=0;u<r;u++){let d=h*(r+1)+u,_=d+1,g=d+r+1,p=g+1;Math.max(f(d),f(_),f(g),f(p))>0&&l.push(d,g,_,_,g,p)}let m=new be;m.setAttribute("position",new Qt(a,3)),m.setAttribute("uv",new Qt(c,2)),m.setIndex(l),m.computeVertexNormals(),Z(i,m,E.forecourt).castShadow=!1}var xi=(i,t)=>{let e=Math.cos(.337),n=Math.sin(.337);return[.8+i*e+t*n,2.3+t*e-i*n]};function X3(i){let e=[[[[700,288],[768,488],[515,568],[486,470]].map(([h,u])=>[(h-1207)*.1543,(u-358)*.1543])],[[[-34.2,-5.4],[-60.2,-5.3],[-60.4,-26],[-34.3,-26.4]]],[[[-34.3,30.6],[-60,28.4],[-59.6,6.6],[-34,7.8]],1],[[[30.7,-52.5],[30.4,-35],[8.8,-34.4],[9,-60.5]]],[[[-8,-33.4],[-26.4,-32.4],[-27.2,-49],[-23.6,-58.4],[-22.6,-66.8],[-9.4,-68.4]],1,[[-8,-33.4],[-26.4,-32.4],[-27,-50.5],[-8.5,-51]],[[-8.5,-51.2],[-26,-51],[-22.6,-66],[-9.4,-68]]],[[[-34.3,-34.2],[-60,-32.8],[-59.6,-47.6],[-34.2,-49.6]]],[[[23.8,35.2],[15.6,47.8],[8.8,48.4],[8.8,34.2]]],[[[-7,34.5],[-7.5,46],[-26.5,45],[-26.5,34.3]]],[[[-34.6,36],[-34.2,47],[-58.4,43.4],[-58.4,36]]]].map(([h,u,...d],_)=>[_?h.map(g=>xi(...g)):h,u,d.length?d.map(g=>g.map(p=>xi(...p))):null]),n=W("#ffffff",{map:Yc("#b2a897","#938a7a")}),s=[],r=[[],[]],o=[],a=[],c=h=>Math.sign(h.reduce((u,d,_)=>{let g=h[(_+1)%h.length];return u+d[0]*g[1]-g[0]*d[1]},0)),l=(h,u)=>{let d=c(h),_=h.map((p,y)=>{let M=h[(y+1)%h.length],v=Math.hypot(M[0]-p[0],M[1]-p[1]),T=[(M[0]-p[0])/v,(M[1]-p[1])/v];return[p[0]-T[1]*u*d,p[1]+T[0]*u*d,...T]}),g=_.map((p,y)=>{let M=_[(y+_.length-1)%_.length],v=M[2]*p[3]-M[3]*p[2],T=((p[0]-M[0])*p[3]-(p[1]-M[1])*p[2])/v;return[M[0]+M[2]*T,M[1]+M[3]*T]});return g.every((p,y)=>{let M=g[(y+1)%g.length];return(M[0]-p[0])*_[y][2]+(M[1]-p[1])*_[y][3]>2})?g:null},f=(h,u,d)=>h.flatMap((_,g)=>{let p=h[(g+h.length-1)%h.length],y=h[(g+1)%h.length],M=(S,x)=>{let b=Math.hypot(S[0]-_[0],S[1]-_[1]);return[_[0]+(S[0]-_[0])*x/b,_[1]+(S[1]-_[1])*x/b]},v=M(p,u),T=M(y,u);return ee(d+1,S=>{let x=S/d,b=1-x;return[0,1].map(I=>v[I]*b*b+_[I]*2*x*b+T[I]*x*x)})}),m=(h,u,d)=>h.forEach((_,g)=>{let p=h[(g+1)%h.length],y=Math.hypot(p[0]-_[0],p[1]-_[1]);d((_[0]+p[0])/2,(_[1]+p[1])/2,y+u,Math.atan2(_[1]-p[1],p[0]-_[0]),g%2*.0025)});for(let[h,u,d]of e){let _=f(h,1.7,5);Je(i,n,_,.11);for(let p of d||[h]){for(let M of[2.2,3]){let v=l(p,M);v&&m(v,.13,(T,S,x,b,I)=>s.push([T,.118+I,S,x,1,.13,b]))}for(let M of[5.4,6.2]){let v=l(p,M);v&&m(f(v,1.9,1),.13,(T,S,x,b,I)=>s.push([T,.118+I,S,x,1,.13,b]))}let y=l(p,2.6);y&&a.push(y[0])}if(u){let p=(d||[h])[0],y=p.reduce((T,S)=>T+S[0],0)/4,M=p.reduce((T,S)=>T+S[1],0)/4,v=ee(16,T=>{let S=.337+T*Math.PI/8,x=T%2?2.3:3;return[y+Math.sin(S)*x,M+Math.cos(S)*x]});m(v,.1,(T,S,x,b,I)=>s.push([T,.118+I,S,x,1,.13,b]))}let g=0;_.forEach((p,y)=>{let M=_[(y+1)%_.length],v=Math.hypot(M[0]-p[0],M[1]-p[1]),T=Math.max(1,Math.round(v/.62)),S=Math.atan2(p[1]-M[1],M[0]-p[0]);if(!(v<.01)){o.push([(p[0]+M[0])/2,.11,(p[1]+M[1])/2,v+.2,1,1,S]);for(let x=0;x<T;x++){let b=(x+.5)/T;r[g++%2].push([p[0]+(M[0]-p[0])*b,.17,p[1]+(M[1]-p[1])*b,v/T,1,1,S])}}})}wt(i,new Wt(1,.012,1),W("#e6dcc4"),s).castShadow=!1,wt(i,new Wt(1,.06,.44),W("#94614a"),o).castShadow=!1,wt(i,new Wt(1,.2,.2),W("#e6d3a8"),r[0]),wt(i,new Wt(1,.2,.2),W("#70402f"),r[1]);for(let[h,u]of[...a,...Lu.filter(d=>d[2]<3).map(([d,_])=>xi(d,_))])C(i,E.concrete,1.15,.42,1.15,h,.1,u,.337),C(i,E.trunk,.8,.02,.8,h,.51,u,.337);Je(i,E.pavers,[[57,-26],[51.5,-16.5],[44,-7.5],[36.6,-8.5],[36.6,-28.5],[41,-34.5]].map(h=>xi(...h)),.1);for(let h=0;h<7;h++){let[u,d]=xi(39.4,-26+h*2.7);C(i,E.brick,5,.012,.1,u,.106,d,.337).castShadow=!1}}var Lu=[[-15.5,-59.6,4.6,4],[-20.2,-64.4,4,4],[-46.1,-40.2,3.6,3],[-46.9,-15.5,3.2,3],[-16.2,40.9,3.9,3.2],[18,-42.5,3,2.6],[-47.6,42.4,2.9,2.6],[-47.1,18.4,2.1,2.2],[-16.7,-42,1.8,1.8],[27.5,-44.4,2.2,2.2],[11.9,-55.3,2.3,2.2],[-22.5,-50.7,2.2,2.2],[-36.3,27.3,2.4,2.2],[-57.6,26.8,2.5,2.2],[-57.6,9.6,2.2,2.2],[-56.4,-8.8,2.2,2.2],[-55.6,-21,2,2.2],[-23.6,-36.2,1.8,1.8],[-37.4,-9.4,1.6,1.8],[-36.9,10,1.7,1.8],[-37.9,-44.5,1.7,1.8],[-55,-35.4,1.9,2],[-54.7,-43.5,2.6,2.4],[11.6,36.2,1.9,2],[13,44.2,1.6,1.8],[-11,43.2,2.3,2.2],[-24,43,2.2,2.2],[-24,37,1.8,2],[-76.8,-24,2,2]];function q3(i,t,e){let n=new Fe({roughness:.85,map:oe(512,512,(T,S,x)=>{T.fillStyle="#9c7a4c",T.fillRect(0,0,S,x);for(let b=0;b<8;b++)for(let I=-1;I<5;I++)T.fillStyle=["#cba873","#c5a16b","#d0ae7a","#c8a56f"][(I*3+b*5+20)%4],T.fillRect(I*128+b%2*64+1.5,b*64+1.5,125,61)})}),s=new Fe({transparent:!0,alphaTest:.4,side:Se,roughness:.5,map:oe(256,256,(T,S)=>{T.strokeStyle="#4a4947",T.lineWidth=12,T.strokeRect(6,6,S-12,S-12),T.lineWidth=9;let x=(...b)=>{T.beginPath(),T.moveTo(b[0],b[1]);for(let I=2;I<b.length;I+=2)T.lineTo(b[I],b[I+1]);T.stroke()};x(128,0,128,256),x(0,128,256,128),x(0,0,256,256),x(256,0,0,256),x(128,40,216,128,128,216,40,128,128,40),T.strokeRect(66,66,124,124),T.lineWidth=12,T.beginPath(),T.arc(128,128,14,0,7),T.stroke()})}),r=[],o=[],a=[],c=[],l=[],f=[],m=[],h=[],u=[],d=[],_=[],g=[],p=[];for(let T of t)T.forEach((S,x)=>{if(!x)return;let b=T[x-1],I=Math.hypot(S[0]-b[0],S[1]-b[1]),R=Math.atan2(b[1]-S[1],S[0]-b[0]),A=Math.cos(R),P=Math.sin(R),L=Math.max(1,Math.round(I/8.2)),w=I/L,D=(B,N,U,G,O,z,X)=>{let $=b[0]+A*N+P*U,H=b[1]-P*N+A*U;e($,H)&&B.push([$,G+z/2,H,O,z,X,R])};for(let B=0;B<L;B++){let N=B*w,U=w-.7-3.1,G=1.7;D(f,N+.35,G,0,.7,2.75,.6),D(m,N+.35,G-.31,.75,.16,1.8,.03),D(h,N+.35,G,2.75,.86,.13,.76),D(u,N+.35,G,2.88,1,1,1);for(let[O,z]of[[1.475,1.55],[w-.775,1.55]])D(c,N+O,G,0,z,.62,.3),D(a,N+O,G,.62,z,.5,.31),D(l,N+O,G,1.12,z,1.42,1);D(r,N+2.25+U/2,G,0,U,2.62,.36),D(o,N+2.25+U/2,G,2.62,U+.14,.12,.5);for(let O of[.62,.95])D(a,N+2.25+U/2,G,O,U+.01,.17,.38);for(let O=0;O<3;O++){let z=N+(O+.5)*w/3,X=w/3;D(p,z,3.35,0,X+.02,zi+.07,2.9),D(d,z,.75,0,X,1.05,.85),D(_,z,0,0,X,.48,.3);for(let H of[.6,1.2])D(g,z,0,H,X,.04,.04);let $=Math.round(X/.16);for(let H=0;H<$;H++)D(g,z+((H+.5)/$-.5)*X,0,.47,.022,.8,.022)}}});let y=new Wt(1,1,1),M=(T,S)=>wt(i,y,T,S);M(n,[...r,...c,...f]),M(W("#8a4434"),a),M(E.brick,[...o,...h]),M(W("#7d3f30"),m),M(W("#7d4034"),_),M(E.iron,g),M(E.hedge,d),M(E.court,p),wt(i,new Qn(1,1),s,l).castShadow=!1;let v=(T,S,x)=>wt(i,T.translate(0,S-.5,0),x,u);v(new Et(.17,.1,.42,6),.42,W("#4a433b",{roughness:.4})),v(new pn(.21,.3,6),.78,E.dark),v(new Et(.03,.09,.22,8),.11,E.dark),v(new Ge(.035,8,6),.96,E.dark)}function Wc(i,t,e,n,s){let r=s?4.6:4.9,o=t.map(p=>ot(...p,r)),a=Math.hypot(o[1][0]-o[0][0],o[1][1]-o[0][1]),c=3/a,l=(p,y)=>[y[0]+(p[0]-y[0])*c,y[1]+(p[1]-y[1])*c],f=l(o[0],o[1]),m=l(o[3],o[2]),h=s?l(o[1],o[0]):o[0],u=s?l(o[2],o[3]):o[3],d=n?[.95,2.2]:s?[.64,2.7]:[1,2.35];Bn(i,kn(),E.slab,[h,f,m,u],r-.06),Bn(i,E.cream,E.slab,o,.1,r),Je(i,E.pink,o,.14);let _=(p,y,M,v)=>{let[T,S]=he(i,p,y),x=new bt,b=.005;x.moveTo(b,0),x.lineTo(S-b,0),x.lineTo(S-b,r),x.lineTo(b,r),x.closePath(),x.holes=M(S).map(([I,R])=>Zs(I,R,v)),Z(T,qt(x,.36),kn(),0,0,-.36);for(let[I,R]of M(S))dl(T,I,.02,R,v,R>.9?.34:.27,7,0,!1,E.trim);return[T,S]};for(let[p,y]of s?[[o[2],o[1]],[o[0],o[3]]]:[[o[2],o[1]]]){let[M,v]=_(p,y,n?T=>ee(7,S=>[(S+.5)*T/7,T/7*.35]):T=>{let S=T/5*.345;return ee(5,x=>[(x+.5)*T/5,S])},n?2.5:s?2.7:2.15);n&&(C(M,W("#9a8671"),v-.8,r-.4,.1,v/2,.1,-2.94),C(M,E.slot,1.1,2.3,.1,v/2,.14,-2.88)),(e||n)&&(ne(M,4.2,.62,ke(e?"\u0645\u0643\u0627\u0646 \u0627\u0644\u0648\u0636\u0648\u0621 \u0644\u0644\u0631\u062C\u0627\u0644":"\u0645\u0643\u0627\u0646 \u0627\u0644\u0648\u0636\u0648\u0621 \u0644\u0644\u0646\u0633\u0627\u0621",'700 112px "Geeza Pro","Noto Naskh Arabic",serif',"#2a211c",1024,160),v/2,s?4.26:4.28,.05).scale.setScalar(s?.8:1),ne(M,3.4,.5,ke(e?"MEN ABLUTION":"WOMEN ABLUTION",'700 110px "Instrument Sans",sans-serif',"#2a211c",1024,150),v/2,s?3.86:3.72,.05).scale.setScalar(s?.8:1))}for(let[p,y]of[[o[1],f],[m,o[2]],...s?[[h,o[0]],[o[3],u]]:[]])_(p,y,M=>[[M/2,d[0]]],d[1]);let g=W("#8d6f55");for(let[p,y]of[[f,h],[u,m]]){let[M,v]=he(i,p,y),T=s?13:Math.floor((v-1)/1.75);if(s)for(let S=0;S<T;S++){let x=n?v/2+(S-6+(S<3?-.45:S>9?.45:0))*(v-.8)/13.9:(S+.5)*v/T;C(M,g,.54,1.5,.04,x,1.87,0),C(M,E.dark,.42,1.4,.04,x,1.92,.01)}else for(let S=0;S<T;S++){let x=v/2+(S-(T-1)/2)*1.75;C(M,g,.74,2.2,.05,x,1.95,0),C(M,E.glass,.5,2.05,.04,x,2.02,.02),C(M,g,.84,.12,.14,x,4.12,.02)}}o.forEach((p,y)=>{let M=o[(y+1)%4],v=Math.hypot(M[0]-p[0],M[1]-p[1]),T=Math.atan2(p[1]-M[1],M[0]-p[0]);for(let[S,x,b]of[[0,.14,.36],[.14,.16,.56],[.3,.12,.74]])C(i,E.brick,v+b-.008,x,b,(p[0]+M[0])/2,r+S+y%2*.004,(p[1]+M[1])/2,T)})}function Au(i,[t,e]){let n=new Pt,s=4.7,r=4,o=3.4,a=W("#8d5a40"),c=new bt;n.position.set(t,0,e),n.rotation.y=.68+Math.PI,i.add(n),c.moveTo(-s/2,0),c.lineTo(s/2,0),c.lineTo(s/2,o),c.lineTo(-s/2,o),c.closePath(),Z(n,qt(c,r),kn(),0,0,-r/2);for(let[f,m,h]of[[0,.1,.14],[.14,.2,.16],[.3,.29,.12]])C(n,E.brick,s+m*2,h,r+m*2,0,o+f,0);C(n,E.slab,s,.04,r,0,o+.4,0);let l=(f,m,h,u,d,_)=>{let g=new Pt;g.rotation.y=f,n.add(g),C(g,a,u+.3,_+.3,.06,h,d-.15,m),C(g,a,u+.56,.2,.16,h,d+_+.04,m+.03),C(g,E.glass,u,_,.05,h,d,m+.03)};for(let f of[-1.1,1.1])l(0,r/2,f,.9,1.05,1.35);for(let f of[-1,1])l(f*Math.PI/2,s/2,0,.9,1.05,1.35);l(Math.PI,r/2,0,1,.05,2.25)}function Y3(i){let[e,n,s,r]=[[-56,673],[10,650],[49,760],[-17,783]].map(A=>ot(...A,7.5)),[o,a]=he(i,s,n),c=Math.hypot(r[0]-s[0],r[1]-s[1]),l=1.3,f=2.2,m=868,h=A=>{let P=kn().clone();return P.color.set(A),zn(P,"stone")},u=h("#f1ddcf"),d=h("#dcc5b0"),_=h("#fbf4ea"),g=W("#a79c8e"),p=W("#96583a",{roughness:.7}),y=W("#5d3826",{roughness:.7}),M=(A,P,L,w,D,B,N)=>{let U=new bt;return U.moveTo(0,0),U.lineTo(L-P,0),U.lineTo(L-P,N-B),U.lineTo(0,N-B),U.closePath(),Z(o,qt(U,D-w),A,P,B,w)},v=A=>a*(1-(A-1024)/m),T=v(1795),S=[v(1325),v(1142)],x=5.6;M(u,f,a,-c,-f,0,3.6),M(u,0,T,-x,l,0,3.6),M(u,...S,-f,l,0,3.6),M(u,S[1],a,-f,0,0,3.6);for(let[A,P,L,w]of[[g,3.6,4.05,.02],[d,4.05,6.95,0],[_,6.95,7.5,.02]]){M(A,-w,a+w,-c-w,w,P,L);for(let[D,B]of[[0,T],S])M(A,D-w,B+w,0,l+w,P,L)}for(let[A,P,L,w]of[[0,a,-c,0],[0,T,0,l],[...S,0,l]])C(o,E.tealRoof,P-A,.06,w-L,(A+P)/2,7.5,(L+w)/2);let b=[[0,l],[T,l],[T,0],[S[0],0],[S[0],l],[S[1],l],[S[1],0],[a,0],[a,-c],[0,-c]];b.forEach((A,P)=>{let L=b[(P+1)%b.length],w=Math.abs(L[0]-A[0]),D=Math.abs(L[1]-A[1]);for(let[B,N,U]of[[0,.16,.36],[.16,.18,.62],[.34,.14,.86]])C(o,E.brick,w+U,N,D+U,(A[0]+L[0])/2,7.5+B+P%2*.004,(A[1]+L[1])/2)}),M(E.pink,0,S[0],-c,0,.02,.16);for(let A=1;A<=10;A++)C(o,E.cream,.36,3.5,.36,T+(S[0]-T)*A/11,.1,-.2);for(let A=0;A<5;A++)C(o,E.cream,.36,3.5,.36,.2,.1,-c+.2+(c-x)*A/5);let I=(A,P,L,w,D,B=0)=>{C(A,p,w+.36,D+.36,.1,P,L-.18,B+.02),C(A,p,w+.62,.16,.2,P,L+D+.1,B+.05),C(A,E.glass,w,D,.06,P,L,B+.06),C(A,E.slot,.05,D,.05,P,L,B+.09)},R=(A,P,L)=>{C(A,y,1.9,2.5,.1,P,.1,L+.02),C(A,E.wood,1.6,2.35,.06,P,.1,L+.06),C(A,E.slot,.03,2.35,.04,P,.1,L+.09)};for(let A=0;A<7;A++){let P=T+(S[0]-T)*(A+.5)/7;A===3?R(o,P,-f):I(o,P,1,1.3,1.6,-f),A<6&&I(o,T+(S[0]-T)*(A+.5)/6,4.75,1.3,1.4)}for(let[A,P]of[[.4,3.05],[4.35,2.4]]){C(o,y,.74,P+.1,.08,T/2,A-.05,l),C(o,E.glass,.5,P,.06,T/2,A,l+.02);for(let L=0;L<=4;L++)C(o,E.greyRoof,.5,.05,.05,T/2,A+(P-.05)*L/4,l+.04)}{let[A]=he(i,r,s);for(let P of[887,832,773,715])I(A,c*(918-P)/323,4.75,1.2,1.4);R(A,c-x-1.4,-f)}{let[A]=he(i,n,e);for(let P of[715,773,832,887])I(A,c*(P-595)/323,4.75,1.2,1.4)}{let[A,P]=he(i,e,r),L=E.plainWhite,w=W("#3b2f29",{roughness:.3}),D=8.85,B=2.5,N=.94,U=6.6-N,G=Math.asin(.8/N),O=(z,X,$,H)=>{let Q=new bt;return Q.absarc(0,0,X,$,H,!1),Q.absarc(0,0,z,H,$,!0),Q.closePath(),Q};for(let z=0;z<8;z++){let X=D+z*B,$=new bt,H=U+N*Math.cos(G);$.moveTo(-.8,5),$.lineTo(.8,5),$.lineTo(.8,H),$.absarc(0,U,N,Math.PI/2-G,Math.PI/2+G,!1),$.closePath(),Z(A,new Pe($),w,X,0,.03);for(let Q=0;Q<5;Q++){let ht=Math.PI/2-G-.06+(G+.06)*2*Q/5,vt=(G+.06)*.4;Z(A,qt([O(N+.02,N+.34,ht,ht+vt)],.1),Q%2?E.cream:E.brick,X,U,0)}Z(A,qt([O(N-.05,N+.02,Math.PI/2-G,Math.PI/2+G)],.08),L,X,U,0);for(let Q of[-.8,-.27,.27,.8])C(A,L,.05,H-5,.07,X+Q,5,.04);for(let Q of[4.98,H-.03])C(A,L,1.65,.05,.08,X,Q,.04);for(let Q of[-1,1]){let ht=C(A,L,.04,.5,.06,0,0,0);ht.position.set(X+Q*.2,H+.21,.05),ht.rotation.z=-Q*.75}z<7&&C(A,E.cream,B-1.86,.3,.1,X+B/2,H-.16,.03)}for(let z of[D-1.1,D+7*B+1.1])C(A,E.cream,.36,.3,.1,z,6,.03);for(let z of[6.4,P-6.4]){C(A,w,1.6,1.62,.04,z,5,.02);for(let X of[-.8,-.27,.27,.8])C(A,L,.05,1.62,.07,z+X,5,.04);for(let X of[4.98,6.6])C(A,L,1.65,.05,.08,z,X,.04)}ne(A,1.65,.36,ke("LIBRARY",'800 120px "Instrument Sans",sans-serif',"#1d1a18",640,140),6.4,7.18,.06);{let z=Z(A,new Et(.34,.34,.06,30),y,11.6,3.83,.04);z.rotation.x=Math.PI/2;let X=Z(A,new Et(.28,.28,.06,30),E.cream,11.6,3.83,.06);X.rotation.x=Math.PI/2,ne(A,.42,.36,ke("\u0645\u062D\u0645\u062F",'700 210px "Diwan Thuluth","Geeza Pro",serif',"#4a2a1a",256,220),11.6,3.83,.1)}C(A,W("#6d6a5c"),2.3,.52,.06,16.6,3.57,.03),ne(A,2.1,.46,ke("\u0645\u0635\u0644\u0649 \u0627\u0644\u0646\u0633\u0627\u0621",'700 130px "Geeza Pro","Noto Naskh Arabic",serif',"#f6f2e8",760,170),16.6,3.83,.08);for(let z=1;z<7;z++)I(A,D+z*B,1,1.5,1.75);for(let z of[6.4,P-6.4]){let X=new bt,$=3.85;X.moveTo(-1.45,0),X.lineTo(1.45,0),X.lineTo(1.45,$),X.lineTo(-1.45,$),X.closePath(),X.holes=[Zs(0,.88,2.25)],Z(A,qt(X,.3),u,z,0,2.3),dl(A,z,2.62,.88,2.25,.32,7,0,!1,E.trim);for(let H of[-1,1])C(A,u,.25,$,2.3,z+H*1.325,0,1.15);C(A,E.slab,2.9,.1,2.6,z,$-.1,1.3);for(let[H,Q,ht]of[[$,.14,.14],[$+.14,.34,.16]])C(A,E.brick,2.9+Q,ht,2.6+Q/2,z,H,1.3+Q/4);R(A,z,0);for(let H=0;H<2;H++)C(A,E.pink,1.75,.16,.35,z,H*.16,2.95-H*.35)}}}function Z3(i){let[e,n]=he(i,ot(594,468,7.2),ot(568,548,7.2)),s=W("#96583a",{roughness:.7}),r=(l,f,m,h)=>{C(e,s,m+.36,h+.36,.1,l,f-.18,.02),C(e,s,m+.62,.16,.2,l,f+h+.1,.05),C(e,E.glass,m,h,.06,l,f,.06),C(e,E.slot,.05,h,.05,l,f,.09)};for(let[l,f]of[[.1,1.5],[.28,1.5],[.56,1.05],[.67,1.05],[.93,1.05]])r(l*n,4.5,f,1.35),l<.9&&r(l*n,1.15,f,1.35);C(e,E.brick,n,.22,.1,n/2,3.55,.02),ne(e,n,.42,new Fe({roughness:.85,map:oe(64,64,(l,f)=>{l.fillStyle="#e3c25f",l.fillRect(0,0,f,f),l.strokeStyle="#f4ead0",l.lineWidth=9,l.beginPath(),l.moveTo(0,12),l.lineTo(32,48),l.lineTo(64,12),l.stroke(),l.fillStyle="#f4ead0",l.fillRect(0,54,f,10)},[Math.round(n/.42),1])}),n/2,6.98,.03),ne(e,2.5,.28,ke("\u0645\u0628\u0646\u0649 \u0627\u0644\u0625\u062F\u0627\u0631\u0629",'700 112px "Geeza Pro","Noto Naskh Arabic",serif',"#23201d",1024,150),n*.42,6.5,.04),ne(e,2.5,.22,ke("ADMINISTRATIVE BLOCK",'800 84px "Instrument Sans",sans-serif',"#23201d",1024,110),n*.42,6.22,.04);let o=n*.74,a=Math.round(o/.3);wt(e,new Wt(.04,1,.04),E.dark,ee(a,l=>[l*o/a,.62,2.5]));for(let l of[.35,1])C(e,E.dark,o,.04,.04,o/2,l,2.5);for(let l=0,f=Math.round(o/.9);l<f;l++)C(e,l%2?E.cream:E.brick,o/f*.99,.2,.2,(l+.5)*o/f,.04,2.68);Gi(e,ee(Math.round(o/.9),l=>[.5+l*.9,.45,1.75,.5+l*7%4*.04]));let c=n*.84;C(e,E.cream,3,.4,1.7,c,3.05,.85),C(e,E.brick,3.3,.2,2,c,3.45,.85);for(let l of[-1.2,.5,1.2])C(e,E.cream,.32,3.05,.32,c+l,0,1.45);C(e,E.slot,1.1,2.3,.05,c+.3,.1,.03),C(e,E.pink,3.4,.14,2,c,0,1);{let l=new Pt;l.position.set(-3.4,0,-2.2),e.add(l);let f=new bt;f.moveTo(-2,0),f.lineTo(2,0),f.lineTo(2,3.5),f.lineTo(-2,3.5),f.closePath(),Z(l,qt(f,3.2),kn(),0,0,-1.6);for(let[m,h]of[[.15,3.45],[.4,3.6]])C(l,E.brick,4+m*2,.17,3.2+m*2,0,h,0);Z(l,new Pe(new bt(Zs(.9,.5,2.1).getPoints())),E.slot,0,0,1.63),C(l,s,1.25,1.6,.08,-.8,1.1,1.62),C(l,E.glass,.95,1.3,.06,-.8,1.25,1.66)}}var zi=.6,J3=()=>{let i=Xe(Kc),t=i.map((e,n)=>{let s=i[(n+1)%i.length],r=Math.hypot(s[0]-e[0],s[1]-e[1]),o=(s[0]-e[0])/r,a=(s[1]-e[1])/r,c=n<6?0:3;return[e[0]-a*c,e[1]+o*c,o,a]});return t.map((e,n)=>{let s=t[(n+t.length-1)%t.length],r=s[2]*e[3]-s[3]*e[2],o=((e[0]-s[0])*e[3]-(e[1]-s[1])*e[2])/r;return Math.abs(r)<.02?[e[0],e[1]]:[s[0]+s[2]*o,s[1]+s[3]*o]})};function K3(i,t){let e=new Pt;e.position.y=zi,i.add(e);let n=Je(i,E.ground,ee(48,_=>[Math.cos(_/24*Math.PI)*780,Math.sin(_/24*Math.PI)*780]).reverse(),-.06);n.castShadow=!1,Je(i,E.forecourt,Xe(V3),0),hl.forEach((_,g)=>ll(i,E.road,Xe(_),g<2?15:g<4?11:6,.02+g*.002)),ll(i,E.path,Xe(hl[1]),.9,.06);{let _=Xe(hl[0]),g=[],p=[[684,727],[818,870]].map(y=>y.map(M=>(M-433)*.2953));_.slice(1).forEach(([y,M],v)=>{let[T,S]=_[v],x=Math.hypot(y-T,M-S),b=Math.round(x/1.2);for(let I=0;I<b;I++){let R=(I+.5)/b,A=T+(y-T)*R;p.every(([P,L])=>A<P||A>L)&&g.push([A,.1,S+(M-S)*R,x/b*.995,1,1,Math.atan2(S-M,y-T)])}}),wt(i,new Wt(1,.24,1.6),E.concrete,g)}ll(i,E.road,Xe(H3),11,.03),Je(i,E.earth,wu(G3),.035),Je(i,E.forecourt,wu([[556,700],[628,690],[606,780],[640,900],[568,868],[512,786],[520,768]]),.028),Je(i,E.court,Xe(Kc),.08),Bn(i,E.concrete,E.court,J3(),zi+.08),X3(e);let s=Xe([[486.7,721],[571,565],[370,380],[166,478],[158,466],[20,601],[10,588],[8.8,799],[367,378],[364,352]]),r=(_,g)=>s.every(([p,y])=>Math.hypot(p-_,y-g)>10),o=Xe([[-130,697],[-9,598],[324,332]]),a=Xe([[398,342],[616,429]]);Je(i,E.court,Xe([[0,612],[335,346],[328,337],[-5,603]]),.08),Je(i,E.court,Xe([[395,352],[612,438],[615,433],[397,346]]),.08);for(let _ of[o,a])ll(i,E.concrete,_.map(([g,p])=>[g-(_===o?1.4:-.6),p-1.9]),3,.05);q3(i,[Xe([[-101,763],[-124,748],[-121,690.5],[-9,598],[324,332]]),a,Xe(Kc.slice(6,-2))],r),Je(i,E.forecourt,Xe([[-121,689],[-131,697],[-152,722],[-127,750]]),.06);let c=new Un(Xe([[612,470],[590,600],[558,730],[480,758],[330,792],[160,828]]).map(_=>new Y(_[0],0,_[1]))).getSpacedPoints(190),l=wt(i,new Wt(.98,.2,.22),W("#ffffff"),c.slice(1).map((_,g)=>[(_.x+c[g].x)/2,.12,(_.z+c[g].z)/2,1,1,1,Math.atan2(c[g].z-_.z,_.x-c[g].x)])),f=new re;for(let _=0;_<190;_++)l.setColorAt(_,f.set(_%2?"#22211f":"#f0efec"));Wc(e,[[205,444],[262,396],[284,420],[228,468]],!0),Wc(e,[[60,564],[122,514],[140,540],[82,588]],!0,!1,!0),Au(e,ot(147,505,3.6)),Au(e,ot(52,585,3.6)),Wc(e,[[58,781],[136,781],[136,813],[58,813]],!1,!0,!0);for(let[_,g]of[[143,783],[144,791],[144.5,799]]){let[p,y]=ot(_,g,1),M=W("#1b1c1e",{roughness:.45});Z(e,new Et(1.05,1.05,1.9,28),M,p,1.25,y),Z(e,new Et(.32,1.05,.42,28),M,p,2.41,y),Z(e,new Et(.3,.3,.12,20),M,p,2.68,y),C(e,E.concrete,2.3,.3,2.3,p,0,y)}Y3(e);for(let[_,g]of[[[[568,548],[594,468],[606,472],[584,552]],7.2],[[[-48,651],[1,625],[10,650],[-48,671]],4.2]]){let p=_.map(y=>ot(...y,g));Bn(e,kn(),g>7.3?E.tealRoof:E.slab,p,g),p.forEach((y,M)=>{let v=p[(M+1)%p.length],T=Math.hypot(v[0]-y[0],v[1]-y[1]),S=Math.atan2(y[1]-v[1],v[0]-y[0]);C(e,E.brick,T+.5,.35,.5,(y[0]+v[0])/2,g+M%2*.006,(y[1]+v[1])/2,S)})}{let[_,g]=he(e,ot(-82,736,6.5),ot(-101,765,6.5));for(let p=0;p<4;p++){let y=2.6+p*2.55;y+1.1<g&&(C(_,E.slot,2.2,.75,.04,y,2.85,.01),wt(_,new Ze(.24,.025,4,8),E.greyRoof,ee(4,M=>[y-.8+M*.53,3.22,.05])))}}Z3(e);for(let[_,g]of[[-40,690],[-2,672],[3,700],[30,740]]){let[p,y]=ot(_,g,7.9);C(e,E.plainWhite,1,.75,.42,p,7.5,y,.34);let M=Z(e,new Et(.26,.26,.03,16).rotateX(Math.PI/2),E.dark,p-.08+.07,7.9,y+.22,.34);M.castShadow=!1}for(let[_,g,p]of[[[[-81,732],[-34,766],[-51,794],[-100,761]].map(y=>ot(y[0]-1,y[1]+4,6.5)),6.5,E.concrete],[[[550,588],[574,594],[563,628]].map(y=>ot(...y,3.6)),3.6,E.cream]])Bn(e,kn(),E.slab,_,g),_.forEach((y,M)=>{let v=_[(M+1)%_.length];C(e,p,Math.hypot(v[0]-y[0],v[1]-y[1])+.2,g>5?.1:.4,.35,(y[0]+v[0])/2,g-.05+M%2*.006,(y[1]+v[1])/2,Math.atan2(y[1]-v[1],v[0]-y[0]))});{let[_,g]=he(e,[-27,-54.5],[-33.3,-51.9]);C(_,E.slot,g,4.2,.35,g/2,3.6,0),C(_,W("#1b1c20",{roughness:.45}),g-.12,4.08,.02,g/2,3.66,.19);for(let p of[.8,g/2,g-.8])C(_,E.greyRoof,.25,3.6,.25,p,0,0)}for(let[_,g,p]of[[...ot(228,645,1.5),1],[...ot(57,704,1.5),.78]]){let y=new Pt;y.position.set(_,0,g),y.scale.setScalar(p),y.rotation.y=.337,e.add(y);let M=W("#ffffff",{map:oe(512,32,(T,S,x)=>{T.fillStyle="#6e6a70",T.fillRect(0,0,S,x),T.fillStyle="#4a474d";for(let b=0;b<64;b++)T.fillRect(b*8,0,1.6,x)})}),v=(T,S,x,b,I,R=40)=>Z(y,new Et(x,S,b,R).rotateY(Math.PI/R),T,0,I+b/2,0);v(E.pink,5,5,.12,.02),v(E.granite,3.9,3.9,.72,.1),v(E.granite,3.35,3.35,1.25,.1),v(E.slot,3.05,3.05,.03,1.33),v(E.greyRoof,2.35,2.35,.42,1.2,8),v(M,2.4,1,.62,1.62,8),v(E.greyRoof,.85,.85,.34,2.24,24);for(let T=0;T<4;T++){let S=new Pt;S.rotation.y=Math.PI/4+T*Math.PI/2,y.add(S),C(S,E.granite,.5,1.5,1.35,0,.1,3.55)}}{let _=(M,v)=>ot(98+M*15.57+v*8.75,714-M*5.57+v*24.25,3.5),g=(M,v)=>M>=0&&v>=0&&M<7&&v<4&&!(M<2&&v>1),p=(()=>{let M=new Qn(1,1,8,10).rotateX(-Math.PI/2),v=M.attributes.position;for(let T=0;T<v.count;T++){let S=v.getX(T)*2,x=v.getZ(T)*2;v.setY(T,(1-S*S)**.8*(1-x**4)-.4-.12*(1-x*x)*S**4)}return M.computeVertexNormals(),M})(),y=ee(28,M=>[M%7,Math.floor(M/7)]).filter(M=>g(...M));for(let[M,v]of[[0,"#85707a"],[1,"#e2d9cb"]])wt(e,p,W(v,{side:Se}),y.filter(([T,S])=>(T+S)%2===M).map(([T,S])=>{let[x,b]=_(T+.5,S+.5);return[x,3.85,b,4.9,.9,7.6,.345]}));wt(e,new Et(.06,.06,3.4),E.greyRoof,ee(40,M=>[M%8,Math.floor(M/8)]).filter(([M,v])=>g(M,v)||g(M-1,v)||g(M,v-1)||g(M-1,v-1)).map(M=>{let[v,T]=_(...M);return[v,1.7,T]}))}for(let _ of[[[205,444],[262,396],[284,420],[228,468]],[[60,564],[122,514],[140,540],[82,588]],[[52,822],[52,788],[130,788],[130,822]],[[568,548],[594,468],[606,472],[584,552]],[[-56,673],[10,650],[49,760],[-17,783]]])Bn(i,kn(),E.slab,_.map(g=>ot(...g,5)),zi+.05);Bn(i,kn(),E.slab,[[-151.6,48.5],[-135.7,58.4],[-142.3,68.7],[-157.6,58.5]],zi+.05),Bn(i,kn(),E.slab,[[550,588],[574,594],[563,628]].map(_=>ot(..._,3.6)),zi+.05);let m=.337;[[486,731.2,m,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0630\u0648 \u0627\u0644\u0642\u0631\u0646\u064A\u0646 \u0627\u0644\u063A\u0645\u0628\u0631\u064A","SHEIKH SULU GAMBARI GATE",2],[571.1,574.9,1.309,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0639\u0627\u0644\u0645","SHEIKH ALIMI GATE",1],[369.2,390,m+Math.PI,"\u0628\u0627\u0628 \u0627\u0644\u062F\u0643\u062A\u0648\u0631 \u0623\u0628\u0648\u0628\u0643\u0631 \u0633\u0631\u0643\u064A","DR. ABUBAKAR SARAKI GATE",6],[168,487,.7+Math.PI,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0622\u062F\u0645 \u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0627\u0644\u0625\u0644\u0648\u0631\u064A","SHEIKH ADAM ABDULLAHI AL-ILORY GATE",5],[19.4,611.2,.76+Math.PI,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0645\u062D\u0645\u062F \u0643\u0645\u0627\u0644 \u0627\u0644\u062F\u064A\u0646","SHEIKH MUHAMMAD KAMALDEEN GATE",4],[8,809.2,0,"\u0628\u0627\u0628 \u0627\u0644\u0625\u0645\u0627\u0645 \u0645\u062D\u0645\u062F \u0627\u0644\u062B\u0627\u0646\u064A","IMAM MUHAMMAD THANI GATE",3]].forEach(([_,g,...p])=>N3(i,t,ot(_,g,7),...p)),bu(i,ot(126,862,8.6),Math.PI/2,"KOFAR SHEIKH ALIMI"),bu(i,ot(656,508,8),-.28,"KOFAR SHEIKH ABDULSALAMI",!0),U3(i),F3(i),O3(i),w3(i),Pu(e,[...[[33,-40.5,6],[15.3,-32.3,5],[22,-32.3,5],[.4,-46.8,5.5],[.2,-40,5.5],[-14,-30.6,5],[-20.6,-30.6,5.5],[-30.2,-14.9,6.5],[-30,-38,5.5],[-30,-46.4,6],[-40.5,-30.2,5.5],[-53.8,-30.2,6],[-30.2,18,6],[-42,33.2,6],[-38.5,.9,4.5],[-66.5,-36,5.5],[-83.7,.8,5.5],[-13.4,31.2,5],[-20.3,31.4,5.5],[-30,42.5,6],[20,31.6,5],[32.7,-15.9,5],[33.2,-22.3,5]].map(([_,g,p])=>[...xi(_,g),p]),[...ot(70,754,4),7]]),Zc(e,[...Lu.map(([_,g,p,y])=>[...xi(_,g),p,y]),...[[38,650,2.6,2.4],[42,672,2.4,2.4]].map(([_,g,p,y])=>[...ot(_,g,3),p,y])],3);for(let[_,g,p,y,M]of[[-65.8,-17,17.2,3.6,1],[-66.2,19.4,16.2,4,1],[-40.1,1.1,11.4,3.2,0],[-53.4,1.4,6.8,3.2,0],[.6,-43.6,13.4,3.2,1],[-66.8,-35.4,10.2,3.8,1],[-83,1.4,15.2,3.8,0],[-103.7,1.4,11,2.6,0]]){let[v,T]=xi(_,g),S=new Pt,x=Math.round(p/.62);S.position.set(v,0,T),S.rotation.y=.337+(M?Math.PI/2:0),e.add(S),C(S,W("#4a3628"),p,.14,y,0,.04,0);let b=.95;for(let[L,w,D,B]of[[p-.5,b,0,y/2-.25-b/2],[p-.5,b,0,b/2+.25-y/2],[b,y-.5-b*2,p/2-.25-b/2,0],[b,y-.5-b*2,b/2+.25-p/2,0]]){let N=C(S,E.hedge,L,1.05,Math.max(w,.05),D,.08,B),U=N.geometry.attributes.uv;for(let G=0;G<U.count;G++)U.setX(G,U.getX(G)*Math.max(.5,(L>w?L:w)/2.4))}let I=wt(S,Jc(),E.leaves,ee(Math.round(p/.55)*4,L=>[(Math.floor(L/4)+.5)*.55-p/2+.1,1.06,[-1,-.62,.62,1][L%4]*(y/2-.42),.4,.18,.4,L])),R=new re;for(let L=0;L<I.count;L++)I.setColorAt(L,R.set(["#5f9238","#74a746","#4f7f30","#86b552"][L*7%4]));I.userData.web=!0,I.castShadow=!1;let A=Math.max(2,Math.round(y/.62)),P=[...ee(x*2,L=>[(L%x+.5)*p/x-p/2,.16,L<x?y/2:-y/2,p/x]),...ee(A*2,L=>[L<A?p/2:-p/2,.16,(L%A+.5)*y/A-y/2,y/A,1,1,Math.PI/2])];for(let L of[0,1])wt(S,new Wt(1,.2,.2),W(L?"#d9bf83":"#633a2c"),P.filter((w,D)=>D%2===L))}let h=[[596,655],[595,769.5],[420,796],[360,808],[300,818],[240,826],[560,860],[598,880],[240,640]].map(_=>ot(..._)),u=h.length-1,d=_=>_>=u?zi:0;h.push(...[[1.4,-38.4],[-9.6,-30.4],[-25.2,-30.4],[-30.2,-34.8],[-34.9,-30.2],[-30.3,-10.8],[-48.5,-30.2],[-30,27.6],[-47.1,33.2],[-44.6,1.2],[-55.6,1.2],[-65.9,-10],[-65.8,24],[-76.6,1.2],[22.7,31.6],[10.9,31.6],[-24.6,31.2],[9.4,-32.4],[26,-32.4],[33.2,-18.3]].map(_=>xi(..._))),wt(i,new Et(.06,.09,6.4,8),E.greyRoof,h.map(([_,g],p)=>[_,3.2+ii(_,g)+d(p),g])),wt(i,new Wt(1.5,.06,.95).rotateX(.3),E.slot,h.map(([_,g],p)=>[_,6.5+ii(_,g)+d(p),g,1,1,1,p])),wt(i,new Wt(.2,.09,.8).translate(0,0,.6),E.plainWhite,h.map(([_,g],p)=>[_,5.7+ii(_,g)+d(p),g,1,1,1,p])),z3(i,[[[500,962],[512,950],[525,962],[538,985],[522,1005],[512,1025],[488,1058],[470,1052],[440,1030],[466,1032],[488,1030],[508,1e3],[498,980]],[[465,975],[488,968],[496,990],[486,1014],[462,1012],[452,994]],[[200,925],[240,925],[282,945],[330,960],[342,985],[325,978],[280,952],[240,950],[205,955]]]),Zc(i,[[...ot(572,948,5),6,5],[...ot(592,958,5),6.4,5.6],[...ot(584,975,5),4.8,4.6]]),$3(i),B3(i),Q3(i),j3(i),e5(i),A3(i),E3(i),R3(i),C3(i)}function $3(i){let t=Xe([[160,958],[215,955],[280,957],[330,984],[400,1020],[488,1064],[520,1030],[552,990]]),e=[],n=[];t.slice(1).forEach((u,d)=>{let _=t[d],g=Math.hypot(u[0]-_[0],u[1]-_[1]),p=Math.atan2(_[1]-u[1],u[0]-_[0]),y=Math.round(g/3.4);for(let M=0;M<y;M++){let v=I=>[_[0]+(u[0]-_[0])*I,_[1]+(u[1]-_[1])*I],[T,S]=v((M+.5)/y),[x,b]=v(M/y);e.push([T,1.1,S,g/y,2.2,.2,p]),n.push([x,1.15,b,.45,2.3,.34,p])}}),wt(i,new Wt(1,1,1),W("#ffffff",{map:Le("#d2bba4","90,60,50",40,.12)}),e),wt(i,new Wt(1,1,1),W("#74303a"),n),wt(i,new Wt(1,1,1),W("#8f4a4a"),e.map(([u,,d,_,,,g])=>[u,2.24,d,_,.1,.3,g])),wt(i,new Ze(.24,.012,4,12),W("#4a3a34"),e.flatMap(([u,,d,_,,,g])=>ee(6,p=>{let y=((p+.5)/6-.5)*_;return[u+Math.cos(g)*y,2.5,d-Math.sin(g)*y,1,1,1,g+(p%2?1:2.1)]})));let[s,r]=ot(168,945),o=new Pt,a=W("#8b8d90",{roughness:.6}),c=[],l=[];o.position.set(s,0,r),o.rotation.y=.5,i.add(o);for(let u=0;u<4;u++)for(let d=0;d<3;d++)c.push([(u-1.5)*2.1,4.6,(d-1)*2.2,.16,9.2,.16]);for(let u of[2.6,5.2,7.6]){for(let d=0;d<3;d++)l.push([0,u,(d-1)*2.2,6.4,.12,.1]);for(let d=0;d<4;d++)l.push([(d-1.5)*2.1,u,0,.1,.12,4.5])}wt(o,new Wt(1,1,1),a,[...c,...l]),C(o,a,7.6,.25,5.4,0,9.2,0);for(let u of[-1,1]){let d=Z(o,new Et(1.45,1.45,5,28),W("#a08d80"),u*1.65,10.95,0);d.rotation.x=Math.PI/2}let f=new Pt,[m,h]=ot(150,916,5);f.position.set(m,0,h),f.rotation.y=-.25,i.add(f),C(f,W("#d9b24a"),12,5.4,10,0,0,0);for(let u of[-1,1]){let d=C(f,E.redRoof,12.8,.12,5.6,0,5.75,u*2.6);d.rotation.x=u*.22}for(let u of[1.2,3.6])for(let d of[-3,0,3])C(f,E.glass,1,1.1,.1,d,u,5),C(f,E.glass,.1,1.1,1,6,u,d)}function j3(i){let t=Xe([[380,296],[470,320],[560,344],[700,378],[860,420]]),e=new Un(t.map(([m,h])=>new Y(m,0,h))),n=e.getSpacedPoints(120),s=n.length*2,r=new re,o=ee(s,m=>{let h=n[m>>1],u=m%2?0:2.3;return[h.x+(dt()-.5)*1.4,2.15+dt()*.4,h.z-5.2-u+dt()*.8,1+dt()*.35,.55,1+dt()*.35,dt()*3]}),a=wt(i,new pn(1.05,1,8),W("#ffffff",{roughness:.8}),o);for(let m=0;m<s;m++)a.setColorAt(m,r.set(["#d9c9b4","#b98a6a","#8f97a8","#c7a6a0","#e6e1d6","#4f78a3","#3f8f78","#a8533f","#c9a24e"][Math.floor(dt()*9)]));wt(i,new Et(.025,.025,2.2,5),E.greyRoof,o.map(([m,,h])=>[m,1.1,h])),wt(i,new Wt(1,1,1),E.beigeRoof,o.filter((m,h)=>h%3).map(([m,,h,,,,u])=>[m,.4,h,1.5,.8,.8,u]));let c=E.haze=new Ls({color:"#a3afb4",fog:!1,toneMapped:!1}),l=new bt;l.moveTo(-95,-4);for(let[m,h]of[[-70,2.5],[-48,5],[-30,8],[-14,14],[0,17],[12,15.5],[22,12],[42,7],[66,4],[110,1.5],[150,-4]])l.lineTo(m,h);l.closePath();let f=new on(new Pe(l),c);f.position.set(-10,0,-760),i.add(f)}function Q3(i){let t=w=>{let D=new bt;return w.forEach((B,N)=>N?D.lineTo(...B):D.moveTo(...B)),D.closePath(),D},e=(w,D,B)=>new pi(w,{depth:D-B*2,bevelThickness:B,bevelSize:B,bevelSegments:2}).translate(0,0,-D/2+B),n=w=>kc(w.map(D=>{let B=D.index?D.toNonIndexed():D;for(let N of Object.keys(B.attributes))["position","normal","uv"].includes(N)||B.deleteAttribute(N);return B.clearGroups(),B})),s=(w,D,B,N,U,G)=>new Wt(w,D,B).translate(N,U,G),r=new bt;r.moveTo(-2.08,.36);for(let w of[-1.32,1.3])r.lineTo(w-.4,.3),r.absarc(w,.32,.4,Math.PI,0,!0);r.lineTo(2.1,.34),r.quadraticCurveTo(2.2,.5,2.12,.68),r.quadraticCurveTo(1.7,.84,1.05,.9),r.lineTo(-1.5,.96),r.quadraticCurveTo(-2.05,.97,-2.14,.84),r.quadraticCurveTo(-2.2,.55,-2.08,.36);let o=[[-1.62,.93],[1.12,.89]],a=[[-.95,1.42],[.3,1.43]],c=.78,l=.58,f=(w,D=0)=>{let B=[],N=[];for(let G of w){let[O,z,X,$]=G.map(Q=>new Y(...Q)),H=new Y().crossVectors(z.clone().sub(O),X.clone().sub(O)).normalize().multiplyScalar(D);for(let Q of[O,z,X,O,X,$])B.push(Q.x+H.x,Q.y+H.y,Q.z+H.z),N.push(0,0)}let U=new be;return U.setAttribute("position",new Qt(B,3)),U.setAttribute("uv",new Qt(N,2)),U.computeVertexNormals(),U},m=(w,D,B)=>{let N=[o[0][0]+(o[1][0]-o[0][0])*w,o[0][1]+(o[1][1]-o[0][1])*w],U=[a[0][0]+(a[1][0]-a[0][0])*w,a[0][1]+(a[1][1]-a[0][1])*w];return[N[0]+(U[0]-N[0])*D,N[1]+(U[1]-N[1])*D,B*(c+(l-c)*D)]},h=(w,D,B,N,U)=>U>0?[m(w,B,1),m(D,B,1),m(D,N,1),m(w,N,1)]:[m(D,B,-1),m(w,B,-1),m(w,N,-1),m(D,N,-1)],u=(w,D,B)=>{let N=X=>{let[$,H,Q]=m(w,X,1);return[[$,H,Q*.9],[$,H,-Q*.9]]},[U,G]=N(D),[O,z]=N(B);return w?[U,G,z,O]:[G,U,O,z]},d=n([new pi(r,{depth:1.5,bevelThickness:.12,bevelSize:.05,bevelSegments:3,curveSegments:8}).translate(0,0,-.75),f([h(0,1,0,1,1),h(0,1,0,1,-1),[m(1,0,1),m(1,0,-1),m(1,1,-1),m(1,1,1)],[m(0,0,-1),m(0,0,1),m(0,1,1),m(0,1,-1)]]),s(1.3,.05,1.18,-.325,1.43,0),...[-1,1].map(w=>s(.16,.12,.2,.82,.98,w*.94)),e(t([[2.06,.27],[2.22,.3],[2.26,.5],[2.1,.54]]),1.66,.03),e(t([[-2.06,.28],[-2.2,.3],[-2.27,.52],[-2.1,.57]]),1.66,.03)]),_=f([...[-1,1].flatMap(w=>[h(.13,.46,.1,.9,w),h(.5,.86,.1,.9,w)]),u(1,.08,.92),u(0,.12,.9)],.012),g=n([f([...[-1,1].flatMap(w=>[h(.1,.48,.05,.95,w),h(.485,.9,.05,.95,w)]),u(1,.03,.97),u(0,.06,.95)],.006),s(.02,.012,1.34,-2.2,.82,0),s(.012,.22,.012,-2.2,.71,.68),s(.012,.22,.012,-2.2,.71,-.68),s(.05,.1,1.1,2.25,.4,0),new Et(.03,.03,.14,8).rotateZ(Math.PI/2).translate(-2.2,.27,.5),...[-1,1].flatMap(w=>[s(.012,.5,.01,-.38,.66,w*.872),s(.012,.5,.01,.72,.64,w*.872),s(1.75,.07,.03,0,.36,w*.87),s(.14,.025,.02,-.22,.78,w*.875),s(.14,.025,.02,.86,.76,w*.875)]),s(.06,.12,1.5,2.14,.42,0),s(.06,.12,1.5,-2.13,.46,0),s(.04,.13,.7,2.15,.62,0),...[-1.32,1.3].flatMap(w=>[-1,1].map(D=>new Et(.32,.32,.2,22).rotateX(Math.PI/2).translate(w,.32,D*.76)))]),p=n([-1.32,1.3].flatMap(w=>[-1,1].flatMap(D=>[new Ze(.2,.025,6,20).translate(w,.32,D*.862),new Et(.05,.05,.02,10).rotateX(Math.PI/2).translate(w,.32,D*.868),...ee(5,B=>s(.36,.045,.015,0,0,0).rotateZ(B*Math.PI/5).translate(w,.32,D*.862))]))),y=new Et(.31,.31,1.76,14).rotateX(Math.PI/2),M=[];for(let[w,D,B]of[[616,830,-.36],[621,839,-.36],[626,848,-.36],[630,857,-.36],[634,866,-.36],[638,875,-.36],[606,755,.18],[607,744,.18]]){let[N,U]=ot(w,D);M.push([N,U,B+.05])}for(let w=0;w<6;w++)M.push([...ot(268+w*12,858+w*4),1.25]),w<5&&M.push([...ot(162+w*15,876+w%2*8,0),1.4]),w<3&&M.push([...ot(525+w*5,910+w*14),.6]);for(let[w,D,B]of[[585,880,.7],[570,888,.7],[558,896,.7],[165,831,.1],[620,560,1.3]])M.push([...ot(w,D),B]);for(let w=0;w<26;w++){let D=hl[w%3===2?1:0],B=1+Math.floor(dt()*(D.length-2)),N=dt(),[U,G]=ot(...D[B]),[O,z]=ot(...D[B+1]),X=Math.hypot(O-U,z-G),$=dt()>.5?3.6:-3.6;M.push([U+(O-U)*N-(z-G)/X*$,G+(z-G)*N+(O-U)/X*$,Math.atan2(G-z,O-U)])}let v=[[1046,1128,.95,1,"#a9adab"],[1031,1117,-2.19,1.06,"#15181f"],[1003,1096,-2.19,1.36,"#1d4fa0"],[954,1060,1.05,1,"#d9d9d4"],[961,1067,1.05,1,"#6e2d27"],[971,1073,1.05,1,"#4b5259"],[979,1083,1.05,1,"#8f9496"],[751,907.5,.12,.95,"#15171a"]],T=M.length;for(let[w,D,B,N]of v)M.push([...ot(w,D),B,N]);let S=M.map(([w,D,B,N=1])=>[w,.02+ii(w,D),D,N,1,1,B]),x=W("#ffffff",{roughness:.28,metalness:.15}),b=wt(i,d,x,S),I=new re;M.forEach((w,D)=>{I.set(v[D-T]?.[4]??["#1d2022","#b39a6c","#8f9496","#e9e9e6","#2b3036","#a6acb0","#3d3a3c","#e9e9e6"][D]??["#e9e9e6","#4b5259","#b8a27a","#a6acb0","#2b3036","#7a2a26","#35506d","#d9d9d4"][Math.floor(dt()*8)]),b.setColorAt(D,I)});let R=new Pt,[A,P]=ot(612.5,820.5);R.position.set(A,ii(A,P),P),R.rotation.y=-.31,i.add(R),Z(R,e(t([[-2.3,.4],[2.2,.4],[2.28,.95],[2,1.15],[1.45,1.9],[1.1,1.98],[-2.2,1.98],[-2.32,1.1]]),1.7,.08),E.plainWhite);for(let w of[-1,1])for(let[D,B]of[[.75,.75],[-.25,1],[-1.45,1.1]])C(R,E.glass,B,.5,.03,D,1.25,w*.855);C(R,E.glass,.03,.5,1.35,-2.3,1.3,0);let L=C(R,E.glass,.03,.78,1.4,1.76,1.16,0);L.rotation.z=.63;for(let w of[-.7,.7])C(R,W("#b3261e"),.05,.3,.14,-2.36,.85,w),C(R,W("#f2efe2"),.05,.16,.3,2.29,.8,w*.9);for(let w of[-1.45,1.4]){Z(R,y,E.dark,w,.34,0);for(let D of[-1,1]){let B=Z(R,new Et(.19,.19,.02,18),E.greyRoof,w,.34,D*.885);B.rotation.x=Math.PI/2}}for(let[w,D]of[[-2.36,.12],[2.3,.12]])C(R,E.dark,D,.2,1.72,w,.36,0);for(let w of[-1,1]){C(R,E.slot,4.2,.05,.02,0,.92,w*.856);for(let D of[.32,1.17])C(R,E.slot,.015,1.1,.02,D,.5,w*.856)}C(R,E.slot,.02,1.35,.015,-2.33,.5,0),C(R,E.plainWhite,.02,.13,.46,-2.43,.4,0);for(let[w,D]of[[-2.165,"#8f1a16"],[2.13,"#f2efe2"]])wt(i,e(t([[-.05,-.075],[.045,-.07],[.05,.06],[-.04,.075]]),.36,.02),W(D,{roughness:.15}),M.flatMap(([B,N,U,G=1])=>[-.62,.62].map(O=>[B+Math.cos(U)*w*G+Math.sin(U)*O,.7+ii(B,N),N-Math.sin(U)*w*G+Math.cos(U)*O,1,1,1,U])));wt(i,_,W("#1c262b",{roughness:.06,metalness:.35}),S),wt(i,g,E.dark,S),wt(i,n([s(.02,.13,.46,-2.285,.44,0),s(.02,.12,.46,2.285,.42,0)]),E.plainWhite,S),wt(i,p,W("#c3c6c8",{roughness:.35,metalness:.5}),S)}var t5=240;function e5(i){let t=[],e=[],n=[],s=new re,r=Xe([[-120,690],[0,608],[150,640],[150,806],[-17,816],[-140,722]]);for(let h=0;h<Bc.length;h+=6){let[u,d,_,g,p,y]=Bc.slice(h,h+6),M=_/10,v=g/10,T=nl[y]==="#e79078",S=T||M*v>110&&nl[y]>"#a",x=u===t5?3.2:S?5.6+dt():2.8+dt()*.9,b=p*Math.PI/180,I=v*(.13+dt()*.05);if(Iu([u/10,d/10],r)||u===-209&&d===-616)continue;let R=u===568&&d===-359||u===-1455&&d===252?30:0;t.push([u/10,x/2-.2-R,d/10,M-.7,x+.4,v-.7,b]),e.push([u/10,x-R,d/10,M+1,I,v+1,b]),n.push(nl[y])}let o=new be,a=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.4,1,0],[.4,1,0]];o.setAttribute("position",new Qt([[3,2,5],[3,5,4],[1,0,4],[1,4,5],[2,1,5],[0,3,4]].flat().flatMap(h=>a[h]),3)),o.computeVertexNormals();let c=wt(i,new Wt(1,1,1),zn(W("#ffffff"),"plaster"),t),l=wt(i,o,zn(W("#ffffff",{roughness:.75}),"roof"),e),f=["#cdb79a","#bfa283","#dccdb4","#b39375","#c9b48e","#a98c74"];t.forEach((h,u)=>c.setColorAt(u,s.set(f[Math.floor(dt()*6)]))),n.forEach((h,u)=>l.setColorAt(u,s.set(h))),c.castShadow=l.castShadow=!1;let m=[];for(let h=0;h<Kr.length;h+=3){let u=Kr[h+2]/10;m.push([Kr[h]/10,Kr[h+1]/10,u,2+u*.75])}Zc(i,m)}var Xc=[[[-.52,.73,.5,"#fff0d8",3],["#2a67b0","#82b2dd","#d3dbdf"],["#ffffff","#b4c2d0"],["#dfeaf5","#b98f6c",1.05]],[[-.66,.6,.46,"#ffe7c4",3.1],["#2b62a6","#8bb1d2","#ded9cd"],["#fffaf0","#b1bac6"],["#dde5ee","#bd906a",1.05]],[[-.76,.4,.52,"#ffd3a0",3.2],["#335e9a","#a5b4c2","#eed3ad"],["#fff0d6","#b3aab2"],["#d9d9e2","#c08f66",1.1]],[[-.76,.25,.6,"#ffb873",3.3],["#3a5c96","#c2a7a2","#f6c48a"],["#ffe2b8","#ab8890"],["#dccfcf","#c99468",1.45]]].map(([i,t,e,n])=>({from:new Y(i[0],i[1],i[2]).normalize(),sun:new re(i[3]),power:i[4],sky:t.map(s=>new re(s)),cloud:e.map(s=>new re(s)),over:new re(n[0]),under:new re(n[1]),soft:n[2]}));function n5(){let i=()=>({value:new re}),t=new on(new Ge(800,40,24),new Fn({side:an,depthWrite:!1,fog:!1,uniforms:{top:i(),mid:i(),low:i(),lit:i(),shade:i(),glow:i(),sun:{value:new Y},time:{value:0}},vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; varying vec3 d; uniform vec3 top, mid, low, lit, shade, glow, sun; uniform float time;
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
      }`}));return t.renderOrder=-1,t.frustumCulled=!1,t.castShadow=!1,t}function $c({sun:i,soft:t,dome:e,scene:n},s){let r=Math.min(Math.floor(s),Xc.length-1),o=s-r,a=Xc[r],c=Xc[r+1]??a,l=e.material.uniforms,f=(h,u,d)=>h.lerpColors(u,d,o),m=l.sun.value.copy(a.from).lerp(c.from,o).normalize();i.position.copy(i.target.position).addScaledVector(m,175),f(i.color,a.sun,c.sun),i.intensity=mn.lerp(a.power,c.power,o),t.intensity=mn.lerp(a.soft,c.soft,o),f(t.color,a.over,c.over),f(t.groundColor,a.under,c.under),["top","mid","low"].forEach((h,u)=>f(l[h].value,a.sky[u],c.sky[u])),f(l.lit.value,a.cloud[0],c.cloud[0]),f(l.shade.value,a.cloud[1],c.cloud[1]),l.glow.value.copy(i.color),n.fog.color.copy(l.low.value),E.haze.color.copy(l.low.value).multiplyScalar(.62).lerp(l.top.value,.12)}function i5(i=()=>{},t=4096){let e=new Ir,n={};Ru=u=>n[u]??=(()=>{let d=e.load(`media/model/skin/${u}.webp`,i);return d.wrapS=d.wrapT=Ci,d.anisotropy=8,d})(),ul=7,g3();for(let u in Ln)Ln[u].name=u;let s=new Ps,r=u=>{let d=e.load("media/model/"+u,i);return d.colorSpace=fn,d.anisotropy=8,new Fe({map:d,transparent:!0,roughness:.7,depthWrite:!1})},o=n5(),a=new Dr,c=new Fr;c.castShadow=!0,s.fog=new dr("#cfd8dd",190,640),s.add(o,a,c,c.target),Object.assign(c.shadow.camera,{left:-135,right:135,top:105,bottom:-105,near:10,far:400}),c.target.position.set(20,0,45),c.shadow.mapSize.set(t,t),c.shadow.bias=-4e-4,c.shadow.normalBias=.06,K3(s,r);let l=L3(r);l.rotation.y=.337,l.position.set(.8,zi,2.3),s.add(l),ul=871137739;let f=new Pt;f.position.y=Qc,s.add(f),W3(s),x3(f);let m=yu(f,ot(629.2,673,7.4),ot(611.2,773,7.4),6.8,{n:17,low:ee(8,u=>[3.1+u*3.27,3.27]),hall:"SHEHU ABDULSALAM HALL",steps:[2.6,1,1.9]}),h=yu(f,ot(618.4,814.3,7.4),ot(646.4,885.3,7.4),6,{n:13,low:[[.1,1.75],...ee(6,u=>[1.85+u*3.42,3.42])],grille:!0,open:5,steps:[21.2,-1,2.9],sign:ke("SHEHU SHITTA CHAMBERS",'800 100px "Instrument Sans",sans-serif',"#a5835f",1400,120)});eo(m.g,E.blueRoof,m.L-.5,6.1,m.L/2,6.77,-3.4),eo(h.g,E.blueRoof,h.L-.5,5.3,h.L/2,6.77,-3);{let u=new Pt;u.position.set(h.L,0,0),u.rotation.y=Math.PI/2,h.g.add(u),Pn(u,6,7.2,-.2);let d=_=>{let g=new bt;return g.moveTo(2.9-_,3.3-_),g.lineTo(5.3+_,3.3-_),g.lineTo(5.3+_,5),g.quadraticCurveTo(5.25+_,5.45+_*.6,4.1,5.85+_),g.quadraticCurveTo(2.95-_,5.45+_*.6,2.9-_,5),g.closePath(),g};Z(u,qt(d(.1),.05),E.green,0,0,.01),Z(u,new Pe(d(0)),E.blue,0,0,.07),C(u,E.slot,.8,.5,.03,4.2,4.85,.07),C(u,E.green,.16,2.4,.2,2.6,2.9,.05),C(u,E.green,2.9,.4,.1,4.1,2.9,.02)}{let u=W("#ffffff",{map:Le("#dcb75c","110,80,40",60,.12)}),d=6.9;for(let[_,g]of[[[666,887],[709,890]],[[660,862],[666,887]]]){let[p,y]=he(f,ot(..._,d),ot(...g,d));if(C(p,u,y,d,.35,y/2,0,-.18),Cu(p,y,d,-.3,1.05,u,.3,.12),y>9)for(let M of[.2,y/2,y-.2])C(p,u,.4,d+.55,.5,M,0,-.1)}}return y3(f,r),M3(s),b3(f,r),s.userData.light={sun:c,soft:a,dome:o,scene:s},$c(s.userData.light,0),s5(s)}function s5(i){i.updateMatrixWorld(!0);let t=new Map,e=[];i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.material.transparent||n.material.isMeshBasicMaterial||n.material.isShaderMaterial)return;e.push(n);let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrixWorld),r=s.attributes.position.count;s.attributes.uv||s.setAttribute("uv",new Qt(new Float32Array(r*2),2));for(let{start:o,count:a,materialIndex:c}of Array.isArray(n.material)?s.groups:[{start:0,count:r}]){let l=c===void 0?n.material:n.material[c],f=new be;for(let[h,u]of[["position",3],["normal",3],["uv",2]])f.setAttribute(h,new Qt(s.attributes[h].array.slice(o*u,(o+a)*u),u));let m=l.uuid+n.castShadow;t.has(m)||t.set(m,{m:l,cast:n.castShadow,parts:[]}),t.get(m).parts.push(f)}});for(let n of e)n.removeFromParent();for(let{m:n,cast:s,parts:r}of t.values())Z(i,kc(r),n).castShadow=s;return i}var r5=60,Eu=i=>[Math.atan2(i.x,i.z),Math.asin(mn.clamp(i.y/i.length(),-1,1))],o5=([i,t])=>new Y(Math.sin(i)*Math.cos(t),Math.sin(t),Math.cos(i)*Math.cos(t)),qc=(i,t,e)=>mn.smoothstep(e,i,t);function a5(i,t,e,n,s){let r=Math.hypot(e.x-i.x,e.z-i.z),o=s??(r<7?[]:[[.12,.75],[.5,1],[.88,.75]].map(([g,p])=>[i.x+(e.x-i.x)*g,Math.max(i.y,e.y)+(14+Math.min(r*.2,26))*p,i.z+(e.z-i.z)*g])),a=new Un([i,...o.map(g=>new Y(...g)),e],!1,"centripetal");a.arcLengthDivisions=400;let c=a.getLength(),l=96,f=Eu(t.clone().sub(i)),m=Eu(n.clone().sub(e)),h=[],u=[],d=c>14?1:0,_=new Y;for(let g=0;g<=l;g++){let p=g/l;a.getTangentAt(p,_);let y=Math.hypot(_.x,_.z),M=y<.25?m:[Math.atan2(_.x,_.z),mn.clamp(Math.asin(_.y/_.length())*.6-qc(6,30,a.getPointAt(p).y)*.3,-.6,.2)],v=qc(0,.3,p),T=qc(d?.45:0,d?.92:1,p),S=(R,A,P)=>R+mn.euclideanModulo(A-R+Math.PI,Math.PI*2)*P-Math.PI*P,x=d?S(f[0],M[0],v):f[0];x=S(x,m[0],T);let b=d?f[1]+(M[1]-f[1])*v:f[1];b+=(m[1]-b)*T;let I=h.at(-1)??f[0];h.push(I+mn.euclideanModulo(x-I+Math.PI,Math.PI*2)-Math.PI),u.push(b)}for(let g=0;g<320;g++)for(let p of[h,u])for(let y=1;y<l;y++)p[y]=(p[y-1]+p[y]*2+p[y+1])/4;return{length:c,at(g){let p=Math.min(g,1)*l,y=Math.min(Math.floor(p),l-1),M=p-y;return{p:a.getPointAt(Math.min(g,1)),d:o5([h[y]+(h[y+1]-h[y])*M,u[y]+(u[y+1]-u[y])*M])}}}}function __(i,{calm:t=!1,onTouch:e=()=>{}}={}){let n=Math.min(screen.width,screen.height)<700,s=new Qa({antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.5:1.75)),s.shadowMap.enabled=!0,s.shadowMap.type=$i,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0,s.toneMapping=Br,s.toneMappingExposure=1.02;let r=()=>{},o=i5(()=>r(),n?2048:4096),a=o.userData.light,c=new xn(45,1,.3,1700),l=new Xs(s),f=new Ps;f.add(new on(a.dome.geometry,a.dome.material));let m=null,h=()=>{let O=l.fromScene(f,0,1,1700);o.environment=O.texture,o.environmentIntensity=.4,m?.dispose(),m=O},u=new sl(c,s.domElement),d=new Y(0,1,0);Object.assign(u,{enableDamping:!t,dampingFactor:.07,enablePan:!1,zoomSpeed:.7}),s.domElement.addEventListener("wheel",O=>{!O.ctrlKey&&!O.metaKey?O.stopImmediatePropagation():M||(O.preventDefault(),O.stopImmediatePropagation(),G(Math.exp(O.deltaY*.002)))},{capture:!0,passive:!1}),s.domElement.style.touchAction="pan-y",i.append(s.domElement);let _=null,g=!0,p=0,y=!1,M=!0,v=0,T=1,S=null,x=0,b=()=>c.aspect<1?62:45,I=()=>{c.fov=b()*T,c.updateProjectionMatrix()},R=()=>{let O=i.clientWidth,z=i.clientHeight;!O||!z||(s.setSize(O,z,!1),c.aspect=O/z,c.setViewOffset(O,z,0,z*(O<z?.13:.05),O,z),I(),r())};r=()=>{p||(p=requestAnimationFrame(D))};function A(O,z){M=z>r5,u.minDistance=M?12:.01,u.maxDistance=M?210:1,u.enableZoom=M,u.rotateSpeed=M?.55:-.32,u.minPolarAngle=M?.15:Math.PI*.32,u.maxPolarAngle=M?Math.PI*.49:Math.PI*.72,u.target.copy(c.position).addScaledVector(O,M?z:.1),u.update()}let P=O=>c.lookAt(c.position.clone().add(O));function L(O){v=O,$c(a,O),s.shadowMap.needsUpdate=!0}let w=O=>{let z=O.x>130?195:20,X=O.x>130?135:45;return a.sun.target.position.x===z?!1:(a.sun.target.position.set(z,0,X),!0)};function D(O){if(p=0,!g)return;let z=mn.clamp(O-x,0,200);x=O;let X=!1;if(_){let H=_;H.run=(H.run??0)+z;let Q=Math.min(H.run/H.ms,1),ht=Q*Q*Q*(Q*(Q*6-15)+10),{p:vt,d:mt}=H.path.at(ht);c.position.copy(vt),P(mt),T=mn.lerp(H.lens,1,ht),I();let St=H.path.length>90?Q>.5&&w(H.p1):Q>.2&&w(H.p1);if(H.mood!==H.from||St){let Ht=mn.lerp(H.from,H.mood,ht);!n||Q===1||St?L(Ht):(v=Ht,$c(a,Ht))}Q===1&&(_=null,H.mood!==H.from&&h(),A(mt,H.far),y=H.drifting,H.done?.()),X=!0}else if(S){S.run+=z;let H=Math.min(S.run/S.ms,1);T=1-.1*H*(2-H),I(),X=H<1,X||(S=null)}let $=!1;_||(u.autoRotate=y&&M,u.autoRotateSpeed=.22,$=u.update()),a.dome.material.uniforms.time.value+=z/1e3,a.dome.position.copy(c.position),s.render(o,c),(X||$||y||_)&&r()}u.addEventListener("start",()=>{if(_){let O=c.getWorldDirection(new Y),z=_.mood;_=null,z!==v&&(L(v),h()),A(O,10)}y=!1,S=null,e(),r()}),u.addEventListener("change",r);let B=new ResizeObserver(R);B.observe(i);let N=new IntersectionObserver(([O])=>{g=O.isIntersecting,g&&r()});N.observe(i);let U=()=>{document.hidden||r()};document.addEventListener("visibilitychange",U),h();function G(O){if(y=!1,S=null,!_){if(M){let z=c.position.clone().sub(u.target);z.setLength(Math.min(210,Math.max(12,z.length()*O))),c.position.copy(u.target).add(z)}else T=Math.min(1.3,Math.max(.35,T*O)),I();r()}}return{go([O,z,X,$,H,Q],{via:ht,from:vt,light:mt=0,still:St=!1,drifting:Ht=!1,slow:yt=1,done:tt}={}){let lt=new Y(O,z,X),j=new Y($,H,Q),et=lt.distanceTo(j);if(y=!1,S=null,_=null,x=performance.now(),vt&&(c.position.set(...vt.slice(0,3)),P(new Y(...vt.slice(3)).sub(c.position))),t||St){T=1,I(),c.position.copy(lt);let ft=j.clone().sub(lt).normalize();P(ft),A(ft,et);let gt=w(lt);(mt!==v||gt)&&(L(mt),h()),y=Ht&&!t,r(),tt?.();return}let rt=a5(c.position.clone(),c.position.clone().add(c.getWorldDirection(new Y)),lt,j,ht);_={path:rt,p1:lt,far:et,from:v,mood:mt,lens:T,drifting:Ht,done:tt,ms:Math.min(1700+rt.length*42,7600)*yt},r()},hold(O){!t&&!_&&!M&&(S={run:0,ms:O},x=performance.now(),r())},turn(O){if(y=!1,S=null,_)return;let z=c.position.clone().sub(u.target).applyAxisAngle(d,O);M?c.position.copy(u.target).add(z):u.target.copy(c.position).sub(z),r()},zoom:G,stop(){cancelAnimationFrame(p),B.disconnect(),N.disconnect(),document.removeEventListener("visibilitychange",U),u.dispose(),m?.dispose(),l.dispose(),s.dispose(),s.domElement.remove()}}}export{Qc as RISE,i5 as build,a5 as leg,__ as start};
