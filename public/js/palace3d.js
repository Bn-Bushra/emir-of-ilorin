/* Includes three.js 0.187.0, MIT licence, (c) three.js authors, https://threejs.org/license */
var Di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gh=0,Xl=1,Vh=2;var Zi=1,Hh=2,Fs=3,Ui=0,rn=1,Re=2,Ji=0,Os=1,ql=2,Yl=3,Zl=4,Wh=5;var Ki=100,Xh=101,qh=102,Yh=103,Zh=104,Jh=200,Kh=201,$h=202,jh=203,Jl=204,Kl=205,Qh=206,t0=207,e0=208,n0=209,i0=210,s0=211,r0=212,o0=213,a0=214,Ro=0,Co=1,Po=2,xs=3,Io=4,Lo=5,Do=6,No=7,$l=0,l0=1,c0=2,$n=0,jl=1,Ql=2,tc=3,Nr=4,ec=5,nc=6,ic=7;var sc=300,$i=301,Bs=302,aa=303,la=304,Ai=1e3,Zn=1001,Uo=1002,tn=1003,h0=1004;var Ur=1005;var xn=1006,ca=1007;var di=1008;var vn=1009,rc=1010,oc=1011,ks=1012,ha=1013,Vn=1014,Un=1015,Hn=1016,ua=1017,fa=1018,ji=1020,ac=35902,lc=35899,cc=1021,hc=1022,Wn=1023,li=1026,pi=1027,da=1028,pa=1029,Fi=1030,ma=1031;var ga=1033,Fr=33776,Or=33777,Br=33778,kr=33779,_a=35840,xa=35841,ya=35842,va=35843,Ma=36196,Sa=37492,ba=37496,Ta=37488,wa=37489,zr=37490,Aa=37491,Ea=37808,Ra=37809,Ca=37810,Pa=37811,Ia=37812,La=37813,Da=37814,Na=37815,Ua=37816,Fa=37817,Oa=37818,Ba=37819,ka=37820,za=37821,Ga=36492,Va=36494,Ha=36495,Wa=36283,Xa=36284,Gr=36285,qa=36286;var sr=2300,Fo=2301,wo=2302,Ul=2303,Fl=2400,Ol=2401,Bl=2402;var u0=3200;var Ya=0,f0=1,mi="",un="srgb",rr="srgb-linear",or="linear",Ee="srgb";var Ao=7680;var d0=519,p0=512,m0=513,g0=514,uc=515,_0=516,x0=517,fc=518,dc=519,y0=35044;var pc="300 es",Ln=2e3,ys=2001;function Nu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Uu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function v0(){let i=vs("canvas");return i.style.display="block",i}var lh={},Ms=null;function mc(...i){let t="THREE."+i.shift();Ms?Ms("log",t,...i):console.log(t,...i)}function M0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=M0(i);let t="THREE."+i.shift();if(Ms)Ms("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=M0(i);let t="THREE."+i.shift();if(Ms)Ms("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qs(...i){let t=i.join(" ");t in lh||(lh[t]=!0,Qt(...i))}function S0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var b0={[Ro]:Ro,[Po]:Do,[Io]:Io,[xs]:Lo,[Co]:Co,[Do]:Po,[No]:No,[Lo]:xs},Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ch=1234567,tr=Math.PI/180,Ss=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function gc(i,t){return(i%t+t)%t}function Fu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ou(i,t,e){return i!==t?(e-i)/(t-i):0}function er(i,t,e){return(1-e)*i+e*t}function Bu(i,t,e,n){return er(i,t,1-Math.exp(-e*n))}function ku(i,t=1){return t-Math.abs(gc(i,t*2)-t)}function zu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hu(i,t){return i+Math.random()*(t-i)}function Wu(i){return i*(.5-Math.random())}function Xu(i){i!==void 0&&(ch=i);let t=ch+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qu(i){return i*tr}function Yu(i){return i*Ss}function Zu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ju(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _c(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ku(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),m=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),c=o((n-t)/2);switch(s){case"XYX":i.set(a*m,l*d,l*f,a*h);break;case"YZY":i.set(l*f,a*m,l*d,a*h);break;case"ZXZ":i.set(l*d,l*f,a*m,a*h);break;case"XZX":i.set(a*m,l*c,l*u,a*h);break;case"YXY":i.set(l*u,a*m,l*c,a*h);break;case"ZYZ":i.set(l*c,l*u,a*m,a*h);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function T0(i,t){if(t.constructor===Float32Array)return i;let e=xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function w0(i,t){if(t.constructor===Float32Array)return i;let e=xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dn={DEG2RAD:tr,RAD2DEG:Ss,generateUUID:Qi,clamp:fe,euclideanModulo:gc,mapLinear:Fu,inverseLerp:Ou,lerp:er,damp:Bu,pingpong:ku,smoothstep:zu,smootherstep:Gu,randInt:Vu,randFloat:Hu,randFloatSpread:Wu,seededRandom:Xu,degToRad:qu,radToDeg:Yu,isPowerOfTwo:Zu,ceilPowerOfTwo:Ju,floorPowerOfTwo:_c,setQuaternionFromProperEuler:Ku,normalize:w0,denormalize:T0},mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],m=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],c=r[o+2],_=r[o+3];if(d!==_||l!==f||h!==u||m!==c){let g=l*f+h*u+m*c+d*_;g<0&&(f=-f,u=-u,c=-c,_=-_,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),v=Math.sin(x);p=Math.sin(p*x)/v,a=Math.sin(a*x)/v,l=l*p+f*a,h=h*p+u*a,m=m*p+c*a,d=d*p+_*a}else{l=l*p+f*a,h=h*p+u*a,m=m*p+c*a,d=d*p+_*a;let x=1/Math.sqrt(l*l+h*h+m*m+d*d);l*=x,h*=x,m*=x,d*=x}}t[e]=l,t[e+1]=h,t[e+2]=m,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],m=n[s+3],d=r[o],f=r[o+1],u=r[o+2],c=r[o+3];return t[e]=a*c+m*d+l*u-h*f,t[e+1]=l*c+m*f+h*d-a*u,t[e+2]=h*c+m*u+a*f-l*d,t[e+3]=m*c-a*d-l*f-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),m=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),c=l(r/2);switch(o){case"XYZ":this._x=f*m*d+h*u*c,this._y=h*u*d-f*m*c,this._z=h*m*c+f*u*d,this._w=h*m*d-f*u*c;break;case"YXZ":this._x=f*m*d+h*u*c,this._y=h*u*d-f*m*c,this._z=h*m*c-f*u*d,this._w=h*m*d+f*u*c;break;case"ZXY":this._x=f*m*d-h*u*c,this._y=h*u*d+f*m*c,this._z=h*m*c+f*u*d,this._w=h*m*d-f*u*c;break;case"ZYX":this._x=f*m*d-h*u*c,this._y=h*u*d+f*m*c,this._z=h*m*c-f*u*d,this._w=h*m*d+f*u*c;break;case"YZX":this._x=f*m*d+h*u*c,this._y=h*u*d+f*m*c,this._z=h*m*c-f*u*d,this._w=h*m*d-f*u*c;break;case"XZY":this._x=f*m*d-h*u*c,this._y=h*u*d-f*m*c,this._z=h*m*c+f*u*d,this._w=h*m*d+f*u*c;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],m=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(m-l)*u,this._y=(r-h)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(m-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+h)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-h)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+m)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+h)/u,this._y=(l+m)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,m=e._w;return this._x=n*m+o*a+s*h-r*l,this._y=s*m+o*l+r*a-n*h,this._z=r*m+o*h+n*l-s*a,this._w=o*m-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),m=Math.sin(h);l=Math.sin(l*h)/m,e=Math.sin(e*h)/m,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),m=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*h+o*d-a*m,this.y=n+l*m+a*h-r*d,this.z=s+l*d+r*m-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new H,hh=new An,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let m=this.elements;return m[0]=t,m[1]=s,m[2]=a,m[3]=e,m[4]=r,m[5]=l,m[6]=n,m[7]=o,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],m=n[4],d=n[7],f=n[2],u=n[5],c=n[8],_=s[0],g=s[3],p=s[6],x=s[1],v=s[4],M=s[7],b=s[2],S=s[5],y=s[8];return r[0]=o*_+a*x+l*b,r[3]=o*g+a*v+l*S,r[6]=o*p+a*M+l*y,r[1]=h*_+m*x+d*b,r[4]=h*g+m*v+d*S,r[7]=h*p+m*M+d*y,r[2]=f*_+u*x+c*b,r[5]=f*g+u*v+c*S,r[8]=f*p+u*M+c*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],m=t[8];return e*o*m-e*a*h-n*r*m+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],m=t[8],d=m*o-a*h,f=a*l-m*r,u=h*r-o*l,c=e*d+n*f+s*u;if(c===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/c;return t[0]=d*_,t[1]=(s*h-m*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(m*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*l-h*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(t,e)),this}rotate(t){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dl=new oe,uh=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $u(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:t,whitePoint:n,transfer:or,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var ve=$u();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=vs("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ju=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pl(s[o].image)):r.push(pl(s[o]))}else r=pl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Qu=0,ml=new H,fn=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=xn,o=di,a=Wn,l=vn,h=i.DEFAULT_ANISOTROPY,m=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Qi(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=sc;fn.DEFAULT_ANISOTROPY=1;var ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],m=l[4],d=l[8],f=l[1],u=l[5],c=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(m-f)<.01&&Math.abs(d-_)<.01&&Math.abs(c-g)<.01){if(Math.abs(m+f)<.1&&Math.abs(d+_)<.1&&Math.abs(c+g)<.1&&Math.abs(h+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,M=(u+1)/2,b=(p+1)/2,S=(m+f)/4,y=(d+_)/4,T=(c+g)/4;return v>M&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=y/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=y/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-c)*(g-c)+(d-_)*(d-_)+(f-m)*(f-m));return Math.abs(x)<.001&&(x=1),this.x=(g-c)/x,this.y=(d-_)/x,this.z=(f-m)/x,this.w=Math.acos((h+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bo=class extends Gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Bo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,h,m,d,f,u,c,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,m,d,f,u,c,_,g)}set(t,e,n,s,r,o,a,l,h,m,d,f,u,c,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=m,p[10]=d,p[14]=f,p[3]=u,p[7]=c,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),o=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),m=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*m,u=o*d,c=a*m,_=a*d;e[0]=l*m,e[4]=-l*d,e[8]=h,e[1]=u+c*h,e[5]=f-_*h,e[9]=-a*l,e[2]=_-f*h,e[6]=c+u*h,e[10]=o*l}else if(t.order==="YXZ"){let f=l*m,u=l*d,c=h*m,_=h*d;e[0]=f+_*a,e[4]=c*a-u,e[8]=o*h,e[1]=o*d,e[5]=o*m,e[9]=-a,e[2]=u*a-c,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*m,u=l*d,c=h*m,_=h*d;e[0]=f-_*a,e[4]=-o*d,e[8]=c+u*a,e[1]=u+c*a,e[5]=o*m,e[9]=_-f*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*m,u=o*d,c=a*m,_=a*d;e[0]=l*m,e[4]=c*h-u,e[8]=f*h+_,e[1]=l*d,e[5]=_*h+f,e[9]=u*h-c,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*h,c=a*l,_=a*h;e[0]=l*m,e[4]=_-f*d,e[8]=c*d+u,e[1]=d,e[5]=o*m,e[9]=-a*m,e[2]=-h*m,e[6]=u*d+c,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,u=o*h,c=a*l,_=a*h;e[0]=l*m,e[4]=-d,e[8]=h*m,e[1]=f*d+_,e[5]=o*m,e[9]=u*d-c,e[2]=c*d-u,e[6]=a*m,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tf,t,ef)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),vi.crossVectors(n,Sn),vi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),vi.crossVectors(n,Sn)),vi.normalize(),eo.crossVectors(Sn,vi),s[0]=vi.x,s[4]=eo.x,s[8]=Sn.x,s[1]=vi.y,s[5]=eo.y,s[9]=Sn.y,s[2]=vi.z,s[6]=eo.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],m=n[1],d=n[5],f=n[9],u=n[13],c=n[2],_=n[6],g=n[10],p=n[14],x=n[3],v=n[7],M=n[11],b=n[15],S=s[0],y=s[4],T=s[8],I=s[12],C=s[1],E=s[5],P=s[9],F=s[13],A=s[2],N=s[6],B=s[10],U=s[14],O=s[3],W=s[7],k=s[11],G=s[15];return r[0]=o*S+a*C+l*A+h*O,r[4]=o*y+a*E+l*N+h*W,r[8]=o*T+a*P+l*B+h*k,r[12]=o*I+a*F+l*U+h*G,r[1]=m*S+d*C+f*A+u*O,r[5]=m*y+d*E+f*N+u*W,r[9]=m*T+d*P+f*B+u*k,r[13]=m*I+d*F+f*U+u*G,r[2]=c*S+_*C+g*A+p*O,r[6]=c*y+_*E+g*N+p*W,r[10]=c*T+_*P+g*B+p*k,r[14]=c*I+_*F+g*U+p*G,r[3]=x*S+v*C+M*A+b*O,r[7]=x*y+v*E+M*N+b*W,r[11]=x*T+v*P+M*B+b*k,r[15]=x*I+v*F+M*U+b*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],m=t[2],d=t[6],f=t[10],u=t[14],c=t[3],_=t[7],g=t[11],p=t[15],x=l*u-h*f,v=a*u-h*d,M=a*f-l*d,b=o*u-h*m,S=o*f-l*m,y=o*d-a*m;return e*(_*x-g*v+p*M)-n*(c*x-g*b+p*S)+s*(c*v-_*b+p*y)-r*(c*M-_*S+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],m=t[10];return e*(o*m-a*h)-n*(r*m-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],m=t[8],d=t[9],f=t[10],u=t[11],c=t[12],_=t[13],g=t[14],p=t[15],x=e*a-n*o,v=e*l-s*o,M=e*h-r*o,b=n*l-s*a,S=n*h-r*a,y=s*h-r*l,T=m*_-d*c,I=m*g-f*c,C=m*p-u*c,E=d*g-f*_,P=d*p-u*_,F=f*p-u*g,A=x*F-v*P+M*E+b*C-S*I+y*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/A;return t[0]=(a*F-l*P+h*E)*N,t[1]=(s*P-n*F-r*E)*N,t[2]=(_*y-g*S+p*b)*N,t[3]=(f*S-d*y-u*b)*N,t[4]=(l*C-o*F-h*I)*N,t[5]=(e*F-s*C+r*I)*N,t[6]=(g*M-c*y-p*v)*N,t[7]=(m*y-f*M+u*v)*N,t[8]=(o*P-a*C+h*T)*N,t[9]=(n*C-e*P-r*T)*N,t[10]=(c*S-_*M+p*x)*N,t[11]=(d*M-m*S-u*x)*N,t[12]=(a*I-o*E-l*T)*N,t[13]=(e*E-n*I+s*T)*N,t[14]=(_*v-c*b-g*x)*N,t[15]=(m*b-d*v+f*x)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,m=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,m*a+n,m*l-s*o,0,h*l-s*a,m*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,m=o+o,d=a+a,f=r*h,u=r*m,c=r*d,_=o*m,g=o*d,p=a*d,x=l*h,v=l*m,M=l*d,b=n.x,S=n.y,y=n.z;return s[0]=(1-(_+p))*b,s[1]=(u+M)*b,s[2]=(c-v)*b,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(f+p))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(c+v)*y,s[9]=(g-x)*y,s[10]=(1-(f+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=is.set(s[0],s[1],s[2]).length(),a=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bn.copy(this);let h=1/o,m=1/a,d=1/l;return Bn.elements[0]*=h,Bn.elements[1]*=h,Bn.elements[2]*=h,Bn.elements[4]*=m,Bn.elements[5]*=m,Bn.elements[6]*=m,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,e.setFromRotationMatrix(Bn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ln,l=!1){let h=this.elements,m=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),c,_;if(l)c=r/(o-r),_=o*r/(o-r);else if(a===Ln)c=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ys)c=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=m,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=c,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,l=!1){let h=this.elements,m=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),c,_;if(l)c=1/(o-r),_=o/(o-r);else if(a===Ln)c=-2/(o-r),_=-(o+r)/(o-r);else if(a===ys)c=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=m,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=c,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},is=new H,Bn=new Pe,tf=new H(0,0,0),ef=new H(1,1,1),vi=new H,eo=new H,Sn=new H,dh=new Pe,ph=new An,ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],m=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-m,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-m,u),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ph.setFromEuler(this),this.setFromQuaternion(ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nf=0,mh=new H,ss=new An,ni=new Pe,no=new H,qs=new H,sf=new H,rf=new An,gh=new H(1,0,0),_h=new H(0,1,0),xh=new H(0,0,1),yh={type:"added"},of={type:"removed"},rs={type:"childadded",child:null},gl={type:"childremoved",child:null},en=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ci,n=new An,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new oe}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(gh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return mh.copy(t).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(qs,no,this.up):ni.lookAt(no,qs,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ni),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),rs.child=t,this.dispatchEvent(rs),rs.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(of),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,m=l.length;h<m;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),m=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),c=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),m.length>0&&(n.images=m),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),c.length>0&&(n.nodes=c)}return n.object=s,n;function o(a){let l=[];for(let h in a){let m=a[h];delete m.metadata,l.push(m)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new H(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},af={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(h,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let m=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=m.position.distanceTo(d.position),u=.02,c=.005;h.inputState.pinching&&f>u+c?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=u-c&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(af)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},io={h:0,s:0,l:0};function _l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=gc(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_l(o,r,t+1/3),this.g=_l(o,r,t),this.b=_l(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=A0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return ve.workingToColorSpace(hn.copy(this),t),Math.round(fe(hn.r*255,0,255))*65536+Math.round(fe(hn.g*255,0,255))*256+Math.round(fe(hn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,m=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=m<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=m,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=un){ve.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(io);let n=er(Mi.h,io.h,e),s=er(Mi.s,io.s,e),r=er(Mi.l,io.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new te;te.NAMES=A0;var cr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new H,ii=new H,xl=new H,si=new H,os=new H,as=new H,vh=new H,yl=new H,vl=new H,Ml=new H,Sl=new ke,bl=new ke,Tl=new ke,wi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ii.subVectors(n,e),xl.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(ii),l=kn.dot(xl),h=ii.dot(ii),m=ii.dot(xl),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(h*l-a*m)*f,c=(o*m-a*l)*f;return r.set(1-u-c,c,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Sl.setScalar(0),bl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,n),Tl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sl,r.x),o.addScaledVector(bl,r.y),o.addScaledVector(Tl,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ii.subVectors(t,e),kn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),kn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;os.subVectors(s,n),as.subVectors(r,n),yl.subVectors(t,n);let l=os.dot(yl),h=as.dot(yl);if(l<=0&&h<=0)return e.copy(n);vl.subVectors(t,s);let m=os.dot(vl),d=as.dot(vl);if(m>=0&&d<=m)return e.copy(s);let f=l*d-m*h;if(f<=0&&l>=0&&m<=0&&l-m>0)return o=l/(l-m),e.copy(n).addScaledVector(os,o);Ml.subVectors(t,r);let u=os.dot(Ml),c=as.dot(Ml);if(c>=0&&u<=c)return e.copy(r);let _=u*h-l*c;if(_<=0&&h>=0&&c<=0)return a=h/(h-c),e.copy(n).addScaledVector(as,a);let g=m*c-u*d;if(g<=0&&d-m>=0&&u-c>=0)return vh.subVectors(r,s),a=(d-m)/(d-m+(u-c)),e.copy(s).addScaledVector(vh,a);let p=1/(g+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),ro.subVectors(this.max,Ys),ls.subVectors(t.a,Ys),cs.subVectors(t.b,Ys),hs.subVectors(t.c,Ys),Si.subVectors(cs,ls),bi.subVectors(hs,cs),Hi.subVectors(ls,hs);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Hi.z,Hi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Hi.z,0,-Hi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Hi.y,Hi.x,0];return!wl(e,ls,cs,hs,ro)||(e=[1,0,0,0,1,0,0,0,1],!wl(e,ls,cs,hs,ro))?!1:(oo.crossVectors(Si,bi),e=[oo.x,oo.y,oo.z],wl(e,ls,cs,hs,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new H,new H,new H,new H,new H,new H,new H,new H],zn=new H,so=new Kn,ls=new H,cs=new H,hs=new H,Si=new H,bi=new H,Hi=new H,Ys=new H,ro=new H,oo=new H,Wi=new H;function wl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),h=e.dot(Wi),m=n.dot(Wi);if(Math.max(-Math.max(l,h,m),Math.min(l,h,m))>a)return!1}return!0}var Ye=new H,ao=new mt,lf=0,wn=class extends Gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=y0,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?xc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):T0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):w0(t,this.array)}};var hr=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ur=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},cf=new Kn,Zs=new H,Al=new H,Ei=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(Al)),this.expandByPoint(Zs.copy(t.center).sub(Al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hf=0,In=new Pe,El=new en,us=new H,bn=new Kn,Js=new Kn,Qe=new H,be=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nu(t)?ur:hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(bn.min,Js.min),bn.expandByPoint(Qe),Qe.addVectors(bn.max,Js.max),bn.expandByPoint(Qe)):(bn.expandByPoint(Js.min),bn.expandByPoint(Js.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,m=a.count;h<m;h++)Qe.fromBufferAttribute(a,h),l&&(us.fromBufferAttribute(t,h),Qe.add(us)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new H,l[I]=new H;let m=new H,d=new H,f=new H,u=new mt,c=new mt,_=new mt,g=new H,p=new H;function x(I,C,E){h[I]=h[C]=h[E]=1,m.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),u.fromBufferAttribute(r,I),c.fromBufferAttribute(r,C),_.fromBufferAttribute(r,E),d.sub(m),f.sub(m),c.sub(u),_.sub(u);let P=1/(c.x*_.y-_.x*c.y);isFinite(P)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(f,-c.y).multiplyScalar(P),p.copy(f).multiplyScalar(c.x).addScaledVector(d,-_.x).multiplyScalar(P),a[I].add(g),a[C].add(g),a[E].add(g),l[I].add(p),l[C].add(p),l[E].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,C=v.length;I<C;++I){let E=v[I],P=E.start,F=E.count;for(let A=P,N=P+F;A<N;A+=3)x(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let M=new H,b=new H,S=new H,y=new H;function T(I){S.fromBufferAttribute(s,I),y.copy(S);let C=a[I];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),b.crossVectors(y,C);let P=b.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,P)}for(let I=0,C=n.count;I<C;++I)h[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,h=new H,m=new H,d=new H;if(t)for(let f=0,u=t.count;f<u;f+=3){let c=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,c),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),m.subVectors(o,r),d.subVectors(s,r),m.cross(d),a.fromBufferAttribute(n,c),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,g),a.add(m),l.add(m),h.add(m),n.setXYZ(c,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),m.subVectors(o,r),d.subVectors(s,r),m.cross(d),n.setXYZ(f+0,m.x,m.y,m.z),n.setXYZ(f+1,m.x,m.y,m.z),n.setXYZ(f+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let h=a.array,m=a.itemSize,d=a.normalized,f=new h.constructor(l.length*m),u=0,c=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*m;for(let p=0;p<m;p++)f[c++]=h[u++]}return new wn(f,m,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let m=0,d=h.length;m<d;m++){let f=h[m],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],m=[];for(let d=0,f=h.length;d<f;d++){let u=h[d];m.push(u.toJSON(t.data))}m.length>0&&(s[l]=m,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let m=s[h];this.setAttribute(h,m.clone(e))}let r=t.morphAttributes;for(let h in r){let m=[],d=r[h];for(let f=0,u=d.length;f<u;f++)m.push(d[f].clone(e));this.morphAttributes[h]=m}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,m=o.length;h<m;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rl=new H,uf=new H,ff=new oe,Tn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rl.subVectors(n,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Rl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ff.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},df=0,Ri=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Os,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Kl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var oi=new H,Cl=new H,lo=new H,co=new H,As=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cl.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),co.copy(this.origin).sub(Cl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lo),a=co.dot(this.direction),l=-co.dot(lo),h=co.lengthSq(),m=Math.abs(1-o*o),d,f,u,c;if(m>0)if(d=o*l-a,f=o*a-l,c=r*m,d>=0)if(f>=-c)if(f<=c){let _=1/m;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+h}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+h;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+h;else f<=-c?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+h):f<=c?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+h):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+h);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cl).addScaledVector(lo,f),u}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,m=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),m>=0?(r=(t.min.y-f.y)*m,o=(t.max.y-f.y)*m):(r=(t.max.y-f.y)*m,o=(t.min.y-f.y)*m),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,m=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,c=e.x-o.x,_=e.y-o.y,g=e.z-o.z,p=n.x-o.x,x=n.y-o.y,v=n.z-o.z,M=Math.abs(l),b=Math.abs(h),S=Math.abs(m),y,T,I,C,E,P,F,A,N,B,U,O;if(M>=b&&M>=S?(I=l,P=d,N=c,O=p,l>=0?(y=h,T=m,C=f,E=u,F=_,A=g,B=x,U=v):(y=m,T=h,C=u,E=f,F=g,A=_,B=v,U=x)):b>=S?(I=h,P=f,N=_,O=x,h>=0?(y=m,T=l,C=u,E=d,F=g,A=c,B=v,U=p):(y=l,T=m,C=d,E=u,F=c,A=g,B=p,U=v)):(I=m,P=u,N=g,O=v,m>=0?(y=l,T=h,C=d,E=f,F=c,A=_,B=p,U=x):(y=h,T=l,C=f,E=d,F=_,A=c,B=x,U=p)),I===0)return null;let W=y/I,k=T/I,G=1/I,ft=C-W*P,yt=E-k*P,J=F-W*N,ot=A-k*N,vt=B-W*O,wt=U-k*O,xt=vt*ot-wt*J,Vt=ft*wt-yt*vt,le=J*yt-ot*ft;if(s){if(xt<0||Vt<0||le<0)return null}else if((xt<0||Vt<0||le<0)&&(xt>0||Vt>0||le>0))return null;let tt=xt+Vt+le;if(tt===0)return null;let ct=G*(xt*P+Vt*N+le*O);return(tt>0?ct<0:ct>0)?null:this.at(ct/tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Es=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mh=new Pe,Xi=new As,ho=new Ei,Sh=new H,uo=new H,fo=new H,po=new H,Pl=new H,mo=new H,bh=new H,go=new H,sn=class extends en{constructor(t=new be,e=new Es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){mo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let m=a[l],d=r[l];m!==0&&(Pl.fromBufferAttribute(d,t),o?mo.addScaledVector(Pl,m):mo.addScaledVector(Pl.sub(e),m))}e.add(mo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(ho.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ho,Sh)===null||Xi.origin.distanceToSquared(Sh)>(t.far-t.near)**2))&&(Mh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,m=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let c=0,_=f.length;c<_;c++){let g=f[c],p=o[g.materialIndex],x=Math.max(g.start,u.start),v=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let M=x,b=v;M<b;M+=3){let S=a.getX(M),y=a.getX(M+1),T=a.getX(M+2);s=_o(this,p,t,n,h,m,d,S,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let c=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=c,p=_;g<p;g+=3){let x=a.getX(g),v=a.getX(g+1),M=a.getX(g+2);s=_o(this,o,t,n,h,m,d,x,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let c=0,_=f.length;c<_;c++){let g=f[c],p=o[g.materialIndex],x=Math.max(g.start,u.start),v=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=x,b=v;M<b;M+=3){let S=M,y=M+1,T=M+2;s=_o(this,p,t,n,h,m,d,S,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let c=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=c,p=_;g<p;g+=3){let x=g,v=g+1,M=g+2;s=_o(this,o,t,n,h,m,d,x,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function pf(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ui,a),l===null)return null;go.copy(a),go.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(go);return h<e.near||h>e.far?null:{distance:h,point:go.clone(),object:i}}function _o(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,uo),i.getVertexPosition(l,fo),i.getVertexPosition(h,po);let m=pf(i,t,e,n,uo,fo,po,bh);if(m){let d=new H;wi.getBarycoord(bh,uo,fo,po,d),s&&(m.uv=wi.getInterpolatedAttribute(s,a,l,h,d,new mt)),r&&(m.uv1=wi.getInterpolatedAttribute(r,a,l,h,d,new mt)),o&&(m.normal=wi.getInterpolatedAttribute(o,a,l,h,d,new H),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let f={a,b:l,c:h,normal:new H,materialIndex:0};wi.getNormal(uo,fo,po,f.normal),m.face=f,m.barycoord=d}return m}var fr=class extends fn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=tn,m=tn,d,f){super(null,o,a,l,h,m,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new Pe,Th=new Pe,xo=[],wh=new Kn,mf=new Pe,Ks=new sn,$s=new Ei,dr=class extends sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),wh.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),$s.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),Th.multiplyMatrices(n,fs),Ks.matrixWorld=Th,Ks.raycast(t,xo);for(let o=0,a=xo.length;o<a;o++){let l=xo[o];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(s*this.count),s,this.count,da,Un));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qi=new Ei,gf=new mt(.5,.5),yo=new H,Ci=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],m=r[4],d=r[5],f=r[6],u=r[7],c=r[8],_=r[9],g=r[10],p=r[11],x=r[12],v=r[13],M=r[14],b=r[15];if(s[0].setComponents(h-o,u-m,p-c,b-x).normalize(),s[1].setComponents(h+o,u+m,p+c,b+x).normalize(),s[2].setComponents(h+a,u+d,p+_,b+v).normalize(),s[3].setComponents(h-a,u-d,p-_,b-v).normalize(),n)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(h-l,u-f,p-g,b-M).normalize();else if(s[4].setComponents(h-l,u-f,p-g,b-M).normalize(),e===Ln)s[5].setComponents(h+l,u+f,p+g,b+M).normalize();else if(e===ys)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=gf.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ah=new Pe,zo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Ah,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var pr=class extends fn{constructor(t=[],e=$i,n,s,r,o,a,l,h,m){super(t,e,n,s,r,o,a,l,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mr=class extends fn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends fn{constructor(t,e,n=Vn,s,r,o,a=tn,l=tn,h,m=li,d=1){if(m!==li&&m!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,m,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends hi{constructor(t,e=Vn,n=$i,s,r,o=tn,a=tn,l,h=li){let m={width:t,height:t,depth:1},d=[m,m,m,m,m,m];super(t,t,e,n,s,r,o,a,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_r=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yt=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],m=[],d=[],f=0,u=0;c("z","y","x",-1,-1,n,e,t,o,r,0),c("z","y","x",1,-1,n,e,-t,o,r,1),c("x","z","y",1,1,t,n,e,s,o,2),c("x","z","y",1,-1,t,n,-e,s,o,3),c("x","y","z",1,-1,t,e,n,s,r,4),c("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(m,3)),this.setAttribute("uv",new Kt(d,2));function c(_,g,p,x,v,M,b,S,y,T,I){let C=M/y,E=b/T,P=M/2,F=b/2,A=S/2,N=y+1,B=T+1,U=0,O=0,W=new H;for(let k=0;k<B;k++){let G=k*E-F;for(let ft=0;ft<N;ft++){let yt=ft*C-P;W[_]=yt*x,W[g]=G*v,W[p]=A,h.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[p]=S>0?1:-1,m.push(W.x,W.y,W.z),d.push(ft/y),d.push(1-k/T),U+=1}}for(let k=0;k<T;k++)for(let G=0;G<y;G++){let ft=f+G+N*k,yt=f+G+N*(k+1),J=f+(G+1)+N*(k+1),ot=f+(G+1)+N*k;l.push(ft,yt,ot),l.push(yt,J,ot),O+=6}a.addGroup(u,O,I),u+=O,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ut=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let m=[],d=[],f=[],u=[],c=0,_=[],g=n/2,p=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(m),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function x(){let M=new H,b=new H,S=0,y=(e-t)/n;for(let T=0;T<=r;T++){let I=[],C=T/r,E=C*(e-t)+t;for(let P=0;P<=s;P++){let F=P/s,A=F*l+a,N=Math.sin(A),B=Math.cos(A);b.x=E*N,b.y=-C*n+g,b.z=E*B,d.push(b.x,b.y,b.z),M.set(N,y,B).normalize(),f.push(M.x,M.y,M.z),u.push(F,1-C),I.push(c++)}_.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let C=_[I][T],E=_[I+1][T],P=_[I+1][T+1],F=_[I][T+1];(t>0||I!==0)&&(m.push(C,E,F),S+=3),(e>0||I!==r-1)&&(m.push(E,P,F),S+=3)}h.addGroup(p,S,0),p+=S}function v(M){let b=c,S=new mt,y=new H,T=0,I=M===!0?t:e,C=M===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,g*C,0),f.push(0,C,0),u.push(.5,.5),c++;let E=c;for(let P=0;P<=s;P++){let A=P/s*l+a,N=Math.cos(A),B=Math.sin(A);y.x=I*B,y.y=g*C,y.z=I*N,d.push(y.x,y.y,y.z),f.push(0,C,0),S.x=N*.5+.5,S.y=B*.5*C+.5,u.push(S.x,S.y),c++}for(let P=0;P<s;P++){let F=b+P,A=E+P;M===!0?m.push(A,A+1,F):m.push(A+1,A,F),T+=3}h.addGroup(p,T,M===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yn=class i extends Ut{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let m=n[s],f=n[s+1]-m,u=(o-m)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Pe;for(let u=0;u<=t;u++){let c=u/t;s[u]=this.getTangentAt(c,new H)}r[0]=new H,o[0]=new H;let h=Number.MAX_VALUE,m=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);m<=h&&(h=m,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let c=Math.acos(fe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,c))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(fe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let c=1;c<=t;c++)r[c].applyMatrix4(l.makeRotationAxis(s[c],u*c)),o[c].crossVectors(s[c],r[c])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cs=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let m=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=h-this.aY;l=f*m-u*d+this.aX,h=f*d+u*m+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Go=class extends Cs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,m,d){let f=(o-r)/h-(a-r)/(h+m)+(a-o)/m,u=(a-o)/m-(l-o)/(m+d)+(l-a)/d;f*=m,u*=m,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Eh=new H,Rh=new H,Il=new yc,Ll=new yc,Dl=new yc,Dn=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,m;this.closed||a>0?h=s[(a-1)%r]:(Rh.subVectors(s[0],s[1]).add(s[0]),h=Rh);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?m=s[(a+2)%r]:(Eh.subVectors(s[r-1],s[r-2]).add(s[r-1]),m=Eh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,c=Math.pow(h.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(m),u);_<1e-4&&(_=1),c<1e-4&&(c=_),g<1e-4&&(g=_),Il.initNonuniformCatmullRom(h.x,d.x,f.x,m.x,c,_,g),Ll.initNonuniformCatmullRom(h.y,d.y,f.y,m.y,c,_,g),Dl.initNonuniformCatmullRom(h.z,d.z,f.z,m.z,c,_,g)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(h.x,d.x,f.x,m.x,this.tension),Ll.initCatmullRom(h.y,d.y,f.y,m.y,this.tension),Dl.initCatmullRom(h.z,d.z,f.z,m.z,this.tension));return n.set(Il.calc(l),Ll.calc(l),Dl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ch(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function _f(i,t){let e=1-i;return e*e*t}function xf(i,t){return 2*(1-i)*i*t}function yf(i,t){return i*i*t}function nr(i,t,e,n){return _f(i,t)+xf(i,e)+yf(i,n)}function vf(i,t){let e=1-i;return e*e*e*t}function Mf(i,t){let e=1-i;return 3*e*e*i*t}function Sf(i,t){return 3*(1-i)*i*i*t}function bf(i,t){return i*i*i*t}function ir(i,t,e,n,s){return vf(i,t)+Mf(i,e)+Sf(i,n)+bf(i,s)}var xr=class extends Rn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends Rn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y),ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yr=class extends Rn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Rn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends Rn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends Rn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y),nr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],m=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ch(a,l.x,h.x,m.x,d.x),Ch(a,l.y,h.y,m.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Wo=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:Dn,CubicBezierCurve:xr,CubicBezierCurve3:Vo,EllipseCurve:Cs,LineCurve:yr,LineCurve3:Ho,QuadraticBezierCurve:vr,QuadraticBezierCurve3:Mr,SplineCurve:Sr}),Xo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let m=l[h];n&&n.equals(m)||(e.push(m),n=m)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Wo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},De=class extends Xo{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yr(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new vr(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xr(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Sr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let h=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(t+h,e+m,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let h=new Cs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let m=h.getPoint(1);return this.currentPoint.copy(m),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ft=class extends De{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new De().fromJSON(s))}return this}};function Tf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=E0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=Cf(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let m=a,d=l;for(let f=e;f<s;f+=e){let u=i[f],c=i[f+1];u<a&&(a=u),c<l&&(l=c),u>m&&(m=u),c>d&&(d=c)}h=Math.max(m-a,d-l),h=h!==0?32767/h:0}return br(r,o,e,a,l,h,0),o}function E0(i,t,e,n,s){let r;if(s===zf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ph(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ph(o/n|0,i[o],i[o+1],r);return r&&Ps(r,r.next)&&(wr(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ps(e,e.next)||Ve(e.prev,e,e.next)===0)){if(wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function br(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Nf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Af(i,n,s,r):wf(i)){t.push(l.i,i.i,h.i),wr(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=Ef(Yi(i),t),br(i,t,e,n,s,r,2)):o===2&&Rf(i,t,e,n,s,r):br(Yi(i),t,e,n,s,r,1);break}}}function wf(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,m=Math.min(s,r,o),d=Math.min(a,l,h),f=Math.max(s,r,o),u=Math.max(a,l,h),c=n.next;for(;c!==t;){if(c.x>=m&&c.x<=f&&c.y>=d&&c.y<=u&&js(s,a,r,l,o,h,c.x,c.y)&&Ve(c.prev,c,c.next)>=0)return!1;c=c.next}return!0}function Af(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,m=s.y,d=r.y,f=o.y,u=Math.min(a,l,h),c=Math.min(m,d,f),_=Math.max(a,l,h),g=Math.max(m,d,f),p=kl(u,c,t,e,n),x=kl(_,g,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=p&&M&&M.z<=x;){if(v.x>=u&&v.x<=_&&v.y>=c&&v.y<=g&&v!==s&&v!==o&&js(a,m,l,d,h,f,v.x,v.y)&&Ve(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=u&&M.x<=_&&M.y>=c&&M.y<=g&&M!==s&&M!==o&&js(a,m,l,d,h,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=p;){if(v.x>=u&&v.x<=_&&v.y>=c&&v.y<=g&&v!==s&&v!==o&&js(a,m,l,d,h,f,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=_&&M.y>=c&&M.y<=g&&M!==s&&M!==o&&js(a,m,l,d,h,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ef(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ps(n,s)&&C0(n,e,e.next,s)&&Tr(n,s)&&Tr(s,n)&&(t.push(n.i,e.i,s.i),wr(e),wr(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function Rf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Of(o,a)){let l=P0(o,a);o=Yi(o,o.next),l=Yi(l,l.next),br(o,t,e,n,s,r,0),br(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cf(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=E0(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Ff(h))}s.sort(Pf);for(let r=0;r<s.length;r++)e=If(s[r],e);return e}function Pf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function If(i,t){let e=Lf(i,t);if(!e)return t;let n=P0(e,i);return Yi(n,n.next),Yi(e,e.next)}function Lf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ps(i,e))return e;do{if(Ps(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,h=o.y,m=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&R0(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Tr(e,i)&&(d<m||d===m&&(e.x>o.x||e.x===o.x&&Df(o,e)))&&(o=e,m=d)}e=e.next}while(e!==a);return o}function Df(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function Nf(i,t,e,n){let s=i;do s.z===0&&(s.z=kl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Uf(s)}function Uf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function kl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ff(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function R0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function js(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&R0(i,t,e,n,s,r,o,a)}function Of(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bf(i,t)&&(Tr(i,t)&&Tr(t,i)&&kf(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Ps(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ps(i,t){return i.x===t.x&&i.y===t.y}function C0(i,t,e,n){let s=Mo(Ve(i,t,e)),r=Mo(Ve(i,t,n)),o=Mo(Ve(e,n,i)),a=Mo(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&vo(i,e,t)||r===0&&vo(i,n,t)||o===0&&vo(e,i,n)||a===0&&vo(e,t,n))}function vo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mo(i){return i>0?1:i<0?-1:0}function Bf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&C0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function kf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function P0(i,t){let e=zl(i.i,i.x,i.y),n=zl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ph(i,t,e,n){let s=zl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Gl=class{static triangulate(t,e,n=2){return Tf(t,e,n)}},Jn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ih(t),Lh(n,t);let o=t.length;e.forEach(Ih);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Lh(n,e[l]);let a=Gl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ih(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ui=class i extends be{constructor(t=new Ft([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,m=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,c=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Gf,v,M=!1,b,S,y,T;if(p){v=p.getSpacedPoints(m),M=!0,f=!1;let Z=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(m,Z),S=new H,y=new H,T=new H}f||(g=0,u=0,c=0,_=0);let I=a.extractPoints(h),C=I.shape,E=I.holes;if(!Jn.isClockWise(C)){C=C.reverse();for(let Z=0,nt=E.length;Z<nt;Z++){let st=E[Z];Jn.isClockWise(st)&&(E[Z]=st.reverse())}}function F(Z){let st=10000000000000001e-36,_t=Z[0];for(let pt=1;pt<=Z.length;pt++){let Ot=pt%Z.length,Et=Z[Ot],Wt=Et.x-_t.x,se=Et.y-_t.y,_e=Wt*Wt+se*se,X=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(_t.x),Math.abs(_t.y)),Fe=st*X*X;if(_e<=Fe){Z.splice(Ot,1),pt--;continue}_t=Et}}F(C),E.forEach(F);let A=E.length,N=C;for(let Z=0;Z<A;Z++){let nt=E[Z];C=C.concat(nt)}function B(Z,nt,st){return nt||ee("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(nt,st)}let U=C.length;function O(Z,nt,st){let _t,pt,Ot,Et=Z.x-nt.x,Wt=Z.y-nt.y,se=st.x-Z.x,_e=st.y-Z.y,X=Et*Et+Wt*Wt,Fe=Et*_e-Wt*se;if(Math.abs(Fe)>Number.EPSILON){let he=Math.sqrt(X),Ae=Math.sqrt(se*se+_e*_e),At=nt.x-Wt/he,Me=nt.y+Et/he,jt=st.x-_e/Ae,re=st.y+se/Ae,z=((jt-At)*_e-(re-Me)*se)/(Et*_e-Wt*se);_t=At+Et*z-Z.x,pt=Me+Wt*z-Z.y;let L=_t*_t+pt*pt;if(L<=2)return new mt(_t,pt);Ot=Math.sqrt(L/2)}else{let he=!1;Et>Number.EPSILON?se>Number.EPSILON&&(he=!0):Et<-Number.EPSILON?se<-Number.EPSILON&&(he=!0):Math.sign(Wt)===Math.sign(_e)&&(he=!0),he?(_t=-Wt,pt=Et,Ot=Math.sqrt(X)):(_t=Et,pt=Wt,Ot=Math.sqrt(X/2))}return new mt(_t/Ot,pt/Ot)}let W=[];for(let Z=0,nt=N.length,st=nt-1,_t=Z+1;Z<nt;Z++,st++,_t++)st===nt&&(st=0),_t===nt&&(_t=0),W[Z]=O(N[Z],N[st],N[_t]);let k=[],G,ft=W.concat();for(let Z=0,nt=A;Z<nt;Z++){let st=E[Z];G=[];for(let _t=0,pt=st.length,Ot=pt-1,Et=_t+1;_t<pt;_t++,Ot++,Et++)Ot===pt&&(Ot=0),Et===pt&&(Et=0),G[_t]=O(st[_t],st[Ot],st[Et]);k.push(G),ft=ft.concat(G)}let yt;if(g===0)yt=Jn.triangulateShape(N,E);else{let Z=[],nt=[];for(let st=0;st<g;st++){let _t=st/g,pt=u*Math.cos(_t*Math.PI/2),Ot=c*Math.sin(_t*Math.PI/2)+_;for(let Et=0,Wt=N.length;Et<Wt;Et++){let se=B(N[Et],W[Et],Ot);Vt(se.x,se.y,-pt),_t===0&&Z.push(se)}for(let Et=0,Wt=A;Et<Wt;Et++){let se=E[Et];G=k[Et];let _e=[];for(let X=0,Fe=se.length;X<Fe;X++){let he=B(se[X],G[X],Ot);Vt(he.x,he.y,-pt),_t===0&&_e.push(he)}_t===0&&nt.push(_e)}}yt=Jn.triangulateShape(Z,nt)}let J=yt.length,ot=c+_;for(let Z=0;Z<U;Z++){let nt=f?B(C[Z],ft[Z],ot):C[Z];M?(y.copy(b.normals[0]).multiplyScalar(nt.x),S.copy(b.binormals[0]).multiplyScalar(nt.y),T.copy(v[0]).add(y).add(S),Vt(T.x,T.y,T.z)):Vt(nt.x,nt.y,0)}for(let Z=1;Z<=m;Z++)for(let nt=0;nt<U;nt++){let st=f?B(C[nt],ft[nt],ot):C[nt];M?(y.copy(b.normals[Z]).multiplyScalar(st.x),S.copy(b.binormals[Z]).multiplyScalar(st.y),T.copy(v[Z]).add(y).add(S),Vt(T.x,T.y,T.z)):Vt(st.x,st.y,d/m*Z)}for(let Z=g-1;Z>=0;Z--){let nt=Z/g,st=u*Math.cos(nt*Math.PI/2),_t=c*Math.sin(nt*Math.PI/2)+_;for(let pt=0,Ot=N.length;pt<Ot;pt++){let Et=B(N[pt],W[pt],_t);Vt(Et.x,Et.y,d+st)}for(let pt=0,Ot=E.length;pt<Ot;pt++){let Et=E[pt];G=k[pt];for(let Wt=0,se=Et.length;Wt<se;Wt++){let _e=B(Et[Wt],G[Wt],_t);M?Vt(_e.x,_e.y+v[m-1].y,v[m-1].x+st):Vt(_e.x,_e.y,d+st)}}}vt(),wt();function vt(){let Z=s.length/3;if(f){let nt=0,st=U*nt;for(let _t=0;_t<J;_t++){let pt=yt[_t];le(pt[2]+st,pt[1]+st,pt[0]+st)}nt=m+g*2,st=U*nt;for(let _t=0;_t<J;_t++){let pt=yt[_t];le(pt[0]+st,pt[1]+st,pt[2]+st)}}else{for(let nt=0;nt<J;nt++){let st=yt[nt];le(st[2],st[1],st[0])}for(let nt=0;nt<J;nt++){let st=yt[nt];le(st[0]+U*m,st[1]+U*m,st[2]+U*m)}}n.addGroup(Z,s.length/3-Z,0)}function wt(){let Z=s.length/3,nt=0;xt(N,nt),nt+=N.length;for(let st=0,_t=E.length;st<_t;st++){let pt=E[st];xt(pt,nt),nt+=pt.length}n.addGroup(Z,s.length/3-Z,1)}function xt(Z,nt){let st=Z.length;for(;--st>=0;){let _t=st,pt=st-1;pt<0&&(pt=Z.length-1);for(let Ot=0,Et=m+g*2;Ot<Et;Ot++){let Wt=U*Ot,se=U*(Ot+1),_e=nt+_t+Wt,X=nt+pt+Wt,Fe=nt+pt+se,he=nt+_t+se;tt(_e,X,Fe,he)}}}function Vt(Z,nt,st){l.push(Z),l.push(nt),l.push(st)}function le(Z,nt,st){ct(Z),ct(nt),ct(st);let _t=s.length/3,pt=x.generateTopUV(n,s,_t-3,_t-2,_t-1);gt(pt[0]),gt(pt[1]),gt(pt[2])}function tt(Z,nt,st,_t){ct(Z),ct(nt),ct(_t),ct(nt),ct(st),ct(_t);let pt=s.length/3,Ot=x.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);gt(Ot[0]),gt(Ot[1]),gt(Ot[3]),gt(Ot[1]),gt(Ot[2]),gt(Ot[3])}function ct(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function gt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wo[s.type]().fromJSON(s)),new i(n,t.options)}},Gf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[s*3],m=t[s*3+1];return[new mt(r,o),new mt(a,l),new mt(h,m)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],m=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],c=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-m)<Math.abs(o-h)?[new mt(o,1-l),new mt(h,1-d),new mt(f,1-c),new mt(_,1-p)]:[new mt(a,1-l),new mt(m,1-d),new mt(u,1-c),new mt(g,1-p)]}};function Vf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Is=class i extends be{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],m=1/e,d=new H,f=new mt,u=new H,c=new H,_=new H,g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-g,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-g,u.z=p*0,c.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(c)}for(let x=0;x<=e;x++){let v=n+x*m*s,M=Math.sin(v),b=Math.cos(v);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*M,d.y=t[S].y,d.z=t[S].x*b,o.push(d.x,d.y,d.z),f.x=x/e,f.y=S/(t.length-1),a.push(f.x,f.y);let y=l[3*S+0]*M,T=l[3*S+1],I=l[3*S+0]*b;h.push(y,T,I)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let M=v+x*t.length,b=M,S=M+t.length,y=M+t.length+1,T=M+1;r.push(b,S,T),r.push(y,T,S)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fi=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,m=l+1,d=t/a,f=e/l,u=[],c=[],_=[],g=[];for(let p=0;p<m;p++){let x=p*f-o;for(let v=0;v<h;v++){let M=v*d-r;c.push(M,-x,0),_.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let v=x+h*p,M=x+h*(p+1),b=x+1+h*(p+1),S=x+1+h*p;u.push(v,M,S),u.push(M,b,S)}this.setIndex(u),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ie=class i extends be{constructor(t=new Ft([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let m=0;m<t.length;m++)h(t[m]),this.addGroup(a,l,m),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function h(m){let d=s.length/3,f=m.extractPoints(e),u=f.shape,c=f.holes;Jn.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=c.length;g<p;g++){let x=c[g];Jn.isClockWise(x)===!0&&(c[g]=x.reverse())}let _=Jn.triangulateShape(u,c);for(let g=0,p=c.length;g<p;g++){let x=c[g];u=u.concat(x)}for(let g=0,p=u.length;g<p;g++){let x=u[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,p=_.length;g<p;g++){let x=_[g],v=x[0]+d,M=x[1]+d,b=x[2]+d;n.push(v,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Hf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Hf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ze=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,m=[],d=new H,f=new H,u=[],c=[],_=[],g=[];for(let p=0;p<=n;p++){let x=[],v=p/n,M=o+v*a,b=t*Math.cos(M),S=Math.sqrt(t*t-b*b),y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let I=T/e,C=s+I*r;d.x=-S*Math.cos(C),d.y=b,d.z=S*Math.sin(C),c.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(I+y,1-v),x.push(h++)}m.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let v=m[p][x+1],M=m[p][x],b=m[p+1][x],S=m[p+1][x+1];(p!==0||o>0)&&u.push(v,M,S),(p!==n-1||l<Math.PI)&&u.push(M,b,S)}this.setIndex(u),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var We=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],m=[],d=[],f=new H,u=new H,c=new H;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let p=0;p<=s;p++){let x=p/s*r;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),h.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),c.subVectors(u,f).normalize(),m.push(c.x,c.y,c.z),d.push(p/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,v=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(p,x,M),l.push(x,v,M)}this.setIndex(l),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(m,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ls=class i extends be{constructor(t=new Mr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,h=new mt,m=new H,d=[],f=[],u=[],c=[];_(),this.setIndex(c),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function _(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),x(),p()}function g(v){m=t.getPointAt(v/e,m);let M=o.normals[v],b=o.binormals[v];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,T=Math.sin(y),I=-Math.cos(y);l.x=I*M.x+T*b.x,l.y=I*M.y+T*b.y,l.z=I*M.z+T*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=m.x+n*l.x,a.y=m.y+n*l.y,a.z=m.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let b=(s+1)*(v-1)+(M-1),S=(s+1)*v+(M-1),y=(s+1)*v+M,T=(s+1)*(v-1)+M;c.push(b,S,T),c.push(S,y,T)}}function x(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)h.x=v/e,h.y=M/s,u.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dh(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var I0={clone:ts,merge:pn},Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qo=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Be=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yo=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function So(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ol:r=t,a=2*e-n;break;case Bl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:o=t,l=2*n-e;break;case Bl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,m=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*m,this._offsetNext=o*m}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,m=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,c=(n-e)/(s-e),_=c*c,g=_*c,p=-f*g+2*f*_-f*c,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*c+1,v=(-1-u)*g+(1.5+u)*_+.5*c,M=u*g-u*_;for(let b=0;b!==a;++b)r[b]=p*o[m+b]+x*o[h+b]+v*o[l+b]+M*o[d+b];return r}},Ko=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,m=(n-e)/(s-e),d=1-m;for(let f=0;f!==a;++f)r[f]=o[h+f]*d+o[l+f]*m;return r}},$o=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jo=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,m=this.inTangents,d=this.outTangents;if(!m||!d){let c=(n-e)/(s-e),_=1-c;for(let g=0;g!==a;++g)r[g]=o[h+g]*_+o[l+g]*c;return r}let f=a*2,u=t-1;for(let c=0;c!==a;++c){let _=o[h+c],g=o[l+c],p=u*f+c*2,x=d[p],v=d[p+1],M=t*f+c*2,b=m[M],S=m[M+1],y=Zf(n,e,x,b,s);r[c]=L0(y,_,v,S,g)}return r}};function L0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Zf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=L0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Yf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),So(t.settings)&&(n.settings={inTangents:ds(t.settings.inTangents,Array),outTangents:ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case Fo:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break;case Ul:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;So(this.settings)&&(Nh(this.settings.inTangents,t),Nh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;So(this.settings)&&(Uh(this.settings.inTangents,t),Uh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Uu(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){ee("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],m=t[a+1];if(h!==m&&(a!==1||h!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let c=0;c!==n;++c){let _=e[d+c];if(_!==e[f+c]||_!==e[u+c]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,So(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Fo;var Ii=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=sr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="color";var ta=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ta.prototype.ValueTypeName="number";var ea=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let m=h+a;h!==m;h+=4)An.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ar=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Cn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=sr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};na.prototype.ValueTypeName="vector";var Eo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Fh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Fh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ia=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(m){a++,r===!1&&s.onStart!==void 0&&s.onStart(m,o,a),r=!0},this.itemEnd=function(m){o++,s.onProgress!==void 0&&s.onProgress(m,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),l?l(m):m},this.setURLModifier=function(m){return l=m,this},this.addHandler=function(m,d){return h.push(m,d),this},this.removeHandler=function(m){let d=h.indexOf(m);return d!==-1&&h.splice(d,2),this},this.getHandler=function(m){for(let d=0,f=h.length;d<f;d+=2){let u=h[d],c=h[d+1];if(u.global&&(u.lastIndex=0),u.test(m))return c}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D0=new ia,Ds=class{constructor(t){this.manager=t!==void 0?t:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=new WeakMap,sa=class extends Ds{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Eo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=ps.get(o);d===void 0&&(d=[],ps.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=vs("img");function l(){m(),e&&e(this);let d=ps.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}ps.delete(this),r.manager.itemEnd(t)}function h(d){m(),s&&s(d),Eo.remove(`image:${t}`);let f=ps.get(this)||[];for(let u=0;u<f.length;u++){let c=f[u];c.onError&&c.onError(d)}ps.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function m(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Eo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Er=class extends Ds{constructor(t){super(t)}load(t,e,n,s){let r=new fn,o=new sa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Rr=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Cr=class extends Rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nl=new Pe,Oh=new H,Bh=new H,ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),Bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ys||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bo=new H,To=new An,Yn=new H,Pr=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bo,To,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,To,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(bo,To,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,To,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new H,kh=new mt,zh=new mt,_n=class extends Pr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,kh,zh),e.subVectors(zh,kh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ir=class extends Pr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=m*this.view.offsetY,l=a-m*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vl=class extends ra{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends Rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Vl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ms=-90,gs=1,Ns=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ms,gs,t,e);s.layers=this.layers,this.add(s);let r=new _n(ms,gs,t,e);r.layers=this.layers,this.add(r);let o=new _n(ms,gs,t,e);o.layers=this.layers,this.add(o);let a=new _n(ms,gs,t,e);a.layers=this.layers,this.add(a);let l=new _n(ms,gs,t,e);l.layers=this.layers,this.add(l);let h=new _n(ms,gs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,m]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),c=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,m),t.setRenderTarget(d,f,u),t.xr.enabled=c,n.texture.needsPMREMUpdate=!0}},oa=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mc="\\[\\]\\.:\\/",Jf=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",Kf="[^"+Mc.replace("\\.","")+"]",$f=/((?:WC+[\/:])*)/.source.replace("WC",Sc),jf=/(WCOD+)?/.source.replace("WCOD",Kf),Qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),td=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),ed=new RegExp("^"+$f+jf+Qf+td+"$"),nd=["material","materials","bones","map"],Hl=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jf,"")}static parseTrackName(t){let e=ed.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let m=0;m<t.length;m++)if(t[m].name===h){h=m;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Hl;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eg=new Float32Array(1);var Us=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Dr=class extends Gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function bc(i,t,e,n){let s=id(n);switch(e){case cc:return i*t;case da:return i*t/s.components*s.byteLength;case pa:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case ma:return i*t*2/s.components*s.byteLength;case hc:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case ga:return i*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:case va:return Math.max(i,16)*Math.max(t,8)/4;case _a:case ya:return Math.max(i,8)*Math.max(t,8)/2;case Ma:case Sa:case Ta:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case zr:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ga:case Va:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gr:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function id(i){switch(i){case vn:case rc:return{byteLength:1,components:1};case ks:case oc:case Hn:return{byteLength:2,components:1};case ua:case fa:return{byteLength:2,components:4};case Vn:case ha:case Un:return{byteLength:4,components:1};case ac:case lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function eu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hd(i){let t=new WeakMap;function e(a,l){let h=a.array,m=a.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,m),a.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,h){let m=l.array,d=l.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,m);else{d.sort((u,c)=>u.start-c.start);let f=0;for(let u=1;u<d.length;u++){let c=d[f],_=d[u];_.start<=c.start+c.count+1?c.count=Math.max(c.count,_.start+_.count-c.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,c=d.length;u<c;u++){let _=d[u];i.bufferSubData(h,_.start*m.BYTES_PER_ELEMENT,m,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=t.get(a);(!m||m.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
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
#endif`,dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,wd=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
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
#endif`,l1=`uniform sampler2D dfgLUT;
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
}`,c1=`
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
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
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform float backgroundBlurriness;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,_p=`#if DEPTH_PACKING == 3200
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
}`,xp=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Ip=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,Op=`#define TOON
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
}`,Bp=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Vp=`uniform float rotation;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:ud,alphahash_pars_fragment:fd,alphamap_fragment:dd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:_d,aomap_pars_fragment:xd,batching_pars_vertex:yd,batching_vertex:vd,begin_vertex:Md,beginnormal_vertex:Sd,bsdfs:bd,iridescence_fragment:Td,bumpmap_pars_fragment:wd,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Cd,color_fragment:Pd,color_pars_fragment:Id,color_pars_vertex:Ld,color_vertex:Dd,common:Nd,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Fd,displacementmap_vertex:Od,emissivemap_fragment:Bd,emissivemap_pars_fragment:kd,colorspace_fragment:zd,colorspace_pars_fragment:Gd,envmap_fragment:Vd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Wd,envmap_pars_vertex:Xd,envmap_physical_pars_fragment:n1,envmap_vertex:qd,fog_vertex:Yd,fog_pars_vertex:Zd,fog_fragment:Jd,fog_pars_fragment:Kd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:jd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:t1,lights_pars_begin:e1,lights_toon_fragment:i1,lights_toon_pars_fragment:s1,lights_phong_fragment:r1,lights_phong_pars_fragment:o1,lights_physical_fragment:a1,lights_physical_pars_fragment:l1,lights_fragment_begin:c1,lights_fragment_maps:h1,lights_fragment_end:u1,lightprobes_pars_fragment:f1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:_1,map_pars_fragment:x1,map_particle_fragment:y1,map_particle_pars_fragment:v1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:S1,morphinstance_vertex:b1,morphcolor_vertex:T1,morphnormal_vertex:w1,morphtarget_pars_vertex:A1,morphtarget_vertex:E1,normal_fragment_begin:R1,normal_fragment_maps:C1,normal_pars_fragment:P1,normal_pars_vertex:I1,normal_vertex:L1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:O1,opaque_fragment:B1,packing:k1,premultiplied_alpha_fragment:z1,project_vertex:G1,dithering_fragment:V1,dithering_pars_fragment:H1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:Y1,shadowmap_vertex:Z1,shadowmask_pars_fragment:J1,skinbase_vertex:K1,skinning_pars_vertex:$1,skinning_vertex:j1,skinnormal_vertex:Q1,specularmap_fragment:tp,specularmap_pars_fragment:ep,tonemapping_fragment:np,tonemapping_pars_fragment:ip,transmission_fragment:sp,transmission_pars_fragment:rp,uv_pars_fragment:op,uv_pars_vertex:ap,uv_vertex:lp,worldpos_vertex:cp,background_vert:hp,background_frag:up,backgroundCube_vert:fp,backgroundCube_frag:dp,cube_vert:pp,cube_frag:mp,depth_vert:gp,depth_frag:_p,distance_vert:xp,distance_frag:yp,equirect_vert:vp,equirect_frag:Mp,linedashed_vert:Sp,linedashed_frag:bp,meshbasic_vert:Tp,meshbasic_frag:wp,meshlambert_vert:Ap,meshlambert_frag:Ep,meshmatcap_vert:Rp,meshmatcap_frag:Cp,meshnormal_vert:Pp,meshnormal_frag:Ip,meshphong_vert:Lp,meshphong_frag:Dp,meshphysical_vert:Np,meshphysical_frag:Up,meshtoon_vert:Fp,meshtoon_frag:Op,points_vert:Bp,points_frag:kp,shadow_vert:zp,shadow_frag:Gp,sprite_vert:Vp,sprite_frag:Hp},kt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Qn={basic:{uniforms:pn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:pn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:pn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:pn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:pn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new te(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:pn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:pn([kt.points,kt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:pn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:pn([kt.common,kt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:pn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:pn([kt.sprite,kt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:pn([kt.common,kt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:pn([kt.lights,kt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Qn.physical={uniforms:pn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Za={r:0,b:0,g:0},Wp=new Pe,nu=new oe;nu.set(-1,0,0,0,1,0,0,0,1);function Xp(i,t,e,n,s,r){let o=new te(0),a=s===!0?0:1,l,h,m=null,d=0,f=null;function u(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let M=x.backgroundBlurriness>0;v=t.get(v,M)}return v}function c(x){let v=!1,M=u(x);M===null?g(o,a):M&&M.isColor&&(g(M,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,v){let M=u(v);M&&M.isCubeTexture?(h===void 0&&(h=new sn(new Yt(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ts(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(nu),h.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ee,(m!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new sn(new fi(2,2),new Nn({name:"BackgroundMaterial",uniforms:ts(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(m!==M||d!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,m=M,d=M.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,v){x.getRGB(Za,vc(i)),e.buffers.color.setClear(Za.r,Za.g,Za.b,v,r)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:c,addToRenderList:_,dispose:p}}function qp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(E,P,F,A,N){let B=!1,U=d(E,A,F,P);r!==U&&(r=U,h(r.object)),B=u(E,A,F,N),B&&c(E,A,F,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(E,P,F,A),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function h(E){return i.bindVertexArray(E)}function m(E){return i.deleteVertexArray(E)}function d(E,P,F,A){let N=A.wireframe===!0,B=n[P.id];B===void 0&&(B={},n[P.id]=B);let U=E.isInstancedMesh===!0?E.id:0,O=B[U];O===void 0&&(O={},B[U]=O);let W=O[F.id];W===void 0&&(W={},O[F.id]=W);let k=W[N];return k===void 0&&(k=f(l()),W[N]=k),k}function f(E){let P=[],F=[],A=[];for(let N=0;N<e;N++)P[N]=0,F[N]=0,A[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:A,object:E,attributes:{},index:null}}function u(E,P,F,A){let N=r.attributes,B=P.attributes,U=0,O=F.getAttributes();for(let W in O)if(O[W].location>=0){let G=N[W],ft=B[W];if(ft===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(ft=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(ft=E.instanceColor)),G===void 0||G.attribute!==ft||ft&&G.data!==ft.data)return!0;U++}return r.attributesNum!==U||r.index!==A}function c(E,P,F,A){let N={},B=P.attributes,U=0,O=F.getAttributes();for(let W in O)if(O[W].location>=0){let G=B[W];G===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(G=E.instanceColor));let ft={};ft.attribute=G,G&&G.data&&(ft.data=G.data),N[W]=ft,U++}r.attributes=N,r.attributesNum=U,r.index=A}function _(){let E=r.newAttributes;for(let P=0,F=E.length;P<F;P++)E[P]=0}function g(E){p(E,0)}function p(E,P){let F=r.newAttributes,A=r.enabledAttributes,N=r.attributeDivisors;F[E]=1,A[E]===0&&(i.enableVertexAttribArray(E),A[E]=1),N[E]!==P&&(i.vertexAttribDivisor(E,P),N[E]=P)}function x(){let E=r.newAttributes,P=r.enabledAttributes;for(let F=0,A=P.length;F<A;F++)P[F]!==E[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function v(E,P,F,A,N,B,U){U===!0?i.vertexAttribIPointer(E,P,F,N,B):i.vertexAttribPointer(E,P,F,A,N,B)}function M(E,P,F,A){_();let N=A.attributes,B=F.getAttributes(),U=P.defaultAttributeValues;for(let O in B){let W=B[O];if(W.location>=0){let k=N[O];if(k===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(k=E.instanceColor)),k!==void 0){let G=k.normalized,ft=k.itemSize,yt=t.get(k);if(yt===void 0)continue;let J=yt.buffer,ot=yt.type,vt=yt.bytesPerElement,wt=ot===i.INT||ot===i.UNSIGNED_INT||k.gpuType===ha;if(k.isInterleavedBufferAttribute){let xt=k.data,Vt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,le=k.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let tt=0;tt<W.locationSize;tt++)p(W.location+tt,xt.meshPerAttribute);E.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let tt=0;tt<W.locationSize;tt++)g(W.location+tt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let tt=0;tt<W.locationSize;tt++)v(W.location+tt,ft/W.locationSize,ot,G,Vt*vt,(le+ft/W.locationSize*tt)*vt,wt)}else{if(k.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)p(W.location+xt,k.meshPerAttribute);E.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xt=0;xt<W.locationSize;xt++)v(W.location+xt,ft/W.locationSize,ot,G,ft*vt,ft/W.locationSize*xt*vt,wt)}}else if(U!==void 0){let G=U[O];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(W.location,G);break;case 3:i.vertexAttrib3fv(W.location,G);break;case 4:i.vertexAttrib4fv(W.location,G);break;default:i.vertexAttrib1fv(W.location,G)}}}}x()}function b(){I();for(let E in n){let P=n[E];for(let F in P){let A=P[F];for(let N in A){let B=A[N];for(let U in B)m(B[U].object),delete B[U];delete A[N]}}delete n[E]}}function S(E){if(n[E.id]===void 0)return;let P=n[E.id];for(let F in P){let A=P[F];for(let N in A){let B=A[N];for(let U in B)m(B[U].object),delete B[U];delete A[N]}}delete n[E.id]}function y(E){for(let P in n){let F=n[P];for(let A in F){let N=F[A];if(N[E.id]===void 0)continue;let B=N[E.id];for(let U in B)m(B[U].object),delete B[U];delete N[E.id]}}}function T(E){for(let P in n){let F=n[P],A=E.isInstancedMesh===!0?E.id:0,N=F[A];if(N!==void 0){for(let B in N){let U=N[B];for(let O in U)m(U[O].object),delete U[O];delete N[B]}delete F[A],Object.keys(F).length===0&&delete n[P]}}}function I(){C(),o=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Yp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,m){m!==0&&(i.drawArraysInstanced(n,l,h,m),e.update(h,n,m))}function a(l,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,m);let f=0;for(let u=0;u<m;u++)f+=h[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Zp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Wn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let T=y===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==vn&&y!==Un&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",m=l(h);m!==h&&(Qt("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),c=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:c,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,maxSamples:b,samples:S}}function Jp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Tn,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=m(d,f,0)},this.setState=function(d,f,u){let c=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||c===null||c.length===0||r&&!g)r?m(null):h();else{let x=r?0:n,v=x*4,M=p.clippingState||null;l.value=M,M=m(c,f,v,u);for(let b=0;b!==v;++b)M[b]=e[b];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function m(d,f,u,c){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,c!==!0||g===null){let p=u+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,M=u;v!==_;++v,M+=4)o.copy(d[v]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Wr=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ji});r.uniforms.tEquirect.value=e;let o=new sn(s,r),a=e.minFilter;return e.minFilter===di&&(e.minFilter=xn),new Ns(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},N0=256,Kp=3,$p=20,iu=256,su=16,jp=3,Qp=new H,t2=new te,Gs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new sn(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qp}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),m=this._getSourceTarget(!0);e>0&&(m.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,c=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(t2));let g=new Ns(n,s,m);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=c,t.background=_,e>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(N0,_c(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===Bs?this._setSize(t.image.length===0?N0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=U0(t,!1,!1),n=Math.log2(t)-Kp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=U0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$i||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=F0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e2(),this._integrationMaterial=n2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/su);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-jp)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(iu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=i2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function U0(i,t,e){return new Wr(i,{minFilter:di,generateMipmaps:t,type:Hn,colorSpace:rr,depthBuffer:e})}function Xr(i,t,e){return new Nn({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:rn,blending:Ji,depthTest:!1,depthWrite:!1})}function e2(){return Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${iu}u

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
	`)}function n2(){return Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:su}},`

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
	`)}function i2(){return Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$p}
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
	`)}function F0(){return Xr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O0(){return Xr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function s2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===aa||u===la)if(t.has(f)){let c=t.get(f).texture;return a(c,f.mapping)}else{let c=f.image;if(c&&c.height>0){let _=new Wr(c.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",h),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,c=u===aa||u===la,_=u===$i||u===Bs;if(c||_){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Gs(i)),g=c?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return c&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Gs(i)),g=c?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",m),g.texture):null}}}return f}function a(f,u){return u===aa?f.mapping=$i:u===la&&(f.mapping=Bs),f}function l(f){let u=0,c=6;for(let _=0;_<c;_++)f[_]!==void 0&&u++;return u===c}function h(f){let u=f.target;u.removeEventListener("dispose",h);let c=t.get(u);c!==void 0&&(t.delete(u),c.dispose())}function m(f){let u=f.target;u.removeEventListener("dispose",m);let c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function r2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qs("WebGLRenderer: "+n+" extension not supported."),s}}}function o2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(c=>delete s[c]);function a(c){l(c.target)}function l(c){c.index!==null&&t.remove(c.index);for(let g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",a),delete s[c.id],o.unregister(c);let _=r.get(c);_&&(t.remove(_),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function h(c,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function m(c){let _=c.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function d(c){let _=c.index,g=c.attributes.position,p=0;if(g===void 0)return;let x=_!==null?_.array.length:g.array.length/3-1,v=g.count>=65535?ur:hr,M=new v(Math.ceil(x/3)*6,1),b=M.array;if(_!==null){let y=_.array;p=_.version;for(let T=0,I=0;T<x;T+=3){let C=y[T+0],E=y[T+1],P=y[T+2];b[I++]=C,b[I++]=E,b[I++]=E,b[I++]=P,b[I++]=P,b[I++]=C}}else{p=g.version;for(let y=0,T=0;y<x;y+=3){let I=y+0,C=y+1,E=y+2;b[T++]=I,b[T++]=C,b[T++]=C,b[T++]=E,b[T++]=E,b[T++]=I}}M.version=p;let S=r.get(c);S&&t.remove(S),r.set(c,M)}function f(c){let _=r.get(c);if(_){let g=c.index;g!==null&&_.version<g.version&&d(c)}else d(c);return r.get(c)}function u(){for(let c in s){let _=s[c].deref();_!==void 0&&l(_)}}return{get:h,update:m,getWireframeAttribute:f,dispose:u}}function a2(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function h(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function m(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let _=0;for(let g=0;g<u;g++)_+=f[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=m}function l2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function c2(i,t,e){let n=new WeakMap,s=new ke;function r(o,a,l){let h=o.morphTargetInfluences,m=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=m!==void 0?m.length:0,f=n.get(a);if(f===void 0||f.count!==d){let I=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,c=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;u===!0&&(v=1),c===!0&&(v=2),_===!0&&(v=3);let M=a.attributes.position.count*v,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*d),y=new ar(S,M,b,d);y.type=Un,y.needsUpdate=!0;let T=v*4;for(let C=0;C<d;C++){let E=g[C],P=p[C],F=x[C],A=M*b*4*C;for(let N=0;N<E.count;N++){let B=N*T;u===!0&&(s.fromBufferAttribute(E,N),S[A+B+0]=s.x,S[A+B+1]=s.y,S[A+B+2]=s.z,S[A+B+3]=0),c===!0&&(s.fromBufferAttribute(P,N),S[A+B+4]=s.x,S[A+B+5]=s.y,S[A+B+6]=s.z,S[A+B+7]=0),_===!0&&(s.fromBufferAttribute(F,N),S[A+B+8]=s.x,S[A+B+9]=s.y,S[A+B+10]=s.z,S[A+B+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:y,size:new mt(M,b)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<h.length;_++)u+=h[_];let c=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",c),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function h2(i,t,e,n,s){let r=new WeakMap;function o(h){let m=s.render.frame,d=h.geometry,f=t.get(h,d);if(r.get(f)!==m&&(t.update(f),r.set(f,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==m&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,m))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==m&&(u.update(),r.set(u,m))}return f}function a(){r=new WeakMap}function l(h){let m=h.target;m.removeEventListener("dispose",l),n.releaseStatesOfObject(m),e.remove(m.instanceMatrix),m.instanceColor!==null&&e.remove(m.instanceColor)}return{update:o,dispose:a}}var u2={[jl]:"LINEAR_TONE_MAPPING",[Ql]:"REINHARD_TONE_MAPPING",[tc]:"CINEON_TONE_MAPPING",[Nr]:"ACES_FILMIC_TONE_MAPPING",[nc]:"AGX_TONE_MAPPING",[ic]:"NEUTRAL_TONE_MAPPING",[ec]:"CUSTOM_TONE_MAPPING"};function f2(i,t,e,n,s,r){let o=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,m=new be;m.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let d=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new sn(m,d),u=new Ir(-1,1,1,-1,0,1),c=null,_=null,g=!1,p,x=null,v=[],M=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let y=0;y<v.length;y++){let T=v[y];T.setSize&&T.setSize(b,S)}},this.setEffects=function(b){v=b,M=v.length>0&&v[0].isRenderPass===!0;let S=o.width,y=o.height;v.length>0&&a===null&&(a=new En(S,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new En(S,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&v.some(I=>I.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&h===null&&(h=new hi(S,y),r===!0&&(h.format=pi,h.type=ji)),o.dispose(),o.depthTexture=T?h:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let I=0;I<v.length;I++){let C=v[I];C.setSize&&C.setSize(S,y),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(b,S){if(g||b.toneMapping===$n&&v.length===0)return!1;if(x=S,S!==null){let y=S.width,T=S.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return M===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(b,S){b.toneMapping=p,g=!0;let y=o,T=a;for(let I=0;I<v.length;I++){let C=v[I];C.enabled!==!1&&(C.render(b,T,y,S),C.needsSwap!==!1&&(y=T,T=T===a?l:a))}if(c!==b.outputColorSpace||_!==b.toneMapping){c=b.outputColorSpace,_=b.toneMapping,d.defines={},ve.getTransfer(c)===Ee&&(d.defines.SRGB_TRANSFER="");let I=u2[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(x),b.render(f,u),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),m.dispose(),d.dispose()}}var ru=new fn,ou=new hi(1,1),au=new gr(1),lu=new ar,cu=new ko,hu=new pr,B0=[],k0=[],z0=new Float32Array(16),G0=new Float32Array(9),V0=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=B0[s];if(r===void 0&&(r=new Float32Array(s),B0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $a(i,t){let e=k0[t];e===void 0&&(e=new Int32Array(t),k0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function m2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function g2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function _2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;V0.set(n),i.uniformMatrix2fv(this.addr,!1,V0),Je(e,n)}}function x2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;G0.set(n),i.uniformMatrix3fv(this.addr,!1,G0),Je(e,n)}}function y2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;z0.set(n),i.uniformMatrix4fv(this.addr,!1,z0),Je(e,n)}}function v2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function S2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function b2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function T2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function w2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function A2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function E2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function ja(i){return i.version===0&&(i.compareFunction=dc,i.needsUpdate=!0),i}function R2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ja(ou):r=ru,e.setTexture2D(t||r,s)}function C2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cu,s)}function P2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ja(au):r=hu,e.setTextureCube(t||r,s)}function I2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lu,s)}function L2(i){switch(i){case 5126:return d2;case 35664:return p2;case 35665:return m2;case 35666:return g2;case 35674:return _2;case 35675:return x2;case 35676:return y2;case 5124:case 35670:return v2;case 35667:case 35671:return M2;case 35668:case 35672:return S2;case 35669:case 35673:return b2;case 5125:return T2;case 36294:return w2;case 36295:return A2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return R2;case 35679:case 36299:case 36307:return C2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return I2}}function D2(i,t){i.uniform1fv(this.addr,t)}function N2(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function U2(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function F2(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function O2(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B2(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function k2(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z2(i,t){i.uniform1iv(this.addr,t)}function G2(i,t){i.uniform2iv(this.addr,t)}function V2(i,t){i.uniform3iv(this.addr,t)}function H2(i,t){i.uniform4iv(this.addr,t)}function W2(i,t){i.uniform1uiv(this.addr,t)}function X2(i,t){i.uniform2uiv(this.addr,t)}function q2(i,t){i.uniform3uiv(this.addr,t)}function Y2(i,t){i.uniform4uiv(this.addr,t)}function Z2(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ja(ou):o=ru;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function J2(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cu,r[o])}function K2(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ja(au):o=hu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $2(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lu,r[o])}function j2(i){switch(i){case 5126:return D2;case 35664:return N2;case 35665:return U2;case 35666:return F2;case 35674:return O2;case 35675:return B2;case 35676:return k2;case 5124:case 35670:return z2;case 35667:case 35671:return G2;case 35668:case 35672:return V2;case 35669:case 35673:return H2;case 5125:return W2;case 36294:return X2;case 36295:return q2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return J2;case 35680:case 36300:case 36308:case 36293:return K2;case 36289:case 36303:case 36311:case 36292:return $2}}var Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L2(e.type)}},Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j2(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function H0(i,t){i.seq.push(t),i.map[t.id]=t}function Q2(i,t,e){let n=i.name,s=n.length;for(Tc.lastIndex=0;;){let r=Tc.exec(n),o=Tc.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){H0(e,h===void 0?new Ac(a,i,t):new Ec(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Rc(a),H0(e,d)),e=d}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Q2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function W0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tm=37297,em=0;function nm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var X0=new oe;function im(i){ve._getMatrix(X0,ve.workingColorSpace,i);let t=`mat3( ${X0.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case or:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function q0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+nm(i.getShaderSource(t),a)}else return r}function sm(i,t){let e=im(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rm={[jl]:"Linear",[Ql]:"Reinhard",[tc]:"Cineon",[Nr]:"ACESFilmic",[nc]:"AgX",[ic]:"Neutral",[ec]:"Custom"};function om(i,t){let e=rm[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ja=new H;function am(){ve.getLuminanceCoefficients(Ja);let i=Ja.x.toFixed(4),t=Ja.y.toFixed(4),e=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function cm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Hr(i){return i!==""}function Y0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Z0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var um=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(um,fm)}function fm(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cc(e)}var dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(i){return i.replace(dm,pm)}function pm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function K0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var mm={[Zi]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function gm(i){return mm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _m={[Bs]:"ENVMAP_MODE_REFRACTION"};function xm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_m[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ym={[$l]:"ENVMAP_BLENDING_MULTIPLY",[l0]:"ENVMAP_BLENDING_MIX",[c0]:"ENVMAP_BLENDING_ADD"};function vm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ym[i.combine]||"ENVMAP_BLENDING_NONE"}function Mm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=gm(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=xm(e),d=vm(e),f=lm(e),u=cm(r),c=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Hr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Hr).join(`
`),g.length>0&&(g+=`
`)):(_=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),g=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?me.tonemapping_pars_fragment:"",e.toneMapping!==$n?om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,sm("linearToOutputTexel",e.outputColorSpace),am(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=Cc(o),o=Y0(o,e),o=Z0(o,e),a=Cc(a),a=Y0(a,e),a=Z0(a,e),o=J0(o),a=J0(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+_+o,v=p+g+a,M=W0(s,s.VERTEX_SHADER,x),b=W0(s,s.FRAGMENT_SHADER,v);s.attachShader(c,M),s.attachShader(c,b),e.index0AttributeName!==void 0?s.bindAttribLocation(c,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(c,0,"position"),s.linkProgram(c);function S(C){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(c)||"",P=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(b)||"",A=E.trim(),N=P.trim(),B=F.trim(),U=!0,O=!0;if(s.getProgramParameter(c,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,c,M,b);else{let W=q0(s,M,"vertex"),k=q0(s,b,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(c,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+A+`
`+W+`
`+k)}else A!==""?Qt("WebGLProgram: Program Info Log:",A):(N===""||B==="")&&(O=!1);O&&(C.diagnostics={runnable:U,programLog:A,vertexShader:{log:N,prefix:_},fragmentShader:{log:B,prefix:g}})}s.deleteShader(M),s.deleteShader(b),y=new zs(s,c),T=hm(s,c)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(c,tm)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(c),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=em++,this.cacheKey=t,this.usedTimes=1,this.program=c,this.vertexShader=M,this.fragmentShader=b,this}var Sm=0,Pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ic(t),e.set(t,n)),n}},Ic=class{constructor(t){this.id=Sm++,this.code=t,this.usedTimes=0}};function bm(i){return i===Fi||i===zr||i===Gr}function Tm(i,t,e,n,s,r){let o=new lr,a=new Pc,l=new Set,h=[],m=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function c(y,T,I,C,E,P){let F=C.fog,A=E.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=t.get(y.envMap||N,B),O=f[y.type],W=n.precision;y.precision!==null&&(W=n.getMaxPrecision(y.precision),W!==y.precision&&Qt("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let k=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,G=k!==void 0?k.length:0,ft=0;A.morphAttributes.position!==void 0&&(ft=1),A.morphAttributes.normal!==void 0&&(ft=2),A.morphAttributes.color!==void 0&&(ft=3);let yt,J,ot,vt;if(O){let Bt=Qn[O];yt=Bt.vertexShader,J=Bt.fragmentShader}else{yt=y.vertexShader,J=y.fragmentShader;let Bt=a.getVertexShaderStage(y),Ce=a.getFragmentShaderStage(y);a.update(y,Bt,Ce),ot=Bt.id,vt=Ce.id}let wt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Vt=E.isInstancedMesh===!0,le=E.isBatchedMesh===!0,tt=!!y.map,ct=!!y.matcap,gt=!!U,Z=gt&&U.isPMREMTexture===!0,nt=!!y.aoMap,st=!!y.lightMap,_t=!!y.bumpMap&&y.wireframe===!1,pt=!!y.normalMap,Ot=!!y.displacementMap,Et=!!y.emissiveMap,Wt=!!y.metalnessMap,se=!!y.roughnessMap,_e=y.anisotropy>0,X=y.clearcoat>0,Fe=y.diffuseRoughness>0,he=y.dispersion>0,Ae=y.retroreflectivity>0,At=y.iridescence>0,Me=y.sheen>0,jt=y.transmission>0,re=_e&&!!y.anisotropyMap,z=X&&!!y.clearcoatMap,L=X&&!!y.clearcoatNormalMap,j=X&&!!y.clearcoatRoughnessMap,Mt=Fe&&!!y.diffuseRoughnessMap,dt=At&&!!y.iridescenceMap,Rt=At&&!!y.iridescenceThicknessMap,Dt=Me&&!!y.sheenColorMap,at=Me&&!!y.sheenRoughnessMap,lt=!!y.specularMap,Pt=!!y.specularColorMap,V=!!y.specularIntensityMap,ht=jt&&!!y.transmissionMap,rt=jt&&!!y.thicknessMap,It=!!y.gradientMap,Tt=!!y.alphaMap,Ct=y.alphaTest>0,Jt=!!y.alphaHash,pe=!!y.extensions,St=$n;y.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(St=i.toneMapping);let $t=Z?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ue={shaderID:O,shaderType:y.type,shaderName:y.name,vertexShader:yt,fragmentShader:J,defines:y.defines,customVertexShaderID:ot,customFragmentShaderID:vt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:le,batchingColor:le&&E._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&E.instanceColor!==null,instancingMorph:Vt&&E.morphTexture!==null,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:tt,matcap:ct,envMap:gt,envMapMode:gt&&U.mapping,envMapPMREM:Z,envMapMaxLod:Z?$t.length-1:null,envMapSize:Z?$t[0].width:null,aoMap:nt,lightMap:st,bumpMap:_t,normalMap:pt,displacementMap:Ot,emissiveMap:Et,normalMapObjectSpace:pt&&y.normalMapType===f0,normalMapTangentSpace:pt&&y.normalMapType===Ya,packedNormalMap:pt&&y.normalMapType===Ya&&bm(y.normalMap.format),metalnessMap:Wt,roughnessMap:se,anisotropy:_e,anisotropyMap:re,clearcoat:X,clearcoatMap:z,clearcoatNormalMap:L,clearcoatRoughnessMap:j,diffuseRoughness:Fe,diffuseRoughnessMap:Mt,dispersion:he,retroreflection:Ae,iridescence:At,iridescenceMap:dt,iridescenceThicknessMap:Rt,sheen:Me,sheenColorMap:Dt,sheenRoughnessMap:at,specularMap:lt,specularColorMap:Pt,specularIntensityMap:V,transmission:jt,transmissionMap:ht,thicknessMap:rt,gradientMap:It,opaque:y.transparent===!1&&y.blending===Os&&y.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ct,alphaHash:Jt,combine:y.combine,mapUv:tt&&u(y.map.channel),aoMapUv:nt&&u(y.aoMap.channel),lightMapUv:st&&u(y.lightMap.channel),bumpMapUv:_t&&u(y.bumpMap.channel),normalMapUv:pt&&u(y.normalMap.channel),displacementMapUv:Ot&&u(y.displacementMap.channel),emissiveMapUv:Et&&u(y.emissiveMap.channel),metalnessMapUv:Wt&&u(y.metalnessMap.channel),roughnessMapUv:se&&u(y.roughnessMap.channel),anisotropyMapUv:re&&u(y.anisotropyMap.channel),clearcoatMapUv:z&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:L&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:at&&u(y.sheenRoughnessMap.channel),specularMapUv:lt&&u(y.specularMap.channel),specularColorMapUv:Pt&&u(y.specularColorMap.channel),specularIntensityMapUv:V&&u(y.specularIntensityMap.channel),transmissionMapUv:ht&&u(y.transmissionMap.channel),thicknessMapUv:rt&&u(y.thicknessMap.channel),alphaMapUv:Tt&&u(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(pt||_e),vertexNormals:!!A.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!A.attributes.uv&&(tt||Tt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&pt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ft,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:P.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:tt&&y.map.isVideoTexture===!0&&ve.getTransfer(y.map.colorSpace)===Ee,decodeVideoTextureEmissive:Et&&y.emissiveMap.isVideoTexture===!0&&ve.getTransfer(y.emissiveMap.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Re,flipSided:y.side===rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:pe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&y.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function _(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)T.push(I),T.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(T,y),p(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function p(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let T=f[y.type],I;if(T){let C=Qn[T];I=I0.clone(C.uniforms)}else I=y.uniforms;return I}function v(y,T){let I=m.get(T);return I!==void 0?++I.usedTimes:(I=new Mm(i,T,y,s),h.push(I),m.set(T,I)),I}function M(y){if(--y.usedTimes===0){let T=h.indexOf(y);h[T]=h[h.length-1],h.pop(),m.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function S(){a.dispose()}return{getParameters:c,getProgramCacheKey:_,getUniforms:x,acquireProgram:v,releaseProgram:M,releaseShaderCache:b,programs:h,dispose:S}}function wm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function j0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,c,_,g,p){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:c,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=c,x.materialVariant=o(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=g,x.group=p),t++,x}function l(f,u,c,_,g,p,x){x.reversedDepth===!0&&(g=-g);let v=a(f,u,c,_,g,p);c.transmission>0?n.push(v):c.transparent===!0?s.push(v):e.push(v)}function h(f,u,c,_,g,p){let x=a(f,u,c,_,g,p);c.transmission>0?n.unshift(x):c.transparent===!0?s.unshift(x):e.unshift(x)}function m(f,u){e.length>1&&e.sort(f||Am),n.length>1&&n.sort(u||$0),s.length>1&&s.sort(u||$0)}function d(){for(let f=t,u=i.length;f<u;f++){let c=i[f];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:d,sort:m}}function Em(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new j0,i.set(n,[o])):s>=r.length?(o=new j0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new te};break;case"SpotLight":e={position:new H,direction:new H,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Cm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Pm=0;function Im(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lm(i){let t=new Rm,e=Cm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new H);let s=new H,r=new Pe,o=new Pe;function a(h){let m=0,d=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,c=0,_=0,g=0,p=0,x=0,v=0,M=0,b=0,S=0,y=0,T=0,I=0,C=0;h.sort(Im);for(let P=0,F=h.length;P<F;P++){let A=h[P],N=A.color,B=A.intensity,U=A.distance,O=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Fi?O=A.shadow.map.texture:O=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)m+=N.r*B,d+=N.g*B,f+=N.b*B;else if(A.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(A.sh.coefficients[W],B);C++}else if(A.isSunLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,G=e.get(A);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[c]=G,n.sunShadowMap[c]=O;let ft=k.getViewportCount();for(let yt=0;yt<ft;yt++)n.sunShadowMatrix[_+yt]=k.getMatrix(yt),n.sunShadowCascade[_+yt]=k._cascadeData[yt];_+=ft,c++}n.sun[u]=W,u++}else if(A.isDirectionalLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,G=e.get(A);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=A.shadow.matrix,b++}n.directional[g]=W,g++}else if(A.isSpotLight){let W=t.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(N).multiplyScalar(B),W.distance=U,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,n.spot[x]=W;let k=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,k.updateMatrices(A),A.castShadow&&I++),n.spotLightMatrix[x]=k.matrix,A.castShadow){let G=e.get(A);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=O,y++}x++}else if(A.isRectAreaLight){let W=t.get(A);W.color.copy(N).multiplyScalar(B),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),n.rectArea[v]=W,v++}else if(A.isPointLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){let k=A.shadow,G=e.get(A);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,G.shadowCameraNear=k.camera.near,G.shadowCameraFar=k.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=A.shadow.matrix,S++}n.point[p]=W,p++}else if(A.isHemisphereLight){let W=t.get(A);W.skyColor.copy(A.color).multiplyScalar(B),W.groundColor.copy(A.groundColor).multiplyScalar(B),n.hemi[M]=W,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=d,n.ambient[2]=f;let E=n.hash;(E.sunLength!==u||E.directionalLength!==g||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==v||E.hemiLength!==M||E.numSunShadows!==c||E.numDirectionalShadows!==b||E.numPointShadows!==S||E.numSpotShadows!==y||E.numSpotMaps!==T||E.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=g,n.spot.length=x,n.rectArea.length=v,n.point.length=p,n.hemi.length=M,n.sunShadow.length=c,n.sunShadowMap.length=c,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,E.sunLength=u,E.directionalLength=g,E.pointLength=p,E.spotLength=x,E.rectAreaLength=v,E.hemiLength=M,E.numSunShadows=c,E.numDirectionalShadows=b,E.numPointShadows=S,E.numSpotShadows=y,E.numSpotMaps=T,E.numLightProbes=C,n.version=Pm++)}function l(h,m){let d=0,f=0,u=0,c=0,_=0,g=0,p=m.matrixWorldInverse;for(let x=0,v=h.length;x<v;x++){let M=h[x];if(M.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(M.isSpotLight){let b=n.spot[c];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),c++}else if(M.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function Q0(i){let t=new Lm(i),e=[],n=[],s=[];function r(d){m.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function h(d){t.setupView(e,d)}let m={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Dm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Q0(i),t.set(s,[a])):r>=o.length?(a=new Q0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Um=`uniform sampler2D shadow_pass;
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
}`,Fm=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Om=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],tu=new Pe,Vr=new H,wc=new H;function Bm(i,t,e){let n=new Ci,s=new mt,r=new mt,o=new ke,a=new Yo,l=new Zo,h={},m=e.maxTextureSize,d={[Ui]:rn,[rn]:Ui,[Re]:Re},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Nm,fragmentShader:Um}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let c=new be;c.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new sn(c,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zi;let p=this.type;this.render=function(S,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Hh&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zi);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=p!==this.type;F&&y.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(N=>N.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,N=S.length;A<N;A++){let B=S[A],U=B.shadow;if(U===void 0){Qt("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let O=U.getFrameExtents();s.multiply(O),r.copy(U.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/O.x),s.x=r.x*O.x,U.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/O.y),s.y=r.y*O.y,U.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||F===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Fs){if(B.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new En(s.x,s.y,{format:Fi,type:Hn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new hi(s.x,s.y,Un),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=li,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=tn,U.map.depthTexture.magFilter=tn}else B.isPointLight?(U.map=new Wr(s.x),U.map.depthTexture=new gr(s.x,Vn)):(U.map=new En(s.x,s.y),U.map.depthTexture=new hi(s.x,s.y,Vn)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=li,this.type===Zi?(U.map.depthTexture.compareFunction=W?fc:uc,U.map.depthTexture.minFilter=xn,U.map.depthTexture.magFilter=xn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=tn,U.map.depthTexture.magFilter=tn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let k=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,T);let G=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:T.layers;for(let ft=0;ft<k;ft++){let yt=U.getCamera(ft);if(B.isPointLight){let J=U.camera,ot=U.matrix,vt=B.distance||J.far;vt!==J.far&&(J.far=vt,J.updateProjectionMatrix()),Vr.setFromMatrixPosition(B.matrixWorld),J.position.copy(Vr),wc.copy(J.position),wc.add(Fm[ft]),J.up.copy(Om[ft]),J.lookAt(wc),J.updateMatrixWorld(),ot.makeTranslation(-Vr.x,-Vr.y,-Vr.z),tu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(tu,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport(ft);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(o)}n=U.getFrustum(ft),M(y,T,yt,B,G,this.type)}U.isPointLightShadow!==!0&&this.type===Fs&&x(U,T),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,C,E)};function x(S,y){let T=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new En(s.x,s.y,{format:Fi,type:Hn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,T,f,_,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,T,u,_,null)}function v(S,y,T,I){let C=null,E=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)C=E;else if(C=T.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=C.uuid,F=y.uuid,A=h[P];A===void 0&&(A={},h[P]=A);let N=A[F];N===void 0&&(N=C.clone(),A[F]=N,y.addEventListener("dispose",b)),C=N}if(C.visible=y.visible,C.wireframe=y.wireframe,I===Fs?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=i.properties.get(C);P.light=T}return C}function M(S,y,T,I,C,E){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Fs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let A=t.update(S),N=S.material;if(Array.isArray(N)){let B=A.groups;for(let U=0,O=B.length;U<O;U++){let W=B[U],k=N[W.materialIndex];if(k&&k.visible){let G=v(S,k,I,E);S.onBeforeShadow(i,S,y,T,A,G,W),i.renderBufferDirect(T,null,A,G,S,W),S.onAfterShadow(i,S,y,T,A,G,W)}}}else if(N.visible){let B=v(S,N,I,E);S.onBeforeShadow(i,S,y,T,A,B,null),i.renderBufferDirect(T,null,A,B,S,null),S.onAfterShadow(i,S,y,T,A,B,null)}}let F=S.children;for(let A=0,N=F.length;A<N;A++)M(F[A],y,T,I,C,E)}function b(S){S.target.removeEventListener("dispose",b);for(let T in h){let I=h[T],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function km(i,t){function e(){let V=!1,ht=new ke,rt=null,It=new ke(0,0,0,0);return{setMask:function(Tt){rt!==Tt&&!V&&(i.colorMask(Tt,Tt,Tt,Tt),rt=Tt)},setLocked:function(Tt){V=Tt},setClear:function(Tt,Ct,Jt,pe,St){St===!0&&(Tt*=pe,Ct*=pe,Jt*=pe),ht.set(Tt,Ct,Jt,pe),It.equals(ht)===!1&&(i.clearColor(Tt,Ct,Jt,pe),It.copy(ht))},reset:function(){V=!1,rt=null,It.set(-1,0,0,0)}}}function n(){let V=!1,ht=!1,rt=null,It=null,Tt=null;return{setReversed:function(Ct){if(ht!==Ct){let Jt=t.get("EXT_clip_control");Ct?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),ht=Ct;let pe=Tt;Tt=null,this.setClear(pe)}},getReversed:function(){return ht},setTest:function(Ct){Ct?xt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(Ct){rt!==Ct&&!V&&(i.depthMask(Ct),rt=Ct)},setFunc:function(Ct){if(ht&&(Ct=b0[Ct]),It!==Ct){switch(Ct){case Ro:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case Do:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Ct}},setLocked:function(Ct){V=Ct},setClear:function(Ct){Tt!==Ct&&(Tt=Ct,ht&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){V=!1,rt=null,It=null,Tt=null,ht=!1}}}function s(){let V=!1,ht=null,rt=null,It=null,Tt=null,Ct=null,Jt=null,pe=null,St=null;return{setTest:function($t){V||($t?xt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function($t){ht!==$t&&!V&&(i.stencilMask($t),ht=$t)},setFunc:function($t,ue,Bt){(rt!==$t||It!==ue||Tt!==Bt)&&(i.stencilFunc($t,ue,Bt),rt=$t,It=ue,Tt=Bt)},setOp:function($t,ue,Bt){(Ct!==$t||Jt!==ue||pe!==Bt)&&(i.stencilOp($t,ue,Bt),Ct=$t,Jt=ue,pe=Bt)},setLocked:function($t){V=$t},setClear:function($t){St!==$t&&(i.clearStencil($t),St=$t)},reset:function(){V=!1,ht=null,rt=null,It=null,Tt=null,Ct=null,Jt=null,pe=null,St=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,m={},d={},f={},u=new WeakMap,c=[],_=null,g=!1,p=null,x=null,v=null,M=null,b=null,S=null,y=null,T=new te(0,0,0),I=0,C=!1,E=null,P=null,F=null,A=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=O>=1):W.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=O>=2);let k=null,G={},ft=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),J=new ke().fromArray(ft),ot=new ke().fromArray(yt);function vt(V,ht,rt,It){let Tt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(V,Ct),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<rt;Jt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(ht+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Ct}let wt={};wt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(xs),_t(!1),pt(Xl),xt(i.CULL_FACE),nt(Ji);function xt(V){m[V]!==!0&&(i.enable(V),m[V]=!0)}function Vt(V){m[V]!==!1&&(i.disable(V),m[V]=!1)}function le(V,ht){return f[V]!==ht?(i.bindFramebuffer(V,ht),f[V]=ht,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ht),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function tt(V,ht){let rt=c,It=!1;if(V){rt=u.get(ht),rt===void 0&&(rt=[],u.set(ht,rt));let Tt=V.textures;if(rt.length!==Tt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Jt=Tt.length;Ct<Jt;Ct++)rt[Ct]=i.COLOR_ATTACHMENT0+Ct;rt.length=Tt.length,It=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,It=!0);It&&i.drawBuffers(rt)}function ct(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let gt={[Ki]:i.FUNC_ADD,[Xh]:i.FUNC_SUBTRACT,[qh]:i.FUNC_REVERSE_SUBTRACT};gt[Yh]=i.MIN,gt[Zh]=i.MAX;let Z={[Jh]:i.ZERO,[Kh]:i.ONE,[$h]:i.SRC_COLOR,[Jl]:i.SRC_ALPHA,[i0]:i.SRC_ALPHA_SATURATE,[e0]:i.DST_COLOR,[Qh]:i.DST_ALPHA,[jh]:i.ONE_MINUS_SRC_COLOR,[Kl]:i.ONE_MINUS_SRC_ALPHA,[n0]:i.ONE_MINUS_DST_COLOR,[t0]:i.ONE_MINUS_DST_ALPHA,[s0]:i.CONSTANT_COLOR,[r0]:i.ONE_MINUS_CONSTANT_COLOR,[o0]:i.CONSTANT_ALPHA,[a0]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(V,ht,rt,It,Tt,Ct,Jt,pe,St,$t){if(V===Ji){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),V!==Wh){if(V!==p||$t!==C){if((x!==Ki||b!==Ki)&&(i.blendEquation(i.FUNC_ADD),x=Ki,b=Ki),$t)switch(V){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",V);break}else switch(V){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yl:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",V);break}v=null,M=null,S=null,y=null,T.set(0,0,0),I=0,p=V,C=$t}return}Tt=Tt||ht,Ct=Ct||rt,Jt=Jt||It,(ht!==x||Tt!==b)&&(i.blendEquationSeparate(gt[ht],gt[Tt]),x=ht,b=Tt),(rt!==v||It!==M||Ct!==S||Jt!==y)&&(i.blendFuncSeparate(Z[rt],Z[It],Z[Ct],Z[Jt]),v=rt,M=It,S=Ct,y=Jt),(pe.equals(T)===!1||St!==I)&&(i.blendColor(pe.r,pe.g,pe.b,St),T.copy(pe),I=St),p=V,C=!1}function st(V,ht){V.side===Re?Vt(i.CULL_FACE):xt(i.CULL_FACE);let rt=V.side===rn;ht&&(rt=!rt),_t(rt),V.blending===Os&&V.transparent===!1?nt(Ji):nt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let It=V.stencilWrite;a.setTest(It),It&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Et(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(V){E!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),E=V)}function pt(V){V!==Gh?(xt(i.CULL_FACE),V!==P&&(V===Xl?i.cullFace(i.BACK):V===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),P=V}function Ot(V){V!==F&&(U&&i.lineWidth(V),F=V)}function Et(V,ht,rt){V?(xt(i.POLYGON_OFFSET_FILL),(A!==ht||N!==rt)&&(A=ht,N=rt,o.getReversed()&&(ht=-ht,rt=-rt),i.polygonOffset(ht,rt))):Vt(i.POLYGON_OFFSET_FILL)}function Wt(V){V?xt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function se(V){V===void 0&&(V=i.TEXTURE0+B-1),k!==V&&(i.activeTexture(V),k=V)}function _e(V,ht,rt){rt===void 0&&(k===null?rt=i.TEXTURE0+B-1:rt=k);let It=G[rt];It===void 0&&(It={type:void 0,texture:void 0},G[rt]=It),(It.type!==V||It.texture!==ht)&&(k!==rt&&(i.activeTexture(rt),k=rt),i.bindTexture(V,ht||wt[V]),It.type=V,It.texture=ht)}function X(){let V=G[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(V){ee("WebGLState:",V)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(V){ee("WebGLState:",V)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(V){ee("WebGLState:",V)}}function At(){try{i.texSubImage3D(...arguments)}catch(V){ee("WebGLState:",V)}}function Me(){try{i.compressedTexSubImage2D(...arguments)}catch(V){ee("WebGLState:",V)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){ee("WebGLState:",V)}}function re(){try{i.texStorage2D(...arguments)}catch(V){ee("WebGLState:",V)}}function z(){try{i.texStorage3D(...arguments)}catch(V){ee("WebGLState:",V)}}function L(){try{i.texImage2D(...arguments)}catch(V){ee("WebGLState:",V)}}function j(){try{i.texImage3D(...arguments)}catch(V){ee("WebGLState:",V)}}function Mt(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function dt(V,ht){d[V]!==ht&&(i.pixelStorei(V,ht),d[V]=ht)}function Rt(V){J.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),J.copy(V))}function Dt(V){ot.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ot.copy(V))}function at(V,ht){let rt=h.get(ht);rt===void 0&&(rt=new WeakMap,h.set(ht,rt));let It=rt.get(V);It===void 0&&(It=i.getUniformBlockIndex(ht,V.name),i.uniformBlockBinding(ht,It,It),rt.set(V,It))}function lt(V,ht,rt){let Tt=h.get(ht).get(V);l[Tt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,rt),l[Tt]=rt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},d={},k=null,G={},f={},l={},u=new WeakMap,c=[],_=null,g=!1,p=null,x=null,v=null,M=null,b=null,S=null,y=null,T=new te(0,0,0),I=0,C=!1,E=null,P=null,F=null,A=null,N=null,J.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Vt,bindFramebuffer:le,drawBuffers:tt,useProgram:ct,setBlending:nt,setMaterial:st,setFlipSided:_t,setCullFace:pt,setLineWidth:Ot,setPolygonOffset:Et,setScissorTest:Wt,activeTexture:se,bindTexture:_e,unbindTexture:X,compressedTexImage2D:Fe,compressedTexImage3D:he,texImage2D:L,texImage3D:j,pixelStorei:dt,getParameter:Mt,updateUBOMapping:at,uniformBlockBinding:lt,texStorage2D:re,texStorage3D:z,texSubImage2D:Ae,texSubImage3D:At,compressedTexSubImage2D:Me,compressedTexSubImage3D:jt,scissor:Rt,viewport:Dt,reset:Pt}}function zm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,m=new WeakMap,d=new Set,f,u=new WeakMap,c=new Set,_=new FinalizationRegistry(z=>c.delete(z)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(z,L){return g?new OffscreenCanvas(z,L):vs("canvas")}function x(z,L,j){let Mt=1,dt=re(z);if((dt.width>j||dt.height>j)&&(Mt=j/Math.max(dt.width,dt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Rt=Math.floor(Mt*dt.width),Dt=Math.floor(Mt*dt.height);f===void 0&&(f=p(Rt,Dt));let at=L?p(Rt,Dt):f;return at.width=Rt,at.height=Dt,at.getContext("2d").drawImage(z,0,0,Rt,Dt),Qt("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Rt+"x"+Dt+")."),at}else return"data"in z&&Qt("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),z;return z}function v(z){return z.generateMipmaps}function M(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(z,L,j,Mt,dt,Rt=!1){if(z!==null){if(i[z]!==void 0)return i[z];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Dt;Mt&&(Dt=t.get("EXT_texture_norm16"),Dt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=L;if(L===i.RED&&(j===i.FLOAT&&(at=i.R32F),j===i.HALF_FLOAT&&(at=i.R16F),j===i.UNSIGNED_BYTE&&(at=i.R8),j===i.UNSIGNED_SHORT&&Dt&&(at=Dt.R16_EXT),j===i.SHORT&&Dt&&(at=Dt.R16_SNORM_EXT)),L===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.R8UI),j===i.UNSIGNED_SHORT&&(at=i.R16UI),j===i.UNSIGNED_INT&&(at=i.R32UI),j===i.BYTE&&(at=i.R8I),j===i.SHORT&&(at=i.R16I),j===i.INT&&(at=i.R32I)),L===i.RG&&(j===i.FLOAT&&(at=i.RG32F),j===i.HALF_FLOAT&&(at=i.RG16F),j===i.UNSIGNED_BYTE&&(at=i.RG8),j===i.UNSIGNED_SHORT&&Dt&&(at=Dt.RG16_EXT),j===i.SHORT&&Dt&&(at=Dt.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RG8UI),j===i.UNSIGNED_SHORT&&(at=i.RG16UI),j===i.UNSIGNED_INT&&(at=i.RG32UI),j===i.BYTE&&(at=i.RG8I),j===i.SHORT&&(at=i.RG16I),j===i.INT&&(at=i.RG32I)),L===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGB8UI),j===i.UNSIGNED_SHORT&&(at=i.RGB16UI),j===i.UNSIGNED_INT&&(at=i.RGB32UI),j===i.BYTE&&(at=i.RGB8I),j===i.SHORT&&(at=i.RGB16I),j===i.INT&&(at=i.RGB32I)),L===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),j===i.UNSIGNED_INT&&(at=i.RGBA32UI),j===i.BYTE&&(at=i.RGBA8I),j===i.SHORT&&(at=i.RGBA16I),j===i.INT&&(at=i.RGBA32I)),L===i.RGB&&(j===i.UNSIGNED_SHORT&&Dt&&(at=Dt.RGB16_EXT),j===i.SHORT&&Dt&&(at=Dt.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),L===i.RGBA){let lt=Rt?or:ve.getTransfer(dt);j===i.FLOAT&&(at=i.RGBA32F),j===i.HALF_FLOAT&&(at=i.RGBA16F),j===i.UNSIGNED_BYTE&&(at=lt===Ee?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Dt&&(at=Dt.RGBA16_EXT),j===i.SHORT&&Dt&&(at=Dt.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function y(z,L){let j;return z?L===null||L===Vn||L===ji?j=i.DEPTH24_STENCIL8:L===Un?j=i.DEPTH32F_STENCIL8:L===ks&&(j=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Vn||L===ji?j=i.DEPTH_COMPONENT24:L===Un?j=i.DEPTH_COMPONENT32F:L===ks&&(j=i.DEPTH_COMPONENT16),j}function T(z,L){return v(z)===!0||z.isFramebufferTexture&&z.minFilter!==tn&&z.minFilter!==xn?Math.log2(Math.max(L.width,L.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?L.mipmaps.length:1}function I(z){let L=new WeakRef(z);n.get(z).__ref=L,c.add(L),_.register(z,L,L)}function C(z){let L=n.get(z).__ref;L!==void 0&&(c.delete(L),_.unregister(L))}function E(z){F(z.target)}function P(z){A(z.target)}function F(z){z.removeEventListener("dispose",E),C(z),B(z),z.isVideoTexture&&m.delete(z),z.isHTMLTexture&&d.delete(z)}function A(z){z.removeEventListener("dispose",P),C(z),O(z)}function N(){for(let z of c){let L=z.deref();L!==void 0&&(L.isRenderTarget===!0?A(L):F(L))}c.clear(),d.clear()}function B(z){let L=n.get(z);if(L.__webglInit===void 0)return;let j=z.source,Mt=u.get(j);if(Mt){let dt=Mt[L.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&U(z),Object.keys(Mt).length===0&&u.delete(j)}n.remove(z)}function U(z){let L=n.get(z);i.deleteTexture(L.__webglTexture);let j=z.source,Mt=u.get(j);delete Mt[L.__cacheKey],o.memory.textures--}function O(z){let L=n.get(z);L.__depthDisposeCallback&&L.__depthDisposeCallback();let j=z.depthTexture;if(j&&j.renderTarget===z&&F(j),z.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(L.__webglFramebuffer[dt]))for(let Rt=0;Rt<L.__webglFramebuffer[dt].length;Rt++)i.deleteFramebuffer(L.__webglFramebuffer[dt][Rt]);else i.deleteFramebuffer(L.__webglFramebuffer[dt]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[dt])}else{if(Array.isArray(L.__webglFramebuffer))for(let dt=0;dt<L.__webglFramebuffer.length;dt++)i.deleteFramebuffer(L.__webglFramebuffer[dt]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let dt=0;dt<L.__webglColorRenderbuffer.length;dt++)L.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[dt]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Mt=z.textures;for(let dt=0,Rt=Mt.length;dt<Rt;dt++){let Dt=n.get(Mt[dt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),o.memory.textures--),n.remove(Mt[dt])}n.remove(z)}let W=0;function k(){W=0}function G(){return W}function ft(z){W=z}function yt(){let z=W;return z>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,z}function J(z){let L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.mipmapsAutoUpdate),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()}function ot(z,L){let j=n.get(z);if(z.isVideoTexture&&Me(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&j.__version!==z.version){let Mt=z.image;if(Mt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{st(j,z,L);return}}else z.isExternalTexture&&(j.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+L)}function vt(z,L){let j=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){st(j,z,L);return}else z.isExternalTexture&&(j.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+L)}function wt(z,L){let j=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){st(j,z,L);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+L)}function xt(z,L){let j=n.get(z);if(z.version>0&&j.__version!==z.version){_t(j,z,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+L)}let Vt={[Ai]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},le={[tn]:i.NEAREST,[h0]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[ca]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},tt={[p0]:i.NEVER,[dc]:i.ALWAYS,[m0]:i.LESS,[uc]:i.LEQUAL,[g0]:i.EQUAL,[fc]:i.GEQUAL,[_0]:i.GREATER,[x0]:i.NOTEQUAL};function ct(z,L){if(L.type===Un&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===xn||L.magFilter===ca||L.magFilter===Ur||L.magFilter===di||L.minFilter===xn||L.minFilter===ca||L.minFilter===Ur||L.minFilter===di)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Vt[L.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Vt[L.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Vt[L.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,le[L.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,le[L.minFilter]),L.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,tt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===tn||L.minFilter!==Ur&&L.minFilter!==di||L.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function gt(z,L){let j=!1;z.__webglInit===void 0&&(z.__webglInit=!0,L.addEventListener("dispose",E),I(L));let Mt=L.source,dt=u.get(Mt);dt===void 0&&(dt={},u.set(Mt,dt));let Rt=J(L);if(Rt!==z.__cacheKey){dt[Rt]===void 0&&(dt[Rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),dt[Rt].usedTimes++;let Dt=dt[z.__cacheKey];Dt!==void 0&&(dt[z.__cacheKey].usedTimes--,Dt.usedTimes===0&&U(L)),z.__cacheKey=Rt,z.__webglTexture=dt[Rt].texture}return j}function Z(z,L,j){return Math.floor(Math.floor(z/j)/L)}function nt(z,L,j,Mt){let Rt=z.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,j,Mt,L.data);else{Rt.sort((V,ht)=>V.start-ht.start);let Dt=0;for(let V=1;V<Rt.length;V++){let ht=Rt[Dt],rt=Rt[V],It=ht.start+ht.count,Tt=Z(rt.start,L.width,4),Ct=Z(ht.start,L.width,4);rt.start<=It+1&&Tt===Ct&&Z(rt.start+rt.count-1,L.width,4)===Tt?ht.count=Math.max(ht.count,rt.start+rt.count-ht.start):(++Dt,Rt[Dt]=rt)}Rt.length=Dt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let V=0,ht=Rt.length;V<ht;V++){let rt=Rt[V],It=Math.floor(rt.start/4),Tt=Math.ceil(rt.count/4),Ct=It%L.width,Jt=Math.floor(It/L.width),pe=Tt,St=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Jt,pe,St,j,Mt,L.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function st(z,L,j){let Mt=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Mt=i.TEXTURE_3D);let dt=gt(z,L),Rt=L.source;e.bindTexture(Mt,z.__webglTexture,i.TEXTURE0+j);let Dt=n.get(Rt);if(Rt.version!==Dt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let St=ve.getPrimaries(ve.workingColorSpace),$t=L.colorSpace===mi?null:ve.getPrimaries(L.colorSpace),ue=L.colorSpace===mi||St===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let lt=x(L.image,!1,s.maxTextureSize);lt=jt(L,lt);let Pt=r.convert(L.format,L.colorSpace),V=r.convert(L.type),ht=S(L.internalFormat,Pt,V,L.normalized,L.colorSpace,L.isVideoTexture);ct(Mt,L);let rt,It=L.mipmaps,Tt=L.isVideoTexture!==!0,Ct=Dt.__version===void 0||dt===!0,Jt=Rt.dataReady,pe=T(L,lt);if(L.isDepthTexture)ht=y(L.format===pi,L.type),Ct&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,ht,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,ht,lt.width,lt.height,0,Pt,V,null));else if(L.isDataTexture)if(It.length>0){Tt&&Ct&&e.texStorage2D(i.TEXTURE_2D,pe,ht,It[0].width,It[0].height);for(let St=0,$t=It.length;St<$t;St++)rt=It[St],Tt?Jt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,rt.width,rt.height,Pt,V,rt.data):e.texImage2D(i.TEXTURE_2D,St,ht,rt.width,rt.height,0,Pt,V,rt.data);L.generateMipmaps=!1}else Tt?(Ct&&e.texStorage2D(i.TEXTURE_2D,pe,ht,lt.width,lt.height),Jt&&nt(L,lt,Pt,V)):e.texImage2D(i.TEXTURE_2D,0,ht,lt.width,lt.height,0,Pt,V,lt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Tt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ht,It[0].width,It[0].height,lt.depth);for(let St=0,$t=It.length;St<$t;St++)if(rt=It[St],L.format!==Wn)if(Pt!==null)if(Tt){if(Jt)if(L.layerUpdates.size>0){let ue=bc(rt.width,rt.height,L.format,L.type);for(let Bt of L.layerUpdates){let Ce=rt.data.subarray(Bt*ue/rt.data.BYTES_PER_ELEMENT,(Bt+1)*ue/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Bt,rt.width,rt.height,1,Pt,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,rt.width,rt.height,lt.depth,Pt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,ht,rt.width,rt.height,lt.depth,0,rt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,rt.width,rt.height,lt.depth,Pt,V,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,ht,rt.width,rt.height,lt.depth,0,Pt,V,rt.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Tt&&Ct&&e.texStorage2D(i.TEXTURE_2D,pe,ht,It[0].width,It[0].height);for(let St=0,$t=It.length;St<$t;St++)rt=It[St],L.format!==Wn?Pt!==null?Tt?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,rt.width,rt.height,Pt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,ht,rt.width,rt.height,0,rt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Jt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,rt.width,rt.height,Pt,V,rt.data):e.texImage2D(i.TEXTURE_2D,St,ht,rt.width,rt.height,0,Pt,V,rt.data)}else if(L.isDataArrayTexture)if(Tt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ht,lt.width,lt.height,lt.depth),Jt)if(L.layerUpdates.size>0){let St=bc(lt.width,lt.height,L.format,L.type);for(let $t of L.layerUpdates){let ue=lt.data.subarray($t*St/lt.data.BYTES_PER_ELEMENT,($t+1)*St/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,lt.width,lt.height,1,Pt,V,ue)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Pt,V,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,lt.width,lt.height,lt.depth,0,Pt,V,lt.data);else if(L.isData3DTexture)Tt?(Ct&&e.texStorage3D(i.TEXTURE_3D,pe,ht,lt.width,lt.height,lt.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Pt,V,lt.data)):e.texImage3D(i.TEXTURE_3D,0,ht,lt.width,lt.height,lt.depth,0,Pt,V,lt.data);else if(L.isFramebufferTexture){if(Ct)if(Tt)e.texStorage2D(i.TEXTURE_2D,pe,ht,lt.width,lt.height);else{let St=lt.width,$t=lt.height;for(let ue=0;ue<pe;ue++)e.texImage2D(i.TEXTURE_2D,ue,ht,St,$t,0,Pt,V,null),St>>=1,$t>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in i){let St=i.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),lt.parentNode!==St){St.appendChild(lt),d.add(L),St.onpaint=$t=>{let ue=$t.changedElements;for(let Bt of d)ue.includes(Bt.image)&&(Bt.needsUpdate=!0)},St.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,lt);else{let ue=i.RGBA,Bt=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ue,Bt,Ce,lt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(It.length>0){if(Tt&&Ct){let St=re(It[0]);e.texStorage2D(i.TEXTURE_2D,pe,ht,St.width,St.height)}for(let St=0,$t=It.length;St<$t;St++)rt=It[St],Tt?Jt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Pt,V,rt):e.texImage2D(i.TEXTURE_2D,St,ht,Pt,V,rt);L.generateMipmaps=!1}else if(Tt){if(Ct){let St=re(lt);e.texStorage2D(i.TEXTURE_2D,pe,ht,St.width,St.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,V,lt)}else e.texImage2D(i.TEXTURE_2D,0,ht,Pt,V,lt);v(L)&&L.mipmapsAutoUpdate===!0&&M(Mt),Dt.__version=Rt.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function _t(z,L,j){if(L.image.length!==6)return;let Mt=gt(z,L),dt=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+j);let Rt=n.get(dt);if(dt.version!==Rt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+j);let Dt=ve.getPrimaries(ve.workingColorSpace),at=L.colorSpace===mi?null:ve.getPrimaries(L.colorSpace),lt=L.colorSpace===mi||Dt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Pt=L.isCompressedTexture||L.image[0].isCompressedTexture,V=L.image[0]&&L.image[0].isDataTexture,ht=[];for(let Bt=0;Bt<6;Bt++)!Pt&&!V?ht[Bt]=x(L.image[Bt],!0,s.maxCubemapSize):ht[Bt]=V?L.image[Bt].image:L.image[Bt],ht[Bt]=jt(L,ht[Bt]);let rt=ht[0],It=r.convert(L.format,L.colorSpace),Tt=r.convert(L.type),Ct=S(L.internalFormat,It,Tt,L.normalized,L.colorSpace),Jt=L.isVideoTexture!==!0,pe=Rt.__version===void 0||Mt===!0,St=dt.dataReady,$t=T(L,rt);ct(i.TEXTURE_CUBE_MAP,L);let ue;if(L.isDepthTexture){if(Ct=y(L.format===pi,L.type),pe)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,rt.width,rt.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ct,rt.width,rt.height,0,It,Tt,null)}else if(Pt){Jt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Ct,rt.width,rt.height);for(let Bt=0;Bt<6;Bt++){ue=ht[Bt].mipmaps;for(let Ce=0;Ce<ue.length;Ce++){let $e=ue[Ce];L.format!==Wn?It!==null?Jt?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce,0,0,$e.width,$e.height,It,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce,Ct,$e.width,$e.height,0,$e.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce,0,0,$e.width,$e.height,It,Tt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce,Ct,$e.width,$e.height,0,It,Tt,$e.data)}}}else{if(ue=L.mipmaps,Jt&&pe){ue.length>0&&$t++;let Bt=re(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Ct,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(V){Jt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,ht[Bt].width,ht[Bt].height,It,Tt,ht[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ct,ht[Bt].width,ht[Bt].height,0,It,Tt,ht[Bt].data);for(let Ce=0;Ce<ue.length;Ce++){let xi=ue[Ce].image[Bt].image;Jt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce+1,0,0,xi.width,xi.height,It,Tt,xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce+1,Ct,xi.width,xi.height,0,It,Tt,xi.data)}}else{Jt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,It,Tt,ht[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ct,It,Tt,ht[Bt]);for(let Ce=0;Ce<ue.length;Ce++){let $e=ue[Ce];Jt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce+1,0,0,It,Tt,$e.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce+1,Ct,It,Tt,$e.image[Bt])}}}v(L)&&L.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Rt.__version=dt.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function pt(z,L,j,Mt,dt,Rt){let Dt=r.convert(j.format,j.colorSpace),at=r.convert(j.type),lt=S(j.internalFormat,Dt,at,j.normalized,j.colorSpace),Pt=n.get(L),V=n.get(j);if(V.__renderTarget=L,!Pt.__hasExternalTextures){let ht=Math.max(1,L.width>>Rt),rt=Math.max(1,L.height>>Rt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Rt,lt,ht,rt,L.depth,0,Dt,at,null):e.texImage2D(dt,Rt,lt,ht,rt,0,Dt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),At(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,dt,V.__webglTexture,0,Ae(L)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,dt,V.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(z,L,j){if(i.bindRenderbuffer(i.RENDERBUFFER,z),L.depthBuffer){let Mt=L.depthTexture,dt=Mt&&Mt.isDepthTexture?Mt.type:null,Rt=y(L.stencilBuffer,dt),Dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(L),Rt,L.width,L.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(L),Rt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,z)}else{let Mt=L.textures;for(let dt=0;dt<Mt.length;dt++){let Rt=Mt[dt],Dt=r.convert(Rt.format,Rt.colorSpace),at=r.convert(Rt.type),lt=S(Rt.internalFormat,Dt,at,Rt.normalized,Rt.colorSpace);At(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(L),lt,L.width,L.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(L),lt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,lt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(z,L,j){let Mt=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(L.depthTexture);dt.__renderTarget=L;let Rt=Mt?L.depthTexture.image[0]:L.depthTexture.image;(!dt.__webglTexture||Rt.width!==L.width||Rt.height!==L.height)&&(Rt.width=L.width,Rt.height=L.height,L.depthTexture.needsUpdate=!0),Mt?xt(L.depthTexture,0):ot(L.depthTexture,0);let Dt=dt.__webglTexture,at=Ae(L),lt=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Pt=L.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===li)At(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,lt,Dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,lt,Dt,0);else if(L.depthTexture.format===pi)At(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,lt,Dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,lt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(z){let L=n.get(z),j=z.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==z.depthTexture){let Mt=z.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Mt){let dt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Mt.removeEventListener("dispose",dt)};Mt.addEventListener("dispose",dt),L.__depthDisposeCallback=dt}L.__boundDepthTexture=Mt}if(z.depthTexture&&!L.__autoAllocateDepthBuffer)if(j)for(let Mt=0;Mt<6;Mt++)Et(L.__webglFramebuffer[Mt],z,Mt);else z.texture.mipmaps.length>0?Et(L.__webglFramebuffer[0],z,0):Et(L.__webglFramebuffer,z,0);else if(j){L.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[Mt]),L.__webglDepthbuffer[Mt]===void 0)L.__webglDepthbuffer[Mt]=i.createRenderbuffer(),Ot(L.__webglDepthbuffer[Mt],z,!1);else{let dt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=L.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Rt)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Ot(L.__webglDepthbuffer,z,!1);else{let dt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(z,L,j){let Mt=n.get(z);L!==void 0&&pt(Mt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Wt(z)}function _e(z){let L=z.texture,j=n.get(z),Mt=n.get(L);z.addEventListener("dispose",P),I(z);let dt=z.textures,Rt=z.isWebGLCubeRenderTarget===!0,Dt=dt.length>1;if(Dt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=L.version,o.memory.textures++),Rt){j.__webglFramebuffer=[];for(let at=0;at<6;at++)if(L.mipmaps.length>0){j.__webglFramebuffer[at]=[];for(let lt=0;lt<L.mipmaps.length;lt++)j.__webglFramebuffer[at][lt]=i.createFramebuffer()}else j.__webglFramebuffer[at]=i.createFramebuffer()}else{if(L.mipmaps.length>0){j.__webglFramebuffer=[];for(let at=0;at<L.mipmaps.length;at++)j.__webglFramebuffer[at]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let at=0,lt=dt.length;at<lt;at++){let Pt=n.get(dt[at]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&At(z)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let at=0;at<dt.length;at++){let lt=dt[at];j.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[at]);let Pt=r.convert(lt.format,lt.colorSpace),V=r.convert(lt.type),ht=S(lt.internalFormat,Pt,V,lt.normalized,lt.colorSpace,z.isXRRenderTarget===!0),rt=Ae(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ht,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,j.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(j.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),ct(i.TEXTURE_CUBE_MAP,L);for(let at=0;at<6;at++)if(L.mipmaps.length>0)for(let lt=0;lt<L.mipmaps.length;lt++)pt(j.__webglFramebuffer[at][lt],z,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else pt(j.__webglFramebuffer[at],z,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);v(L)?M(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let at=0,lt=dt.length;at<lt;at++){let Pt=dt[at],V=n.get(Pt),ht=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ht=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,V.__webglTexture),ct(ht,Pt),pt(j.__webglFramebuffer,z,Pt,i.COLOR_ATTACHMENT0+at,ht,0),v(Pt)&&M(ht)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(at=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Mt.__webglTexture),ct(at,L),L.mipmaps.length>0)for(let lt=0;lt<L.mipmaps.length;lt++)pt(j.__webglFramebuffer[lt],z,L,i.COLOR_ATTACHMENT0,at,lt);else pt(j.__webglFramebuffer,z,L,i.COLOR_ATTACHMENT0,at,0);v(L)?M(at):L.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&Wt(z)}function X(z){let L=z.textures;for(let j=0,Mt=L.length;j<Mt;j++){let dt=L[j];if(v(dt)&&dt.mipmapsAutoUpdate===!0){let Rt=b(z),Dt=n.get(dt).__webglTexture;e.bindTexture(Rt,Dt),M(Rt),e.unbindTexture()}}}let Fe=[];function he(z){if(z.samples>0){if(At(z)===!1){let L=z.textures,j=z.width,Mt=z.height,dt=i.COLOR_BUFFER_BIT,Rt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(z),at=L.length>1;if(at)for(let Pt=0;Pt<L.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<L.length;Pt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let V=n.get(L[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,j,Mt,0,0,j,Mt,dt,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+Pt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Fe.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Pt=0;Pt<L.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let V=n.get(L[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let L=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Ae(z){return Math.min(s.maxSamples,z.samples)}function At(z){let L=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Me(z){let L=o.render.frame;m.get(z)!==L&&(m.set(z,L),z.update())}function jt(z,L){let j=z.colorSpace,Mt=z.format,dt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||j!==rr&&j!==mi&&(ve.getTransfer(j)===Ee?(Mt!==Wn||dt!==vn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",j)),L}function re(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=yt,this.resetTextureUnits=k,this.getTextureUnits=G,this.setTextureUnits=ft,this.setTexture2D=ot,this.setTexture2DArray=vt,this.setTexture3D=wt,this.setTextureCube=xt,this.rebindTextures=se,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=At,this.dispose=N}function Gm(i,t){function e(n,s=mi){let r,o=ve.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rc)return i.BYTE;if(n===oc)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===ha)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===cc)return i.ALPHA;if(n===hc)return i.RGB;if(n===Wn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===da)return i.RED;if(n===pa)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===ma)return i.RG_INTEGER;if(n===ga)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===kr)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===xa||n===ya||n===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===Sa||n===ba||n===Ta||n===wa||n===zr||n===Aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ma||n===Sa)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ba)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ta)return r.COMPRESSED_R11_EAC;if(n===wa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===Aa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ea||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===ka||n===za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ea)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ca)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ia)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===La)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ua)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ka)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===za)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ga||n===Va||n===Ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ga)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wa||n===Xa||n===Gr||n===qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Vm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hm=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:Vm,fragmentShader:Hm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,m=null,d=null,f=null,u=null,c=null,_=typeof XRWebGLBinding<"u",g=new Lc,p={},x=e.getContextAttributes(),v=null,M=null,b=[],S=[],y=new mt,T=null,I=null,C=new _n;C.viewport=new ke;let E=new _n;E.viewport=new ke;let P=[C,E],F=new oa,A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ot=b[J];return ot===void 0&&(ot=new Ts,b[J]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(J){let ot=b[J];return ot===void 0&&(ot=new Ts,b[J]=ot),ot.getGripSpace()},this.getHand=function(J){let ot=b[J];return ot===void 0&&(ot=new Ts,b[J]=ot),ot.getHandSpace()};function B(J){let ot=S.indexOf(J.inputSource);if(ot===-1)return;let vt=b[ot];vt!==void 0&&(vt.update(J.inputSource,J.frame,h||o),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",O);for(let J=0;J<b.length;J++){let ot=S[J];ot!==null&&(S[J]=null,b[J].disconnect(ot))}A=null,N=null,g.reset();for(let J in p)delete p[J];if(t.setRenderTarget(v),u=null,f=null,d=null,s=null,M=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return c},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",U),s.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,wt=null,xt=null;x.depth&&(xt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=x.stencil?pi:li,wt=x.stencil?ji:Vn);let Vt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new En(f.textureWidth,f.textureHeight,{format:Wn,type:vn,depthTexture:new hi(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new En(u.framebufferWidth,u.framebufferHeight,{format:Wn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(J){for(let ot=0;ot<J.removed.length;ot++){let vt=J.removed[ot],wt=S.indexOf(vt);wt>=0&&(S[wt]=null,b[wt].disconnect(vt))}for(let ot=0;ot<J.added.length;ot++){let vt=J.added[ot],wt=S.indexOf(vt);if(wt===-1){for(let Vt=0;Vt<b.length;Vt++)if(Vt>=S.length){S.push(vt),wt=Vt;break}else if(S[Vt]===null){S[Vt]=vt,wt=Vt;break}if(wt===-1)break}let xt=b[wt];xt&&xt.connect(vt)}}function W(J,ot){ot===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ot.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ot=J.near,vt=J.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),F.near=E.near=C.near=ot,F.far=E.far=C.far=vt,(A!==F.near||N!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),A=F.near,N=F.far),F.layers.mask=J.layers.mask|6,C.layers.mask=F.layers.mask&-5,E.layers.mask=F.layers.mask&-3;let wt=J.parent,xt=F.cameras;W(F,wt);for(let Vt=0;Vt<xt.length;Vt++)W(xt[Vt],wt);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),k(J,F,wt)};function k(J,ot,vt){vt===null?J.matrix.copy(ot.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ot.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ss*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(J){return p[J]};let G=null;function ft(J,ot){if(m=ot.getViewerPose(h||o),c=ot,m!==null){let vt=m.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let wt=!1;vt.length!==F.cameras.length&&(F.cameras.length=0,wt=!0);for(let tt=0;tt<vt.length;tt++){let ct=vt[tt],gt=null;if(u!==null)gt=u.getViewport(ct);else{let nt=d.getViewSubImage(f,ct);gt=nt.viewport,tt===0&&(t.setRenderTargetTextures(M,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(M))}let Z=P[tt];Z===void 0&&(Z=new _n,Z.layers.enable(tt),Z.viewport=new ke,P[tt]=Z),Z.matrix.fromArray(ct.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ct.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(gt.x,gt.y,gt.width,gt.height),tt===0&&(F.matrix.copy(Z.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),wt===!0&&F.cameras.push(Z)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let tt=d.getDepthInformation(vt[0]);tt&&tt.isValid&&tt.texture&&g.init(tt,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let tt=0;tt<vt.length;tt++){let ct=vt[tt].camera;if(ct){let gt=p[ct];gt||(gt=new _r,p[ct]=gt);let Z=d.getCameraImage(ct);gt.sourceTexture=Z}}}}for(let vt=0;vt<b.length;vt++){let wt=S[vt],xt=b[vt];wt!==null&&xt!==void 0&&xt.update(wt,ot,h||o)}G&&G(J,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),c=null}let yt=new eu;yt.setAnimationLoop(ft),this.setAnimationLoop=function(J){G=J},this.dispose=function(){}}},Wm=new Pe,uu=new oe;uu.set(-1,0,0,0,1,0,0,0,1);function Xm(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,vc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,v,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),m(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),c(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,v):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),v=x.envMap,M=x.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(uu),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function m(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function c(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qm(i,t,e,n){let s={},r={};function o(x,v){let M=v.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,v){let M=s[x.id];M===void 0&&(c(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",g));let b=v.program;n.updateUBOMapping(x,b);let S=t.render.frame;r[x.id]!==S&&(h(x),r[x.id]=S)}function l(x){let v=i.createBuffer(),M=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function h(x){let v=s[x.id],M=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,y=M.length;S<y;S++){let T=M[S];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)m(T[I],S,I,b);else m(T,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(x,v,M,b){if(f(x,v,M,b)===!0){let S=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let I=0;I<y.length;I++){let C=y[I],E=_(C,!0);d(C,x.__data,T),T+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function d(x,v,M){typeof x=="number"||typeof x=="boolean"?v[M]=x:x.isMatrix3?(v[M]=x.elements[0],v[M+1]=x.elements[1],v[M+2]=x.elements[2],v[M+3]=0,v[M+4]=x.elements[3],v[M+5]=x.elements[4],v[M+6]=x.elements[5],v[M+7]=0,v[M+8]=x.elements[6],v[M+9]=x.elements[7],v[M+10]=x.elements[8],v[M+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-M),M):x.toArray(v,M)}function f(x,v,M,b){let S=x.value,y=v+"_"+M;if(Array.isArray(S)){b[y]===void 0&&(b[y]=[]);let T=b[y],I=!1;for(let C=0;C<S.length;C++)u(S[C],T,C)===!0&&(I=!0);return I}return u(S,b,y)}function u(x,v,M){if(v[M]===void 0)return typeof x=="number"||typeof x=="boolean"?v[M]=x:ArrayBuffer.isView(x)?v[M]=x.slice():v[M]=x.clone(),!0;{let b=v[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return v[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function c(x){let v=x.uniforms,M=0,b=16;for(let y=0,T=v.length;y<T;y++){let I=Array.isArray(v[y])?v[y]:[v[y]];for(let C=0,E=I.length;C<E;C++){let P=I[C],F=Array.isArray(P.value)?P.value:[P.value],A=Array.isArray(v[y])||Array.isArray(P.value),N=M;for(let U=0,O=F.length;U<O;U++){let W=F[U],k=_(W,A),G=M%b,ft=G%k.boundary,yt=G+ft;M+=ft,yt!==0&&b-yt<k.storage&&(M+=b-yt),U===0&&(N=M),M+=k.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((M-N)/Float32Array.BYTES_PER_ELEMENT),P.__offset=N}}let S=M%b;return S>0&&(M+=b-S),x.__size=M,x.__cache={},this}function _(x,v){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let v=x.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var Ym=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Zm(){return jn===null&&(jn=new fr(Ym,16,16,Fi,Hn),jn.name="DFG_LUT",jn.minFilter=xn,jn.magFilter=xn,jn.wrapS=Zn,jn.wrapT=Zn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Ka=class{constructor(t={}){let{canvas:e=v0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=vn}=t;this.isWebGLRenderer=!0;let c;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=n.getContextAttributes().alpha}else c=o;let _=u,g=new Set([ga,ma,pa]),p=new Set([vn,Vn,ks,ji,ua,fa]),x=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,S=null,y=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,E=!1,P=null,F=null,A=null,N=null;this._outputColorSpace=un;let B=0,U=0,O=null,W=-1,k=null,G=new ke,ft=new ke,yt=null,J=new te(0),ot=0,vt=e.width,wt=e.height,xt=1,Vt=null,le=null,tt=new ke(0,0,vt,wt),ct=new ke(0,0,vt,wt),gt=!1,Z=new Ci,nt=new zo,st=!1,_t=!1,pt=new Pe,Ot=new H,Et=new ke,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function _e(){return O===null?xt:1}let X=n;function Fe(D,q){return e.getContext(D,q)}let he,Ae,At,Me,jt,re,z,L,j,Mt,dt,Rt,Dt,at,lt,Pt,V,ht,rt,It,Tt,Ct,Jt;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),X===null){let q="webgl2";if(X=Fe(q,D),X===null)throw Fe(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(D){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),ee("WebGLRenderer: "+D.message),D}function pe(){he=new r2(X),he.init(),Tt=new Gm(X,he),Ae=new Zp(X,he,t,Tt),At=new km(X,he),Ae.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),F=X.createFramebuffer(),A=X.createFramebuffer(),N=X.createFramebuffer(),Me=new l2(X),jt=new wm,re=new zm(X,he,At,jt,Ae,Tt,Me),z=new s2(C),L=new hd(X),Ct=new qp(X,L),j=new o2(X,L,Me,Ct),Mt=new h2(X,j,L,Ct,Me),ht=new c2(X,Ae,re),lt=new Jp(jt),dt=new Tm(C,z,he,Ae,Ct,lt),Rt=new Xm(C,jt),Dt=new Em,at=new Dm(he),V=new Xp(C,z,At,Mt,c,l),Pt=new Bm(C,Mt,Ae),Jt=new qm(X,Me,Ae,At),rt=new Yp(X,he,Me),It=new a2(X,he,Me),Me.programs=dt.programs,C.capabilities=Ae,C.extensions=he,C.properties=jt,C.renderLists=Dt,C.shadowMap=Pt,C.state=At,C.info=Me}_!==vn&&(I=new f2(_,e.width,e.height,a,s,r));let St=new Dc(C,X);this.xr=St,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let D=he.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=he.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(D){D!==void 0&&(xt=D,this.setSize(vt,wt,!1))},this.getSize=function(D){return D.set(vt,wt)},this.setSize=function(D,q,et=!0){if(St.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=D,wt=q,e.width=Math.floor(D*xt),e.height=Math.floor(q*xt),et===!0&&(e.style.width=D+"px",e.style.height=q+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,D,q)},this.getDrawingBufferSize=function(D){return D.set(vt*xt,wt*xt).floor()},this.setDrawingBufferSize=function(D,q,et){vt=D,wt=q,xt=et,e.width=Math.floor(D*et),e.height=Math.floor(q*et),this.setViewport(0,0,D,q)},this.setEffects=function(D){if(_===vn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let q=0;q<D.length;q++)if(D[q].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(G)},this.getViewport=function(D){return D.copy(tt)},this.setViewport=function(D,q,et,$){D.isVector4?tt.set(D.x,D.y,D.z,D.w):tt.set(D,q,et,$),At.viewport(G.copy(tt).multiplyScalar(_e()).round())},this.getScissor=function(D){return D.copy(ct)},this.setScissor=function(D,q,et,$){D.isVector4?ct.set(D.x,D.y,D.z,D.w):ct.set(D,q,et,$),At.scissor(ft.copy(ct).multiplyScalar(_e()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(D){At.setScissorTest(gt=D)},this.setOpaqueSort=function(D){Vt=D},this.setTransparentSort=function(D){le=D},this.getClearColor=function(D){return D.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(D=!0,q=!0,et=!0){let $=0;if(D){let Q=!1;if(O!==null){let Nt=O.texture.format;Q=g.has(Nt)}if(Q){let Nt=O.texture.type,Ht=p.has(Nt),Lt=V.getClearColor(),zt=V.getClearAlpha(),Zt=Lt.r,ce=Lt.g,xe=Lt.b;Ht?(x[0]=Zt,x[1]=ce,x[2]=xe,x[3]=zt,X.clearBufferuiv(X.COLOR,0,x)):(v[0]=Zt,v[1]=ce,v[2]=xe,v[3]=zt,X.clearBufferiv(X.COLOR,0,v))}else $|=X.COLOR_BUFFER_BIT}q&&($|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&($|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&X.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),P=D},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),V.dispose(),Dt.dispose(),at.dispose(),re.dispose(),jt.dispose(),z.dispose(),Mt.dispose(),j.dispose(),Ct.dispose(),Jt.dispose(),dt.dispose(),St.dispose(),St.removeEventListener("sessionstart",jc),St.removeEventListener("sessionend",Qc),zi.stop()};function $t(D){D.preventDefault(),mc("WebGLRenderer: Context Lost."),E=!0}function ue(){mc("WebGLRenderer: Context Restored."),E=!1;let D=Me.autoReset,q=Pt.enabled,et=Pt.autoUpdate,$=Pt.needsUpdate,Q=Pt.type;pe(),Me.autoReset=D,Pt.enabled=q,Pt.autoUpdate=et,Pt.needsUpdate=$,Pt.type=Q}function Bt(D){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ce(D){let q=D.target;q.removeEventListener("dispose",Ce),$e(q)}function $e(D){xi(D),jt.remove(D)}function xi(D){let q=jt.get(D).programs;q!==void 0&&(q.forEach(function(et){dt.releaseProgram(et)}),D.isShaderMaterial&&dt.releaseShaderCache(D))}this.renderBufferDirect=function(D,q,et,$,Q,Nt){q===null&&(q=Wt);let Ht=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Lt=Iu(D,q,et,$,Q);At.setMaterial($,Ht);let zt=et.index,Zt=1;if($.wireframe===!0){if(zt=j.getWireframeAttribute(et),zt===void 0)return;Zt=2}let ce=et.drawRange,xe=et.attributes.position,Xt=ce.start*Zt,ye=(ce.start+ce.count)*Zt;Nt!==null&&(Xt=Math.max(Xt,Nt.start*Zt),ye=Math.min(ye,(Nt.start+Nt.count)*Zt)),zt!==null?(Xt=Math.max(Xt,0),ye=Math.min(ye,zt.count)):xe!=null&&(Xt=Math.max(Xt,0),ye=Math.min(ye,xe.count));let qe=ye-Xt;if(qe<0||qe===1/0)return;Ct.setup(Q,$,Lt,et,zt);let Ue,Le=rt;if(zt!==null&&(Ue=L.get(zt),Le=It,Le.setIndex(Ue)),Q.isMesh)$.wireframe===!0?(At.setLineWidth($.wireframeLinewidth*_e()),Le.setMode(X.LINES)):Le.setMode(X.TRIANGLES);else if(Q.isLine){let an=$.linewidth;an===void 0&&(an=1),At.setLineWidth(an*_e()),Q.isLineSegments?Le.setMode(X.LINES):Q.isLineLoop?Le.setMode(X.LINE_LOOP):Le.setMode(X.LINE_STRIP)}else Q.isPoints?Le.setMode(X.POINTS):Q.isSprite&&Le.setMode(X.TRIANGLES);if(Q.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Le.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let an=Q._multiDrawStarts,qt=Q._multiDrawCounts,gn=Q._multiDrawCount,Te=zt?L.get(zt).bytesPerElement:1,Gi=jt.get($).currentProgram.getUniforms();for(let ln=0;ln<gn;ln++)Gi.setValue(X,"_gl_DrawID",ln),Le.render(an[ln]/Te,qt[ln])}else if(Q.isInstancedMesh)Le.renderInstances(Xt,qe,Q.count);else if(et.isInstancedBufferGeometry){let an=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,qt=Math.min(et.instanceCount,an);Le.renderInstances(Xt,qe,qt)}else Le.render(Xt,qe)};function $c(D,q,et,$){P!==null&&D.isNodeMaterial&&P.setObject($,D),st===!0&&lt.setState(D,et,!1),D.transparent===!0&&D.side===Re&&D.forceSinglePass===!1?(D.side=rn,D.needsUpdate=!0,Xs(D,q,$),D.side=Ui,D.needsUpdate=!0,Xs(D,q,$),D.side=Re):Xs(D,q,$)}this.compile=function(D,q,et=null){et===null&&(et=D),P!==null&&P.renderStart(D,q,et),S=at.get(et),S.init(q),T.push(S),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),D!==et&&D.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),_t=this.localClippingEnabled,st=lt.init(this.clippingPlanes,_t),st===!0&&lt.setGlobalState(this.clippingPlanes,q),P!==null&&Pt.render(S.state.shadowsArray,et,q);let $=new Set;return D.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Nt=Q.material;if(Nt)if(Array.isArray(Nt))for(let Ht=0;Ht<Nt.length;Ht++){let Lt=Nt[Ht];$c(Lt,et,q,Q),$.add(Lt)}else $c(Nt,et,q,Q),$.add(Nt)}),S=T.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(D,q,et=null){let $=this.compile(D,q,et);return new Promise(Q=>{function Nt(){if($.forEach(function(Ht){let zt=jt.get(Ht).currentProgram;(zt===void 0||zt.isReady())&&$.delete(Ht)}),$.size===0){Q(D);return}setTimeout(Nt,10)}he.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let hl=null;function Cu(D){hl&&hl(D)}function jc(){zi.stop()}function Qc(){zi.start()}let zi=new eu;zi.setAnimationLoop(Cu),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(D){hl=D,St.setAnimationLoop(D),D===null?zi.stop():zi.start()},St.addEventListener("sessionstart",jc),St.addEventListener("sessionend",Qc),this.render=function(D,q){if(q!==void 0&&q.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P!==null&&P.renderStart(D,q);let et=St.enabled===!0&&St.isPresenting===!0,$=I!==null&&(O===null||et)&&I.begin(C,O);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(q),q=St.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,q,O),S=at.get(D,T.length),S.init(q),S.state.textureUnits=re.getTextureUnits(),T.push(S),pt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?nt.setFromArrayCamera(q):Z.setFromProjectionMatrix(pt,Ln,q.reversedDepth),_t=this.localClippingEnabled,st=lt.init(this.clippingPlanes,_t),b=Dt.get(D,y.length),b.init(),y.push(b),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Ht=C.xr.getDepthSensingMesh();Ht!==null&&ul(Ht,q,-1/0,C.sortObjects)}ul(D,q,0,C.sortObjects),b.finish(),P!==null&&P.updateLights(S.state.lightsArray),C.sortObjects===!0&&b.sort(Vt,le),se=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,se&&V.addToRenderList(b,D),this.info.autoReset===!0&&this.info.reset(),st===!0&&lt.beginShadows();let Q=S.state.shadowsArray;if(Pt.render(Q,D,q),st===!0&&lt.endShadows(),($&&I.hasRenderPass())===!1){let Ht=b.opaque,Lt=b.transmissive;if(S.setupLights(),q.isArrayCamera){let zt=q.cameras;if(Lt.length>0)for(let Zt=0,ce=zt.length;Zt<ce;Zt++){let xe=zt[Zt];eh(Ht,Lt,D,xe)}se&&V.render(D);for(let Zt=0,ce=zt.length;Zt<ce;Zt++){let xe=zt[Zt];th(b,D,xe,xe.viewport)}}else Lt.length>0&&eh(Ht,Lt,D,q),se&&V.render(D),th(b,D,q)}O!==null&&U===0&&(re.updateMultisampleRenderTarget(O),re.updateRenderTargetMipmap(O)),$&&I.end(C),D.isScene===!0&&D.onAfterRender(C,D,q),Ct.resetDefaultState(),W=-1,k=null,T.pop(),T.length>0?(S=T[T.length-1],re.setTextureUnits(S.state.textureUnits),st===!0&&lt.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,P!==null&&P.renderEnd()};function ul(D,q,et,$){if(D.visible===!1)return;if(D.layers.test(q.layers)){if(D.isGroup)et=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(q);else if(D.isLight)S.pushLight(D),D.castShadow&&S.pushShadow(D);else if(D.isSprite){let Ht=q.isArrayCamera?nt:Z;if(!D.frustumCulled||D.intersectsFrustum(Ht)){$&&Et.setFromMatrixPosition(D.matrixWorld).applyMatrix4(pt);let Lt=Mt.update(D),zt=D.material;zt.visible&&b.push(D,Lt,zt,et,Et.z,null,q)}}else if(D.isMesh||D.isLine||D.isPoints){let Ht=q.isArrayCamera?nt:Z;if(!D.frustumCulled||D.intersectsFrustum(Ht)){let Lt=Mt.update(D),zt=D.material;if($&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Et.copy(D.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Et.copy(Lt.boundingSphere.center)),Et.applyMatrix4(D.matrixWorld).applyMatrix4(pt)),Array.isArray(zt)){let Zt=Lt.groups;for(let ce=0,xe=Zt.length;ce<xe;ce++){let Xt=Zt[ce],ye=zt[Xt.materialIndex];ye&&ye.visible&&b.push(D,Lt,ye,et,Et.z,Xt,q)}}else zt.visible&&b.push(D,Lt,zt,et,Et.z,null,q)}}}let Nt=D.children;for(let Ht=0,Lt=Nt.length;Ht<Lt;Ht++)ul(Nt[Ht],q,et,$)}function th(D,q,et,$){let{opaque:Q,transmissive:Nt,transparent:Ht}=D;S.setupLightsView(et),st===!0&&lt.setGlobalState(C.clippingPlanes,et),$&&At.viewport(G.copy($)),Q.length>0&&Qr(Q,q,et),Nt.length>0&&Qr(Nt,q,et),Ht.length>0&&Qr(Ht,q,et),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function eh(D,q,et,$){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Xt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new En(1,1,{generateMipmaps:!0,type:Xt?Hn:vn,minFilter:di,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Nt=S.state.transmissionRenderTarget[$.id],Ht=$.viewport||G;Nt.setSize(Ht.z*C.transmissionResolutionScale,Ht.w*C.transmissionResolutionScale);let Lt=C.getRenderTarget(),zt=C.getActiveCubeFace(),Zt=C.getActiveMipmapLevel();C.setRenderTarget(Nt),C.getClearColor(J),ot=C.getClearAlpha(),ot<1&&C.setClearColor(16777215,.5),C.clear(),se&&V.render(et);let ce=C.toneMapping;C.toneMapping=$n;let xe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),st===!0&&lt.setGlobalState(C.clippingPlanes,$),Qr(D,et,$),re.updateMultisampleRenderTarget(Nt),re.updateRenderTargetMipmap(Nt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ye=0,qe=q.length;ye<qe;ye++){let Ue=q[ye],{object:Le,geometry:an,material:qt,group:gn}=Ue;if(qt.side===Re&&Le.layers.test($.layers)){let Te=qt.side;qt.side=rn,qt.needsUpdate=!0,nh(Le,et,$,an,qt,gn),qt.side=Te,qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(re.updateMultisampleRenderTarget(Nt),re.updateRenderTargetMipmap(Nt))}C.setRenderTarget(Lt,zt,Zt),C.setClearColor(J,ot),xe!==void 0&&($.viewport=xe),C.toneMapping=ce}function Qr(D,q,et){let $=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Nt=D.length;Q<Nt;Q++){let Ht=D[Q],{object:Lt,geometry:zt,group:Zt}=Ht,ce=Ht.material;ce.allowOverride===!0&&$!==null&&(ce=$),Lt.layers.test(et.layers)&&nh(Lt,q,et,zt,ce,Zt)}}function nh(D,q,et,$,Q,Nt){P!==null&&Q.isNodeMaterial&&P.setObject(D,Q),D.onBeforeRender(C,q,et,$,Q,Nt),D.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Q.onBeforeRender(C,q,et,$,D,Nt),Q.transparent===!0&&Q.side===Re&&Q.forceSinglePass===!1?(Q.side=rn,Q.needsUpdate=!0,C.renderBufferDirect(et,q,$,Q,D,Nt),Q.side=Ui,Q.needsUpdate=!0,C.renderBufferDirect(et,q,$,Q,D,Nt),Q.side=Re):C.renderBufferDirect(et,q,$,Q,D,Nt),D.onAfterRender(C,q,et,$,Q,Nt)}function ih(D){let q=0;for(let et of D)et.texture!==null&&q++;return q}function Xs(D,q,et){q.isScene!==!0&&(q=Wt);let $=jt.get(D),Q=S.state.lights,Nt=S.state.shadowsArray,Ht=Q.state.version,Lt=dt.getParameters(D,Q.state,Nt,q,et,S.state.lightProbeGridArray),zt=dt.getProgramCacheKey(Lt),Zt=$.programs;$.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?q.environment:null,$.fog=q.fog;let ce=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;$.envMap=z.get(D.envMap||$.environment,ce),$.envMapRotation=$.environment!==null&&D.envMap===null?q.environmentRotation:D.envMapRotation,Zt===void 0&&(D.addEventListener("dispose",Ce),Zt=new Map,$.programs=Zt,$.programVariants=new Map);let xe=Zt.get(zt);if(xe!==void 0){if($.currentProgram===xe&&$.lightsStateVersion===Ht)return rh(D,Lt),xe}else Lt.uniforms=dt.getUniforms(D),P!==null&&D.isNodeMaterial&&P.build(D,et,Lt),D.onBeforeCompile(Lt,C),xe=dt.acquireProgram(Lt,zt),Zt.set(zt,xe),$.uniforms=Lt.uniforms;let Xt=$.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xt.clippingPlanes=lt.uniform),rh(D,Lt),$.needsLights=Du(D),$.lightsStateVersion=Ht,$.needsLights&&(Xt.ambientLightColor.value=Q.state.ambient,Xt.lightProbe.value=Q.state.probe,Xt.sunLights.value=Q.state.sun,Xt.sunLightShadows.value=Q.state.sunShadow,Xt.directionalLights.value=Q.state.directional,Xt.directionalLightShadows.value=Q.state.directionalShadow,Xt.spotLights.value=Q.state.spot,Xt.spotLightShadows.value=Q.state.spotShadow,Xt.rectAreaLights.value=Q.state.rectArea,Xt.ltc_1.value=Q.state.rectAreaLTC1,Xt.ltc_2.value=Q.state.rectAreaLTC2,Xt.pointLights.value=Q.state.point,Xt.pointLightShadows.value=Q.state.pointShadow,Xt.hemisphereLights.value=Q.state.hemi,Xt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Xt.sunShadowCascade.value=Q.state.sunShadowCascade,Xt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Xt.spotLightMatrix.value=Q.state.spotLightMatrix,Xt.spotLightMap.value=Q.state.spotLightMap,Xt.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=ih(S.state.lightProbeGridArray),$.currentProgram=xe,$.uniformsList=null,xe}function Pu(D,q,et,$,Q){let Nt=jt.get(D),Ht=Nt.currentProgram.id+","+$+","+Q,Lt=Nt.programVariants.get(Ht);return Lt===void 0?(Lt=Xs(D,q,et),Nt.programVariants.set(Ht,Lt)):(Nt.currentProgram=Lt,Nt.uniformsList=null,Nt.outputColorSpace=$,Nt.toneMapping=Q),Lt}function sh(D){if(D.uniformsList===null){let q=D.currentProgram.getUniforms();D.uniformsList=zs.seqWithValue(q.seq,D.uniforms)}return D.uniformsList}function rh(D,q){let et=jt.get(D);et.outputColorSpace=q.outputColorSpace,et.batching=q.batching,et.batchingColor=q.batchingColor,et.instancing=q.instancing,et.instancingColor=q.instancingColor,et.instancingMorph=q.instancingMorph,et.skinning=q.skinning,et.morphTargets=q.morphTargets,et.morphNormals=q.morphNormals,et.morphColors=q.morphColors,et.morphTargetsCount=q.morphTargetsCount,et.numClippingPlanes=q.numClippingPlanes,et.numIntersection=q.numClipIntersection,et.vertexAlphas=q.vertexAlphas,et.vertexTangents=q.vertexTangents,et.toneMapping=q.toneMapping}function Iu(D,q,et,$,Q){q.isScene!==!0&&(q=Wt),re.resetTextureUnits();let Nt=q.fog,Ht=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?q.environment:null,Lt=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ve.workingColorSpace,zt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Zt=z.get($.envMap||Ht,zt),ce=$.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,xe=!!et.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!et.morphAttributes.position,ye=!!et.morphAttributes.normal,qe=!!et.morphAttributes.color,Ue=$n;$.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ue=C.toneMapping);let Le=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,an=Le!==void 0?Le.length:0,qt=jt.get($),gn=S.state.lights;if(st===!0&&(_t===!0||D!==k)){let Ge=D===k&&$.id===W;lt.setState($,D,Ge)}let Te=!1,Gi=!1;$.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==gn.state.version||Q.isBatchedMesh&&qt.batching===!1||!Q.isBatchedMesh&&qt.batching===!0||Q.isBatchedMesh&&qt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&qt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&qt.instancing===!1||!Q.isInstancedMesh&&qt.instancing===!0||Q.isSkinnedMesh&&qt.skinning===!1||!Q.isSkinnedMesh&&qt.skinning===!0||Q.isInstancedMesh&&qt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&qt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&qt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&qt.instancingMorph===!1&&Q.morphTexture!==null||qt.envMap!==Zt||$.fog===!0&&qt.fog!==Nt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==lt.numPlanes||qt.numIntersection!==lt.numIntersection)||qt.vertexAlphas!==ce||qt.vertexTangents!==xe||qt.morphTargets!==Xt||qt.morphNormals!==ye||qt.morphColors!==qe||qt.morphTargetsCount!==an||qt.numLightProbeGrids!==ih(S.state.lightProbeGridArray)?Te=!0:(qt.outputColorSpace!==Lt||qt.toneMapping!==Ue)&&(Gi=!0):(Te=!0,qt.__version=$.version);let ln=qt.currentProgram;(Te===!0||Gi===!0)&&(ln=Gi===!0?Pu($,q,Q,Lt,Ue):Xs($,q,Q),P&&$.isNodeMaterial&&P.onUpdateProgram($,ln,qt));let to=!1,yi=!1,Vi=!1,Se=ln.getUniforms(),nn=qt.uniforms;if(At.useProgram(ln.program)&&(to=!0,yi=!0,Vi=!0),$.id!==W&&(W=$.id,yi=!0),to||k!==D){At.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Se.setValue(X,"projectionMatrix",D.projectionMatrix),Se.setValue(X,"viewMatrix",D.matrixWorldInverse);let je=Se.map.cameraPosition;je!==void 0&&je.setValue(X,Ot.setFromMatrixPosition(D.matrixWorld)),Ae.logarithmicDepthBuffer&&Se.setValue(X,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Se.setValue(X,"isOrthographic",D.isOrthographicCamera===!0),k!==D&&(k=D,yi=!0,Vi=!0)}if(qt.needsLights&&(gn.state.sunShadowMap.length>0&&Se.setValue(X,"sunShadowMap",gn.state.sunShadowMap,re),gn.state.directionalShadowMap.length>0&&Se.setValue(X,"directionalShadowMap",gn.state.directionalShadowMap,re),gn.state.spotShadowMap.length>0&&Se.setValue(X,"spotShadowMap",gn.state.spotShadowMap,re),gn.state.pointShadowMap.length>0&&Se.setValue(X,"pointShadowMap",gn.state.pointShadowMap,re)),Q.isSkinnedMesh){Se.setOptional(X,Q,"bindMatrix"),Se.setOptional(X,Q,"bindMatrixInverse");let Ge=Q.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Se.setValue(X,"boneTexture",Ge.boneTexture,re))}Q.isBatchedMesh&&(Se.setOptional(X,Q,"batchingTexture"),Se.setValue(X,"batchingTexture",Q._matricesTexture,re),Se.setOptional(X,Q,"batchingIdTexture"),Se.setValue(X,"batchingIdTexture",Q._indirectTexture,re),Se.setOptional(X,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Se.setValue(X,"batchingColorTexture",Q._colorsTexture,re));let On=et.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ht.update(Q,et,ln),(yi||qt.receiveShadow!==Q.receiveShadow)&&(qt.receiveShadow=Q.receiveShadow,Se.setValue(X,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&q.environment!==null&&(nn.envMapIntensity.value=q.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Zm()),yi){if(Se.setValue(X,"toneMappingExposure",C.toneMappingExposure),qt.needsLights&&Lu(nn,Vi),Nt&&$.fog===!0&&Rt.refreshFogUniforms(nn,Nt),Rt.refreshMaterialUniforms(nn,$,xt,wt,S.state.transmissionRenderTarget[D.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Ge=M,je=0;for(let ei of S.state.lightProbeGridArray)ei.texture!==null&&(Ge.textures[je]=ei.texture,Ge.min[je]=ei.boundingBox.min,Ge.max[je]=ei.boundingBox.max,Ge.resolution[je]=ei.resolution,je++);for(let ei in Ge)Ge[ei].length=je;nn.probesSH.value=Ge.textures,nn.probesMin.value=Ge.min,nn.probesMax.value=Ge.max,nn.probesResolution.value=Ge.resolution}zs.upload(X,sh(qt),nn,re)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(zs.upload(X,sh(qt),nn,re),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Se.setValue(X,"center",Q.center),Se.setValue(X,"modelViewMatrix",Q.modelViewMatrix),Se.setValue(X,"normalMatrix",Q.normalMatrix),Se.setValue(X,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Ge=$.uniformsGroups;for(let je=0,ei=Ge.length;je<ei;je++){let ah=Ge[je];Jt.update(ah,ln),Jt.bind(ah,ln)}}return ln}function Lu(D,q){D.ambientLightColor.needsUpdate=q,D.lightProbe.needsUpdate=q,D.sunLights.needsUpdate=q,D.sunLightShadows.needsUpdate=q,D.directionalLights.needsUpdate=q,D.directionalLightShadows.needsUpdate=q,D.pointLights.needsUpdate=q,D.pointLightShadows.needsUpdate=q,D.spotLights.needsUpdate=q,D.spotLightShadows.needsUpdate=q,D.rectAreaLights.needsUpdate=q,D.hemisphereLights.needsUpdate=q}function Du(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(D,q,et){let $=jt.get(D);$.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),jt.get(D.texture).__webglTexture=q,jt.get(D.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:et,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,q){let et=jt.get(D);et.__webglFramebuffer=q,et.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(D,q=0,et=0){O=D,B=q,U=et;let $=null,Q=!1,Nt=!1;if(D){let Lt=jt.get(D);if(Lt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(X.FRAMEBUFFER,Lt.__webglFramebuffer),G.copy(D.viewport),ft.copy(D.scissor),yt=D.scissorTest,At.viewport(G),At.scissor(ft),At.setScissorTest(yt),W=-1;return}else if(Lt.__webglFramebuffer===void 0)re.setupRenderTarget(D);else if(Lt.__hasExternalTextures)re.rebindTextures(D,jt.get(D.texture).__webglTexture,jt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ce=D.depthTexture;if(Lt.__boundDepthTexture!==ce){if(ce!==null&&jt.has(ce)&&(D.width!==ce.image.width||D.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(D)}}let zt=D.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Nt=!0);let Zt=jt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Zt[q])?$=Zt[q][et]:$=Zt[q],Q=!0):D.samples>0&&re.useMultisampledRTT(D)===!1?$=jt.get(D).__webglMultisampledFramebuffer:Array.isArray(Zt)?$=Zt[et]:$=Zt,G.copy(D.viewport),ft.copy(D.scissor),yt=D.scissorTest}else G.copy(tt).multiplyScalar(xt).floor(),ft.copy(ct).multiplyScalar(xt).floor(),yt=gt;if(et!==0&&($=F),At.bindFramebuffer(X.FRAMEBUFFER,$)&&At.drawBuffers(D,$),At.viewport(G),At.scissor(ft),At.setScissorTest(yt),Q){let Lt=jt.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Lt.__webglTexture,et)}else if(Nt){let Lt=q;for(let zt=0;zt<D.textures.length;zt++){let Zt=jt.get(D.textures[zt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+zt,Zt.__webglTexture,et,Lt)}}else if(D!==null&&et!==0){let Lt=jt.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Lt.__webglTexture,et)}W=-1};function oh(D){let q=jt.get(D);return(q.__readFormat!==D.format||q.__readType!==D.type)&&(q.__readFormat=D.format,q.__readType=D.type,q.__formatReadable=Ae.textureFormatReadable(D.format),q.__typeReadable=Ae.textureTypeReadable(D.type)),q}this.readRenderTargetPixels=function(D,q,et,$,Q,Nt,Ht,Lt=0){if(!(D&&D.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=jt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht],Array.isArray(zt)&&(zt=zt[0])),zt){At.bindFramebuffer(X.FRAMEBUFFER,zt);try{let Zt=D.textures[Lt],ce=Zt.format,xe=Zt.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Lt);let Xt=oh(Zt);if(Xt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=D.width-$&&et>=0&&et<=D.height-Q&&X.readPixels(q,et,$,Q,Tt.convert(ce),Tt.convert(xe),Nt)}finally{let Zt=O!==null?jt.get(O).__webglFramebuffer:null;At.bindFramebuffer(X.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(D,q,et,$,Q,Nt,Ht,Lt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=jt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht],Array.isArray(zt)&&(zt=zt[0])),zt)if(q>=0&&q<=D.width-$&&et>=0&&et<=D.height-Q){At.bindFramebuffer(X.FRAMEBUFFER,zt);let Zt=D.textures[Lt],ce=Zt.format,xe=Zt.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Lt);let Xt=oh(Zt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ye),X.bufferData(X.PIXEL_PACK_BUFFER,Nt.byteLength,X.STREAM_READ),X.readPixels(q,et,$,Q,Tt.convert(ce),Tt.convert(xe),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let qe=O!==null?jt.get(O).__webglFramebuffer:null;At.bindFramebuffer(X.FRAMEBUFFER,qe);let Ue=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await S0(X,Ue,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ye),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Nt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ye),X.deleteSync(Ue),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,q=null,et=0){let $=Math.pow(2,-et),Q=Math.floor(D.image.width*$),Nt=Math.floor(D.image.height*$),Ht=q!==null?q.x:0,Lt=q!==null?q.y:0;re.setTexture2D(D,0),X.copyTexSubImage2D(X.TEXTURE_2D,et,0,0,Ht,Lt,Q,Nt),At.unbindTexture()},this.copyTextureToTexture=function(D,q,et=null,$=null,Q=0,Nt=0){let Ht,Lt,zt,Zt,ce,xe,Xt,ye,qe,Ue=D.isCompressedTexture?D.mipmaps[Nt]:D.image;if(et!==null)Ht=et.max.x-et.min.x,Lt=et.max.y-et.min.y,zt=et.isBox3?et.max.z-et.min.z:1,Zt=et.min.x,ce=et.min.y,xe=et.isBox3?et.min.z:0;else{let Se=Math.pow(2,-Q);Ht=Math.floor(Ue.width*Se),Lt=Math.floor(Ue.height*Se),D.isDataArrayTexture?zt=Ue.depth:D.isData3DTexture?zt=Math.floor(Ue.depth*Se):zt=1,Zt=0,ce=0,xe=0}$!==null?(Xt=$.x,ye=$.y,qe=$.z):(Xt=0,ye=0,qe=0);let Le=Tt.convert(q.format),an=Tt.convert(q.type),qt;q.isData3DTexture?(re.setTexture3D(q,0),qt=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(re.setTexture2DArray(q,0),qt=X.TEXTURE_2D_ARRAY):(re.setTexture2D(q,0),qt=X.TEXTURE_2D),At.activeTexture(X.TEXTURE0),At.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),At.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),At.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let gn=At.getParameter(X.UNPACK_ROW_LENGTH),Te=At.getParameter(X.UNPACK_IMAGE_HEIGHT),Gi=At.getParameter(X.UNPACK_SKIP_PIXELS),ln=At.getParameter(X.UNPACK_SKIP_ROWS),to=At.getParameter(X.UNPACK_SKIP_IMAGES);At.pixelStorei(X.UNPACK_ROW_LENGTH,Ue.width),At.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ue.height),At.pixelStorei(X.UNPACK_SKIP_PIXELS,Zt),At.pixelStorei(X.UNPACK_SKIP_ROWS,ce),At.pixelStorei(X.UNPACK_SKIP_IMAGES,xe);let yi=D.isDataArrayTexture||D.isData3DTexture,Vi=q.isDataArrayTexture||q.isData3DTexture;if(D.isDepthTexture){let Se=jt.get(D),nn=jt.get(q),On=jt.get(Se.__renderTarget),Ge=jt.get(nn.__renderTarget);At.bindFramebuffer(X.READ_FRAMEBUFFER,On.__webglFramebuffer),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let je=0;je<zt;je++)yi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,jt.get(D).__webglTexture,Q,xe+je),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,jt.get(q).__webglTexture,Nt,qe+je)),X.blitFramebuffer(Zt,ce,Zt+Ht,ce+Lt,Xt,ye,Xt+Ht,ye+Lt,X.DEPTH_BUFFER_BIT,X.NEAREST);At.bindFramebuffer(X.READ_FRAMEBUFFER,null),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Q!==0||D.isRenderTargetTexture||jt.has(D)){let Se=jt.get(D),nn=jt.get(q);At.bindFramebuffer(X.READ_FRAMEBUFFER,A),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,N);for(let On=0;On<zt;On++)yi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.__webglTexture,Q,xe+On):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Se.__webglTexture,Q),Vi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,nn.__webglTexture,Nt,qe+On):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,nn.__webglTexture,Nt),Q!==0?X.blitFramebuffer(Zt,ce,Zt+Ht,ce+Lt,Xt,ye,Xt+Ht,ye+Lt,X.COLOR_BUFFER_BIT,X.NEAREST):Vi?X.copyTexSubImage3D(qt,Nt,Xt,ye,qe+On,Zt,ce,Ht,Lt):X.copyTexSubImage2D(qt,Nt,Xt,ye,Zt,ce,Ht,Lt);At.bindFramebuffer(X.READ_FRAMEBUFFER,null),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Vi?D.isDataTexture||D.isData3DTexture?X.texSubImage3D(qt,Nt,Xt,ye,qe,Ht,Lt,zt,Le,an,Ue.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(qt,Nt,Xt,ye,qe,Ht,Lt,zt,Le,Ue.data):X.texSubImage3D(qt,Nt,Xt,ye,qe,Ht,Lt,zt,Le,an,Ue):D.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Nt,Xt,ye,Ht,Lt,Le,an,Ue.data):D.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Nt,Xt,ye,Ue.width,Ue.height,Le,Ue.data):X.texSubImage2D(X.TEXTURE_2D,Nt,Xt,ye,Ht,Lt,Le,an,Ue);At.pixelStorei(X.UNPACK_ROW_LENGTH,gn),At.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Te),At.pixelStorei(X.UNPACK_SKIP_PIXELS,Gi),At.pixelStorei(X.UNPACK_SKIP_ROWS,ln),At.pixelStorei(X.UNPACK_SKIP_IMAGES,to),Nt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(qt),At.unbindTexture()},this.initRenderTarget=function(D){jt.get(D).__webglFramebuffer===void 0&&re.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?re.setTextureCube(D,0):D.isData3DTexture?re.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?re.setTexture2DArray(D,0):re.setTexture2D(D,0),At.unbindTexture()},this.resetState=function(){B=0,U=0,O=null,At.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var Qa=["#784a39","#d8c9b3","#a38f7c","#e6dac5","#9c6d53","#86503c","#fffffa","#6d3a2a","#939cbe","#8f8b85","#895b46","#824634","#b6a38c","#f6ebd6","#78655a","#8d7d70","#e79078","#764130","#c1b4a2","#a19a93"],Nc=[-1283,434,337,188,107,15,592,2277,399,138,86,5,2305,-635,182,175,81,7,2911,244,251,109,61,3,-2161,-576,204,193,78,17,3025,307,247,100,62,3,1488,-3088,220,161,8,17,-1495,3544,239,138,74,11,1454,1781,184,155,144,0,1945,-374,208,139,73,13,3081,-37,183,141,65,5,-1093,-2247,265,87,82,19,3138,365,242,97,62,3,367,3208,338,70,77,17,-160,-2496,192,139,90,7,1655,1884,209,94,144,1,3200,-1241,165,136,74,17,-269,-2319,168,115,90,7,-337,3399,143,134,80,11,1870,-3138,195,94,0,7,3298,-802,174,118,0,17,1101,3141,146,121,71,17,3572,-838,142,136,85,1,3307,-1150,151,125,5,17,3304,1303,166,128,164,17,-2281,-3123,162,99,72,11,-1100,3415,164,129,63,17,-2147,-2662,140,137,169,18,3903,-207,139,133,0,7,2782,-905,129,126,82,17,-1955,2011,142,138,140,7,167,-1738,115,114,168,16,2854,-1873,158,104,165,9,2809,197,211,74,60,3,3092,-1263,146,95,73,12,-707,2141,142,86,0,13,240,1602,193,73,51,13,-2649,2474,123,111,49,6,-2671,901,132,128,54,11,-1367,-2720,126,120,162,11,2851,-1733,155,95,82,0,2196,-1540,140,103,69,3,879,-2798,150,99,53,16,-929,3136,180,47,90,13,916,2477,144,91,153,1,1852,462,161,76,157,2,3069,126,222,43,152,1,-402,-3146,180,83,163,17,551,-2966,165,88,54,11,-697,1517,148,91,6,0,3390,637,172,78,158,1,929,-664,126,72,167,3,-318,-2620,115,94,90,7,2677,2796,111,104,56,11,961,3071,144,81,161,13,976,-2688,178,70,55,16,-2521,-884,116,100,84,11,2528,-1424,111,78,8,11,-957,-2195,150,75,67,9,644,3798,139,76,4,7,1751,365,111,106,76,2,-169,1840,106,93,94,17,-1821,-1053,136,77,90,0,794,1593,136,50,90,9,170,2496,107,104,103,17,2546,-3005,141,60,77,13,-2323,2506,105,74,48,6,-935,-1978,150,57,75,3,951,-2578,101,84,177,16,3041,-1701,89,81,178,17,-2709,2567,112,87,143,17,-1829,1224,165,59,146,0,-2173,1425,98,96,177,3,-1917,1861,101,82,146,7,3115,2129,80,76,157,1,209,-1481,97,71,0,18,826,2025,117,72,173,19,39,-879,112,79,175,3,3570,-88,107,78,87,9,865,332,86,83,0,9,-53,-2146,138,63,79,18,3459,501,101,84,164,16,-1007,-2044,92,72,162,3,1911,3410,90,84,45,2,1915,-215,109,74,176,0,2362,-2013,83,68,84,18,-760,-3036,114,64,73,12,-1374,2946,164,49,82,7,2561,-2677,77,53,90,13,-2706,60,86,85,73,7,1644,2233,130,54,137,7,-1756,-1260,118,53,0,19,-12,-2410,78,60,86,1,52,-2412,90,74,76,17,1020,-658,122,53,72,3,1124,-552,93,76,66,3,962,1508,85,77,161,19,-2769,-644,133,41,90,2,-1505,-274,118,59,90,7,2119,-568,82,82,166,2,1407,-1722,84,69,160,3,2147,-1169,92,60,162,1,-1418,-2501,127,52,86,9,-1777,-2758,116,54,158,19,3244,1826,100,44,145,18,-89,-3168,115,35,0,5,-706,2750,92,53,0,1,1784,-2686,75,65,18,18,3100,-1812,79,61,171,18,-935,2992,77,41,90,3,-2614,-867,84,66,8,9,-953,2862,81,67,84,3,-929,1681,65,59,0,6,339,1993,71,64,13,19,2688,-2818,74,53,90,9,-2204,-156,103,49,81,7,-1214,3337,74,60,67,12,-1700,-1068,59,53,90,19,2126,-1120,93,48,159,15,-1704,101,88,57,121,1,-595,-3144,84,57,79,2,-1911,-1248,77,44,90,19,-2691,1697,74,53,151,18,1544,-2943,89,44,90,19,1774,-2270,77,62,90,11,-410,3870,76,57,114,2,-374,-1359,69,66,86,9,2288,-1791,68,65,174,3,-1744,-1781,77,55,146,2,75,3189,68,65,90,12,344,-2953,73,56,135,11,-1888,-2756,76,52,167,18,-937,1458,68,50,90,6,698,3552,71,56,0,19,3184,-2138,65,56,0,17,1229,-1005,68,51,147,10,486,-834,62,55,69,6,-724,3521,69,51,104,10,2171,-1271,59,57,63,13,1135,3446,72,48,58,2,2930,2257,100,35,0,12,335,2381,71,47,0,14,-2769,-1856,83,41,90,7,3937,22,151,109,93,5,3819,-333,151,109,0,5,3630,-1396,151,109,87,17,3548,-1537,151,109,87,17,3489,-1006,151,109,12,5,3477,-1230,151,109,90,11,3453,-486,151,109,174,0,3359,-947,151,109,99,5,3335,-1656,151,109,177,17,3323,93,151,109,159,5,3311,1605,151,109,66,17,3205,-1974,151,109,177,17,3134,1534,151,109,165,5,3122,-722,151,109,177,4,3111,1664,151,109,159,11,3063,1983,151,109,63,0,3051,-841,151,109,171,11,3016,-994,151,109,168,5,3004,-604,151,109,0,17,2922,2349,151,109,165,17,2827,-380,151,109,165,17,2792,-2577,151,109,3,17,2768,-652,151,109,168,17,2744,1203,151,109,165,0,2744,-1431,151,109,6,15,2638,2408,151,109,159,5,2603,-474,151,109,78,17,2591,152,151,109,159,18,2520,-2423,151,109,90,5,2496,-1927,151,109,87,17,2461,-1171,151,109,84,0,2402,-155,151,109,162,0,2355,-805,151,109,87,11,2284,-451,151,109,168,11,2154,2845,151,109,66,19,2095,-73,151,109,162,18,2083,518,151,109,66,9,2083,-2849,151,109,153,0,2012,3246,151,109,150,0,2e3,-687,151,109,159,0,1941,2620,151,109,153,11,1941,-2317,151,109,99,11,1894,-2919,151,109,66,17,1847,2219,151,109,54,5,1847,-1880,151,109,66,17,1799,-3002,151,109,72,17,1706,-580,151,109,69,1,1669,-1384,151,109,75,0,1587,2349,151,109,144,10,1540,-2636,151,109,6,17,1528,3435,151,109,162,11,1528,2821,151,109,156,0,1492,2254,151,109,54,0,1457,2065,151,109,147,17,1421,81,151,109,69,9,1351,3294,151,109,153,17,1339,778,151,109,84,0,1327,2420,151,109,153,0,1292,2266,151,109,150,11,1209,1947,151,109,141,17,1197,2384,151,109,60,17,1185,3305,151,109,75,17,1185,-2837,151,109,138,0,1150,45,151,109,66,10,1138,-2329,151,109,168,7,1079,2585,151,109,159,0,1079,2361,151,109,63,5,1079,199,151,109,153,9,984,2254,151,109,147,17,949,163,151,109,66,9,949,-2258,151,109,81,9,925,3459,151,109,63,11,902,2715,151,109,66,17,878,-1974,151,109,84,9,854,3636,151,109,174,17,854,1841,151,109,168,5,843,2325,151,109,63,0,736,3093,151,109,165,17,665,-770,151,109,75,17,465,-1573,151,109,78,17,370,-1963,151,109,78,17,299,-3073,151,109,144,11,264,-2069,151,109,165,17,240,2242,151,109,96,17,228,1853,151,109,27,12,217,2065,151,109,90,17,87,1983,151,109,90,0,51,2597,151,109,102,10,-43,1616,151,109,63,10,-55,3069,151,109,93,17,-55,2880,151,109,9,17,-91,2195,151,109,84,11,-102,2691,151,109,3,17,-173,-994,151,109,174,5,-315,1817,151,109,177,17,-386,-2270,151,109,84,17,-398,3695,151,109,15,17,-398,2845,151,109,177,17,-409,1534,151,109,84,17,-445,1923,151,109,177,17,-457,-2624,151,109,87,11,-657,2550,151,109,171,11,-717,-1904,151,109,81,7,-739,-1466,151,109,84,1,-881,-1419,151,109,168,1,-917,-2943,151,109,168,5,-929,3483,151,109,78,17,-976,1581,151,109,0,17,-1035,-3073,151,109,78,11,-1059,-1526,151,109,78,0,-1106,1805,151,109,174,7,-1118,2242,151,109,168,5,-1154,-2955,151,109,171,5,-1154,-3097,151,109,81,11,-1201,-2754,151,109,75,9,-1248,-734,151,109,96,11,-1260,-876,151,109,177,11,-1295,-994,151,109,9,11,-1390,-262,151,109,81,9,-1390,-2317,151,109,78,17,-1413,-1939,151,109,84,17,-1437,2372,151,109,168,11,-1449,-1112,151,109,3,0,-1590,-143,151,109,84,18,-1626,-2223,151,109,87,7,-1638,1687,151,109,72,17,-1650,3435,151,109,168,11,-1650,-2884,151,109,87,18,-1697,1817,151,109,162,7,-1709,2679,151,109,174,0,-1768,-2081,151,109,78,5,-1814,3117,151,109,81,3,-1815,-734,151,109,168,0,-1862,-3061,151,109,78,17,-1885,778,151,109,108,1,-1898,3258,151,109,171,19,-1921,-2258,151,109,168,17,-1992,1227,151,109,153,17,-2004,3093,151,109,78,17,-2027,2432,151,109,66,6,-2110,-2412,151,109,72,11,-2145,2397,151,109,66,6,-2239,2290,151,109,153,6,-2264,-344,151,109,165,11,-2264,-1077,151,109,177,17,-2276,-1219,151,109,90,0,-2288,-1384,151,109,87,19,-2358,-2352,151,109,159,5,-2370,-203,151,109,174,7,-2405,2385,151,109,54,6,-2406,-510,151,109,78,7,-2417,-699,151,109,75,7,-2429,2750,151,109,150,17,-2477,-37,151,109,81,7,-2524,2987,151,109,69,11,-2524,-1620,151,109,87,5,-2559,801,151,109,156,19,-2559,152,151,109,168,17,-2559,-663,151,109,81,7,-2583,-2813,151,109,171,7,-2618,-1053,151,109,81,17,-2630,-415,151,109,171,11,-1661,849,151,109,132,12,-2381,2231,151,109,153,6,-2618,577,151,109,153,0,193,-2234,151,109,75,17,-31,3825,151,109,102,17,3312,318,151,109,66,3,1292,-2553,151,109,81,17,819,3754,151,109,168,17,725,3400,151,109,168,0,264,3424,151,109,177,11,-1095,2880,151,109,78,17,1516,270,151,109,156,5,1020,-2943,151,109,54,17,-1921,-2447,151,109,168,11,-279,2089,151,109,162,11,-409,-2045,151,109,78,11,-1532,2738,151,109,78,11,1457,2927,151,109,159,0,1103,-1679,151,109,78,17,512,-2471,151,109,0,17,311,3010,151,109,84,17,-2524,1534,151,109,60,11,1055,-1892,151,109,75,17,760,-2553,151,109,93,17,-1047,-2766,151,109,75,17,3666,837,151,109,66,5,1587,1983,151,109,144,9,1055,1593,151,109,63,0,2425,69,151,109,69,5,1528,2656,151,109,63,4,1907,-911,151,109,60,3,-2523,2314,151,109,57,6,-504,2042,151,109,177,17,2402,2833,151,109,57,17,-2075,-155,151,109,171,7,1658,1061,151,109,78,0,1528,-1065,151,109,69,10,394,-2577,151,109,78,11,-126,3577,151,109,12,17,-539,-2246,151,109,81,0,2933,-2293,151,109,87,0,2969,-1301,151,109,165,5,996,-970,151,109,75,0,3784,-923,151,109,78,0,1504,-2116,151,109,87,17,3193,2278,151,109,168,10,1941,2361,151,109,54,5,1292,2892,151,109,159,14,-2110,1853,151,109,165,17,-2441,-2565,151,109,159,17,-952,-639,151,109,39,1,1929,3069,151,109,54,10,-1118,2396,151,109,75,0,902,1227,151,109,135,15,1032,-1289,151,109,165,0,-1957,-545,151,109,165,17,-609,1688,151,109,90,13,2650,1463,151,109,162,0,63,-1915,151,109,159,5,1729,3176,151,109,51,19,2177,-864,151,109,81,17,3642,364,151,109,159,17,3819,364,127,92,171,17,3701,-510,127,92,171,11,3642,-262,127,92,90,17,3453,1380,127,92,63,17,3406,1888,127,92,66,17,3276,-640,127,92,177,5,3230,483,127,92,66,3,3217,1404,127,92,171,2,3205,-2305,127,92,0,7,3181,1227,127,92,75,9,3158,-1679,127,92,90,11,3122,-1089,127,92,171,5,3028,1817,127,92,156,19,3028,1156,127,92,75,17,3016,-1514,127,92,84,17,2969,-333,127,92,159,11,2768,2538,127,92,162,11,2626,2656,127,92,60,0,2567,884,127,92,75,5,2556,-1714,127,92,90,6,2508,-2565,127,92,87,5,2461,-321,127,92,168,17,2449,518,127,92,72,17,2449,-1597,127,92,93,17,2449,-2116,127,92,168,17,2414,2479,127,92,57,5,2343,-37,127,92,72,11,2284,-1348,127,92,171,8,2036,-1006,127,92,159,11,1811,2868,127,92,51,5,1811,-2364,127,92,9,11,1681,-2730,127,92,105,5,1622,-2837,127,92,12,5,1599,-1560,127,92,75,3,1516,-1774,127,92,168,17,1457,-2341,127,92,87,7,1410,1002,127,92,165,0,1410,-2471,127,92,87,17,1398,1923,127,92,54,11,1363,-1549,127,92,177,3,1339,-2860,127,92,54,17,1327,2136,127,92,54,11,1292,2679,127,92,153,5,1292,1841,127,92,144,0,1292,624,127,92,171,15,1197,1687,127,92,147,17,1162,2798,127,92,159,11,1126,-1514,127,92,0,11,925,2112,127,92,57,11,819,-1774,127,92,171,11,795,2183,127,92,159,5,784,-1443,127,92,174,11,748,2939,127,92,66,4,748,-2801,127,92,57,16,606,-1431,127,92,174,7,512,2738,127,92,78,11,453,2868,127,92,75,11,441,2183,127,92,0,11,347,-911,127,92,78,19,287,3624,127,92,9,5,217,-1608,127,92,87,11,205,-1845,127,92,165,16,169,-2530,127,92,75,11,51,2219,127,92,90,17,-102,-2293,127,92,90,7,-161,3128,127,92,87,17,-161,-1868,127,92,168,7,-244,2727,127,92,90,17,-256,3672,127,92,12,17,-256,2490,127,92,90,11,-303,-1006,127,92,84,15,-327,3140,127,92,87,0,-433,1675,127,92,90,17,-457,-1703,127,92,171,17,-492,2172,127,92,3,17,-504,3140,127,92,87,0,-516,-2778,127,92,87,17,-575,-1537,127,92,81,17,-752,-2116,127,92,84,11,-929,3294,127,92,87,11,-953,-1726,127,92,174,17,-976,2338,127,92,81,3,-1189,-2282,127,92,81,5,-1224,3128,127,92,84,11,-1354,-1655,127,92,60,1,-1390,1758,127,92,162,17,-1413,2231,127,92,78,7,-1425,3235,127,92,69,17,-1543,-1998,127,92,84,5,-1579,-1100,127,92,90,5,-1721,-1183,127,92,0,9,-1780,-581,127,92,81,10,-1780,-2364,127,92,90,17,-1803,-888,127,92,162,0,-1874,175,127,92,6,17,-1874,-1372,127,92,141,11,-1910,-1053,127,92,81,17,-1945,-2140,127,92,159,5,-1957,1628,127,92,165,11,-2099,2786,127,92,72,17,-2264,1652,127,92,165,17,-2288,2703,127,92,150,7,-2323,3022,127,92,69,7,-2394,-864,127,92,81,17,-2417,-2022,127,92,156,7,-2417,-2742,127,92,171,7,-2429,1723,127,92,174,17,-2441,-2990,127,92,162,7,-2465,-1242,127,92,87,11,-2477,-1396,127,92,87,17,-2559,-2093,127,92,153,7,-2666,-746,127,92,84,7,-2689,-2518,127,92,72,17,-2701,754,127,92,153,7,2803,2219,127,92,72,0,-657,3152,127,92,99,10,-1473,2987,127,92,81,11,2060,-1230,127,92,69,3,1421,-1915,127,92,81,7,1221,-923,127,92,63,1,1173,2207,127,92,54,17,1941,-120,127,92,162,11,-2713,-1443,127,92,177,17,2992,-2506,127,92,87,2,2862,-215,127,92,63,11,2047,2550,127,92,150,0,1091,1758,127,92,147,7,984,3802,127,92,171,7,902,-2400,127,92,168,11,3513,1747,127,92,69,3,3230,188,127,92,156,1,866,3317,127,92,159,17,429,1699,127,92,153,7,2898,1475,127,92,63,0,1847,2514,127,92,60,11,606,3707,127,92,0,11,-1650,-2577,127,92,72,17,-1886,-2648,127,92,78,0,-2158,-37,127,92,171,7,1587,-1927,127,92,69,5,-2713,-203,127,92,168,7,-468,-1915,127,92,168,14,-1236,2987,127,92,87,11,-2205,1545,127,92,75,17,3807,22,127,92,3,11,2874,-498,127,92,171,17,1610,778,127,92,81,0,-976,2526,127,92,78,10,-1780,-2908,127,92,174,7,1055,1923,127,92,60,17,-244,1959,127,92,174,2,-1319,-2530,127,92,165,9,3394,-1396,127,92,177,11,1811,-781,127,92,60,1,-1898,34,127,92,174,11,-173,-2034,127,92,165,17,-1366,1286,127,92,69,2,-1768,955,127,92,105,18,819,-1266,127,92,81,17,1221,-711,127,92,72,17,169,-2825,127,92,153,11,-2606,-85,127,92,81,17,1776,3294,127,92,54,14,3559,1557,127,92,60,0,1693,2656,127,92,150,0,63,-1207,127,92,87,0,-1024,1451,127,92,93,0,-1130,1675,127,92,171,5,-2654,2042,127,92,63,17,-1768,1959,127,92,153,7,1327,1699,127,92,54,5,358,3778,127,92,99,17,63,-2175,127,92,81,17,-870,-3108,127,92,168,17,-657,-2329,127,92,168,0,2544,2573,127,92,57,0,-1579,2006,127,92,162,9,-1650,2927,127,92,81,11,-1744,2561,127,92,171,5,-1768,2160,127,92,51,5,-1071,-911,127,92,162,5,854,-2140,127,92,174,15,-1118,3766,127,92,9,17,2721,2065,127,92,150,0,3914,258,103,80,168,17,3843,-722,103,80,72,19,3489,-1738,103,80,84,17,3323,1463,103,80,81,7,3311,-1786,103,80,0,15,3311,-2093,103,80,0,11,2981,-2128,103,80,78,2,2933,-1112,103,80,168,0,2922,1888,103,80,63,10,2910,-1431,103,80,87,0,2874,955,103,80,78,5,2851,-1998,103,80,78,5,2803,-2400,103,80,84,17,2803,-2754,103,80,96,9,2792,2408,103,80,72,17,2768,2715,103,80,159,9,2768,-1112,103,80,171,4,2709,-226,103,80,162,17,2709,-2671,103,80,6,17,2697,1297,103,80,162,17,2674,-2471,103,80,3,17,2638,1770,103,80,66,10,2638,-805,103,80,177,5,2603,-297,103,80,78,17,2544,2290,103,80,153,10,2496,-1041,103,80,0,10,2355,459,103,80,162,11,2307,3081,103,80,150,2,2095,-2967,103,80,147,7,1953,187,103,80,153,11,1941,-1998,103,80,48,18,1835,-1526,103,80,75,3,1835,-2801,103,80,72,17,1823,-392,103,80,69,17,1799,2349,103,80,54,5,1776,-2577,103,80,3,19,1693,3412,103,80,66,0,1681,2538,103,80,150,0,1575,-1230,103,80,72,5,1563,-1431,103,80,165,0,1551,1026,103,80,168,15,1528,589,103,80,84,4,1339,3164,103,80,72,11,1303,-1750,103,80,162,17,1244,305,103,80,60,5,1232,3176,103,80,162,5,1209,3518,103,80,156,17,1185,-1998,103,80,75,11,1114,-1053,103,80,156,17,1067,-1159,103,80,63,19,984,1404,103,80,150,0,902,-1159,103,80,78,11,866,2975,103,80,72,11,819,93,103,80,69,5,784,2455,103,80,66,0,595,1829,103,80,84,1,595,1640,103,80,69,3,583,-2577,103,80,177,16,547,-2152,103,80,87,7,536,-1041,103,80,156,0,476,-1431,103,80,171,7,429,-2979,103,80,147,17,417,2644,103,80,84,17,370,1841,103,80,63,17,335,-1408,103,80,87,17,335,-1644,103,80,87,17,323,2101,103,80,93,17,299,-2730,103,80,63,17,276,3223,103,80,78,0,110,2337,103,80,96,0,-20,1959,103,80,90,12,-31,3211,103,80,0,0,-102,-1408,103,80,84,7,-209,-616,103,80,27,4,-220,3459,103,80,96,17,-232,3294,103,80,177,5,-256,3884,103,80,12,10,-315,-2459,103,80,87,0,-339,-1809,103,80,171,17,-339,-2730,103,80,174,17,-374,2301,103,80,174,17,-445,1805,103,80,87,7,-539,3459,103,80,96,11,-551,2396,103,80,87,12,-551,1439,103,80,87,3,-622,-1089,103,80,81,5,-646,2254,103,80,177,0,-693,2963,103,80,3,5,-693,2868,103,80,87,13,-776,-1691,103,80,84,7,-1e3,-1278,103,80,75,5,-1047,2112,103,80,84,17,-1059,3270,103,80,81,17,-1095,1983,103,80,93,17,-1213,2809,103,80,69,11,-1236,2172,103,80,165,17,-1248,2502,103,80,162,17,-1248,1829,103,80,165,11,-1331,-1809,103,80,72,10,-1354,-722,103,80,99,17,-1449,2845,103,80,78,17,-1473,-2766,103,80,75,19,-1567,10,103,80,0,11,-1591,-262,103,80,177,1,-1638,-2412,103,80,87,7,-1827,1392,103,80,147,9,-1839,1770,103,80,159,17,-1933,-1774,103,80,63,3,-2004,-2612,103,80,78,1,-2063,-2530,103,80,168,7,-2075,2904,103,80,165,11,-2122,1286,103,80,162,0,-2228,447,103,80,0,17,-2252,1864,103,80,165,7,-2264,-2683,103,80,78,17,-2299,-652,103,80,75,11,-2358,1498,103,80,165,7,-2488,-297,103,80,174,7,-2500,-2352,103,80,156,7,-2547,2821,103,80,57,10,-2595,-2435,103,80,69,11,-2725,-2825,103,80,174,7,3807,199,103,80,156,7,3099,2396,103,80,165,11,1811,2750,103,80,147,17,1788,1983,103,80,147,0,1445,-1171,103,80,66,11,-2158,128,103,80,81,7,-2417,-1526,103,80,87,15,2213,34,103,80,66,8,2e3,-1880,103,80,69,18,1421,-49,103,80,162,19,1232,-2423,103,80,78,7,-1248,-1963,103,80,171,10,-1945,2679,103,80,75,17,-2099,2030,103,80,66,7,914,1699,103,80,72,17,465,-1207,103,80,171,0,-598,-1927,103,80,81,17,-2028,-463,103,80,165,0,-2299,-1986,103,80,69,5,3512,423,103,80,162,16,3406,-1963,103,80,3,10,2520,2998,103,80,159,14,1693,2136,103,80,54,4,1055,-2813,103,80,144,7,-1307,1132,103,80,66,2,-1910,3365,103,80,168,15,3170,-947,103,80,177,5,1811,-533,103,80,72,5,1374,-2742,103,80,144,17,1150,2502,103,80,153,17,831,-2282,103,80,171,9,217,-1301,103,80,174,5,-480,2656,103,80,93,11,-1236,1463,103,80,0,17,-1673,-533,103,80,9,10,2567,-947,103,80,0,11,1244,-2943,103,80,147,7,1008,293,103,80,66,9,-811,-2010,103,80,171,7,3689,258,103,80,54,17,3300,2018,103,80,57,1,2059,-2163,103,80,93,0,654,-1915,103,80,177,17,-1626,2325,103,80,165,7,2532,-1289,103,80,171,17,1221,-1632,103,80,75,11,-2063,-2187,103,80,159,5,-2583,-1455,103,80,177,7,-1791,3459,103,80,165,17,-2725,152,103,80,168,9,654,-1195,103,80,171,17,-1957,2183,103,80,147,17,276,2609,103,80,99,11,-126,-1183,103,80,84,10,2626,-1526,103,80,6,5,1327,-1112,103,80,156,0,-303,1416,103,80,72,17,-1189,-2069,103,80,165,9,-1602,-1230,103,80,81,15,3630,-392,103,80,87,0,3311,943,103,80,150,2,2744,-533,103,80,168,17,488,-3061,103,80,147,17,-2063,104,103,80,84,0,3087,-2045,103,80,78,7,-1496,-2152,103,80,174,17,2626,-120,103,80,69,0,713,3282,103,80,75,0,1386,211,103,80,66,15,-457,3400,103,80,87,0,-2110,1581,103,80,72,11,795,-1136,103,80,78,10,-445,2431,103,80,90,17,-1437,1900,103,80,78,7,-2181,-2305,103,80,153,17,-339,-1915,103,80,171,7,-2299,2845,103,80,159,0,984,3270,103,80,72,0,3429,1593,103,80,66,7,-2713,-1561,103,80,87,11,-2039,-2825,103,80,165,11,2047,-2423,103,80,0,0,-150,2585,103,80,0,17,-1945,1392,103,80,66,9,-1496,-2589,103,80,162,18,3111,778,103,80,156,0,-1969,-3108,103,80,75,11,358,2290,103,80,6,5,-1780,2916,103,80,165,0,1114,3743,103,80,177,18,169,2668,103,80,102,17,2071,317,103,80,66,0,-1201,2053,103,80,87,0,2874,1227,103,80,78,5,3787,-235,86,68,0,11,3586,663,86,68,84,19,3527,757,86,68,150,10,3515,-1428,86,68,177,17,3456,-672,86,68,174,19,3456,-1605,86,68,84,17,3421,-129,86,68,162,2,3409,13,86,68,72,13,3373,-401,86,68,168,0,3314,-23,86,68,72,3,3243,-519,86,68,81,17,3114,1383,86,68,75,2,3043,-1393,86,68,81,18,2995,1619,86,68,69,5,2995,1029,86,68,78,0,2984,2080,86,68,159,17,2972,-696,86,68,0,11,2913,2493,86,68,162,0,2783,1442,86,68,69,0,2736,166,86,68,66,3,2736,-93,86,68,69,5,2724,-1912,86,68,168,5,2700,-11,86,68,159,0,2688,2210,86,68,69,5,2641,-590,86,68,171,17,2641,-2243,86,68,78,9,2617,-1062,86,68,90,5,2617,-2550,86,68,3,5,2558,-719,86,68,0,5,2428,-1771,86,68,90,0,2346,-1227,86,68,84,8,2145,-2562,86,68,81,11,1720,2423,86,68,57,10,1696,-1594,86,68,78,12,1672,946,86,68,171,5,1637,-1723,86,68,75,4,1637,-3094,86,68,87,5,1625,663,86,68,81,9,1590,2482,86,68,150,7,1590,887,86,68,171,0,1495,-2728,86,68,9,17,1483,-2846,86,68,6,0,1472,-2964,86,68,177,17,1424,2163,86,68,144,17,1342,-649,86,68,69,1,1330,3616,86,68,171,11,1330,-3082,86,68,162,0,1283,3450,86,68,63,11,1283,155,86,68,153,17,1271,1596,86,68,54,11,1129,-719,86,68,75,11,1117,-956,86,68,69,17,1105,2033,86,68,51,0,1105,-2125,86,68,168,10,1082,1359,86,68,144,5,1046,3367,86,68,72,17,1023,2671,86,68,159,15,987,-1629,86,68,90,0,940,2600,86,68,159,17,869,1454,86,68,174,15,857,-23,86,68,159,14,857,-1582,86,68,0,0,751,1359,86,68,111,5,727,-1546,86,68,84,5,727,-1664,86,68,81,17,727,-3117,86,68,153,17,633,3013,86,68,72,17,621,3214,86,68,72,17,621,-2007,86,68,84,5,586,3438,86,68,81,11,527,-2834,86,68,57,17,515,-1912,86,68,84,11,420,3001,86,68,171,17,397,-790,86,68,162,9,373,-1286,86,68,84,15,349,2883,86,68,84,7,349,-2149,86,68,75,11,326,-2468,86,68,81,7,290,3923,86,68,3,11,220,3320,86,68,171,11,184,-838,86,68,168,10,184,-1145,86,68,87,3,172,-1393,86,68,0,0,149,-2420,86,68,75,11,113,2115,86,68,90,7,66,-2668,86,68,162,17,-64,-968,86,68,84,5,-123,-2172,86,68,78,11,-147,-2763,86,68,78,17,-158,2789,86,68,3,17,-158,1607,86,68,162,17,-206,-3129,86,68,75,13,-217,1525,86,68,72,15,-336,3545,86,68,6,17,-336,-1286,86,68,174,11,-383,2647,86,68,0,0,-477,3592,86,68,102,17,-477,2304,86,68,84,17,-501,-2976,86,68,81,0,-513,2919,86,68,87,17,-536,3285,86,68,90,11,-666,1348,86,68,177,3,-702,-2432,86,68,78,7,-725,3781,86,68,18,13,-796,-2928,86,68,72,2,-820,-1818,86,68,81,17,-844,-1912,86,68,171,7,-855,-708,86,68,135,1,-973,2753,86,68,174,5,-997,1974,86,68,87,0,-1009,1348,86,68,9,5,-1080,2552,86,68,60,19,-1103,-2444,86,68,162,18,-1162,-1511,86,68,78,11,-1257,2659,86,68,69,11,-1257,-3046,86,68,81,5,-1269,-2361,86,68,168,17,-1304,2576,86,68,75,11,-1399,2600,86,68,171,17,-1410,1489,86,68,174,10,-1422,3119,86,68,75,7,-1422,2021,86,68,75,10,-1446,426,86,68,111,12,-1505,-2468,86,68,165,7,-1647,2139,86,68,159,19,-1694,3214,86,68,159,17,-1729,1572,86,68,162,17,-1729,-2657,86,68,72,17,-1836,-1735,86,68,60,15,-1977,-2987,86,68,75,11,-2013,3238,86,68,81,9,-2025,214,86,68,177,9,-2119,1194,86,68,156,7,-2155,-1038,86,68,87,17,-2166,-1464,86,68,84,0,-2202,-2468,86,68,159,7,-2214,1182,86,68,63,0,-2226,1997,86,68,69,17,-2296,1950,86,68,159,7,-2403,2576,86,68,51,6,-2415,391,86,68,81,18,-2426,1879,86,68,72,13,-2438,1596,86,68,78,17,-2438,603,86,68,69,7,-2497,-176,86,68,174,17,-2497,-2905,86,68,78,7,-2698,-1346,86,68,87,11,-2710,2245,86,68,153,11,-2710,-1121,86,68,84,7,-2722,2671,86,68,144,17,-2722,-2220,86,68,159,15,-2733,1796,86,68,72,17,2925,1714,86,68,63,1,2641,-2031,86,68,75,0,2617,-1216,86,68,171,11,2499,2718,86,68,60,17,1720,568,86,68,75,2,810,2659,86,68,147,17,231,-2917,86,68,57,5,-182,2163,86,68,78,17,-288,-1582,86,68,174,7,-678,3639,86,68,105,4,-1151,-542,86,68,72,12,-1316,1690,86,68,165,11,-2355,-1641,86,68,87,15,-2604,2919,86,68,66,17,3704,-684,86,68,75,17,2086,2942,86,68,159,9,1767,-1357,86,68,75,3,-395,-2917,86,68,177,11,-1233,-2645,86,68,162,7,-2226,2635,86,68,150,7,3007,698,86,68,153,4,2298,-979,86,68,93,15,1897,-2645,86,68,174,17,1271,899,86,68,81,11,-1836,1643,86,68,162,17,-2190,-3117,86,68,72,7,3137,-625,86,68,177,5,2960,-1794,86,68,78,17,2795,-755,86,68,81,5,1082,1466,86,68,57,17,916,-2999,86,68,51,11,-1316,-1086,86,68,15,0,-1529,3143,86,68,75,17,-2166,1088,86,68,153,7,3291,1726,86,68,153,0,2783,1619,86,68,153,0,1672,-2621,86,68,9,17,1330,2021,86,68,147,0,1294,-802,86,68,156,2,692,2824,86,68,150,4,-182,-1369,86,68,84,13,-477,-2373,86,68,84,7,-1481,-1806,86,68,99,10,-1670,1501,86,68,78,0,-1812,-2220,86,68,81,7,-2403,-389,86,68,171,7,-2604,-1346,86,68,0,5,3539,72,86,68,78,15,-347,3001,86,68,93,10,-2344,-2456,86,68,66,15,-2698,-2704,86,68,174,17,-52,-1983,86,68,165,17,-2214,2942,86,68,75,17,1483,674,86,68,171,2,727,1111,86,68,15,5,-347,2529,86,68,87,17,-938,2115,86,68,174,5,-1966,-1452,86,68,150,17,-2155,-282,86,68,78,7,3102,-2172,86,68,174,17,2676,84,86,68,156,3,822,1938,86,68,174,11,-277,2942,86,68,96,7,-430,-1286,86,68,174,11,-572,3887,86,68,24,11,1814,615,86,68,78,17,397,-3117,86,68,147,11,-2285,3143,86,68,162,7,-2639,1844,86,68,81,17,1094,3521,86,68,159,5,-2107,3037,86,68,165,0,54,-1015,86,68,87,5,-678,-2527,86,68,171,7,2523,-625,86,68,177,10,1176,1489,86,68,57,1,822,1123,86,68,105,0,2865,2671,86,68,78,14,1944,2730,86,68,147,11,1058,2151,86,68,54,0,-2615,2222,86,68,60,11,-147,1442,86,68,153,5,2192,-1038,86,68,177,17,-17,2056,86,68,0,5,857,-2550,86,68,84,7,-1588,-743,86,68,6,5,-1222,2316,86,68,168,9,2263,-1251,86,68,81,9,1389,-2113,86,68,90,17,2995,-471,86,68,84,0,2039,-2739,86,68,168,9,1413,603,86,68,81,5,78,2706,86,68,12,14,-1505,-2255,86,68,81,7,-371,2174,86,68,57,10,-28,-1783,86,68,162,17,-584,-2125,86,68,81,17,-2226,-1912,86,68,159,11,-2107,3297,86,68,0,5,1224,-1145,86,68,63,5,-312,-1204,86,68,84,9,3828,503,74,53,78,1,3805,-418,74,53,177,10,3710,609,74,53,84,18,3675,668,74,53,177,1,3639,-1269,74,53,90,17,3616,172,74,53,159,10,3604,-1021,74,53,9,5,3556,1401,74,53,54,7,3533,-1340,74,53,177,11,3521,-1115,74,53,96,5,3497,1637,74,53,156,17,3474,-572,74,53,177,13,3474,-855,74,53,84,5,3438,-1481,74,53,87,17,3415,1011,74,53,54,2,3403,-595,74,53,84,6,3356,-182,74,53,72,2,3356,-1316,74,53,87,17,3344,-1056,74,53,12,5,3332,1838,74,53,63,14,3332,-111,74,53,162,13,3297,-217,74,53,72,3,3273,-903,74,53,90,5,3261,-135,74,53,72,13,3249,-430,74,53,168,11,3238,1956,74,53,57,2,3214,-1777,74,53,177,19,3178,1897,74,53,150,12,3131,1850,74,53,63,1,3072,-1611,74,53,90,17,3025,-2355,74,53,87,3,3001,2204,74,53,165,9,2966,-135,74,53,153,2,2930,1318,74,53,165,10,2930,-796,74,53,174,4,2930,-2403,74,53,177,5,2919,-1623,74,53,78,7,2907,-1221,74,53,165,11,2883,1791,74,53,60,1,2871,-867,74,53,81,4,2860,2582,74,53,75,11,2765,-1718,74,53,78,18,2718,-406,74,53,78,17,2718,-1812,74,53,78,11,2671,1649,74,53,66,5,2600,-2781,74,53,87,17,2588,609,74,53,159,7,2588,-2119,74,53,78,0,2564,-2225,74,53,168,10,2529,-2745,74,53,174,15,2458,-442,74,53,168,5,2446,-548,74,53,84,7,2434,2617,74,53,60,0,2422,2960,74,53,60,14,2387,-1328,74,53,84,1,2293,78,74,53,156,11,2281,-1068,74,53,90,15,2281,-1647,74,53,177,1,2257,598,74,53,159,5,2234,373,74,53,156,0,2210,-2899,74,53,66,5,2198,-147,74,53,75,3,2186,562,74,53,66,10,2186,-2745,74,53,75,5,2163,-2639,74,53,171,11,2115,-2355,74,53,87,4,2104,-206,74,53,165,0,2080,-784,74,53,69,19,2068,-2627,74,53,171,1,2033,-1966,74,53,168,1,1997,-1103,74,53,69,3,1997,-2615,74,53,84,19,1985,290,74,53,63,11,1974,3338,74,53,57,11,1962,-808,74,53,57,19,1926,-2426,74,53,6,17,1915,279,74,53,156,17,1903,3196,74,53,57,17,1903,2806,74,53,54,5,1856,-1635,74,53,168,10,1844,3362,74,53,51,0,1808,3090,74,53,138,9,1808,-300,74,53,159,4,1761,1212,74,53,168,4,1749,-2887,74,53,72,11,1737,-702,74,53,60,14,1726,2960,74,53,51,5,1726,-1269,74,53,78,4,1714,-3041,74,53,171,17,1643,1176,74,53,165,15,1643,-1127,74,53,75,5,1607,-466,74,53,162,5,1596,-2048,74,53,162,5,1584,2133,74,53,144,0,1560,3031,74,53,156,15,1537,149,74,53,159,17,1478,1105,74,53,72,11,1466,-1304,74,53,69,10,1442,-1422,74,53,72,10,1407,3621,74,53,84,5,1407,3480,74,53,63,0,1371,1602,74,53,144,11,1324,1519,74,53,54,5,1289,2570,74,53,150,7,1289,468,74,53,168,17,1265,-584,74,53,72,0,1253,739,74,53,84,7,1241,-2084,74,53,171,17,1194,-64,74,53,162,10,1182,243,74,53,150,5,1147,326,74,53,150,11,1147,-1221,74,53,57,18,1088,-1422,74,53,87,0,1005,1696,74,53,153,17,1005,-1718,74,53,78,17,993,-135,74,53,72,7,993,-1198,74,53,72,13,981,2818,74,53,66,0,981,-2001,74,53,78,0,958,3704,74,53,78,10,958,-2474,74,53,171,17,946,-1824,74,53,78,17,922,-595,74,53,165,15,922,-3123,74,53,51,10,863,-808,74,53,81,18,828,1743,74,53,168,5,733,3196,74,53,165,17,710,3621,74,53,0,0,686,-2863,74,53,57,17,674,-938,74,53,162,12,663,2925,74,53,66,3,639,-3123,74,53,60,11,627,3586,74,53,90,5,615,-1812,74,53,81,5,615,-2828,74,53,57,3,603,1743,74,53,168,1,603,1519,74,53,138,12,592,2039,74,53,0,12,568,-359,74,53,69,12,568,-1221,74,53,87,7,556,2511,74,53,177,17,544,-2048,74,53,84,7,521,2641,74,53,171,0,485,2275,74,53,90,17,485,-2296,74,53,174,7,438,-891,74,53,72,19,403,3669,74,53,96,11,391,-1009,74,53,168,6,391,-1080,74,53,84,18,379,2759,74,53,84,2,379,-2308,74,53,84,14,344,2535,74,53,93,17,344,-1729,74,53,177,11,332,-1151,74,53,177,2,320,-1529,74,53,87,7,273,3751,74,53,99,7,273,3125,74,53,78,11,273,1932,74,53,9,2,273,-1080,74,53,177,1,273,-1966,74,53,165,9,261,-950,74,53,84,3,261,-1151,74,53,87,3,225,2358,74,53,9,5,202,2747,74,53,9,11,178,-1056,74,53,87,1,166,-950,74,53,84,19,131,-1635,74,53,174,11,131,-2084,74,53,165,7,119,3645,74,53,15,11,84,-2556,74,53,165,7,1,-1363,74,53,87,14,-11,2369,74,53,87,17,-23,-1103,74,53,177,14,-93,1838,74,53,93,11,-141,3881,74,53,12,17,-141,2074,74,53,171,11,-141,1956,74,53,90,12,-153,3019,74,53,90,5,-200,-1753,74,53,81,17,-247,2298,74,53,0,17,-247,-1198,74,53,84,6,-247,-2781,74,53,171,17,-294,1554,74,53,81,0,-318,-2840,74,53,174,0,-330,3822,74,53,15,11,-377,-1056,74,53,81,18,-389,2039,74,53,78,9,-412,3173,74,53,87,0,-412,2747,74,53,90,5,-412,1306,74,53,174,5,-412,-1611,74,53,171,17,-436,-2733,74,53,177,11,-471,-1800,74,53,168,15,-483,-1115,74,53,81,18,-495,-1044,74,53,81,18,-495,-2875,74,53,174,17,-507,1578,74,53,93,7,-519,1330,74,53,84,1,-519,-1635,74,53,171,5,-542,2842,74,53,177,0,-554,2275,74,53,177,0,-554,1932,74,53,87,17,-578,-1741,74,53,78,17,-590,1318,74,53,177,3,-590,-2025,74,53,81,17,-625,-1210,74,53,171,1,-649,-2155,74,53,84,11,-660,1590,74,53,3,13,-672,1897,74,53,0,19,-684,3031,74,53,9,3,-684,-1647,74,53,84,17,-708,2452,74,53,171,5,-708,1779,74,53,0,19,-719,-1328,74,53,84,7,-719,-1788,74,53,171,17,-743,1354,74,53,90,3,-767,-3135,74,53,168,11,-779,-1599,74,53,84,7,-838,-1493,74,53,174,1,-849,-1718,74,53,84,7,-861,-1186,74,53,168,5,-885,-796,74,53,129,1,-908,3610,74,53,156,7,-920,1968,74,53,177,10,-920,1826,74,53,93,5,-956,2251,74,53,174,3,-1015,2948,74,53,84,17,-1015,1720,74,53,177,10,-1038,-1812,74,53,81,0,-1038,-2651,74,53,162,17,-1050,3007,74,53,171,7,-1074,-1918,74,53,78,1,-1121,-2603,74,53,159,13,-1133,3220,74,53,171,11,-1157,1389,74,53,93,5,-1227,1554,74,53,168,17,-1239,1011,74,53,144,2,-1251,-1777,74,53,72,2,-1251,-2875,74,53,81,14,-1310,184,74,53,27,18,-1322,3019,74,53,87,17,-1346,-383,74,53,87,9,-1346,-454,74,53,177,3,-1357,1873,74,53,75,17,-1369,-867,74,53,93,7,-1428,-1694,74,53,39,1,-1464,326,74,53,117,12,-1475,2452,74,53,165,17,-1487,1732,74,53,75,7,-1487,-182,74,53,171,9,-1499,2629,74,53,174,11,-1535,3326,74,53,162,17,-1605,1543,74,53,78,7,-1617,-997,74,53,0,0,-1653,54,74,53,120,11,-1653,-2001,74,53,87,2,-1724,-820,74,53,81,9,-1759,-3041,74,53,174,7,-1783,-2462,74,53,177,7,-1818,1058,74,53,105,12,-1853,-2107,74,53,72,5,-1865,1472,74,53,162,7,-1877,2712,74,53,75,10,-1889,-2922,74,53,165,7,-1936,-666,74,53,168,15,-1948,-430,74,53,75,7,-1972,-2745,74,53,75,7,-1983,2783,74,53,75,17,-1983,1507,74,53,165,17,-1995,-1836,74,53,66,13,-2054,-1446,74,53,156,5,-2078,-300,74,53,78,0,-2090,-938,74,53,81,0,-2090,-1765,74,53,72,7,-2090,-1895,74,53,69,10,-2149,-1127,74,53,90,17,-2149,-1800,74,53,72,7,-2149,-2214,74,53,66,10,-2231,42,74,53,81,17,-2255,2074,74,53,66,0,-2267,2169,74,53,66,0,-2267,196,74,53,168,15,-2267,-123,74,53,84,17,-2314,-466,74,53,168,17,-2350,-1907,74,53,156,15,-2361,-1221,74,53,87,7,-2373,-1056,74,53,87,7,-2385,716,74,53,69,11,-2397,-2651,74,53,78,7,-2420,3007,74,53,159,5,-2444,2062,74,53,66,17,-2456,1968,74,53,72,15,-2479,-595,74,53,75,7,-2491,385,74,53,81,1,-2515,66,74,53,171,15,-2515,-418,74,53,81,0,-2562,2110,74,53,150,7,-2598,-1221,74,53,87,19,-2621,-2603,74,53,168,7,-2657,-324,74,53,168,7,-2668,-619,74,53,174,17,-2680,-926,74,53,84,7,-2704,1011,74,53,84,10,-2716,-111,74,53,168,17,-2739,2145,74,53,66,17,-2739,1070,74,53,174,17,-2739,-430,74,53,81,11,-2739,-855,74,53,177,7,3580,562,74,53,84,1,3509,668,74,53,75,12,2883,78,74,53,63,3,2694,255,74,53,66,1,2541,2464,74,53,147,0,2529,-170,74,53,162,0,2127,-643,74,53,168,5,1997,2263,74,53,147,5,1832,-631,74,53,69,7,1478,2381,74,53,147,9,639,-1351,74,53,177,17,521,1743,74,53,75,0,355,-2804,74,53,63,11,-282,-1387,74,53,174,5,-1216,-631,74,53,171,5,-1535,1082,74,53,69,16,-1783,846,74,53,105,18,-2255,-206,74,53,81,7,-2267,-784,74,53,165,2,3887,-418,74,53,174,5,2399,-1848,74,53,0,17,2033,-584,74,53,168,10,1915,1035,74,53,165,0,1324,-1907,74,53,78,11,1241,-2686,74,53,63,17,1040,2464,74,53,156,17,792,-3017,74,53,144,11,674,-1115,74,53,165,0,556,-938,74,53,159,17,-306,-1718,74,53,171,11,-542,2558,74,53,90,17,-1405,3586,74,53,72,12,-2220,-2237,74,53,156,4,-2515,-2686,74,53,81,7,3568,834,74,53,54,5,3202,1720,74,53,63,17,2092,-1316,74,53,156,1,1785,704,74,53,78,0,1052,-572,74,53,72,2,970,1802,74,53,63,7,792,-2722,74,53,147,16,-1204,-2474,74,53,162,18,-1889,1543,74,53,165,19,3568,1672,74,53,156,13,2718,-324,74,53,168,4,2552,2771,74,53,150,0,2352,2724,74,53,150,5,1537,-2403,74,53,84,0,863,3551,74,53,171,17,-2397,-300,74,53,174,7,-2562,2428,74,53,144,6,3745,893,74,53,90,9,3072,2310,74,53,168,0,1938,-1021,74,53,66,3,934,-879,74,53,171,7,651,-2225,74,53,177,7,-814,-2391,74,53,162,0,-1558,1897,74,53,165,17,-1853,2617,74,53,168,18,-1972,137,74,53,87,0,3923,350,74,53,81,0,3840,-64,74,53,0,10,2493,-2273,74,53,171,5,2104,-2497,74,53,177,10,1005,2003,74,53,150,17,852,1365,74,53,30,10,710,-2674,74,53,72,7,-1109,-418,74,53,138,12,-2149,1743,74,53,75,0,3497,1483,74,53,153,0,3025,-1103,74,53,78,5,2257,2842,74,53,153,17,1218,1543,74,53,54,1,993,1294,74,53,48,2,-271,-2107,74,53,165,0,-1877,1271,74,53,141,9,-2728,-28,74,53,168,7,3403,-64,74,53,162,1,3285,1188,74,53,168,5,1135,-3017,74,53,48,17,922,-1292,74,53,78,12,816,-2875,74,53,147,16,-566,-1824,74,53,78,17,-2031,763,74,53,147,15,1466,1956,74,53,54,5,1371,-843,74,53,153,5,1064,-867,74,53,162,0,-1582,-3135,74,53,177,17,-1830,-1635,74,53,153,17,-1913,-926,74,53,162,17,-2373,2641,74,53,51,7,-2468,2877,74,53,69,7,-2527,633,74,53,66,7,3686,-76,74,53,90,10,2576,1637,74,53,69,0,1241,2121,74,53,51,17,710,-1777,74,53,171,11,-2373,-2828,74,53,81,7,-1310,2913,74,53,81,5,-1322,-2887,74,53,78,11,-2657,-2119,74,53,72,7,1903,409,74,53,156,9,1418,-950,74,53,63,0,698,-2001,74,53,90,7,-176,-1092,74,53,84,10,-1227,-477,74,53,165,2,-1712,-1009,74,53,177,15,-2066,1483,74,53,162,17,2706,-1198,74,53,171,5,1336,1094,74,53,72,2,462,-2225,74,53,81,17,2930,2169,74,53,72,0,-944,-1859,74,53,168,17,-1617,2830,74,53,168,11,2883,2121,74,53,66,17,2304,-1564,74,53,87,15,1371,-2320,74,53,87,17,1182,2617,74,53,66,14,556,-3123,74,53,150,7,3108,-1458,74,53,174,10,1407,-2013,74,53,177,17,1111,-1800,74,53,75,17,-412,3562,74,53,99,17,2104,3303,74,53,72,17,1525,3539,74,53,81,11,1289,999,74,53,168,11,-696,2039,74,53,0,2,-1605,3066,74,53,81,8,-1251,1932,74,53,78,10,2588,1554,74,53,162,0,-365,-2155,74,53,171,11,-1133,-1611,74,53,78,14,438,-2096,74,53,168,7,3937,-96,56,44,177,5,3914,140,56,44,78,7,3902,-533,56,44,174,4,3855,104,56,44,81,5,3713,22,56,44,90,0,3713,-285,56,44,93,0,3630,-1207,56,44,0,10,3583,-935,56,44,0,17,3548,-2,56,44,168,3,3536,-1644,56,44,177,17,3489,589,56,44,78,2,3441,-191,56,44,165,3,3406,1463,56,44,159,17,3370,-1502,56,44,177,11,3347,-1254,56,44,177,3,3335,223,56,44,156,1,3323,-1951,56,44,90,11,3240,1545,56,44,75,17,3146,-2234,56,44,0,17,3075,1073,56,44,165,11,3016,-2258,56,44,84,19,2992,-1892,56,44,78,11,2957,1994,56,44,66,17,2933,2632,56,44,75,5,2910,-2601,56,44,90,0,2827,2101,56,44,66,14,2815,-2199,56,44,3,0,2780,1983,56,44,150,12,2780,-1786,56,44,168,18,2768,1356,56,44,72,0,2733,-1337,56,44,90,7,2697,-2884,56,44,3,0,2674,-888,56,44,84,11,2674,-1597,56,44,96,2,2650,-1348,56,44,87,17,2638,1356,56,44,69,0,2626,-1856,56,44,84,2,2579,-37,56,44,159,0,2532,-557,56,44,84,17,2508,-2671,56,44,84,3,2496,-1502,56,44,0,9,2473,3057,56,44,159,5,2449,-1360,56,44,84,17,2449,-2211,56,44,78,0,2402,-250,56,44,75,11,2366,163,56,44,63,14,2343,2573,56,44,60,5,2343,-1738,56,44,87,12,2319,2951,56,44,150,12,2272,-770,56,44,84,5,2248,506,56,44,69,2,2248,-1431,56,44,81,9,2236,2951,56,44,150,2,2225,-215,56,44,165,3,2201,-2825,56,44,66,5,2142,400,56,44,66,0,2142,-2435,56,44,87,3,2071,-3132,56,44,144,18,1941,-2211,56,44,12,17,1906,-3038,56,44,78,17,1835,1923,56,44,150,5,1835,376,56,44,159,9,1823,-167,56,44,69,0,1788,-1963,56,44,66,11,1788,-2057,56,44,150,18,1717,-1502,56,44,165,2,1717,-2317,56,44,87,0,1693,482,56,44,72,19,1681,2774,56,44,153,18,1669,-1927,56,44,156,10,1646,-2376,56,44,174,4,1634,2998,56,44,60,5,1587,-2730,56,44,102,7,1575,34,56,44,69,0,1563,-368,56,44,75,19,1551,3258,56,44,51,5,1528,825,56,44,81,11,1516,3341,56,44,150,5,1492,943,56,44,168,5,1457,-805,56,44,66,10,1433,-2601,56,44,87,7,1421,-1809,56,44,165,7,1410,1144,56,44,156,12,1374,3542,56,44,165,17,1374,908,56,44,171,2,1374,-2187,56,44,3,5,1362,2620,56,44,153,5,1315,553,56,44,171,17,1315,-132,56,44,162,15,1280,3672,56,44,168,11,1268,1486,56,44,54,3,1268,-1537,56,44,84,3,1244,2479,56,44,60,17,1232,1049,56,44,78,7,1232,-2282,56,44,84,17,1209,2727,56,44,69,0,1209,-2553,56,44,78,7,1197,-3097,56,44,51,5,1185,3057,56,44,159,2,1173,-1372,56,44,12,5,1173,-2104,56,44,78,17,1138,2703,56,44,69,17,1079,305,56,44,63,0,1067,-1998,56,44,168,11,1032,3471,56,44,159,5,1008,-1786,56,44,165,17,973,3010,56,44,165,19,961,-2152,56,44,171,15,937,-26,56,44,66,2,925,1569,56,44,171,0,925,-1431,56,44,90,5,914,3246,56,44,75,10,914,-1738,56,44,81,10,902,57,56,44,69,15,890,1959,56,44,75,5,854,-616,56,44,165,15,854,-1856,56,44,84,11,843,3412,56,44,156,17,843,3116,56,44,165,14,843,-734,56,44,81,18,843,-1644,56,44,171,18,784,-852,56,44,174,17,784,-1620,56,44,84,17,725,1274,56,44,21,14,654,-2719,56,44,66,7,642,-2152,56,44,87,0,630,3329,56,44,168,0,630,-1030,56,44,159,17,618,1971,56,44,90,19,559,2573,56,44,87,17,488,2349,56,44,93,7,476,3187,56,44,78,7,476,1959,56,44,96,0,465,3246,56,44,78,17,441,2561,56,44,177,17,441,-1904,56,44,81,17,406,-2447,56,44,87,7,370,3920,56,44,0,7,323,2467,56,44,102,17,276,-1018,56,44,84,3,205,-1998,56,44,162,15,146,1734,56,44,39,2,75,1876,56,44,6,2,51,2857,56,44,105,10,39,-2494,56,44,78,17,-8,3589,56,44,18,5,-8,-1278,56,44,174,0,-31,-2967,56,44,168,14,-43,2786,56,44,9,17,-43,-2518,56,44,81,17,-55,-2766,56,44,75,11,-67,2573,56,44,96,12,-67,-1856,56,44,75,7,-79,-1278,56,44,174,14,-91,1770,56,44,0,11,-102,-3120,56,44,165,9,-173,2857,56,44,96,11,-209,3376,56,44,0,11,-220,1392,56,44,153,5,-256,-1325,56,44,84,10,-268,-1124,56,44,174,13,-279,2868,56,44,3,17,-279,1723,56,44,87,17,-386,2927,56,44,0,17,-386,-994,56,44,171,9,-421,1392,56,44,84,5,-433,-2849,56,44,87,7,-445,-1561,56,44,171,7,-457,-1219,56,44,81,0,-504,-2447,56,44,87,0,-516,-2045,56,44,78,11,-528,1758,56,44,90,17,-563,-2896,56,44,171,7,-587,-2435,56,44,84,0,-598,3388,56,44,99,10,-610,2183,56,44,90,17,-657,-1467,56,44,84,1,-693,1687,56,44,90,3,-693,-1585,56,44,174,7,-728,1439,56,44,177,1,-740,3660,56,44,99,17,-740,3459,56,44,12,3,-764,-1148,56,44,168,11,-799,-2707,56,44,156,2,-858,-1313,56,44,168,1,-882,-2199,56,44,81,19,-906,3695,56,44,117,18,-906,1746,56,44,93,15,-906,-2140,56,44,78,19,-1012,1286,56,44,12,10,-1083,3648,56,44,87,12,-1095,1356,56,44,9,10,-1095,-722,56,44,51,12,-1154,2738,56,44,66,11,-1213,1286,56,44,87,15,-1236,-1632,56,44,162,14,-1248,-2163,56,44,168,0,-1260,1628,56,44,75,5,-1307,2124,56,44,75,10,-1319,2715,56,44,162,11,-1319,-3144,56,44,81,7,-1354,3636,56,44,72,12,-1378,3518,56,44,162,12,-1378,-3144,56,44,171,7,-1390,-155,56,44,165,9,-1402,3412,56,44,69,17,-1473,-2352,56,44,168,7,-1484,530,56,44,54,15,-1508,-1266,56,44,168,18,-1532,-1195,56,44,84,18,-1543,1203,56,44,66,12,-1555,1475,56,44,78,4,-1555,-2754,56,44,165,19,-1591,3282,56,44,72,11,-1638,3530,56,44,78,11,-1638,-1549,56,44,69,5,-1650,-2116,56,44,90,9,-1673,2443,56,44,171,17,-1709,2325,56,44,69,9,-1709,-663,56,44,177,2,-1756,778,56,44,18,2,-1756,-1077,56,44,87,14,-1827,3022,56,44,171,3,-1850,-652,56,44,81,15,-1874,1947,56,44,153,7,-1898,3128,56,44,81,18,-1910,3435,56,44,165,18,-1921,2597,56,44,165,0,-1921,-1148,56,44,177,17,-1933,-2553,56,44,171,17,-1957,-2352,56,44,168,17,-1992,1782,56,44,69,0,-2004,-49,56,44,81,19,-2004,-982,56,44,81,0,-2016,-1266,56,44,3,9,-2028,-238,56,44,168,0,-2051,1959,56,44,156,17,-2051,-2742,56,44,78,17,-2099,1120,56,44,153,7,-2099,919,56,44,63,2,-2122,-1537,56,44,168,17,-2134,494,56,44,93,15,-2134,45,56,44,171,17,-2134,-1939,56,44,69,10,-2146,-2541,56,44,78,7,-2169,2750,56,44,72,17,-2181,-1573,56,44,174,0,-2205,-1821,56,44,162,17,-2217,-1986,56,44,72,14,-2264,3081,56,44,162,11,-2288,2585,56,44,144,17,-2311,695,56,44,75,0,-2311,-569,56,44,165,11,-2311,-935,56,44,84,17,-2323,-108,56,44,81,0,-2358,211,56,44,81,5,-2358,-2943,56,44,75,7,-2429,1392,56,44,69,3,-2429,-2860,56,44,171,7,-2441,1451,56,44,69,3,-2465,-2482,56,44,66,12,-2547,-770,56,44,171,7,-2571,-2187,56,44,153,5,-2606,-1597,56,44,87,7,-2618,-179,56,44,171,11,-2630,2762,56,44,144,13,-2713,-1006,56,44,81,7,-2713,-1195,56,44,174,15,-2736,506,56,44,57,7,-2748,-923,56,44,84,7,3878,541,56,44,168,5,2862,-1301,56,44,87,17,2721,2609,56,44,72,0,2555,-817,56,44,93,17,2496,2502,56,44,147,0,2461,2396,56,44,147,2,2248,2408,56,44,144,2,2225,3046,56,44,150,19,2225,2679,56,44,60,14,1587,2750,56,44,153,17,1410,530,56,44,171,0,1398,-1278,56,44,66,17,1339,2821,56,44,159,14,1197,3424,56,44,72,0,925,-793,56,44,81,7,772,2561,56,44,66,0,630,-2896,56,44,147,0,524,1356,56,44,120,11,512,-722,56,44,162,2,476,-2872,56,44,57,17,276,-2979,56,44,141,10,122,-2352,56,44,165,14,39,1640,56,44,60,5,-1803,2750,56,44,168,15,-1850,-1821,56,44,150,2,-1992,1097,56,44,150,15,-2028,3305,56,44,174,2,-2406,790,56,44,66,11,-2583,-2518,56,44,159,11,-2654,-2,56,44,171,7,-2748,849,56,44,69,7,3217,-1018,56,44,90,4,3181,-829,56,44,84,4,2674,2136,56,44,153,10,2461,-722,56,44,87,10,1870,-2482,56,44,3,15,1327,-581,56,44,159,18,1303,-1443,56,44,9,5,1138,1404,56,44,57,11,996,1876,56,44,60,17,961,2361,56,44,153,15,784,3270,56,44,75,17,193,3636,56,44,102,5,-8,2502,56,44,9,0,-244,2632,56,44,174,5,-587,3105,56,44,93,15,-799,1297,56,44,90,15,-1095,3128,56,44,171,5,-1224,-1880,56,44,78,10,-1508,896,56,44,60,10,-1768,104,56,44,114,0,-2039,1581,56,44,75,5,-2063,-3108,56,44,159,0,-2087,1392,56,44,165,2,-2099,-1396,56,44,78,0,-2748,1864,56,44,165,11,2851,-1077,56,44,171,5,2792,2620,56,44,165,14,2296,-911,56,44,0,9,1941,-1148,56,44,66,15,1729,-1786,56,44,162,4,1173,1026,56,44,171,0,1150,2077,56,44,48,7,1126,-167,56,44,162,2,1079,-2518,56,44,78,14,937,-2742,56,44,57,16,890,-132,56,44,162,0,618,3081,56,44,162,11,193,3506,56,44,3,11,-563,-2364,56,44,81,9,-929,-1207,56,44,75,5,-1165,3282,56,44,75,17,-1189,-2376,56,44,168,5,-1390,1085,56,44,66,2,-1402,482,56,44,111,18,-1413,-368,56,44,0,9,-1473,1309,56,44,159,2,-1543,2408,56,44,75,17,-1886,-2352,56,44,171,7,-1910,-770,56,44,75,7,-2358,1616,56,44,168,14,-2547,-982,56,44,81,11,3689,1061,56,44,48,0,2485,140,56,44,66,5,2189,-510,56,44,78,11,2e3,-900,56,44,66,12,1941,2231,56,44,54,5,1658,-1242,56,44,168,5,1244,-1408,56,44,15,5,1209,1427,56,44,144,1,1150,1593,56,44,57,0,1079,-628,56,44,165,13,-598,2124,56,44,0,17,-634,-2955,56,44,168,15,-1083,1569,56,44,84,7,-1224,-392,56,44,66,2,-1295,-1715,56,44,156,1,-1567,2916,56,44,171,10,-1744,1888,56,44,156,17,-2217,1758,56,44,78,0,-2642,1014,56,44,0,0,3737,683,56,44,87,15,3063,-368,56,44,57,5,2685,1581,56,44,159,0,1764,-1904,56,44,69,17,1646,3246,56,44,147,9,1599,3176,56,44,150,2,1386,-1467,56,44,6,5,1244,-132,56,44,162,2,1209,-1065,56,44,156,0,1114,-2719,56,44,150,17,347,1923,56,44,9,2,276,-1219,56,44,84,18,98,-1372,56,44,87,7,75,-1797,56,44,72,5,-468,2550,56,44,0,18,-551,-1230,56,44,171,5,-835,-2837,56,44,72,18,-1130,-2671,56,44,72,7,-1366,2821,56,44,165,17,-2335,81,56,44,171,17,-2382,-959,56,44,174,7,-2417,-1939,56,44,153,7,3134,707,56,44,63,14,2437,-1691,56,44,0,17,1941,-2128,56,44,117,0,1693,3494,56,44,162,5,1339,-1656,56,44,75,0,1292,-1030,56,44,156,0,-67,1498,56,44,147,10,-1035,-675,56,44,42,1,-1154,-982,56,44,171,4,-1224,3400,56,44,162,5,-1236,2242,56,44,165,19,-2158,2656,56,44,66,17,-2736,-356,56,44,168,7,3217,1475,56,44,171,0,1693,2892,56,44,57,0,1540,754,56,44,81,0,1067,-3049,56,44,48,11,1032,1805,56,44,147,17,-941,-841,56,44,42,12,-2169,-770,56,44,162,15,-2347,1994,56,44,159,7,-2748,-285,56,44,165,17,3370,1675,56,44,66,17,2532,2361,56,44,150,5,2449,-628,56,44,84,17,39,3672,56,44,15,11,-150,-1278,56,44,84,14,-1177,-1384,56,44,159,5,-1461,2112,56,44,165,12,949,1947,56,44,156,0,-79,2963,56,44,6,17,-1402,-486,56,44,90,3,-1969,-368,56,44,165,15,-2571,-2022,56,44,150,7,-2748,967,56,44,75,19,2626,2266,56,44,69,0,2189,-285,56,44,165,0,51,-1738,56,44,72,10,866,3199,56,44,75,0,-1437,-592,56,44,0,10,-2276,1097,56,44,57,14,2898,-1514,56,44,174,12,2343,624,56,44,165,10,1398,2821,56,44,69,9,453,-1053,56,44,75,0,-988,3069,56,44,177,12,-1354,2065,56,44,75,10,-2264,104,56,44,78,7,665,3152,56,44,165,0,-929,-2352,56,44,69,15,807,175,56,44,159,2,-1106,1451,56,44,90,10,1811,-1443,56,44,72,3,890,-994,56,44,81,0,-1591,967,56,44,60,12,-1803,2030,56,44,150,17,-79,-1053,56,44,177,5,-2276,624,56,44,171,12,2449,2148,56,44,156,12,2177,305,56,44,66,0,-2181,1345,56,44,78,15,-1083,3057,56,44,171,17,665,-1289,56,44,177,0,-1189,-2860,56,44,168,15,-1768,3329,56,44,69,10,-2252,-37,56,44,81,17,1847,-2034,56,44,138,18,3051,2101,56,44,69,17,-1095,-829,56,44,63,2,3931,-303,44,32,171,17,3908,406,44,32,171,0,3872,-480,44,32,84,4,3813,-468,44,32,174,10,3802,559,44,32,168,18,3790,288,44,32,162,7,3790,-516,44,32,81,2,3754,-575,44,32,168,2,3648,1421,44,32,129,19,3648,984,44,32,60,14,3530,1032,44,32,48,15,3506,-398,44,32,177,0,3459,1055,44,32,141,15,3459,-917,44,32,0,5,3447,1681,44,32,69,2,3447,-350,44,32,171,5,3424,-1130,44,32,6,17,3376,488,44,32,69,15,3376,-279,44,32,75,15,3353,1221,44,32,168,5,3294,429,44,32,156,3,3235,-2063,44,32,90,7,3223,-67,44,32,162,5,3199,1138,44,32,165,15,3176,1988,44,32,150,12,3176,1788,44,32,63,9,3140,2012,44,32,60,12,3093,1445,44,32,165,0,3093,-1957,44,32,81,0,3069,-528,44,32,177,17,3046,1492,44,32,72,0,3034,-2417,44,32,177,17,3022,1551,44,32,72,5,3010,-2004,44,32,75,5,3010,-2205,44,32,81,19,2963,453,44,32,153,15,2963,-1721,44,32,171,17,2963,-2051,44,32,165,12,2951,1173,44,32,78,17,2951,654,44,32,63,2,2951,-929,44,32,168,10,2904,-717,44,32,87,17,2904,-2453,44,32,177,11,2868,2414,44,32,162,0,2833,1929,44,32,63,5,2833,866,44,32,78,0,2821,-2276,44,32,0,2,2821,-2477,44,32,177,11,2809,370,44,32,153,15,2809,-138,44,32,63,4,2786,1114,44,32,78,5,2750,-2299,44,32,84,5,2750,-2831,44,32,9,6,2738,1516,44,32,69,5,2727,-468,44,32,168,0,2727,-799,44,32,171,10,2715,1977,44,32,57,1,2703,-1543,44,32,99,11,2703,-2760,44,32,6,17,2691,-2571,44,32,96,17,2668,2579,44,32,156,0,2656,-1910,44,32,78,15,2644,642,44,32,159,0,2620,-374,44,32,168,11,2620,-717,44,32,87,15,2609,2744,44,32,150,0,2597,-2606,44,32,0,17,2561,-2063,44,32,165,0,2526,28,44,32,69,0,2526,-1791,44,32,0,15,2502,2024,44,32,144,19,2502,1681,44,32,69,0,2455,-976,44,32,90,10,2443,-1425,44,32,87,7,2420,-1910,44,32,87,0,2396,-2299,44,32,81,14,2384,-2240,44,32,78,15,2360,-1449,44,32,87,15,2325,-1850,44,32,174,0,2313,-1496,44,32,87,4,2242,-3114,44,32,156,14,2219,-2961,44,32,159,5,2195,-1213,44,32,165,9,2183,-622,44,32,78,10,2171,-2689,44,32,168,5,2160,-2925,44,32,153,7,2148,3146,44,32,150,12,2148,-1224,44,32,162,9,2136,-1437,44,32,165,14,2112,-1071,44,32,162,11,2089,-2288,44,32,3,5,2077,-2087,44,32,93,17,2065,3134,44,32,147,15,2006,-2914,44,32,60,7,1994,-2488,44,32,0,17,1923,-2760,44,32,69,10,1888,3311,44,32,144,0,1864,1764,44,32,162,12,1805,63,44,32,156,18,1782,2591,44,32,60,14,1782,-1567,44,32,78,3,1770,2154,44,32,54,10,1758,2296,44,32,54,5,1746,2496,44,32,60,10,1746,-1850,44,32,69,7,1723,-1709,44,32,165,4,1723,-2382,44,32,90,0,1711,725,44,32,168,2,1652,-2028,44,32,159,10,1628,-279,44,32,72,9,1628,-2429,44,32,84,4,1616,559,44,32,171,10,1616,288,44,32,63,0,1616,-1295,44,32,165,17,1569,2567,44,32,153,15,1557,99,44,32,69,0,1545,701,44,32,81,12,1534,-421,44,32,72,18,1534,-1319,44,32,69,0,1498,-2217,44,32,0,17,1463,-2784,44,32,30,17,1439,2425,44,32,60,5,1427,3418,44,32,60,15,1416,2319,44,32,150,17,1404,2236,44,32,57,5,1404,-2949,44,32,66,7,1392,-705,44,32,156,1,1380,2981,44,32,159,5,1380,-126,44,32,162,15,1368,4,44,32,69,9,1345,63,44,32,69,9,1333,-43,44,32,159,14,1309,-528,44,32,69,15,1309,-929,44,32,63,5,1297,-976,44,32,153,0,1286,-43,44,32,69,10,1286,-669,44,32,72,17,1286,-2654,44,32,159,17,1262,-3032,44,32,147,7,1250,819,44,32,87,11,1250,547,44,32,171,5,1250,-2760,44,32,51,0,1215,-811,44,32,153,5,1191,-291,44,32,162,0,1144,-3150,44,32,138,17,1132,-90,44,32,72,10,1120,1646,44,32,60,2,1108,-3091,44,32,48,17,1085,-2583,44,32,75,14,1073,3630,44,32,84,2,1049,63,44,32,156,2,1049,-2394,44,32,78,7,1038,-2335,44,32,81,7,1026,-1071,44,32,156,17,1014,3618,44,32,174,2,1002,-835,44,32,78,5,978,2744,44,32,66,5,967,-1142,44,32,162,3,955,-2866,44,32,147,17,943,-1484,44,32,6,18,931,264,44,32,159,9,908,-197,44,32,165,9,908,-2701,44,32,150,16,896,-1638,44,32,177,4,872,240,44,32,162,9,872,-1402,44,32,177,10,849,3052,44,32,165,5,849,2532,44,32,156,15,849,1563,44,32,177,14,849,-2217,44,32,171,15,813,3453,44,32,72,17,813,2874,44,32,150,10,801,3831,44,32,168,5,801,2815,44,32,147,2,789,2083,44,32,165,5,778,1693,44,32,81,5,766,-1024,44,32,75,12,766,-1343,44,32,84,17,754,3819,44,32,174,7,754,3571,44,32,87,2,754,-787,44,32,81,10,742,1173,44,32,15,0,730,-1827,44,32,174,5,695,-882,44,32,165,5,695,-1484,44,32,171,0,683,-3055,44,32,150,4,671,-2477,44,32,6,17,636,-2075,44,32,84,10,612,-1721,44,32,168,15,600,1445,44,32,129,5,589,3370,44,32,168,5,577,-693,44,32,165,2,565,3512,44,32,177,2,530,2036,44,32,90,7,518,3748,44,32,93,7,494,-2063,44,32,81,11,482,2024,44,32,3,7,482,-1142,44,32,168,7,482,-1850,44,32,174,11,471,1362,44,32,33,12,459,-2358,44,32,84,7,447,3441,44,32,81,9,435,2083,44,32,96,0,435,-2665,44,32,162,11,423,3595,44,32,96,2,412,-2051,44,32,168,7,400,-1484,44,32,171,7,388,2107,44,32,96,17,388,-2370,44,32,174,7,376,-2866,44,32,150,11,341,-1071,44,32,87,9,329,1292,44,32,33,10,329,-799,44,32,75,15,293,3689,44,32,9,10,293,1764,44,32,129,5,293,-528,44,32,162,2,282,-2252,44,32,78,5,246,2473,44,32,15,14,234,-2606,44,32,162,7,234,-2748,44,32,63,17,234,-3150,44,32,63,11,223,3052,44,32,84,11,211,3772,44,32,99,17,211,1965,44,32,3,17,199,2567,44,32,12,17,163,3453,44,32,90,11,163,-2630,44,32,162,7,152,2177,44,32,90,17,140,3512,44,32,96,10,140,-1260,44,32,174,7,140,-1543,44,32,87,10,128,1882,44,32,105,15,104,-2288,44,32,75,0,81,-2760,44,32,66,17,69,-1295,44,32,177,19,57,-2087,44,32,168,7,57,-2335,44,32,78,13,45,-2004,44,32,162,17,22,-1827,44,32,162,7,10,2307,44,32,177,17,-14,-1437,44,32,87,9,-61,-1165,44,32,87,17,-73,3489,44,32,12,5,-108,3241,44,32,87,11,-108,1540,44,32,150,14,-179,3819,44,32,12,11,-179,3229,44,32,84,0,-215,3028,44,32,0,0,-226,3571,44,32,99,7,-238,2815,44,32,3,0,-238,2579,44,32,174,0,-250,2402,44,32,3,11,-250,2177,44,32,165,7,-250,-2618,44,32,84,2,-274,-2016,44,32,75,17,-285,-917,44,32,174,14,-297,3607,44,32,102,17,-309,3300,44,32,87,11,-309,2603,44,32,87,0,-309,-1650,44,32,81,0,-321,1492,44,32,168,17,-321,-1130,44,32,84,9,-344,1988,44,32,168,9,-356,2709,44,32,0,10,-368,-1721,44,32,81,10,-392,-1543,44,32,171,7,-392,-2370,44,32,177,7,-404,-2524,44,32,177,7,-415,-953,44,32,171,13,-427,-1059,44,32,81,1,-439,3252,44,32,177,10,-451,2922,44,32,177,15,-486,1481,44,32,174,0,-498,2792,44,32,87,14,-498,-988,44,32,171,18,-510,-1508,44,32,81,17,-533,1658,44,32,93,18,-557,-3020,44,32,168,7,-569,-1e3,44,32,168,15,-581,3158,44,32,3,11,-604,1929,44,32,87,0,-628,3311,44,32,99,15,-640,3241,44,32,99,11,-640,1445,44,32,177,3,-652,-1165,44,32,171,2,-652,-2099,44,32,171,5,-663,3760,44,32,108,1,-687,3571,44,32,12,15,-687,2697,44,32,174,0,-699,-1118,44,32,171,0,-711,-1260,44,32,81,17,-722,2296,44,32,87,5,-722,1599,44,32,3,3,-734,1894,44,32,90,15,-746,-2370,44,32,165,14,-793,1351,44,32,90,3,-829,-1236,44,32,78,4,-841,-3020,44,32,78,17,-876,-2784,44,32,165,15,-900,2047,44,32,87,2,-900,-1532,44,32,171,1,-911,3382,44,32,174,15,-911,2756,44,32,90,14,-911,2603,44,32,174,2,-911,2189,44,32,174,18,-911,-2725,44,32,162,2,-923,2449,44,32,171,15,-947,-1343,44,32,165,3,-970,-516,44,32,132,13,-970,-1803,44,32,171,0,-982,-2099,44,32,165,1,-994,2685,44,32,75,11,-994,1847,44,32,0,12,-994,1670,44,32,0,0,-1006,-1933,44,32,78,1,-1018,-2866,44,32,168,2,-1041,-1378,44,32,75,11,-1041,-2406,44,32,75,18,-1053,2485,44,32,66,19,-1065,-1283,44,32,69,5,-1065,-1626,44,32,168,14,-1065,-2583,44,32,72,13,-1136,-1756,44,32,78,10,-1159,3146,44,32,81,7,-1171,2520,44,32,63,11,-1183,1055,44,32,141,2,-1195,-2146,44,32,165,7,-1207,1729,44,32,165,5,-1207,1622,44,32,75,5,-1219,3217,44,32,171,11,-1219,618,44,32,15,2,-1230,2886,44,32,168,0,-1230,2378,44,32,168,0,-1230,-3150,44,32,171,0,-1254,-2949,44,32,81,0,-1266,-2807,44,32,78,9,-1289,-1496,44,32,153,15,-1313,-634,44,32,93,0,-1325,3205,44,32,78,10,-1325,1528,44,32,174,2,-1325,-2158,44,32,81,7,-1337,2366,44,32,78,15,-1337,1398,44,32,84,10,-1348,-799,44,32,6,7,-1384,3063,44,32,171,7,-1384,-2146,44,32,174,17,-1396,-2087,44,32,84,10,-1408,-2595,44,32,165,18,-1419,2473,44,32,75,0,-1419,1162,44,32,69,2,-1419,-728,44,32,96,11,-1431,-1236,44,32,102,18,-1443,1244,44,32,159,2,-1455,252,44,32,123,12,-1467,-669,44,32,93,5,-1478,-1732,44,32,120,5,-1478,-2075,44,32,84,0,-1490,2260,44,32,78,14,-1490,2024,44,32,165,9,-1490,1114,44,32,69,6,-1502,-1874,44,32,177,2,-1514,358,44,32,30,12,-1526,-1496,44,32,48,18,-1561,-2630,44,32,72,18,-1573,1150,44,32,66,16,-1573,-2347,44,32,171,11,-1597,2213,44,32,75,2,-1597,-811,44,32,93,0,-1597,-1307,44,32,165,9,-1597,-1520,44,32,156,5,-1597,-2654,44,32,72,17,-1597,-2984,44,32,177,1,-1608,-941,44,32,90,0,-1632,-2063,44,32,0,19,-1644,-2984,44,32,177,1,-1667,2047,44,32,156,0,-1667,1906,44,32,159,17,-1691,937,44,32,21,12,-1691,-2713,44,32,162,11,-1703,2095,44,32,57,0,-1726,3524,44,32,78,0,-1738,2827,44,32,78,10,-1750,1705,44,32,69,17,-1750,1421,44,32,153,9,-1786,3394,44,32,162,11,-1786,16,44,32,111,10,-1809,2095,44,32,54,7,-1809,1870,44,32,156,17,-1809,748,44,32,18,12,-1821,-3150,44,32,171,17,-1833,984,44,32,105,18,-1856,-1142,44,32,177,7,-1868,-2051,44,32,156,5,-1892,2780,44,32,75,5,-1892,2107,44,32,147,12,-1904,-185,44,32,171,0,-1904,-1850,44,32,153,2,-1975,-161,44,32,81,0,-1975,-1154,44,32,84,7,-1986,1894,44,32,156,17,-1998,2343,44,32,156,2,-2010,-1354,44,32,69,0,-2022,-3150,44,32,72,11,-2045,2839,44,32,75,5,-2069,-1083,44,32,84,4,-2081,2969,44,32,165,17,-2081,1752,44,32,72,7,-2081,-3055,44,32,159,11,-2128,-1992,44,32,159,15,-2175,-433,44,32,75,17,-2187,1941,44,32,72,10,-2187,217,44,32,81,2,-2199,-1154,44,32,90,11,-2211,-1532,44,32,174,17,-2246,1445,44,32,81,11,-2258,-1839,44,32,162,7,-2341,-2063,44,32,159,2,-2353,-1520,44,32,84,9,-2364,618,44,32,162,10,-2364,-1295,44,32,87,9,-2364,-1354,44,32,87,19,-2471,2473,44,32,144,1,-2471,854,44,32,66,15,-2482,-1118,44,32,174,2,-2494,2555,44,32,54,14,-2494,-752,44,32,171,7,-2506,1197,44,32,141,0,-2530,1740,44,32,171,0,-2530,-2606,44,32,75,17,-2530,-3008,44,32,72,7,-2553,-2276,44,32,156,15,-2565,16,44,32,81,2,-2565,-2890,44,32,171,7,-2589,949,44,32,81,15,-2601,1929,44,32,72,5,-2601,1717,44,32,162,7,-2601,358,44,32,78,9,-2601,-929,44,32,174,7,-2601,-1154,44,32,174,0,-2601,-1532,44,32,177,7,-2601,-2689,44,32,81,7,-2612,2390,44,32,54,13,-2648,1776,44,32,162,17,-2648,99,44,32,78,17,-2648,-1697,44,32,177,14,-2719,-1803,44,32,78,14,-2742,-728,44,32,177,10,-2742,-2571,44,32,78,0,-2754,2425,44,32,54,17,-2754,665,44,32,144,7,3849,701,44,32,87,11,3471,1292,44,32,153,17,3412,736,44,32,60,14,3246,406,44,32,156,3,2916,-173,44,32,60,2,2715,701,44,32,162,5,1900,-646,44,32,159,7,1770,760,44,32,168,0,1368,2520,44,32,63,0,1274,3370,44,32,69,0,1026,3040,44,32,162,12,990,2142,44,32,54,10,978,-1910,44,32,78,15,671,-1567,44,32,81,7,660,-2807,44,32,60,7,329,-2642,44,32,69,7,-155,3477,44,32,99,0,-711,-2890,44,32,72,2,-1100,2614,44,32,150,15,-1278,630,44,32,18,2,-1360,1197,44,32,159,2,-1419,2662,44,32,81,17,-1585,819,44,32,144,15,-1597,1197,44,32,66,16,-2010,1847,44,32,69,7,-2081,1032,44,32,150,15,-2116,854,44,32,60,14,-2660,2154,44,32,63,15,2597,2154,44,32,150,15,2538,547,44,32,69,7,2526,-386,44,32,78,17,2443,701,44,32,162,0,2148,2969,44,32,66,5,2136,-3032,44,32,60,0,1864,99,44,32,153,12,1439,925,44,32,78,11,1156,-2571,44,32,75,2,1097,-31,44,32,72,10,423,-2158,44,32,168,7,-155,1504,44,32,153,9,-356,1327,44,32,75,5,-746,2083,44,32,177,15,-959,2177,44,32,84,1,-1112,-669,44,32,66,18,-1266,3217,44,32,81,17,-1644,1303,44,32,66,18,-1774,-2606,44,32,165,7,3305,-421,44,32,78,17,3305,-504,44,32,171,0,3246,-1850,44,32,177,15,2927,-279,44,32,156,11,2857,583,44,32,153,12,2821,1351,44,32,75,0,2821,-1366,44,32,3,18,2774,110,44,32,156,18,2313,3170,44,32,150,4,1427,-1024,44,32,66,0,1215,2544,44,32,60,0,1085,2213,44,32,57,17,978,-1543,44,32,9,12,860,1634,44,32,84,17,754,1445,44,32,105,5,494,-776,44,32,162,2,-2,1882,44,32,0,15,-2,1528,44,32,147,5,-85,1965,44,32,90,9,-616,2473,44,32,171,17,-1018,3500,44,32,165,17,-1278,-327,44,32,63,14,-1325,-1980,44,32,84,10,-2447,-2110,44,32,153,15,2975,1929,44,32,66,0,2597,-646,44,32,174,0,1616,-1059,44,32,69,12,1215,1788,44,32,144,0,1120,-2417,44,32,75,17,482,3122,44,32,75,7,400,-2240,44,32,171,15,69,3441,44,32,93,15,-640,-1850,44,32,81,17,-852,-2654,44,32,66,9,-1561,2626,44,32,84,17,-2482,1398,44,32,66,14,-2754,2296,44,32,60,10,3329,-1850,44,32,0,2,2821,1303,44,32,168,10,2549,1788,44,32,66,14,990,3512,44,32,78,10,931,1339,44,32,48,19,282,-1732,44,32,87,11,-215,-1543,44,32,177,17,-474,1268,44,32,174,5,-793,-2760,44,32,66,15,-1006,-1614,44,32,168,14,-1301,3075,44,32,177,7,-2305,-516,44,32,168,0,1758,-2429,44,32,3,10,1746,2839,44,32,57,0,1179,-2689,44,32,63,0,-533,3536,44,32,12,11,-1136,-787,44,32,165,2,-1620,2768,44,32,78,11,-2742,-1260,44,32,84,14,3223,1610,44,32,69,7,860,-90,44,32,69,14,530,1965,44,32,3,9,-1880,-1685,44,32,150,0,2821,2331,44,32,72,0,2549,-1165,44,32,174,2,919,-2075,44,32,174,15,-439,-1354,44,32,81,11,2372,-1602,44,32,0,10,1675,323,44,32,66,5,459,3300,44,32,165,17,-1443,3323,44,32,159,10,-1537,2863,44,32,168,10,1049,4,44,32,69,2,-2471,-2819,44,32,171,7],qr=[2222,1253,56,2257,2029,56,2178,2186,56,2311,1843,56,2408,1380,51,2751,960,50,2736,-2016,50,-1478,-938,50,2724,839,50,1956,1885,49,-592,-1346,48,2051,1852,48,2299,2257,46,1791,1064,45,3247,2115,45,-1490,-806,45,2e3,1108,44,2370,1651,43,1953,771,42,1862,751,41,2127,1264,41,2039,1185,41,-1115,1185,40,2237,1707,40,2263,1935,39,512,-1703,38,964,1064,38,2390,1755,38,4,1766,38,2024,683,37,1936,1967,37,2387,1923,36,-2680,2345,36,2169,1891,35,2458,1309,34,2154,2071,34,1944,662,33,-589,3013,32,1749,163,32,2003,866,32,2296,2124,32,1280,2776,32,28,-1511,32,2263,1640,32,2432,1699,32,-1130,1256,31,72,1775,31,3636,585,31,1374,452,30,2290,1200,30,2169,1997,30,2210,2103,30,1304,379,30,2181,1176,30,2251,1335,30,1820,845,29,2299,1288,29,2024,1778,29,2414,1858,29,-687,2339,28,54,-1458,27,1752,875,27,2656,884,27,2184,1808,27,2021,1935,27,66,3311,27,-1452,-865,26,-1177,1158,26,2169,1634,26,2189,2298,26,967,2428,26,2187,-1411,25,-1841,-463,25,-1732,1321,25,2340,2017,25,3261,-2193,25,911,2407,25,1330,325,25,2316,2186,25,2727,1037,24,2045,1253,24,2228,2254,24,1339,-1308,24,-1968,-312,24,2077,1778,24,456,2419,24,-1422,-800,24,2101,2047,24,-625,-3047,23,1953,606,23,-1608,1090,23,2210,1766,23,2181,1947,23,-2305,-2571,22,1336,-1257,22,13,3305,22,-1933,-274,22,2337,1120,22,13,3373,22,-1180,1205,21,3421,-262,21,-1079,1241,21,2405,2177,21,-2311,-2527,21,2116,-1399,21,2145,-1352,21,-1954,-1346,21,1941,833,21,-1679,1182,21,2458,1899,21,1868,860,21,2694,910,21,1563,1111,19,-1626,1129,19,2299,1474,19,232,1693,19,2396,1976,19,412,2443,19,1605,-2256,19,3421,-307,19,2290,1530,19,1395,2747,19,1770,819,19,1758,943,19,2116,1764,19,199,3187,19,1005,-3079,18,1566,-2279,18,2181,-1367,18,2228,1170,18,2012,1979,18,1005,-2439,18,1693,104,18,1115,379,18,1906,591,18,1679,783,18,424,999,18,2251,1589,18,444,1846,18,-539,3001,18,2042,-2524,17,822,-936,17,-1995,-345,17,2048,739,17,1779,910,17,-1079,1126,17,2355,1202,17,-1673,1380,17,2343,1719,17,2142,1935,17,2107,1991,17,2340,2100,17,1312,-1337,17,2547,-236,17,1936,568,17,2125,1205,17,-1543,1545,17,2122,1725,17,-1068,1882,17,2381,2009,17,-648,-2920,16,999,-2406,16,994,-2377,16,3241,-2229,16,2777,-2078,16,1829,801,16,1941,972,16,-1646,1084,16,2452,1752,16,2346,2159,16,-1227,3255,16,3211,-2217,15,-1475,-1012,15,2006,633,15,2644,830,15,-1646,1170,15,2328,1226,15,2299,1335,15,2231,2292,15,1614,-2223,15,3205,-2188,15,3453,-309,15,1962,709,15,1714,807,15,1909,966,15,-1053,1191,15,2095,1908,15,2426,1961,15,-223,2230,15,843,2584,15,-634,3030,15,-610,3057,15,181,3246,15,155,3730,15];function Uc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=a;let h=0;for(let m=0;m<i.length;++m){let d=i[m],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let c in d.attributes){if(!n.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+c+'" attribute exists among all geometries, or in none of them.'),null;r[c]===void 0&&(r[c]=[]),r[c].push(d.attributes[c]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let c in d.morphAttributes){if(!s.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[c].length!==i[0].morphAttributes[c].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have the same number of morph targets for the "'+c+'" morph attribute.'),null;o[c]===void 0&&(o[c]=[]),o[c].push(d.morphAttributes[c]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of morph attributes."),null;if(t){let c;if(e)c=d.index.count;else if(d.attributes.position!==void 0)c=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,c,m),h+=c}}if(e){let m=0,d=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let c=0;c<u.count;++c)d.push(u.getX(c)+m);m+=i[f].attributes.position.count}l.setIndex(d)}for(let m in r){let d=fu(r[m]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;l.setAttribute(m,d)}for(let m in o){let d=o[m][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[m]=[];for(let f=0;f<d;++f){let u=[];for(let _=0;_<o[m].length;++_)u.push(o[m][_][f]);let c=fu(u);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;l.morphAttributes[m].push(c)}}}return l}function fu(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let m=i[h];if(t===void 0&&(t=m.array.constructor),t!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=m.itemSize),e!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=m.normalized),n!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=m.gpuType),s!==m.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=m.count*e}let o=new t(r),a=new wn(o,e,n),l=0;for(let h=0;h<i.length;++h){let m=i[h];if(m.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=m.count;f<u;f++)for(let c=0;c<e;c++){let _=m.getComponent(f,c);a.setComponent(f+d,c,_)}}else o.set(m.array,l);l+=m.count*e}return s!==void 0&&(a.gpuType=s),a}var du={type:"change"},Oc={type:"start"},mu={type:"end"},tl=new As,pu=new Tn,Jm=Math.cos(70*dn.DEG2RAD),Ke=new H,Mn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fc=1e-6,el=class extends Dr{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Di.ROTATE,MIDDLE:Di.DOLLY,RIGHT:Di.PAN},this.touches={ONE:Ni.ROTATE,TWO:Ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new An,this._lastTargetPosition=new H,this._quat=new An().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Us,this._sphericalDelta=new Us,this._scale=1,this._panOffset=new H,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new H,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$m.bind(this),this._onPointerDown=Km.bind(this),this._onPointerUp=jm.bind(this),this._onContextMenu=r3.bind(this),this._onMouseWheel=e3.bind(this),this._onKeyDown=n3.bind(this),this._onTouchStart=i3.bind(this),this._onTouchMove=s3.bind(this),this._onMouseDown=Qm.bind(this),this._onMouseMove=t3.bind(this),this._interceptControlDown=o3.bind(this),this._interceptControlUp=a3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=we.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(du),this.update(),this.state=we.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ke.copy(e).sub(this.target),Ke.applyQuaternion(this._quat),this._spherical.setFromVector3(Ke),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ke.setFromSpherical(this._spherical),Ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ke.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new H(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=Ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(tl.origin.copy(this.object.position),tl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tl.direction))<Jm?this.object.lookAt(this.target):(pu.setFromNormalAndCoplanarPoint(this.object.up,this.target),tl.intersectPlane(pu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fc||this._lastTargetPosition.distanceToSquared(this.target)>Fc?(this.dispatchEvent(du),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mn/60*this.autoRotateSpeed*t:Mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ke.setFromMatrixColumn(e,0),Ke.multiplyScalar(-t),this._panOffset.add(Ke)}_panUp(t,e){this.screenSpacePanning===!0?Ke.setFromMatrixColumn(e,1):(Ke.setFromMatrixColumn(e,0),Ke.crossVectors(this.object.up,Ke)),Ke.multiplyScalar(t),this._panOffset.add(Ke)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ke.copy(s).sub(this.target);let r=Ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Km(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $m(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function jm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mu),this.state=we.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Qm(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=we.DOLLY;break;case Di.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}break;case Di.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Oc)}function t3(i){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function e3(i){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(i.preventDefault(),this.dispatchEvent(Oc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(mu))}function n3(i){this.enabled!==!1&&this._handleKeyDown(i)}function i3(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ni.ROTATE:if(this.enableRotate===!1){this.state=we.NONE;break}this._handleTouchStartRotate(i),this.state=we.TOUCH_ROTATE;break;case Ni.PAN:if(this.enablePan===!1){this.state=we.NONE;break}this._handleTouchStartPan(i),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case Ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=we.TOUCH_DOLLY_PAN;break;case Ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Oc)}function s3(i){switch(this._trackPointer(i),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=we.NONE}}function r3(i){this.enabled!==!1&&i.preventDefault()}function o3(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function a3(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var al=7,ut=()=>(al=al*16807%2147483647)/2147483647;function ge(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new mr(s);return r.colorSpace=un,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Ai,r.repeat.set(...Array.isArray(n)?n:[n,n])),r}var Ne=(i,t,e,n)=>ge(512,512,(s,r,o)=>{s.fillStyle=i,s.fillRect(0,0,r,o);for(let a=0;a<6e3;a++){let l=ut();s.fillStyle=`rgba(${l>.5?"255,255,255":t},${.02+ut()*.05})`;let h=1+ut()*3;s.fillRect(ut()*r,ut()*o,h,h)}for(let a=0;a<e;a++){let l=ut()*r,h=ut()*o,m=30+ut()*120,d=s.createLinearGradient(0,h,0,h+m);d.addColorStop(0,`rgba(${t},.13)`),d.addColorStop(1,`rgba(${t},0)`),s.fillStyle=d,s.fillRect(l,h,1+ut()*4,m)}},n),Y=(i,t={})=>new Be({color:i,roughness:.9,...t}),l3={plaster:["plaster",2.4,.95,.004,.5],paint:["plaster",2.4,1.1,.004,.3],stone:["stone",1.8,.9,.003,.22],asphalt:["asphalt",4,1,.006,0],sand:["sand",3.4,.75,.007,0],laterite:["laterite",3,.7,.009,0],concrete:["concrete",3,.8,.003,0],roof:["roof",3.2,.75,.004,0],metal:["metal",1.6,.8,.002,0],wood:["wood",1.2,1,.003,0],bark:["bark",1.3,1.3,.012,0],palm:["palm",1.4,1.2,.008,0]},wu=()=>null;function Xn(i,t){let[e,n,s,r,o]=l3[t],a={value:wu(e)},l={value:[1/n,s,r,o]};return i.userData.skin=t,i.customProgramCacheKey=()=>"skin",i.onBeforeCompile=h=>{h.uniforms.skinMap=a,h.uniforms.skinSet=l,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt; varying vec3 vOut;`).replace("#include <project_vertex>",`#include <project_vertex>
      vec4 sAt = vec4(transformed, 1.); vec3 sOut = objectNormal;
      #ifdef USE_INSTANCING
        sAt = instanceMatrix * sAt; sOut = mat3(instanceMatrix) * sOut;
      #endif
      vAt = (modelMatrix * sAt).xyz; vOut = mat3(modelMatrix) * sOut;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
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
        normal = normalize(abs(k) * normal - sign(k) * (dFdx(skinHigh) * u + dFdy(skinHigh) * v) * skinSet[2] * 5.); }`)},i}var He=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)},c3=()=>ge(512,256,(i,t,e)=>{i.fillStyle="#23401a",i.fillRect(0,0,t,e);for(let n=0;n<5200;n++){let s=He(n)*t,r=He(n+.3)*e;i.fillStyle=["#3d6b25","#4f8330","#2f5720","#679a3c","#82ad4a"][Math.floor(He(n+.6)*(r<e*.3?5:4))],i.beginPath(),i.ellipse(s,r,5,2.6,He(n+.9)*3.14,0,7),i.fill()}i.fillStyle="#d3271f";for(let n=0;n<26;n++)i.beginPath(),i.arc(He(n+70.2)*t,He(n+80.4)*e,3.6,0,7),i.fill()},1),gu=(i,t)=>ge(512,512,(e,n)=>{e.fillStyle=i,e.fillRect(0,0,n,n);for(let s=0;s<8;s++)for(let r=0;r<4;r++)e.fillStyle=`rgba(${He(r+s*9.1)>.5?"255,250,240":"70,58,48"},${He(r*3+s)*.1})`,e.fillRect(r*128+s%2*64,s*64,128,64);e.strokeStyle=t,e.lineWidth=2.5;for(let s=0;s<8;s++){e.beginPath(),e.moveTo(0,s*64),e.lineTo(n,s*64);for(let r=0;r<5;r++)e.moveTo(r*128+s%2*64,s*64),e.lineTo(r*128+s%2*64,s*64+64);e.stroke()}},.2),h3=()=>ge(1024,128,(i,t,e)=>{i.fillStyle="#b89d74",i.fillRect(0,0,t,e);for(let n=0;n<2600;n++)i.fillStyle=["rgba(116,84,48,.32)","rgba(224,204,168,.32)","rgba(150,116,74,.35)"][n%3],i.beginPath(),i.ellipse(He(n)*t,He(n+.4)*e,3+He(n+.7)*11,2+He(n+.2)*3,.7+He(n+.5)*.5,0,7),i.fill();i.strokeStyle="rgba(84,62,38,.5)",i.lineWidth=1.5;for(let n=0;n<18;n++)i.beginPath(),i.moveTo(n*t/18,0),i.lineTo(n*t/18,e),i.stroke()}),u3=()=>ge(1024,256,(i,t,e)=>{i.fillStyle="#837b7b",i.fillRect(0,0,t,e);for(let n=0;n<48;n++)for(let s=0;s<7;s++)i.fillStyle=`rgba(${He(n+s*5.3)>.5?"200,190,188":"30,26,28"},${He(n*2.7+s)*.08})`,i.fillRect(n*t/48,s*e/7,t/48,e/7);i.strokeStyle="rgba(40,34,36,.3)",i.lineWidth=2;for(let n=0;n<48;n++)i.beginPath(),i.moveTo(n*t/48,0),i.lineTo(n*t/48,e),i.stroke()}),qn={},f3=()=>{Object.assign(qn,{white:Y("#ffffff",{map:Ne("#f3f3f1","120,120,115",70,.12)}),plainWhite:Y("#f1f1ef"),whitewash:Y("#f1f1ef"),green:Y("#0a8162"),aqua:Y("#4dbfae"),olive:Y("#8d864d"),deep:Y("#0a6b52"),blue:Y("#426a79"),ceiling:Y("#aab2b3"),slot:Y("#46575a"),glass:Y("#3d4d55",{roughness:.25}),wood:Y("#5a4030"),bronze:Y("#8a6532",{metalness:.25,roughness:.5}),dome:Y("#a17f4a",{metalness:.22,roughness:.55}),iron:Y("#23302c",{roughness:.6}),gold:Y("#e0a32e",{metalness:.3,roughness:.32,emissive:"#6a4000",emissiveIntensity:.28}),blueRoof:Y("#3f6a8c",{roughness:.6}),redRoof:Y("#8e4430",{roughness:.8}),rust:Y("#8a4a2c"),slab:Y("#a39c8c",{map:Ne("#ffffff","70,80,50",60,.12)}),tealRoof:Y("#76a283"),greyRoof:Y("#8d969c"),beigeRoof:Y("#b59b77"),yellow:Y("#dfc684"),cream:Y("#e3cda6"),brick:Y("#a5603c"),panel:Y("#cf9a68"),grey:Y("#6d615d",{roughness:.6}),copper:Y("#d08a5c",{roughness:.55}),dark:Y("#241e1b"),road:Y("#ffffff",{map:Ne("#94877d","60,55,50",0,.04)}),earth:Y("#ffffff",{map:Ne("#bf8c68","115,65,40",0,.03)}),forecourt:Y("#ffffff",{map:Ne("#b18d7b","95,65,50",0,.045)}),sand:Y("#ffffff",{map:Ne("#cbb192","120,95,70",0,.03)}),lime:Y("#b9c596",{map:Ne("#ffffff","70,80,50",40,.14)}),concrete:Y("#ffffff",{map:Ne("#cfc4b2","110,100,85",30,.06)}),path:Y("#b9b3a2"),leaf:Y("#4c7a35"),trim:Y("#e9d6b0"),hedge:Y("#ffffff",{map:c3()}),court:Y("#ffffff",{map:gu("#c2b199","#ae9d86")}),pink:Y("#ffffff",{map:gu("#c8a596","#b89384")}),granite:Y("#ffffff",{roughness:.45,map:h3()}),lead:Y("#ffffff",{roughness:.55,map:u3()}),trunk:Y("#6f5440"),earth2:Y("#ffffff",{map:Ne("#b08a68","95,60,40",0,.05)}),paving:Y("#ffffff",{map:Ne("#b7a48a","90,75,60",0,.2)}),pavers:Y("#f0dfc4",{map:ge(512,512,(i,t,e)=>{i.fillStyle="#8b8073",i.fillRect(0,0,t,e);for(let n=0;n<16;n++)for(let s=-1;s<8;s++){let r=150+ut()*34;i.fillStyle=`rgb(${r+14},${r+2},${r-12})`,i.beginPath(),i.roundRect(s*64+n%2*32+2,n*32+2,60,28,5),i.fill()}},.5)}),redPavers:Y("#b56a58"),ground:Y("#ffffff",{map:Ne("#b98a66","110,60,35",0,.02)}),leaves:Y("#ffffff",{side:Re,alphaTest:.45,map:ge(256,256,(i,t,e)=>{for(let n=0;n<84;n++){let s=Math.sqrt(ut())*108,r=ut()*6.3,o=120+ut()*135;i.fillStyle=`rgb(${o},${o},${o*.9})`,i.save(),i.translate(128+Math.cos(r)*s,128+Math.sin(r)*s),i.rotate(ut()*6.3),i.beginPath(),i.moveTo(-20,0),i.quadraticCurveTo(0,-11,20,0),i.quadraticCurveTo(0,11,-20,0),i.fill(),i.restore()}})})}),Object.entries({plaster:["white","whitewash","cream","yellow","panel","trim"],paint:["green","deep","aqua","olive","blue"],stone:["brick","granite","pink","copper"],asphalt:["road"],sand:["earth","forecourt","earth2","sand"],laterite:["ground"],concrete:["court","concrete","path","slab","paving","pavers","redPavers"],roof:["blueRoof","redRoof","rust","tealRoof","beigeRoof"],metal:["iron"],wood:["wood"]}).forEach(([i,t])=>t.forEach(e=>Xn(qn[e],i)))},w=qn,K=(i,t,e,n=0,s=0,r=0,o=0)=>{let a=new sn(t,e);return a.position.set(n,s,r),a.rotation.y=o,a.castShadow=a.receiveShadow=!0,i.add(a),a},R=(i,t,e,n,s,r,o,a,l)=>K(i,new Yt(e,n,s),t,r,o+n/2,a,l),_i=(i,t,e,n,s,r,o=1)=>{let a=K(i,new ze(e,40,18,0,Math.PI*2,0,Math.PI/2),t,n,s,r);return a.scale.y=o,a},bt=(i,t,e,n)=>{let s=new dr(t,e,n.length),r=new en;return n.forEach(([o,a,l,h=1,m=h,d=h,f=0],u)=>{r.position.set(o,a,l),r.scale.set(h,m,d),r.rotation.y=f,r.updateMatrix(),s.setMatrixAt(u,r.matrix)}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s),s},ae=(i,t,e,n,s,r,o,a=0)=>{let l=K(i,new fi(t,e),n,s,r,o,a);return l.castShadow=!1,l},ne=(i,t)=>new ui(i,{depth:t,bevelEnabled:!1,curveSegments:6}),Xe=(i,t,e,n=1024,s=160)=>new Be({transparent:!0,roughness:.8,side:Re,depthWrite:!1,map:ge(n,s,r=>{r.font=t,r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.fillText(i,n/2,s/2,n*.97)})}),it=(i,t,e=0)=>[(i+.11*e-433)*.2953,(t-1.45*e-562)*.2953];function de(i,t,e){let n=new Gt,s=e[0]-t[0],r=e[1]-t[1];return n.position.set(t[0],0,t[1]),n.rotation.y=Math.atan2(-r,s),i.add(n),[n,Math.hypot(s,r)]}var ll=(i,t=Ft)=>{let e=new t;return i.forEach(([n,s],r)=>r?e.lineTo(n,-s):e.moveTo(n,-s)),e.closePath(),e};function on(i,t,e,n){let s=K(i,new Ie(ll(e)),t,0,n,0);return s.rotation.x=-Math.PI/2,s.castShadow=!1,s}function Oi(i,t,e,n,s,r=0){let o=ne(ll(n),s),a=K(i,o,[e,t],0,r,0);return a.rotation.x=-Math.PI/2,a}function Jc(i,t,e,n,s,r){let o=(t+e)/2,a=(e-t)/2,l=s+(r-s)*.5;i.lineTo(e,n),i.lineTo(e,s),i.quadraticCurveTo(e,l-(r-s)*.06,o+a*.66,l+(r-s)*.1),i.lineTo(o,r),i.lineTo(o-a*.66,l+(r-s)*.1),i.quadraticCurveTo(t,l-(r-s)*.06,t,s),i.lineTo(t,n)}var ol=(i,t,e,n,s=0)=>{let r=new De,o=s||-.2;return r.moveTo(i-t/2,o),r.lineTo(i+t/2,o),Jc(r,i-t/2,i+t/2,s+.1,e,n),r.closePath(),r};function Hs(i,t,e,n,s,r,o,a){let l=new De,h=i+(e-n)/2;l.moveTo(h,s||-.2),l.lineTo(h+(t-1)*e+n,s||-.2);for(let m=t-1;m>=0;m--)Jc(l,h+m*e,h+m*e+n,r,o,a);return l.closePath(),l}function Fn(i,t,e,n,s,r,o,a=w.white,l=w.green){e||=-.3;let h=new Ft;h.moveTo(0,e),h.lineTo(t,e),h.lineTo(t,n),h.lineTo(0,n),h.closePath(),h.holes=r;let m=ne(h,s),d=m.groups.pop();return m.addGroup(d.start,24,0),m.addGroup(d.start+24,d.count-24,1),K(i,m,[a,l],0,0,o)}function Pn(i,t,e,n,{pitch:s=.63,depth:r=.22,x:o=0,ry:a=0,horns:l=!1,m:h=w.white}={}){let m=Math.max(1,Math.round(t/s)),d=t/m,f=new Ft;f.moveTo(0,-.12),f.lineTo(t,-.12),f.lineTo(t,l?.46:0),l&&f.quadraticCurveTo(t-.1,.1,t-.35,0);for(let c=m-1;c>=0;c--){let _=d*(c+.5);l&&c===m-1||f.lineTo(_+d/2,0),f.quadraticCurveTo(_+.17,.06,_+.14,.24),f.lineTo(_+.14,.33),f.lineTo(_,.48),f.lineTo(_-.14,.33),f.lineTo(_-.14,.24),f.quadraticCurveTo(_-.17,.06,_-d/2,0)}return l&&(f.lineTo(.35,0),f.quadraticCurveTo(.1,.08,0,.46)),f.closePath(),K(i,ne(f,r),h,o,e,n,a)}function Kr(i,t,e,n,s,r,o,a,l,h=w.green){let m=new Ft,d=e*n,f=s+r;m.moveTo(t,s),m.lineTo(t+d,s),m.lineTo(t+d,f+o);for(let u=e;u>=0;u--){let c=t+u*n;u<e&&(m.lineTo(c+.42,f),m.quadraticCurveTo(c+.4,f+o*.75,c+.2,f+o*.8),m.lineTo(c+.17,f+o)),u>0&&(m.lineTo(c-.17,f+o),m.lineTo(c-.2,f+o*.8),m.quadraticCurveTo(c-.4,f+o*.75,c-.42,f))}m.closePath(),K(i,ne(m,a),h,0,0,l)}function Ws(i,t,e,n,s,r,o){let a=[],l=[],h=Math.round((n-.3)/.17);for(let m=0;m<e;m++){for(let d=0;d<h;d++)a.push([t+m*n+.15+(n-.3)*(d+.5)/h,s+r/2,o,.03,r,.03]);l.push([t+(m+.5)*n,s+r,o,n-.2,.05,.05],[t+(m+.5)*n,s+r+.17,o,n-.2,.035,.035])}bt(i,new Yt(1,1,1),w.plainWhite,[...a,...l])}var gi=(i,t,e,n,s,r,o=w.green)=>bt(i,new Ut(1,1,1,14),o,t.map(a=>[a,(e+n)/2,r,s,n-e,s])),ie=(i,t)=>Array.from({length:i},(e,n)=>t(n));function _u(i,t,e,n,{n:s,low:r,grille:o,hall:a,sign:l,open:h=0}){let[m,d]=de(i,t,e),f=d/s,u=f*.8,c=7.2;Fn(m,d,2.85,c,.3,[Hs(0,s,f,u,3.25,5,5.22,5.95)],-.3),Pn(m,d,c,-.26),Kr(m,0,s,f,3.25,.34,.32,.36,-.31),gi(m,ie(s+1,S=>Math.min(Math.max(S*f,.1),d-.1)),3.9,5.03,.125,-.15),Ws(m,0,s,f,3.59,.42,-.15),R(m,w.ceiling,d,.4,3.2,d/2,2.86,-1.9),R(m,w.ceiling,d,.2,n-.7,d/2,6.35,-n/2),h&&R(m,w.ceiling,d,.3,n-3.6,d/2,3,-n/2-1.5);let _=d-h*f;R(m,w.blue,_,4,.2,_/2,3,-2.9),h&&R(m,w.blue,.2,4,n-3,_,3,-n/2-1.4);for(let S=1;S<s-h;S+=3)R(m,S%2?w.wood:w.slot,.9,S%2?2.1:.7,.06,(S+.5)*f,S%2?3.35:5.1,-2.77);let g=new De,p=.28,x=r[r.length-1];g.moveTo(r[0][0]+p,-.2),g.lineTo(x[0]+x[1]-p,-.2);for(let S=r.length-1;S>=0;S--)Jc(g,r[S][0]+p,r[S][0]+r[S][1]-p,1.78,2.02,2.76);g.closePath(),Fn(m,d,0,2.95,.3,[g],-1.2),gi(m,r.slice(1).map(S=>S[0]),0,1.8,.15,-1.05),R(m,w.blue,d,2.95,.2,d/2,0,-4.3);for(let S=0;S<r.length;S+=2)R(m,w.slot,1.1,1.1,.06,r[S][0]+r[S][1]/2,1,-4.17);if(o){let[S,y]=r[r.length-1];bt(m,new Yt(1,1,1),w.plainWhite,[...ie(18,T=>[S+.35+T*(y-.7)/17,1.25,-1.05,.035,2.5,.035]),...ie(13,T=>[S+y/2,.1+T*.2,-1.05,y-.6,.035,.035])])}if(R(m,w.concrete,d-.3,.16,4.2,d/2,0,-2.2),r[0][0]>1){let S=r[0][0];R(m,w.blue,S+.1,2.9,.12,S/2,0,-1),R(m,w.wood,.95,2.05,.06,S*.62,0,-.92),R(m,w.glass,.7,.8,.06,S*.2,1.1,-.92)}l&&ae(m,3,.3,l,d*.79,3.05,.02);let v=new Gt;v.position.set(d,0,-n),v.rotation.y=Math.PI,m.add(v);let M=Math.round(d/3.3),b=d/M;if(Fn(v,d,0,c,.3,[...h?[]:[Hs(0,M,b,b*.86,0,1.85,2.05,2.75)],...h?[Hs(.15,h,f,u,3.6,5,5.22,5.95)]:[]],-.3),h&&(Ws(v,.15,h,f,3.6,.5,-.15),gi(v,ie(h,S=>.15+(S+1)*f),3.6,5.03,.12,-.15)),Pn(v,d,c,-.26),h?d3(v,d):(gi(v,ie(M-1,S=>(S+1)*b),0,1.9,.16,-.15),R(v,w.blue,d,2.9,.1,d/2,0,-2)),!h)for(let S=0;S<M;S++)R(v,w.wood,1.3,1.2,.08,(S+.5)*b,.95,-1.92),(S+.5)*b>h*f+.9&&R(v,w.glass,1.5,1.1,.1,(S+.5)*b,4.4,.01);a&&ae(v,7.5,.6,Xe(a,'700 96px "Instrument Sans",sans-serif',"#9c7a3c"),a.length>5?d-6:d/2,3.3,.03);for(let S of[.12,d-.12])R(m,w.white,.24,c-2.9,n-.4,S,2.9,-n/2),R(m,w.white,.24,2.95,n-1.4,S,0,-n/2-.5);return{g:m,L:d,H:c}}function d3(i,t){let e=t-7,n=5.9,s=1.35,r=18,o=3.3/n,a=3.4/n,l=[],h=Y("#c3c8c4"),m=(c,_,g,p=w.white)=>{let x=new Ft(c.map(v=>new mt(e+v[0],v[1])));if(g){let v=new De;v.absarc(e+g[0],g[1],g[2],0,Math.PI*2,!0),x.holes=[v]}K(i,ne(x,.16),p,0,0,_)};for(let c=0;c<r;c++){let _=e+(c+.5)*n/r;l.push([_,o*(c+.5)*n/r,.1+s/2,n/r,.2,s],[_,3.3+a*(c+.5)*n/r,.1+s/2,n/r,.2,s])}bt(i,new Yt(1,1,1),w.concrete,l),R(i,w.white,1.1,.2,s+.2,e+n+.5,3.15,.1+s/2),R(i,w.white,1.5,.2,s+.2,e-.7,3.2,.1+s/2);let d=.1+s;m([[-.5,0],[.4,0],[n,2.95],[n+1.05,2.95],[n+1.05,4.3],[n,4.3],[0,1],[-.5,1]],d),m([[-1.5,3.05],[.1,3.05],[n,6.35],[n+1.05,6.35],[n+1.05,7.75],[n,7.7],[0,4.3],[-1.5,4.3]],d);let f=d-.5;m([[.4,0],[n+1.05,0],[n+1.05,6.4],[n,6.4],[.3,3.2],[.3,.6]],f,[3.6,3.75,.55],h),R(i,w.slot,1.3,1.3,.04,e+3.6,3.1,f-.1),R(i,w.slot,.9,.95,.05,e+4.9,.9,f+.16),R(i,w.plainWhite,.04,.95,.07,e+4.9,.9,f+.17);let u=K(i,new We(.57,.06,8,40),Y("#2c8f7c"),e+3.6,3.75,f+.17);u.castShadow=!1,R(i,w.plainWhite,.85,2,.06,e-1.7,0,.02),bt(i,new Yt(1,1,1),w.slot,ie(21,c=>[e-2.2+c%7*.2,5.5+Math.floor(c/7)*.22,.02,.13,.14,.04])),R(i,w.white,2.2,.14,.5,e-1.2,6,.2)}var $r=(i,t,e,n,s,r,o)=>{let a=new Gt;for(let l of[-1,1]){let h=R(a,t,e,.08,n/2+.1,0,0,l*n/4);h.rotation.x=l*.09}a.position.set(s,r,o),i.add(a)};function p3(i){let[t,e]=de(i,it(655,531.7,7.4),it(626,666.7,7.4)),n=7.8,s=10,r=10.4,o=(e-r-.3)/s,a=7.9;Fn(t,e,2.52,a,.3,[Hs(r,s,o,o*.9,3,4.65,4.85,5.85)],-.3),Pn(t,e,a,-.26,{horns:!0}),Kr(t,r,s,o,3,.22,.2,.36,-.31),Ws(t,r,s,o,3.22,.55,-.15),gi(t,ie(s+1,h=>r+h*o),3.3,4.7,.13,-.15),R(t,w.blue,e-r,4,.2,(e+r)/2,2.8,-2.6),R(t,w.ceiling,e-r,.2,2.6,(e+r)/2,6.6,-1.5),R(t,w.ceiling,e,.4,4,e/2,2.54,-2);for(let h of[2.4,4.4,6.6,8.6])R(t,w.glass,.95,1.1,.1,h,4,0);for(let h=0;h<s;h++)R(t,h%2?w.wood:w.glass,.95,h%2?2.1:1.1,.06,r+(h+.5)*o,h%2?2.95:3.8,-2.47);Fn(t,e,0,2.6,.3,[ol(e*.6,5.4,2.1,2.45)],-1.6),R(t,w.slot,5.4,2.5,.1,e*.6,0,-4);for(let h=0;h<13;h++){let m=1.6+h*3.15;Math.abs(m-e*.6)>3.6&&R(t,h%3===1?w.wood:w.glass,h%3===1?.95:1.25,h%3===1?2.05:1.1,.08,m,h%3===1?0:1,-1.29)}gi(t,ie(12,h=>.15+h*(e-.3)/11),0,2.56,.07,-.14,w.deep),R(t,w.white,e,a,.3,e/2,0,-n+.15),Pn(t,e,a,-n+.05),R(t,w.white,.3,a,n-1.6,.15,0,-n/2-.8),R(t,w.white,.3,a-2.5,1.7,.15,2.5,-.9),Pn(t,n-.4,a,0,{x:.04,ry:Math.PI/2}).position.z=-.1;let l=new Gt;l.position.set(e,0,0),l.rotation.y=Math.PI/2,t.add(l),Fn(l,n,2.52,a,.3,[Hs(.35,1,3.3,2.9,3,4.75,4.95,5.85)],-.3),Pn(l,n,a,-.26),Kr(l,.35,1,3.3,3,.22,.2,.36,-.31),Ws(l,.35,1,3.3,3.22,.55,-.15),R(l,w.white,n-1.6,2.6,.3,n/2+.8,0,-.35),R(l,w.wood,.9,2.05,.06,3.2,0,-.18);for(let h of[2.1,4.5])R(l,w.glass,.8,1.1,.06,h,1,-.18);$r(t,w.redRoof,e-.6,n-.8,e/2,7.45,-n/2)}function m3(i,t){let[e,n]=de(i,it(609,776,8.4),it(617,815,8.4)),s=9.5,r=8.34,o=n/2,a=()=>[ol(o-.08,3.8,2.38,3.62),ol(o-4.18,1.65,2.12,2.93),ol(o+4.06,1.76,2.12,2.93),Hs(o-4.62,4,2.31,2.02,4.74,6.56,6.95,7.52)],l=(p,x)=>{let v=new Gt;return v.position.set(x?n:0,0,p),v.rotation.y=x,e.add(v),Fn(v,n,0,r,.36,a(),-.36),Pn(v,n,r,-.24,{horns:!0}),Kr(v,o-4.62,4,2.31,4.74,.42,.3,.42,-.37),Ws(v,o-4.62,4,2.31,5.16,.42,-.18),gi(v,[o-2.31,o,o+2.31],5.46,6.6,.14,-.18),v},h=l(0,0);l(-s,Math.PI);for(let p of[.15,n-.15])R(e,w.white,.3,r,s-.7,p,0,-s/2),Pn(e,s-.3,r,-.15,{x:p<1?.02:n-.24,ry:Math.PI/2});R(e,w.blue,n-.6,.5,s-.7,o,4.1,-s/2),R(e,w.slab,n-.5,.25,s-.5,o,7.95,-s/2),R(e,w.ceiling,n-.6,.1,s-.7,o,7.84,-s/2);for(let[p,x]of[[.3,o-5.02],[o-3.33,o-2],[o+1.84,o+3.16],[o+4.96,n-.3]])R(e,w.blue,x-p,4.1,s-.72,(p+x)/2,0,-s/2);for(let p of[-3.2,-6.4])gi(e,[o-2.31,o,o+2.31],4.6,7.9,.16,p);R(e,w.blue,.1,3.3,s-.8,.36,4.6,-s/2),R(e,w.wood,.06,2.1,.9,.44,4.6,-3);for(let[p,x,v,M]of[[o-.08,3.84,1.45,2],[o-4.18,1.69,.68,1.9],[o+4.06,1.8,.72,1.9]]){let b=new Ft;b.moveTo(p-x/2,0),b.lineTo(p+x/2,0),b.lineTo(p+x/2,4.1),b.lineTo(p-x/2,4.1),b.closePath();let S=new De;S.moveTo(p-v,0),S.lineTo(p+v,0),S.lineTo(p+v,M),S.absellipse(p,M,v,v*1.12,0,Math.PI,!1),S.closePath(),b.holes=[S],K(e,ne(b,.25),[w.blue,w.green],0,0,-2.6);for(let y of[-1,1])g3(e,p+y*(v-.03),-2.62,v*.98,M+v*.7,y)}ae(h,8.46,3,t("gate.webp"),o-.08,3.27,.035),R(h,w.slot,.28,.34,.14,o-.1,4.68,.1),ae(h,.56,.16,Xe("SUFHI GATE",'700 110px "Instrument Sans",sans-serif',"#6d6455",640),o+2.36,1.88,.02);let m=new Gt;m.position.set(o+.08,0,-1.67-2.46),e.add(m);let d=4.92,f=11.22;R(m,w.white,d-.04,f-8,d-.04,0,8,0),R(m,w.slab,d-.5,.1,d-.5,0,f-.06,0);let u=Xe("ILORIN",'700 120px "Instrument Serif","Times New Roman",serif',"#7b5a30",512,128),c=t("medal.webp");for(let p=0;p<4;p++){let x=new Gt;x.rotation.y=-p*Math.PI/2,m.add(x);let v=new Ft;v.moveTo(-d/2,-.1),v.lineTo(d/2,-.1),v.lineTo(d/2,.66),v.quadraticCurveTo(d/2-.12,.34,d/2-.55,.3),v.lineTo(-d/2+.55,.3),v.quadraticCurveTo(-d/2+.12,.34,-d/2,.66),v.closePath(),K(x,ne(v,.2),w.white,0,f,d/2-.2);for(let b of[-2.15,-1.72,-1.27,1.27,1.72,2.15])R(x,w.slot,.13,2.25,.06,b,8.25,d/2-.02);R(x,w.bronze,2.66,.05,.08,0,10.5,d/2),R(x,w.plainWhite,2.3,2.2,.04,0,8.3,d/2-.01),ae(x,2,.5,u,0,10.98,d/2+.03);let M=K(x,new Ut(.82,.82,.12,48),w.bronze,0,9.58,d/2+.05);M.rotation.x=Math.PI/2,ae(x,1.62,1.62,c,0,9.58,d/2+.12)}_i(m,w.dome,1.91,0,f,0,1.08),K(m,new Ut(.03,.04,3.4,8),w.plainWhite,-.12,f+1.93,d/2-.35).rotation.z=.07;let _=K(m,new fi(.82,.5,12,1),new Be({side:Re,roughness:.9,map:ge(96,48,p=>{p.fillStyle="#0b7d4b",p.fillRect(0,0,96,48),p.fillStyle="#fff",p.fillRect(32,0,32,48)})}),-.66,f+3.25,d/2-.35),g=_.geometry.attributes.position;for(let p=0;p<g.count;p++){let x=g.getX(p)-.41;g.setZ(p,Math.sin(x*6)*.07),g.setY(p,g.getY(p)+x*.5)}_.geometry.computeVertexNormals(),R(e,Y("#7d8a3c"),2,.03,3,1.5,8.2,-5.5)}function g3(i,t,e,n,s,r){let o=new Gt,a=(f,u,c,_,g=.022)=>{let p=Math.hypot(c-f,_-u),x=K(o,new Ut(g,g,p,6),w.iron,(f+c)/2,(u+_)/2,0);x.rotation.z=Math.atan2(f-c,_-u)},l=(f,u,c,_=1)=>{let g=ie(16,p=>{let x=p/15*Math.PI*2.6,v=c*(1-p/19);return new H(f+_*Math.cos(x)*v,u+Math.sin(x)*v,0)});K(o,new Ls(new Dn(g),22,.016,5),w.iron)},h=s-.15;a(0,0,0,h,.035),a(n,0,n,h*.72,.035),a(0,.06,n,.06),a(0,.72,n,.72),a(0,h*.8,n,h*.62),a(0,h*.88,n,h*.7);let m=Math.max(3,Math.round(n/.2));for(let f=1;f<m;f++){let u=f*n/m,c=h*(.62-.1*Math.sin(f/m*Math.PI));a(u,.72,u,c,.014),K(o,new yn(.03,.14,6),w.iron,u,c+.06,0)}let d=Math.max(2,Math.round(n/.34));for(let f=0;f<d;f++){let u=(f+.5)*n/d;l(u,.54,n/d*.4,f%2?1:-1),l(u,.24,n/d*.4,f%2?-1:1)}l(n*.3,h*.94,n*.17),l(n*.62,h*.83,n*.15,-1),o.position.set(t,.03,e),o.rotation.y=r<0?Math.PI/2-.16:Math.PI/2+.16,i.add(o)}function _3(i){let t=Y("#ffffff",{map:ge(512,512,(u,c,_)=>{u.fillStyle="#0d8463",u.fillRect(0,0,c,_);for(let g=0;g<5200;g++)u.fillStyle=ut()>.5?"rgba(0,50,40,.1)":"rgba(170,240,215,.09)",u.fillRect(ut()*c,ut()*_,1+ut()*5,1+ut()*2);for(let g=0;g<12;g++){u.fillStyle=`rgba(${ut()>.6?"170,100,75":"190,205,195"},.3)`;let p=ut()*c,x=ut()*_;for(let v=0;v<12;v++)u.fillRect(p+ut()*34,x+ut()*16,2+ut()*8,1+ut()*5)}},.5)}),[e,n]=it(574.6,780.4),s=new Gt;s.position.set(e-.84,0,n-.17),s.scale.set(1.22,1,1.22),i.add(s);let r=(u,c,_,g)=>{let p=new Ft,x=u.map(b=>b[0]),v=u.map(b=>b[1]).reverse();[...x,...v].forEach(([b,S],y)=>y?p.lineTo(b,-S):p.moveTo(b,-S)),p.closePath();let M=K(s,ne(p,c),_,0,g,0);M.rotation.x=-Math.PI/2},o=new Dn([[582.9,774.8],[579.7,771.4],[576.1,770.5],[573,772.3],[569,776.7],[567.1,781],[567,785],[568.4,788],[573.2,789.2],[579.5,789.9],[581.5,785.9],[581.7,780]].map(u=>{let[c,_]=it(...u);return new H(c-e,0,_-n)}),!1,"centripetal").getSpacedPoints(110),a=u=>o.map((c,_)=>{let g=o[Math.max(_-1,0)],p=o[Math.min(_+1,o.length-1)],x=Math.hypot(p.x-g.x,p.z-g.z);return[[c.x,c.z],[c.x+(p.z-g.z)/x*u,c.z-(p.x-g.x)/x*u]]});r(a(.24),1.22,t,0),r(a(.28),.05,w.greyRoof,1.22);let l=new Dn([[583.6,773],[592,770.8],[600,769],[610,766.5]].map(u=>{let[c,_]=it(...u);return new H(c,0,_)})).getSpacedPoints(24),h=(u,c)=>{let _=[],g=[],p=[],x=c[0].length,v=0;c.forEach((b,S)=>{S&&(v+=Math.hypot(b[0][0]-c[S-1][0][0],b[0][2]-c[S-1][0][2])),b.forEach(y=>{_.push(...y),g.push(v/4,y[1]/4)})});for(let b=1;b<c.length;b++)for(let S=1;S<x;S++){let y=(b-1)*x+S-1,T=y+1,I=y+x,C=I+1;p.push(y,T,I,T,C,I)}let M=new be;M.setAttribute("position",new Kt(_,3)),M.setAttribute("uv",new Kt(g,2)),M.setIndex(p),M.computeVertexNormals(),u.side=Re,K(i,M,u)},m=l.map((u,c)=>{let _=l[Math.max(c-1,0)],g=l[Math.min(c+1,l.length-1)],p=Math.hypot(g.x-_.x,g.z-_.z)||1;return{x:u.x,z:u.z,u:(g.z-_.z)/p,v:-(g.x-_.x)/p,low:ti(u.x,u.z)-.2,top:1.22+c/(l.length-1)*(Kc-.1)}});for(let u of[-.12,.12])h(t,m.map(c=>[[c.x+c.u*u,c.low,c.z+c.v*u],[c.x+c.u*u,c.top,c.z+c.v*u]]));let d=Y("#8d969c");h(d,m.map(u=>[[u.x-u.u*.14,u.top,u.z-u.v*.14],[u.x-u.u*.14,u.top+.05,u.z-u.v*.14],[u.x+u.u*.14,u.top+.05,u.z+u.v*.14],[u.x+u.u*.14,u.top,u.z+u.v*.14]])),h(t,[m[0],m[0]].map((u,c)=>[[u.x+u.u*(c?.12:-.12),u.low,u.z+u.v*(c?.12:-.12)],[u.x+u.u*(c?.12:-.12),u.top,u.z+u.v*(c?.12:-.12)]])),Oi(s,w.concrete,w.concrete,a(.12).map(u=>u[1]),.3);let f=Y("#c9c5b8");[[.75,1.15,.03,1],[.35,.4,.1,0],[-.05,-.4,0,0],[-.5,-1.05,-.05,0]].forEach(([u,c,_,g])=>{let p=new Gt,x=g?w.green:f;p.position.set(u,.3,c),p.rotation.x=_,p.scale.set(.82,1,.82),s.add(p),K(p,new Ut(.085,.095,.74,12),x,0,.37,0);for(let v=0;v<(g?9:2);v++){let M=K(p,new We(.088,.014,5,14),x,0,g?.06+v*.075:.08+v*.56,0);M.rotation.x=Math.PI/2+.2}g||K(p,new Ut(.095,.095,.26,12),w.deep,0,.36,0);for(let v of[-1,1])K(p,new ze(.05,10,8),Y("#55504a"),0,.79,v*.07).scale.set(1,1.7,.8)})}function nl(i,t,e){let s="#6f675c",r="#98907f",o="#e9e6da";return new Be({roughness:.9,map:ge(Math.round(t*90),Math.round(e*90),a=>{a.scale(90,90),a.fillStyle="#dec583",a.fillRect(0,0,t,e),a.lineJoin="round";let l=(p,x)=>{a.strokeStyle=p,a.lineWidth=x,a.stroke()},h=(p,x,v,M=.2)=>{a.beginPath();for(let b=0;b<4;b++){let S=b*Math.PI/2-Math.PI/2,y=S+Math.PI/4;a.lineTo(p+Math.cos(S)*v,x+Math.sin(S)*v*1.2),a.quadraticCurveTo(p+Math.cos(y)*v*M,x+Math.sin(y)*v*M,p+Math.cos(S+Math.PI/2)*v,x+Math.sin(S+Math.PI/2)*v*1.2)}a.closePath()},m=(p,x,v)=>{h(p,x,v*1.12),a.fillStyle=s,a.fill(),l("#fff",.03);for(let M of[-1,1]){a.save(),a.translate(p,x),a.rotate(M*.78);for(let[b,S,y]of[[.27,s,0],[.22,o,1],[.17,r,1],[.1,s,1],[.05,o,1]])a.beginPath(),a.roundRect(-v*b,-v*1.22+(.27-b)*v,v*b*2,v*2.44-(.27-b)*2*v,v*b),a.fillStyle=S,a.fill();a.restore()}a.save(),a.translate(p,x),a.rotate(.78),a.strokeStyle=o,a.lineWidth=v*.035;for(let M=-2;M<=2;M++)a.beginPath(),a.moveTo(M*v*.1,-v*.26),a.lineTo(M*v*.1,v*.26),a.stroke(),a.beginPath(),a.moveTo(-v*.26,M*v*.1),a.lineTo(v*.26,M*v*.1),a.stroke();a.restore()},d=(p,x,v)=>{h(p,x,v*.5,.25),a.fillStyle=o,a.fill(),l(s,v*.13),h(p,x,v*.2),a.fillStyle=s,a.fill(),a.beginPath(),a.moveTo(p,x-v*.6),a.lineTo(p,x-v),a.moveTo(p,x+v*.6),a.lineTo(p,x+v*1.05),l(s,v*.09)},f=(p,x,v,M)=>{for(let[b,S]of[[.5,s],[.4,o],[.34,r],[.26,o]])a.beginPath(),a.moveTo(p-M*b,v),a.lineTo(p-M*b,x+M*.4),a.quadraticCurveTo(p-M*b,x+M*(.5-b),p,x+M*(.5-b)-(b>.45?M*.22:0)),a.quadraticCurveTo(p+M*b,x+M*(.5-b),p+M*b,x+M*.4),a.lineTo(p+M*b,v),a.closePath(),a.fillStyle=S,a.fill();for(let b=x+M;b<v-M*.2;b+=M*.62)a.beginPath(),a.moveTo(p,b-M*.3),a.lineTo(p+M*.17,b),a.lineTo(p,b+M*.3),a.lineTo(p-M*.17,b),a.closePath(),l(s,M*.06)},u=(p,x,v,M)=>{for(let b=0;b<M;b++){let S=x+b*v*1.12;for(let y of[-1,1]){a.save(),a.translate(p,S),a.rotate(y*Math.PI/4);for(let[T,I]of[[.27,s],[.22,o],[.18,r],[.12,s],[.07,o]])a.beginPath(),a.roundRect(-v*T,-v*.72+(.27-T)*v,v*2*T,v*1.44-(.27-T)*2*v,v*T),a.fillStyle=I,a.fill();a.restore()}}a.beginPath(),a.moveTo(p,x-v*.62),a.lineTo(p,x-v*.85),a.moveTo(p,x+(M-1)*v*1.12+v*.6),a.lineTo(p,x+(M-1)*v*1.12+v*.9),l(s,.06)},c=(p,x,v,M)=>{a.save(),a.translate(p,x),a.scale(v,M);for(let[b,S]of[[1,s],[.8,r]]){a.beginPath();for(let y=0;y<4;y++){let T=y*Math.PI/2;a.lineTo(Math.cos(T)*b,Math.sin(T)*b),a.quadraticCurveTo(Math.cos(T+Math.PI/4)*.3*b,Math.sin(T+Math.PI/4)*.3*b,Math.cos(T+Math.PI/2)*b,Math.sin(T+Math.PI/2)*b)}a.closePath(),a.fillStyle=S,a.fill()}a.fillStyle=o;for(let[b,S]of[[0,0],[0,.3],[0,-.3],[.26,0],[-.26,0],[.13,.15],[-.13,.15],[.13,-.15],[-.13,-.15]])a.beginPath(),a.moveTo(b,S-.11),a.lineTo(b+.08,S),a.lineTo(b,S+.11),a.lineTo(b-.08,S),a.closePath(),a.fill();a.restore()},_=(p,x,v)=>{a.beginPath(),a.moveTo(p,x),a.lineTo(p+.13,x+.46),a.lineTo(p+.03,x+.43),a.lineTo(p+.03,x+.6),a.lineTo(p-.03,x+.6),a.lineTo(p-.03,x+.43),a.lineTo(p-.13,x+.46),a.closePath(),a.fillStyle=s,a.fill(),a.beginPath(),a.moveTo(p,x+.6),a.lineTo(p,v),l(s,.045);for(let M of[.48,.97])a.beginPath(),a.ellipse(p,x+(v-x)*M,.05,.075,0,0,7),a.fillStyle=o,a.fill(),l(s,.02)},g=(p,x,v)=>u(p,x,v,1);if(i==="stars"){let p=x=>t-x;for(let x=5.49;x<t;x+=1.77)c(p(x),1.24,.87,.75),c(p(x),2.57,.3,.52);f(p(4.46),.72,e,.72),f(p(2),.72,e,.72),m(p(3.05),1.25,.62);{let x=p(3.05);a.beginPath(),a.moveTo(x,2.02),a.lineTo(x,2.35),l(s,.07),h(x,2.75,.24,.3),a.fillStyle=o,a.fill(),l(s,.07);for(let v of[-1,1])a.beginPath(),a.arc(x+v*.27,2.84,.07,0,7),l(s,.05);a.beginPath(),a.moveTo(x,3),a.lineTo(x,3.35),l(s,.06)}u(p(.9),.93,.62,3),_(p(.22),.4,2.85)}else if(i==="side"){_(.2,.4,2.85);for(let p of[.85,1.85,3.3,4.2]){for(let[x,v]of[[.4,s],[.33,o],[.27,s]])a.beginPath(),a.moveTo(p-x,e),a.lineTo(p-x,1.75-x*.2),a.lineTo(p,1.85-x),a.lineTo(p+x,1.75-x*.2),a.lineTo(p+x,e),a.closePath(),a.fillStyle=v,a.fill();for(let[x,v]of[[.21,o],[.17,s],[.14,o]])a.beginPath(),a.moveTo(p-x,e),a.lineTo(p-x,1.95),a.arc(p,1.95,x,Math.PI,0),a.lineTo(p+x,e),a.closePath(),a.fillStyle=v,a.fill();for(let x of[2.06,2.34,2.62])h(p,x,.1,.4),a.fillStyle="#fff",a.fill(),l(s,.035);a.beginPath(),a.moveTo(p,.5),a.lineTo(p,1.48),l(s,.035),c(p,.88,.2,.24),c(p,.52,.08,.14)}for(let p of[1.12,2.2])g(2.58,p,.42)}else if(i==="crosses"){for(let p of[9.4,7.45,5.6])m(t-p,1.5,.66);for(let[p,x,v]of[[t-4.22,t-2.28,t-.56]])f(p,1.05,e,.7),m(x,1.92,1.12),d(x,3.4,.42),f(v,1.05,e,.66)}else{f(.74,1,e,.66),m(2.45,1.92,1.12),d(2.45,3.4,.42),f(4.2,1,e,.7);for(let p=7;p<t-1;p+=1.7)h(p,1.5,.55,.45),a.fillStyle=r,a.fill(),l(s,.06)}})})}function Au(i,t,e,n,s,r,o=.2,a=0){let l=Math.round(t/s),h=t/l,m=new Ft;m.moveTo(0,-.1),m.lineTo(t,-.1),m.lineTo(t,0);for(let d=l-1;d>=0;d--){let f=(d+.5)*h;m.quadraticCurveTo(f+h*.42,h*.45,f+h*.08,h*.5),a&&m.lineTo(f,h*.5+a),m.lineTo(f-h*.08,h*.5),m.quadraticCurveTo(f-h*.42,h*.45,d*h,0)}m.closePath(),K(i,ne(m,o),r,0,e,n)}function Bc(i,t,e,n,s,r,o=.2){let a=Math.round(t/s),l=t/a,h=l/2,m=[],d=new Ft;d.moveTo(0,-.12),d.lineTo(t,-.12),d.lineTo(t,.1);for(let f=a-1;f>=0;f--){let u=(f+.5)*l,c=new De;d.absellipse(u,.1,h,h*.95,0,Math.PI,!1),c.moveTo(u-h*.7,.04),c.lineTo(u+h*.7,.04),c.lineTo(u+h*.7,.1),c.absellipse(u,.1,h*.7,h*.66,0,Math.PI,!1),c.closePath(),m.push(c)}d.closePath(),d.holes=m,K(i,ne(d,o),r,0,e,n)}var es=(i,t,e,n,s,r)=>{R(i,w.plainWhite,s+.2,r+.2,.1,t,e-.1,n),R(i,w.glass,s,r,.06,t,e,n+.05),R(i,w.plainWhite,.07,r,.05,t,e,n+.09),R(i,w.plainWhite,s,.07,.05,t,e+r*.62,n+.09)};function x3(i,t,e,n=0){let r=Math.round(t/1.05),o=t/r,a=new Ft;a.moveTo(0,2.7),a.lineTo(t,2.7),a.lineTo(t,2.7-.62);for(let l=r-1;l>=0;l--){let h=(l+.5)*o,m=o/2-.11;a.lineTo(h+m,2.7-.62),a.absarc(h,2.7-.62+.02,m,0,Math.PI,!1),a.lineTo(l*o,2.7-.62)}a.closePath(),K(i,ne(a,.22),e,0,0,.5),R(i,e,t+n,.14,.86,t/2,2.7,.4);for(let l=0;l<=r;l++)R(i,e,.2,2.7-.5,.6,Math.min(Math.max(l*o,.1),t-.1),0,.4)}function y3(i,t){let e=Y("#ffffff",{map:ge(1024,1024,(d,f,u)=>{d.fillStyle="#d3c3a4",d.fillRect(0,0,f,u);for(let p=0;p<2600;p++)d.fillStyle=`rgba(${["150,105,70","235,222,195","120,100,75","205,170,125"][p%4]},.07)`,d.beginPath(),d.ellipse(ut()*f,ut()*u,6+ut()*60,3+ut()*16,ut()*.6-.3,0,7),d.fill();let c=5,_=ie(c+1,p=>ie(c+1,x=>[(x+(x%c?(ut()-.5)*.35:0))*f/c,(p+(p%c?(ut()-.5)*.35:0))*u/c]));for(let p=0;p<=c;p++)_[c][p][0]=_[0][p][0],_[p][c][1]=_[p][0][1];let g=(p,x,v)=>{d.beginPath(),d.moveTo(...p);for(let M=1;M<9;M++)d.lineTo(p[0]+(x[0]-p[0])*M/9+(ut()-.5)*7,p[1]+(x[1]-p[1])*M/9+(ut()-.5)*7);d.lineTo(...x),d.strokeStyle="rgba(150,112,78,.35)",d.lineWidth=v*2.6,d.stroke(),d.strokeStyle="rgba(88,66,48,.85)",d.lineWidth=v,d.stroke()};for(let p=0;p<=c;p++)for(let x=0;x<=c;x++)x<c&&g(_[p][x],_[p][x+1],2.4),p<c&&g(_[p][x],_[p+1][x],2.4),x<c&&p<c&&ut()>.72&&g(_[p][x],_[p+1][x+1],1.3)},.06666666666666667)});on(i,Xn(e,"concrete"),[[641,773],[645,750],[700,742],[722,775],[726,830],[712,838],[655,845],[645,812]].map(d=>it(...d)),.05);{let[d]=de(i,it(645,776),it(654,824)),f=new Ft([[0,0],[1.9,.2],[1.6,1.5],[.2,1.75]].map(g=>new mt(...g)));f.holes=[new De([[.2,.2],[1.65,.38],[1.42,1.32],[.36,1.52]].map(g=>new mt(...g)))];let u=K(d,ne(f,.3),w.aqua,.9,0,-.6);u.rotation.x=-Math.PI/2;let c=R(d,w.earth,1.35,.16,1.25,1.85,0,-1.45);c.castShadow=!1;let _=[];for(let g=0;g<26;g++){let p=g/25;_.push([1.4-p*.6+Math.sin(g*2.1)*.07,.055,-.4+p*2.2-(p>.2,0),.12+Math.abs(Math.sin(g*1.7))*.14,.03,.3,Math.sin(g*3.3)*.5])}bt(d,new Yt(1,1,1),w.dark,_).castShadow=!1}let[n,,s,r,o]=(()=>{let d=it(719,785,5),f=it(726,836,5),[u,c]=de(i,d,f),_=[(f[0]-d[0])/c,(f[1]-d[1])/c];return[u,c,d,_,[-_[1],_[0]]]})(),a=(d,f)=>[s[0]+r[0]*d+o[0]*f,s[1]+r[1]*d+o[1]*f];{let[c,_]=de(i,a(-15.3,4.7),a(-2.7,4.7)),g;R(c,w.yellow,_-.04,5.96,11.5,_/2,0,-11.5/2-.02),ae(c,_,5.96,nl("stars",_,5.96),_/2,5.96/2,.01),Bc(c,_,5.96,-.2,.9,w.yellow),R(c,w.rust,_-.4,.12,11.5-.4,_/2,5.96,-11.5/2-.1);for(let E=5.3;E<_-.5;E+=1.2){let P=new Ft;g=_-E,P.moveTo(g-.46,.06),P.lineTo(g+.46,.06),P.lineTo(g+.46,2.62),P.quadraticCurveTo(g+.42,2.8,g+.25,2.8),P.lineTo(g-.25,2.8),P.quadraticCurveTo(g-.42,2.8,g-.46,2.62),P.closePath(),K(c,new Ie(P),w.dark,0,0,.02).castShadow=!1,R(c,w.beigeRoof,.9,.34,.04,g,.06,.02)}g=_-3.05,es(c,g,1,.03,.95,1.3),R(c,w.yellow,1.5,.08,.3,g,2.44,.14),g=_-.9;let p=(E,P,F,A,N=0)=>{let B=new Ft;B.moveTo(g-E,N),B.lineTo(g+E,N),B.lineTo(g+E,P-E),B.absarc(g,P-E,E,0,Math.PI,!1),B.closePath(),K(c,new Ie(B),F,0,0,A).castShadow=!1},x=Y("#a3bb42");p(.62,2.82,w.deep,.02),p(.57,2.77,x,.03),R(c,w.slot,1.1,2.18,.03,g,.02,.03),p(.37,1.88,x,.07,.22),p(.25,1.72,w.slot,.08,.35);for(let E=0;E<4;E++){let P=K(c,new Ut(.1,.1,.03,12),w.slot,g,2.46,.05);P.scale.set(.45,1,2.1),P.rotation.set(Math.PI/2,E*Math.PI/4,0)}let[v,M]=de(i,a(-2.7,4.7),a(-2.7,0)),b=5.96;ae(v,M,b,nl("side",M,b),M/2,b/2,.01),Bc(v,M,5.96,-.2,.9,w.yellow);let S=6,y=M/S,T=3.06,I=new Ft;I.moveTo(0,T),I.lineTo(M,T),I.lineTo(M,2.5);for(let E=S-1;E>=0;E--){let P=(E+.5)*y,F=y/2-.08;I.lineTo(P+F,2.5),I.absarc(P,2.56,F,0,Math.PI,!1),I.lineTo(E*y,2.5)}I.closePath(),K(v,ne(I,.4),w.yellow,0,0,0);for(let E=0;E<=S;E++)R(v,w.yellow,.16,2.5,.34,Math.min(Math.max(E*y,.08),M-.08),0,.17);R(v,w.olive,M,2.5,.03,M/2,.02,.02),R(v,w.plainWhite,.85,.6,.35,M-.6,.12,.8);let C=K(v,new Ut(.22,.22,.02,20),w.slot,M-.75,.42,.985);C.rotation.x=Math.PI/2}{let _=[-2.5,-1.62,-.7,.24,8.17,9.09,10.02,10.9];{let E=new Gt;E.position.x=-2.7,n.add(E);let P=new De;P.moveTo(11.5- -2.7,-.2),P.lineTo(13- -2.7-.1,-.2),P.lineTo(13- -2.7-.1,2.1),P.lineTo(11.5- -2.7,2.1),P.closePath();let F=_.map(A=>{let N=Math.max(A- -2.7,.4)-(A<-2?.17:0),B=new De,U=A<-2?.2:.35;return B.moveTo(N-U,.02),B.lineTo(N+U,.02),B.lineTo(N+U,3.42),B.quadraticCurveTo(N+U-.02,3.77,N,3.77),B.quadraticCurveTo(N-U+.02,3.77,N-U,3.42),B.closePath(),B});Fn(E,13- -2.7,0,4.52,.34,[...F,P],-.34,w.white,w.white),R(E,w.white,11.4- -2.7,4.52-.1,.1,(11.4- -2.7)/2,0,-.34-.05),R(E,w.slot,1.5,2.2,.1,12.3- -2.7,0,-1.6),Au(E,13- -2.7,4.52,-.3,.66,w.white,.3,.07)}for(let E of _){let P=Math.max(E,-2.3000000000000003),F=.02-.34;R(n,w.beigeRoof,.66,1.26,.03,P,1.12,F),R(n,w.glass,.58,1.18,.04,P,1.16,F+.01);for(let A of[1.5,1.9]){let N=R(n,w.slot,.58,.03,.2,P,A,F+.1);N.rotation.x=.5}}for(let[E,P]of[[.085,8219208],[.105,8219208],[.125,8219208],[.145,16777215]]){let F=t("verse.webp").clone();F.color.setHex(P),ae(n,9.65,1.537,F,4.17,4.19,E)}for(let E of[12,12.9]){R(n,w.greyRoof,.8,1.15,.45,E,.08,.75);for(let P of[.4,.9]){let F=K(n,new Ut(.24,.24,.02,18),w.slot,E,P,.98);F.rotation.x=Math.PI/2}}R(n,w.concrete,.6,.22,.6,-1.25,0,2.4),K(n,new Ut(.05,.07,6,10),w.greyRoof,-1.25,3,2.4),R(n,w.slot,1.5,.06,.06,-1.25,5.94,2.4),K(n,new ze(.2,14,10),w.plainWhite,-1.25-.05,6.2,2.4+.12),R(n,w.plainWhite,.18,.34,.1,-1.25,1.9,2.4+.08);{R(n,w.greyRoof,.1,5.6,.1,8.75,0,2.2),R(n,w.concrete,.5,.12,.5,8.75,0,2.2);let F=R(n,w.beigeRoof,.55,.06,.8,8.75,5.55,2.2+.25);F.rotation.x=.45}let g=new Gt;g.position.x=.7,n.add(g);let p=6.89,x=2.11,v=3.1,M=4;R(g,w.white,p,v,x,p/2,0,x/2);let b=[[.26,1.78],[1.9,3.3],[3.5,4.9],[5.14,6.6]],S=new Ft,y=2.64;S.moveTo(-.02,y);for(let[E,P]of b){let F=(E+P)/2;S.lineTo(E,y),S.bezierCurveTo(E+.04,3.08,E+.3,3.26,F,3.26),S.bezierCurveTo(P-.3,3.26,P-.04,3.08,P,y)}S.lineTo(p-.1,y),S.lineTo(p-.1,3.22);for(let[E,P]of[...b].reverse()){let F=(E+P)/2;S.bezierCurveTo(F+.62,3.2,F+.5,3.45,F,3.45),S.bezierCurveTo(F-.5,3.45,F-.62,3.2,E-.06,3.2)}S.lineTo(-.02,3.2),S.closePath(),K(g,ne(S,M-x),w.white,0,0,x),R(g,w.slot,p-.3,.04,M-.5,p/2,3.2,M/2-.2),R(g,w.white,.14,.95,M,p-.17,y-.02,M/2);let T=3.27,I=Y("#33508e",{roughness:.15}),C=1.08;ae(g,2.6,.39,t("hall.webp"),T,2.555,x+.02),R(g,w.plainWhite,1.23,2.27,.08,T,0,x),R(g,w.slot,.015,2.16,.02,T,.04,x+.045),R(g,w.bronze,.04,.2,.06,T+.04,1.06,x+.05);for(let E of[-.28,.28]){let P=(F,A,N,B,U)=>{let O=new Ft;O.moveTo(-.14-N,F*C-N),O.lineTo(.14+N,F*C-N),O.lineTo(.14+N,A*C),A>1.6&&O.absarc(0,A*C,.14+N,0,Math.PI,!1),O.lineTo(-.14-N,A*C),O.closePath(),K(g,new Ie(O),U,T+E,0,x+B).castShadow=!1};for(let[F,A,N]of[[.012,.045,w.bronze],[0,.05,I]])P(1.5,1.8,F,A,N),P(.58,1.36+F,F,A,N);P(.15,.45,0,.05,w.bronze)}for(let E of[1.15,5.7]){R(g,w.plainWhite,1.82,1.54,.06,E,.76,x),R(g,w.glass,1.7,1.42,.05,E,.82,x+.02),R(g,Y(E<3?"#1c2a52":"#2a211f",{roughness:.2}),.66,1.36,.03,E-.05,.85,x+.035),E<3&&R(g,Y("#cbbfa8"),.5,1.36,.03,E+.6,.85,x+.036);for(let P of[-.76,-.6,-.4,-.1,.32,.52,.71])R(g,w.plainWhite,Math.abs(P+.1)<.4||P===.32?.05:.022,1.42,.03,E+P,.82,x+.05)}R(g,w.plainWhite,.04,1.5,1.4,p,.78,x/2+.2),R(g,w.glass,.05,1.4,1.28,p+.01,.83,x/2+.2),R(g,w.plainWhite,.03,1.4,.05,p+.04,.83,x/2+.2);for(let E of[2.3,4.34])R(g,w.slot,.2,.26,.1,E,1.5,x+.05),R(g,w.ceiling,.12,.18,.04,E,1.54,x+.11);R(g,w.trunk,1.9,.07,.35,1.5,.45,x+.9);for(let E of[.65,1.5,2.35])R(g,w.trunk,.07,.45,.3,E,0,x+.9);for(let E of[-2.7+.15,13-.1])R(n,w.white,.25,4.52,7,E,0,-3.9);R(n,w.rust,13- -2.7,.1,4,(13+-2.7)/2,4.3,-2.4)}{let d=it(748,801,10),f=new Gt;f.position.set(d[0]+.4,0,d[1]),f.rotation.y=-1.43+Math.PI/2,i.add(f);let u=-2.75,c=5.6,_=c-u,g=(u+c)/2,p=15,x=6.9,v=2.93;R(f,w.white,_,x,p,g,0,0),R(f,w.slab,_-.5,.06,p-.5,g,x,0),R(f,w.white,_+.4,.14,p+.4,g,x-.2,0),bt(f,new Yt(.22,.2,.3),w.white,ie(16,b=>[u-.12,x-.3,-7+b*.93]));for(let[b,S,y,T]of[[u,p/2-.2,_,0],[u,-p/2,_,0],[u,p/2,p,Math.PI/2],[c-.2,p/2,p,Math.PI/2]])Pn(f,y,x+.1,S,{x:b,ry:T,pitch:1.5,horns:!0});R(f,w.white,v*2+.3,x+1.45,v*2+.3,0,0,0),R(f,w.white,v*2+.6,.16,v*2+.6,0,x+1.4,0);for(let b of[-1,1])for(let S of[-1,1])R(f,w.white,1.1,b<0?x+2.35:2.35,1.1,b*v,b<0?0:x,S*v),K(f,new Ut(.42,.72,.22,8),w.white,b*v,x+2.46,S*v),K(f,new ze(.36,18,12),w.dome,b*v,x+2.62,S*v);_i(f,w.dome,2.5,0,x+1.6,0,1),K(f,new Ut(.02,.03,1,6),w.greyRoof,0,x+4.5,0),K(f,new Ut(.03,.05,6,6),w.greyRoof,1.6,x+4,3.4);let M=new Be({roughness:.9,map:ge(64,128,b=>{b.fillStyle="#6f6a60",b.fillRect(0,0,64,128),b.strokeStyle="#e9e5da",b.lineWidth=5;for(let S=0;S<4;S++)for(let y=0;y<8;y++)b.beginPath(),b.arc(8+S*16,8+y*16,7,0,7),b.stroke()})});for(let b=0;b<4;b++){let S=new Gt;S.rotation.y=b*Math.PI/2,f.add(S);for(let y of[-1.42,0,1.42])R(S,w.ceiling,.7,1.12,.03,y,b===3?6.35:x+.2,v+.14),ae(S,.58,1,M,y,b===3?6.91:x+.76,v+.17)}for(let b of[-5.3,5.3])R(f,w.beigeRoof,.06,1.3,1.5,u,5,b),R(f,w.glass,.07,1.1,1.3,u-.01,5.1,b)}{let d=it(752,828,6.6),f=it(710.4,833,6.6),u=it(719,898,6.6),c=6.95,[_,g]=de(i,d,f),[p,x]=de(i,f,u);R(p,w.yellow,x,c,g-.1,x/2,0,-g/2),R(p,w.beigeRoof,x-.5,.2,g-.5,x/2,c,-g/2);let v=4.1;ae(_,g,v,nl("crosses",g,v),g/2,c-v/2,.08),ae(p,x,v,nl("long",x,v),x/2,c-v/2,.03);for(let[M,b]of[[_,g],[p,x]]){Bc(M,b,c,-.14,.9,w.yellow,.24),x3(M,b,w.yellow,M===_?.9:.3),R(M,w.olive,b-.1,2.62,.04,b/2,.16,M===_?.08:.04),R(M,Y("#b9c79b"),b+.1,.16,1.15,b/2,0,.45),M===_&&es(M,b-1.02,.35,.1,.72,1.62);for(let S of M===_?[2.4,5.4]:[2.44,5.9,9.4,12.9,16.4])es(M,S,.85,.06,M===_?.75:1.2,1.2)}}{let d=it(752,828,6.6),f=it(710.4,833,6.6),u=it(719,898,6.6),[c,_]=de(i,d,f),[g]=de(i,f,u),p=(v,M)=>Y("#ffffff",{map:ge(v*256,80,(b,S,y)=>{b.fillStyle="#e4e2da",b.fillRect(0,0,S,y),b.fillStyle="#c08363",M(b,S,y)})}),x=(v,M,b,S)=>{R(v,w.plainWhite,b,.32,.05,M,2.6,.86),ae(v,b,.32,S,M,2.76,.89)};x(g,1.6,2.5,p(2.5,(v,M,b)=>{v.font='800 50px "Instrument Sans",sans-serif',v.textAlign="center",v.textBaseline="middle",v.fillText("SHEHU ZULKARNAINI HALL",M/2,b/2+3,M*.8)})),x(c,_-1.55,1.9,p(1.9,(v,M,b)=>{v.font='800 50px "Instrument Sans",sans-serif',v.textAlign="center",v.textBaseline="middle",v.fillText("SHEHU ZULKARNAINI HALL",M/2,b/2+3,M*.88)}))}{let d=it(707.2,844.7,6.4),f=it(653,850,6.4),[u,c]=de(i,d,f),_=6.4,g=11.5,p=9.2,x=.86,v=1.88,M=2.5,b=new De;b.moveTo(x+.1,3.3),b.lineTo(x+4*v-.1,3.3);for(let S=3;S>=0;S--){let y=x+S*v;b.lineTo(y+v-.1,4.64),b.absarc(y+v/2,4.64,v/2-.1,0,Math.PI,!1),b.lineTo(y+.1,4.64)}b.closePath(),Fn(u,p,M,_,.3,[b],-.3,w.white,w.aqua),Pn(u,p,_,-.26),ae(u,2.75,.34,Xe("SHEHU SHITTA CHAMBERS",'800 96px "Instrument Sans",sans-serif',"#a98442"),3.75,2.7,.02),R(u,w.white,p,.2,2,p/2,M,-1.1);for(let S of[.12,p-.12])R(u,w.white,.24,_-M,2,S,M,-1.1),R(u,Y("#6f9da0"),.2,_-M-.5,1.6,S+(S<1?.08:-.08),M+.25,-1.15);Kr(u,x,4,v,3.1,.2,.15,.36,-.31,w.aqua),R(u,w.aqua,4*v+.1,.24,.06,x+2*v,2.88,0),Ws(u,x,4,v,3.3,.45,-.15),gi(u,ie(3,S=>x+(S+1)*v),3.5,4.74,.11,-.15,w.aqua);for(let S of[2.6,4.5,6.4])es(u,S,3.55,-1.9,1,1.2);R(u,Y("#2c8f7c"),p-.3,3.2,.1,p/2,2.7,-1.95),R(u,w.ceiling,p,.2,2,p/2,5.95,-1.1),R(u,w.white,p-1.55,M,1.4,(p+1.55)/2,0,-1.4);for(let S of[3.14,5.79])es(u,S,1.15,-.7,1,1.04);R(u,w.slot,1.25,2.01,.06,8.27,.1,-.69);{let S=R(u,w.plainWhite,.66,2,.05,8.58,.1,-.64);S.castShadow=!1}R(u,w.aqua,1.6,.12,.5,8.27,0,-.5);for(let S of[1.68,4.5,7.2,p-.15])R(u,w.white,.28,M,.75,S,0,-.42);{let S=new Ft;S.moveTo(.2,0),S.lineTo(1.5,0),S.lineTo(1.5,1.6),S.absarc(.85,1.6,.65,0,Math.PI,!1),S.closePath(),K(u,new Ie(S),w.slot,0,0,-.9).castShadow=!1;let y=Y("#27406f"),T=[];for(let I=0;I<7;I++)T.push([.28+I*.19,1,-.86,.05,2,.04]);for(let I of[.1,.95,1.6])T.push([.85,I,-.86,1.3,.07,.04]);bt(u,new Yt(1,1,1),y,T),R(u,y,1.25,.85,.03,.85,.1,-.87)}R(u,w.white,c,_-.2,g-2,c/2,0,-g/2-1),R(u,w.white,c-p,_,.9,(c+p)/2,0,-1.65),Pn(u,c-p,_,-1.4,{x:p}),bt(u,new Yt(1,1,1),w.slot,ie(98,S=>[9.27+S%7*.22,1.76+Math.floor(S/7)*.237,-1.19,.14,.14,.04]));{let y=c-10.95,T=10.95+y/2;R(u,w.white,y,_-M,1.5,T,M,-.75),Pn(u,y,_,-.26,{x:10.95});for(let C of[10.95+.15,14,c-.15])R(u,w.white,.28,M,.5,C,0,-1);for(let C of[12.54,14.85])es(u,C,3.75,0,.98,1.22);for(let C of[13,14.95])es(u,C,1.1,-1.18,1,1.13);K(u,new Ut(.06,.08,6,10),w.greyRoof,13.45,3,1.5);let I=R(u,w.slot,.7,.05,.34,13.45,6,1.6);I.rotation.x=.3,R(u,w.concrete,.55,.14,.55,13.45,0,1.5)}$r(u,w.rust,c-.6,g-2.4,c/2,_-.25,-g/2-.8)}let l=[[[645,712],[661,712],[684,716],[676,764],[645,756],4.6,"white","greyRoof"],[[686,701],[842,703],[842,732],[686,734],4,"yellow","rust"],[[756,860],[790,860],[788,905],[767,905],[767,892],[755,892],6.4,"lime","tealRoof"],[[792,803],[822,803],[842,838],[836,888],[790,886],4.2,"yellow","blueRoof"],[[792,890],[824,892],[822,935],[786,930],4,"yellow","redRoof"],[[765,800],[790,803],[788,850],[772,848],3.6,"white","slab"],[[720,905],[752,900],[755,862],[722,862],8,"yellow","slab"]];for(let d of l){let f=d.pop(),u=d.pop(),c=d.pop();Oi(i,w[u],w[f],d.map(_=>it(..._,c)),c)}on(i,w.sand,[[766,740],[819,740],[819,795],[766,795]].map(d=>it(...d)),.06);let[h,m]=it(794,774,3);K(i,new Ut(2.6,2.6,2.3,28),w.yellow,h,1.15,m),K(i,new yn(3.5,1.9,28),w.rust,h,3.2,m)}function v3(i){let t=(...r)=>{let o=new Gt;return o.position.y=Math.min(...r.map(a=>ti(...it(...a)))),i.add(o),o};{let r=c=>_=>{let g=_*(c.length-1),p=Math.min(Math.floor(g),c.length-2),x=g-p;return it(c[p][0]+(c[p+1][0]-c[p][0])*x,c[p][1]+(c[p+1][1]-c[p][1])*x)},o=r([[652,878.5],[668,878],[710,881],[722,894],[756,903],[782,912],[840,941],[870,948]]),a=r([[660,896],[690,909],[716,911],[728,930],[745,940],[800,985],[830,1e3]]),l=72,h=14,m=[],d=[],f=[];for(let c=0;c<=l;c++)for(let _=0;_<=h;_++){let g=o(c/l),p=a(c/l),x=g[0]+(p[0]-g[0])*_/h,v=g[1]+(p[1]-g[1])*_/h;if(m.push(x,ti(x,v)+.06,v),d.push(x,-v),c<l&&_<h){let M=c*(h+1)+_;f.push(M,M+1,M+h+1,M+1,M+h+2,M+h+1)}}let u=new be;u.setAttribute("position",new Kt(m,3)),u.setAttribute("uv",new Kt(d,2)),u.setIndex(f),u.computeVertexNormals(),K(i,u,w.pavers).castShadow=!1}let e=Y("#ffffff",{roughness:1,map:Ne("#e6e2d8","95,85,75",120,.3)}),n=(r,o,a)=>{R(r,w.plainWhite,.8,.55,.32,o,a,.2);let l=K(r,new Ut(.19,.19,.02,14),w.slot,o-.12,a+.28,.37);l.rotation.x=Math.PI/2},s=(r,o,a,l,h)=>{R(r,w.plainWhite,l+.12,h+.12,.05,o,a-.06,.02),R(r,w.glass,l,h,.05,o,a,.04),R(r,w.plainWhite,.05,h,.04,o,a,.06)};{let[r,o]=de(t([659,894],[641,901]),it(659,894),it(637,902.6));R(r,e,o,2.7,.35,o/2,0,-.18),R(r,e,.75,3.1,.5,.35,0,-.18),ae(r,.95,.26,Xe("SHITTA GATE",'800 100px "Instrument Sans",sans-serif',"#4a4744"),.62,1.95,.09),R(r,w.slab,.95,.12,.6,.35,3.1,-.18)}{let[r]=de(t([663,881]),it(660,880.5),it(669,880.5)),o=ie(13,a=>[.1+a*.2,1.2,0,.03,2.1,.03]);for(let a of[.15,1.1,2.25])o.push([1.3,a,0,2.6,.07,.05]);bt(r,new Yt(1,1,1),w.iron,o)}{let[r,o]=de(t([736,892]),it(720,905,8),it(752,900,8));for(let x of[2,o-2])s(r,x,4.7,1.2,1.3),n(r,x+1.5,4.6);let a=Y("#e6dcae"),l=o*.5,h=o+.2,m=2.3,d=3.2,f=new Ft;f.moveTo(0,0),f.lineTo(m,0),f.lineTo(m,d),f.lineTo(0,d+.85),f.closePath();let u=K(r,ne(f,h-l),a,l,0,0);u.rotation.y=-Math.PI/2,u.position.x=h;let c=R(r,w.beigeRoof,h-l+.5,.14,Math.hypot(m+.45,1),(l+h)/2,d+.4,m/2+.18);c.rotation.x=.354;let _=new Gt;_.position.set(l-.02,0,0),_.rotation.y=-Math.PI/2,r.add(_);let g=(x,v,M)=>{let b=new Ft;b.moveTo(-x,0),b.lineTo(x,0),b.lineTo(x,1.75),b.absarc(0,1.75,x,0,Math.PI,!1),b.closePath(),K(_,new Ie(b),v,m/2-.05,.05,M)};g(1,Y("#d8b99a"),.01),g(.93,Y("#e9e2be"),.02),g(.42,Y("#c3c79c"),.03);let p=new Gt;p.position.z=m,r.add(p),n(p,l+1.1,1.5),R(p,w.slot,.3,.8,.04,l+.5,2.1,.01),R(p,w.slot,.6,.35,.04,l+1.1,2.1,.01),R(p,Y("#34465a"),.85,2.05,.06,h-.7,.05,.02),R(r,w.hedge,l-.7,1.05,.8,(l-.3)/2,.05,.65),R(r,w.concrete,l-.5,.2,.16,(l-.3)/2,0,1.18)}{let r=t([768,896]),[o,a]=it(767,887),[,l]=it(767,898.5),[h,m]=it(762.5,909),d=it(779,900)[0],f=6.4,u=m-l;R(r,w.lime,d-o,f,l-a,(o+d)/2,0,(a+l)/2),R(r,w.lime,d-h,f+.35,u,(h+d)/2,0,(l+m)/2),R(r,w.slab,d-h+.1,.1,u+.1,(h+d)/2,f+.35,(l+m)/2),R(r,w.slab,d-o+.5,.12,l-a,(o+d)/2-.2,f,(a+l)/2);let[c,_]=de(r,[o,a],[o,l]),[g,p]=de(r,[h,l],[h,m]),x=Y("#8d9a76"),v=[];ae(g,p*.86,p*.86*.1,Xe("MADRASAT SHEIKH ALIMI",'800 92px "Instrument Sans",sans-serif',"#4c5340",1280,128),p/2,5.45,.004),R(c,x,_*.52,f-.5,.03,_*.26,0,.01);for(let S of[_*.13,_*.39])s(c,S,4.05,.62,.95),s(c,S,2.35,.62,.4);n(c,_*.4,1.75);{let S=new Ft;S.moveTo(-.5,0),S.lineTo(.5,0),S.lineTo(.5,1.75),S.quadraticCurveTo(0,2.1,-.5,1.75),S.closePath(),K(c,new Ie(S),w.dark,_*.16,0,.035)}for(let S of[.06,_*.27,_*.52])K(c,new Ut(.055,.055,f-.1,8),w.plainWhite,S,f/2,.09);R(c,w.lime,_*.48,.2,.22,_*.76,3.05,.08),R(c,w.glass,1.05,1.75,.03,_*.76,3.55,.02);for(let S=0;S<5;S++)v.push([_*.76-.525+S*.2625,4.425,.05,.035,1.75,.03]);for(let S=0;S<5;S++)v.push([_*.76,3.55+S*.4375,.05,1.08,.035,.03]);bt(c,new Yt(1,1,1),w.iron,v),R(c,w.dark,1.15,2.5,.04,_*.76,0,.02),R(c,w.wood,.95,2.05,.04,_*.76,0,.04);let[M,b]=de(r,[h,m],[d,m]);for(let S of[1,4.1])s(M,b*.6,S,1.3,1.2)}{let[r,o]=de(t([690,909.5],[667,899.5]),it(690,909.5),it(667,899.5));R(r,e,o,1.95,.25,o/2,0,-.13);let a=[];for(let h=0;h<Math.floor(o/.3);h++)for(let m of[1.45,1.68])a.push([.2+h*.3,m,.005,.17,.13,.03]);bt(r,new Yt(1,1,1),w.dark,a);let l=R(r,Y("#8f9ba3",{roughness:.5}),1.5,2.3,.05,o-.8,.05,.5);l.rotation.y=-.5}{let[r,o]=de(t([716,911.5],[691,910]),it(716,911.5),it(691,910)),a=Y("#4a4541",{roughness:.8}),l=o-2.4,h=Y("#6b7a86",{roughness:.6}),m=[],d=[],f=R(r,a,o+.9,.06,4.2,o/2,2.95,-1);f.rotation.x=.16,R(r,w.greyRoof,o*.45,.9,.05,o*.75,3.2,-.7);for(let g=0;g<5;g++)m.push([g*l/4,1.42,0,.1,2.84,.1]);for(let g of[.3,1.05,2.05])m.push([l/2,g,0,l,.06,.05]);for(let g of[l*.5+.06,l*.75-.06])m.push([g,1.02,.07,.06,2,.05]);for(let g of[.1,2])m.push([l*.625,g,.07,l/4,.06,.05]);bt(r,new Yt(1,1,1),h,m);let u=R(r,h,Math.hypot(l/4,1.8),.05,.04,l*.625,1.05,.07);u.rotation.z=-Math.atan2(1.8,l/4);for(let g=0;g*.14<l;g++)d.push([g*.14,1.2,.02,.01,1.75,.01]);for(let g=0;g<12;g++)d.push([l/2,.36+g*.15,.02,l,.01,.01]);bt(r,new Yt(1,1,1),w.iron,d),R(r,w.cream,2.4,2.35,.18,o-1.2,0,0);let c=[];for(let g=0;g<6;g++)for(let p=0;p<4;p++)c.push([l+.4+g*.32,.62+p*.42+g%2*.2,.092,.045,.24,.01]);bt(r,new Yt(1,1,1),w.slot,c),R(r,w.concrete,2.6,.18,.5,o-1.2,0,.3),R(r,w.dark,o,2.45,.08,o/2,0,-2.7),R(r,w.dark,.08,2.5,2.7,0,0,-1.4),R(r,w.dark,.08,2.5,2.7,o,0,-1.4),R(r,w.dark,o,.04,2.7,o/2,0,-1.4),R(r,w.wood,1.6,.5,.3,l*.35,.9,-.9),R(r,w.wood,1.2,.9,.5,l*.85,0,-1.1);let _=K(r,new yn(.3,.42,16,1,!0),Y("#c9ccca",{side:Re}),o-.4,2.35,.45);_.rotation.x=-.5}}var il=()=>qn.render??=new Be({roughness:.95,map:ge(512,256,(i,t,e)=>{i.fillStyle="#cdb88f",i.fillRect(0,0,t,e);let n=i.createLinearGradient(0,e*.35,0,e);n.addColorStop(0,"rgba(150,112,70,0)"),n.addColorStop(.35,"rgba(150,112,70,.55)"),n.addColorStop(1,"rgba(118,86,56,.8)"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<2600;s++)i.fillStyle=ut()>.5?"rgba(255,240,205,.1)":"rgba(70,50,30,.1)",i.fillRect(ut()*t,ut()*e,1+ut()*6,1+ut()*5);for(let s=0;s<9;s++){i.fillStyle=`rgba(${ut()>.5?"120,98,76":"226,208,170"},.5)`;let r=ut()*t,o=e*(.55+ut()*.4);i.beginPath();for(let a=0;a<9;a++)i.lineTo(r+Math.cos(a*.7)*(8+ut()*20),o+Math.sin(a*.7)*(5+ut()*12));i.fill()}})});function M3(i){let t=d=>d.map(f=>it(...f));on(i,w.earth2,t([[1226,905],[1318,915],[1258,1112],[1196,1112],[1204,1040],[1222,990]]),.05);let n=(d,f,u)=>{let[c,_]=de(i,it(...d),it(...f)),g=Math.round(_/3.9),p=_/g,x=[],v=[],M=[];for(let C=0;C<g;C++){let E=(C+.5)*p,P=new De;if(P.moveTo(E-.53,0),P.lineTo(E+.53,0),P.lineTo(E+.53,2.1),P.lineTo(E-.53,2.1),P.closePath(),x.push(P),C<g-1)for(let A=0;A<4;A++)v.push([E+p/2-.42+A*.28,1.72,.01,.17,.17,.05]);let F=C%4;if(F===0){for(let A=0;A<8;A++)M.push([E-.46+A*.13,1.05,.02,.028,2.1,.028]);for(let A of[.12,.75,1.4,2.04])M.push([E,A,.02,1.04,.045,.035])}if(F===2){let A=new Gt;A.position.set(E-.5,0,.1),A.rotation.y=-1.1,c.add(A);for(let N of[.15,.5,.85,1.2])R(A,w.iron,1,.05,.04,.5,N,0);for(let N of[0,1])R(A,w.iron,.05,1.3,.04,N,0,0)}F===3&&[0,.28,.56].forEach((A,N)=>{let B=R(c,w.beigeRoof,.2,1.5-N*.12,.05,E-.36+A,0,.06);B.rotation.z=(N-1)*.03});for(let A of[-.56,.56])R(c,w.trunk,.07,2.16,.1,E+A,0,.02);R(c,w.trunk,1.2,.08,.1,E,2.1,.02)}let b=new Ft;b.moveTo(0,0),b.lineTo(_,0),b.lineTo(_,2.75),b.lineTo(0,2.75),b.closePath(),b.holes=x;let S=K(c,ne(b,.22),il(),0,0,-.22),y=S.geometry.attributes.uv,T=S.geometry.attributes.position;for(let C=0;C<y.count;C++)y.setXY(C,T.getX(C)/5.5,T.getY(C)/2.75);il().map.wrapS=Ai,bt(c,new Yt(1,1,1),w.dark,v),bt(c,new Yt(1,1,1),w.iron,M),R(c,w.dark,_-.3,2.75-.1,.1,_/2,0,-1.6),R(c,il(),_,2.75-.35,.2,_/2,0,-u);for(let C of[.1,_-.1])R(c,il(),.2,2.75-.15,u,C,0,-u/2);let I=R(c,w.rust,_+.6,.06,u+.9,_/2,2.75+.02,-u/2+.2);return I.rotation.x=.07,R(c,w.trunk,_+.6,.16,.06,_/2,2.75+.05,.64),R(c,w.concrete,_,.14,1.1,_/2,0,.55),R(c,w.slab,_,.2,.18,_/2,0,1.35),c};n([1235,908],[1304,922],4.4),n([1317,908],[1257,1108],4.8);let s=new Be({roughness:.95,map:ge(512,512,(d,f,u)=>{d.fillStyle="#cdb496",d.fillRect(0,0,f,u);for(let c=0;c<8;c++)for(let _=-1;_<5;_++)d.fillStyle=["#b39a80","#a98f76","#bda387","#b09478"][Math.floor(ut()*4)],d.fillRect(_*128+c%2*64+4,c*64+4,120,56);for(let c=0;c<1800;c++)d.fillStyle=ut()>.5?"rgba(255,240,220,.1)":"rgba(80,55,35,.1)",d.fillRect(ut()*f,ut()*u,1+ut()*5,1+ut()*4)},.55)}),[r]=de(i,it(1207,1050),it(1224,985)),o=(d,f,u,c,_,g)=>{let p=new Ft;return p.moveTo(0,0),p.lineTo(d,0),p.lineTo(d,f),p.lineTo(0,f),p.closePath(),K(r,ne(p,u),s,c,_,g)};o(19,1.1,.22,0,0,0),o(8,.5,.22,0,1.1,0),o(1,.9,.22,11,1.1,0);for(let[d,f,u,c]of[[8.5,.35,5.2,.2],[8.5,1.75,5.2,.2],[8.5,.35,.2,1.6],[13.5,.35,.2,1.6]])R(r,w.slab,u,.72,c,d+u/2,0,f+c/2);R(r,w.trunk,4.8,.3,1.2,11.1,0,1.05);let a=kc(r,10.1,3.35,"black"),l=kc(r,11.3,3.5,"grey");a.rotation.y=Math.PI-.1,l.rotation.y=Math.PI+.2;let h=kc(i,...it(1268,950),"bay");h.rotation.y=2.2;let m=R(i,w.trunk,.5,.3,.35,...(([d,f])=>[d,0,f])(it(1273,968)));m.rotation.y=.4}function S3(i){on(i,w.pavers,[[728,893],[760,897],[840,940],[905,955],[1030,992],[1092,1005],[1140,1018],[1160,1080],[1140,1150],[1075,1180],[1035,1130],[960,1085],[880,1020],[800,985],[738,932]].map(y=>it(...y)),.045);let t=5.91,e=[[1066,1066],[1081,1069],[1090,1034],[1111,1040],[1115,1026],[1138,1030],[1127,1076],[1158,1088],[1145,1142],[1122,1136],[1111,1136],[1100,1180],[1079,1176],[1083,1160],[1060,1153],[1068,1121],[1053,1116]].map(y=>it(...y,t)),n=Y("#ffffff",{roughness:.6,map:ge(512,512,(y,T,I)=>{y.fillStyle="#cfa894",y.fillRect(0,0,T,I);for(let C=0;C<900;C++){y.strokeStyle=ut()>.5?"rgba(170,110,90,.14)":"rgba(245,220,205,.2)",y.lineWidth=1+ut()*4;let E=ut()*T,P=ut()*I;y.beginPath(),y.moveTo(E,P),y.lineTo(E+ut()*40-20,P+ut()*50),y.stroke()}y.strokeStyle="rgba(120,80,66,.45)",y.lineWidth=2;for(let C=0;C<8;C++){y.beginPath(),y.moveTo(0,C*64),y.lineTo(T,C*64);for(let E=0;E<5;E++)y.moveTo(E*128+C%2*64,C*64),y.lineTo(E*128+C%2*64,C*64+64);y.stroke()}},.24)}),s=Y("#27375c",{roughness:.15}),r=Y("#ffffff",{map:Ne("#8f7350","50,35,20",30,.5)}),o=Y("#8a5f58"),a=[],l=Oi(i,n,w.slab,e,t);l.castShadow=!0;let h=new Is([[.085,0],[.085,.07],[.06,.1],[.085,.15],[.08,.22],[.045,.36],[.042,.46],[.065,.5],[.065,.54],[.05,.57],[.075,.62],[.075,.67]].map(([y,T])=>new mt(y,T*.89)),10),m=(y,T,I,C)=>{R(y,r,T,.05,.3,T/2,I,C),R(y,r,T,.18,.3,T/2,I+.64,C),R(y,w.slab,T,.04,.36,T/2,I+.82,C);let E=Math.round(T/.31);bt(y,h,r,ie(E,P=>[(P+.5)*T/E,I+.05,C]));for(let P of[.14,T-.14])R(y,r,.28,.82,.32,P,I,C)},d=(y,T,I,C)=>{let E=(P,F,A,N)=>{let B=new Ft;B.moveTo(-P,-F),B.lineTo(P,-F),B.lineTo(P,1.15),C?B.absarc(0,1.15,P,0,Math.PI,!1):(B.lineTo(P,1.35+F),B.lineTo(-P,1.35+F)),B.lineTo(-P,-F),B.closePath(),K(y,new Ie(B),N,T,I,A).castShadow=!1};E(.78,.16,.02,o),E(.6,0,.04,s),R(y,w.plainWhite,.06,C?1.7:1.35,.04,T,I,.05),R(y,w.plainWhite,1.2,.06,.04,T,I+.85,.05)};e.forEach((y,T)=>{let I=e[(T+1)%e.length],[C,E]=de(i,I,y);if(m(C,E,t,-.2),E<5||T===e.length-1)return;let P=Math.round(E/4.3);for(let F=0;F<P;F++){let A=(F+.5)*E/P;d(C,A,1.2,!1),d(C,A,3.75,!0)}});{let[y,T]=it(1081,1098,t+1),I=4.35,C=new Gt,E=Y("#6f6050");C.position.set(y-.09,t,T+.34),i.add(C);let P=Y("#ffffff",{roughness:.75,map:Ne("#93835f","70,58,38",90,.07)});K(C,new Ut(I-.12,I-.12,.95,40),w.cream,0,.47,0),K(C,new We(I,.17,10,48).rotateX(Math.PI/2),P,0,.98,0);for(let A=0;A<18;A++){let N=A*Math.PI/9,B=R(C,s,.46,.55,.05,Math.sin(N)*(I-.12),.2,Math.cos(N)*(I-.12),N);B.castShadow=!1}let F=ie(21,A=>{let N=A/20,B=N*Math.PI/2;return new mt(Math.max(I*Math.cos(B)**.82*(1-.16*N*N),.66),1+4.3*Math.sin(B)**1.08)});K(C,new Is([...F,new mt(.42,5.5),new mt(.27,5.8),new mt(.2,6.2),new mt(0,6.25)],48),P),K(C,new Ut(.05,.07,1.1,8),E,0,6.7,0),K(C,new ze(.17,12,10),E,0,6.75,0);for(let A=0;A<9;A++){let N=A*Math.PI*2/9,B=F.map(U=>new H(Math.sin(N)*(U.x+.015),U.y+.01,Math.cos(N)*(U.x+.015)));K(C,new Ls(new Dn(B),20,.022,5),E)}}let[f]=de(i,it(1066,1066,t),it(1053,1116,t)),u=new Gt,c=11.2,_=4.2;u.position.x=2.25,f.add(u),R(u,n,c,.8,_,c/2,2.75,_/2),R(u,o,c+.06,.04,_+.03,c/2,3.07,_/2),R(u,w.slab,c+1,.16,_+.8,c/2,0,_/2),bt(u,new Yt(.5,2.7,.5),n,[.25,1.6,2.82,4.04,5.14,6.24,7.36,8.54,9.69,c-.25].map(y=>[y,1.4,_-.3]));for(let y of[.25,c-.25])R(u,n,.5,2.7,.5,y,.05,.3);let g=new Gt;g.position.z=_,u.add(g),m(g,c,3.55,-.18);for(let y of[.15,c-.15]){let T=new Gt;T.position.x=y,T.rotation.y=Math.PI/2,u.add(T),T.position.z=_,m(T,_,3.55,0)}R(u,Y("#8f6f64"),c-.6,2.6,.03,c/2,.16,0),R(u,Y("#5d4a43"),c-.6,.03,_-.7,c/2,2.72,_/2);{let y=new Ft;y.moveTo(-1,0),y.lineTo(1,0),y.lineTo(1,1.65),y.absellipse(0,1.65,1,.75,0,Math.PI,!1),y.closePath(),K(u,new Ie(y),w.dark,c/2,.16,.03);for(let T of[-.47,.47])R(u,w.wood,.86,1.75,.06,c/2+T,.16,.03),R(u,w.bronze,.5,1.2,.03,c/2+T,.45,.07);for(let T of[1.9,c-1.9]){R(u,o,1.75,1.85,.06,T,.7,.02),R(u,w.beigeRoof,1.45,1.55,.05,T,.85,.05);for(let I of[-.35,.35])for(let[C,E]of[[.92,.85],[1.85,.45]])R(u,s,.6,E,.04,T+I,C,.07)}}{let y=new Ft,T=Y("#ffffff",{roughness:.6,map:Ne("#cf9a2c","120,75,20",30,.2)});y.moveTo(-1.42,0),y.lineTo(1.42,0),y.absellipse(0,0,1.42,1.59,0,Math.PI,!1),y.closePath(),K(u,new Ie(y),T,c/2,3.56,.05);for(let[I,C]of[[-.95,"#4f7fb5"],[-.33,"#2b1d24"],[.33,"#2b1d24"],[.95,"#4f7fb5"]])R(u,Y(C),.36,.75,.03,c/2+I,4.05,.07);for(let I of[[.012,1.5,0,3.6],[.012,1.5,-.66,3.6],[.012,1.5,.66,3.6],[1.5,.014,0,4.85]])R(u,o,I[0],I[1],.02,c/2+I[2],I[3],.065)}ae(u,2.42,.25,new Be({roughness:.7,map:ge(1024,106,(y,T,I)=>{y.fillStyle="#d3dae2",y.fillRect(0,0,T,I),y.fillStyle="#24312f",y.font='800 66px "Instrument Sans",sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText("SULTAN SAAD ABUBAKAR III VILLA",T/2,I/2+4,T*.92)})}),5.65,3.38,_+.03);{let y=K(f,new Ut(.065,.065,1.6,10),w.aqua,6.7,t-.1,.5);y.rotation.z=Math.PI/2+.13,y.rotation.y=.5}{let y=Y("#ffffff",{roughness:.45,map:ge(64,512,(F,A,N)=>{F.fillStyle="#8f6c35",F.fillRect(0,0,A,N);for(let B=0;B<900;B++)F.fillStyle=`rgba(${ut()>.6?"225,200,150":"70,45,15"},.16)`,F.fillRect(ut()*A,ut()*N,3+ut()*9,2+ut()*3);F.strokeStyle="#3c2c14",F.lineWidth=3;for(let B=0;B<=N;B+=64)F.beginPath(),F.moveTo(0,B),F.lineTo(A,B),F.stroke()},.15)}),T=_+1.7,I=10.2,C=new Gt;C.position.x=.33,u.add(C);let E=new Ft;E.moveTo(0,.2),E.quadraticCurveTo(.4,.42,0,.64),E.lineTo(-.2,.64),E.lineTo(-.2,.2),E.closePath();let P=K(C,new ui(E,{depth:I+.2,bevelEnabled:!1,curveSegments:10}),y,I+.1,0,T);P.rotation.y=-Math.PI/2,R(C,w.whitewash,I+.3,.2,.34,I/2,0,T-.05),R(C,w.whitewash,I+.4,.12,.34,I/2,.64,T-.02),R(C,w.earth2,I,.66,1.1,I/2,0,T-.7);for(let F of[0,I])R(C,y,.3,.7,1.4,F,0,T-.7);ki(C,ie(60,F=>[[3,3.3,5.4,5.9,6.5,7,7.5,8,8.6,9.2,9.7][F%11]+ut()*.5-.25,.85+ut()*.55,T-.75+ut()*.4,.2+ut()*.16,.18+ut()*.16,.22,F]),"#5a6a3c")}let[p,x]=it(996.7,1048);K(i,new Ut(2.3,2.3,.28,36),w.concrete,p,.14,x),K(i,new Ut(2.05,2.05,.34,36),w.earth2,p,.17,x),ki(i,ie(70,y=>{let T=y*2.4,I=1.75*Math.sqrt(y/70),C=.4+ut()*.1,E=.36+ut()*.1;return[p+Math.cos(T)*I,.52,x+Math.sin(T)*I,C,E,.4,T]}).filter((y,T)=>T%2)),Eu(i,[[1036,990,4.5],[1060,998,4.5]].map(([y,T,I])=>[...it(y,T),I])),D3(i,[[...it(1045,1066,2),4.9,0],[...it(1036.5,1097,2),6.1,.07]]);let[v,M]=it(1160,1036),b=new Gt;b.position.set(v,0,M),b.rotation.y=-.2,i.add(b);let S=Y("#777a7c");for(let y of[-1.5,1.5])for(let T of[-1.5,1.5])R(b,S,.14,9,.14,y,0,T);for(let y of[2.8,5.8,8.8])for(let T of[-1.5,1.5])R(b,S,3,.1,.08,0,y,T),R(b,S,.08,.1,3,T,y,0);R(b,S,4.6,.12,4.6,0,9,0),R(b,w.greyRoof,2.7,1.9,2.7,0,9.12,0)}function b3(i){let t=Y("#ffffff",{map:ge(512,512,(a,l,h)=>{a.fillStyle="#dcc28a",a.fillRect(0,0,l,h);for(let m=0;m<70;m++){let d=ut()*l,f=20+ut()*130,u=a.createLinearGradient(0,0,0,f);u.addColorStop(0,"rgba(70,60,45,.4)"),u.addColorStop(1,"rgba(70,60,45,0)"),a.fillStyle=u,a.fillRect(d,0,3+ut()*16,f)}for(let m=0;m<26;m++)a.fillStyle="rgba(235,225,200,.35)",a.beginPath(),a.ellipse(ut()*l,h*(.6+ut()*.4),8+ut()*40,5+ut()*18,0,0,7),a.fill()},.3)}),e=Y("#e4d6ba",{map:Ne("#ffffff","120,100,70",40,.12)}),n=Y("#6b4a3c"),s=(a,l)=>a.slice(1).forEach((h,m)=>{let d=it(...a[m]),f=it(...h),u=Math.hypot(f[0]-d[0],f[1]-d[1]),c=Math.atan2(d[1]-f[1],f[0]-d[0]),_=Math.max(1,Math.round(u/4));R(i,t,u,l,.22,(d[0]+f[0])/2,0,(d[1]+f[1])/2,c);for(let g=0;g<=_;g++)R(i,t,.38,l+.06,.36,d[0]+(f[0]-d[0])*g/_,0,d[1]+(f[1]-d[1])*g/_,c)});s([[850,940],[921,974],[926,964],[950,967],[1012,993],[1036,1003],[1042,991]],2.7),s([[1090,1005],[1092,999],[1136,1011]],2.7);{let a=[];for(let[l,h,m]of[[872,976,6.2],[940,1008,6.2]]){let[d,f]=it(l,h);for(let u of[1,.66,.34])for(let c of[0,Math.PI/4])for(let _=0;_<4;_++){let g=c+.5+_*Math.PI/2,p=m*u*.72;a.push([d+Math.sin(g)*p,f+Math.cos(g)*p,p*2,g])}}a.forEach(([l,h,m,d],f)=>R(i,w.redPavers,m+.3,.012,.34,l,.046+f%8*.0015,h,d))}{let[a,l]=de(i,it(1042,991,4),it(1090,1005,4)),h=l*.45,m=4,d=new De;d.moveTo(h-1.5,-.2),d.lineTo(h+1.5,-.2),d.lineTo(h+1.5,2.25),d.quadraticCurveTo(h,3.05,h-1.5,2.25),d.closePath(),Fn(a,l,0,m,.3,[d],-.3,e,e),R(a,t,l+.2,.16,.5,l/2,m,-.15),R(a,Y("#2f6f74"),3.4,3.1,.06,h,0,-.9);let f=[],u=[];for(let g=0;g<12;g++)f.push([h-1.38+g*.25,.62,-.12,.035,1.2,.035]);for(let g=0;g<8;g++)u.push([h-1.25+g*.36,1.85,-.14,.13,.95,.02]);for(let g of[.1,1.2,1.42,2.35])f.push([h,g,-.12,2.9,.06,.06]);for(let g of[-1.46,0,1.46])f.push([h+g,1.15,-.12,.08,2.4,.08]);bt(a,new Yt(1,1,1),Y("#8a7350"),f),bt(a,new Yt(1,1,1),w.plainWhite,u),ae(a,4.2,.62,Xe("SHEHU ALIYU II HALL",'800 108px "Instrument Sans",sans-serif',"#2c4a46"),h,3.42,.02);let c=27,_=new Gt;_.position.z=-c/2-.4,a.add(_),R(_,e,l-.6,4.2,c,l/2,0,0),$r(a,w.redRoof,l,c,l/2,4.2,-c/2-.4)}let r=(a,l,h,m=1.2,d=1.3)=>{R(a,Y("#4a3b30"),m+.14,d+.14,.06,l,h-.07,.02),R(a,w.glass,m,d,.05,l,h,.04);for(let f of[-.25,.25])R(a,Y("#4a3b30"),.05,d,.03,l+f*m,h,.07)},o=(a,l,h,m,d,f=e,u=0)=>{let[c,_]=de(i,it(...a,m),it(...l,m));R(c,f,_,m,h-u,_/2,0,-(h+u)/2);let g=new be,p=[[-.9,0,-.9],[_+.9,0,-.9],[_+.9,0,h+.9],[-.9,0,h+.9],[h*.42,2.1,h/2],[_-h*.42,2.1,h/2]].map(([x,v,M])=>[x,v+m,-M]);return g.setAttribute("position",new Kt([[0,1,5],[0,5,4],[2,3,4],[2,4,5],[1,2,5],[3,0,4]].flat().flatMap(x=>p[x]),3)),g.setAttribute("uv",new Kt(new Float32Array(36),2)),g.computeVertexNormals(),K(c,g,Y(d,{roughness:.75,side:Re})),R(c,n,_+1.8,.14,h+1.8,_/2,m-.1,-h/2),[c,_]};{let[a,l]=o([1050,1149],[997.5,1119],12.5,6.2,"#c98f74",Y("#d8d4c9",{map:Ne("#ffffff","120,110,95",40,.1)})),h=(l-.5)/5;for(let u=0;u<5;u++){let c=.25+(u+.5)*h;R(a,Y("#7a7f83"),h-.5,2.5,.06,c,0,.01);let _=ie(9,g=>[c-(h-.7)/2+g*(h-.7)/8,1.25,.05,.03,2.4,.03]);bt(a,new Yt(1,1,1),Y("#5d6265"),_),r(a,c,4.1)}let m=[];for(let u=0;u<16;u++)m.push([l+.8,(u+1)*.1,-1-u*.3,1.3,(u+1)*.2,.32]);bt(a,new Yt(1,1,1),w.concrete,m),R(a,w.concrete,1.5,.2,3,l+.8,3,-7.2);let d=[];for(let u=0;u<16;u+=2)d.push([l+1.42,(u+1)*.2+.45,-1-u*.3,.04,.9,.04]);for(let u=0;u<6;u++)d.push([l+1.5,3.65,-5.9-u*.5,.04,.9,.04]);bt(a,new Yt(1,1,1),w.green,d);let f=R(a,w.green,.06,.06,5.7,l+1.42,2.65,-3.2);f.rotation.x=.588,R(a,w.green,.06,.06,2.8,l+1.5,4.08,-7.2)}{let[a,l]=it(987,1128),h=new Gt,m=Y("#8d3f35"),d=[];h.position.set(a,0,l),h.rotation.y=-.7,i.add(h);for(let f of[-1.1,1.1])for(let u of[-1.1,1.1])d.push([f,4,u,.12,8,.12]);for(let f of[2,4,6,8])for(let u of[-1.1,1.1])d.push([0,f,u,2.2,.08,.08],[u,f,0,.08,.08,2.2]);bt(h,new Yt(1,1,1),m,d),K(h,new Ut(1.15,1.15,2.1,22),w.dark,0,9.1,0),_i(h,w.dark,1.15,0,10.15,0,.3)}{let a=Y("#dcc795",{map:Ne("#ffffff","120,95,55",40,.1)}),l=Y("#e9e3d4"),h=Y("#c4584a",{roughness:.7}),m=1.7,d=3.15,[f,u]=o([985,1112],[921,1055],9.8,6.2,"#cf7a66",a,m),c=u/2,_=3.7,g=3.75,p=(b,S,y)=>{let T=new De;return T.moveTo(b-S,d+.16),T.lineTo(b+S,d+.16),T.lineTo(b+S,y),T.absarc(b,y,S,0,Math.PI,!1),T.closePath(),T};Fn(f,u,0,d,.3,[],-.3,a,a),Fn(f,u,d,6.2,.3,[p(c-g,_/2,4.05),p(c,.95,4.75),p(c+g,_/2,4.05)],-.3,a,a),R(f,a,u,.2,m,c,d-.05,-m/2);for(let b of[.15,u-.15])R(f,a,.3,6.2,m,b,0,-m/2);R(f,l,u+.05,.14,.1,c,d-.02,.03);for(let b of[c-1.6,c+1.6])R(f,l,.3,6.2,.2,b,0,.08);let x=[];for(let[b,S]of[[c-g,_],[c,1.9],[c+g,_]]){for(let y of[d+.28,d+.95])x.push([b,y,-.12,S,.045,.045]);for(let y=0;y<=S/.16;y++)x.push([b-S/2+y*.16,d+.6,-.12,.022,.7,.022])}bt(f,new Yt(1,1,1),w.iron,x),R(f,l,u-.6,.08,m-.3,c,5.98,-m/2-.1);for(let[b,S,y]of[[c-g,_/2,4.05],[c,.95,4.75],[c+g,_/2,4.05]]){K(f,new We(S+.05,.07,6,28,Math.PI),l,b,y,.02);for(let T of[-1,1])R(f,l,.14,y-d-.1,.1,b+T*(S+.05),d+.1,.02)}{let b=new Gt,S=Y("#b39c6c");b.position.z=-m,f.add(b);for(let y of[-1,0,1])R(b,S,y?_+.6:2.6,2.8,.02,c+y*g,d+.15,.01);for(let y of[-1,1])R(b,w.wood,.95,2.1,.07,c+y*g-y*.75,d+.15,.03),r(b,c+y*g+y*.75,d+.95,1,1.2);R(b,w.wood,.95,2.1,.07,c,d+.15,.03)}for(let b of[-1,1]){for(let S of[7.3,10.6])r(f,c+b*S,4.15,1.25,1.3),r(f,c+b*S,.95,1.25,1.2);r(f,c+b*g,.95,1.5,1.2)}R(f,l,1.9,2.6,.08,c,0,.03),R(f,w.wood,1.4,2.35,.08,c,0,.06),R(f,w.slab,3,.16,1.2,c,0,.6);let v=(b,S,y,T=6.1)=>{let I=P=>{let F=new Ft;return F.moveTo(-S/2-P,-P*.4),F.lineTo(S/2+P,-P*.4),F.lineTo(0,y+P),F.closePath(),F};K(f,ne(I(.22),4.4),h,b,T+.12,-3.55),K(f,ne(I(0),.12),a,b,T,.82);let C=Math.atan2(y,S/2),E=Math.hypot(y,S/2)+.3;for(let P of[-1,1]){let F=R(f,l,E,.16,.16,0,0,0);F.position.set(b+P*S/4,T+y/2+.1,.92),F.rotation.z=-P*C}};for(let b of[-1,1])v(c+b*g,4.6,1.75),v(c+b*8.9,3.4,1.15);v(c,2.9,.9),ae(f,4.4,.46,Xe("ABDULLAHI GWANDU",'800 112px "Instrument Sans",sans-serif',"#4b3a2c"),c-8.9,2.72,.03);let M=Math.round(u/.6);for(let b of[0,1])bt(f,new Yt(.6,.2,.16),b?w.plainWhite:w.dark,ie(M,S=>[(S+.5)*.6,.1,1.75]).filter((S,y)=>y%2===b&&Math.abs(S[0]-c)>1.6));ki(f,ie(26,b=>[.6+b*(u-1.2)/25,.3,1.2,.36,.3,.34,b]).filter(b=>Math.abs(b[0]-c)>2))}{let a=[[824,984],[850,1012],[880,1036],[908,1062]].map(l=>it(...l));a.slice(1).forEach((l,h)=>{let m=a[h],d=Math.hypot(l[0]-m[0],l[1]-m[1]),f=Math.atan2(m[1]-l[1],l[0]-m[0]);R(i,w.hedge,d,1.2,1.1,(m[0]+l[0])/2,0,(m[1]+l[1])/2,f);for(let u=0,c=Math.round(d/.6);u<c;u++){let _=(u+.5)/c;R(i,u%2?w.plainWhite:w.dark,d/c,.2,.18,m[0]+(l[0]-m[0])*_-Math.sin(f)*.9,0,m[1]+(l[1]-m[1])*_-Math.cos(f)*.9,f)}})}ki(i,[[1050,1001,1],[1056,1004,.8],[1074,1009,.9],[1080,1010,.7],[1104,1012,.8],[1116,1014,.7],[1030,1006,1.1]].map(([a,l,h],m)=>{let[d,f]=it(a,l);return[d,h*.7,f,h,h,h,m]}));{let[a,l]=it(1200,946),h=[],m=34,d=11;for(let f=0;f<d;f++){let u=3.4*(1-f/d*.7),c=(f+.5)*m/d;for(let _ of[-1,1])for(let g of[-1,1])h.push([a+_*u/2,c,l+g*u/2,.14,m/d,.14]);for(let _ of[-1,1])h.push([a+_*u/2,c,l,.08,.08,u],[a,c,l+_*u/2,u,.08,.08])}bt(i,new Yt(1,1,1),Y("#8c8f92"),h)}{let[a,l]=it(1008,1106),h=new Gt;h.position.set(a,0,l),h.rotation.y=.9,i.add(h);let m=new Ft;[[-1.5,.75],[1.4,.75],[1.55,1.2],[1.2,1.95],[.3,2.05],[-.4,1.7],[-1.35,1.75],[-1.65,1.25]].forEach((d,f)=>f?m.lineTo(...d):m.moveTo(...d)),K(h,new ui(m,{depth:1.1,bevelThickness:.16,bevelSize:.12,bevelSegments:3}).translate(0,0,-.55),Y("#23272d",{roughness:.8}));for(let[d,f]of[[-1.1,.55],[1.15,.45]])for(let u of[-.85,.85]){K(h,new We(f,.04,8,28),w.plainWhite,d,f,u);let c=[];for(let _=0;_<6;_++)c.push(_);for(let _ of c){let g=R(h,w.plainWhite,f*1.9,.035,.035,d,f-.0175,u);g.rotation.z=_*Math.PI/6}}for(let d of[-.3,.3])R(h,w.plainWhite,2.6,.06,.06,-2.7,.62,d)}}function T3(i){let t=[[1142,776],[1258,823],[1218,935],[1110,915]].map(m=>it(...m));on(i,Y("#9a5f50"),t,.06);let e=(m,d,f)=>[m[0]+(d[0]-m[0])*f,m[1]+(d[1]-m[1])*f],n=(m,d)=>e(e(t[0],t[1],m),e(t[3],t[2],m),d),s=(m,d,f,u,c,_)=>on(i,m,[n(d,f),n(u,f),n(u,c),n(d,c)],_),r=Y("#85827f"),o=Y("#d9d4c8");for(let[m,d]of[[.14,.5],[.53,.89]]){s(o,.2,m,.83,d,.07);for(let[_,g]of[[.2,.33],[.33,.515],[.515,.7],[.7,.83]])s(r,_+.004,m+.006,g-.004,d-.006,.08);let f=n(.515,m-.01),u=n(.515,d+.01),c=Math.hypot(u[0]-f[0],u[1]-f[1]);R(i,w.dark,c,.95,.04,(f[0]+u[0])/2,.08,(f[1]+u[1])/2,Math.atan2(f[1]-u[1],u[0]-f[0]))}let a=new Be({transparent:!0,alphaTest:.3,side:Re,roughness:.6,map:ge(64,64,m=>{m.strokeStyle="#8d9292",m.lineWidth=5,m.beginPath(),m.moveTo(0,0),m.lineTo(64,64),m.moveTo(64,0),m.lineTo(0,64),m.stroke()},2.4)});t.forEach((m,d)=>{let f=t[(d+1)%4],u=Math.hypot(f[0]-m[0],f[1]-m[1]),c=Math.atan2(m[1]-f[1],f[0]-m[0]),g=ae(i,u,3.6,a.clone(),(m[0]+f[0])/2,1.9,(m[1]+f[1])/2,c).geometry.attributes.uv;for(let p=0;p<g.count;p++)g.setXY(p,g.getX(p)*u,g.getY(p)*3.6);R(i,w.cream,u,1.1,.18,(m[0]+f[0])/2,0,(m[1]+f[1])/2,c);for(let p=0;p<=8;p++){let[x,v]=e(m,f,p/8);K(i,new Ut(.04,.04,3.9,6),w.greyRoof,x,1.95,v)}});let l=[],h=Y("#8c8f92");for(let[m,d,f]of[[1630,1536,70],[1572,1601,48]]){let[u,c]=it(m,d),_=Math.round(f/4);for(let g=0;g<_;g++){let p=2.6*(1-g/_*.75),x=(g+.5)*f/_;for(let v of[-1,1])for(let M of[-1,1])l.push([u+v*p/2,x,c+M*p/2,.16,f/_,.16]);for(let v of[-1,1])l.push([u+v*p/2,x,c,.1,.1,p],[u,x,c+v*p/2,p,.1,.1])}}bt(i,new Yt(1,1,1),h,l)}function kc(i,t,e,n){let s={bay:"#92502f",black:"#2a2422",grey:"#cfc9c0"}[n],r=new Gt,o=Y(s,{roughness:.42}),a=n,l=a==="grey"?Y("#d8c9a4"):Y("#17110f",{roughness:.5}),h=w.dark,m=(_,g,p=18)=>{let x=[],v=[];g.forEach(([S,y,T,I,C=0,E=0],P)=>{for(let F=0;F<=p;F++){let A=F/p*Math.PI*2,N=Math.cos(A)*I;if(x.push(E+Math.sin(A)*T,S+N*Math.cos(C),y-N*Math.sin(C)),P&&F<p){let B=P*(p+1)+F,U=B-p-1;v.push(U,U+1,B,B,U+1,B+1)}}});let M=new be;return M.setAttribute("position",new Kt(x,3)),M.setIndex(v),M.computeVertexNormals(),K(r,M,_)},d=Y(s,{roughness:.42,side:Re});m(d,[[1.16,-1.02,.02,.03],[1.18,-.98,.15,.2],[1.2,-.86,.25,.31],[1.21,-.66,.29,.35],[1.2,-.4,.28,.33],[1.16,-.1,.28,.33],[1.14,.2,.27,.34],[1.17,.46,.25,.36],[1.2,.64,.21,.3],[1.19,.78,.12,.2],[1.19,.83,.02,.05]]),m(d,[[1.3,.42,.16,.33,.5],[1.42,.62,.15,.28,.7],[1.58,.8,.115,.22,.8],[1.73,.94,.095,.18,.75],[1.83,1.06,.09,.155,.35],[1.83,1.16,.095,.15,-.25],[1.76,1.26,.09,.14,-.75],[1.65,1.36,.075,.115,-.95],[1.53,1.46,.06,.085,-1],[1.45,1.53,.06,.075,-1],[1.41,1.57,.035,.045,-1]]);let f=(_,g)=>m(d,g.map(([p,x,v,M])=>[p,x,v,M??v,-Math.PI/2,_]),12);for(let _ of[-.13,.13]){f(_,[[1.16,.56,.1,.15],[.95,.57,.08,.11],[.75,.58,.058,.07],[.54,.59,.055,.06],[.48,.59,.045],[.3,.585,.033,.04],[.16,.59,.04,.045],[.08,.62,.045,.05]]),f(_*1.15,[[1.2,-.7,.13,.23],[.98,-.7,.11,.19],[.8,-.76,.075,.11],[.62,-.86,.052,.08],[.52,-.87,.045,.055],[.32,-.82,.035,.042],[.16,-.8,.042,.046],[.08,-.77,.046,.05]]);for(let[g,p]of[[1,.64],[1.15,-.755]])K(r,new Ut(.05,.068,.09,12),h,_*g,.045,p)}for(let _ of[-.055,.055]){let g=K(r,new yn(.035,.15,8),o,_,2.02,1.07);g.rotation.x=-.15,K(r,new ze(.02,10,8),h,_*1.55,1.77,1.23)}let u=[],c=new Ut(.5,.18,1,5).translate(0,-.5,0);for(let _=0;_<46;_++){let g=_/45,p=1.6+g*.4-g*g*.02,x=.5+g*.6;for(let v of[-1,1])u.push([v*(.05+.02*Math.sin(_*2.3)),p+.02,x-(1-g)*.05,.07,(v>0?.5:.26)+.1*Math.sin(_*1.7),.045,_])}for(let _=0;_<6;_++)u.push([(_-2.5)*.02,1.99,1.16+_%2*.02,.03,.22,.03,_]);if(bt(r,c,l,u),m(Y(a==="grey"?"#d8c9a4":"#17110f",{side:Re}),[[1.36,-.97,.03,.03,-1.2],[1.25,-1.06,.05,.05,-1.5],[1,-1.09,.075,.07,-1.57],[.7,-1.08,.085,.07,-1.57],[.42,-1.05,.06,.05,-1.57],[.3,-1.04,.01,.01,-1.57]],10),a==="black"){let _=K(r,new ze(.05,10,8),w.plainWhite,0,1.79,1.35);_.scale.set(.8,1.6,.5),_.rotation.x=-.9}if(a==="grey"){let _=Y("#7b7572",{roughness:.5});for(let g=0;g<26;g++){let p=(g%2?1:-1)*(.75+ut()*.9),x=-.8+ut()*1.3;K(r,new ze(1,8,6),_,Math.sin(p)*.265,1.17+Math.cos(p)*.31,x).scale.set(.035+Math.abs(Math.cos(p))*.05,.04+ut()*.07,.05+ut()*.08)}}if(a==="bay"){let _=K(r,new We(.2,.012,6,28),w.plainWhite,0,1.52,.78);_.scale.set(.66,1.18,1),_.rotation.x=-.75}return r.position.set(t,.12,e),i.add(r),r}var w3=(()=>{let i={};return t=>i[t]??=(()=>{let e=new ze(1,t*6,14,0,Math.PI*2,0,Math.PI/2),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getZ(s),a=Math.atan2(o,r),l=.93+.07*Math.abs(Math.cos(a*t/2));n.setX(s,r*l),n.setZ(s,o*l)}return e.computeVertexNormals(),e})()})(),xu=(i,t,e,n,s,r,o=14,a=1)=>{let l=K(i,w3(o),t,n,s,r);return l.scale.set(e,e*a,e),l},yu=(i,t,e,n,s=1)=>{K(i,new Ut(.06*s,.14*s,2.4*s,8),w.gold,t,e+1.1*s,n);for(let[o,a]of[[.35,.34],[.95,.26],[1.45,.18]])K(i,new ze(a*s,12,8),w.gold,t,e+o*s,n);let r=K(i,new We(.34*s,.065*s,8,20,Math.PI*1.55),w.gold,t,e+2.6*s,n);r.rotation.z=Math.PI*.72},vu=(i,t,e,n,s,r)=>{let o=qn.cap??=Y("#ffffff",{roughness:.6,alphaTest:.5,map:ge(1536,256,(l,h,m)=>{l.fillStyle="#5d5557",l.fillRect(0,0,h,m*.6);for(let d=0;d<12;d++){let f=(u,c)=>[(d+.5+u/2)*h/12,c*m];l.beginPath(),l.moveTo(...f(-1,.59)),l.quadraticCurveTo(...f(-.3,.6),...f(-.26,.73)),l.quadraticCurveTo(...f(-.62,.72),...f(-.52,.83)),l.quadraticCurveTo(...f(-.2,.82),...f(0,.98)),l.quadraticCurveTo(...f(.2,.82),...f(.52,.83)),l.quadraticCurveTo(...f(.62,.72),...f(.26,.73)),l.quadraticCurveTo(...f(.3,.6),...f(1,.59)),l.closePath(),l.fill()}})}),a=K(i,new ze(t*1.008,72,10,0,Math.PI*2,0,.6),o,e,n,s);a.scale.y=r,a.castShadow=!1},Wc=(i,t,e,n,s,r=.42,o=11,a=0,l=!0,h=w.whitewash)=>{let m=new Gt;m.position.set(t,a,e),i.add(m);let d=[h,w.brick];for(let f=0;f<o;f++){let u=Math.PI*(f+.5)/o,c=R(m,d[f%2],r,Math.PI*(n+r/2)/o*1.02,.14,Math.cos(u)*(n+r/2),0,0);c.position.y=s+Math.sin(u)*(n+r/2),c.rotation.z=u}if(l){let f=Math.round(s/.55);for(let u of[-1,1])for(let c=0;c<f;c++)R(m,d[(f-c+1)%2],r,s/f*1.01,.14,u*(n+r/2),c*s/f,0)}},jr=(i,t,e,n=0)=>{let s=new De;return s.moveTo(i-t,n),s.lineTo(i+t,n),s.lineTo(i+t,e),s.absarc(i,e,t,0,Math.PI,!1),s.closePath(),s},cl=(i,t,e,n,s,r,o,a=w.cream)=>{let l=new Ft;return l.moveTo(-t/2,0),l.lineTo(t/2,0),l.lineTo(t/2,e),l.lineTo(-t/2,e),l.closePath(),l.holes=s,K(i,ne(l,n),[o,a],0,0,r)};function A3(i,t,e){let n=new Gt,s=(l,h,m,d,f)=>K(n,new Ut(m,h,d,8).rotateY(Math.PI/8),l,0,f+d/2,0),r=qn.shaft??=Y("#ffffff",{map:ge(128,256,(l,h,m)=>{l.fillStyle="#e0cba8",l.fillRect(0,0,h,m),l.strokeStyle="rgba(120,98,72,.4)",l.lineWidth=1.5;for(let d=0;d<8;d++)l.strokeRect(-4,d*32,h+8,32),l.beginPath(),l.moveTo(d%2?40:88,d*32),l.lineTo(d%2?40:88,d*32+32),l.stroke()},[8,3])});{let l=new Ft;l.moveTo(-2.3,0),l.lineTo(2.3,0),l.lineTo(2.3,4.9),l.lineTo(-2.3,4.9),l.closePath(),K(n,ne(l,4.6),Bi(),0,0,-2.3)}R(n,w.brick,4.8,.7,4.8,0,4.85,0),R(n,w.cream,4.2,.9,4.2,0,5.5,0),s(w.cream,2.35,1.85,2,6.4),s(r,1.85,1.72,1.6,8.4);for(let l=0;l<8;l++){let h=new Gt;h.rotation.y=l*Math.PI/4,n.add(h);for(let[m,d,f,u]of[[w.brick,.92,1.45,0],[w.trim,.46,1.02,.03]]){let c=R(h,m,d,f,.08,0,0,1.9404000000000001+u);c.position.y=7.4,c.rotation.x=-.245}}s(w.brick,1.85,1.85,.2,10);let o=qn.rail??=Y("#ffffff",{side:Re,alphaTest:.5,map:ge(256,192,(l,h,m)=>{l.strokeStyle="#dcc6a0",l.lineWidth=13,l.strokeRect(6,6,h-12,m-12),l.lineWidth=8;for(let d of[46,128,210])for(let f of[52,140])for(let u of[0,Math.PI/4])l.save(),l.translate(d,f),l.rotate(u),l.strokeRect(-25,-25,50,50),l.restore();for(let d of[87,169])l.beginPath(),l.arc(d,96,22,0,7),l.stroke()},[8,1])}),a=(l,h)=>{s(w.brick,h+.07,h+.07,.16,l),s(w.cream,h,h*1.38,1.7,l+.16),s(w.brick,h*1.42,h*1.62,.3,l+1.86),s(w.cream,h*1.5,h*1.7,.22,l+2.16),s(w.brick,h*1.74,h*1.74,.5,l+2.38);{let m=K(n,new Ut(h*1.63,h*1.63,.9,8,1,!0).rotateY(Math.PI/8),o,0,l+3.37,0);m.castShadow=!1}R(n,w.dark,.42,1.15,.2,0,l+2.9,h*.86);for(let m=0;m<8;m++){let d=m*Math.PI/4,f=new Gt;f.rotation.y=d,n.add(f);let u=R(f,w.brick,.62,1.05,.08,0,l+.48,h*1.18*.94);u.rotation.x=.27;let c=R(f,w.cream,.3,.72,.08,0,l+.64,h*1.18*.94+.03);c.rotation.x=.27;let _=d+Math.PI/8;R(n,w.brick,.2,1.05,.2,Math.sin(_)*h*1.66,l+2.88,Math.cos(_)*h*1.66)}};s(r,1.62,1.5,10.6,10.1),a(20.7,1.5),s(r,1.38,1.26,11.9,24.1),a(35.95,1.26),s(w.cream,.98,.95,2.3,39.35),s(w.brick,1.2,1.2,.22,41.6),K(n,new yn(1.08,5.8,8).rotateY(Math.PI/8),w.gold,0,44.7,0),K(n,new Ut(.03,.03,.9),w.gold,0,47.8,0);for(let[l,h,m]of[[11.4,8,1.5],[26,8.4,1.27]])for(let d=0;d<4;d++){let f=new Gt;f.rotation.y=d*Math.PI/2,n.add(f),R(f,w.brick,.56,h+.3,.1,0,l-.15,m*.985);for(let u of[.33,.66])R(f,w.trim,.32,.05,.1,0,l+h*u,m*.985+.04);R(f,w.dark,.32,h,.1,0,l,m*.985+.03)}n.position.set(t,0,e),i.add(n)}var Zr=(i,t,e,n,s,r)=>{let o=new Ft,a=e-n;return[[-a,-e],[a,-e],[e,-a],[e,a],[a,e],[-a,e],[-e,a],[-e,-a]].forEach((l,h)=>h?o.lineTo(...l):o.moveTo(...l)),o.closePath(),K(i,ne(o,r).rotateX(-Math.PI/2),t,0,s,0)},sl=(i,t,e,n,s)=>{let r=s-n;Zr(i,w.brick,t-.3,e,n,r*.3),Zr(i,w.brick,t-.12,e,n+r*.3,r*.45),Zr(i,w.brick,t,e,n+r*.75,r*.22),Zr(i,w.cream,t-.1,e,s-.02,.02)},Bi=()=>qn.ashlar??=Xn(new Be({roughness:.85,map:ge(256,256,(i,t)=>{for(let e=0;e<4;e++)for(let n=-1;n<3;n++)i.fillStyle=["#dfcfb2","#d9c8aa","#e2d3b8","#dccbaf"][(n+4+e*3)%4],i.fillRect(n*128+e%2*64,e*64,128,64);i.strokeStyle="rgba(120,98,72,.55)",i.lineWidth=2;for(let e=0;e<4;e++){i.strokeRect(-9,e*64,t+18,64);for(let n=0;n<3;n++)i.beginPath(),i.moveTo(n*128+e%2*64,e*64),i.lineTo(n*128+e%2*64,e*64+64),i.stroke()}},[.56,.56])}),"stone");function E3(i){let t=new Gt,e=new Be({roughness:.85,map:ge(512,512,(U,O)=>{let W=O/2;U.fillStyle="#a14d2b",U.fillRect(0,0,O,O),U.lineJoin="miter";let k=(G,ft,yt,J)=>{U.strokeStyle=yt,U.lineWidth=J*W;for(let ot=-1;ot<3;ot++)for(let vt=-1;vt<3;vt++){let wt=ot*W+G,xt=vt*W+ft,Vt=(ot+vt)%2?-1:1,le=.195*W;U.strokeRect(wt-le,xt-le,le*2,le*2);for(let tt of[0,1]){U.beginPath();for(let[ct,gt]of[[.2,.2],[.36,.2],[.5,-.01],[.64,.2],[.8,.2]])tt?U.lineTo(wt+gt*Vt*W,xt+ct*W):U.lineTo(wt+ct*W,xt+gt*Vt*W);U.stroke()}}};k(3,7,"#5f2814",.15),k(0,0,"#ecd9ae",.15),k(0,0,"#c9b184",.018)},2.2)}),n=Y("#b98068",{roughness:.8}),s=Y("#b9b4a8",{roughness:.5}),r=Y("#7a6a58"),o=Xn(Y("#4a2c1b",{roughness:.5}),"wood"),a=Y("#84745f"),l=Y("#c4a67a",{roughness:.7}),h=Y("#4a3628"),m=Y("#6b3f2e",{roughness:.7}),d=Y("#dcc47c",{roughness:.7}),f=Y("#b9a98a",{roughness:.4}),u=Y("#ffffff",{roughness:.6,map:ge(256,128,(U,O,W)=>{for(let k=0;k<12;k++)for(let G=0;G<4;G++)U.fillStyle=(k+G)%2?["#b08d76","#a47c64","#bd9d86"][(k*5+G)%3]:["#e0d3bf","#d6c7b1"][(k+G*3)%2],U.fillRect(k*O/12,G*W/4,O/12-1,W/4-1)})}),c=(U,O,W,k)=>{K(U,new Ut(.17,.1,.34,6),f,O,W,k);for(let G=0;G<6;G++){let ft=G*Math.PI/3,yt=R(U,w.dark,.022,.36,.022,O+Math.sin(ft)*.14,W-.18,k+Math.cos(ft)*.14);yt.castShadow=!1}K(U,new yn(.2,.26,6),w.dark,O,W+.3,k),K(U,new yn(.11,.16,6).rotateX(Math.PI),w.dark,O,W-.24,k)},_=new be;{let U=[];for(let O=0;O<34;O++){let W=O*2.4,k=Math.cos(W),G=Math.sin(W),ft=1.15-O/34*1.05,yt=(ot,vt,wt)=>[k*ot-G*wt,vt,G*ot+k*wt],J=ot=>[1.05*ot,ft*ot-.75*ot*ot*(.5+ft*.5)];for(let ot=0;ot<16;ot++){let vt=(ot+1.5)/17.5,[wt,xt]=J(vt),[Vt,le]=J(Math.min(1,vt+.045)),tt=.17*Math.sin(Math.PI*(vt*.85+.1));for(let ct of[-1,1])U.push(...yt(wt,xt,0),...yt(Vt,le,0),...yt(wt+.09,xt+.03,ct*tt))}}_.setAttribute("position",new Kt(U,3)),_.computeVertexNormals()}let g=i("takbir.webp"),p=Y("#ffffff",{map:Ne("#b56136","90,40,20",0,.1)}),x={south:i("south.webp"),west:i("west.webp"),westRight:i("west-right.webp"),southRight:i("south-right.webp"),southLeft:i("south-left.webp"),northRight:i("north-right.webp"),north:i("north.webp"),northLeft:i("north-left.webp"),east:i("east.webp"),eastFlank:i("east-flank.webp"),eastRight:i("east-right.webp")},v=Bi(),M=new Be({roughness:.7,map:ge(128,64,(U,O,W)=>{for(let k=0;k<8;k++)for(let G=0;G<4;G++)U.fillStyle=["#b9a68d","#a38d74","#cdbda4","#93806b"][(k*3+G*5+k*G%3)%4],U.fillRect(k*16,G*16,15,15)},[6,1])}),b=new Be({color:"#ffffff",metalness:.32,roughness:.34,emissive:"#5a3600",emissiveIntensity:.25,map:ge(1024,256,(U,O,W)=>{U.fillStyle="#e0a838",U.fillRect(0,0,O,W);for(let k=0;k<64;k++)for(let G=0;G<14;G++)U.fillStyle=`rgba(${ut()>.5?"255,225,140":"120,70,0"},${ut()*.14})`,U.fillRect(k*16,G*18.3,16,18.3);U.strokeStyle="rgba(110,66,8,.2)",U.lineWidth=1;for(let k=0;k<64;k++)U.beginPath(),U.moveTo(k*16,0),U.lineTo(k*16,W),U.stroke();for(let k=0;k<14;k++)U.beginPath(),U.moveTo(0,k*18.3),U.lineTo(O,k*18.3),U.stroke()})});R(t,w.path,58,.3,58,0,0,0);let S=(U,O,W,k,G,ft,yt)=>{let J=new Ft;return J.moveTo(-O/2,0),J.lineTo(O/2,0),J.lineTo(O/2,W),J.lineTo(-O/2,W),J.closePath(),K(U,ne(J,k),v,G,ft,yt-k/2)},y=23.9,T=5.55,I=19.9,C=7.48,E=16.4,P=9.47,F=8.7,A=16.13,N=20.9;R(t,v,N*2,T-1,N*2,0,.2,0),R(t,w.trim,y*2-.9,.25,y*2-.9,0,4.72,0),sl(t,y,.01,4.85,T),R(t,w.cream,I*2-.7,C-T,I*2-.7,0,T-.3,0),sl(t,I,.01,6.86,C),Zr(t,v,E-.35,2.6,C-.3,P-C),sl(t,E,2.7,8.84,P);{let U=F-.45,O=U-1.9,W=P,k=15.35,G=[],ft=[],yt=(...ot)=>ot.forEach(([vt,wt,xt])=>{G.push(vt,wt,xt),ft.push(vt+xt,wt)});for(let ot=0;ot<4;ot++){let vt=ot*Math.PI/2,wt=(xt,Vt,le)=>[xt*Math.round(Math.cos(vt))+le*Math.round(Math.sin(vt)),Vt,le*Math.round(Math.cos(vt))-xt*Math.round(Math.sin(vt))];yt(wt(-U,W,U),wt(U,W,U),wt(O,k,U)),yt(wt(-U,W,U),wt(O,k,U),wt(-O,k,U)),yt(wt(U,W,U),wt(U,k,O),wt(O,k,U))}let J=new be;J.setAttribute("position",new Kt(G,3)),J.setAttribute("uv",new Kt(ft,2)),J.computeVertexNormals(),K(t,J,v,0,0,0)}sl(t,F,2.1,15.24,A);for(let U=0;U<4;U++){let O=new Gt;O.rotation.y=U*Math.PI/2,t.add(O);let W=y-.45;if(U!==1)for(let tt of[-1,1]){let ct=new Ft;ct.moveTo(-5.75,0),ct.lineTo(5.75,0),ct.lineTo(5.75,4.5),ct.lineTo(-5.75,4.5),ct.closePath(),ct.holes=ie(4,gt=>jr((gt-1.5)*1.99,.8,3.12,.6)),K(O,ne(ct,.4),v,tt*13.7,.35,W-.28),R(O,w.pink,11.4,.3,W-N,tt*13.7,.2,(W+N)/2),S(O,.4,4.4,3,tt*8.1,.3,22.3),R(O,a,11.3,4.25,.04,tt*13.7,.5,N+.02),R(O,a,.04,4.25,2.1,tt*8.33,.5,22),R(O,a,11.3,.04,2.2,tt*13.7,4.68,22.05);for(let gt=0;gt<4;gt++){let Z=tt*(10.71+gt*1.99),nt=N+.03;if(Wc(O,Z,W+.12,.76,2.52,.23,9,.95,!0,w.trim),gt){R(O,w.brick,1.02,2.65,.1,Z,.95,nt),R(O,w.slot,.68,2.3,.06,Z,1.1,nt+.05);for(let st of[1.85,2.6])R(O,w.dark,.68,.05,.05,Z,st,nt+.08);R(O,w.brick,1.25,.22,.16,Z,3.5,nt+.02)}else R(O,w.brick,1.5,3.2,.1,Z,.5,nt),R(O,o,1.2,2.95,.08,Z,.5,nt+.04),R(O,w.dark,.03,2.4,.04,Z,.5,nt+.09),ae(O,1.1,.45,e,Z,3.15,nt+.1)}c(O,tt*14.69,3.35,22.2),R(O,w.dark,.03,.95,.03,tt*14.69,3.8,22.2)}for(let tt of[-1,1])for(let ct=0;ct<3;ct++)xu(O,w.copper,1.55,tt*(9.65+ct*3.7),T-.15,21.9,14,.83),xu(O,w.copper,1.58,tt*(8+ct*3.58),C-.15,16.5,14,.81);let k=26.46,G=16.32,ft=9.58,yt=[[-4.82,.77,3.55],[-2.63,.77,3.55],[0,1.21,5.05],[2.63,.77,3.55],[4.82,.77,3.55]];U!==1&&cl(O,G,9.1,.5,yt.map(tt=>jr(...tt)),k-.5,v,w.cream);let J=(tt,ct,gt,Z,nt=[])=>{let st=new Ft;st.moveTo(tt,gt),st.lineTo(ct,gt),st.lineTo(ct,Z),st.lineTo(tt,Z),st.closePath(),st.holes=nt;let _t=K(O,new Ie(st),e,0,0,k+.03);_t.castShadow=!1},ot=(tt,ct,gt,Z)=>R(O,w.trim,gt,Z,.1,tt,ct,k+.02),vt=(tt,ct,gt,Z)=>{ot((tt+ct)/2,Z-.12,ct-tt,.12),ot(tt+.06,gt,.12,Z-gt),ot(ct-.06,gt,.12,Z-gt)};if(U!==1){for(let tt of[-1,1]){let[ct,gt]=tt<0?[-8.04,-6]:[6,8.04];J(ct+.12,gt-.12,.72,6.86),vt(ct,gt,.6,6.98),ot((ct+gt)/2,.6,gt-ct,.12),ae(O,gt-ct,.34,M,(ct+gt)/2,.44,k+.06)}{let tt=new Ft,ct=5.7,gt=6.86;tt.moveTo(-ct,3.6);for(let[nt,st,_t]of yt){let pt=st+.42;tt.lineTo(Math.max(nt-pt,-ct),_t);for(let Ot=0;Ot<=14;Ot++){let Et=Math.PI*(1-Ot/14);tt.lineTo(dn.clamp(nt+Math.cos(Et)*pt,-ct,ct),_t+Math.sin(Et)*pt)}}tt.lineTo(ct,3.6),tt.lineTo(ct,gt),tt.lineTo(-ct,gt),tt.closePath();let Z=K(O,new Ie(tt),e,0,0,k+.03);Z.castShadow=!1,vt(-5.82,5.82,3.55,6.98)}for(let[tt,ct,gt]of yt){Wc(O,tt,k+.06,ct,gt-.35,.3,ct>1?11:7,.35,!0,w.trim);let Z=K(O,new We(ct+.37,.06,6,28,Math.PI),w.trim,tt,gt,k+.05);Z.castShadow=!1}{let tt=K(O,new Ut(.28,.28,.12,16).rotateX(Math.PI/2),w.brick,0,6.87,k+.1);tt.castShadow=!1}R(O,r,G-1,6.4,.1,0,.3,k-2.94);for(let tt of[-2.63,0,2.63])R(O,o,tt?1.5:2,tt?3.3:4.2,.08,tt,.35,k-2.86),ae(O,tt?1.2:1.6,.55,w.slot,tt,tt?3.2:4.05,k-2.8),R(O,w.slot,.04,tt?2.5:3.3,.03,tt,.4,k-2.81)}let wt=(tt,ct,gt,Z,nt)=>{let st=new Gt;st.position.set(gt,0,Z),st.rotation.y=nt,O.add(st),R(st,w.trim,ct,1.36,.08,0,7.54,0),ae(st,ct-.26,1.1,tt,0,8.22,.05);let _t=K(st,new Ut(.12,.12,ct+.2,8).rotateZ(Math.PI/2),w.brick,0,7.14,.03);_t.castShadow=!1},xt=["south","east","north","west"][U];if(U!==1)wt(x[xt]||p,16.14,0,k+.03,0);else{let tt=k+1.3,ct=(Z,nt,st,_t,pt,Ot)=>{S(O,Z,nt,st,_t,pt,Ot)};ct(G,9.1,.5,0,0,k-.25),ct(8.5,9.1,1.6,0,0,k+.47);let gt=(Z,nt,st,_t=.75,pt=6.82)=>{let Ot=new Ft;Ot.moveTo(Z,_t),Ot.lineTo(nt,_t),Ot.lineTo(nt,pt),Ot.lineTo(Z,pt),Ot.closePath();let Et=K(O,new Ie(Ot),e,0,0,st+.03);Et.castShadow=!1;for(let Wt of[Z,nt])R(O,w.trim,.12,pt-_t+.18,.1,Wt,_t-.08,st+.02);for(let Wt of[_t-.12,pt-.02])R(O,w.trim,nt-Z+.12,.12,.1,(Z+nt)/2,Wt,st+.02)};for(let Z of[-1,1]){let[nt,st]=Z<0?[-8.04,-4.37]:[4.37,8.04];gt(nt,st,k),wt(Z>0?x.eastFlank:p,3.8,Z*6.2,k+.03,0),gt(...Z<0?[-4.09,-2.82]:[2.82,4.09],tt-.03,1.76)}gt(-4.09,4.09,tt-.03,.4,1.44),wt(x.east,8.4,0,tt,0);for(let Z of[-1,1]){let nt=new Ft;nt.moveTo(-.34,.75),nt.lineTo(.34,.75),nt.lineTo(.34,6.82),nt.lineTo(-.34,6.82),nt.closePath();let st=Z*4.26,_t=k+.65,pt=K(O,new Ie(nt),e,st+Z*.02,0,_t,Z*Math.PI/2);pt.castShadow=!1;for(let Et of[-.4,.4])R(O,w.trim,.05,6.3,.1,st,.64,_t+Et);for(let Et of[.63,6.8])R(O,w.trim,.05,.12,.8,st,Et,_t);R(O,w.trim,.06,1.36,.94,st,7.54,_t);let Ot=new Ft;Ot.moveTo(-.34,7.67),Ot.lineTo(.34,7.67),Ot.lineTo(.34,8.77),Ot.lineTo(-.34,8.77),Ot.closePath(),K(O,new Ie(Ot),e,st+Z*.04,0,_t,Z*Math.PI/2).castShadow=!1,R(O,w.brick,.14,.2,1.26,st,7.04,_t)}ae(O,4.9,5.07,g,0,4.24,tt+.03);for(let Z of[-2.51,2.51])R(O,w.trim,.14,5.22,.1,Z,1.64,tt);for(let Z of[1.62,6.8])R(O,w.trim,5.16,.12,.1,0,Z,tt);for(let[Z,nt,st]of[[.06,9.03,.2],[.22,9.21,.26],[.35,9.45,.19]])R(O,w.brick,8.5+Z*2,st,1.8,0,nt,tt-.9+Z);for(let Z of[-1,1]){S(O,11.4,4.45,2.6,Z*13.7,.35,W-1.18);for(let[nt,st]of[[9.35,1.05],[10.85,.62],[12.8,.62],[14.4,.62],[16.4,.62],[18.05,.62]]){let _t=st>1,pt=2.95,Ot=_t?.45:.6;if(R(O,n,st+.42,pt+.05,.07,Z*nt,Ot,W+.13),R(O,n,st+.75,.36,.1,Z*nt,Ot+pt,W+.14),R(O,_t?w.dark:w.slot,st,pt,.06,Z*nt,Ot,W+.15),_t)for(let Et of[-1,1])for(let Wt=0;Wt<4;Wt++)K(O,new ze(.1,8,6),w.dark,Z*nt+Et*.26,Ot+.5+Wt*.68,W+.18).scale.set(.8,1.6,.35);else{for(let Et of[-1,1])R(O,s,.045,pt,.05,Z*nt+Et*(st/2-.02),Ot,W+.17);for(let Et=0;Et<5;Et++)R(O,s,st,.05,.05,Z*nt,Ot+Et*(pt-.05)/4,W+.17);for(let Et=0;Et<4;Et++){let Wt=K(O,new We(.17,.018,4,8),r,Z*nt,Ot+.37+Et*pt/4,W+.18);Wt.castShadow=!1}}}Z>0&&(ae(O,1.35,.2,Xe("\u0645\u0643\u062A\u0628 \u0627\u0644\u0625\u0645\u0627\u0645 \u0627\u0644\u062C\u0627\u0645\u0639",'700 112px "Geeza Pro","Noto Naskh Arabic",serif',"#23201d",1024,150),9.35,4.22,W+.16),ae(O,1.35,.17,Xe("OFFICE OF THE CHIEF IMAM",'800 76px "Instrument Sans",sans-serif',"#23201d",1024,120),9.35,4.02,W+.16))}}for(let tt of[-1,1]){let ct=new Ft;ct.moveTo(-4.35,0),ct.lineTo(4.35,0),ct.lineTo(4.35,9.1),ct.lineTo(-4.35,9.1),ct.closePath();let gt=K(O,ne(ct,.4),v,tt*(G/2-.4),0,k-4.35,tt*Math.PI/2);wt(x[xt+(tt>0?"Right":"Left")]||p,8.5,tt*(G/2+.03),k-4.35,tt*Math.PI/2)}if(U===1){R(O,n,.08,3,1.04,G/2+.02,.6,k-1.5),R(O,n,.12,.34,1.35,G/2+.03,3.6,k-1.5),R(O,w.slot,.06,2.95,.62,G/2+.06,.6,k-1.5);for(let tt=0;tt<5;tt++)R(O,s,.06,.05,.62,G/2+.08,.6+tt*.725,k-1.5)}R(O,w.cream,G-.4,.3,8.7,0,ft-.4,k-4.4),R(O,v,G-.6,3.6,.3,0,5.6,k-8.55);for(let[tt,ct,gt]of[[.06,9.03,.18],[.22,9.21,.24],[.35,9.45,.13]]){R(O,w.brick,G+tt*2,gt,.6,0,ct,k-.3+tt);for(let Z of[-1,1])R(O,w.brick,.6,gt,8.7,Z*(G/2-.3+tt),ct,k-4.35)}let Vt=K(O,new ze(2.81,36,20,0,Math.PI*2,0,Math.PI*.55),b,0,ft+.42,k-3.6);if(Vt.scale.y=1.185,vu(O,2.81,0,ft+.42,k-3.6,1.185),yu(O,0,13.2,k-3.6,.77),U!==1)for(let tt=0;tt<3;tt++)R(O,l,12,.14,2.1-tt*.42,0,.12+tt*.14,k+1-tt*.21);if(U===3)for(let tt of[-1,1]){R(O,u,2.2,.62,1.5,tt*7.15,.28,k+.85),R(O,w.dark,1.9,.02,1.2,tt*7.15,.9,k+.85);let ct=8.9,gt=18.9,Z=24,nt=27.2,st=[],_t=[];R(O,h,gt-ct,.1,nt-Z,tt*(ct+gt)/2,.28,(Z+nt)/2);let pt=(Wt,se,_e,X)=>{let Fe=Math.hypot(_e-Wt,X-se),he=Math.round(Fe/.29),Ae=Math.atan2(se-X,_e-Wt);for(let Me=0;Me<=he;Me++)_t.push([Wt+(_e-Wt)*Me/he,.88,se+(X-se)*Me/he]);for(let Me of[.62,1.2])st.push([(Wt+_e)/2,Me,(se+X)/2,Fe,1,1,Ae]);let At=Math.round(Fe);for(let Me=0;Me<At;Me++)R(O,Me%2?d:m,Fe/At*.99,.26,.24,Wt+(_e-Wt)*(Me+.5)/At,.26,se+(X-se)*(Me+.5)/At,Ae)};pt(tt*ct,nt,tt*gt,nt),pt(tt*ct,Z,tt*ct,nt),pt(tt*gt,Z,tt*gt,nt),bt(O,new Yt(.05,1.15,.05),w.dark,_t),bt(O,new Yt(1,.045,.045),w.dark,st);for(let Wt of[.75,-.75]){let se=R(O,w.dark,1.35,.045,.045,tt*(ct+1.4),.88,nt+.04);se.rotation.z=Wt}ki(O,ie(5,Wt=>[tt*(ct+2.6+Wt*1.75),.95,25.5+Wt%2*.5,.72+Wt*7%4*.09]));let Ot=tt*(ct+.95),Et=25.1;K(O,new Ut(.045,.06,2.7,10),w.dark,Ot,1.6,Et),K(O,new Ut(.12,.2,.5,10),w.dark,Ot,.5,Et),R(O,w.dark,.7,.05,.05,Ot,2.85,Et);for(let Wt of[-1,1])c(O,Ot+Wt*.34,3.2,Et)}for(let tt of U===0?[-1]:[]){let ct=ie(4,gt=>[tt*(10.71+gt*1.99),25.9]);R(O,w.pink,10,.02,.9,tt*13.7,.3,24.3);for(let[gt,Z]of ct){for(let[nt,st,_t,pt]of[[0,.6,1.36,.16],[0,-.6,1.36,.16],[.6,0,.16,1.1],[-.6,0,.16,1.1]])R(O,m,_t,.2,pt,gt+nt,.3,Z+st);R(O,h,1.1,.06,1.1,gt,.3,Z)}bt(O,new Ut(.15,.2,.6,9),w.trunk,ct.map(([gt,Z])=>[gt,.6,Z])),bt(O,_,Y("#4d7a38",{side:Re}),ct.map(([gt,Z],nt)=>[gt,.9,Z,1.3,1.45,1.3,nt*1.3]))}let le=K(O,new Ut(7.25,7.25,.75,48),w.cream,0,P+.3,8.7);le.castShadow=!1,K(O,new Ut(7.5,7.35,.4,48),w.brick,0,P+.85,8.7);for(let tt=0;tt<13;tt++){let ct=(tt-6)*.235,gt=R(O,w.brick,.5,.5,.1,Math.sin(ct)*7.25,P+.08,8.7+Math.cos(ct)*7.25);gt.rotation.y=ct}_i(O,w.lead,7.4,0,P+1.05,8.9,.67),_i(O,w.lead,2.8,10.85,P,10.85,1.04)}R3(t);for(let U of[-1,1])for(let O of[-1,1])A3(t,U*21.6,O*21.6);for(let U of[-1,1])for(let O of[-1,1])K(t,new Ut(1.46,1.46,.95,24),w.lead,U*5.65,A+.48,O*5.65),_i(t,w.lead,1.46,U*5.65,A+.95,O*5.65,1.03);K(t,new Ut(5.55,5.75,1.4,48),w.brick,0,A+.7,0),bt(t,new Yt(.34,.7,.2),w.cream,ie(40,U=>{let O=U/40*Math.PI*2;return[Math.sin(O)*5.66,A+.95,Math.cos(O)*5.66,1,1,1,O]})),K(t,new Ut(5.95,5.6,.45,48),w.brick,0,A+1.6,0),K(t,new Ut(5.7,5.95,.4,48),w.brick,0,A+2,0);let B=K(t,new ze(5.5,64,28,0,Math.PI*2,0,Math.PI*.55),b,0,A+3,0);return B.scale.y=1.11,vu(t,5.5,0,A+3,0,1.11),yu(t,0,25.1,0,1.48),t}function R3(i){let t=[],e=[],n=[],s=[],r=[],o=Y("#4a3628"),a=Y("#ddd8cc",{roughness:.6}),l=(f,u,c,_,g=.08)=>{let p=Math.hypot(c-f,_-u),x=Math.round(p/.75),v=Math.atan2(u-_,c-f);for(let M=0;M<x;M++)(M%2?e:t).push([f+(c-f)*(M+.5)/x,g,u+(_-u)*(M+.5)/x,p/x*.99,1,1,v])},h=28.3;for(let f of[-1,1])for(let u of[-1,1])l(f*9,u*h,f*h,u*h,.34),l(f*h,u*9,f*h,u*h,.34);for(let[f,u,c,_]of[[10.3,24.7,30.1,33.6],[-26.8,-11.5,31.2,34.4],[8.5,27,-33.6,-31],[-27,-11.5,-33.8,-31],[31.7,34.8,-28,-11],[31.7,34.8,-8,.5]]){let g=u-f,p=_-c,x=g>p,v=Math.round(Math.max(g,p)/1.15);R(i,o,g,.12,p,(f+u)/2,.02,(c+_)/2);let M=[[f,c,u,c],[u,c,u,_],[u,_,f,_],[f,_,f,c]];for(let[b,S,y,T]of M){l(b,S,y,T);let I=Math.hypot(y-b,T-S),C=Math.atan2(S-T,y-b),E=Math.round(I/.32);for(let P of[.45,.95])n.push([(b+y)/2,P-.1,(S+T)/2,I,1,1,C]);for(let P=0;P<E;P++)s.push([b+(y-b)*P/E,.5,S+(T-S)*P/E])}for(let b=0;b<v;b++){let S=(b+.5)/v,y=(b%2-.5)*.7;r.push([x?f+g*S:(f+u)/2+y,.4,x?(c+_)/2+y:c+p*S,.62+b*7%4*.08])}}let m=new Yt(1,.22,.2);bt(i,m,w.brick,t),bt(i,m,w.cream,e),bt(i,new Yt(1,.04,.04),w.dark,n),bt(i,new Yt(.035,.85,.035),w.dark,s),ki(i,r);let d=[[25.9,-25.6],[25.9,-20.2],[25.9,-15.6],[25.9,-11.6],[22.4,-26],[17.2,-26],[12.6,-26]];bt(i,new Ut(.05,.07,1.1,7),w.trunk,d.map(([f,u])=>[f,.85,u])),bt(i,new Ut(.5,.55,.18,14),w.brick,d.map(([f,u])=>[f,.38,u])),ki(i,d.map(([f,u],c)=>[f,1.65,u,.42+c%3*.06]),"#8aa63c");for(let[f,u]of[[17.15,-4.9],[4.8,17.15],[-4.3,17.15],[3.6,-17.15],[-4.7,-17.15],[-17.15,-4.6]]){R(i,a,1.25,2.1,1.25,f,7.45,u);for(let c of[-.31,.31])for(let _ of[-.31,.31])K(i,new Ut(.24,.24,.03,16),w.dark,f+c,9.57,u+_)}}function C3(i,[t,e],n,s,r,o){let a=new Gt;a.position.set(t,.6,e),a.rotation.y=n,i.add(a);let l=qn.gate??=(()=>{let u=(c,_,g,p)=>{for(let x of[0,Math.PI/4])c.save(),c.translate(_,g),c.rotate(x),c.strokeRect(-p,-p,p*2,p*2),c.restore()};return{stone:Xn(new Be({roughness:.75,map:ge(512,512,(c,_,g)=>{c.fillStyle="#b9a184",c.fillRect(0,0,_,g);for(let p=0;p<8;p++)for(let x=-1;x<4;x++)c.fillStyle=["#e2cfb0","#dcc7a6","#e6d5b8","#d8c3a3"][Math.floor(ut()*4)],c.fillRect(x*170.7+p%2*85+1.5,p*64+1.5,168,61);for(let p=0;p<90;p++)c.fillStyle="rgba(150,110,70,.07)",c.fillRect(ut()*_,ut()*g,30+ut()*90,2)},.36)}),"stone"),iron:new Be({transparent:!0,side:Re,roughness:.5,alphaTest:.4,map:ge(512,768,(c,_,g)=>{c.strokeStyle="#23211f",c.lineWidth=11,c.strokeRect(6,6,_-12,g-12),c.beginPath(),c.moveTo(0,300),c.lineTo(_,300),c.moveTo(0,530),c.lineTo(_,530),c.moveTo(_/2,300),c.lineTo(_/2,g),c.lineWidth=20,c.stroke(),c.lineWidth=8;for(let[p,x]of[[128,415],[384,415],[128,650],[384,650]]){u(c,p,x,42),u(c,p,x,78);for(let v=0;v<8;v++){let M=v*Math.PI/4;c.beginPath(),c.moveTo(p+Math.cos(M)*56,x+Math.sin(M)*56),c.lineTo(p+Math.cos(M)*118,x+Math.sin(M)*112),c.stroke()}}for(let p of[130,175,220])c.beginPath(),c.arc(_/2,300,p,Math.PI,0),c.stroke();u(c,_/2,150,46),u(c,_/2,150,84)})}),star:(()=>{let c=new Ft;for(let g=0;g<16;g++){let p=g*Math.PI/8,x=g%2?.13:.2;(g?c.lineTo.bind(c):c.moveTo.bind(c))(Math.cos(p)*x,Math.sin(p)*x)}c.closePath();let _=new De;return _.absarc(0,0,.035,0,7,!0),c.holes=[_],ne(c,.05)})(),black:Y("#2b2624",{roughness:.4}),rib:Y("#b98a1f",{metalness:.3,roughness:.4}),marble:Y("#e9d5bb",{roughness:.4}),red:Y("#8c4330",{roughness:.4}),cap:Y("#b8582c",{roughness:.7}),coping:Y("#5a322b")}})(),h=(u,c,_,g,p,x,v)=>[[0,.09],[1,0]].forEach(([M,b])=>{let S=g+M*x/2;for(let T=0;T<v;T++){let I=Math.PI*(T+.5)/v,C=1+.1*(1-Math.abs(Math.cos(I))),E=R(u,(T+M)%2?l.marble:l.red,x/2,Math.PI*(S+x/4)/v*1.06,.16,c+Math.cos(I)*(S+x/4),0,_-.06+(1-M)*-.06);E.position.y=p+Math.sin(I)*(S+x/4)*C,E.rotation.z=I}let y=Math.max(3,Math.round(p/.42));for(let T of[-1,1])for(let I=0;I<y;I++)R(u,(I+M+y)%2?l.marble:l.red,x/2,p/y*1.005,.16,c+T*(S+x/4),I*p/y,_-.06+(1-M)*-.06)}),m=(u,c,_)=>{let g=new De;g.moveTo(u-c,.01),g.lineTo(u+c,.01);for(let p=0;p<=20;p++){let x=p/20*Math.PI;g.lineTo(u+Math.cos(x)*c,_+Math.sin(x)*c*(1+.1*(1-Math.abs(Math.cos(x)))))}return g.closePath(),g},d=(u,c,_,g,p)=>{let x=g+_*1.1,v=new Ft(m(c,_,g).getPoints()),M=K(u,new Ie(v,1),l.iron,0,0,p),b=M.geometry.attributes.uv,S=M.geometry.attributes.position;for(let y=0;y<b.count;y++)b.setXY(y,(S.getX(y)-c+_)/(2*_),S.getY(y)/x)};for(let[u,c]of[[2.5,0],[-2.5,Math.PI]]){let _=new Gt;_.position.z=u,_.rotation.y=c,a.add(_),cl(_,6.6,6.3,.5,[m(0,1.45,2.75)],-.5,l.stone),h(_,0,.1,1.45,2.75,.84,17),d(_,0,1.45,2.75,-.3);for(let g of[-1,1]){let p=[[3.3,5.1],[4.75,5.1],[4.75,4.55],[7.6,3.25]],x=new Ft;if(x.moveTo(g*3.3,0),x.lineTo(g*7.6,0),[...p].reverse().forEach(([M,b])=>x.lineTo(g*M,b)),x.closePath(),x.holes=[m(g*5.35,.78,1.75)],K(_,ne(x,.4),l.stone,0,0,-.6),p.slice(1).forEach(([M,b],S)=>{let[y,T]=p[S],I=Math.hypot(M-y,b-T),C=R(_,l.coping,I+.1,.09,.5,g*(M+y)/2,0,-.4);C.position.y=(b+T)/2,C.rotation.z=g*Math.atan2(b-T,M-y)}),o===1&&c){for(let M=0;M<9;M++){let b=Math.PI*(M+.5)/9,S=R(_,M%2?l.marble:l.red,.3,.33,.14,g*5.35+Math.cos(b)*.93,0,-.16);S.position.y=1.75+Math.sin(b)*1,S.rotation.z=b}R(_,l.stone,1.6,2.7,.06,g*5.35,0,-.62),R(_,l.black,.95,2.1,.06,g*5.35,.05,-.56);for(let M of[-1,1])R(_,l.black,.2,.1,.12,g*5.35+M*1.05,2.95-M*g*.12,-.14);R(_,l.red,1.5,.15,.5,g*5.35,0,-.05)}else h(_,g*5.35,-.1,.78,1.75,.6,13),d(_,g*5.35,.78,1.75,-.42);for(let M=0;M<5;M++)K(_,l.star,l.black,g*2.72,1.5+M*.5,0);let v=K(_,new Ut(.34,.34,.06,32),w.deep,g*2.5,4.25,.02);v.rotation.x=Math.PI/2,o&&ae(_,.6,.6,new Be({transparent:!0,depthWrite:!1,map:ge(128,128,M=>{M.textAlign="center",M.fillStyle="#f4efe0";let[b,S]=g<0?["GATE",o]:["\u0628\u0627\u0628","\u0660\u0661\u0662\u0663\u0664\u0665\u0666"[o]];M.font='700 30px "Instrument Sans",sans-serif',M.fillText(b,64,g<0?48:104),M.fillStyle="#e3b54e",M.font='700 58px "Instrument Sans",sans-serif',M.fillText(S,64,g<0?100:64)})}),g*2.5,4.25,.06);for(let M of[0,1.1,2.2]){let b=K(_,new We(.15,.022,6,20),l.black,g*2.55,5.85,.03);b.scale.x=.6,b.rotation.z=M}R(_,l.black,.5,.03,.03,g*2.75,5.84,.03)}ae(_,4.1,.56,Xe(s,'700 118px "Geeza Pro","Noto Kufi Arabic",sans-serif',"#1d1a18",1024,170),0,5.95,.02),ae(_,3.5,.34,Xe(r,'700 96px "Instrument Sans",sans-serif',"#1d1a18",1024,110),0,5.52,.02)}for(let u of[-1,1])R(a,l.stone,.5,6.3,4.2,u*3.05,0,0);for(let u=0;u<4;u++)R(a,l.cap,17+u*.7,.15,6.4+u*.7,0,-.15*u-.14,0);for(let[u,c,_]of[[6.3,.1,.12],[6.4,.14,.2],[6.54,.14,.32],[6.68,.14,.46],[6.82,.1,.54]])R(a,l.cap,6.6+_*2,c,5+_*2,0,u,0);let f=2.4;_i(a,w.gold,f,0,6.9,0,.98);for(let u=0;u<18;u++){let c=K(a,new We(f,.035,5,18,Math.PI/2),l.rib,0,6.9,0,u*Math.PI/9);c.scale.y=.98}}function Mu(i,[t,e],n,s){let r=new Gt;r.position.set(t,0,e),r.rotation.y=n,i.add(r);let o=Y("#ffffff",{map:ge(512,256,(S,y,T)=>{S.fillStyle="#8d7361",S.fillRect(0,0,y,T);for(let I=0;I<22;I++)for(let C=-1;C<12;C++)S.fillStyle=["#a9745a","#b98d72","#c9ad90","#96705c","#d3c0a6","#a5826a"][Math.floor(ut()*6)],S.fillRect(C*46+I%3*15+1,I*11.7+1,44,10)},[1.6,1.2])}),a=Y("#9ed9e2"),l=Y("#13a07c"),h=Y("#9a4a38"),m=Y("#a08a68"),d=(S,y,T,I,C=0)=>{let E=new Ft,P=[[0,0],[0,1.22],[.16,1.1],[.75,.52],[.75,.4],[.95,.4],[.95,.28],[y/2-.62,.28],[y/2-.62,.42],[y/2-.42,.42],[y/2-.42,.62],[y/2,.62]];P.forEach((F,A)=>A?E.lineTo(...F):E.moveTo(...F)),[...P].reverse().forEach(([F,A])=>E.lineTo(y-F,A)),E.closePath(),K(S,ne(E,.28),w.white,I,T,-.28-C)},f=(S,y,T,I,C=.33)=>{let E=K(S,new Ut(C,C,.07,26),l,T,I,.04);E.rotation.x=Math.PI/2;for(let P of[-1,1]){let F=K(S,new We(C*.2,.028,6,14),w.plainWhite,T,I,.09);F.scale.set(1,3.1,1),F.rotation.z=P*Math.PI/4}for(let P=0;P<2;P++){let F=R(S,w.plainWhite,.03,C*1.7,.02,0,0,0);F.position.set(T,I,.09),F.rotation.z=P*Math.PI/2}},u=(S,y,T,I,C,E)=>{let P=new Yt(y,T,I),F=P.attributes.position;for(let A=0;A<F.count;A++)F.getY(A)<0&&(F.setX(A,F.getX(A)+Math.sign(F.getX(A))*.28),F.setZ(A,F.getZ(A)+Math.sign(F.getZ(A))*.28));P.computeVertexNormals(),K(S,P,o,C,T/2,E)},c=6,_=7.25,g=4.5,p=3.5,x=5.3,v=.2,M=g/2+v-x/2,b=S=>S<0?4.33:4.7;for(let[S,y]of[[g/2,0],[-g/2,Math.PI]]){let T=new Gt;T.position.z=S,T.rotation.y=y,r.add(T);let I=(A,N)=>N>0?[[1.5+A,0],[1.22+A,2.4],[1+A,4.95]]:[[-1-A,4.95],[-1.22-A,2.4],[-1.5-A,0]],C=(A,N)=>{let B=new A,U=I(N,1),O=I(N,-1);return B.moveTo(...U[0]),B.lineTo(...U[1]),B.lineTo(...U[2]),B.absarc(0,4.95,1+N,0,Math.PI,!1),B.lineTo(...O[1]),B.lineTo(...O[2]),B.closePath(),B};cl(T,c,_,.4,[C(De,0)],-.4,w.white,a),d(T,c,_,-c/2);let E=C(Ft,.2);E.holes=[C(De,0)],K(T,ne(E,.16),w.white,0,0,0);let P=C(Ft,.32);P.holes=[C(De,.2)],K(T,ne(P,.1),l,0,0,0);let F=[];for(let A=0;A<=16;A++){let N=A/16*Math.PI;F.push([Math.cos(N)*1.37,4.95+Math.sin(N)*1.37,N])}for(let A=1;A<9;A++)for(let N of[-1,1])F.push([N*(1.37+A*.025),4.95-A*.28,0]);for(let[A,N,B]of F){let U=R(T,l,.1,.14,.1,0,0,0);U.position.set(A,N,.05),U.rotation.z=B}{let A=new Ft;[[-.22,6.05],[.22,6.05],[.5,6.82],[-.5,6.82]].forEach((U,O)=>O?A.lineTo(...U):A.moveTo(...U)),A.closePath(),K(T,ne(A,.2),l,0,0,0);let N=new Ft;[[-.17,5.85],[.17,5.85],[.27,6.45],[-.27,6.45]].forEach((U,O)=>O?N.lineTo(...U):N.moveTo(...U)),N.closePath(),K(T,ne(N,.3),w.plainWhite,0,0,0);let B=new Ft;[[-.5,6],[.5,6],[.95,6.66],[-.95,6.66]].forEach((U,O)=>O?B.lineTo(...U):B.moveTo(...U)),B.closePath(),K(T,new Ie(B),a,0,0,.02)}R(T,a,c+.02,.6,.04,0,6.65,0),R(T,l,c+.2,.12,.2,0,_-.08,.02);for(let A of[-1,1])R(T,l,c/2-.85,.12,.2,A*(c/4+.475),6.59,.02);ae(T,2.5,.31,Xe(s,'700 100px "Instrument Sans",sans-serif',"#3b3a30",1024,127),0,6.95,.05);for(let A of[-1,1])f(T,l,A*2.04,5.87);{let A=new Gt;A.position.z=-.25,T.add(A),R(A,a,2.2,1.2,.12,0,3.22,-.07),f(A,l,0,3.82,.32)}bt(T,new Yt(.03,.42,.03),w.iron,ie(13,A=>[(A-6)*.165,4.63,-.3])),R(T,w.iron,2.1,.05,.05,0,4.84,-.3);for(let A of[-1,1]){let N=new Gt,B=b(y?-A:A),U=A*(1.24-B/2),O=A*(3.04-B/2);N.position.set(A*(c/2+B/2),0,y?-(M-x/2)-g/2:v),T.add(N),cl(N,B,p,.35,[jr(U,.46,1.95)],-.35,w.white,w.brick),d(N,B,p,-B/2),R(N,l,B+.16,.1,.16,0,p-.06,.02);for(let[k,G]of[[-B/2,U-.66],[U+.66,B/2]])u(N,G-k,2.25,.24,(k+G)/2,.03),R(N,l,G-k+.1,.1,.4,(k+G)/2,2.25,.08);let W=K(N,new We(.58,.09,6,18,Math.PI),l,U,1.95,.2);W.castShadow=!1;for(let k=0;k<=8;k++){let G=k/8*Math.PI,ft=R(N,l,.1,.12,.14,0,0,0);ft.position.set(U+Math.cos(G)*.7,1.95+Math.sin(G)*.7,.2),ft.rotation.z=G}R(N,l,.24,.32,.2,U,2.58,.16);for(let k of[-.58,.58])R(N,l,.16,1.95,.34,U+k,0,.08);{let k=[];for(let G=0;G<4;G++)k.push([U-.36+G*.24,1.15,-.2,.03,2.3,.03]);for(let G=0;G<9;G++)k.push([U,.14+G*.27,-.2,.84,.03,.03]);bt(N,new Yt(1,1,1),w.iron,k);for(let G=0;G<4;G++)for(let ft of[-.21,.21]){let yt=K(N,new We(.15,.018,4,8),w.iron,U+ft,.35+G*.5,-.18);yt.castShadow=!1}}R(N,w.plainWhite,.62,.72,.1,O,1.57,.2),R(N,w.glass,.46,.56,.06,O,1.65,.23);{let k=R(N,w.plainWhite,.5,.4,.03,O,1.77,.36);k.rotation.x=-.5}for(let k of[-1.6,1.6])R(N,w.slot,.12,.2,.14,k,2.75,.06);R(N,h,1.2,1,1.1,U+A*.1-A*.1,0,1.05),R(N,m,1.25,.06,1.15,U,1,1.05);for(let k=0;k<4;k++)R(N,h,.42,.8-k*.2,1,U-A*(.8+k*.3),0,1.05);R(N,h,2.2,.36,.7,A*(B/2-1.15),0,.85),R(N,m,2.3,.06,.8,A*(B/2-1.15),.36,.85)}}for(let S of[-1,1]){let y=new Gt;y.position.set(S*c/2,0,0),y.rotation.y=S*Math.PI/2,r.add(y),R(y,w.white,g-.6,_,.4,0,0,-.2),d(y,g-.04,_,-g/2+.02,.02),R(y,a,g,.6,.04,0,6.65,0);for(let E of[6.59,_-.08])R(y,l,g+.16,.12,.2,0,E,.02);f(y,l,0,5.7);let T=b(S),I=new Gt;I.position.set(S*(c/2+T),0,M),I.rotation.y=S*Math.PI/2,r.add(I),R(I,w.white,x-.4,p,.35,0,0,-.18),d(I,x-.04,p,-x/2+.02,.02),R(I,l,x+.1,.1,.16,0,p-.06,.02),R(I,l,x+.1,.1,.34,0,2.25,.06),R(I,h,x-.5,2.1,.2,0,0,.02);for(let E of[-.6,.6])R(I,w.plainWhite,.4,1.3,.1,E,.7,.12),R(I,w.glass,.26,1.12,.06,E,.8,.16);R(r,w.slab,T-.3,.15,x-.4,S*(c/2+T/2),p-.1,M),R(r,Y("#6d4436"),.1,1.9,g-.8,S*1.55,0,0),R(r,w.yellow,.08,1.5,g-.8,S*1.56,1.9,0);let C=new Gt;C.position.set(S*1.48,0,.6),C.rotation.y=S>0?Math.PI/2-.2:Math.PI/2+.2,r.add(C),bt(C,new Yt(1,1,1),w.iron,[...ie(8,E=>[.1+E*.2,1.3,0,.04,2.6,.04]),...ie(10,E=>[.8,.1+E*.28,0,1.5,.04,.04])])}R(r,w.slab,c-.4,.2,g-.4,0,_-.2,0),R(r,w.slab,3.2,.14,g-.5,0,3.22,0),K(r,new Ut(1.05,1.05,.9,28),w.white,0,_+.4,0),_i(r,w.dome,1.05,0,_+.82,0,1)}function P3(i){let[t,e]=it(641,953),n=new Gt;n.position.set(t,0,e),n.rotation.y=Math.PI+.314,i.add(n);let s=[[0,3.8],[1.4,3.7],[2.7,3.22],[5.25,2.465],[6.84,1.81],[7.93,1.445],[8.3,1.2]],r=[[4.2,0],[4.28,2.26],[4.93,4.67],[4.6,4.66],[4.4,4.33],[4.08,4.1],[3.7,4.05],[3.32,4.12],[3.1,4.3],[2.95,4.6],[1.19,9.4],[1.12,10.14],[.91,10.14],[.74,9.72],[.58,9.5]],o=c=>{let _=Math.max(s.findIndex(x=>x[0]>=c),1),[g,p]=[s[_-1],s[_]];return g[1]+(p[1]-g[1])*(c-g[0])/(p[0]-g[0])},a=(c,_)=>[c,...ie(27,p=>.3*(p+1)).filter(p=>p>c+.05&&p<8.25),8.3].map(p=>[o(p)-.165*_,p]),l=(c,_,g,p)=>{let[x,v]=_.at(-1);c.quadraticCurveTo(g*x*.62,p,0,p),c.quadraticCurveTo(-g*x*.62,p,-g*x,v)};{let c=new Ft,_=a(0,0);r.forEach((g,p)=>p?c.lineTo(...g):c.moveTo(...g)),[...r].reverse().forEach(([g,p])=>c.lineTo(-g,p)),_.forEach(([g,p])=>c.lineTo(-g,p)),l(c,_,-1,9.12),[..._].reverse().slice(1).forEach(([g,p])=>c.lineTo(g,p)),c.closePath();for(let g of[-1,1]){let p=new De;[[3.9,2.6],[4.02,2.68],[4.17,3.2],[4.19,3.42],[4.05,3.62],[3.86,3.67],[3.66,3.6],[3.57,3.45],[3.6,3.2],[3.8,2.68]].forEach(([v,M],b)=>b?p.lineTo(g*v,M):p.moveTo(g*v,M)),p.closePath(),c.holes.push(p)}K(n,ne(c,.84),w.white,0,0,-.42)}[[5.25,.68],[6.84,.52],[7.93,.36]].forEach(([c,_],g)=>{let p=new Ft,x=a(c,0).map(([M,b])=>[M+.05,b]),v=a(c,g+1);x.forEach(([M,b],S)=>S?p.lineTo(M,b):p.moveTo(M,b)),l(p,x,1,9.17),[...x].reverse().slice(1).forEach(([M,b])=>p.lineTo(-M,b)),v.forEach(([M,b])=>p.lineTo(-M,b)),l(p,v,-1,9.12-.19*(g+1)),[...v].reverse().slice(1).forEach(([M,b])=>p.lineTo(M,b)),p.closePath(),K(n,ne(p,_),w.white,0,0,-_/2)});for(let[c,_]of[["KOFAR",-1],["SHITTA",1]])for(let g of[1,-1]){let p=new Gt;p.rotation.y=g>0?0:Math.PI,n.add(p),ae(p,2.75,.56,Xe(c,'800 116px "Instrument Sans",sans-serif',"#12966f",600,122),_*1.66,7.75,.435).rotation.z=-_*1.2}for(let c of[.43,-.43]){let _=K(n,new Ut(.035,.035,.02,12),w.slot,0,9.3,c);_.rotation.x=Math.PI/2}let h=Y("#ffffff",{roughness:.7,map:Ne("#4f7f96","120,60,40",60,.3)}),m=Y("#ffffff",{roughness:.75,map:Ne("#426a80","130,62,38",70,.35)}),d=Y("#ffffff",{roughness:.8,map:Ne("#cfc8bd","120,70,45",30,.4)}),f=2.7,u=(c,_,g,p,x,v=d,M=0)=>{let b=Math.hypot(g-c,p-_),S=K(n,new Ut(x,x,b,5),v,(c+g)/2,(_+p)/2,M);S.rotation.z=Math.atan2(c-g,p-_)};{let c=new Ft;[[-3.75,.12],[3.75,.12],[3.7,1.45],[3.2,f],[-3.2,f],[-3.7,1.45]].forEach((_,g)=>g?c.lineTo(..._):c.moveTo(..._)),c.closePath(),K(n,ne(c,.05),h,0,0,-.025)}for(let c of[.05,-.05]){for(let[_,g]of[[2.62,3.2],[2.38,3.3],[2.12,3.4],[.2,3.6]])R(n,m,g*2,.07,.06,0,_,c);for(let _ of[-1,1]){for(let g=0;g<10;g++)R(n,m,.04,1.95,.05,_*(.2+g*.36),.2,c);for(let g of[.75,2.15,3.2]){R(n,m,.5,.05,.06,_*g,1.05,c),R(n,m,.5,.05,.06,_*g,1.5,c);for(let p=-1;p<2;p++)u(_*g-.2+p*.08,1.07,_*g+.2+p*.08,1.5,.012,m,c*1.3),u(_*g+.2+p*.08,1.07,_*g-.2+p*.08,1.5,.012,m,c*1.3);u(_*g,1.05,_*g-.3,.22,.022,m,c),u(_*g,1.05,_*g+.3,.22,.022,m,c)}}}for(let c of[-.05,.05])R(n,d,.06,5.2,.07,c,0,0);{let c=new Ft;c.moveTo(-.14,5.22),c.lineTo(.1,5.22),c.lineTo(.04,5.58),c.closePath(),K(n,ne(c,.06),d,0,0,-.03)}for(let c of[-1,1]){u(0,5,c*2.1,4.98,.03),u(c*2.1,4.98,c*3.17,f,.03);for(let _=1;_<18;_++)u(.04*c,f,c*2.1*_/18,4.99,.013);for(let _=0;_<19;_++)u(.04*c,f,c*(2.1+1.07*_/19),4.98-2.28*_/19,.013);for(let _=0;_<7;_++)K(n,new We(.11,.01,4,14,4.6),d,c*(.28+_*.28),5.11,0)}}var Su=["789,-52 785,-4 627,20|694,-46 695,4|630,-72 630,26|605,-95 584,-84 583,-52 600,-37 584,-26 586,13 605,27|531,-116 533,20|502,-114 501,8 248,-35|419,-17 433,-49 452,-25 452,2|372,-77 373,-10|345,-82 346,-10|318,-71 317,10|248,-35 292,51 194,52|146,17 190,50 150,117|885,142 881,300|806,230 832,179 850,203 847,244 827,255 803,229 674,227|748,191 746,233|676,191 662,308|640,153 637,280|609,153 608,262 568,253|568,253 551,199 569,173 577,207 575,257 566,292 534,340|535,183 506,350|499,188 443,243|340,250 396,226 406,183 391,165 387,210 397,229|340,250 334,272 357,319|293,226 289,312 123,298|266,225 265,308|239,223 241,309|219,316 189,215 163,220 158,305|178,225 190,310|122,277 108,399|879,405 873,528|850,406 844,522|818,398 815,528 707,541 735,467 756,461 776,526|641,436 663,446 672,486 656,536 504,554|540,551 571,470 591,488 612,549|501,397 493,590|399,463 477,507 405,591|334,388 332,563|294,386 292,597 280,587 292,531|239,407 305,593 288,602 279,574|180,453 211,457 220,493 199,541 107,516|107,478 83,582|810,630 806,752 744,753 748,632 810,630|744,753 648,728 707,842 602,779|600,730 590,942|565,726 533,758 531,807 555,830 576,779 565,726|510,716 497,775 422,766|465,734 465,781|425,761 437,826 430,925 404,951 374,915|332,693 332,825|273,693 245,750 256,823 286,842 304,774 295,708 273,693|228,654 217,698 194,687|209,676 191,752 195,884|151,704 138,715|146,703 140,859","693,-107 280,88 726,279 250,163 270,145 286,164 401,299 191,394 658,622 495,644 537,666 573,666 683,885"];function I3(i){let t=Y("#22ab90",{roughness:.6}),e=Y("#ffffff",{roughness:.9,map:Ne("#eeeef0","110,100,110",40,.3)}),n=(y,T,I=0)=>Y("#ffffff",{roughness:.9,map:ge(Math.round(y*90),Math.round(T*90),(C,E,P)=>{C.fillStyle="#eeeef0",C.fillRect(0,0,E,P),C.strokeStyle="#14916e",C.lineWidth=6;for(let F=0,A=P;A>0;F++,A-=33){C.beginPath(),C.moveTo(0,A),C.lineTo(E,A+ut()*3-1.5);for(let N=F%2*34+I;N<E;N+=68)C.moveTo(N,A),C.lineTo(N+ut()*3-1.5,A-33);C.stroke()}})}),s=0,r=(y,T,I,C=.75,E=!0)=>{let[P,F]=de(i,y,T);return I+=.006*s++,R(P,e,F,I,.3,F/2,0,-.15),E&&R(P,t,F+.06,.09,.38,F/2,I,-.15),C&&R(P,t,F,C,.02,F/2,0,.01),[P,F]},o=it(603,893),a=it(622,942),l=it(596.3,895.4),h=it(628,958.5),m=it(592.8,898.6),d=it(574.8,905.4),f=it(578.2,913.8),u=it(612,945),c=it(618,962);r(a,o,2.75),r(o,l,2.75),r(l,u,2.75);{let y=ll([o,a,it(612,946),l]),T=K(i,ne(y,.1),w.slab,0,2.6,0);T.rotation.x=-Math.PI/2}{let[y,T]=de(i,h,a);R(y,e,T,2.6,.3,T/2,0,-.15),ae(y,T,2.6,n(T,2.6),T/2,1.3,.02),R(y,w.grey,T*.8,.06,1.4,T/2,2.62,.3).rotation.x=.16,r(u,c,2.6,0),Oi(i,w.slab,w.slab,[[612,945],[622,942],[628,958.5],[618,962]].map(I=>it(...I)),2.5)}let _=Y("#8f8b91",{roughness:.5}),g=(y,T,I,C,E,P)=>{R(y,_,T,I,.04,C,E,P),bt(y,new Ut(.03,.03,T,6).rotateZ(Math.PI/2),_,ie(Math.floor(I/.17),F=>[C,E+.1+F*.17,P+.02])),R(y,w.slot,.03,I,.03,C,E,P+.06)};{let[y,T]=r(m,d,3.2,.55),[I,C]=r(d,f,3.2,.55),E=T-4;R(y,t,1.35,2.5,.06,E,0,.03),g(y,.95,2.05,E,.22,.06),R(y,w.slab,2.2,.22,.7,E,0,.36),R(I,w.slab,C-.3,.24,.5,C/2,0,.26);let P=K(i,ne(ll([it(593,899.7),it(575.5,906.2),it(578.2,913.8),it(597.5,907)]),.1),w.slab,0,3.05,0);P.rotation.x=-Math.PI/2;let[F,A]=de(i,it(597,897.6),it(592.6,899.4));g(F,A,2.5,A/2,0,0),R(F,w.grey,A+.3,.05,1.1,A/2,2.55,.4).rotation.x=.2}{let y=(T,I)=>Y("#ffffff",{roughness:.95,map:ge(Math.round(T*90),Math.round(I*90),(C,E,P)=>{C.fillStyle="#14916e",C.fillRect(0,0,E,P);let F=31,A=(N,B)=>[N*F+B%2*F/2+(He(N*7.3+B*3.1)-.5)*27,B*F*.9+(He(N*2.9+B*5.7)-.5)*24];C.fillStyle="#eceaea";for(let N=-1;N*F*.9<P+F;N++)for(let B=-1;B*F<E+F;B++){let U=A(B,N),O=N%2?1:0,W=[[1,0],[O,1],[O-1,1],[-1,0],[O-1,-1],[O,-1]].map(([G,ft])=>A(B+G,N+ft)),k=W.map((G,ft)=>{let yt=W[(ft+1)%6],J=(U[0]+G[0]+yt[0])/3,ot=(U[1]+G[1]+yt[1])/3,vt=Math.hypot(J-U[0],ot-U[1])||1;return[J-(J-U[0])/vt*3,ot-(ot-U[1])/vt*3]});C.beginPath(),k.forEach((G,ft)=>ft?C.lineTo(...G):C.moveTo(...G)),C.closePath(),C.fill()}})});for(let[T,I]of[[it(569,924.6),it(549.7,932)],[it(549.7,932),it(546,966)]]){let[C,E]=de(i,T,I);R(C,e,E,2,.35,E/2,0,-.18),ae(C,E,2,y(E,2),E/2,1,.01)}}{let y=it(638,902),T=it(653,948),[I,C]=de(i,T,y);{let E=I;R(E,e,C,2.1,.3,C/2,0,-.15);let P=new Ft;P.moveTo(0,0);for(let F=0;F<C-.3;F+=.78)P.lineTo(F+.02,.2),P.lineTo(F+.14,.62),P.lineTo(F+.27,.2),P.quadraticCurveTo(F+.5,.05,F+.78,.18);P.lineTo(C,0),P.closePath(),K(E,ne(P,.1),e,0,2.1,-.3),bt(E,new Ut(.22,.22,.75,10),w.grey,ie(Math.floor(C/1.55),F=>[.9+F*1.55,2.2,.28]))}}let p=1.8,x=4.5,v=4.7,[M,b]=it(575.5,922.5),S=new Gt;S.position.set(M,0,b),S.rotation.y=Math.PI+.36,i.add(S),R(S,e,x,v,x,0,0,0),R(S,e,x+.16,.12,x+.16,0,v-.05,0),R(S,e,x+.04,.4,x+.04,0,v,0);for(let y=0;y<4;y++){let T=new Gt;T.rotation.y=y*Math.PI/2,S.add(T),y&&ae(T,2.32,v-.1,n(2.32,v-.1),0,(v-.1)/2,x/2+.015);for(let C of[-1,1]){let E=x/2-1.15;ae(T,E,v-.1,n(E,v-.1,C*9),C*(1.15+E/2),(v-.1)/2,x/2+.015);let P=new Ft;P.moveTo(0,0),P.lineTo(.5,0),P.lineTo(.12,v+.2),P.lineTo(0,v+.2),P.closePath();let F=K(T,ne(P,.5),e,C*(x/2-.3)+.25,0,x/2-.02);F.rotation.y=-Math.PI/2;let A=ae(T,.5,v+.1,n(.5,v+.1),C*(x/2-.3),(v+.1)/2,x/2+.305);A.rotation.x=-Math.atan(.38/(v+.2))}let I=new Ft;I.moveTo(-.24,0),I.lineTo(.24,0),I.lineTo(.24,.25),I.quadraticCurveTo(.16,.55,0,.62),I.quadraticCurveTo(-.16,.55,-.24,.25),I.closePath();for(let C of[-1,1])K(T,ne(I,.25),e,C*(x/2-.32),v+.35,x/2-.25)}K(S,new Ut(p,p,.5,36),t,0,v+.55,0),_i(S,t,p,0,v+.78,0,.82);{let y=new Ft,T=1.05,I=x/2+.02;y.moveTo(-T,0),y.lineTo(-T,2.75),y.lineTo(T,2.75),y.lineTo(T,0),y.closePath(),K(S,new Ie(y),t,0,0,I);let C=new Ft;[[-.62,.4],[-.62,2.12],[-.5,2.15],[-.48,2.27],[-.34,2.31],[-.3,2.45],[.3,2.45],[.34,2.31],[.48,2.27],[.5,2.15],[.62,2.12],[.62,.4]].forEach((E,P)=>P?C.lineTo(...E):C.moveTo(...E)),C.closePath(),K(S,new Ie(C),w.dark,0,0,I+.01),g(S,1.22,1.7,0,.42,I+.01),g(S,.8,.2,0,2.11,I+.01),g(S,.6,.13,0,2.31,I+.01),[.42,.28,.14].forEach((E,P)=>R(S,w.slab,2.3+P*.12,E,.75+P*.36,0,0,I+(.75+P*.36)/2)),R(S,e,2.1,1.6,.06,0,2.75,x/2),ae(S,1.75,1.35,new Be({roughness:.9,map:ge(700,540,(E,P,F)=>{E.fillStyle="#eeeef0",E.fillRect(0,0,P,F),E.strokeStyle="#14916e",E.lineWidth=9,E.beginPath(),E.moveTo(12,F-12),E.lineTo(20,110),E.lineTo(P*.5,14),E.lineTo(P-14,60),E.lineTo(P-20,F-12),E.closePath(),E.stroke(),E.lineCap=E.lineJoin="round",E.lineWidth=11;let A=N=>{let[B,U]=N.split(",").map(Number);return[16+B*(P-32)/1e3,110+U*(F-122)/1e3]};for(let N of Su[0].split("|"))E.beginPath(),N.split(" ").forEach((B,U)=>U?E.lineTo(...A(B)):E.moveTo(...A(B))),E.stroke();E.fillStyle="#14916e";for(let N of Su[1].split(" "))E.beginPath(),E.arc(...A(N),9,0,7),E.fill()})}),0,3.5,x/2+.07)}}function L3(i){let[e]=de(i,it(566,1056,6.8),it(535,1094,6.8)),n=12.6,s=18.5,r=Y("#ffffff",{map:Ne("#c99f92","110,70,60",30,.1)}),o=Y("#9c655b"),a=Y("#d9bfa4"),l=(c,_,g,p)=>{for(let v of[-1,1]){let M=K(c,new We(p*.27,.07,6,24),w.plainWhite,_,g,.1);M.scale.set(1,2.9,.5),M.rotation.z=v*Math.PI/4}let x=new Ft;for(let[v,M]of[[1,x],[.88,x.holes]]){let b=M===x?x:new De;for(let S=0;S<4;S++){let y=S*Math.PI/2,T=y+Math.PI/2;S||b.moveTo(Math.cos(y)*p*v,Math.sin(y)*p*v),b.quadraticCurveTo(Math.cos(y+Math.PI/4)*p*.36*v,Math.sin(y+Math.PI/4)*p*.36*v,Math.cos(T)*p*v,Math.sin(T)*p*v)}M!==x&&M.push(b)}K(c,new Ie(x),w.plainWhite,_,g,.09)};R(e,r,n,6.2,s,n/2,0,-s/2),R(e,o,n+.04,1.4,s+.04,n/2,6.2,-s/2),R(e,r,n+.12,.12,s+.12,n/2,6.16,-s/2),R(e,r,n/2,.1,.14,n*.3,6.72,0),R(e,r,n*.39,.1,.14,n*.8,6.98,0);let h=(c,_,g=_/2)=>{let p=new Ft;[[0,0],[0,.85],[.25,.85],[.3,.62],[.52,.6],[.95,0],[g-.65,0],[g-.25,.6],[g+.25,.6],[g+.65,0],[_-.95,0],[_-.52,.6],[_-.3,.62],[_-.25,.85],[_,.85],[_,0],[_,-.2],[0,-.2]].forEach((v,M)=>M?p.lineTo(...v):p.moveTo(...v)),p.closePath(),K(c,ne(p,.25),o,0,7.6,-.25)};h(e,n,7.83);let m=new Gt;m.position.x=n,m.rotation.y=Math.PI/2,e.add(m);for(let c=0;c<3;c++){let _=new Gt;_.position.x=c*s/3,m.add(_),h(_,s/3),R(_,w.slot,s/3-1.4,2.6,.06,s/6,3.2,0),bt(_,new Yt(.03,.9,.03),w.iron,ie(14,g=>[.9+g*.25,3.7,.1])),R(_,r,.5,6,.5,.25,0,.2)}R(e,o,3.5,3.3,.08,4.1,2.9,0);{let c=new Ft;c.moveTo(-1.5,0),c.lineTo(1.5,0),c.lineTo(1.5,.6),c.quadraticCurveTo(1.3,1.9,0,2.6),c.quadraticCurveTo(-1.3,1.9,-1.5,.6),c.closePath(),K(e,new Ie(c),w.slot,4.1,3.45,.06);for(let _ of[-.5,.15,.85])R(e,w.plainWhite,.5,1.5,.03,4.1+_,4.1,.06),R(e,w.glass,.4,1.4,.03,4.1+_,4.15,.08);bt(e,new Yt(.03,1.1,.03),w.iron,ie(22,_=>[2.65+_*.138,4,.14])),R(e,w.iron,3,.05,.05,4.1,4.55,.14)}R(e,w.slot,3.4,2.4,.06,4.1,.1,0),R(e,Y("#0f5d4b"),3.65,2.44,.1,9.95,3.86,0),l(e,9.95,5.08,1.08),ae(e,4.6,.36,Xe("MUHAMMADU BEERE ABDULSALAM",'800 92px "Instrument Sans",sans-serif',"#d9dade",1024,80),4.3,6.42,.06);let d=new Gt;d.position.set(10.07,0,3.9),d.scale.set(.94,.91,1),e.add(d);let f=new Ft;f.moveTo(-2.6,0),f.lineTo(-2.6,3.9),f.lineTo(2.6,3.9),f.lineTo(2.6,0),f.lineTo(2.1,0),f.lineTo(2.1,2.5),f.quadraticCurveTo(0,3.5,-2.1,2.5),f.lineTo(-2.1,0),f.closePath(),K(d,ne(f,.5),a,0,0,-.25);let u=new Ft;u.moveTo(-2.35,2.2),u.lineTo(-2.35,2.95),u.lineTo(-2.1,2.85),u.quadraticCurveTo(0,3.55,2.1,2.85),u.lineTo(2.35,2.95),u.lineTo(2.35,2.2),u.lineTo(2.1,2.4),u.quadraticCurveTo(0,3.25,-2.1,2.4),u.closePath(),K(d,ne(u,.66),o,0,0,-.33),R(d,a,5.5,.1,.7,0,3.9,0);for(let c of[-2,2])K(d,new Ut(.05,.08,.14,8),w.plainWhite,c,4.07,0),K(d,new ze(.13,12,8),w.plainWhite,c,4.25,0);ae(d,3.9,.39,Xe("KOFAR DAUDU B\u1EB8\u1EB8R\u1EB8",'800 104px "Instrument Sans",sans-serif',"#2a2422",1200,120),0,3.62,.27)}function Eu(i,t){let e=new be,n=[];for(let s=0;s<26;s++){let r=s*2.4,o=Math.cos(r),a=Math.sin(r),l=1.5-s/26*1.7,h=(d,f,u)=>[o*d-a*u,f,a*d+o*u],m=d=>[2.7*d,l*d*1.25-1.9*d*d];for(let d=0;d<5;d++){let[f,u]=m(d/5),[c,_]=m((d+1)/5);n.push(...h(f,u,-.03),...h(c,_,0),...h(f,u,.03))}for(let d=1;d<19;d++){let f=d/19,[u,c]=m(f),[_,g]=m(Math.min(f+.05,1)),p=.62*Math.sin(Math.PI*(f*.8+.14));for(let x of[-1,1])n.push(...h(u,c,0),...h(_,g,0),...h(u+.26,c-.16-f*.3,x*p))}}e.setAttribute("position",new Kt(n,3)),e.computeVertexNormals(),bt(i,new Ut(.2,.3,1,12).translate(0,.5,0),Xn(Y("#94806a"),"palm"),t.map(([s,r,o])=>[s,0,r,1,o,1])),bt(i,e,Y("#5b7f3c",{side:Re}),t.map(([s,r,o],a)=>[s,o,r,1,1,1,a]))}function ki(i,t,e="#5d8c34"){let n=[];for(let o=0;o<170;o++){let a=1-2*(o+.5)/170,l=Math.sqrt(1-a*a),h=o*2.39996,m=[Math.cos(h)*l,a,Math.sin(h)*l],d=.9+ut()*.28,f=()=>(ut()-.5)*.34,u=m.map(c=>c*d);n.push(u[0]+f(),u[1]+f(),u[2]+f(),u[0]+f(),u[1]+f(),u[2]+f(),u[0]+f(),u[1]+f(),u[2]+f())}let r=new be;r.setAttribute("position",new Kt(n,3)),r.computeVertexNormals(),bt(i,new ze(.92,9,6),w.hedge,t),bt(i,r,Y(e,{side:Re}),t)}function D3(i,t){let e=r=>{let o=[];for(let l=0;l<(r?22:26);l++){let h=l*2.4,m=Math.cos(h),d=Math.sin(h),f=r?-1.32-l%3*.11:1.35-l/24*1.65,u=r?.55+l%4*.16:.95+l%4*.08,c=r?1.55:1.25,_=Math.cos(f),g=Math.sin(f),p=r?.35:.75,x=(M,b,S=0)=>[m*(_*M)-d*b,g*M-S,d*(_*M)+m*b],v=18;o.push(...x(0,-.02),...x(u,0),...x(0,.02));for(let M=0;M<v;M++){let b=(M/(v-1)-.5)*(r?.95:3.7),S=.085,y=I=>{let C=u+Math.cos(I)*.62*c,E=Math.sin(I)*.62*c;return[...x(C,E,M%2*.04*p)]},T=I=>{let C=u+Math.cos(I)*c,E=Math.sin(I)*c;return x(C,E,.14+Math.abs(I)*.05)};o.push(...x(u,0),...y(b-S),...y(b+S),...y(b-S),...T(b),...y(b+S))}}let a=new be;return a.setAttribute("position",new Kt(o,3)),a.computeVertexNormals(),a},n=e(!1),s=e(!0);for(let[r,o,a,l]of t){let h=new Gt;h.position.set(r,0,o),h.rotation.z=-l,i.add(h),K(h,new Ut(.14,.2,a,12),Xn(Y("#ab9278"),"palm"),0,a/2,0),K(h,new Ut(.34,.16,.9,10),w.trunk,0,a-.2,0),K(h,n,Y("#5c8a45",{side:Re}),0,a,0),K(h,s,Y("#a9825a",{side:Re}),0,a-.1,0)}}function N3(i,t){let e=Y("#ffffff",{map:Ne("#8c9c44","190,140,95",0,.12)}),n=[];for(let o of t){let a=o.map(d=>it(...d));on(i,e,a,.045);let l=a.map(d=>d[0]),h=a.map(d=>d[1]),m=1500;for(let d=0;d<m;d++){let f=Math.min(...l)+ut()*(Math.max(...l)-Math.min(...l)),u=Math.min(...h)+ut()*(Math.max(...h)-Math.min(...h));Ru([f,u],a)&&n.push([f,.1,u,.7+ut(),.3+ut()*.8,.7+ut(),d])}}let s=new be,r=[];for(let o=0;o<9;o++){let a=o*2.4,l=Math.cos(a),h=Math.sin(a);r.push(l*.05-h*.03,-.12,h*.05+l*.03,l*.05+h*.03,-.12,h*.05-l*.03,l*.28,.16+o%3*.06,h*.28)}s.setAttribute("position",new Kt(r,3)),s.computeVertexNormals(),bt(i,s,Y("#86a53a",{side:Re}),n)}function Xc(i,t,e=0){let n=[],s=[];for(let[c,_,g,p]of t){s.push([c,p/2,_,g*.1+.05,p,g*.1+.05]);for(let x=0;x<16;x++){let v=x*2.4,M=g*Math.sqrt(x/16)*.82,b=g*(.3+ut()*.2);n.push([c+Math.cos(v)*M,p+g*(.1+ut()*.45),_+Math.sin(v)*M,b,b*.8,b,v])}for(let x=0;x<12;x++){let v=x*2.4+1+c,M=He(c*3.1+_+x),b=g*(.5+.55*He(_*1.7+x)),S=g*(.13+M*.13);n.push([c+Math.cos(v)*b,p+g*(.05+(1.08-b/g)*(.5+M*.5)),_+Math.sin(v)*b,S,S*.75,S,v])}}let o=Xn(Y("#84694f"),"bark"),a=new Ut(1,1,1,14,8),l=a.attributes.position;for(let c=0;c<l.count;c++){let _=l.getY(c)+.5,g=Math.atan2(l.getZ(c),l.getX(c)),p=(.86+.55*Math.exp(-_*9)+.12*_**4)*(1+(.05+.1*Math.exp(-_*7))*Math.sin(g*5+_*2));l.setX(c,l.getX(c)*p),l.setZ(c,l.getZ(c)*p)}a.computeVertexNormals(),bt(i,a,o,s);for(let c=0;c<5;c++){let _=.62+c%2*.16;bt(i,new Ut(.022,.066,_,8).translate(0,_/2,0).rotateZ(-.62-c%3*.14).rotateY(c*1.257),o,t.map(([g,p,x,v],M)=>[g,v-x*.36,p,x,x,x,M*1.9]))}let h=bt(i,(()=>{let c=new ze(1,11,8),_=c.attributes.position;for(let g=0;g<_.count;g++){let p=.86+.28*Math.abs(Math.sin(_.getX(g)*9+_.getY(g)*7)*Math.cos(_.getZ(g)*8));_.setXYZ(g,_.getX(g)*p,_.getY(g)*p,_.getZ(g)*p)}return c.computeVertexNormals(),c})(),Y("#ffffff"),n),m=new te;if(n.forEach((c,_)=>h.setColorAt(_,m.set(["#47702f","#557f38","#3d6329","#658a40"][_%4]))),e){let c=[];n.forEach(([_,g,p,x],v)=>{if(t[Math.floor(v/28)][2]<e)for(let M=0;M<30;M++){let b=He(v*30+M)*1.5-.5,S=He(v*30+M+.5)*6.28,y=Math.sqrt(1-Math.min(b*b,1));c.push([_+Math.cos(S)*y*x*1.04,g+b*x*.84,p+Math.sin(S)*y*x*1.04,.03+He(v+M*3.7)*.03])}}),bt(i,new ze(1,6,4),Y("#f6efdc"),c).castShadow=!1}let d=n.map((c,_)=>[c,_]).filter(([c])=>Math.hypot(c[0]-95,c[2]-80)<195);if(!d.length)return;let f=bt(i,qc(),w.leaves,d.map(([c])=>c));f.userData.web=!0,f.castShadow=!1;let u=bt(i,qc(),w.leaves,d.map(([[c,_,g,p,x,v,M]])=>[c,_+x*.06,g,p*1.16,x*1.2,v*1.16,M+2]));u.userData.web=!0,u.castShadow=!1,d.forEach(([,c],_)=>{f.setColorAt(_,m.set(["#55803a","#618f45","#4a7333","#6f9a4c"][c%4])),u.setColorAt(_,m.set(["#7da650","#8cb85f","#6d9846","#9bbf68"][c%4]))})}var Yr;function qc(){if(Yr)return Yr;let i=[],t=[],e=[],n=54,s=new H,r=new H,o=new H;for(let a=0;a<n;a++){let l=1-2*(a+.5)/n,h=Math.sqrt(1-l*l),m=a*2.39996;s.set(Math.cos(m)*h,l,Math.sin(m)*h),r.set(ut()-.5,ut()-.5,ut()-.5).cross(s).normalize(),o.crossVectors(s,r).addScaledVector(s,.5-ut()).normalize();let d=.34+ut()*.16,f=.93+ut()*.14,u=(c,_)=>[s.x*f+(r.x*c+o.x*_)*d,s.y*f+(r.y*c+o.y*_)*d,s.z*f+(r.z*c+o.z*_)*d];for(let[c,_]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])i.push(...u(c,_)),t.push(s.x,s.y,s.z),e.push((c+1)/2,(_+1)/2)}Yr=new be;for(let[a,l,h]of[["position",i,3],["normal",t,3],["uv",e,2]])Yr.setAttribute(a,new Kt(l,h));return Yr}var Ru=([i,t],e)=>{let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[o,a]=e[s],[l,h]=e[r];a>t!=h>t&&i<(l-o)*(t-a)/(h-a)+o&&(n=!n)}return n};var mn=i=>i.map(t=>it(...t));function rl(i,t,e,n,s){let r=[],o=[];return e.forEach(([a,l],h)=>{let[m,d]=e[Math.max(h-1,0)],[f,u]=e[Math.min(h+1,e.length-1)],c=Math.hypot(f-m,u-d),_=-(u-d)/c*n/2,g=(f-m)/c*n/2;r.push([a+_,l+g]),o.unshift([a-_,l-g])}),on(i,t,[...r,...o],s)}var zc=[[-130,699],[0,612],[335,346],[345,378],[372,378],[395,352],[612,438],[606,474],[595.5,522],[584,552],[578,594],[552,713],[470,742],[330,776],[150,812],[50,816],[-17,822],[-150,722]],U3=[[205,852],[330,826],[430,806],[520,775],[585,850],[592,900],[545,985],[485,1062],[380,985],[240,940],[160,925]],bu=(i,t=0)=>{let e=i.map(s=>it(...s,t)),n=[];return e.forEach(([s,r],o)=>{let[a,l]=e[(o+1)%e.length],h=Math.hypot(a-s,l-r),m=Math.max(1,Math.round(h/1.1));for(let d=0;d<m;d++){let f=d/m,u=d?(He(o*31+d)-.5)*.9+Math.sin(d*.45+o)*.55:0;n.push([s+(a-s)*f-(l-r)/h*u,r+(l-r)*f+(a-s)/h*u])}}),n},F3=[[600,470],[700,480],[845,690],[850,900],[760,920],[600,925],[560,780]],O3=[[100,846],[250,832],[400,806],[500,768],[572,712],[610,612],[635,510]],Yc=[[[-260,20],[0,135],[250,300],[370,306],[560,362],[860,438],[1280,690],[1600,900]],[[-250,735],[0,527],[200,379],[290,316],[370,304]],[[905,450],[960,330],[1060,130],[1150,-60],[1190,-260]],[[-160,800],[0,850],[105,960],[150,1080],[155,1500]],[[150,985],[250,965],[350,1005],[480,1082],[560,1020],[640,975],[660,1080],[680,1450]]],Kc=.79,Jr=mn([[654.5,534],[625.5,669],[609,776],[617,815],[646.4,885.3],[655,900],[840,930],[848,700],[700,692],[684,620],[684,534]]);function ti(i,t){let e=1/0,n=!1;Jr.forEach(([r,o],a)=>{let[l,h]=Jr[(a+1)%Jr.length],m=l-r,d=h-o,f=Math.min(1,Math.max(0,((i-r)*m+(t-o)*d)/(m*m+d*d)));e=Math.min(e,Math.hypot(i-r-m*f,t-o-d*f)),o>t!=h>t&&i<r+(t-o)/d*m&&(n=!n)});let s=n?1:Math.min(1,Math.max(0,1-(e-2)/6.5));return Kc*s*s*(3-2*s)}function B3(i){let t=Jr.map(f=>f[0]),e=Jr.map(f=>f[1]),n=Math.min(...t)-10,s=Math.min(...e)-10,r=Math.ceil((Math.max(...t)+10-n)/1.2),o=Math.ceil((Math.max(...e)+10-s)/1.2),a=[],l=[],h=[];for(let f=0;f<=o;f++)for(let u=0;u<=r;u++){let c=n+u*1.2,_=s+f*1.2,g=ti(c,_);a.push(c,g?g+.015:-.04,_),l.push(c,-_)}let m=f=>a[f*3+1];for(let f=0;f<o;f++)for(let u=0;u<r;u++){let c=f*(r+1)+u,_=c+1,g=c+r+1,p=g+1;Math.max(m(c),m(_),m(g),m(p))>0&&h.push(c,g,_,_,g,p)}let d=new be;d.setAttribute("position",new Kt(a,3)),d.setAttribute("uv",new Kt(l,2)),d.setIndex(h),d.computeVertexNormals(),K(i,d,w.forecourt).castShadow=!1}function k3(i){let t=[[[700,288],[768,488],[515,568],[486,470]],[[753,202],[895,152],[930,250],[783,305]],[[793,345],[950,290],[990,415],[835,465]],[[938,75],[1030,45],[1082,193],[965,237]],[[1147,12],[1270,55],[1293,110],[1175,148]],[[868,530],[1008,490],[1040,610],[903,660]],[[912,690],[1062,640],[1086,718],[945,752]],[[1108,635],[1218,590],[1247,668],[1140,708]],[[1308,512],[1397,497],[1387,630],[1345,632]],[[568,652],[790,562],[863,755],[640,830]]].map(a=>a.map(([l,h])=>[(l-1207)*.1543,(h-358)*.1543])),e=Math.cos(.337),n=Math.sin(.337),s=a=>a.map(([l,h])=>[l*e+h*n,h*e-l*n]);t[3]=s([[-24.7,-57],[-9.6,-57],[-9.4,-34.7],[-28.8,-34.7]]),t[4]=s([[7,-60],[29,-46.7],[29.2,-34.9],[7,-34.9]]),t[8]=s([[24.4,35],[16.9,48.9],[9.3,49.8],[9.3,35]]);let r=[],o=[[],[]];for(let a of t){on(i,w.pink,a,.11);let l=a.reduce((f,u)=>f+u[0],0)/4,h=a.reduce((f,u)=>f+u[1],0)/4,m=(f,u,c)=>a.forEach((_,g)=>{let p=a[(g+1)%4],x=S=>[l+(S[0]-l)*f,h+(S[1]-h)*f],[v,M]=[x(_),x(p)],b=Math.hypot(M[0]-v[0],M[1]-v[1]);c(v,M,b,Math.atan2(v[1]-M[1],M[0]-v[0]),u)});for(let f of[.86,.8,.58,.5])m(f,.16,(u,c,_,g,p)=>r.push([(u[0]+c[0])/2,.118,(u[1]+c[1])/2,_+p,1,p,g]));let d=Math.min(...a.map(f=>Math.hypot(f[0]-l,f[1]-h)))*.2;for(let f of[0,Math.PI/4])for(let u=0;u<4;u++){let c=.337+f+u*Math.PI/2;r.push([l+Math.sin(c)*d,.119,h+Math.cos(c)*d,d*2,1,.14,c])}m(1,0,(f,u,c,_)=>{let g=Math.round(c/.55);for(let p=0;p<g;p++){let x=(p+.5)/g;o[p%2].push([f[0]+(u[0]-f[0])*x,.17,f[1]+(u[1]-f[1])*x,c/g,1,1,_])}})}bt(i,new Yt(1,.012,1),Y("#ead5c6"),r).castShadow=!1,bt(i,new Yt(1,.2,.2),Y("#e6d3a8"),o[0]),bt(i,new Yt(1,.2,.2),Y("#70402f"),o[1])}function z3(i,t,e){let n=new Be({roughness:.85,map:ge(512,512,(M,b,S)=>{M.fillStyle="#9c7a4c",M.fillRect(0,0,b,S);for(let y=0;y<8;y++)for(let T=-1;T<5;T++)M.fillStyle=["#cba873","#c5a16b","#d0ae7a","#c8a56f"][(T*3+y*5+20)%4],M.fillRect(T*128+y%2*64+1.5,y*64+1.5,125,61)})}),s=new Be({transparent:!0,alphaTest:.4,side:Re,roughness:.5,map:ge(256,256,(M,b)=>{M.strokeStyle="#6d6a66",M.lineWidth=12,M.strokeRect(6,6,b-12,b-12),M.lineWidth=9;let S=(...y)=>{M.beginPath(),M.moveTo(y[0],y[1]);for(let T=2;T<y.length;T+=2)M.lineTo(y[T],y[T+1]);M.stroke()};S(128,0,128,256),S(0,128,256,128),S(0,0,256,256),S(256,0,0,256),S(128,40,216,128,128,216,40,128,128,40),M.strokeRect(66,66,124,124),M.lineWidth=12,M.beginPath(),M.arc(128,128,14,0,7),M.stroke()})}),r=[],o=[],a=[],l=[],h=[],m=[],d=[],f=[],u=[],c=[],_=[],g=[];for(let M of t)M.forEach((b,S)=>{if(!S)return;let y=M[S-1],T=Math.hypot(b[0]-y[0],b[1]-y[1]),I=Math.atan2(y[1]-b[1],b[0]-y[0]),C=Math.cos(I),E=Math.sin(I),P=Math.max(1,Math.round(T/8.2)),F=T/P,A=(N,B,U,O,W,k,G)=>{let ft=y[0]+C*B+E*U,yt=y[1]-E*B+C*U;e(ft,yt)&&N.push([ft,O+k/2,yt,W,k,G,I])};for(let N=0;N<P;N++){let B=N*F,U=F-.7-3.1,O=1.7;A(m,B+.35,O,0,.7,2.75,.6),A(d,B+.35,O-.31,.75,.16,1.8,.03),A(f,B+.35,O,2.75,.86,.13,.76),A(u,B+.35,O,2.88,1,1,1);for(let[W,k]of[[1.475,1.55],[F-.775,1.55]])A(l,B+W,O,0,k,.62,.3),A(a,B+W,O,.62,k,.5,.31),A(h,B+W,O,1.12,k,1.42,1);A(r,B+2.25+U/2,O,0,U,2.62,.36),A(o,B+2.25+U/2,O,2.62,U+.14,.12,.5);for(let W of[.62,.95])A(a,B+2.25+U/2,O,W,U+.01,.17,.38);for(let W=0;W<3;W++){let k=B+(W+.5)*F/3,G=F/3;A(c,k,.75,0,G,1.05,.85),A(_,k,0,0,G,.48,.3);for(let yt of[.6,1.2])A(g,k,0,yt,G,.04,.04);let ft=Math.round(G/.16);for(let yt=0;yt<ft;yt++)A(g,k+((yt+.5)/ft-.5)*G,0,.47,.022,.8,.022)}}});let p=new Yt(1,1,1),x=(M,b)=>bt(i,p,M,b);x(n,[...r,...l,...m]),x(Y("#8a4434"),a),x(w.brick,[...o,...f]),x(Y("#7d3f30"),d),x(Y("#7d4034"),_),x(w.iron,g),x(w.hedge,c),bt(i,new fi(1,1),s,h).castShadow=!1;let v=(M,b,S)=>bt(i,M.translate(0,b-.5,0),S,u);v(new Ut(.17,.1,.42,6),.42,Y("#4a433b",{roughness:.4})),v(new yn(.21,.3,6),.78,w.dark),v(new Ut(.03,.09,.22,8),.11,w.dark),v(new ze(.035,8,6),.96,w.dark)}function Gc(i,t,e,n){let r=t.map(_=>it(..._,4.9)),o=Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1]),a=3/o,l=(_,g)=>[g[0]+(_[0]-g[0])*a,g[1]+(_[1]-g[1])*a],h=l(r[0],r[1]),m=l(r[3],r[2]);Oi(i,Bi(),w.slab,[r[0],h,m,r[3]],4.9-.06),Oi(i,w.cream,w.slab,r,.12,4.9-.12),on(i,w.pink,r,.14);let d=(_,g,p,x)=>{let[v,M]=de(i,_,g),b=new Ft;b.moveTo(0,0),b.lineTo(M,0),b.lineTo(M,4.9),b.lineTo(0,4.9),b.closePath(),b.holes=p(M).map(([S,y])=>jr(S,y,x)),K(v,ne(b,.36),Bi(),0,0,-.36);for(let[S,y]of p(M))Wc(v,S,.02,y,x,y>.9?.34:.27,7,0,!1,w.trim);return[v,M]},[f,u]=d(r[2],r[1],n?_=>ie(7,g=>[_/2+(g-3)*1.95,.72]):_=>{let g=_/5*.345;return ie(5,p=>[(p+.5)*_/5,g])},n?2:2.15);n&&(R(f,Y("#9a8671"),u-.8,4.9-.4,.1,u/2,.1,-2.94),R(f,w.slot,1.1,2.3,.1,u/2,.14,-2.88)),(e||n)&&(ae(f,4.2,.62,Xe(e?"\u0645\u0643\u0627\u0646 \u0627\u0644\u0648\u0636\u0648\u0621 \u0644\u0644\u0631\u062C\u0627\u0644":"\u0645\u0643\u0627\u0646 \u0627\u0644\u0648\u0636\u0648\u0621 \u0644\u0644\u0646\u0633\u0627\u0621",'700 112px "Geeza Pro","Noto Naskh Arabic",serif',"#2a211c",1024,160),u/2,4.28,.05),ae(f,3.4,.5,Xe(e?"MEN ABLUTION":"WOMEN ABLUTION",'700 110px "Instrument Sans",sans-serif',"#2a211c",1024,150),u/2,3.72,.05)),d(r[1],h,_=>[[_/2,1]],2.35),d(m,r[2],_=>[[_/2,1]],2.35);let c=Y("#8d6f55");for(let[_,g]of[[h,r[0]],[r[3],m]]){let[p,x]=de(i,_,g),v=Math.floor((x-1)/1.75);for(let M=0;M<v;M++){let b=x/2+(M-(v-1)/2)*1.75;R(p,c,.74,2.2,.05,b,1.95,0),R(p,w.glass,.5,2.05,.04,b,2.02,.02),R(p,c,.84,.12,.14,b,4.12,.02)}}r.forEach((_,g)=>{let p=r[(g+1)%4],x=Math.hypot(p[0]-_[0],p[1]-_[1]),v=Math.atan2(_[1]-p[1],p[0]-_[0]);for(let[M,b,S]of[[0,.14,.36],[.14,.16,.56],[.3,.12,.74]])R(i,w.brick,x+S,b,S,(_[0]+p[0])/2,4.9+M,(_[1]+p[1])/2,v)})}function G3(i){let[e,n,s,r]=[[-56,673],[10,650],[49,760],[-17,783]].map(E=>it(...E,7.5)),[o,a]=de(i,s,n),l=Math.hypot(r[0]-s[0],r[1]-s[1]),h=1.3,m=2.2,d=868,f=E=>{let P=Bi().clone();return P.color.set(E),Xn(P,"stone")},u=f("#f1ddcf"),c=f("#dcc5b0"),_=f("#fbf4ea"),g=Y("#a79c8e"),p=Y("#96583a",{roughness:.7}),x=Y("#5d3826",{roughness:.7}),v=(E,P,F,A,N,B,U)=>{let O=new Ft;return O.moveTo(0,0),O.lineTo(F-P,0),O.lineTo(F-P,U-B),O.lineTo(0,U-B),O.closePath(),K(o,ne(O,N-A),E,P,B,A)},M=E=>a*(1-(E-1024)/d),b=M(1795),S=[M(1325),M(1142)],y=5.6;v(u,m,a,-l,-m,0,3.6),v(u,0,b,-y,h,0,3.6),v(u,...S,-m,h,0,3.6),v(u,S[1],a,-m,0,0,3.6);for(let[E,P,F,A]of[[g,3.6,4.05,.02],[c,4.05,6.95,0],[_,6.95,7.5,.02]]){v(E,-A,a+A,-l-A,A,P,F);for(let[N,B]of[[0,b],S])v(E,N-A,B+A,0,h+A,P,F)}for(let[E,P,F,A]of[[0,a,-l,0],[0,b,0,h],[...S,0,h]])R(o,w.tealRoof,P-E,.06,A-F,(E+P)/2,7.5,(F+A)/2);let T=[[0,h],[b,h],[b,0],[S[0],0],[S[0],h],[S[1],h],[S[1],0],[a,0],[a,-l],[0,-l]];T.forEach((E,P)=>{let F=T[(P+1)%T.length],A=Math.abs(F[0]-E[0]),N=Math.abs(F[1]-E[1]);for(let[B,U,O]of[[0,.16,.36],[.16,.18,.62],[.34,.14,.86]])R(o,w.brick,A+O,U,N+O,(E[0]+F[0])/2,7.5+B,(E[1]+F[1])/2)}),v(w.pink,0,S[0],-l,0,.02,.16);for(let E=1;E<=10;E++)R(o,w.cream,.36,3.5,.36,b+(S[0]-b)*E/11,.1,-.2);for(let E=0;E<5;E++)R(o,w.cream,.36,3.5,.36,.2,.1,-l+.2+(l-y)*E/5);let I=(E,P,F,A,N,B=0)=>{R(E,p,A+.36,N+.36,.1,P,F-.18,B+.02),R(E,p,A+.62,.16,.2,P,F+N+.1,B+.05),R(E,w.glass,A,N,.06,P,F,B+.06),R(E,w.slot,.05,N,.05,P,F,B+.09)},C=(E,P,F)=>{R(E,x,1.9,2.5,.1,P,.1,F+.02),R(E,w.wood,1.6,2.35,.06,P,.1,F+.06),R(E,w.slot,.03,2.35,.04,P,.1,F+.09)};for(let E=0;E<7;E++){let P=b+(S[0]-b)*(E+.5)/7;E===3?C(o,P,-m):I(o,P,1,1.3,1.6,-m),E<6&&I(o,b+(S[0]-b)*(E+.5)/6,4.75,1.3,1.4)}for(let[E,P]of[[.4,3.05],[4.35,2.4]]){R(o,x,.74,P+.1,.08,b/2,E-.05,h),R(o,w.glass,.5,P,.06,b/2,E,h+.02);for(let F=0;F<=4;F++)R(o,w.greyRoof,.5,.05,.05,b/2,E+(P-.05)*F/4,h+.04)}{let[E]=de(i,r,s);for(let P of[887,832,773,715])I(E,l*(918-P)/323,4.75,1.2,1.4);C(E,l-y-1.4,-m)}{let[E]=de(i,n,e);for(let P of[715,773,832,887])I(E,l*(P-595)/323,4.75,1.2,1.4)}{let[E,P]=de(i,e,r),F=A=>P*(A-1024)/d;for(let A of[1250,1335,1420,1505,1590,1675])I(E,F(A),1,1.3,1.6);for(let A of[1169,1253,1337,1421,1505,1589,1672,1757,1851])I(E,F(A),4.75,1.3,1.4);for(let A of[1166,1759]){for(let N of[-1,1])R(E,u,.25,3.2,2.7,F(A)+N*1,0,1.35);R(E,w.cream,2.3,.22,2.8,F(A),3.2,1.4),R(E,w.brick,2.5,.18,3,F(A),3.42,1.4),C(E,F(A),0);for(let N=0;N<2;N++)R(E,w.pink,1.75,.16,.35,F(A),N*.16,2.85-N*.35)}}}function V3(i){let[e,n]=de(i,it(594,468,7.2),it(568,548,7.2)),s=Y("#96583a",{roughness:.7}),r=(h,m,d,f)=>{R(e,s,d+.36,f+.36,.1,h,m-.18,.02),R(e,s,d+.62,.16,.2,h,m+f+.1,.05),R(e,w.glass,d,f,.06,h,m,.06),R(e,w.slot,.05,f,.05,h,m,.09)};for(let[h,m]of[[.1,1.5],[.28,1.5],[.56,1.05],[.67,1.05],[.93,1.05]])r(h*n,4.5,m,1.35),h<.9&&r(h*n,1.15,m,1.35);R(e,w.brick,n,.22,.1,n/2,3.55,.02),ae(e,n,.42,new Be({roughness:.85,map:ge(64,64,(h,m)=>{h.fillStyle="#e3c25f",h.fillRect(0,0,m,m),h.strokeStyle="#f4ead0",h.lineWidth=9,h.beginPath(),h.moveTo(0,12),h.lineTo(32,48),h.lineTo(64,12),h.stroke(),h.fillStyle="#f4ead0",h.fillRect(0,54,m,10)},[Math.round(n/.42),1])}),n/2,6.98,.03),ae(e,2.5,.28,Xe("\u0645\u0628\u0646\u0649 \u0627\u0644\u0625\u062F\u0627\u0631\u0629",'700 112px "Geeza Pro","Noto Naskh Arabic",serif',"#23201d",1024,150),n*.42,6.5,.04),ae(e,2.5,.22,Xe("ADMINISTRATIVE BLOCK",'800 84px "Instrument Sans",sans-serif',"#23201d",1024,110),n*.42,6.22,.04);let o=n*.74,a=Math.round(o/.3);bt(e,new Yt(.04,1,.04),w.dark,ie(a,h=>[h*o/a,.62,2.5]));for(let h of[.35,1])R(e,w.dark,o,.04,.04,o/2,h,2.5);for(let h=0,m=Math.round(o/.9);h<m;h++)R(e,h%2?w.cream:w.brick,o/m*.99,.2,.2,(h+.5)*o/m,.04,2.68);ki(e,ie(Math.round(o/.9),h=>[.5+h*.9,.45,1.75,.5+h*7%4*.04]));let l=n*.84;R(e,w.cream,3,.4,1.7,l,3.05,.85),R(e,w.brick,3.3,.2,2,l,3.45,.85);for(let h of[-1.2,.5,1.2])R(e,w.cream,.32,3.05,.32,l+h,0,1.45);R(e,w.slot,1.1,2.3,.05,l+.3,.1,.03),R(e,w.pink,3.4,.14,2,l,0,1);{let h=new Gt;h.position.set(-3.4,0,-2.2),e.add(h);let m=new Ft;m.moveTo(-2,0),m.lineTo(2,0),m.lineTo(2,3.5),m.lineTo(-2,3.5),m.closePath(),K(h,ne(m,3.2),Bi(),0,0,-1.6);for(let[d,f]of[[.15,3.45],[.4,3.6]])R(h,w.brick,4+d*2,.17,3.2+d*2,0,f,0);K(h,new Ie(new Ft(jr(.9,.5,2.1).getPoints())),w.slot,0,0,1.63),R(h,s,1.25,1.6,.08,-.8,1.1,1.62),R(h,w.glass,.95,1.3,.06,-.8,1.25,1.66)}}function H3(i){let t=on(i,w.ground,ie(48,d=>[Math.cos(d/24*Math.PI)*780,Math.sin(d/24*Math.PI)*780]).reverse(),-.06);t.castShadow=!1,on(i,w.forecourt,mn(F3),0),Yc.forEach((d,f)=>rl(i,w.road,mn(d),f<2?15:f<4?11:6,.02+f*.002));for(let d of Yc.slice(0,2))rl(i,w.path,mn(d),.9,.06);rl(i,w.road,mn(O3),11,.03),on(i,w.earth,bu(U3),.035),on(i,w.forecourt,bu([[556,700],[628,690],[606,780],[640,900],[585,860],[520,772]]),.028),on(i,w.court,mn(zc),.08),k3(i);let e=mn([[484,733],[571,565],[367,389],[166,478],[158,466],[24,599],[14,585],[8,808],[367,378],[364,352]]),n=(d,f)=>e.every(([u,c])=>Math.hypot(u-d,c-f)>9.4),s=mn([[-130,697],[-9,598],[324,332]]),r=mn([[398,342],[616,429]]);on(i,w.court,mn([[0,612],[335,346],[328,337],[-5,603]]),.08),on(i,w.court,mn([[395,352],[612,438],[615,433],[397,346]]),.08);for(let d of[s,r])rl(i,w.concrete,d.map(([f,u])=>[f-(d===s?1.4:-.6),u-1.9]),3,.05);z3(i,[s,r,mn([...zc.slice(6),zc[0]])],n);let o=new Dn(mn([[612,470],[590,600],[558,730],[480,758],[330,792],[160,828]]).map(d=>new H(d[0],0,d[1]))).getSpacedPoints(190),a=bt(i,new Yt(.98,.2,.22),Y("#ffffff"),o.slice(1).map((d,f)=>[(d.x+o[f].x)/2,.12,(d.z+o[f].z)/2,1,1,1,Math.atan2(o[f].z-d.z,d.x-o[f].x)])),l=new te;for(let d=0;d<190;d++)a.setColorAt(d,l.set(d%2?"#22211f":"#f0efec"));Gc(i,[[205,444],[262,396],[284,420],[228,468]],!0),Gc(i,[[60,564],[122,514],[140,540],[82,588]]),Gc(i,[[52,822],[52,788],[130,788],[130,822]],!1,!0),G3(i);for(let[d,f]of[[[[568,548],[594,468],[606,472],[584,552]],7.2],[[[-48,651],[1,625],[10,650],[-48,671]],4.2]]){let u=d.map(c=>it(...c,f));Oi(i,Bi(),f>7.3?w.tealRoof:w.slab,u,f),u.forEach((c,_)=>{let g=u[(_+1)%u.length],p=Math.hypot(g[0]-c[0],g[1]-c[1]),x=Math.atan2(c[1]-g[1],g[0]-c[0]);R(i,w.brick,p+.5,.35,.5,(c[0]+g[0])/2,f,(c[1]+g[1])/2,x)})}V3(i);for(let[d,f]of[[-40,690],[-2,672],[3,700],[30,740]]){let[u,c]=it(d,f,7.9);R(i,w.plainWhite,1,.75,.42,u,7.5,c,.34);let _=K(i,new Ut(.26,.26,.03,16).rotateX(Math.PI/2),w.dark,u-.08+.07,7.9,c+.22,.34);_.castShadow=!1}for(let[d,f,u]of[[[[-151.6,48.5],[-135.7,58.4],[-142.3,68.7],[-157.6,58.5]],4,w.brick],[[[550,588],[574,594],[563,628]].map(c=>it(...c,3.6)),3.6,w.cream]])Oi(i,Bi(),w.slab,d,f),d.forEach((c,_)=>{let g=d[(_+1)%d.length];R(i,u,Math.hypot(g[0]-c[0],g[1]-c[1])+.2,.4,.35,(c[0]+g[0])/2,f-.05,(c[1]+g[1])/2,Math.atan2(c[1]-g[1],g[0]-c[0]))});{let[d,f]=de(i,[-27,-54.5],[-33.3,-51.9]);R(d,w.slot,f,4.2,.35,f/2,3.6,0),R(d,Y("#1b1c20",{roughness:.45}),f-.12,4.08,.02,f/2,3.66,.19);for(let u of[.8,f/2,f-.8])R(d,w.greyRoof,.25,3.6,.25,u,0,0)}for(let[d,f,u]of[[...it(228,645,1.5),1],[...it(57,704,1.5),.78]]){let c=new Gt;c.position.set(d,0,f),c.scale.setScalar(u),c.rotation.y=.337,i.add(c);let _=Y("#ffffff",{map:ge(512,32,(p,x,v)=>{p.fillStyle="#6e6a70",p.fillRect(0,0,x,v),p.fillStyle="#4a474d";for(let M=0;M<64;M++)p.fillRect(M*8,0,1.6,v)})}),g=(p,x,v,M,b,S=40)=>K(c,new Ut(v,x,M,S).rotateY(Math.PI/S),p,0,b+M/2,0);g(w.pink,5,5,.12,.02),g(w.granite,3.9,3.9,.72,.1),g(w.granite,3.35,3.35,1.25,.1),g(w.slot,3.05,3.05,.03,1.33),g(w.greyRoof,2.35,2.35,.42,1.2,8),g(_,2.4,1,.62,1.62,8),g(w.greyRoof,.85,.85,.34,2.24,24);for(let p=0;p<4;p++){let x=new Gt;x.rotation.y=Math.PI/4+p*Math.PI/2,c.add(x),R(x,w.granite,.5,1.5,1.35,0,.1,3.55)}}{let d=(_,g)=>it(98+_*15.57+g*8.75,714-_*5.57+g*24.25,3.5),f=(_,g)=>_>=0&&g>=0&&_<7&&g<4&&!(_<2&&g>1),u=new yn(Math.SQRT1_2,1,4,1,!0).rotateY(Math.PI/4),c=ie(28,_=>[_%7,Math.floor(_/7)]).filter(_=>f(..._));for(let[_,g]of[[0,"#8c7068"],[1,"#e9e3d8"]])bt(i,u,Y(g,{side:Re}),c.filter(([p,x])=>(p+x)%2===_).map(([p,x])=>{let[v,M]=d(p+.5,x+.5);return[v,3.85,M,4.9,.9,7.6,.345]}));bt(i,new Ut(.06,.06,3.4),w.slot,ie(40,_=>[_%8,Math.floor(_/8)]).filter(([_,g])=>f(_,g)||f(_-1,g)||f(_,g-1)||f(_-1,g-1)).map(_=>{let[g,p]=d(..._);return[g,1.7,p]}))}[[484,741,.337-.1,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0630\u0648 \u0627\u0644\u0642\u0631\u0646\u064A\u0646 \u0627\u0644\u063A\u0645\u0628\u0631\u064A","SHEIKH SULU GAMBARI GATE",2],[571.1,574.9,1.309,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0639\u0627\u0644\u0645","SHEIKH ALIMI GATE",1],[367,397,.05,"\u0628\u0627\u0628 \u0627\u0644\u062F\u0643\u062A\u0648\u0631 \u0623\u0628\u0648\u0628\u0643\u0631 \u0633\u0631\u0643\u064A","DR. ABUBAKAR SARAKI GATE",6],[168,487,.7,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0622\u062F\u0645 \u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0627\u0644\u0625\u0644\u0648\u0631\u064A","SHEIKH ADAM ABDULLAHI AL-ILORY GATE",5],[24,608,.7,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0645\u062D\u0645\u062F \u0643\u0645\u0627\u0644 \u0627\u0644\u062F\u064A\u0646","SHEIKH MOHAMMAD KAMALDEEN GATE",4],[8,815,Math.PI/2,"","",3]].forEach(([d,f,...u])=>C3(i,it(d,f,7),...u)),Mu(i,it(126,862,8.6),Math.PI/2,"KOFAR SHEIKH ALIMI"),Mu(i,it(656,508,8),-.28,"KOFAR SHEIKH ABDULSALAMI"),P3(i),I3(i),v3(i),Eu(i,[[180,498,6],[240,542,6],[270,522,5.5],[288,462,6],[330,500,5],[350,494,5],[322,562,6.5],[350,662,6],[342,692,5.5],[332,720,5.5],[402,694,5],[420,688,5.5],[382,745,6],[490,418,6],[522,488,5],[520,466,5],[70,754,7],[160,664,5.5],[535,672,5],[505,678,4.5],[305,618,4.5]].map(([d,f,u])=>[...it(d,f,4),u])),Xc(i,[[300,392,4,4],[318,400,4.6,4],[240,496,3.2,2.6],[210,486,2,2],[268,576,2.8,2.6],[332,458,1.8,2],[440,420,2.2,2.2],[466,406,2.2,2.2],[405,388,2.2,2.2],[425,722,3.8,3.2],[280,718,2.2,2.2],[304,680,1.9,2],[258,664,1.9,2],[137,608,1.8,2],[38,650,2.6,2.4],[42,672,2.4,2.4],[300,764,2,2],[215,608,2,1.6],[240,692,1.8,1.8],[525,672,1.5,1.8]].map(([d,f,u,c])=>[...it(d,f,3),u,c]),3);for(let[d,f,u,c]of[[208,590,14,1.35],[152,663,12,-.3],[105,690,11,-.3],[248,712,12,1.2],[268,766,5,1.4],[265,632,5,-.3],[308,618,7,-.3],[385,432,13,1.35]]){let[_,g]=it(d,f,1),p=new Gt,x=Math.round(u/1.1);p.position.set(_,0,g),p.rotation.y=-c-.05,i.add(p);let v=R(p,w.hedge,u,1.1,1.7,0,.08,0),M=v.geometry.attributes.uv;for(let y=0;y<M.count;y++)M.setX(y,M.getX(y)*(y<8?.6:u/2.4));let b=bt(p,qc(),w.leaves,ie(Math.round(u/.55)*3,y=>[(Math.floor(y/3)+.5)*.55-u/2,1.1,(y%3-1)*.6,.42,.2,.42,y])),S=new te;for(let y=0;y<b.count;y++)b.setColorAt(y,S.set(["#5f9238","#74a746","#4f7f30","#86b552"][y*7%4]));b.userData.web=!0,b.castShadow=!1;for(let y of[0,1])bt(p,new Yt(1,.2,.2),Y(y?"#d9bf83":"#633a2c"),ie(x*2,T=>[(T%x+.5)*u/x-u/2,.16,T<x?1.1:-1.1,u/x]).filter((T,I)=>(I+(I>=x?1:0))%2===y))}let m=[[596,655],[595,769.5],[541,770],[470,780],[420,796],[360,808],[300,818],[240,826],[560,860],[598,880],[345,636],[280,640],[240,640],[360,480],[455,700],[500,690]].map(d=>it(...d));bt(i,new Ut(.06,.09,6.4,8),w.greyRoof,m.map(([d,f])=>[d,3.2+ti(d,f),f])),bt(i,new Yt(1.5,.06,.95).rotateX(.3),w.slot,m.map(([d,f],u)=>[d,6.5+ti(d,f),f,1,1,1,u])),bt(i,new Yt(.2,.09,.8).translate(0,0,.6),w.plainWhite,m.map(([d,f],u)=>[d,5.7+ti(d,f),f,1,1,1,u])),N3(i,[[[500,962],[512,950],[525,962],[538,985],[522,1005],[512,1025],[488,1058],[470,1052],[440,1030],[466,1032],[488,1030],[508,1e3],[498,980]],[[465,975],[488,968],[496,990],[486,1014],[462,1012],[452,994]],[[200,925],[240,925],[282,945],[330,960],[342,985],[325,978],[280,952],[240,950],[205,955]]]),Xc(i,[[...it(572,948,5),6,5],[...it(592,958,5),6.4,5.6],[...it(584,975,5),4.8,4.6]]),W3(i),L3(i),q3(i),X3(i),Z3(i),M3(i),S3(i),b3(i),T3(i)}function W3(i){let t=mn([[160,958],[215,955],[280,957],[330,984],[400,1020],[488,1064],[520,1030],[552,990]]),e=[],n=[];t.slice(1).forEach((u,c)=>{let _=t[c],g=Math.hypot(u[0]-_[0],u[1]-_[1]),p=Math.atan2(_[1]-u[1],u[0]-_[0]),x=Math.round(g/3.4);for(let v=0;v<x;v++){let M=I=>[_[0]+(u[0]-_[0])*I,_[1]+(u[1]-_[1])*I],[b,S]=M((v+.5)/x),[y,T]=M(v/x);e.push([b,1.1,S,g/x,2.2,.2,p]),n.push([y,1.15,T,.45,2.3,.34,p])}}),bt(i,new Yt(1,1,1),Y("#ffffff",{map:Ne("#d2bba4","90,60,50",40,.12)}),e),bt(i,new Yt(1,1,1),Y("#74303a"),n),bt(i,new Yt(1,1,1),Y("#8f4a4a"),e.map(([u,,c,_,,,g])=>[u,2.24,c,_,.1,.3,g])),bt(i,new We(.24,.012,4,12),Y("#4a3a34"),e.flatMap(([u,,c,_,,,g])=>ie(6,p=>{let x=((p+.5)/6-.5)*_;return[u+Math.cos(g)*x,2.5,c-Math.sin(g)*x,1,1,1,g+(p%2?1:2.1)]})));let[s,r]=it(168,945),o=new Gt,a=Y("#8b8d90",{roughness:.6}),l=[],h=[];o.position.set(s,0,r),o.rotation.y=.5,i.add(o);for(let u=0;u<4;u++)for(let c=0;c<3;c++)l.push([(u-1.5)*2.1,4.6,(c-1)*2.2,.16,9.2,.16]);for(let u of[2.6,5.2,7.6]){for(let c=0;c<3;c++)h.push([0,u,(c-1)*2.2,6.4,.12,.1]);for(let c=0;c<4;c++)h.push([(c-1.5)*2.1,u,0,.1,.12,4.5])}bt(o,new Yt(1,1,1),a,[...l,...h]),R(o,a,7.6,.25,5.4,0,9.2,0);for(let u of[-1,1]){let c=K(o,new Ut(1.45,1.45,5,28),Y("#a08d80"),u*1.65,10.95,0);c.rotation.x=Math.PI/2}let m=new Gt,[d,f]=it(150,916,5);m.position.set(d,0,f),m.rotation.y=-.25,i.add(m),R(m,Y("#d9b24a"),12,5.4,10,0,0,0);for(let u of[-1,1]){let c=R(m,w.redRoof,12.8,.12,5.6,0,5.75,u*2.6);c.rotation.x=u*.22}for(let u of[1.2,3.6])for(let c of[-3,0,3])R(m,w.glass,1,1.1,.1,c,u,5),R(m,w.glass,.1,1.1,1,6,u,c)}function X3(i){let t=mn([[380,296],[470,320],[560,344],[700,378],[860,420]]),e=new Dn(t.map(([d,f])=>new H(d,0,f))),n=e.getSpacedPoints(120),s=n.length*2,r=new te,o=ie(s,d=>{let f=n[d>>1],u=d%2?0:2.3;return[f.x+(ut()-.5)*1.4,2.15+ut()*.4,f.z-5.2-u+ut()*.8,1+ut()*.35,.55,1+ut()*.35,ut()*3]}),a=bt(i,new yn(1.05,1,8),Y("#ffffff",{roughness:.8}),o);for(let d=0;d<s;d++)a.setColorAt(d,r.set(["#d9c9b4","#b98a6a","#8f97a8","#c7a6a0","#e6e1d6","#4f78a3","#3f8f78","#a8533f","#c9a24e"][Math.floor(ut()*9)]));bt(i,new Ut(.025,.025,2.2,5),w.greyRoof,o.map(([d,,f])=>[d,1.1,f])),bt(i,new Yt(1,1,1),w.beigeRoof,o.filter((d,f)=>f%3).map(([d,,f,,,,u])=>[d,.4,f,1.5,.8,.8,u]));let l=w.haze=new Es({color:"#a3afb4",fog:!1,toneMapped:!1}),h=new Ft;h.moveTo(-95,-4);for(let[d,f]of[[-70,2.5],[-48,5],[-30,8],[-14,14],[0,17],[12,15.5],[22,12],[42,7],[66,4],[110,1.5],[150,-4]])h.lineTo(d,f);h.closePath();let m=new sn(new Ie(h),l);m.position.set(-10,0,-760),i.add(m)}function q3(i){let t=A=>{let N=new Ft;return A.forEach((B,U)=>U?N.lineTo(...B):N.moveTo(...B)),N.closePath(),N},e=(A,N,B)=>new ui(A,{depth:N-B*2,bevelThickness:B,bevelSize:B,bevelSegments:2}).translate(0,0,-N/2+B),n=A=>Uc(A.map(N=>{let B=N.index?N.toNonIndexed():N;for(let U of Object.keys(B.attributes))["position","normal","uv"].includes(U)||B.deleteAttribute(U);return B.clearGroups(),B})),s=(A,N,B,U,O,W)=>new Yt(A,N,B).translate(U,O,W),r=new Ft;r.moveTo(-2.08,.36);for(let A of[-1.32,1.3])r.lineTo(A-.4,.3),r.absarc(A,.32,.4,Math.PI,0,!0);r.lineTo(2.1,.34),r.quadraticCurveTo(2.2,.5,2.12,.68),r.quadraticCurveTo(1.7,.84,1.05,.9),r.lineTo(-1.5,.96),r.quadraticCurveTo(-2.05,.97,-2.14,.84),r.quadraticCurveTo(-2.2,.55,-2.08,.36);let o=[[-1.62,.93],[1.12,.89]],a=[[-.95,1.42],[.3,1.43]],l=.78,h=.58,m=(A,N=0)=>{let B=[],U=[];for(let W of A){let[k,G,ft,yt]=W.map(ot=>new H(...ot)),J=new H().crossVectors(G.clone().sub(k),ft.clone().sub(k)).normalize().multiplyScalar(N);for(let ot of[k,G,ft,k,ft,yt])B.push(ot.x+J.x,ot.y+J.y,ot.z+J.z),U.push(0,0)}let O=new be;return O.setAttribute("position",new Kt(B,3)),O.setAttribute("uv",new Kt(U,2)),O.computeVertexNormals(),O},d=(A,N,B)=>{let U=[o[0][0]+(o[1][0]-o[0][0])*A,o[0][1]+(o[1][1]-o[0][1])*A],O=[a[0][0]+(a[1][0]-a[0][0])*A,a[0][1]+(a[1][1]-a[0][1])*A];return[U[0]+(O[0]-U[0])*N,U[1]+(O[1]-U[1])*N,B*(l+(h-l)*N)]},f=(A,N,B,U,O)=>O>0?[d(A,B,1),d(N,B,1),d(N,U,1),d(A,U,1)]:[d(N,B,-1),d(A,B,-1),d(A,U,-1),d(N,U,-1)],u=(A,N,B)=>{let U=ft=>{let[yt,J,ot]=d(A,ft,1);return[[yt,J,ot*.9],[yt,J,-ot*.9]]},[O,W]=U(N),[k,G]=U(B);return A?[O,W,G,k]:[W,O,k,G]},c=n([new ui(r,{depth:1.5,bevelThickness:.12,bevelSize:.05,bevelSegments:3,curveSegments:8}).translate(0,0,-.75),m([f(0,1,0,1,1),f(0,1,0,1,-1),[d(1,0,1),d(1,0,-1),d(1,1,-1),d(1,1,1)],[d(0,0,-1),d(0,0,1),d(0,1,1),d(0,1,-1)]]),s(1.3,.05,1.18,-.325,1.43,0),...[-1,1].map(A=>s(.16,.12,.2,.82,.98,A*.94)),e(t([[2.06,.27],[2.22,.3],[2.26,.5],[2.1,.54]]),1.66,.03),e(t([[-2.06,.28],[-2.2,.3],[-2.27,.52],[-2.1,.57]]),1.66,.03)]),_=m([...[-1,1].flatMap(A=>[f(.13,.46,.1,.9,A),f(.5,.86,.1,.9,A)]),u(1,.08,.92),u(0,.12,.9)],.012),g=n([m([...[-1,1].flatMap(A=>[f(.1,.48,.05,.95,A),f(.485,.9,.05,.95,A)]),u(1,.03,.97),u(0,.06,.95)],.006),s(.02,.012,1.34,-2.2,.82,0),s(.012,.22,.012,-2.2,.71,.68),s(.012,.22,.012,-2.2,.71,-.68),s(.05,.1,1.1,2.25,.4,0),new Ut(.03,.03,.14,8).rotateZ(Math.PI/2).translate(-2.2,.27,.5),...[-1,1].flatMap(A=>[s(.012,.5,.01,-.38,.66,A*.872),s(.012,.5,.01,.72,.64,A*.872),s(1.75,.07,.03,0,.36,A*.87),s(.14,.025,.02,-.22,.78,A*.875),s(.14,.025,.02,.86,.76,A*.875)]),s(.06,.12,1.5,2.14,.42,0),s(.06,.12,1.5,-2.13,.46,0),s(.04,.13,.7,2.15,.62,0),...[-1.32,1.3].flatMap(A=>[-1,1].map(N=>new Ut(.32,.32,.2,22).rotateX(Math.PI/2).translate(A,.32,N*.76)))]),p=n([-1.32,1.3].flatMap(A=>[-1,1].flatMap(N=>[new We(.2,.025,6,20).translate(A,.32,N*.862),new Ut(.05,.05,.02,10).rotateX(Math.PI/2).translate(A,.32,N*.868),...ie(5,B=>s(.36,.045,.015,0,0,0).rotateZ(B*Math.PI/5).translate(A,.32,N*.862))]))),x=new Ut(.31,.31,1.76,14).rotateX(Math.PI/2),v=[];for(let[A,N,B]of[[616,830,-.36],[621,839,-.36],[626,848,-.36],[630,857,-.36],[634,866,-.36],[638,875,-.36],[606,755,.18],[607,744,.18]]){let[U,O]=it(A,N);v.push([U,O,B+.05])}for(let A=0;A<6;A++)v.push([...it(268+A*12,858+A*4),1.25]),A<5&&v.push([...it(162+A*15,876+A%2*8,0),1.4]),A<3&&v.push([...it(525+A*5,910+A*14),.6]);for(let[A,N,B]of[[585,880,.7],[570,888,.7],[558,896,.7],[165,831,.1],[620,560,1.3]])v.push([...it(A,N),B]);for(let A=0;A<26;A++){let N=Yc[A%3===2?1:0],B=1+Math.floor(ut()*(N.length-2)),U=ut(),[O,W]=it(...N[B]),[k,G]=it(...N[B+1]),ft=Math.hypot(k-O,G-W),yt=ut()>.5?3.6:-3.6;v.push([O+(k-O)*U-(G-W)/ft*yt,W+(G-W)*U+(k-O)/ft*yt,Math.atan2(W-G,k-O)])}let M=[[1046,1128,.95,1,"#a9adab"],[1031,1117,-2.19,1.06,"#15181f"],[1003,1096,-2.19,1.36,"#1d4fa0"],[954,1060,1.05,1,"#d9d9d4"],[961,1067,1.05,1,"#6e2d27"],[971,1073,1.05,1,"#4b5259"],[979,1083,1.05,1,"#8f9496"],[751,907.5,.12,.95,"#15171a"]],b=v.length;for(let[A,N,B,U]of M)v.push([...it(A,N),B,U]);let S=v.map(([A,N,B,U=1])=>[A,.02+ti(A,N),N,U,1,1,B]),y=Y("#ffffff",{roughness:.28,metalness:.15}),T=bt(i,c,y,S),I=new te;v.forEach((A,N)=>{I.set(M[N-b]?.[4]??["#1d2022","#b39a6c","#8f9496","#e9e9e6","#2b3036","#a6acb0","#3d3a3c","#e9e9e6"][N]??["#e9e9e6","#4b5259","#b8a27a","#a6acb0","#2b3036","#7a2a26","#35506d","#d9d9d4"][Math.floor(ut()*8)]),T.setColorAt(N,I)});let C=new Gt,[E,P]=it(612.5,820.5);C.position.set(E,ti(E,P),P),C.rotation.y=-.31,i.add(C),K(C,e(t([[-2.3,.4],[2.2,.4],[2.28,.95],[2,1.15],[1.45,1.9],[1.1,1.98],[-2.2,1.98],[-2.32,1.1]]),1.7,.08),w.plainWhite);for(let A of[-1,1])for(let[N,B]of[[.75,.75],[-.25,1],[-1.45,1.1]])R(C,w.glass,B,.5,.03,N,1.25,A*.855);R(C,w.glass,.03,.5,1.35,-2.3,1.3,0);let F=R(C,w.glass,.03,.78,1.4,1.76,1.16,0);F.rotation.z=.63;for(let A of[-.7,.7])R(C,Y("#b3261e"),.05,.3,.14,-2.36,.85,A),R(C,Y("#f2efe2"),.05,.16,.3,2.29,.8,A*.9);for(let A of[-1.45,1.4]){K(C,x,w.dark,A,.34,0);for(let N of[-1,1]){let B=K(C,new Ut(.19,.19,.02,18),w.greyRoof,A,.34,N*.885);B.rotation.x=Math.PI/2}}for(let[A,N]of[[-2.36,.12],[2.3,.12]])R(C,w.dark,N,.2,1.72,A,.36,0);for(let A of[-1,1]){R(C,w.slot,4.2,.05,.02,0,.92,A*.856);for(let N of[.32,1.17])R(C,w.slot,.015,1.1,.02,N,.5,A*.856)}R(C,w.slot,.02,1.35,.015,-2.33,.5,0),R(C,w.plainWhite,.02,.13,.46,-2.43,.4,0);for(let[A,N]of[[-2.165,"#8f1a16"],[2.13,"#f2efe2"]])bt(i,e(t([[-.05,-.075],[.045,-.07],[.05,.06],[-.04,.075]]),.36,.02),Y(N,{roughness:.15}),v.flatMap(([B,U,O,W=1])=>[-.62,.62].map(k=>[B+Math.cos(O)*A*W+Math.sin(O)*k,.7+ti(B,U),U-Math.sin(O)*A*W+Math.cos(O)*k,1,1,1,O])));bt(i,_,Y("#1c262b",{roughness:.06,metalness:.35}),S),bt(i,g,w.dark,S),bt(i,n([s(.02,.13,.46,-2.285,.44,0),s(.02,.12,.46,2.285,.42,0)]),w.plainWhite,S),bt(i,p,Y("#c3c6c8",{roughness:.35,metalness:.5}),S)}var Y3=240;function Z3(i){let t=[],e=[],n=[],s=new te,r=mn([[-120,690],[0,608],[150,640],[150,806],[-17,816],[-140,722]]);for(let f=0;f<Nc.length;f+=6){let[u,c,_,g,p,x]=Nc.slice(f,f+6),v=_/10,M=g/10,b=Qa[x]==="#e79078",S=b||v*M>110&&Qa[x]>"#a",y=u===Y3?3.2:S?5.6+ut():2.8+ut()*.9,T=p*Math.PI/180,I=M*(.13+ut()*.05);Ru([u/10,c/10],r)||(t.push([u/10,y/2-.2,c/10,v-.7,y+.4,M-.7,T]),e.push([u/10,y,c/10,v+1,I,M+1,T]),n.push(Qa[x]))}let o=new be,a=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.4,1,0],[.4,1,0]];o.setAttribute("position",new Kt([[3,2,5],[3,5,4],[1,0,4],[1,4,5],[2,1,5],[0,3,4]].flat().flatMap(f=>a[f]),3)),o.computeVertexNormals();let l=bt(i,new Yt(1,1,1),Xn(Y("#ffffff"),"plaster"),t),h=bt(i,o,Xn(Y("#ffffff",{roughness:.75}),"roof"),e),m=["#cdb79a","#bfa283","#dccdb4","#b39375","#c9b48e","#a98c74"];t.forEach((f,u)=>l.setColorAt(u,s.set(m[Math.floor(ut()*6)]))),n.forEach((f,u)=>h.setColorAt(u,s.set(f))),l.castShadow=h.castShadow=!1;let d=[];for(let f=0;f<qr.length;f+=3){let u=qr[f+2]/10;d.push([qr[f]/10,qr[f+1]/10,u,2+u*.75])}Xc(i,d)}var Vc=[[[-.52,.73,.5,"#fff0d8",3],["#2a67b0","#82b2dd","#d3dbdf"],["#ffffff","#b4c2d0"],["#dfeaf5","#b98f6c",1.05]],[[-.66,.6,.46,"#ffe7c4",3.1],["#2b62a6","#8bb1d2","#ded9cd"],["#fffaf0","#b1bac6"],["#dde5ee","#bd906a",1.05]],[[-.76,.4,.52,"#ffd3a0",3.2],["#335e9a","#a5b4c2","#eed3ad"],["#fff0d6","#b3aab2"],["#d9d9e2","#c08f66",1.1]],[[-.76,.25,.6,"#ffb873",3.3],["#3a5c96","#c2a7a2","#f6c48a"],["#ffe2b8","#ab8890"],["#dccfcf","#c99468",1.45]]].map(([i,t,e,n])=>({from:new H(i[0],i[1],i[2]).normalize(),sun:new te(i[3]),power:i[4],sky:t.map(s=>new te(s)),cloud:e.map(s=>new te(s)),over:new te(n[0]),under:new te(n[1]),soft:n[2]}));function J3(){let i=()=>({value:new te}),t=new sn(new ze(800,40,24),new Nn({side:rn,depthWrite:!1,fog:!1,uniforms:{top:i(),mid:i(),low:i(),lit:i(),shade:i(),glow:i(),sun:{value:new H},time:{value:0}},vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; varying vec3 d; uniform vec3 top, mid, low, lit, shade, glow, sun; uniform float time;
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
      }`}));return t.renderOrder=-1,t.frustumCulled=!1,t.castShadow=!1,t}function Zc({sun:i,soft:t,dome:e,scene:n},s){let r=Math.min(Math.floor(s),Vc.length-1),o=s-r,a=Vc[r],l=Vc[r+1]??a,h=e.material.uniforms,m=(f,u,c)=>f.lerpColors(u,c,o),d=h.sun.value.copy(a.from).lerp(l.from,o).normalize();i.position.copy(i.target.position).addScaledVector(d,175),m(i.color,a.sun,l.sun),i.intensity=dn.lerp(a.power,l.power,o),t.intensity=dn.lerp(a.soft,l.soft,o),m(t.color,a.over,l.over),m(t.groundColor,a.under,l.under),["top","mid","low"].forEach((f,u)=>m(h[f].value,a.sky[u],l.sky[u])),m(h.lit.value,a.cloud[0],l.cloud[0]),m(h.shade.value,a.cloud[1],l.cloud[1]),h.glow.value.copy(i.color),n.fog.color.copy(h.low.value),w.haze.color.copy(h.low.value).multiplyScalar(.62).lerp(h.top.value,.12)}function K3(i=()=>{},t=4096){let e=new Er,n={};wu=u=>n[u]??=(()=>{let c=e.load(`media/model/skin/${u}.webp`,i);return c.wrapS=c.wrapT=Ai,c.anisotropy=8,c})(),al=7,f3();for(let u in qn)qn[u].name=u;let s=new ws,r=u=>{let c=e.load("media/model/"+u,i);return c.colorSpace=un,c.anisotropy=8,new Be({map:c,transparent:!0,roughness:.7,depthWrite:!1})},o=J3(),a=new Cr,l=new Lr;l.castShadow=!0,s.fog=new cr("#cfd8dd",190,640),s.add(o,a,l,l.target),Object.assign(l.shadow.camera,{left:-135,right:135,top:105,bottom:-105,near:10,far:400}),l.target.position.set(20,0,45),l.shadow.mapSize.set(t,t),l.shadow.bias=-4e-4,l.shadow.normalBias=.06,H3(s);let h=E3(r);h.rotation.y=.337,s.add(h),al=871137739;let m=new Gt;m.position.y=Kc,s.add(m),B3(s),p3(m);let d=_u(m,it(629.2,673,7.4),it(611.2,773,7.4),6.8,{n:17,low:ie(8,u=>[3.1+u*3.27,3.27]),hall:"SHEHU ABDULSALAM HALL"}),f=_u(m,it(618.4,814.3,7.4),it(646.4,885.3,7.4),6,{n:13,low:[[.1,1.75],...ie(6,u=>[1.85+u*3.42,3.42])],grille:!0,open:5,sign:Xe("SHEHU SHITTA CHAMBERS",'800 100px "Instrument Sans",sans-serif',"#a5835f",1400,120)});$r(d.g,w.blueRoof,d.L-.5,6.1,d.L/2,6.77,-3.4),$r(f.g,w.blueRoof,f.L-.5,5.3,f.L/2,6.77,-3);{let u=new Gt;u.position.set(f.L,0,0),u.rotation.y=Math.PI/2,f.g.add(u),Pn(u,6,7.2,-.2);let c=_=>{let g=new Ft;return g.moveTo(2.9-_,3.3-_),g.lineTo(5.3+_,3.3-_),g.lineTo(5.3+_,5),g.quadraticCurveTo(5.25+_,5.45+_*.6,4.1,5.85+_),g.quadraticCurveTo(2.95-_,5.45+_*.6,2.9-_,5),g.closePath(),g};K(u,ne(c(.1),.05),w.green,0,0,.01),K(u,new Ie(c(0)),w.blue,0,0,.07),R(u,w.slot,.8,.5,.03,4.2,4.85,.07),R(u,w.green,.16,2.4,.2,2.6,2.9,.05),R(u,w.green,2.9,.4,.1,4.1,2.9,.02)}{let u=Y("#ffffff",{map:Ne("#dcb75c","110,80,40",60,.12)}),c=6.9;for(let[_,g]of[[[666,887],[709,890]],[[660,862],[666,887]]]){let[p,x]=de(m,it(..._,c),it(...g,c));if(R(p,u,x,c,.35,x/2,0,-.18),Au(p,x,c,-.3,1.05,u,.3,.12),x>9)for(let v of[.2,x/2,x-.2])R(p,u,.4,c+.55,.5,v,0,-.1)}}return m3(m,r),_3(s),y3(m,r),s.userData.light={sun:l,soft:a,dome:o,scene:s},Zc(s.userData.light,0),$3(s)}function $3(i){i.updateMatrixWorld(!0);let t=new Map,e=[];i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.material.transparent||n.material.isMeshBasicMaterial||n.material.isShaderMaterial)return;e.push(n);let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrixWorld),r=s.attributes.position.count;s.attributes.uv||s.setAttribute("uv",new Kt(new Float32Array(r*2),2));for(let{start:o,count:a,materialIndex:l}of Array.isArray(n.material)?s.groups:[{start:0,count:r}]){let h=l===void 0?n.material:n.material[l],m=new be;for(let[f,u]of[["position",3],["normal",3],["uv",2]])m.setAttribute(f,new Kt(s.attributes[f].array.slice(o*u,(o+a)*u),u));let d=h.uuid+n.castShadow;t.has(d)||t.set(d,{m:h,cast:n.castShadow,parts:[]}),t.get(d).parts.push(m)}});for(let n of e)n.removeFromParent();for(let{m:n,cast:s,parts:r}of t.values())K(i,Uc(r),n).castShadow=s;return i}var j3=60,Tu=i=>[Math.atan2(i.x,i.z),Math.asin(dn.clamp(i.y/i.length(),-1,1))],Q3=([i,t])=>new H(Math.sin(i)*Math.cos(t),Math.sin(t),Math.cos(i)*Math.cos(t)),Hc=(i,t,e)=>dn.smoothstep(e,i,t);function tg(i,t,e,n,s){let r=Math.hypot(e.x-i.x,e.z-i.z),o=s??(r<7?[]:[[.12,.75],[.5,1],[.88,.75]].map(([g,p])=>[i.x+(e.x-i.x)*g,Math.max(i.y,e.y)+(14+Math.min(r*.2,26))*p,i.z+(e.z-i.z)*g])),a=new Dn([i,...o.map(g=>new H(...g)),e],!1,"centripetal");a.arcLengthDivisions=400;let l=a.getLength(),h=96,m=Tu(t.clone().sub(i)),d=Tu(n.clone().sub(e)),f=[],u=[],c=l>14?1:0,_=new H;for(let g=0;g<=h;g++){let p=g/h;a.getTangentAt(p,_);let x=Math.hypot(_.x,_.z),v=x<.25?d:[Math.atan2(_.x,_.z),dn.clamp(Math.asin(_.y/_.length())*.6-Hc(6,30,a.getPointAt(p).y)*.3,-.6,.2)],M=Hc(0,.3,p),b=Hc(c?.45:0,c?.92:1,p),S=(C,E,P)=>C+dn.euclideanModulo(E-C+Math.PI,Math.PI*2)*P-Math.PI*P,y=c?S(m[0],v[0],M):m[0];y=S(y,d[0],b);let T=c?m[1]+(v[1]-m[1])*M:m[1];T+=(d[1]-T)*b;let I=f.at(-1)??m[0];f.push(I+dn.euclideanModulo(y-I+Math.PI,Math.PI*2)-Math.PI),u.push(T)}for(let g=0;g<320;g++)for(let p of[f,u])for(let x=1;x<h;x++)p[x]=(p[x-1]+p[x]*2+p[x+1])/4;return{length:l,at(g){let p=Math.min(g,1)*h,x=Math.min(Math.floor(p),h-1),v=p-x;return{p:a.getPointAt(Math.min(g,1)),d:Q3([f[x]+(f[x+1]-f[x])*v,u[x]+(u[x+1]-u[x])*v])}}}}function h_(i,{calm:t=!1,onTouch:e=()=>{}}={}){let n=Math.min(screen.width,screen.height)<700,s=new Ka({antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.5:1.75)),s.shadowMap.enabled=!0,s.shadowMap.type=Zi,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0,s.toneMapping=Nr,s.toneMappingExposure=1.02;let r=()=>{},o=K3(()=>r(),n?2048:4096),a=o.userData.light,l=new _n(45,1,.3,1700),h=new Gs(s),m=new ws;m.add(new sn(a.dome.geometry,a.dome.material));let d=null,f=()=>{let k=h.fromScene(m,0,1,1700);o.environment=k.texture,o.environmentIntensity=.4,d?.dispose(),d=k},u=new el(l,s.domElement),c=new H(0,1,0);Object.assign(u,{enableDamping:!t,dampingFactor:.07,enablePan:!1,zoomSpeed:.7}),s.domElement.addEventListener("wheel",k=>{!k.ctrlKey&&!k.metaKey?k.stopImmediatePropagation():v||(k.preventDefault(),k.stopImmediatePropagation(),W(Math.exp(k.deltaY*.002)))},{capture:!0,passive:!1}),s.domElement.style.touchAction="pan-y",i.append(s.domElement);let _=null,g=!0,p=0,x=!1,v=!0,M=0,b=1,S=null,y=0,T=()=>l.aspect<1?62:45,I=()=>{l.fov=T()*b,l.updateProjectionMatrix()},C=()=>{let k=i.clientWidth,G=i.clientHeight;!k||!G||(s.setSize(k,G,!1),l.aspect=k/G,l.setViewOffset(k,G,0,G*(k<G?.13:.05),k,G),I(),r())};r=()=>{p||(p=requestAnimationFrame(N))};function E(k,G){v=G>j3,u.minDistance=v?12:.01,u.maxDistance=v?210:1,u.enableZoom=v,u.rotateSpeed=v?.55:-.32,u.minPolarAngle=v?.15:Math.PI*.32,u.maxPolarAngle=v?Math.PI*.49:Math.PI*.72,u.target.copy(l.position).addScaledVector(k,v?G:.1),u.update()}let P=k=>l.lookAt(l.position.clone().add(k));function F(k){M=k,Zc(a,k),s.shadowMap.needsUpdate=!0}let A=k=>{let G=k.x>130?195:20,ft=k.x>130?135:45;return a.sun.target.position.x===G?!1:(a.sun.target.position.set(G,0,ft),!0)};function N(k){if(p=0,!g)return;let G=dn.clamp(k-y,0,200);y=k;let ft=!1;if(_){let J=_;J.run=(J.run??0)+G;let ot=Math.min(J.run/J.ms,1),vt=ot*ot*ot*(ot*(ot*6-15)+10),{p:wt,d:xt}=J.path.at(vt);l.position.copy(wt),P(xt),b=dn.lerp(J.lens,1,vt),I();let Vt=J.path.length>90?ot>.5&&A(J.p1):ot>.2&&A(J.p1);if(J.mood!==J.from||Vt){let le=dn.lerp(J.from,J.mood,vt);!n||ot===1||Vt?F(le):(M=le,Zc(a,le))}ot===1&&(_=null,J.mood!==J.from&&f(),E(xt,J.far),x=J.drifting,J.done?.()),ft=!0}else if(S){S.run+=G;let J=Math.min(S.run/S.ms,1);b=1-.1*J*(2-J),I(),ft=J<1,ft||(S=null)}let yt=!1;_||(u.autoRotate=x&&v,u.autoRotateSpeed=.22,yt=u.update()),a.dome.material.uniforms.time.value+=G/1e3,a.dome.position.copy(l.position),s.render(o,l),(ft||yt||x||_)&&r()}u.addEventListener("start",()=>{if(_){let k=l.getWorldDirection(new H),G=_.mood;_=null,G!==M&&(F(M),f()),E(k,10)}x=!1,S=null,e(),r()}),u.addEventListener("change",r);let B=new ResizeObserver(C);B.observe(i);let U=new IntersectionObserver(([k])=>{g=k.isIntersecting,g&&r()});U.observe(i);let O=()=>{document.hidden||r()};document.addEventListener("visibilitychange",O),f();function W(k){if(x=!1,S=null,!_){if(v){let G=l.position.clone().sub(u.target);G.setLength(Math.min(210,Math.max(12,G.length()*k))),l.position.copy(u.target).add(G)}else b=Math.min(1.3,Math.max(.35,b*k)),I();r()}}return{go([k,G,ft,yt,J,ot],{via:vt,from:wt,light:xt=0,still:Vt=!1,drifting:le=!1,slow:tt=1,done:ct}={}){let gt=new H(k,G,ft),Z=new H(yt,J,ot),nt=gt.distanceTo(Z);if(x=!1,S=null,_=null,y=performance.now(),wt&&(l.position.set(...wt.slice(0,3)),P(new H(...wt.slice(3)).sub(l.position))),t||Vt){b=1,I(),l.position.copy(gt);let _t=Z.clone().sub(gt).normalize();P(_t),E(_t,nt);let pt=A(gt);(xt!==M||pt)&&(F(xt),f()),x=le&&!t,r(),ct?.();return}let st=tg(l.position.clone(),l.position.clone().add(l.getWorldDirection(new H)),gt,Z,vt);_={path:st,p1:gt,far:nt,from:M,mood:xt,lens:b,drifting:le,done:ct,ms:Math.min(1700+st.length*42,7600)*tt},r()},hold(k){!t&&!_&&!v&&(S={run:0,ms:k},y=performance.now(),r())},turn(k){if(x=!1,S=null,_)return;let G=l.position.clone().sub(u.target).applyAxisAngle(c,k);v?l.position.copy(u.target).add(G):u.target.copy(l.position).sub(G),r()},zoom:W,stop(){cancelAnimationFrame(p),B.disconnect(),U.disconnect(),document.removeEventListener("visibilitychange",O),u.dispose(),d?.dispose(),h.dispose(),s.dispose(),s.domElement.remove()}}}export{Kc as RISE,K3 as build,tg as leg,h_ as start};
