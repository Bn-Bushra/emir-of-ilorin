/* Includes three.js 0.187.0, MIT licence, (c) three.js authors, https://threejs.org/license */
var Ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Dh=0,Ul=1,Nh=2;var Vi=1,Uh=2,Ps=3,Pi=0,nn=1,Ce=2,Hi=0,Is=1,Fl=2,Ol=3,Bl=4,Fh=5;var Wi=100,Oh=101,Bh=102,zh=103,kh=104,Gh=200,Vh=201,Hh=202,Wh=203,zl=204,kl=205,Xh=206,qh=207,Yh=208,Zh=209,Jh=210,Kh=211,$h=212,jh=213,Qh=214,So=0,bo=1,To=2,fs=3,wo=4,Eo=5,Ao=6,Ro=7,Gl=0,tu=1,eu=2,Yn=0,Vl=1,Hl=2,Wl=3,Cr=4,Xl=5,ql=6,Yl=7;var Zl=300,Xi=301,Ls=302,ea=303,na=304,ki=1e3,Hn=1001,Co=1002,$e=1003,nu=1004;var Pr=1005;var dn=1006,ia=1007;var li=1008;var gn=1009,Jl=1010,Kl=1011,Ds=1012,sa=1013,zn=1014,Dn=1015,kn=1016,ra=1017,oa=1018,qi=1020,$l=35902,jl=35899,Ql=1021,tc=1022,Gn=1023,si=1026,ci=1027,aa=1028,la=1029,Ii=1030,ca=1031;var ha=1033,Ir=33776,Lr=33777,Dr=33778,Nr=33779,ua=35840,fa=35841,da=35842,pa=35843,ma=36196,ga=37492,_a=37496,xa=37488,ya=37489,Ur=37490,va=37491,Ma=37808,Sa=37809,ba=37810,Ta=37811,wa=37812,Ea=37813,Aa=37814,Ra=37815,Ca=37816,Pa=37817,Ia=37818,La=37819,Da=37820,Na=37821,Ua=36492,Fa=36494,Oa=36495,Ba=36283,za=36284,Fr=36285,ka=36286;var Qs=2300,Po=2301,yo=2302,wl=2303,El=2400,Al=2401,Rl=2402;var iu=3200;var Ga=0,su=1,hi="",ln="srgb",tr="srgb-linear",er="linear",Se="srgb";var vo=7680;var ru=519,ou=512,au=513,lu=514,ec=515,cu=516,hu=517,nc=518,ic=519,uu=35044;var sc="300 es",Pn=2e3,ds=2001;function bf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fu(){let i=ps("canvas");return i.style.display="block",i}var th={},ms=null;function rc(...i){let t="THREE."+i.shift();ms?ms("log",t,...i):console.log(t,...i)}function du(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=du(i);let t="THREE."+i.shift();if(ms)ms("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=du(i);let t="THREE."+i.shift();if(ms)ms("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zs(...i){let t=i.join(" ");t in th||(th[t]=!0,Yt(...i))}function pu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mu={[So]:So,[To]:Ao,[wo]:wo,[fs]:Eo,[bo]:bo,[Ao]:To,[Ro]:Ro,[Eo]:fs},Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=1234567,Js=Math.PI/180,gs=180/Math.PI;function Yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function oc(i,t){return(i%t+t)%t}function wf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ef(i,t,e){return i!==t?(e-i)/(t-i):0}function Ks(i,t,e){return(1-e)*i+e*t}function Af(i,t,e,n){return Ks(i,t,1-Math.exp(-e*n))}function Rf(i,t=1){return t-Math.abs(oc(i,t*2)-t)}function Cf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function If(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Lf(i,t){return i+Math.random()*(t-i)}function Df(i){return i*(.5-Math.random())}function Nf(i){i!==void 0&&(eh=i);let t=eh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Uf(i){return i*Js}function Ff(i){return i*gs}function Of(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Bf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ac(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),f=o((t+n)/2),m=r((t-n)/2),d=o((t-n)/2),h=r((n-t)/2),u=o((n-t)/2);switch(s){case"XYX":i.set(a*f,c*m,c*d,a*l);break;case"YZY":i.set(c*d,a*f,c*m,a*l);break;case"ZXZ":i.set(c*m,c*d,a*f,a*l);break;case"XZX":i.set(a*f,c*u,c*h,a*l);break;case"YXY":i.set(c*h,a*f,c*u,a*l);break;case"ZYZ":i.set(c*u,c*h,a*f,a*l);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(i,t){if(t.constructor===Float32Array)return i;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _u(i,t){if(t.constructor===Float32Array)return i;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pn={DEG2RAD:Js,RAD2DEG:gs,generateUUID:Yi,clamp:re,euclideanModulo:oc,mapLinear:wf,inverseLerp:Ef,lerp:Ks,damp:Af,pingpong:Rf,smoothstep:Cf,smootherstep:Pf,randInt:If,randFloat:Lf,randFloatSpread:Df,seededRandom:Nf,degToRad:Uf,radToDeg:Ff,isPowerOfTwo:Of,ceilPowerOfTwo:Bf,floorPowerOfTwo:ac,setQuaternionFromProperEuler:zf,normalize:_u,denormalize:gu},at=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],m=n[s+3],d=r[o+0],h=r[o+1],u=r[o+2],_=r[o+3];if(m!==_||c!==d||l!==h||f!==u){let g=c*d+l*h+f*u+m*_;g<0&&(d=-d,h=-h,u=-u,_=-_,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),v=Math.sin(x);p=Math.sin(p*x)/v,a=Math.sin(a*x)/v,c=c*p+d*a,l=l*p+h*a,f=f*p+u*a,m=m*p+_*a}else{c=c*p+d*a,l=l*p+h*a,f=f*p+u*a,m=m*p+_*a;let x=1/Math.sqrt(c*c+l*l+f*f+m*m);c*=x,l*=x,f*=x,m*=x}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],m=r[o],d=r[o+1],h=r[o+2],u=r[o+3];return t[e]=a*u+f*m+c*h-l*d,t[e+1]=c*u+f*d+l*m-a*h,t[e+2]=l*u+f*h+a*d-c*m,t[e+3]=f*u-a*m-c*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),m=a(r/2),d=c(n/2),h=c(s/2),u=c(r/2);switch(o){case"XYZ":this._x=d*f*m+l*h*u,this._y=l*h*m-d*f*u,this._z=l*f*u+d*h*m,this._w=l*f*m-d*h*u;break;case"YXZ":this._x=d*f*m+l*h*u,this._y=l*h*m-d*f*u,this._z=l*f*u-d*h*m,this._w=l*f*m+d*h*u;break;case"ZXY":this._x=d*f*m-l*h*u,this._y=l*h*m+d*f*u,this._z=l*f*u+d*h*m,this._w=l*f*m-d*h*u;break;case"ZYX":this._x=d*f*m-l*h*u,this._y=l*h*m+d*f*u,this._z=l*f*u-d*h*m,this._w=l*f*m+d*h*u;break;case"YZX":this._x=d*f*m+l*h*u,this._y=l*h*m+d*f*u,this._z=l*f*u-d*h*m,this._w=l*f*m-d*h*u;break;case"XZY":this._x=d*f*m-l*h*u,this._y=l*h*m-d*f*u,this._z=l*f*u+d*h*m,this._w=l*f*m+d*h*u;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],m=e[10],d=n+a+m;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>m){let h=2*Math.sqrt(1+n-a-m);this._w=(f-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>m){let h=2*Math.sqrt(1+a-n-m);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+f)/h}else{let h=2*Math.sqrt(1+m-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+c*l+o*m-a*f,this.y=n+c*f+a*l-r*m,this.z=s+c*m+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new k,nh=new bn,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],m=n[7],d=n[2],h=n[5],u=n[8],_=s[0],g=s[3],p=s[6],x=s[1],v=s[4],M=s[7],b=s[2],S=s[5],y=s[8];return r[0]=o*_+a*x+c*b,r[3]=o*g+a*v+c*S,r[6]=o*p+a*M+c*y,r[1]=l*_+f*x+m*b,r[4]=l*g+f*v+m*S,r[7]=l*p+f*M+m*y,r[2]=d*_+h*x+u*b,r[5]=d*g+h*v+u*S,r[8]=d*p+h*M+u*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],m=f*o-a*l,d=a*c-f*r,h=l*r-o*c,u=e*m+n*d+s*h;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/u;return t[0]=m*_,t[1]=(s*l-f*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(f*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=h*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(il.makeScale(t,e)),this}rotate(t){return Zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(il.makeRotation(-t)),this}translate(t,e){return Zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},il=new Qt,ih=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kf(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:t,whitePoint:n,transfer:er,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var de=kf();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,Io=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=ps("canvas")),Ki.width=t.width,Ki.height=t.height;let s=Ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ps("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gf=0,_s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sl(s[o].image)):r.push(sl(s[o]))}else r=sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Vf=0,rl=new k,cn=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=dn,o=li,a=Gn,c=gn,l=i.DEFAULT_ANISOTROPY,f=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Yi(),this.name="",this.source=new _s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Zl;cn.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],m=c[8],d=c[1],h=c[5],u=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(f-d)<.01&&Math.abs(m-_)<.01&&Math.abs(u-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(m+_)<.1&&Math.abs(u+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(h+1)/2,b=(p+1)/2,S=(f+d)/4,y=(m+_)/4,T=(u+g)/4;return v>M&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=y/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=y/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-u)*(g-u)+(m-_)*(m-_)+(d-f)*(d-f));return Math.abs(x)<.001&&(x=1),this.x=(g-u)/x,this.y=(m-_)/x,this.z=(d-f)/x,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lo=class extends Bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Lo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nr=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var we=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,f,m,d,h,u,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,m,d,h,u,_,g)}set(t,e,n,s,r,o,a,c,l,f,m,d,h,u,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=m,p[14]=d,p[3]=h,p[7]=u,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),o=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let d=o*f,h=o*m,u=a*f,_=a*m;e[0]=c*f,e[4]=-c*m,e[8]=l,e[1]=h+u*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=u+h*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*f,h=c*m,u=l*f,_=l*m;e[0]=d+_*a,e[4]=u*a-h,e[8]=o*l,e[1]=o*m,e[5]=o*f,e[9]=-a,e[2]=h*a-u,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*f,h=c*m,u=l*f,_=l*m;e[0]=d-_*a,e[4]=-o*m,e[8]=u+h*a,e[1]=h+u*a,e[5]=o*f,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*f,h=o*m,u=a*f,_=a*m;e[0]=c*f,e[4]=u*l-h,e[8]=d*l+_,e[1]=c*m,e[5]=_*l+d,e[9]=h*l-u,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,h=o*l,u=a*c,_=a*l;e[0]=c*f,e[4]=_-d*m,e[8]=u*m+h,e[1]=m,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=h*m+u,e[10]=d-_*m}else if(t.order==="XZY"){let d=o*c,h=o*l,u=a*c,_=a*l;e[0]=c*f,e[4]=-m,e[8]=l*f,e[1]=d*m+_,e[5]=o*f,e[9]=h*m-u,e[2]=u*m-h,e[6]=a*f,e[10]=_*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hf,t,Wf)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),mi.crossVectors(n,yn),mi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),mi.crossVectors(n,yn)),mi.normalize(),Jr.crossVectors(yn,mi),s[0]=mi.x,s[4]=Jr.x,s[8]=yn.x,s[1]=mi.y,s[5]=Jr.y,s[9]=yn.y,s[2]=mi.z,s[6]=Jr.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],m=n[5],d=n[9],h=n[13],u=n[2],_=n[6],g=n[10],p=n[14],x=n[3],v=n[7],M=n[11],b=n[15],S=s[0],y=s[4],T=s[8],P=s[12],R=s[1],I=s[5],U=s[9],O=s[13],w=s[2],D=s[6],F=s[10],B=s[14],K=s[3],X=s[7],H=s[11],W=s[15];return r[0]=o*S+a*R+c*w+l*K,r[4]=o*y+a*I+c*D+l*X,r[8]=o*T+a*U+c*F+l*H,r[12]=o*P+a*O+c*B+l*W,r[1]=f*S+m*R+d*w+h*K,r[5]=f*y+m*I+d*D+h*X,r[9]=f*T+m*U+d*F+h*H,r[13]=f*P+m*O+d*B+h*W,r[2]=u*S+_*R+g*w+p*K,r[6]=u*y+_*I+g*D+p*X,r[10]=u*T+_*U+g*F+p*H,r[14]=u*P+_*O+g*B+p*W,r[3]=x*S+v*R+M*w+b*K,r[7]=x*y+v*I+M*D+b*X,r[11]=x*T+v*U+M*F+b*H,r[15]=x*P+v*O+M*B+b*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],m=t[6],d=t[10],h=t[14],u=t[3],_=t[7],g=t[11],p=t[15],x=c*h-l*d,v=a*h-l*m,M=a*d-c*m,b=o*h-l*f,S=o*d-c*f,y=o*m-a*f;return e*(_*x-g*v+p*M)-n*(u*x-g*b+p*S)+s*(u*v-_*b+p*y)-r*(u*M-_*S+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],f=t[10];return e*(o*f-a*l)-n*(r*f-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],m=t[9],d=t[10],h=t[11],u=t[12],_=t[13],g=t[14],p=t[15],x=e*a-n*o,v=e*c-s*o,M=e*l-r*o,b=n*c-s*a,S=n*l-r*a,y=s*l-r*c,T=f*_-m*u,P=f*g-d*u,R=f*p-h*u,I=m*g-d*_,U=m*p-h*_,O=d*p-h*g,w=x*O-v*U+M*I+b*R-S*P+y*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/w;return t[0]=(a*O-c*U+l*I)*D,t[1]=(s*U-n*O-r*I)*D,t[2]=(_*y-g*S+p*b)*D,t[3]=(d*S-m*y-h*b)*D,t[4]=(c*R-o*O-l*P)*D,t[5]=(e*O-s*R+r*P)*D,t[6]=(g*M-u*y-p*v)*D,t[7]=(f*y-d*M+h*v)*D,t[8]=(o*U-a*R+l*T)*D,t[9]=(n*R-e*U-r*T)*D,t[10]=(u*S-_*M+p*x)*D,t[11]=(m*M-f*S-h*x)*D,t[12]=(a*P-o*I-c*T)*D,t[13]=(e*I-n*P+s*T)*D,t[14]=(_*v-u*b-g*x)*D,t[15]=(f*b-m*v+d*x)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,m=a+a,d=r*l,h=r*f,u=r*m,_=o*f,g=o*m,p=a*m,x=c*l,v=c*f,M=c*m,b=n.x,S=n.y,y=n.z;return s[0]=(1-(_+p))*b,s[1]=(h+M)*b,s[2]=(u-v)*b,s[3]=0,s[4]=(h-M)*S,s[5]=(1-(d+p))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(u+v)*y,s[9]=(g-x)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=$i.set(s[0],s[1],s[2]).length(),a=$i.set(s[4],s[5],s[6]).length(),c=$i.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Un.copy(this);let l=1/o,f=1/a,m=1/c;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=f,Un.elements[5]*=f,Un.elements[6]*=f,Un.elements[8]*=m,Un.elements[9]*=m,Un.elements[10]*=m,e.setFromRotationMatrix(Un),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Pn,c=!1){let l=this.elements,f=2*r/(e-t),m=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),u,_;if(c)u=r/(o-r),_=o*r/(o-r);else if(a===Pn)u=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ds)u=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=m,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn,c=!1){let l=this.elements,f=2/(e-t),m=2/(n-s),d=-(e+t)/(e-t),h=-(n+s)/(n-s),u,_;if(c)u=1/(o-r),_=o/(o-r);else if(a===Pn)u=-2/(o-r),_=-(o+r)/(o-r);else if(a===ds)u=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=m,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=u,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$i=new k,Un=new we,Hf=new k(0,0,0),Wf=new k(1,1,1),mi=new k,Jr=new k,yn=new k,rh=new we,oh=new bn,ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],m=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oh.setFromEuler(this),this.setFromQuaternion(oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xf=0,ah=new k,ji=new bn,jn=new we,Kr=new k,Gs=new k,qf=new k,Yf=new bn,lh=new k(1,0,0),ch=new k(0,1,0),hh=new k(0,0,1),uh={type:"added"},Zf={type:"removed"},Qi={type:"childadded",child:null},ol={type:"childremoved",child:null},je=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new ri,n=new bn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Qt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(ch,t)}rotateZ(t){return this.rotateOnAxis(hh,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(ch,t)}translateZ(t){return this.translateOnAxis(hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Gs,Kr,this.up):jn.lookAt(Kr,Gs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(jn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uh),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf),ol.child=t,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uh),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let m=c[l];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),m=o(t.shapes),d=o(t.skeletons),h=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new k(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ut=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jf={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],d=f.position.distanceTo(m.position),h=.02,u=.005;l.inputState.pinching&&d>h+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=h-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},$r={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=oc(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=al(o,r,t+1/3),this.g=al(o,r,t),this.b=al(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return de.workingToColorSpace(an.copy(this),t),Math.round(re(an.r*255,0,255))*65536+Math.round(re(an.g*255,0,255))*256+Math.round(re(an.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let m=o-a;switch(l=f<=.5?m/(o+a):m/(2-o-a),o){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=ln){de.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL($r);let n=Ks(gi.h,$r.h,e),s=Ks(gi.s,$r.s,e),r=Ks(gi.l,$r.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Jt;Jt.NAMES=xu;var sr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new k,Qn=new k,ll=new k,ti=new k,ts=new k,es=new k,fh=new k,cl=new k,hl=new k,ul=new k,fl=new De,dl=new De,pl=new De,vi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),Qn.subVectors(n,e),ll.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(Qn),c=Fn.dot(ll),l=Qn.dot(Qn),f=Qn.dot(ll),m=o*l-a*a;if(m===0)return r.set(0,0,0),null;let d=1/m,h=(l*c-a*f)*d,u=(o*f-a*c)*d;return r.set(1-h-u,u,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return fl.setScalar(0),dl.setScalar(0),pl.setScalar(0),fl.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,n),pl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fl,r.x),o.addScaledVector(dl,r.y),o.addScaledVector(pl,r.z),o}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),Qn.subVectors(t,e),Fn.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Fn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ts.subVectors(s,n),es.subVectors(r,n),cl.subVectors(t,n);let c=ts.dot(cl),l=es.dot(cl);if(c<=0&&l<=0)return e.copy(n);hl.subVectors(t,s);let f=ts.dot(hl),m=es.dot(hl);if(f>=0&&m<=f)return e.copy(s);let d=c*m-f*l;if(d<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(n).addScaledVector(ts,o);ul.subVectors(t,r);let h=ts.dot(ul),u=es.dot(ul);if(u>=0&&h<=u)return e.copy(r);let _=h*l-c*u;if(_<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(es,a);let g=f*u-h*m;if(g<=0&&m-f>=0&&h-u>=0)return fh.subVectors(r,s),a=(m-f)/(m-f+(h-u)),e.copy(s).addScaledVector(fh,a);let p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(ts,o).addScaledVector(es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),Qr.subVectors(this.max,Vs),ns.subVectors(t.a,Vs),is.subVectors(t.b,Vs),ss.subVectors(t.c,Vs),_i.subVectors(is,ns),xi.subVectors(ss,is),Fi.subVectors(ns,ss);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Fi.z,Fi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Fi.z,0,-Fi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Fi.y,Fi.x,0];return!ml(e,ns,is,ss,Qr)||(e=[1,0,0,0,1,0,0,0,1],!ml(e,ns,is,ss,Qr))?!1:(to.crossVectors(_i,xi),e=[to.x,to.y,to.z],ml(e,ns,is,ss,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new k,new k,new k,new k,new k,new k,new k,new k],On=new k,jr=new Xn,ns=new k,is=new k,ss=new k,_i=new k,xi=new k,Fi=new k,Vs=new k,Qr=new k,to=new k,Oi=new k;function ml(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=t.dot(Oi),l=e.dot(Oi),f=n.dot(Oi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Ve=new k,eo=new at,Kf=0,Sn=class extends Bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uu,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_u(t,this.array)}};var rr=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var or=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},$f=new Xn,Hs=new k,gl=new k,Mi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$f.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(gl)),this.expandByPoint(Hs.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jf=0,Cn=new we,_l=new je,rs=new k,vn=new Xn,Ws=new Xn,Ke=new k,be=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?or:rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(vn.min,Ws.min),vn.expandByPoint(Ke),Ke.addVectors(vn.max,Ws.max),vn.expandByPoint(Ke)):(vn.expandByPoint(Ws.min),vn.expandByPoint(Ws.max))}vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Ke.fromBufferAttribute(a,l),c&&(rs.fromBufferAttribute(t,l),Ke.add(rs)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new k,c[P]=new k;let f=new k,m=new k,d=new k,h=new at,u=new at,_=new at,g=new k,p=new k;function x(P,R,I){l[P]=l[R]=l[I]=1,f.fromBufferAttribute(n,P),m.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),h.fromBufferAttribute(r,P),u.fromBufferAttribute(r,R),_.fromBufferAttribute(r,I),m.sub(f),d.sub(f),u.sub(h),_.sub(h);let U=1/(u.x*_.y-_.x*u.y);isFinite(U)&&(g.copy(m).multiplyScalar(_.y).addScaledVector(d,-u.y).multiplyScalar(U),p.copy(d).multiplyScalar(u.x).addScaledVector(m,-_.x).multiplyScalar(U),a[P].add(g),a[R].add(g),a[I].add(g),c[P].add(p),c[R].add(p),c[I].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,R=v.length;P<R;++P){let I=v[P],U=I.start,O=I.count;for(let w=U,D=U+O;w<D;w+=3)x(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let M=new k,b=new k,S=new k,y=new k;function T(P){S.fromBufferAttribute(s,P),y.copy(S);let R=a[P];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),b.crossVectors(y,R);let U=b.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,U)}for(let P=0,R=n.count;P<R;++P)l[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,f=new k,m=new k;if(t)for(let d=0,h=t.count;d<h;d+=3){let u=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(n,u),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,m=a.normalized,d=new l.constructor(c.length*f),h=0,u=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?h=c[_]*a.data.stride+a.offset:h=c[_]*f;for(let p=0;p<f;p++)d[u++]=l[h++]}return new Sn(d,f,m)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,m=l.length;f<m;f++){let d=l[f],h=t(d,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let m=0,d=l.length;m<d;m++){let h=l[m];f.push(h.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],m=r[l];for(let d=0,h=m.length;d<h;d++)f.push(m[d].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xl=new k,Qf=new k,td=new Qt,Mn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xl.subVectors(n,e).cross(Qf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||td.getNormalMatrix(t),s=this.coplanarPoint(xl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ed=0,Si=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Is,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=kl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ni=new k,yl=new k,no=new k,io=new k,vs=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yl.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),io.copy(this.origin).sub(yl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=io.dot(this.direction),c=-io.dot(no),l=io.lengthSq(),f=Math.abs(1-o*o),m,d,h,u;if(f>0)if(m=o*c-a,d=o*a-c,u=r*f,m>=0)if(d>=-u)if(d<=u){let _=1/f;m*=_,d*=_,h=m*(m+o*d+2*a)+d*(o*m+d+2*c)+l}else d=r,m=Math.max(0,-(o*d+a)),h=-m*m+d*(d+2*c)+l;else d=-r,m=Math.max(0,-(o*d+a)),h=-m*m+d*(d+2*c)+l;else d<=-u?(m=Math.max(0,-(-o*r+a)),d=m>0?-r:Math.min(Math.max(-r,-c),r),h=-m*m+d*(d+2*c)+l):d<=u?(m=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(m=Math.max(0,-(o*r+a)),d=m>0?r:Math.min(Math.max(-r,-c),r),h=-m*m+d*(d+2*c)+l);else d=o>0?-r:r,m=Math.max(0,-(o*d+a)),h=-m*m+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(yl).addScaledVector(no,d),h}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-d.z)*m,c=(t.max.z-d.z)*m):(a=(t.max.z-d.z)*m,c=(t.min.z-d.z)*m),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,m=t.x-o.x,d=t.y-o.y,h=t.z-o.z,u=e.x-o.x,_=e.y-o.y,g=e.z-o.z,p=n.x-o.x,x=n.y-o.y,v=n.z-o.z,M=Math.abs(c),b=Math.abs(l),S=Math.abs(f),y,T,P,R,I,U,O,w,D,F,B,K;if(M>=b&&M>=S?(P=c,U=m,D=u,K=p,c>=0?(y=l,T=f,R=d,I=h,O=_,w=g,F=x,B=v):(y=f,T=l,R=h,I=d,O=g,w=_,F=v,B=x)):b>=S?(P=l,U=d,D=_,K=x,l>=0?(y=f,T=c,R=h,I=m,O=g,w=u,F=v,B=p):(y=c,T=f,R=m,I=h,O=u,w=g,F=p,B=v)):(P=f,U=h,D=g,K=v,f>=0?(y=c,T=l,R=m,I=d,O=u,w=_,F=p,B=x):(y=l,T=c,R=d,I=m,O=_,w=u,F=x,B=p)),P===0)return null;let X=y/P,H=T/P,W=1/P,ft=R-X*U,It=I-H*U,Z=O-X*D,ct=w-H*D,Ct=F-X*K,Bt=B-H*K,xt=Ct*ct-Bt*Z,zt=ft*Bt-It*Ct,xe=Z*It-ct*ft;if(s){if(xt<0||zt<0||xe<0)return null}else if((xt<0||zt<0||xe<0)&&(xt>0||zt>0||xe>0))return null;let Xt=xt+zt+xe;if(Xt===0)return null;let ie=W*(xt*U+zt*D+xe*K);return(Xt>0?ie<0:ie>0)?null:this.at(ie/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ms=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dh=new we,Bi=new vs,so=new Mi,ph=new k,ro=new k,oo=new k,ao=new k,vl=new k,lo=new k,mh=new k,co=new k,en=class extends je{constructor(t=new be,e=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],m=r[c];f!==0&&(vl.fromBufferAttribute(m,t),o?lo.addScaledVector(vl,f):lo.addScaledVector(vl.sub(e),f))}e.add(lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(so.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(so,ph)===null||Bi.origin.distanceToSquared(ph)>(t.far-t.near)**2))&&(dh.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,_=d.length;u<_;u++){let g=d[u],p=o[g.materialIndex],x=Math.max(g.start,h.start),v=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let M=x,b=v;M<b;M+=3){let S=a.getX(M),y=a.getX(M+1),T=a.getX(M+2);s=ho(this,p,t,n,l,f,m,S,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let g=u,p=_;g<p;g+=3){let x=a.getX(g),v=a.getX(g+1),M=a.getX(g+2);s=ho(this,o,t,n,l,f,m,x,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let u=0,_=d.length;u<_;u++){let g=d[u],p=o[g.materialIndex],x=Math.max(g.start,h.start),v=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let M=x,b=v;M<b;M+=3){let S=M,y=M+1,T=M+2;s=ho(this,p,t,n,l,f,m,S,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let g=u,p=_;g<p;g+=3){let x=g,v=g+1,M=g+2;s=ho(this,o,t,n,l,f,m,x,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function nd(i,t,e,n,s,r,o,a){let c;if(t.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Pi,a),c===null)return null;co.copy(a),co.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(co);return l<e.near||l>e.far?null:{distance:l,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ro),i.getVertexPosition(c,oo),i.getVertexPosition(l,ao);let f=nd(i,t,e,n,ro,oo,ao,mh);if(f){let m=new k;vi.getBarycoord(mh,ro,oo,ao,m),s&&(f.uv=vi.getInterpolatedAttribute(s,a,c,l,m,new at)),r&&(f.uv1=vi.getInterpolatedAttribute(r,a,c,l,m,new at)),o&&(f.normal=vi.getInterpolatedAttribute(o,a,c,l,m,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new k,materialIndex:0};vi.getNormal(ro,oo,ao,d.normal),f.face=d,f.barycoord=m}return f}var ar=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=$e,f=$e,m,d){super(null,o,a,c,l,f,s,r,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends Sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},os=new we,gh=new we,uo=[],_h=new Xn,id=new we,Xs=new en,qs=new Mi,lr=class extends en{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,id)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),_h.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(_h)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),qs.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),gh.multiplyMatrices(n,os),Xs.matrixWorld=gh,Xs.raycast(t,uo);for(let o=0,a=uo.length;o<a;o++){let c=uo[o];c.instanceId=r,c.object=this,e.push(c)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(s*this.count),s,this.count,aa,Dn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zi=new Mi,sd=new at(.5,.5),fo=new k,bi=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],m=r[5],d=r[6],h=r[7],u=r[8],_=r[9],g=r[10],p=r[11],x=r[12],v=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,h-f,p-u,b-x).normalize(),s[1].setComponents(l+o,h+f,p+u,b+x).normalize(),s[2].setComponents(l+a,h+m,p+_,b+v).normalize(),s[3].setComponents(l-a,h-m,p-_,b-v).normalize(),n)s[4].setComponents(c,d,g,M).normalize(),s[5].setComponents(l-c,h-d,p-g,b-M).normalize();else if(s[4].setComponents(l-c,h-d,p-g,b-M).normalize(),e===Pn)s[5].setComponents(l+c,h+d,p+g,b+M).normalize();else if(e===ds)s[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=sd.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xh=new we,No=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var cr=class extends cn{constructor(t=[],e=Xi,n,s,r,o,a,c,l,f){super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hr=class extends cn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends cn{constructor(t,e,n=zn,s,r,o,a=$e,c=$e,l,f=si,m=1){if(f!==si&&f!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ur=class extends oi{constructor(t,e=zn,n=Xi,s,r,o=$e,a=$e,c,l=si){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kt=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],m=[],d=0,h=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,s,o,2),u("x","z","y",1,-1,t,n,-e,s,o,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(m,2));function u(_,g,p,x,v,M,b,S,y,T,P){let R=M/y,I=b/T,U=M/2,O=b/2,w=S/2,D=y+1,F=T+1,B=0,K=0,X=new k;for(let H=0;H<F;H++){let W=H*I-O;for(let ft=0;ft<D;ft++){let It=ft*R-U;X[_]=It*x,X[g]=W*v,X[p]=w,l.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[p]=S>0?1:-1,f.push(X.x,X.y,X.z),m.push(ft/y),m.push(1-H/T),B+=1}}for(let H=0;H<T;H++)for(let W=0;W<y;W++){let ft=d+W+D*H,It=d+W+D*(H+1),Z=d+(W+1)+D*(H+1),ct=d+(W+1)+D*H;c.push(ft,It,ct),c.push(It,Z,ct),K+=6}a.addGroup(h,K,P),h+=K,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ht=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],d=[],h=[],u=0,_=[],g=n/2,p=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2));function x(){let M=new k,b=new k,S=0,y=(e-t)/n;for(let T=0;T<=r;T++){let P=[],R=T/r,I=R*(e-t)+t;for(let U=0;U<=s;U++){let O=U/s,w=O*c+a,D=Math.sin(w),F=Math.cos(w);b.x=I*D,b.y=-R*n+g,b.z=I*F,m.push(b.x,b.y,b.z),M.set(D,y,F).normalize(),d.push(M.x,M.y,M.z),h.push(O,1-R),P.push(u++)}_.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let R=_[P][T],I=_[P+1][T],U=_[P+1][T+1],O=_[P][T+1];(t>0||P!==0)&&(f.push(R,I,O),S+=3),(e>0||P!==r-1)&&(f.push(I,U,O),S+=3)}l.addGroup(p,S,0),p+=S}function v(M){let b=u,S=new at,y=new k,T=0,P=M===!0?t:e,R=M===!0?1:-1;for(let U=1;U<=s;U++)m.push(0,g*R,0),d.push(0,R,0),h.push(.5,.5),u++;let I=u;for(let U=0;U<=s;U++){let w=U/s*c+a,D=Math.cos(w),F=Math.sin(w);y.x=P*F,y.y=g*R,y.z=P*D,m.push(y.x,y.y,y.z),d.push(0,R,0),S.x=D*.5+.5,S.y=F*.5*R+.5,h.push(S.x,S.y),u++}for(let U=0;U<s;U++){let O=b+U,w=I+U;M===!0?f.push(w,w+1,O):f.push(w+1,w,O),T+=3}l.addGroup(p,T,M===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qn=class i extends Ht{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,h=(o-f)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new we;for(let h=0;h<=t;h++){let u=h/t;s[h]=this.getTangentAt(u,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(re(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,u))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(re(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let u=1;u<=t;u++)r[u].applyMatrix4(c.makeRotationAxis(s[u],h*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},bs=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*f-h*m+this.aX,l=d*m+h*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uo=class extends bs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,m){let d=(o-r)/l-(a-r)/(l+f)+(a-o)/f,h=(a-o)/f-(c-o)/(f+m)+(c-a)/m;d*=f,h*=f,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var yh=new k,vh=new k,Ml=new cc,Sl=new cc,bl=new cc,In=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(vh.subVectors(s[0],s[1]).add(s[0]),l=vh);let m=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(yh.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=yh),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,u=Math.pow(l.distanceToSquared(m),h),_=Math.pow(m.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(f),h);_<1e-4&&(_=1),u<1e-4&&(u=_),g<1e-4&&(g=_),Ml.initNonuniformCatmullRom(l.x,m.x,d.x,f.x,u,_,g),Sl.initNonuniformCatmullRom(l.y,m.y,d.y,f.y,u,_,g),bl.initNonuniformCatmullRom(l.z,m.z,d.z,f.z,u,_,g)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(l.x,m.x,d.x,f.x,this.tension),Sl.initCatmullRom(l.y,m.y,d.y,f.y,this.tension),bl.initCatmullRom(l.z,m.z,d.z,f.z,this.tension));return n.set(Ml.calc(c),Sl.calc(c),bl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function rd(i,t){let e=1-i;return e*e*t}function od(i,t){return 2*(1-i)*i*t}function ad(i,t){return i*i*t}function $s(i,t,e,n){return rd(i,t)+od(i,e)+ad(i,n)}function ld(i,t){let e=1-i;return e*e*e*t}function cd(i,t){let e=1-i;return 3*e*e*i*t}function hd(i,t){return 3*(1-i)*i*i*t}function ud(i,t){return i*i*i*t}function js(i,t,e,n,s){return ld(i,t)+cd(i,e)+hd(i,n)+ud(i,s)}var dr=class extends wn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends wn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y),js(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pr=class extends wn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends wn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mr=class extends wn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gr=class extends wn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y),$s(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(Mh(a,c.x,l.x,f.x,m.x),Mh(a,c.y,l.y,f.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Bo=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:In,CubicBezierCurve:dr,CubicBezierCurve3:Fo,EllipseCurve:bs,LineCurve:pr,LineCurve3:Oo,QuadraticBezierCurve:mr,QuadraticBezierCurve3:gr,SplineCurve:_r}),zo=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Le=class extends zo{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pr(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new mr(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new dr(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new bs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let m=l.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vt=class extends Le{constructor(t){super(t),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Le().fromJSON(s))}return this}};function fd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=yu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=_d(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let f=a,m=c;for(let d=e;d<s;d+=e){let h=i[d],u=i[d+1];h<a&&(a=h),u<c&&(c=u),h>f&&(f=h),u>m&&(m=u)}l=Math.max(f-a,m-c),l=l!==0?32767/l:0}return xr(r,o,e,a,c,l,0),o}function yu(i,t,e,n,s){let r;if(s===Rd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Sh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Sh(o/n|0,i[o],i[o+1],r);return r&&Ts(r,r.next)&&(vr(r),r=r.next),r}function Gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ts(e,e.next)||Fe(e.prev,e,e.next)===0)){if(vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Sd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?pd(i,n,s,r):dd(i)){t.push(c.i,i.i,l.i),vr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=md(Gi(i),t),xr(i,t,e,n,s,r,2)):o===2&&gd(i,t,e,n,s,r):xr(Gi(i),t,e,n,s,r,1);break}}}function dd(i){let t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,f=Math.min(s,r,o),m=Math.min(a,c,l),d=Math.max(s,r,o),h=Math.max(a,c,l),u=n.next;for(;u!==t;){if(u.x>=f&&u.x<=d&&u.y>=m&&u.y<=h&&Ys(s,a,r,c,o,l,u.x,u.y)&&Fe(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function pd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Fe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,m=r.y,d=o.y,h=Math.min(a,c,l),u=Math.min(f,m,d),_=Math.max(a,c,l),g=Math.max(f,m,d),p=Cl(h,u,t,e,n),x=Cl(_,g,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=p&&M&&M.z<=x;){if(v.x>=h&&v.x<=_&&v.y>=u&&v.y<=g&&v!==s&&v!==o&&Ys(a,f,c,m,l,d,v.x,v.y)&&Fe(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=h&&M.x<=_&&M.y>=u&&M.y<=g&&M!==s&&M!==o&&Ys(a,f,c,m,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=p;){if(v.x>=h&&v.x<=_&&v.y>=u&&v.y<=g&&v!==s&&v!==o&&Ys(a,f,c,m,l,d,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=x;){if(M.x>=h&&M.x<=_&&M.y>=u&&M.y<=g&&M!==s&&M!==o&&Ys(a,f,c,m,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function md(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ts(n,s)&&Mu(n,e,e.next,s)&&yr(n,s)&&yr(s,n)&&(t.push(n.i,e.i,s.i),vr(e),vr(e.next),e=i=s),e=e.next}while(e!==i);return Gi(e)}function gd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wd(o,a)){let c=Su(o,a);o=Gi(o,o.next),c=Gi(c,c.next),xr(o,t,e,n,s,r,0),xr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _d(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=yu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Td(l))}s.sort(xd);for(let r=0;r<s.length;r++)e=yd(s[r],e);return e}function xd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function yd(i,t){let e=vd(i,t);if(!e)return t;let n=Su(e,i);return Gi(n,n.next),Gi(e,e.next)}function vd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ts(i,e))return e;do{if(Ts(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&vu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);yr(e,i)&&(m<f||m===f&&(e.x>o.x||e.x===o.x&&Md(o,e)))&&(o=e,f=m)}e=e.next}while(e!==a);return o}function Md(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function Sd(i,t,e,n){let s=i;do s.z===0&&(s.z=Cl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bd(s)}function bd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Cl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Td(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ys(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&vu(i,t,e,n,s,r,o,a)}function wd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ed(i,t)&&(yr(i,t)&&yr(t,i)&&Ad(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||Ts(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ts(i,t){return i.x===t.x&&i.y===t.y}function Mu(i,t,e,n){let s=mo(Fe(i,t,e)),r=mo(Fe(i,t,n)),o=mo(Fe(e,n,i)),a=mo(Fe(e,n,t));return!!(s!==r&&o!==a||s===0&&po(i,e,t)||r===0&&po(i,n,t)||o===0&&po(e,i,n)||a===0&&po(e,t,n))}function po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mo(i){return i>0?1:i<0?-1:0}function Ed(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yr(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Ad(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Su(i,t){let e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sh(i,t,e,n){let s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Il=class{static triangulate(t,e,n=2){return fd(t,e,n)}},Wn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bh(t),Th(n,t);let o=t.length;e.forEach(bh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Th(n,e[c]);let a=Il.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function bh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Th(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ai=class i extends be{constructor(t=new Vt([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Cd,v,M=!1,b,S,y,T;if(p){v=p.getSpacedPoints(f),M=!0,d=!1;let rt=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(f,rt),S=new k,y=new k,T=new k}d||(g=0,h=0,u=0,_=0);let P=a.extractPoints(l),R=P.shape,I=P.holes;if(!Wn.isClockWise(R)){R=R.reverse();for(let rt=0,mt=I.length;rt<mt;rt++){let pt=I[rt];Wn.isClockWise(pt)&&(I[rt]=pt.reverse())}}function O(rt){let pt=10000000000000001e-36,Pt=rt[0];for(let St=1;St<=rt.length;St++){let ne=St%rt.length,kt=rt[ne],ce=kt.x-Pt.x,he=kt.y-Pt.y,ye=ce*ce+he*he,V=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Pt.x),Math.abs(Pt.y)),ke=pt*V*V;if(ye<=ke){rt.splice(ne,1),St--;continue}Pt=kt}}O(R),I.forEach(O);let w=I.length,D=R;for(let rt=0;rt<w;rt++){let mt=I[rt];R=R.concat(mt)}function F(rt,mt,pt){return mt||$t("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(mt,pt)}let B=R.length;function K(rt,mt,pt){let Pt,St,ne,kt=rt.x-mt.x,ce=rt.y-mt.y,he=pt.x-rt.x,ye=pt.y-rt.y,V=kt*kt+ce*ce,ke=kt*ye-ce*he;if(Math.abs(ke)>Number.EPSILON){let le=Math.sqrt(V),Ee=Math.sqrt(he*he+ye*ye),bt=mt.x-ce/le,Oe=mt.y+kt/le,qt=pt.x-ye/Ee,jt=pt.y+he/Ee,N=((qt-bt)*ye-(jt-Oe)*he)/(kt*ye-ce*he);Pt=bt+kt*N-rt.x,St=Oe+ce*N-rt.y;let A=Pt*Pt+St*St;if(A<=2)return new at(Pt,St);ne=Math.sqrt(A/2)}else{let le=!1;kt>Number.EPSILON?he>Number.EPSILON&&(le=!0):kt<-Number.EPSILON?he<-Number.EPSILON&&(le=!0):Math.sign(ce)===Math.sign(ye)&&(le=!0),le?(Pt=-ce,St=kt,ne=Math.sqrt(V)):(Pt=kt,St=ce,ne=Math.sqrt(V/2))}return new at(Pt/ne,St/ne)}let X=[];for(let rt=0,mt=D.length,pt=mt-1,Pt=rt+1;rt<mt;rt++,pt++,Pt++)pt===mt&&(pt=0),Pt===mt&&(Pt=0),X[rt]=K(D[rt],D[pt],D[Pt]);let H=[],W,ft=X.concat();for(let rt=0,mt=w;rt<mt;rt++){let pt=I[rt];W=[];for(let Pt=0,St=pt.length,ne=St-1,kt=Pt+1;Pt<St;Pt++,ne++,kt++)ne===St&&(ne=0),kt===St&&(kt=0),W[Pt]=K(pt[Pt],pt[ne],pt[kt]);H.push(W),ft=ft.concat(W)}let It;if(g===0)It=Wn.triangulateShape(D,I);else{let rt=[],mt=[];for(let pt=0;pt<g;pt++){let Pt=pt/g,St=h*Math.cos(Pt*Math.PI/2),ne=u*Math.sin(Pt*Math.PI/2)+_;for(let kt=0,ce=D.length;kt<ce;kt++){let he=F(D[kt],X[kt],ne);zt(he.x,he.y,-St),Pt===0&&rt.push(he)}for(let kt=0,ce=w;kt<ce;kt++){let he=I[kt];W=H[kt];let ye=[];for(let V=0,ke=he.length;V<ke;V++){let le=F(he[V],W[V],ne);zt(le.x,le.y,-St),Pt===0&&ye.push(le)}Pt===0&&mt.push(ye)}}It=Wn.triangulateShape(rt,mt)}let Z=It.length,ct=u+_;for(let rt=0;rt<B;rt++){let mt=d?F(R[rt],ft[rt],ct):R[rt];M?(y.copy(b.normals[0]).multiplyScalar(mt.x),S.copy(b.binormals[0]).multiplyScalar(mt.y),T.copy(v[0]).add(y).add(S),zt(T.x,T.y,T.z)):zt(mt.x,mt.y,0)}for(let rt=1;rt<=f;rt++)for(let mt=0;mt<B;mt++){let pt=d?F(R[mt],ft[mt],ct):R[mt];M?(y.copy(b.normals[rt]).multiplyScalar(pt.x),S.copy(b.binormals[rt]).multiplyScalar(pt.y),T.copy(v[rt]).add(y).add(S),zt(T.x,T.y,T.z)):zt(pt.x,pt.y,m/f*rt)}for(let rt=g-1;rt>=0;rt--){let mt=rt/g,pt=h*Math.cos(mt*Math.PI/2),Pt=u*Math.sin(mt*Math.PI/2)+_;for(let St=0,ne=D.length;St<ne;St++){let kt=F(D[St],X[St],Pt);zt(kt.x,kt.y,m+pt)}for(let St=0,ne=I.length;St<ne;St++){let kt=I[St];W=H[St];for(let ce=0,he=kt.length;ce<he;ce++){let ye=F(kt[ce],W[ce],Pt);M?zt(ye.x,ye.y+v[f-1].y,v[f-1].x+pt):zt(ye.x,ye.y,m+pt)}}}Ct(),Bt();function Ct(){let rt=s.length/3;if(d){let mt=0,pt=B*mt;for(let Pt=0;Pt<Z;Pt++){let St=It[Pt];xe(St[2]+pt,St[1]+pt,St[0]+pt)}mt=f+g*2,pt=B*mt;for(let Pt=0;Pt<Z;Pt++){let St=It[Pt];xe(St[0]+pt,St[1]+pt,St[2]+pt)}}else{for(let mt=0;mt<Z;mt++){let pt=It[mt];xe(pt[2],pt[1],pt[0])}for(let mt=0;mt<Z;mt++){let pt=It[mt];xe(pt[0]+B*f,pt[1]+B*f,pt[2]+B*f)}}n.addGroup(rt,s.length/3-rt,0)}function Bt(){let rt=s.length/3,mt=0;xt(D,mt),mt+=D.length;for(let pt=0,Pt=I.length;pt<Pt;pt++){let St=I[pt];xt(St,mt),mt+=St.length}n.addGroup(rt,s.length/3-rt,1)}function xt(rt,mt){let pt=rt.length;for(;--pt>=0;){let Pt=pt,St=pt-1;St<0&&(St=rt.length-1);for(let ne=0,kt=f+g*2;ne<kt;ne++){let ce=B*ne,he=B*(ne+1),ye=mt+Pt+ce,V=mt+St+ce,ke=mt+St+he,le=mt+Pt+he;Xt(ye,V,ke,le)}}}function zt(rt,mt,pt){c.push(rt),c.push(mt),c.push(pt)}function xe(rt,mt,pt){ie(rt),ie(mt),ie(pt);let Pt=s.length/3,St=x.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);te(St[0]),te(St[1]),te(St[2])}function Xt(rt,mt,pt,Pt){ie(rt),ie(mt),ie(Pt),ie(mt),ie(pt),ie(Pt);let St=s.length/3,ne=x.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);te(ne[0]),te(ne[1]),te(ne[3]),te(ne[1]),te(ne[2]),te(ne[3])}function ie(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function te(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Pd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bo[s.type]().fromJSON(s)),new i(n,t.options)}},Cd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],f=t[s*3+1];return[new at(r,o),new at(a,c),new at(l,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],m=t[n*3+2],d=t[s*3],h=t[s*3+1],u=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new at(o,1-c),new at(l,1-m),new at(d,1-u),new at(_,1-p)]:[new at(a,1-c),new at(f,1-m),new at(h,1-u),new at(g,1-p)]}};function Pd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ws=class i extends be{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,m=new k,d=new at,h=new k,u=new k,_=new k,g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,h.x=p*1,h.y=-g,h.z=p*0,_.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,h.x=p*1,h.y=-g,h.z=p*0,u.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),c.push(h.x,h.y,h.z),_.copy(u)}for(let x=0;x<=e;x++){let v=n+x*f*s,M=Math.sin(v),b=Math.cos(v);for(let S=0;S<=t.length-1;S++){m.x=t[S].x*M,m.y=t[S].y,m.z=t[S].x*b,o.push(m.x,m.y,m.z),d.x=x/e,d.y=S/(t.length-1),a.push(d.x,d.y);let y=c[3*S+0]*M,T=c[3*S+1],P=c[3*S+0]*b;l.push(y,T,P)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let M=v+x*t.length,b=M,S=M+t.length,y=M+t.length+1,T=M+1;r.push(b,S,T),r.push(y,T,S)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ti=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,m=t/a,d=e/c,h=[],u=[],_=[],g=[];for(let p=0;p<f;p++){let x=p*d-o;for(let v=0;v<l;v++){let M=v*m-r;u.push(M,-x,0),_.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let v=x+l*p,M=x+l*(p+1),b=x+1+l*(p+1),S=x+1+l*p;h.push(v,M,S),h.push(M,b,S)}this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var He=class i extends be{constructor(t=new Vt([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function l(f){let m=s.length/3,d=f.extractPoints(e),h=d.shape,u=d.holes;Wn.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,p=u.length;g<p;g++){let x=u[g];Wn.isClockWise(x)===!0&&(u[g]=x.reverse())}let _=Wn.triangulateShape(h,u);for(let g=0,p=u.length;g<p;g++){let x=u[g];h=h.concat(x)}for(let g=0,p=h.length;g<p;g++){let x=h[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,p=_.length;g<p;g++){let x=_[g],v=x[0]+m,M=x[1]+m,b=x[2]+m;n.push(v,M,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Id(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Id(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var We=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],m=new k,d=new k,h=[],u=[],_=[],g=[];for(let p=0;p<=n;p++){let x=[],v=p/n,M=o+v*a,b=t*Math.cos(M),S=Math.sqrt(t*t-b*b),y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let P=T/e,R=s+P*r;m.x=-S*Math.cos(R),m.y=b,m.z=S*Math.sin(R),u.push(m.x,m.y,m.z),d.copy(m).normalize(),_.push(d.x,d.y,d.z),g.push(P+y,1-v),x.push(l++)}f.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let v=f[p][x+1],M=f[p][x],b=f[p+1][x],S=f[p+1][x+1];(p!==0||o>0)&&h.push(v,M,S),(p!==n-1||c<Math.PI)&&h.push(M,b,S)}this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qe=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],f=[],m=[],d=new k,h=new k,u=new k;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let p=0;p<=s;p++){let x=p/s*r;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),l.push(h.x,h.y,h.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),u.subVectors(h,d).normalize(),f.push(u.x,u.y,u.z),m.push(p/s),m.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,v=(s+1)*(_-1)+g,M=(s+1)*_+g;c.push(p,x,M),c.push(x,v,M)}this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Es=class i extends be{constructor(t=new gr(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new at,f=new k,m=[],d=[],h=[],u=[];_(),this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2));function _(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),x(),p()}function g(v){f=t.getPointAt(v/e,f);let M=o.normals[v],b=o.binormals[v];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,T=Math.sin(y),P=-Math.cos(y);c.x=P*M.x+T*b.x,c.y=P*M.y+T*b.y,c.z=P*M.z+T*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,m.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let b=(s+1)*(v-1)+(M-1),S=(s+1)*v+(M-1),y=(s+1)*v+M,T=(s+1)*(v-1)+M;u.push(b,S,T),u.push(S,y,T)}}function x(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)l.x=v/e,l.y=M/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Bo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Zi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wh(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Zi(i[e]);for(let s in n)t[s]=n[s]}return t}function wh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ld(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var bu={clone:Zi,merge:hn},Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=Ld(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ko=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Go=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function as(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Al:r=t,a=2*e-n;break;case Rl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Al:o=t,c=2*n-e;break;case Rl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,h=this._weightNext,u=(n-e)/(s-e),_=u*u,g=_*u,p=-d*g+2*d*_-d*u,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*u+1,v=(-1-h)*g+(1.5+h)*_+.5*u,M=h*g-h*_;for(let b=0;b!==a;++b)r[b]=p*o[f+b]+x*o[l+b]+v*o[c+b]+M*o[m+b];return r}},Wo=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(s-e),m=1-f;for(let d=0;d!==a;++d)r[d]=o[l+d]*m+o[c+d]*f;return r}},Xo=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qo=class extends wi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this.inTangents,m=this.outTangents;if(!f||!m){let u=(n-e)/(s-e),_=1-u;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*u;return r}let d=a*2,h=t-1;for(let u=0;u!==a;++u){let _=o[l+u],g=o[c+u],p=h*d+u*2,x=m[p],v=m[p+1],M=t*d+u*2,b=f[M],S=f[M+1],y=Fd(n,e,x,b,s);r[u]=Tu(y,_,v,S,g)}return r}};function Tu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ud(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fd(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Tu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Ud(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=as(e,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:as(t.times,Array),values:as(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),go(t.settings)&&(n.settings={inTangents:as(t.settings.inTangents,Array),outTangents:as(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;go(this.settings)&&(Eh(this.settings.inTangents,t),Eh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;go(this.settings)&&(Ah(this.settings.inTangents,t),Ah(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){$t("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){$t("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Tf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){$t("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let m=a*n,d=m-n,h=m+n;for(let u=0;u!==n;++u){let _=e[m+u];if(_!==e[d+u]||_!==e[h+u]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let m=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[m+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ah(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Po;var Ei=class extends En{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Qs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="color";var Zo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="number";var Jo=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mr=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends En{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Qs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="vector";var Mo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Rh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Rh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var $o=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return l.push(f,m),this},this.removeHandler=function(f){let m=l.indexOf(f);return m!==-1&&l.splice(m,2),this},this.getHandler=function(f){for(let m=0,d=l.length;m<d;m+=2){let h=l[m],u=l[m+1];if(h.global&&(h.lastIndex=0),h.test(f))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wu=new $o,As=class{constructor(t){this.manager=t!==void 0?t:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=new WeakMap,jo=class extends As{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Mo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let m=ls.get(o);m===void 0&&(m=[],ls.set(o,m)),m.push({onLoad:e,onError:s})}return o}let a=ps("img");function c(){f(),e&&e(this);let m=ls.get(this)||[];for(let d=0;d<m.length;d++){let h=m[d];h.onLoad&&h.onLoad(this)}ls.delete(this),r.manager.itemEnd(t)}function l(m){f(),s&&s(m),Mo.remove(`image:${t}`);let d=ls.get(this)||[];for(let h=0;h<d.length;h++){let u=d[h];u.onError&&u.onError(m)}ls.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Sr=class extends As{constructor(t){super(t)}load(t,e,n,s){let r=new cn,o=new jo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},br=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Tr=class extends br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tl=new we,Ch=new k,Ph=new k,Qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ch.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ch),Ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ph),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ds||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_o=new k,xo=new bn,Vn=new k,wr=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_o,xo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,xo,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(_o,xo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,xo,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yi=new k,Ih=new at,Lh=new at,fn=class extends wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,Lh),e.subVectors(Lh,Ih)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Er=class extends wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends Qo{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cs=-90,hs=1,Rs=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(cs,hs,t,e);s.layers=this.layers,this.add(s);let r=new fn(cs,hs,t,e);r.layers=this.layers,this.add(r);let o=new fn(cs,hs,t,e);o.layers=this.layers,this.add(o);let a=new fn(cs,hs,t,e);a.layers=this.layers,this.add(a);let c=new fn(cs,hs,t,e);c.layers=this.layers,this.add(c);let l=new fn(cs,hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,d,h),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},ta=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uc="\\[\\]\\.:\\/",Od=new RegExp("["+uc+"]","g"),fc="[^"+uc+"]",Bd="[^"+uc.replace("\\.","")+"]",zd=/((?:WC+[\/:])*)/.source.replace("WC",fc),kd=/(WCOD+)?/.source.replace("WCOD",Bd),Gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),Vd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),Hd=new RegExp("^"+zd+kd+Gd+Vd+"$"),Wd=["material","materials","bones","map"],Dl=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Od,"")}static parseTrackName(t){let e=Hd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Dl;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ng=new Float32Array(1);var Cs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Nl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Rr=class extends Bn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function dc(i,t,e,n){let s=Xd(n);switch(e){case Ql:return i*t;case aa:return i*t/s.components*s.byteLength;case la:return i*t/s.components*s.byteLength;case Ii:return i*t*2/s.components*s.byteLength;case ca:return i*t*2/s.components*s.byteLength;case tc:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case ha:return i*t*4/s.components*s.byteLength;case Ir:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:case pa:return Math.max(i,16)*Math.max(t,8)/4;case ua:case da:return Math.max(i,8)*Math.max(t,8)/2;case ma:case ga:case xa:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case Ur:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ua:case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fr:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xd(i){switch(i){case gn:case Jl:return{byteLength:1,components:1};case Ds:case Kl:case kn:return{byteLength:2,components:1};case ra:case oa:return{byteLength:2,components:4};case zn:case sa:case Dn:return{byteLength:4,components:1};case $l:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jd(i){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,m=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,c,l){let f=c.array,m=c.updateRanges;if(i.bindBuffer(l,a),m.length===0)i.bufferSubData(l,0,f);else{m.sort((h,u)=>h.start-u.start);let d=0;for(let h=1;h<m.length;h++){let u=m[d],_=m[h];_.start<=u.start+u.count+1?u.count=Math.max(u.count,_.start+_.count-u.start):(++d,m[d]=_)}m.length=d+1;for(let h=0,u=m.length;h<u;h++){let _=m[h];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,K0=`uniform sampler2D dfgLUT;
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
}`,$0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l1=`#if defined( USE_POINTS_UV )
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
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f1=`#if defined( USE_MORPHCOLORS )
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
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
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
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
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
#endif`,S1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O1=`float getShadowMask() {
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
}`,B1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform float backgroundBlurriness;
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`#include <common>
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
}`,rp=`#if DEPTH_PACKING == 3200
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
}`,op=`#define DISTANCE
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
}`,ap=`#define DISTANCE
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`uniform float scale;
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
}`,up=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,dp=`uniform vec3 diffuse;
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define MATCAP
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
}`,_p=`#define MATCAP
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
}`,xp=`#define NORMAL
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
}`,yp=`#define NORMAL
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
}`,vp=`#define PHONG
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
}`,Mp=`#define PHONG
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
}`,Sp=`#define STANDARD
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
}`,bp=`#define STANDARD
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
}`,Tp=`#define TOON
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
}`,wp=`#define TOON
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
}`,Ep=`uniform float size;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Cp=`uniform vec3 color;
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
}`,Pp=`uniform float rotation;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Qd,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:o0,batching_pars_vertex:a0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:f0,bumpmap_pars_fragment:d0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:_0,color_fragment:x0,color_pars_fragment:y0,color_pars_vertex:v0,color_vertex:M0,common:S0,defaultnormal_vertex:b0,displacementmap_pars_vertex:T0,displacementmap_vertex:w0,emissivemap_fragment:E0,emissivemap_pars_fragment:A0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:P0,envmap_common_pars_fragment:I0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:W0,envmap_vertex:N0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:k0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:V0,lights_pars_begin:H0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:K0,lights_fragment_begin:$0,lights_fragment_maps:j0,lights_fragment_end:Q0,lightprobes_pars_fragment:t1,logdepthbuf_fragment:e1,logdepthbuf_pars_fragment:n1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:s1,map_fragment:r1,map_pars_fragment:o1,map_particle_fragment:a1,map_particle_pars_fragment:l1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:h1,morphinstance_vertex:u1,morphcolor_vertex:f1,morphnormal_vertex:d1,morphtarget_pars_vertex:p1,morphtarget_vertex:m1,normal_fragment_begin:g1,normal_fragment_maps:_1,normal_pars_fragment:x1,normal_pars_vertex:y1,normal_vertex:v1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:S1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:T1,iridescence_pars_fragment:w1,opaque_fragment:E1,packing:A1,premultiplied_alpha_fragment:R1,project_vertex:C1,dithering_fragment:P1,dithering_pars_fragment:I1,roughnessmap_fragment:L1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:N1,shadowmap_pars_vertex:U1,shadowmap_vertex:F1,shadowmask_pars_fragment:O1,skinbase_vertex:B1,skinning_pars_vertex:z1,skinning_vertex:k1,skinnormal_vertex:G1,specularmap_fragment:V1,specularmap_pars_fragment:H1,tonemapping_fragment:W1,tonemapping_pars_fragment:X1,transmission_fragment:q1,transmission_pars_fragment:Y1,uv_pars_fragment:Z1,uv_pars_vertex:J1,uv_vertex:K1,worldpos_vertex:$1,background_vert:j1,background_frag:Q1,backgroundCube_vert:tp,backgroundCube_frag:ep,cube_vert:np,cube_frag:ip,depth_vert:sp,depth_frag:rp,distance_vert:op,distance_frag:ap,equirect_vert:lp,equirect_frag:cp,linedashed_vert:hp,linedashed_frag:up,meshbasic_vert:fp,meshbasic_frag:dp,meshlambert_vert:pp,meshlambert_frag:mp,meshmatcap_vert:gp,meshmatcap_frag:_p,meshnormal_vert:xp,meshnormal_frag:yp,meshphong_vert:vp,meshphong_frag:Mp,meshphysical_vert:Sp,meshphysical_frag:bp,meshtoon_vert:Tp,meshtoon_frag:wp,points_vert:Ep,points_frag:Ap,shadow_vert:Rp,shadow_frag:Cp,sprite_vert:Pp,sprite_frag:Ip},At={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Jn={basic:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:hn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:hn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:hn([At.points,At.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:hn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:hn([At.common,At.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:hn([At.sprite,At.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:hn([At.common,At.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:hn([At.lights,At.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Jn.physical={uniforms:hn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Va={r:0,b:0,g:0},Lp=new we,Zu=new Qt;Zu.set(-1,0,0,0,1,0,0,0,1);function Dp(i,t,e,n,s,r){let o=new Jt(0),a=s===!0?0:1,c,l,f=null,m=0,d=null;function h(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let M=x.backgroundBlurriness>0;v=t.get(v,M)}return v}function u(x){let v=!1,M=h(x);M===null?g(o,a):M&&M.isColor&&(g(M,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,v){let M=h(v);M&&M.isCubeTexture?(l===void 0&&(l=new en(new Kt(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Zi(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zu),l.material.toneMapped=de.getTransfer(M.colorSpace)!==Se,(f!==M||m!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,m=M.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new en(new Ti(2,2),new Ln({name:"BackgroundMaterial",uniforms:Zi(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=de.getTransfer(M.colorSpace)!==Se,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||m!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,m=M.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,v){x.getRGB(Va,hc(i)),e.buffers.color.setClear(Va.r,Va.g,Va.b,v,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:u,addToRenderList:_,dispose:p}}function Np(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,U,O,w,D){let F=!1,B=m(I,w,O,U);r!==B&&(r=B,l(r.object)),F=h(I,w,O,D),F&&u(I,w,O,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,M(I,U,O,w),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function f(I){return i.deleteVertexArray(I)}function m(I,U,O,w){let D=w.wireframe===!0,F=n[U.id];F===void 0&&(F={},n[U.id]=F);let B=I.isInstancedMesh===!0?I.id:0,K=F[B];K===void 0&&(K={},F[B]=K);let X=K[O.id];X===void 0&&(X={},K[O.id]=X);let H=X[D];return H===void 0&&(H=d(c()),X[D]=H),H}function d(I){let U=[],O=[],w=[];for(let D=0;D<e;D++)U[D]=0,O[D]=0,w[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:w,object:I,attributes:{},index:null}}function h(I,U,O,w){let D=r.attributes,F=U.attributes,B=0,K=O.getAttributes();for(let X in K)if(K[X].location>=0){let W=D[X],ft=F[X];if(ft===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ft=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ft=I.instanceColor)),W===void 0||W.attribute!==ft||ft&&W.data!==ft.data)return!0;B++}return r.attributesNum!==B||r.index!==w}function u(I,U,O,w){let D={},F=U.attributes,B=0,K=O.getAttributes();for(let X in K)if(K[X].location>=0){let W=F[X];W===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(W=I.instanceColor));let ft={};ft.attribute=W,W&&W.data&&(ft.data=W.data),D[X]=ft,B++}r.attributes=D,r.attributesNum=B,r.index=w}function _(){let I=r.newAttributes;for(let U=0,O=I.length;U<O;U++)I[U]=0}function g(I){p(I,0)}function p(I,U){let O=r.newAttributes,w=r.enabledAttributes,D=r.attributeDivisors;O[I]=1,w[I]===0&&(i.enableVertexAttribArray(I),w[I]=1),D[I]!==U&&(i.vertexAttribDivisor(I,U),D[I]=U)}function x(){let I=r.newAttributes,U=r.enabledAttributes;for(let O=0,w=U.length;O<w;O++)U[O]!==I[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function v(I,U,O,w,D,F,B){B===!0?i.vertexAttribIPointer(I,U,O,D,F):i.vertexAttribPointer(I,U,O,w,D,F)}function M(I,U,O,w){_();let D=w.attributes,F=O.getAttributes(),B=U.defaultAttributeValues;for(let K in F){let X=F[K];if(X.location>=0){let H=D[K];if(H===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(H=I.instanceColor)),H!==void 0){let W=H.normalized,ft=H.itemSize,It=t.get(H);if(It===void 0)continue;let Z=It.buffer,ct=It.type,Ct=It.bytesPerElement,Bt=ct===i.INT||ct===i.UNSIGNED_INT||H.gpuType===sa;if(H.isInterleavedBufferAttribute){let xt=H.data,zt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,xe=H.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Xt=0;Xt<X.locationSize;Xt++)p(X.location+Xt,xt.meshPerAttribute);I.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Xt=0;Xt<X.locationSize;Xt++)g(X.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Xt=0;Xt<X.locationSize;Xt++)v(X.location+Xt,ft/X.locationSize,ct,W,zt*Ct,(xe+ft/X.locationSize*Xt)*Ct,Bt)}else{if(H.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)p(X.location+xt,H.meshPerAttribute);I.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let xt=0;xt<X.locationSize;xt++)g(X.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let xt=0;xt<X.locationSize;xt++)v(X.location+xt,ft/X.locationSize,ct,W,ft*Ct,ft/X.locationSize*xt*Ct,Bt)}}else if(B!==void 0){let W=B[K];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(X.location,W);break;case 3:i.vertexAttrib3fv(X.location,W);break;case 4:i.vertexAttrib4fv(X.location,W);break;default:i.vertexAttrib1fv(X.location,W)}}}}x()}function b(){P();for(let I in n){let U=n[I];for(let O in U){let w=U[O];for(let D in w){let F=w[D];for(let B in F)f(F[B].object),delete F[B];delete w[D]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let O in U){let w=U[O];for(let D in w){let F=w[D];for(let B in F)f(F[B].object),delete F[B];delete w[D]}}delete n[I.id]}function y(I){for(let U in n){let O=n[U];for(let w in O){let D=O[w];if(D[I.id]===void 0)continue;let F=D[I.id];for(let B in F)f(F[B].object),delete F[B];delete D[I.id]}}}function T(I){for(let U in n){let O=n[U],w=I.isInstancedMesh===!0?I.id:0,D=O[w];if(D!==void 0){for(let F in D){let B=D[F];for(let K in B)f(B[K].object),delete B[K];delete D[F]}delete O[w],Object.keys(O).length===0&&delete n[U]}}}function P(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Up(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),e.update(l,n,f))}function a(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let d=0;for(let h=0;h<f;h++)d+=l[h];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Gn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let T=y===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==gn&&y!==Dn&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(Yt("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,maxSamples:b,samples:S}}function Op(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mn,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let h=m.length!==0||d||n!==0||s;return s=d,n=m.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){e=f(m,d,0)},this.setState=function(m,d,h){let u=m.clippingPlanes,_=m.clipIntersection,g=m.clipShadows,p=i.get(m);if(!s||u===null||u.length===0||r&&!g)r?f(null):l();else{let x=r?0:n,v=x*4,M=p.clippingState||null;c.value=M,M=f(u,d,v,h);for(let b=0;b!==v;++b)M[b]=e[b];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,d,h,u){let _=m!==null?m.length:0,g=null;if(_!==0){if(g=c.value,u!==!0||g===null){let p=h+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,M=h;v!==_;++v,M+=4)o.copy(m[v]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var zr=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Hi});r.uniforms.tEquirect.value=e;let o=new en(s,r),a=e.minFilter;return e.minFilter===li&&(e.minFilter=dn),new Rs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Eu=256,Bp=3,zp=20,Ju=256,Ku=16,kp=3,Gp=new k,Vp=new Jt,Us=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new en(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gp}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,d=c.autoClearColor,h=c.autoClearDepth,u=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Vp));let g=new Rs(n,s,f);return g.position.copy(a),g.update(c,t),c.autoClear=m,c.autoClearColor=d,c.autoClearDepth=h,c.autoClearStencil=u,t.background=_,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Eu,ac(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===Ls?this._setSize(t.image.length===0?Eu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Au(t,!1,!1),n=Math.log2(t)-Bp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Au(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Xi||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ru()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hp(),this._integrationMaterial=Wp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ku);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-kp)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Ju*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Au(i,t,e){return new zr(i,{minFilter:li,generateMipmaps:t,type:kn,colorSpace:tr,depthBuffer:e})}function kr(i,t,e){return new Ln({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:nn,blending:Hi,depthTest:!1,depthWrite:!1})}function Hp(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ju}u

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
	`)}function Wp(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ku}},`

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
	`)}function Xp(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zp}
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
	`)}function Ru(){return kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cu(){return kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?o(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===ea||h===na)if(t.has(d)){let u=t.get(d).texture;return a(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let _=new zr(u.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,u=h===ea||h===na,_=h===Xi||h===Ls;if(u||_){let g=e.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Us(i)),g=u?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return u&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new Us(i)),g=u?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function a(d,h){return h===ea?d.mapping=Xi:h===na&&(d.mapping=Ls),d}function c(d){let h=0,u=6;for(let _=0;_<u;_++)d[_]!==void 0&&h++;return h===u}function l(d){let h=d.target;h.removeEventListener("dispose",l);let u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Yp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zs("WebGLRenderer: "+n+" extension not supported."),s}}}function Zp(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){c(u.target)}function c(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let _=r.get(u);_&&(t.remove(_),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function l(u,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function f(u){let _=u.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function m(u){let _=u.index,g=u.attributes.position,p=0;if(g===void 0)return;let x=_!==null?_.array.length:g.array.length/3-1,v=g.count>=65535?or:rr,M=new v(Math.ceil(x/3)*6,1),b=M.array;if(_!==null){let y=_.array;p=_.version;for(let T=0,P=0;T<x;T+=3){let R=y[T+0],I=y[T+1],U=y[T+2];b[P++]=R,b[P++]=I,b[P++]=I,b[P++]=U,b[P++]=U,b[P++]=R}}else{p=g.version;for(let y=0,T=0;y<x;y+=3){let P=y+0,R=y+1,I=y+2;b[T++]=P,b[T++]=R,b[T++]=R,b[T++]=I,b[T++]=I,b[T++]=P}}M.version=p;let S=r.get(u);S&&t.remove(S),r.set(u,M)}function d(u){let _=r.get(u);if(_){let g=u.index;g!==null&&_.version<g.version&&m(u)}else m(u);return r.get(u)}function h(){for(let u in s){let _=s[u].deref();_!==void 0&&c(_)}}return{get:l,update:f,getWireframeAttribute:d,dispose:h}}function Jp(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function l(m,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,m*o,h),e.update(d,n,h))}function f(m,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,h);let _=0;for(let g=0;g<h;g++)_+=d[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Kp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $p(i,t,e){let n=new WeakMap,s=new De;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==m){let P=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;h===!0&&(v=1),u===!0&&(v=2),_===!0&&(v=3);let M=a.attributes.position.count*v,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*m),y=new nr(S,M,b,m);y.type=Dn,y.needsUpdate=!0;let T=v*4;for(let R=0;R<m;R++){let I=g[R],U=p[R],O=x[R],w=M*b*4*R;for(let D=0;D<I.count;D++){let F=D*T;h===!0&&(s.fromBufferAttribute(I,D),S[w+F+0]=s.x,S[w+F+1]=s.y,S[w+F+2]=s.z,S[w+F+3]=0),u===!0&&(s.fromBufferAttribute(U,D),S[w+F+4]=s.x,S[w+F+5]=s.y,S[w+F+6]=s.z,S[w+F+7]=0),_===!0&&(s.fromBufferAttribute(O,D),S[w+F+8]=s.x,S[w+F+9]=s.y,S[w+F+10]=s.z,S[w+F+11]=O.itemSize===4?s.w:1)}}d={count:m,texture:y,size:new at(M,b)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];let u=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",u),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function jp(i,t,e,n,s){let r=new WeakMap;function o(l){let f=s.render.frame,m=l.geometry,d=t.get(l,m);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return d}function a(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var Qp={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Cr]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function tm(i,t,e,n,s,r){let o=new Tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,f=new be;f.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let m=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new en(f,m),h=new Er(-1,1,1,-1,0,1),u=null,_=null,g=!1,p,x=null,v=[],M=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),c!==null&&c.setSize(b,S);for(let y=0;y<v.length;y++){let T=v[y];T.setSize&&T.setSize(b,S)}},this.setEffects=function(b){v=b,M=v.length>0&&v[0].isRenderPass===!0;let S=o.width,y=o.height;v.length>0&&a===null&&(a=new Tn(S,y,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(S,y,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&v.some(P=>P.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new oi(S,y),r===!0&&(l.format=ci,l.type=qi)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let P=0;P<v.length;P++){let R=v[P];R.setSize&&R.setSize(S,y),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(b,S){if(g||b.toneMapping===Yn&&v.length===0)return!1;if(x=S,S!==null){let y=S.width,T=S.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return M===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Yn,!0},this.hasRenderPass=function(){return M},this.end=function(b,S){b.toneMapping=p,g=!0;let y=o,T=a;for(let P=0;P<v.length;P++){let R=v[P];R.enabled!==!1&&(R.render(b,T,y,S),R.needsSwap!==!1&&(y=T,T=T===a?c:a))}if(u!==b.outputColorSpace||_!==b.toneMapping){u=b.outputColorSpace,_=b.toneMapping,m.defines={},de.getTransfer(u)===Se&&(m.defines.SRGB_TRANSFER="");let P=Qp[_];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(x),b.render(d,h),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),f.dispose(),m.dispose()}}var $u=new cn,ju=new oi(1,1),Qu=new ur(1),tf=new nr,ef=new Do,nf=new cr,Pu=[],Iu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Nu=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xa(i,t){let e=Iu[t];e===void 0&&(e=new Int32Array(t),Iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Nu.set(n),i.uniformMatrix2fv(this.addr,!1,Nu),qe(e,n)}}function om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Du.set(n),i.uniformMatrix3fv(this.addr,!1,Du),qe(e,n)}}function am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Lu.set(n),i.uniformMatrix4fv(this.addr,!1,Lu),qe(e,n)}}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function fm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function qa(i){return i.version===0&&(i.compareFunction=ic,i.needsUpdate=!0),i}function gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qa(ju):r=$u,e.setTexture2D(t||r,s)}function _m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qa(Qu):r=nf,e.setTextureCube(t||r,s)}function ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function vm(i){switch(i){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return om;case 35676:return am;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return fm;case 36294:return dm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return ym}}function Mm(i,t){i.uniform1fv(this.addr,t)}function Sm(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function bm(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Tm(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function wm(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Em(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Am(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rm(i,t){i.uniform1iv(this.addr,t)}function Cm(i,t){i.uniform2iv(this.addr,t)}function Pm(i,t){i.uniform3iv(this.addr,t)}function Im(i,t){i.uniform4iv(this.addr,t)}function Lm(i,t){i.uniform1uiv(this.addr,t)}function Dm(i,t){i.uniform2uiv(this.addr,t)}function Nm(i,t){i.uniform3uiv(this.addr,t)}function Um(i,t){i.uniform4uiv(this.addr,t)}function Fm(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=qa(ju):o=$u;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Om(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ef,r[o])}function Bm(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=qa(Qu):o=nf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function zm(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tf,r[o])}function km(i){switch(i){case 5126:return Mm;case 35664:return Sm;case 35665:return bm;case 35666:return Tm;case 35674:return wm;case 35675:return Em;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Im;case 5125:return Lm;case 36294:return Dm;case 36295:return Nm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return zm}}var gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}},_c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=km(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Uu(i,t){i.seq.push(t),i.map[t.id]=t}function Gm(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),o=pc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Uu(e,l===void 0?new gc(a,i,t):new _c(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new xc(a),Uu(e,m)),e=m}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Gm(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vm=37297,Hm=0;function Wm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ou=new Qt;function Xm(i){de._getMatrix(Ou,de.workingColorSpace,i);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case er:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wm(i.getShaderSource(t),a)}else return r}function qm(i,t){let e=Xm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ym={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Cr]:"ACESFilmic",[ql]:"AgX",[Yl]:"Neutral",[Xl]:"Custom"};function Zm(i,t){let e=Ym[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ha=new k;function Jm(){de.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),t=Ha.y.toFixed(4),e=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function $m(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Br(i){return i!==""}function zu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(Qm,t2)}function t2(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yc(e)}var e2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(i){return i.replace(e2,n2)}function n2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var i2={[Vi]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function s2(i){return i2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r2={[Ls]:"ENVMAP_MODE_REFRACTION"};function o2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a2={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[eu]:"ENVMAP_BLENDING_ADD"};function l2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a2[i.combine]||"ENVMAP_BLENDING_NONE"}function c2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=s2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=o2(e),m=l2(e),d=Km(e),h=$m(r),u=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Br).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Br).join(`
`),g.length>0&&(g+=`
`)):(_=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),g=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),Jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=yc(o),o=zu(o,e),o=ku(o,e),a=yc(a),a=zu(a,e),a=ku(a,e),o=Gu(o),a=Gu(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+_+o,v=p+g+a,M=Fu(s,s.VERTEX_SHADER,x),b=Fu(s,s.FRAGMENT_SHADER,v);s.attachShader(u,M),s.attachShader(u,b),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function S(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(u)||"",U=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(b)||"",w=I.trim(),D=U.trim(),F=O.trim(),B=!0,K=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,M,b);else{let X=Bu(s,M,"vertex"),H=Bu(s,b,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+w+`
`+X+`
`+H)}else w!==""?Yt("WebGLProgram: Program Info Log:",w):(D===""||F==="")&&(K=!1);K&&(R.diagnostics={runnable:B,programLog:w,vertexShader:{log:D,prefix:_},fragmentShader:{log:F,prefix:g}})}s.deleteShader(M),s.deleteShader(b),y=new Ns(s,u),T=jm(s,u)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(u,Vm)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=M,this.fragmentShader=b,this}var h2=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mc(t),e.set(t,n)),n}},Mc=class{constructor(t){this.id=h2++,this.code=t,this.usedTimes=0}};function u2(i){return i===Ii||i===Ur||i===Fr}function f2(i,t,e,n,s,r){let o=new ir,a=new vc,c=new Set,l=[],f=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return c.add(y),y===0?"uv":`uv${y}`}function u(y,T,P,R,I,U){let O=R.fog,w=I.geometry,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=t.get(y.envMap||D,F),K=d[y.type],X=n.precision;y.precision!==null&&(X=n.getMaxPrecision(y.precision),X!==y.precision&&Yt("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let H=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,W=H!==void 0?H.length:0,ft=0;w.morphAttributes.position!==void 0&&(ft=1),w.morphAttributes.normal!==void 0&&(ft=2),w.morphAttributes.color!==void 0&&(ft=3);let It,Z,ct,Ct;if(K){let Et=Jn[K];It=Et.vertexShader,Z=Et.fragmentShader}else{It=y.vertexShader,Z=y.fragmentShader;let Et=a.getVertexShaderStage(y),Te=a.getFragmentShaderStage(y);a.update(y,Et,Te),ct=Et.id,Ct=Te.id}let Bt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),zt=I.isInstancedMesh===!0,xe=I.isBatchedMesh===!0,Xt=!!y.map,ie=!!y.matcap,te=!!B,rt=te&&B.isPMREMTexture===!0,mt=!!y.aoMap,pt=!!y.lightMap,Pt=!!y.bumpMap&&y.wireframe===!1,St=!!y.normalMap,ne=!!y.displacementMap,kt=!!y.emissiveMap,ce=!!y.metalnessMap,he=!!y.roughnessMap,ye=y.anisotropy>0,V=y.clearcoat>0,ke=y.diffuseRoughness>0,le=y.dispersion>0,Ee=y.retroreflectivity>0,bt=y.iridescence>0,Oe=y.sheen>0,qt=y.transmission>0,jt=ye&&!!y.anisotropyMap,N=V&&!!y.clearcoatMap,A=V&&!!y.clearcoatNormalMap,Y=V&&!!y.clearcoatRoughnessMap,ht=ke&&!!y.diffuseRoughnessMap,ot=bt&&!!y.iridescenceMap,gt=bt&&!!y.iridescenceThicknessMap,Tt=Oe&&!!y.sheenColorMap,et=Oe&&!!y.sheenRoughnessMap,nt=!!y.specularMap,yt=!!y.specularColorMap,z=!!y.specularIntensityMap,it=qt&&!!y.transmissionMap,tt=qt&&!!y.thicknessMap,vt=!!y.gradientMap,dt=!!y.alphaMap,_t=y.alphaTest>0,Gt=!!y.alphaHash,oe=!!y.extensions,ut=Yn;y.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Wt=rt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,se={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:Z,defines:y.defines,customVertexShaderID:ct,customFragmentShaderID:Ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:xe,batchingColor:xe&&I._colorsTexture!==null,instancing:zt,instancingColor:zt&&I.instanceColor!==null,instancingMorph:zt&&I.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Xt,matcap:ie,envMap:te,envMapMode:te&&B.mapping,envMapPMREM:rt,envMapMaxLod:rt?Wt.length-1:null,envMapSize:rt?Wt[0].width:null,aoMap:mt,lightMap:pt,bumpMap:Pt,normalMap:St,displacementMap:ne,emissiveMap:kt,normalMapObjectSpace:St&&y.normalMapType===su,normalMapTangentSpace:St&&y.normalMapType===Ga,packedNormalMap:St&&y.normalMapType===Ga&&u2(y.normalMap.format),metalnessMap:ce,roughnessMap:he,anisotropy:ye,anisotropyMap:jt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:Y,diffuseRoughness:ke,diffuseRoughnessMap:ht,dispersion:le,retroreflection:Ee,iridescence:bt,iridescenceMap:ot,iridescenceThicknessMap:gt,sheen:Oe,sheenColorMap:Tt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:yt,specularIntensityMap:z,transmission:qt,transmissionMap:it,thicknessMap:tt,gradientMap:vt,opaque:y.transparent===!1&&y.blending===Is&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:Gt,combine:y.combine,mapUv:Xt&&h(y.map.channel),aoMapUv:mt&&h(y.aoMap.channel),lightMapUv:pt&&h(y.lightMap.channel),bumpMapUv:Pt&&h(y.bumpMap.channel),normalMapUv:St&&h(y.normalMap.channel),displacementMapUv:ne&&h(y.displacementMap.channel),emissiveMapUv:kt&&h(y.emissiveMap.channel),metalnessMapUv:ce&&h(y.metalnessMap.channel),roughnessMapUv:he&&h(y.roughnessMap.channel),anisotropyMapUv:jt&&h(y.anisotropyMap.channel),clearcoatMapUv:N&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:A&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&h(y.sheenRoughnessMap.channel),specularMapUv:nt&&h(y.specularMap.channel),specularColorMapUv:yt&&h(y.specularColorMap.channel),specularIntensityMapUv:z&&h(y.specularIntensityMap.channel),transmissionMapUv:it&&h(y.transmissionMap.channel),thicknessMapUv:tt&&h(y.thicknessMap.channel),alphaMapUv:dt&&h(y.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(St||ye),vertexNormals:!!w.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!w.attributes.uv&&(Xt||dt),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||w.attributes.normal===void 0&&St===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ft,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&de.getTransfer(y.map.colorSpace)===Se,decodeVideoTextureEmissive:kt&&y.emissiveMap.isVideoTexture===!0&&de.getTransfer(y.emissiveMap.colorSpace)===Se,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ce,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:oe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&y.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function _(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)T.push(P),T.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(g(T,y),p(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function p(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let T=d[y.type],P;if(T){let R=Jn[T];P=bu.clone(R.uniforms)}else P=y.uniforms;return P}function v(y,T){let P=f.get(T);return P!==void 0?++P.usedTimes:(P=new c2(i,T,y,s),l.push(P),f.set(T,P)),P}function M(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),f.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function S(){a.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:x,acquireProgram:v,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:S}}function d2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,u,_,g,p){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:h,material:u,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},i[t]=x):(x.id=d.id,x.object=d,x.geometry=h,x.material=u,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=p),t++,x}function c(d,h,u,_,g,p,x){x.reversedDepth===!0&&(g=-g);let v=a(d,h,u,_,g,p);u.transmission>0?n.push(v):u.transparent===!0?s.push(v):e.push(v)}function l(d,h,u,_,g,p){let x=a(d,h,u,_,g,p);u.transmission>0?n.unshift(x):u.transparent===!0?s.unshift(x):e.unshift(x)}function f(d,h){e.length>1&&e.sort(d||p2),n.length>1&&n.sort(h||Hu),s.length>1&&s.sort(h||Hu)}function m(){for(let d=t,h=i.length;d<h;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:f}}function m2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wu,i.set(n,[o])):s>=r.length?(o=new Wu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function g2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Jt};break;case"SpotLight":e={position:new k,direction:new k,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function _2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var x2=0;function y2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v2(i){let t=new g2,e=_2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new we,o=new we;function a(l){let f=0,m=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let h=0,u=0,_=0,g=0,p=0,x=0,v=0,M=0,b=0,S=0,y=0,T=0,P=0,R=0;l.sort(y2);for(let U=0,O=l.length;U<O;U++){let w=l[U],D=w.color,F=w.intensity,B=w.distance,K=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Ii?K=w.shadow.map.texture:K=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)f+=D.r*F,m+=D.g*F,d+=D.b*F;else if(w.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(w.sh.coefficients[X],F);R++}else if(w.isSunLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let H=w.shadow,W=e.get(w);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[u]=W,n.sunShadowMap[u]=K;let ft=H.getViewportCount();for(let It=0;It<ft;It++)n.sunShadowMatrix[_+It]=H.getMatrix(It),n.sunShadowCascade[_+It]=H._cascadeData[It];_+=ft,u++}n.sun[h]=X,h++}else if(w.isDirectionalLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let H=w.shadow,W=e.get(w);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=w.shadow.matrix,b++}n.directional[g]=X,g++}else if(w.isSpotLight){let X=t.get(w);X.position.setFromMatrixPosition(w.matrixWorld),X.color.copy(D).multiplyScalar(F),X.distance=B,X.coneCos=Math.cos(w.angle),X.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),X.decay=w.decay,n.spot[x]=X;let H=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,H.updateMatrices(w),w.castShadow&&P++),n.spotLightMatrix[x]=H.matrix,w.castShadow){let W=e.get(w);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=K,y++}x++}else if(w.isRectAreaLight){let X=t.get(w);X.color.copy(D).multiplyScalar(F),X.halfWidth.set(w.width*.5,0,0),X.halfHeight.set(0,w.height*.5,0),n.rectArea[v]=X,v++}else if(w.isPointLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),X.distance=w.distance,X.decay=w.decay,w.castShadow){let H=w.shadow,W=e.get(w);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=w.shadow.matrix,S++}n.point[p]=X,p++}else if(w.isHemisphereLight){let X=t.get(w);X.skyColor.copy(w.color).multiplyScalar(F),X.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[M]=X,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=d;let I=n.hash;(I.sunLength!==h||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==v||I.hemiLength!==M||I.numSunShadows!==u||I.numDirectionalShadows!==b||I.numPointShadows!==S||I.numSpotShadows!==y||I.numSpotMaps!==T||I.numLightProbes!==R)&&(n.sun.length=h,n.directional.length=g,n.spot.length=x,n.rectArea.length=v,n.point.length=p,n.hemi.length=M,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,I.sunLength=h,I.directionalLength=g,I.pointLength=p,I.spotLength=x,I.rectAreaLength=v,I.hemiLength=M,I.numSunShadows=u,I.numDirectionalShadows=b,I.numPointShadows=S,I.numSpotShadows=y,I.numSpotMaps=T,I.numLightProbes=R,n.version=x2++)}function c(l,f){let m=0,d=0,h=0,u=0,_=0,g=0,p=f.matrixWorldInverse;for(let x=0,v=l.length;x<v;x++){let M=l[x];if(M.isSunLight){let b=n.sun[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),m++}else if(M.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(M.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function Xu(i){let t=new v2(i),e=[],n=[],s=[];function r(m){f.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function c(){t.setup(e),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function l(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function M2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xu(i),t.set(s,[a])):r>=o.length?(a=new Xu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var S2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b2=`uniform sampler2D shadow_pass;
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
}`,T2=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],w2=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],qu=new we,Or=new k,mc=new k;function E2(i,t,e){let n=new bi,s=new at,r=new at,o=new De,a=new Go,c=new Vo,l={},f=e.maxTextureSize,m={[Pi]:nn,[nn]:Pi,[Ce]:Ce},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:S2,fragmentShader:b2}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let u=new be;u.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new en(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vi;let p=this.type;this.render=function(S,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Uh&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vi);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Hi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==this.type;O&&y.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(D=>D.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,D=S.length;w<D;w++){let F=S[w],B=F.shadow;if(B===void 0){Yt("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ps){if(F.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Tn(s.x,s.y,{format:Ii,type:kn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new oi(s.x,s.y,Dn),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=si,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e}else F.isPointLight?(B.map=new zr(s.x),B.map.depthTexture=new ur(s.x,zn)):(B.map=new Tn(s.x,s.y),B.map.depthTexture=new oi(s.x,s.y,zn)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=si,this.type===Vi?(B.map.depthTexture.compareFunction=X?nc:ec,B.map.depthTexture.minFilter=dn,B.map.depthTexture.magFilter=dn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let H=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,T);let W=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let ft=0;ft<H;ft++){let It=B.getCamera(ft);if(F.isPointLight){let Z=B.camera,ct=B.matrix,Ct=F.distance||Z.far;Ct!==Z.far&&(Z.far=Ct,Z.updateProjectionMatrix()),Or.setFromMatrixPosition(F.matrixWorld),Z.position.copy(Or),mc.copy(Z.position),mc.add(T2[ft]),Z.up.copy(w2[ft]),Z.lookAt(mc),Z.updateMatrixWorld(),ct.makeTranslation(-Or.x,-Or.y,-Or.z),qu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(qu,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(ft);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(o)}n=B.getFrustum(ft),M(y,T,It,F,W,this.type)}B.isPointLightShadow!==!0&&this.type===Ps&&x(B,T),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,I)};function x(S,y){let T=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new Tn(s.x,s.y,{format:Ii,type:kn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,T,d,_,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,T,h,_,null)}function v(S,y,T,P){let R=null,I=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=T.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=R.uuid,O=y.uuid,w=l[U];w===void 0&&(w={},l[U]=w);let D=w[O];D===void 0&&(D=R.clone(),w[O]=D,y.addEventListener("dispose",b)),R=D}if(R.visible=y.visible,R.wireframe=y.wireframe,P===Ps?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:m[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=T}return R}function M(S,y,T,P,R,I){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Ps)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let w=t.update(S),D=S.material;if(Array.isArray(D)){let F=w.groups;for(let B=0,K=F.length;B<K;B++){let X=F[B],H=D[X.materialIndex];if(H&&H.visible){let W=v(S,H,P,I);S.onBeforeShadow(i,S,y,T,w,W,X),i.renderBufferDirect(T,null,w,W,S,X),S.onAfterShadow(i,S,y,T,w,W,X)}}}else if(D.visible){let F=v(S,D,P,I);S.onBeforeShadow(i,S,y,T,w,F,null),i.renderBufferDirect(T,null,w,F,S,null),S.onAfterShadow(i,S,y,T,w,F,null)}}let O=S.children;for(let w=0,D=O.length;w<D;w++)M(O[w],y,T,P,R,I)}function b(S){S.target.removeEventListener("dispose",b);for(let T in l){let P=l[T],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function A2(i,t){function e(){let z=!1,it=new De,tt=null,vt=new De(0,0,0,0);return{setMask:function(dt){tt!==dt&&!z&&(i.colorMask(dt,dt,dt,dt),tt=dt)},setLocked:function(dt){z=dt},setClear:function(dt,_t,Gt,oe,ut){ut===!0&&(dt*=oe,_t*=oe,Gt*=oe),it.set(dt,_t,Gt,oe),vt.equals(it)===!1&&(i.clearColor(dt,_t,Gt,oe),vt.copy(it))},reset:function(){z=!1,tt=null,vt.set(-1,0,0,0)}}}function n(){let z=!1,it=!1,tt=null,vt=null,dt=null;return{setReversed:function(_t){if(it!==_t){let Gt=t.get("EXT_clip_control");_t?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),it=_t;let oe=dt;dt=null,this.setClear(oe)}},getReversed:function(){return it},setTest:function(_t){_t?xt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(_t){tt!==_t&&!z&&(i.depthMask(_t),tt=_t)},setFunc:function(_t){if(it&&(_t=mu[_t]),vt!==_t){switch(_t){case So:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=_t}},setLocked:function(_t){z=_t},setClear:function(_t){dt!==_t&&(dt=_t,it&&(_t=1-_t),i.clearDepth(_t))},reset:function(){z=!1,tt=null,vt=null,dt=null,it=!1}}}function s(){let z=!1,it=null,tt=null,vt=null,dt=null,_t=null,Gt=null,oe=null,ut=null;return{setTest:function(Wt){z||(Wt?xt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Wt){it!==Wt&&!z&&(i.stencilMask(Wt),it=Wt)},setFunc:function(Wt,se,Et){(tt!==Wt||vt!==se||dt!==Et)&&(i.stencilFunc(Wt,se,Et),tt=Wt,vt=se,dt=Et)},setOp:function(Wt,se,Et){(_t!==Wt||Gt!==se||oe!==Et)&&(i.stencilOp(Wt,se,Et),_t=Wt,Gt=se,oe=Et)},setLocked:function(Wt){z=Wt},setClear:function(Wt){ut!==Wt&&(i.clearStencil(Wt),ut=Wt)},reset:function(){z=!1,it=null,tt=null,vt=null,dt=null,_t=null,Gt=null,oe=null,ut=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,f={},m={},d={},h=new WeakMap,u=[],_=null,g=!1,p=null,x=null,v=null,M=null,b=null,S=null,y=null,T=new Jt(0,0,0),P=0,R=!1,I=null,U=null,O=null,w=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=K>=2);let H=null,W={},ft=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Z=new De().fromArray(ft),ct=new De().fromArray(It);function Ct(z,it,tt,vt){let dt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(z,_t),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<tt;Gt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(it+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return _t}let Bt={};Bt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(fs),Pt(!1),St(Ul),xt(i.CULL_FACE),mt(Hi);function xt(z){f[z]!==!0&&(i.enable(z),f[z]=!0)}function zt(z){f[z]!==!1&&(i.disable(z),f[z]=!1)}function xe(z,it){return d[z]!==it?(i.bindFramebuffer(z,it),d[z]=it,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Xt(z,it){let tt=u,vt=!1;if(z){tt=h.get(it),tt===void 0&&(tt=[],h.set(it,tt));let dt=z.textures;if(tt.length!==dt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Gt=dt.length;_t<Gt;_t++)tt[_t]=i.COLOR_ATTACHMENT0+_t;tt.length=dt.length,vt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(tt)}function ie(z){return _!==z?(i.useProgram(z),_=z,!0):!1}let te={[Wi]:i.FUNC_ADD,[Oh]:i.FUNC_SUBTRACT,[Bh]:i.FUNC_REVERSE_SUBTRACT};te[zh]=i.MIN,te[kh]=i.MAX;let rt={[Gh]:i.ZERO,[Vh]:i.ONE,[Hh]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[Jh]:i.SRC_ALPHA_SATURATE,[Yh]:i.DST_COLOR,[Xh]:i.DST_ALPHA,[Wh]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[Zh]:i.ONE_MINUS_DST_COLOR,[qh]:i.ONE_MINUS_DST_ALPHA,[Kh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(z,it,tt,vt,dt,_t,Gt,oe,ut,Wt){if(z===Hi){g===!0&&(zt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),z!==Fh){if(z!==p||Wt!==R){if((x!==Wi||b!==Wi)&&(i.blendEquation(i.FUNC_ADD),x=Wi,b=Wi),Wt)switch(z){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",z);break}else switch(z){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",z);break}v=null,M=null,S=null,y=null,T.set(0,0,0),P=0,p=z,R=Wt}return}dt=dt||it,_t=_t||tt,Gt=Gt||vt,(it!==x||dt!==b)&&(i.blendEquationSeparate(te[it],te[dt]),x=it,b=dt),(tt!==v||vt!==M||_t!==S||Gt!==y)&&(i.blendFuncSeparate(rt[tt],rt[vt],rt[_t],rt[Gt]),v=tt,M=vt,S=_t,y=Gt),(oe.equals(T)===!1||ut!==P)&&(i.blendColor(oe.r,oe.g,oe.b,ut),T.copy(oe),P=ut),p=z,R=!1}function pt(z,it){z.side===Ce?zt(i.CULL_FACE):xt(i.CULL_FACE);let tt=z.side===nn;it&&(tt=!tt),Pt(tt),z.blending===Is&&z.transparent===!1?mt(Hi):mt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let vt=z.stencilWrite;a.setTest(vt),vt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),kt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function St(z){z!==Dh?(xt(i.CULL_FACE),z!==U&&(z===Ul?i.cullFace(i.BACK):z===Nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),U=z}function ne(z){z!==O&&(B&&i.lineWidth(z),O=z)}function kt(z,it,tt){z?(xt(i.POLYGON_OFFSET_FILL),(w!==it||D!==tt)&&(w=it,D=tt,o.getReversed()&&(it=-it,tt=-tt),i.polygonOffset(it,tt))):zt(i.POLYGON_OFFSET_FILL)}function ce(z){z?xt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function he(z){z===void 0&&(z=i.TEXTURE0+F-1),H!==z&&(i.activeTexture(z),H=z)}function ye(z,it,tt){tt===void 0&&(H===null?tt=i.TEXTURE0+F-1:tt=H);let vt=W[tt];vt===void 0&&(vt={type:void 0,texture:void 0},W[tt]=vt),(vt.type!==z||vt.texture!==it)&&(H!==tt&&(i.activeTexture(tt),H=tt),i.bindTexture(z,it||Bt[z]),vt.type=z,vt.texture=it)}function V(){let z=W[H];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ke(){try{i.compressedTexImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function bt(){try{i.texSubImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function jt(){try{i.texStorage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function N(){try{i.texStorage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function A(){try{i.texImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function Y(){try{i.texImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function ht(z){return m[z]!==void 0?m[z]:i.getParameter(z)}function ot(z,it){m[z]!==it&&(i.pixelStorei(z,it),m[z]=it)}function gt(z){Z.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Z.copy(z))}function Tt(z){ct.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ct.copy(z))}function et(z,it){let tt=l.get(it);tt===void 0&&(tt=new WeakMap,l.set(it,tt));let vt=tt.get(z);vt===void 0&&(vt=i.getUniformBlockIndex(it,z.name),i.uniformBlockBinding(it,vt,vt),tt.set(z,vt))}function nt(z,it,tt){let dt=l.get(it).get(z);c[dt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,tt),c[dt]=tt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},H=null,W={},d={},c={},h=new WeakMap,u=[],_=null,g=!1,p=null,x=null,v=null,M=null,b=null,S=null,y=null,T=new Jt(0,0,0),P=0,R=!1,I=null,U=null,O=null,w=null,D=null,Z.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:zt,bindFramebuffer:xe,drawBuffers:Xt,useProgram:ie,setBlending:mt,setMaterial:pt,setFlipSided:Pt,setCullFace:St,setLineWidth:ne,setPolygonOffset:kt,setScissorTest:ce,activeTexture:he,bindTexture:ye,unbindTexture:V,compressedTexImage2D:ke,compressedTexImage3D:le,texImage2D:A,texImage3D:Y,pixelStorei:ot,getParameter:ht,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:jt,texStorage3D:N,texSubImage2D:Ee,texSubImage3D:bt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:qt,scissor:gt,viewport:Tt,reset:yt}}function R2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,f=new WeakMap,m=new Set,d,h=new WeakMap,u=new Set,_=new FinalizationRegistry(N=>u.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,A){return g?new OffscreenCanvas(N,A):ps("canvas")}function x(N,A,Y){let ht=1,ot=jt(N);if((ot.width>Y||ot.height>Y)&&(ht=Y/Math.max(ot.width,ot.height)),ht<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let gt=Math.floor(ht*ot.width),Tt=Math.floor(ht*ot.height);d===void 0&&(d=p(gt,Tt));let et=A?p(gt,Tt):d;return et.width=gt,et.height=Tt,et.getContext("2d").drawImage(N,0,0,gt,Tt),Yt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+gt+"x"+Tt+")."),et}else return"data"in N&&Yt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),N;return N}function v(N){return N.generateMipmaps}function M(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,A,Y,ht,ot,gt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Tt;ht&&(Tt=t.get("EXT_texture_norm16"),Tt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===i.RED&&(Y===i.FLOAT&&(et=i.R32F),Y===i.HALF_FLOAT&&(et=i.R16F),Y===i.UNSIGNED_BYTE&&(et=i.R8),Y===i.UNSIGNED_SHORT&&Tt&&(et=Tt.R16_EXT),Y===i.SHORT&&Tt&&(et=Tt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.R8UI),Y===i.UNSIGNED_SHORT&&(et=i.R16UI),Y===i.UNSIGNED_INT&&(et=i.R32UI),Y===i.BYTE&&(et=i.R8I),Y===i.SHORT&&(et=i.R16I),Y===i.INT&&(et=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(et=i.RG32F),Y===i.HALF_FLOAT&&(et=i.RG16F),Y===i.UNSIGNED_BYTE&&(et=i.RG8),Y===i.UNSIGNED_SHORT&&Tt&&(et=Tt.RG16_EXT),Y===i.SHORT&&Tt&&(et=Tt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RG8UI),Y===i.UNSIGNED_SHORT&&(et=i.RG16UI),Y===i.UNSIGNED_INT&&(et=i.RG32UI),Y===i.BYTE&&(et=i.RG8I),Y===i.SHORT&&(et=i.RG16I),Y===i.INT&&(et=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Y===i.UNSIGNED_INT&&(et=i.RGB32UI),Y===i.BYTE&&(et=i.RGB8I),Y===i.SHORT&&(et=i.RGB16I),Y===i.INT&&(et=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Y===i.UNSIGNED_INT&&(et=i.RGBA32UI),Y===i.BYTE&&(et=i.RGBA8I),Y===i.SHORT&&(et=i.RGBA16I),Y===i.INT&&(et=i.RGBA32I)),A===i.RGB&&(Y===i.UNSIGNED_SHORT&&Tt&&(et=Tt.RGB16_EXT),Y===i.SHORT&&Tt&&(et=Tt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),A===i.RGBA){let nt=gt?er:de.getTransfer(ot);Y===i.FLOAT&&(et=i.RGBA32F),Y===i.HALF_FLOAT&&(et=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(et=nt===Se?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Tt&&(et=Tt.RGBA16_EXT),Y===i.SHORT&&Tt&&(et=Tt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(N,A){let Y;return N?A===null||A===zn||A===qi?Y=i.DEPTH24_STENCIL8:A===Dn?Y=i.DEPTH32F_STENCIL8:A===Ds&&(Y=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zn||A===qi?Y=i.DEPTH_COMPONENT24:A===Dn?Y=i.DEPTH_COMPONENT32F:A===Ds&&(Y=i.DEPTH_COMPONENT16),Y}function T(N,A){return v(N)===!0||N.isFramebufferTexture&&N.minFilter!==$e&&N.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function P(N){let A=new WeakRef(N);n.get(N).__ref=A,u.add(A),_.register(N,A,A)}function R(N){let A=n.get(N).__ref;A!==void 0&&(u.delete(A),_.unregister(A))}function I(N){O(N.target)}function U(N){w(N.target)}function O(N){N.removeEventListener("dispose",I),R(N),F(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&m.delete(N)}function w(N){N.removeEventListener("dispose",U),R(N),K(N)}function D(){for(let N of u){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?w(A):O(A))}u.clear(),m.clear()}function F(N){let A=n.get(N);if(A.__webglInit===void 0)return;let Y=N.source,ht=h.get(Y);if(ht){let ot=ht[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&B(N),Object.keys(ht).length===0&&h.delete(Y)}n.remove(N)}function B(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let Y=N.source,ht=h.get(Y);delete ht[A.__cacheKey],o.memory.textures--}function K(N){let A=n.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Y=N.depthTexture;if(Y&&Y.renderTarget===N&&O(Y),N.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(A.__webglFramebuffer[ot]))for(let gt=0;gt<A.__webglFramebuffer[ot].length;gt++)i.deleteFramebuffer(A.__webglFramebuffer[ot][gt]);else i.deleteFramebuffer(A.__webglFramebuffer[ot]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let ot=0;ot<A.__webglFramebuffer.length;ot++)i.deleteFramebuffer(A.__webglFramebuffer[ot]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ot=0;ot<A.__webglColorRenderbuffer.length;ot++)A.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ot]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ht=N.textures;for(let ot=0,gt=ht.length;ot<gt;ot++){let Tt=n.get(ht[ot]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(ht[ot])}n.remove(N)}let X=0;function H(){X=0}function W(){return X}function ft(N){X=N}function It(){let N=X;return N>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,N}function Z(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function ct(N,A){let Y=n.get(N);if(N.isVideoTexture&&Oe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let ht=N.image;if(ht===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(Y,N,A);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function Ct(N,A){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){pt(Y,N,A);return}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function Bt(N,A){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){pt(Y,N,A);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function xt(N,A){let Y=n.get(N);if(N.version>0&&Y.__version!==N.version){Pt(Y,N,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let zt={[ki]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},xe={[$e]:i.NEAREST,[nu]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Xt={[ou]:i.NEVER,[ic]:i.ALWAYS,[au]:i.LESS,[ec]:i.LEQUAL,[lu]:i.EQUAL,[nc]:i.GEQUAL,[cu]:i.GREATER,[hu]:i.NOTEQUAL};function ie(N,A){if(A.type===Dn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===dn||A.magFilter===ia||A.magFilter===Pr||A.magFilter===li||A.minFilter===dn||A.minFilter===ia||A.minFilter===Pr||A.minFilter===li)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,zt[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,zt[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,zt[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,xe[A.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,xe[A.minFilter]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Xt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$e||A.minFilter!==Pr&&A.minFilter!==li||A.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function te(N,A){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",I),P(A));let ht=A.source,ot=h.get(ht);ot===void 0&&(ot={},h.set(ht,ot));let gt=Z(A);if(gt!==N.__cacheKey){ot[gt]===void 0&&(ot[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ot[gt].usedTimes++;let Tt=ot[N.__cacheKey];Tt!==void 0&&(ot[N.__cacheKey].usedTimes--,Tt.usedTimes===0&&B(A)),N.__cacheKey=gt,N.__webglTexture=ot[gt].texture}return Y}function rt(N,A,Y){return Math.floor(Math.floor(N/Y)/A)}function mt(N,A,Y,ht){let gt=N.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Y,ht,A.data);else{gt.sort((z,it)=>z.start-it.start);let Tt=0;for(let z=1;z<gt.length;z++){let it=gt[Tt],tt=gt[z],vt=it.start+it.count,dt=rt(tt.start,A.width,4),_t=rt(it.start,A.width,4);tt.start<=vt+1&&dt===_t&&rt(tt.start+tt.count-1,A.width,4)===dt?it.count=Math.max(it.count,tt.start+tt.count-it.start):(++Tt,gt[Tt]=tt)}gt.length=Tt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let z=0,it=gt.length;z<it;z++){let tt=gt[z],vt=Math.floor(tt.start/4),dt=Math.ceil(tt.count/4),_t=vt%A.width,Gt=Math.floor(vt/A.width),oe=dt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Gt,oe,ut,Y,ht,A.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function pt(N,A,Y){let ht=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ht=i.TEXTURE_3D);let ot=te(N,A),gt=A.source;e.bindTexture(ht,N.__webglTexture,i.TEXTURE0+Y);let Tt=n.get(gt);if(gt.version!==Tt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ut=de.getPrimaries(de.workingColorSpace),Wt=A.colorSpace===hi?null:de.getPrimaries(A.colorSpace),se=A.colorSpace===hi||ut===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let nt=x(A.image,!1,s.maxTextureSize);nt=qt(A,nt);let yt=r.convert(A.format,A.colorSpace),z=r.convert(A.type),it=S(A.internalFormat,yt,z,A.normalized,A.colorSpace,A.isVideoTexture);ie(ht,A);let tt,vt=A.mipmaps,dt=A.isVideoTexture!==!0,_t=Tt.__version===void 0||ot===!0,Gt=gt.dataReady,oe=T(A,nt);if(A.isDepthTexture)it=y(A.format===ci,A.type),_t&&(dt?e.texStorage2D(i.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,yt,z,null));else if(A.isDataTexture)if(vt.length>0){dt&&_t&&e.texStorage2D(i.TEXTURE_2D,oe,it,vt[0].width,vt[0].height);for(let ut=0,Wt=vt.length;ut<Wt;ut++)tt=vt[ut],dt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,yt,z,tt.data):e.texImage2D(i.TEXTURE_2D,ut,it,tt.width,tt.height,0,yt,z,tt.data);A.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(i.TEXTURE_2D,oe,it,nt.width,nt.height),Gt&&mt(A,nt,yt,z)):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,yt,z,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,it,vt[0].width,vt[0].height,nt.depth);for(let ut=0,Wt=vt.length;ut<Wt;ut++)if(tt=vt[ut],A.format!==Gn)if(yt!==null)if(dt){if(Gt)if(A.layerUpdates.size>0){let se=dc(tt.width,tt.height,A.format,A.type);for(let Et of A.layerUpdates){let Te=tt.data.subarray(Et*se/tt.data.BYTES_PER_ELEMENT,(Et+1)*se/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Et,tt.width,tt.height,1,yt,Te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,nt.depth,yt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,it,tt.width,tt.height,nt.depth,0,tt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,nt.depth,yt,z,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,it,tt.width,tt.height,nt.depth,0,yt,z,tt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(i.TEXTURE_2D,oe,it,vt[0].width,vt[0].height);for(let ut=0,Wt=vt.length;ut<Wt;ut++)tt=vt[ut],A.format!==Gn?yt!==null?dt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,yt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,it,tt.width,tt.height,0,tt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,yt,z,tt.data):e.texImage2D(i.TEXTURE_2D,ut,it,tt.width,tt.height,0,yt,z,tt.data)}else if(A.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,it,nt.width,nt.height,nt.depth),Gt)if(A.layerUpdates.size>0){let ut=dc(nt.width,nt.height,A.format,A.type);for(let Wt of A.layerUpdates){let se=nt.data.subarray(Wt*ut/nt.data.BYTES_PER_ELEMENT,(Wt+1)*ut/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,nt.width,nt.height,1,yt,z,se)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,yt,z,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,yt,z,nt.data);else if(A.isData3DTexture)dt?(_t&&e.texStorage3D(i.TEXTURE_3D,oe,it,nt.width,nt.height,nt.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,yt,z,nt.data)):e.texImage3D(i.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,yt,z,nt.data);else if(A.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(i.TEXTURE_2D,oe,it,nt.width,nt.height);else{let ut=nt.width,Wt=nt.height;for(let se=0;se<oe;se++)e.texImage2D(i.TEXTURE_2D,se,it,ut,Wt,0,yt,z,null),ut>>=1,Wt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),nt.parentNode!==ut){ut.appendChild(nt),m.add(A),ut.onpaint=Wt=>{let se=Wt.changedElements;for(let Et of m)se.includes(Et.image)&&(Et.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let se=i.RGBA,Et=i.RGBA,Te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,Et,Te,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(dt&&_t){let ut=jt(vt[0]);e.texStorage2D(i.TEXTURE_2D,oe,it,ut.width,ut.height)}for(let ut=0,Wt=vt.length;ut<Wt;ut++)tt=vt[ut],dt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,yt,z,tt):e.texImage2D(i.TEXTURE_2D,ut,it,yt,z,tt);A.generateMipmaps=!1}else if(dt){if(_t){let ut=jt(nt);e.texStorage2D(i.TEXTURE_2D,oe,it,ut.width,ut.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,z,nt)}else e.texImage2D(i.TEXTURE_2D,0,it,yt,z,nt);v(A)&&A.mipmapsAutoUpdate===!0&&M(ht),Tt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Pt(N,A,Y){if(A.image.length!==6)return;let ht=te(N,A),ot=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Y);let gt=n.get(ot);if(ot.version!==gt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);let Tt=de.getPrimaries(de.workingColorSpace),et=A.colorSpace===hi?null:de.getPrimaries(A.colorSpace),nt=A.colorSpace===hi||Tt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let yt=A.isCompressedTexture||A.image[0].isCompressedTexture,z=A.image[0]&&A.image[0].isDataTexture,it=[];for(let Et=0;Et<6;Et++)!yt&&!z?it[Et]=x(A.image[Et],!0,s.maxCubemapSize):it[Et]=z?A.image[Et].image:A.image[Et],it[Et]=qt(A,it[Et]);let tt=it[0],vt=r.convert(A.format,A.colorSpace),dt=r.convert(A.type),_t=S(A.internalFormat,vt,dt,A.normalized,A.colorSpace),Gt=A.isVideoTexture!==!0,oe=gt.__version===void 0||ht===!0,ut=ot.dataReady,Wt=T(A,tt);ie(i.TEXTURE_CUBE_MAP,A);let se;if(A.isDepthTexture){if(_t=y(A.format===ci,A.type),oe)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,tt.width,tt.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,tt.width,tt.height,0,vt,dt,null)}else if(yt){Gt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,_t,tt.width,tt.height);for(let Et=0;Et<6;Et++){se=it[Et].mipmaps;for(let Te=0;Te<se.length;Te++){let Ze=se[Te];A.format!==Gn?vt!==null?Gt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te,0,0,Ze.width,Ze.height,vt,Ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te,_t,Ze.width,Ze.height,0,Ze.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te,0,0,Ze.width,Ze.height,vt,dt,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te,_t,Ze.width,Ze.height,0,vt,dt,Ze.data)}}}else{if(se=A.mipmaps,Gt&&oe){se.length>0&&Wt++;let Et=jt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,_t,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(z){Gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,it[Et].width,it[Et].height,vt,dt,it[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,it[Et].width,it[Et].height,0,vt,dt,it[Et].data);for(let Te=0;Te<se.length;Te++){let di=se[Te].image[Et].image;Gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te+1,0,0,di.width,di.height,vt,dt,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te+1,_t,di.width,di.height,0,vt,dt,di.data)}}else{Gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,vt,dt,it[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,vt,dt,it[Et]);for(let Te=0;Te<se.length;Te++){let Ze=se[Te];Gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te+1,0,0,vt,dt,Ze.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Te+1,_t,vt,dt,Ze.image[Et])}}}v(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=ot.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function St(N,A,Y,ht,ot,gt){let Tt=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),nt=S(Y.internalFormat,Tt,et,Y.normalized,Y.colorSpace),yt=n.get(A),z=n.get(Y);if(z.__renderTarget=A,!yt.__hasExternalTextures){let it=Math.max(1,A.width>>gt),tt=Math.max(1,A.height>>gt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,gt,nt,it,tt,A.depth,0,Tt,et,null):e.texImage2D(ot,gt,nt,it,tt,0,Tt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),bt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ot,z.__webglTexture,0,Ee(A)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ot,z.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(N,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let ht=A.depthTexture,ot=ht&&ht.isDepthTexture?ht.type:null,gt=y(A.stencilBuffer,ot),Tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(A),gt,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(A),gt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,gt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,N)}else{let ht=A.textures;for(let ot=0;ot<ht.length;ot++){let gt=ht[ot],Tt=r.convert(gt.format,gt.colorSpace),et=r.convert(gt.type),nt=S(gt.internalFormat,Tt,et,gt.normalized,gt.colorSpace);bt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(A),nt,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(A),nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,nt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(N,A,Y){let ht=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(A.depthTexture);ot.__renderTarget=A;let gt=ht?A.depthTexture.image[0]:A.depthTexture.image;(!ot.__webglTexture||gt.width!==A.width||gt.height!==A.height)&&(gt.width=A.width,gt.height=A.height,A.depthTexture.needsUpdate=!0),ht?xt(A.depthTexture,0):ct(A.depthTexture,0);let Tt=ot.__webglTexture,et=Ee(A),nt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,yt=A.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===si)bt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,nt,Tt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,yt,nt,Tt,0);else if(A.depthTexture.format===ci)bt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,nt,Tt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,yt,nt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(N){let A=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let ht=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ht){let ot=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ht.removeEventListener("dispose",ot)};ht.addEventListener("dispose",ot),A.__depthDisposeCallback=ot}A.__boundDepthTexture=ht}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let ht=0;ht<6;ht++)kt(A.__webglFramebuffer[ht],N,ht);else N.texture.mipmaps.length>0?kt(A.__webglFramebuffer[0],N,0):kt(A.__webglFramebuffer,N,0);else if(Y){A.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ht]),A.__webglDepthbuffer[ht]===void 0)A.__webglDepthbuffer[ht]=i.createRenderbuffer(),ne(A.__webglDepthbuffer[ht],N,!1);else{let ot=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,gt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ne(A.__webglDepthbuffer,N,!1);else{let ot=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(N,A,Y){let ht=n.get(N);A!==void 0&&St(ht.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ce(N)}function ye(N){let A=N.texture,Y=n.get(N),ht=n.get(A);N.addEventListener("dispose",U),P(N);let ot=N.textures,gt=N.isWebGLCubeRenderTarget===!0,Tt=ot.length>1;if(Tt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=A.version,o.memory.textures++),gt){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let nt=0;nt<A.mipmaps.length;nt++)Y.__webglFramebuffer[et][nt]=i.createFramebuffer()}else Y.__webglFramebuffer[et]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)Y.__webglFramebuffer[et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let et=0,nt=ot.length;et<nt;et++){let yt=n.get(ot[et]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&bt(N)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<ot.length;et++){let nt=ot[et];Y.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let yt=r.convert(nt.format,nt.colorSpace),z=r.convert(nt.type),it=S(nt.internalFormat,yt,z,nt.normalized,nt.colorSpace,N.isXRRenderTarget===!0),tt=Ee(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,it,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(Y.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),ie(i.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)St(Y.__webglFramebuffer[et][nt],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else St(Y.__webglFramebuffer[et],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);v(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let et=0,nt=ot.length;et<nt;et++){let yt=ot[et],z=n.get(yt),it=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(it=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,z.__webglTexture),ie(it,yt),St(Y.__webglFramebuffer,N,yt,i.COLOR_ATTACHMENT0+et,it,0),v(yt)&&M(it)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(et=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),ie(et,A),A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)St(Y.__webglFramebuffer[nt],N,A,i.COLOR_ATTACHMENT0,et,nt);else St(Y.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,et,0);v(A)?M(et):A.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ce(N)}function V(N){let A=N.textures;for(let Y=0,ht=A.length;Y<ht;Y++){let ot=A[Y];if(v(ot)&&ot.mipmapsAutoUpdate===!0){let gt=b(N),Tt=n.get(ot).__webglTexture;e.bindTexture(gt,Tt),M(gt),e.unbindTexture()}}}let ke=[];function le(N){if(N.samples>0){if(bt(N)===!1){let A=N.textures,Y=N.width,ht=N.height,ot=i.COLOR_BUFFER_BIT,gt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(N),et=A.length>1;if(et)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let z=n.get(A[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,Y,ht,0,0,Y,ht,ot,i.NEAREST),c===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+yt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ke.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let z=n.get(A[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ee(N){return Math.min(s.maxSamples,N.samples)}function bt(N){let A=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Oe(N){let A=o.render.frame;f.get(N)!==A&&(f.set(N,A),N.update())}function qt(N,A){let Y=N.colorSpace,ht=N.format,ot=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==tr&&Y!==hi&&(de.getTransfer(Y)===Se?(ht!==Gn||ot!==gn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",Y)),A}function jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=It,this.resetTextureUnits=H,this.getTextureUnits=W,this.setTextureUnits=ft,this.setTexture2D=ct,this.setTexture2DArray=Ct,this.setTexture3D=Bt,this.setTextureCube=xt,this.rebindTextures=he,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=St,this.useMultisampledRTT=bt,this.dispose=D}function C2(i,t){function e(n,s=hi){let r,o=de.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===Kl)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===sa)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===tc)return i.RGB;if(n===Gn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===aa)return i.RED;if(n===la)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===ca)return i.RG_INTEGER;if(n===ha)return i.RGBA_INTEGER;if(n===Ir||n===Lr||n===Dr||n===Nr)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===fa||n===da||n===pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===_a||n===xa||n===ya||n===Ur||n===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ma||n===ga)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_a)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xa)return r.COMPRESSED_R11_EAC;if(n===ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ma||n===Sa||n===ba||n===Ta||n===wa||n===Ea||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Na)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Fa||n===Oa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ua)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===za||n===Fr||n===ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var P2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I2=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:P2,fragmentShader:I2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new en(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,m=null,d=null,h=null,u=null,_=typeof XRWebGLBinding<"u",g=new Sc,p={},x=e.getContextAttributes(),v=null,M=null,b=[],S=[],y=new at,T=null,P=null,R=new fn;R.viewport=new De;let I=new fn;I.viewport=new De;let U=[R,I],O=new ta,w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=b[Z];return ct===void 0&&(ct=new xs,b[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=b[Z];return ct===void 0&&(ct=new xs,b[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=b[Z];return ct===void 0&&(ct=new xs,b[Z]=ct),ct.getHandSpace()};function F(Z){let ct=S.indexOf(Z.inputSource);if(ct===-1)return;let Ct=b[ct];Ct!==void 0&&(Ct.update(Z.inputSource,Z.frame,l||o),Ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<b.length;Z++){let ct=S[Z];ct!==null&&(S[Z]=null,b[Z].disconnect(ct))}w=null,D=null,g.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(v),h=null,d=null,m=null,s=null,M=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Bt=null,xt=null;x.depth&&(xt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=x.stencil?ci:si,Bt=x.stencil?qi:zn);let zt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Tn(d.textureWidth,d.textureHeight,{format:Gn,type:gn,depthTexture:new oi(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Tn(h.framebufferWidth,h.framebufferHeight,{format:Gn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Z){for(let ct=0;ct<Z.removed.length;ct++){let Ct=Z.removed[ct],Bt=S.indexOf(Ct);Bt>=0&&(S[Bt]=null,b[Bt].disconnect(Ct))}for(let ct=0;ct<Z.added.length;ct++){let Ct=Z.added[ct],Bt=S.indexOf(Ct);if(Bt===-1){for(let zt=0;zt<b.length;zt++)if(zt>=S.length){S.push(Ct),Bt=zt;break}else if(S[zt]===null){S[zt]=Ct,Bt=zt;break}if(Bt===-1)break}let xt=b[Bt];xt&&xt.connect(Ct)}}function X(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ct=Z.near,Ct=Z.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),O.near=I.near=R.near=ct,O.far=I.far=R.far=Ct,(w!==O.near||D!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),w=O.near,D=O.far),O.layers.mask=Z.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let Bt=Z.parent,xt=O.cameras;X(O,Bt);for(let zt=0;zt<xt.length;zt++)X(xt[zt],Bt);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),H(Z,O,Bt)};function H(Z,ct,Ct){Ct===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(Ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=gs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let W=null;function ft(Z,ct){if(f=ct.getViewerPose(l||o),u=ct,f!==null){let Ct=f.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let Bt=!1;Ct.length!==O.cameras.length&&(O.cameras.length=0,Bt=!0);for(let Xt=0;Xt<Ct.length;Xt++){let ie=Ct[Xt],te=null;if(h!==null)te=h.getViewport(ie);else{let mt=m.getViewSubImage(d,ie);te=mt.viewport,Xt===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let rt=U[Xt];rt===void 0&&(rt=new fn,rt.layers.enable(Xt),rt.viewport=new De,U[Xt]=rt),rt.matrix.fromArray(ie.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ie.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(te.x,te.y,te.width,te.height),Xt===0&&(O.matrix.copy(rt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Bt===!0&&O.cameras.push(rt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=n.getBinding();let Xt=m.getDepthInformation(Ct[0]);Xt&&Xt.isValid&&Xt.texture&&g.init(Xt,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),m=n.getBinding();for(let Xt=0;Xt<Ct.length;Xt++){let ie=Ct[Xt].camera;if(ie){let te=p[ie];te||(te=new fr,p[ie]=te);let rt=m.getCameraImage(ie);te.sourceTexture=rt}}}}for(let Ct=0;Ct<b.length;Ct++){let Bt=S[Ct],xt=b[Ct];Bt!==null&&xt!==void 0&&xt.update(Bt,ct,l||o)}W&&W(Z,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),u=null}let It=new Yu;It.setAnimationLoop(ft),this.setAnimationLoop=function(Z){W=Z},this.dispose=function(){}}},L2=new we,sf=new Qt;sf.set(-1,0,0,0,1,0,0,0,1);function D2(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,hc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,v,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),m(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),u(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),v=x.envMap,M=x.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(L2.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(sf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function m(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N2(i,t,e,n){let s={},r={};function o(x,v){let M=v.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,v){let M=s[x.id];M===void 0&&(u(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",g));let b=v.program;n.updateUBOMapping(x,b);let S=t.render.frame;r[x.id]!==S&&(l(x),r[x.id]=S)}function c(x){let v=i.createBuffer(),M=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(x){let v=s[x.id],M=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,y=M.length;S<y;S++){let T=M[S];if(Array.isArray(T))for(let P=0,R=T.length;P<R;P++)f(T[P],S,P,b);else f(T,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,v,M,b){if(d(x,v,M,b)===!0){let S=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let P=0;P<y.length;P++){let R=y[P],I=_(R,!0);m(R,x.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else m(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function m(x,v,M){typeof x=="number"||typeof x=="boolean"?v[M]=x:x.isMatrix3?(v[M]=x.elements[0],v[M+1]=x.elements[1],v[M+2]=x.elements[2],v[M+3]=0,v[M+4]=x.elements[3],v[M+5]=x.elements[4],v[M+6]=x.elements[5],v[M+7]=0,v[M+8]=x.elements[6],v[M+9]=x.elements[7],v[M+10]=x.elements[8],v[M+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-M),M):x.toArray(v,M)}function d(x,v,M,b){let S=x.value,y=v+"_"+M;if(Array.isArray(S)){b[y]===void 0&&(b[y]=[]);let T=b[y],P=!1;for(let R=0;R<S.length;R++)h(S[R],T,R)===!0&&(P=!0);return P}return h(S,b,y)}function h(x,v,M){if(v[M]===void 0)return typeof x=="number"||typeof x=="boolean"?v[M]=x:ArrayBuffer.isView(x)?v[M]=x.slice():v[M]=x.clone(),!0;{let b=v[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return v[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function u(x){let v=x.uniforms,M=0,b=16;for(let y=0,T=v.length;y<T;y++){let P=Array.isArray(v[y])?v[y]:[v[y]];for(let R=0,I=P.length;R<I;R++){let U=P[R],O=Array.isArray(U.value)?U.value:[U.value],w=Array.isArray(v[y])||Array.isArray(U.value),D=M;for(let B=0,K=O.length;B<K;B++){let X=O[B],H=_(X,w),W=M%b,ft=W%H.boundary,It=W+ft;M+=ft,It!==0&&b-It<H.storage&&(M+=b-It),B===0&&(D=M),M+=H.storage}let F=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new F((M-D)/Float32Array.BYTES_PER_ELEMENT),U.__offset=D}}let S=M%b;return S>0&&(M+=b-S),x.__size=M,x.__cache={},this}function _(x,v){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let v=x.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var U2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function F2(){return Zn===null&&(Zn=new ar(U2,16,16,Ii,kn),Zn.name="DFG_LUT",Zn.minFilter=dn,Zn.magFilter=dn,Zn.wrapS=Hn,Zn.wrapT=Hn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Wa=class{constructor(t={}){let{canvas:e=fu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:h=gn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let _=h,g=new Set([ha,ca,la]),p=new Set([gn,zn,Ds,qi,ra,oa]),x=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,S=null,y=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,O=null,w=null,D=null;this._outputColorSpace=ln;let F=0,B=0,K=null,X=-1,H=null,W=new De,ft=new De,It=null,Z=new Jt(0),ct=0,Ct=e.width,Bt=e.height,xt=1,zt=null,xe=null,Xt=new De(0,0,Ct,Bt),ie=new De(0,0,Ct,Bt),te=!1,rt=new bi,mt=new No,pt=!1,Pt=!1,St=new we,ne=new k,kt=new De,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ye(){return K===null?xt:1}let V=n;function ke(C,G){return e.getContext(C,G)}let le,Ee,bt,Oe,qt,jt,N,A,Y,ht,ot,gt,Tt,et,nt,yt,z,it,tt,vt,dt,_t,Gt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Et,!1),V===null){let G="webgl2";if(V=ke(G,C),V===null)throw ke(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(C){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),$t("WebGLRenderer: "+C.message),C}function oe(){le=new Yp(V),le.init(),dt=new C2(V,le),Ee=new Fp(V,le,t,dt),bt=new A2(V,le),Ee.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),O=V.createFramebuffer(),w=V.createFramebuffer(),D=V.createFramebuffer(),Oe=new Kp(V),qt=new d2,jt=new R2(V,le,bt,qt,Ee,dt,Oe),N=new qp(R),A=new jd(V),_t=new Np(V,A),Y=new Zp(V,A,Oe,_t),ht=new jp(V,Y,A,_t,Oe),it=new $p(V,Ee,jt),nt=new Op(qt),ot=new f2(R,N,le,Ee,_t,nt),gt=new D2(R,qt),Tt=new m2,et=new M2(le),z=new Dp(R,N,bt,ht,u,c),yt=new E2(R,ht,Ee),Gt=new N2(V,Oe,Ee,bt),tt=new Up(V,le,Oe),vt=new Jp(V,le,Oe),Oe.programs=ot.programs,R.capabilities=Ee,R.extensions=le,R.properties=qt,R.renderLists=Tt,R.shadowMap=yt,R.state=bt,R.info=Oe}_!==gn&&(P=new tm(_,e.width,e.height,a,s,r));let ut=new bc(R,V);this.xr=ut,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(C){C!==void 0&&(xt=C,this.setSize(Ct,Bt,!1))},this.getSize=function(C){return C.set(Ct,Bt)},this.setSize=function(C,G,$=!0){if(ut.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=C,Bt=G,e.width=Math.floor(C*xt),e.height=Math.floor(G*xt),$===!0&&(e.style.width=C+"px",e.style.height=G+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(Ct*xt,Bt*xt).floor()},this.setDrawingBufferSize=function(C,G,$){Ct=C,Bt=G,xt=$,e.width=Math.floor(C*$),e.height=Math.floor(G*$),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(_===gn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(Xt)},this.setViewport=function(C,G,$,q){C.isVector4?Xt.set(C.x,C.y,C.z,C.w):Xt.set(C,G,$,q),bt.viewport(W.copy(Xt).multiplyScalar(ye()).round())},this.getScissor=function(C){return C.copy(ie)},this.setScissor=function(C,G,$,q){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,G,$,q),bt.scissor(ft.copy(ie).multiplyScalar(ye()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){bt.setScissorTest(te=C)},this.setOpaqueSort=function(C){zt=C},this.setTransparentSort=function(C){xe=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,$=!0){let q=0;if(C){let J=!1;if(K!==null){let wt=K.texture.format;J=g.has(wt)}if(J){let wt=K.texture.type,Lt=p.has(wt),Mt=z.getClearColor(),Rt=z.getClearAlpha(),Ot=Mt.r,ee=Mt.g,ue=Mt.b;Lt?(x[0]=Ot,x[1]=ee,x[2]=ue,x[3]=Rt,V.clearBufferuiv(V.COLOR,0,x)):(v[0]=Ot,v[1]=ee,v[2]=ue,v[3]=Rt,V.clearBufferiv(V.COLOR,0,v))}else q|=V.COLOR_BUFFER_BIT}G&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),z.dispose(),Tt.dispose(),et.dispose(),jt.dispose(),qt.dispose(),N.dispose(),ht.dispose(),Y.dispose(),_t.dispose(),Gt.dispose(),ot.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Wc),ut.removeEventListener("sessionend",Xc),Di.stop()};function Wt(C){C.preventDefault(),rc("WebGLRenderer: Context Lost."),I=!0}function se(){rc("WebGLRenderer: Context Restored."),I=!1;let C=Oe.autoReset,G=yt.enabled,$=yt.autoUpdate,q=yt.needsUpdate,J=yt.type;oe(),Oe.autoReset=C,yt.enabled=G,yt.autoUpdate=$,yt.needsUpdate=q,yt.type=J}function Et(C){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Te(C){let G=C.target;G.removeEventListener("dispose",Te),Ze(G)}function Ze(C){di(C),qt.remove(C)}function di(C){let G=qt.get(C).programs;G!==void 0&&(G.forEach(function($){ot.releaseProgram($)}),C.isShaderMaterial&&ot.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,$,q,J,wt){G===null&&(G=ce);let Lt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Mt=vf(C,G,$,q,J);bt.setMaterial(q,Lt);let Rt=$.index,Ot=1;if(q.wireframe===!0){if(Rt=Y.getWireframeAttribute($),Rt===void 0)return;Ot=2}let ee=$.drawRange,ue=$.attributes.position,Dt=ee.start*Ot,fe=(ee.start+ee.count)*Ot;wt!==null&&(Dt=Math.max(Dt,wt.start*Ot),fe=Math.min(fe,(wt.start+wt.count)*Ot)),Rt!==null?(Dt=Math.max(Dt,0),fe=Math.min(fe,Rt.count)):ue!=null&&(Dt=Math.max(Dt,0),fe=Math.min(fe,ue.count));let Ge=fe-Dt;if(Ge<0||Ge===1/0)return;_t.setup(J,q,Mt,$,Rt);let Re,Ae=tt;if(Rt!==null&&(Re=A.get(Rt),Ae=vt,Ae.setIndex(Re)),J.isMesh)q.wireframe===!0?(bt.setLineWidth(q.wireframeLinewidth*ye()),Ae.setMode(V.LINES)):Ae.setMode(V.TRIANGLES);else if(J.isLine){let sn=q.linewidth;sn===void 0&&(sn=1),bt.setLineWidth(sn*ye()),J.isLineSegments?Ae.setMode(V.LINES):J.isLineLoop?Ae.setMode(V.LINE_LOOP):Ae.setMode(V.LINE_STRIP)}else J.isPoints?Ae.setMode(V.POINTS):J.isSprite&&Ae.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ae.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let sn=J._multiDrawStarts,Nt=J._multiDrawCounts,un=J._multiDrawCount,ve=Rt?A.get(Rt).bytesPerElement:1,Ni=qt.get(q).currentProgram.getUniforms();for(let rn=0;rn<un;rn++)Ni.setValue(V,"_gl_DrawID",rn),Ae.render(sn[rn]/ve,Nt[rn])}else if(J.isInstancedMesh)Ae.renderInstances(Dt,Ge,J.count);else if($.isInstancedBufferGeometry){let sn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,sn);Ae.renderInstances(Dt,Ge,Nt)}else Ae.render(Dt,Ge)};function Hc(C,G,$,q){U!==null&&C.isNodeMaterial&&U.setObject(q,C),pt===!0&&nt.setState(C,$,!1),C.transparent===!0&&C.side===Ce&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,ks(C,G,q),C.side=Pi,C.needsUpdate=!0,ks(C,G,q),C.side=Ce):ks(C,G,q)}this.compile=function(C,G,$=null){$===null&&($=C),U!==null&&U.renderStart(C,G,$),S=et.get($),S.init(G),T.push(S),$.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),C!==$&&C.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Pt=this.localClippingEnabled,pt=nt.init(this.clippingPlanes,Pt),pt===!0&&nt.setGlobalState(this.clippingPlanes,G),U!==null&&yt.render(S.state.shadowsArray,$,G);let q=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let wt=J.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){let Mt=wt[Lt];Hc(Mt,$,G,J),q.add(Mt)}else Hc(wt,$,G,J),q.add(wt)}),S=T.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(C,G,$=null){let q=this.compile(C,G,$);return new Promise(J=>{function wt(){if(q.forEach(function(Lt){let Rt=qt.get(Lt).currentProgram;(Rt===void 0||Rt.isReady())&&q.delete(Lt)}),q.size===0){J(C);return}setTimeout(wt,10)}le.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let tl=null;function xf(C){tl&&tl(C)}function Wc(){Di.stop()}function Xc(){Di.start()}let Di=new Yu;Di.setAnimationLoop(xf),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(C){tl=C,ut.setAnimationLoop(C),C===null?Di.stop():Di.start()},ut.addEventListener("sessionstart",Wc),ut.addEventListener("sessionend",Xc),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(C,G);let $=ut.enabled===!0&&ut.isPresenting===!0,q=P!==null&&(K===null||$)&&P.begin(R,K);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,G,K),S=et.get(C,T.length),S.init(G),S.state.textureUnits=jt.getTextureUnits(),T.push(S),St.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?mt.setFromArrayCamera(G):rt.setFromProjectionMatrix(St,Pn,G.reversedDepth),Pt=this.localClippingEnabled,pt=nt.init(this.clippingPlanes,Pt),b=Tt.get(C,y.length),b.init(),y.push(b),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Lt=R.xr.getDepthSensingMesh();Lt!==null&&el(Lt,G,-1/0,R.sortObjects)}el(C,G,0,R.sortObjects),b.finish(),U!==null&&U.updateLights(S.state.lightsArray),R.sortObjects===!0&&b.sort(zt,xe),he=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,he&&z.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),pt===!0&&nt.beginShadows();let J=S.state.shadowsArray;if(yt.render(J,C,G),pt===!0&&nt.endShadows(),(q&&P.hasRenderPass())===!1){let Lt=b.opaque,Mt=b.transmissive;if(S.setupLights(),G.isArrayCamera){let Rt=G.cameras;if(Mt.length>0)for(let Ot=0,ee=Rt.length;Ot<ee;Ot++){let ue=Rt[Ot];Yc(Lt,Mt,C,ue)}he&&z.render(C);for(let Ot=0,ee=Rt.length;Ot<ee;Ot++){let ue=Rt[Ot];qc(b,C,ue,ue.viewport)}}else Mt.length>0&&Yc(Lt,Mt,C,G),he&&z.render(C),qc(b,C,G)}K!==null&&B===0&&(jt.updateMultisampleRenderTarget(K),jt.updateRenderTargetMipmap(K)),q&&P.end(R),C.isScene===!0&&C.onAfterRender(R,C,G),_t.resetDefaultState(),X=-1,H=null,T.pop(),T.length>0?(S=T[T.length-1],jt.setTextureUnits(S.state.textureUnits),pt===!0&&nt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,U!==null&&U.renderEnd()};function el(C,G,$,q){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Lt=G.isArrayCamera?mt:rt;if(!C.frustumCulled||C.intersectsFrustum(Lt)){q&&kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(St);let Mt=ht.update(C),Rt=C.material;Rt.visible&&b.push(C,Mt,Rt,$,kt.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let Lt=G.isArrayCamera?mt:rt;if(!C.frustumCulled||C.intersectsFrustum(Lt)){let Mt=ht.update(C),Rt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),kt.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),kt.copy(Mt.boundingSphere.center)),kt.applyMatrix4(C.matrixWorld).applyMatrix4(St)),Array.isArray(Rt)){let Ot=Mt.groups;for(let ee=0,ue=Ot.length;ee<ue;ee++){let Dt=Ot[ee],fe=Rt[Dt.materialIndex];fe&&fe.visible&&b.push(C,Mt,fe,$,kt.z,Dt,G)}}else Rt.visible&&b.push(C,Mt,Rt,$,kt.z,null,G)}}}let wt=C.children;for(let Lt=0,Mt=wt.length;Lt<Mt;Lt++)el(wt[Lt],G,$,q)}function qc(C,G,$,q){let{opaque:J,transmissive:wt,transparent:Lt}=C;S.setupLightsView($),pt===!0&&nt.setGlobalState(R.clippingPlanes,$),q&&bt.viewport(W.copy(q)),J.length>0&&Yr(J,G,$),wt.length>0&&Yr(wt,G,$),Lt.length>0&&Yr(Lt,G,$),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Yc(C,G,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Dt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new Tn(1,1,{generateMipmaps:!0,type:Dt?kn:gn,minFilter:li,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let wt=S.state.transmissionRenderTarget[q.id],Lt=q.viewport||W;wt.setSize(Lt.z*R.transmissionResolutionScale,Lt.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Rt=R.getActiveCubeFace(),Ot=R.getActiveMipmapLevel();R.setRenderTarget(wt),R.getClearColor(Z),ct=R.getClearAlpha(),ct<1&&R.setClearColor(16777215,.5),R.clear(),he&&z.render($);let ee=R.toneMapping;R.toneMapping=Yn;let ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),pt===!0&&nt.setGlobalState(R.clippingPlanes,q),Yr(C,$,q),jt.updateMultisampleRenderTarget(wt),jt.updateRenderTargetMipmap(wt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let fe=0,Ge=G.length;fe<Ge;fe++){let Re=G[fe],{object:Ae,geometry:sn,material:Nt,group:un}=Re;if(Nt.side===Ce&&Ae.layers.test(q.layers)){let ve=Nt.side;Nt.side=nn,Nt.needsUpdate=!0,Zc(Ae,$,q,sn,Nt,un),Nt.side=ve,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(jt.updateMultisampleRenderTarget(wt),jt.updateRenderTargetMipmap(wt))}R.setRenderTarget(Mt,Rt,Ot),R.setClearColor(Z,ct),ue!==void 0&&(q.viewport=ue),R.toneMapping=ee}function Yr(C,G,$){let q=G.isScene===!0?G.overrideMaterial:null;for(let J=0,wt=C.length;J<wt;J++){let Lt=C[J],{object:Mt,geometry:Rt,group:Ot}=Lt,ee=Lt.material;ee.allowOverride===!0&&q!==null&&(ee=q),Mt.layers.test($.layers)&&Zc(Mt,G,$,Rt,ee,Ot)}}function Zc(C,G,$,q,J,wt){U!==null&&J.isNodeMaterial&&U.setObject(C,J),C.onBeforeRender(R,G,$,q,J,wt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(R,G,$,q,C,wt),J.transparent===!0&&J.side===Ce&&J.forceSinglePass===!1?(J.side=nn,J.needsUpdate=!0,R.renderBufferDirect($,G,q,J,C,wt),J.side=Pi,J.needsUpdate=!0,R.renderBufferDirect($,G,q,J,C,wt),J.side=Ce):R.renderBufferDirect($,G,q,J,C,wt),C.onAfterRender(R,G,$,q,J,wt)}function Jc(C){let G=0;for(let $ of C)$.texture!==null&&G++;return G}function ks(C,G,$){G.isScene!==!0&&(G=ce);let q=qt.get(C),J=S.state.lights,wt=S.state.shadowsArray,Lt=J.state.version,Mt=ot.getParameters(C,J.state,wt,G,$,S.state.lightProbeGridArray),Rt=ot.getProgramCacheKey(Mt),Ot=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let ee=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=N.get(C.envMap||q.environment,ee),q.envMapRotation=q.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Ot===void 0&&(C.addEventListener("dispose",Te),Ot=new Map,q.programs=Ot,q.programVariants=new Map);let ue=Ot.get(Rt);if(ue!==void 0){if(q.currentProgram===ue&&q.lightsStateVersion===Lt)return $c(C,Mt),ue}else Mt.uniforms=ot.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,$,Mt),C.onBeforeCompile(Mt,R),ue=ot.acquireProgram(Mt,Rt),Ot.set(Rt,ue),q.uniforms=Mt.uniforms;let Dt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=nt.uniform),$c(C,Mt),q.needsLights=Sf(C),q.lightsStateVersion=Lt,q.needsLights&&(Dt.ambientLightColor.value=J.state.ambient,Dt.lightProbe.value=J.state.probe,Dt.sunLights.value=J.state.sun,Dt.sunLightShadows.value=J.state.sunShadow,Dt.directionalLights.value=J.state.directional,Dt.directionalLightShadows.value=J.state.directionalShadow,Dt.spotLights.value=J.state.spot,Dt.spotLightShadows.value=J.state.spotShadow,Dt.rectAreaLights.value=J.state.rectArea,Dt.ltc_1.value=J.state.rectAreaLTC1,Dt.ltc_2.value=J.state.rectAreaLTC2,Dt.pointLights.value=J.state.point,Dt.pointLightShadows.value=J.state.pointShadow,Dt.hemisphereLights.value=J.state.hemi,Dt.sunShadowMatrix.value=J.state.sunShadowMatrix,Dt.sunShadowCascade.value=J.state.sunShadowCascade,Dt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Dt.spotLightMatrix.value=J.state.spotLightMatrix,Dt.spotLightMap.value=J.state.spotLightMap,Dt.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=Jc(S.state.lightProbeGridArray),q.currentProgram=ue,q.uniformsList=null,ue}function yf(C,G,$,q,J){let wt=qt.get(C),Lt=wt.currentProgram.id+","+q+","+J,Mt=wt.programVariants.get(Lt);return Mt===void 0?(Mt=ks(C,G,$),wt.programVariants.set(Lt,Mt)):(wt.currentProgram=Mt,wt.uniformsList=null,wt.outputColorSpace=q,wt.toneMapping=J),Mt}function Kc(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Ns.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function $c(C,G){let $=qt.get(C);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function vf(C,G,$,q,J){G.isScene!==!0&&(G=ce),jt.resetTextureUnits();let wt=G.fog,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,Mt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:de.workingColorSpace,Rt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ot=N.get(q.envMap||Lt,Rt),ee=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ue=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Dt=!!$.morphAttributes.position,fe=!!$.morphAttributes.normal,Ge=!!$.morphAttributes.color,Re=Yn;q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=R.toneMapping);let Ae=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,sn=Ae!==void 0?Ae.length:0,Nt=qt.get(q),un=S.state.lights;if(pt===!0&&(Pt===!0||C!==H)){let Ue=C===H&&q.id===X;nt.setState(q,C,Ue)}let ve=!1,Ni=!1;q.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==un.state.version||J.isBatchedMesh&&Nt.batching===!1||!J.isBatchedMesh&&Nt.batching===!0||J.isBatchedMesh&&Nt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Nt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Nt.instancing===!1||!J.isInstancedMesh&&Nt.instancing===!0||J.isSkinnedMesh&&Nt.skinning===!1||!J.isSkinnedMesh&&Nt.skinning===!0||J.isInstancedMesh&&Nt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Nt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Nt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Nt.instancingMorph===!1&&J.morphTexture!==null||Nt.envMap!==Ot||q.fog===!0&&Nt.fog!==wt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==nt.numPlanes||Nt.numIntersection!==nt.numIntersection)||Nt.vertexAlphas!==ee||Nt.vertexTangents!==ue||Nt.morphTargets!==Dt||Nt.morphNormals!==fe||Nt.morphColors!==Ge||Nt.morphTargetsCount!==sn||Nt.numLightProbeGrids!==Jc(S.state.lightProbeGridArray)?ve=!0:(Nt.outputColorSpace!==Mt||Nt.toneMapping!==Re)&&(Ni=!0):(ve=!0,Nt.__version=q.version);let rn=Nt.currentProgram;(ve===!0||Ni===!0)&&(rn=Ni===!0?yf(q,G,J,Mt,Re):ks(q,G,J),U&&q.isNodeMaterial&&U.onUpdateProgram(q,rn,Nt));let Zr=!1,pi=!1,Ui=!1,_e=rn.getUniforms(),tn=Nt.uniforms;if(bt.useProgram(rn.program)&&(Zr=!0,pi=!0,Ui=!0),q.id!==X&&(X=q.id,pi=!0),Zr||H!==C){bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_e.setValue(V,"projectionMatrix",C.projectionMatrix),_e.setValue(V,"viewMatrix",C.matrixWorldInverse);let Je=_e.map.cameraPosition;Je!==void 0&&Je.setValue(V,ne.setFromMatrixPosition(C.matrixWorld)),Ee.logarithmicDepthBuffer&&_e.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_e.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),H!==C&&(H=C,pi=!0,Ui=!0)}if(Nt.needsLights&&(un.state.sunShadowMap.length>0&&_e.setValue(V,"sunShadowMap",un.state.sunShadowMap,jt),un.state.directionalShadowMap.length>0&&_e.setValue(V,"directionalShadowMap",un.state.directionalShadowMap,jt),un.state.spotShadowMap.length>0&&_e.setValue(V,"spotShadowMap",un.state.spotShadowMap,jt),un.state.pointShadowMap.length>0&&_e.setValue(V,"pointShadowMap",un.state.pointShadowMap,jt)),J.isSkinnedMesh){_e.setOptional(V,J,"bindMatrix"),_e.setOptional(V,J,"bindMatrixInverse");let Ue=J.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),_e.setValue(V,"boneTexture",Ue.boneTexture,jt))}J.isBatchedMesh&&(_e.setOptional(V,J,"batchingTexture"),_e.setValue(V,"batchingTexture",J._matricesTexture,jt),_e.setOptional(V,J,"batchingIdTexture"),_e.setValue(V,"batchingIdTexture",J._indirectTexture,jt),_e.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&_e.setValue(V,"batchingColorTexture",J._colorsTexture,jt));let Nn=$.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&it.update(J,$,rn),(pi||Nt.receiveShadow!==J.receiveShadow)&&(Nt.receiveShadow=J.receiveShadow,_e.setValue(V,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(tn.envMapIntensity.value=G.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=F2()),pi){if(_e.setValue(V,"toneMappingExposure",R.toneMappingExposure),Nt.needsLights&&Mf(tn,Ui),wt&&q.fog===!0&&gt.refreshFogUniforms(tn,wt),gt.refreshMaterialUniforms(tn,q,xt,Bt,S.state.transmissionRenderTarget[C.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ue=M,Je=0;for(let $n of S.state.lightProbeGridArray)$n.texture!==null&&(Ue.textures[Je]=$n.texture,Ue.min[Je]=$n.boundingBox.min,Ue.max[Je]=$n.boundingBox.max,Ue.resolution[Je]=$n.resolution,Je++);for(let $n in Ue)Ue[$n].length=Je;tn.probesSH.value=Ue.textures,tn.probesMin.value=Ue.min,tn.probesMax.value=Ue.max,tn.probesResolution.value=Ue.resolution}Ns.upload(V,Kc(Nt),tn,jt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ns.upload(V,Kc(Nt),tn,jt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_e.setValue(V,"center",J.center),_e.setValue(V,"modelViewMatrix",J.modelViewMatrix),_e.setValue(V,"normalMatrix",J.normalMatrix),_e.setValue(V,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let Ue=q.uniformsGroups;for(let Je=0,$n=Ue.length;Je<$n;Je++){let Qc=Ue[Je];Gt.update(Qc,rn),Gt.bind(Qc,rn)}}return rn}function Mf(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Sf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(C,G,$){let q=qt.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qt.get(C.texture).__webglTexture=G,qt.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let $=qt.get(C);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,$=0){K=C,F=G,B=$;let q=null,J=!1,wt=!1;if(C){let Mt=qt.get(C);if(Mt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(V.FRAMEBUFFER,Mt.__webglFramebuffer),W.copy(C.viewport),ft.copy(C.scissor),It=C.scissorTest,bt.viewport(W),bt.scissor(ft),bt.setScissorTest(It),X=-1;return}else if(Mt.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(Mt.__hasExternalTextures)jt.rebindTextures(C,qt.get(C.texture).__webglTexture,qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ee=C.depthTexture;if(Mt.__boundDepthTexture!==ee){if(ee!==null&&qt.has(ee)&&(C.width!==ee.image.width||C.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let Rt=C.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(wt=!0);let Ot=qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ot[G])?q=Ot[G][$]:q=Ot[G],J=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?q=qt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ot)?q=Ot[$]:q=Ot,W.copy(C.viewport),ft.copy(C.scissor),It=C.scissorTest}else W.copy(Xt).multiplyScalar(xt).floor(),ft.copy(ie).multiplyScalar(xt).floor(),It=te;if($!==0&&(q=O),bt.bindFramebuffer(V.FRAMEBUFFER,q)&&bt.drawBuffers(C,q),bt.viewport(W),bt.scissor(ft),bt.setScissorTest(It),J){let Mt=qt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Mt.__webglTexture,$)}else if(wt){let Mt=G;for(let Rt=0;Rt<C.textures.length;Rt++){let Ot=qt.get(C.textures[Rt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Rt,Ot.__webglTexture,$,Mt)}}else if(C!==null&&$!==0){let Mt=qt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mt.__webglTexture,$)}X=-1};function jc(C){let G=qt.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=Ee.textureFormatReadable(C.format),G.__typeReadable=Ee.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,$,q,J,wt,Lt,Mt=0){if(!(C&&C.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){bt.bindFramebuffer(V.FRAMEBUFFER,Rt);try{let Ot=C.textures[Mt],ee=Ot.format,ue=Ot.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);let Dt=jc(Ot);if(Dt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-q&&$>=0&&$<=C.height-J&&V.readPixels(G,$,q,J,dt.convert(ee),dt.convert(ue),wt)}finally{let Ot=K!==null?qt.get(K).__webglFramebuffer:null;bt.bindFramebuffer(V.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(C,G,$,q,J,wt,Lt,Mt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(G>=0&&G<=C.width-q&&$>=0&&$<=C.height-J){bt.bindFramebuffer(V.FRAMEBUFFER,Rt);let Ot=C.textures[Mt],ee=Ot.format,ue=Ot.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);let Dt=jc(Ot);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,fe),V.bufferData(V.PIXEL_PACK_BUFFER,wt.byteLength,V.STREAM_READ),V.readPixels(G,$,q,J,dt.convert(ee),dt.convert(ue),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Ge=K!==null?qt.get(K).__webglFramebuffer:null;bt.bindFramebuffer(V.FRAMEBUFFER,Ge);let Re=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await pu(V,Re,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,fe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,wt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(fe),V.deleteSync(Re),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,$=0){let q=Math.pow(2,-$),J=Math.floor(C.image.width*q),wt=Math.floor(C.image.height*q),Lt=G!==null?G.x:0,Mt=G!==null?G.y:0;jt.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Lt,Mt,J,wt),bt.unbindTexture()},this.copyTextureToTexture=function(C,G,$=null,q=null,J=0,wt=0){let Lt,Mt,Rt,Ot,ee,ue,Dt,fe,Ge,Re=C.isCompressedTexture?C.mipmaps[wt]:C.image;if($!==null)Lt=$.max.x-$.min.x,Mt=$.max.y-$.min.y,Rt=$.isBox3?$.max.z-$.min.z:1,Ot=$.min.x,ee=$.min.y,ue=$.isBox3?$.min.z:0;else{let _e=Math.pow(2,-J);Lt=Math.floor(Re.width*_e),Mt=Math.floor(Re.height*_e),C.isDataArrayTexture?Rt=Re.depth:C.isData3DTexture?Rt=Math.floor(Re.depth*_e):Rt=1,Ot=0,ee=0,ue=0}q!==null?(Dt=q.x,fe=q.y,Ge=q.z):(Dt=0,fe=0,Ge=0);let Ae=dt.convert(G.format),sn=dt.convert(G.type),Nt;G.isData3DTexture?(jt.setTexture3D(G,0),Nt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(jt.setTexture2DArray(G,0),Nt=V.TEXTURE_2D_ARRAY):(jt.setTexture2D(G,0),Nt=V.TEXTURE_2D),bt.activeTexture(V.TEXTURE0),bt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),bt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),bt.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let un=bt.getParameter(V.UNPACK_ROW_LENGTH),ve=bt.getParameter(V.UNPACK_IMAGE_HEIGHT),Ni=bt.getParameter(V.UNPACK_SKIP_PIXELS),rn=bt.getParameter(V.UNPACK_SKIP_ROWS),Zr=bt.getParameter(V.UNPACK_SKIP_IMAGES);bt.pixelStorei(V.UNPACK_ROW_LENGTH,Re.width),bt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Re.height),bt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ot),bt.pixelStorei(V.UNPACK_SKIP_ROWS,ee),bt.pixelStorei(V.UNPACK_SKIP_IMAGES,ue);let pi=C.isDataArrayTexture||C.isData3DTexture,Ui=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let _e=qt.get(C),tn=qt.get(G),Nn=qt.get(_e.__renderTarget),Ue=qt.get(tn.__renderTarget);bt.bindFramebuffer(V.READ_FRAMEBUFFER,Nn.__webglFramebuffer),bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Je=0;Je<Rt;Je++)pi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(C).__webglTexture,J,ue+Je),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(G).__webglTexture,wt,Ge+Je)),V.blitFramebuffer(Ot,ee,Ot+Lt,ee+Mt,Dt,fe,Dt+Lt,fe+Mt,V.DEPTH_BUFFER_BIT,V.NEAREST);bt.bindFramebuffer(V.READ_FRAMEBUFFER,null),bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||qt.has(C)){let _e=qt.get(C),tn=qt.get(G);bt.bindFramebuffer(V.READ_FRAMEBUFFER,w),bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let Nn=0;Nn<Rt;Nn++)pi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_e.__webglTexture,J,ue+Nn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_e.__webglTexture,J),Ui?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,tn.__webglTexture,wt,Ge+Nn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,tn.__webglTexture,wt),J!==0?V.blitFramebuffer(Ot,ee,Ot+Lt,ee+Mt,Dt,fe,Dt+Lt,fe+Mt,V.COLOR_BUFFER_BIT,V.NEAREST):Ui?V.copyTexSubImage3D(Nt,wt,Dt,fe,Ge+Nn,Ot,ee,Lt,Mt):V.copyTexSubImage2D(Nt,wt,Dt,fe,Ot,ee,Lt,Mt);bt.bindFramebuffer(V.READ_FRAMEBUFFER,null),bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ui?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Nt,wt,Dt,fe,Ge,Lt,Mt,Rt,Ae,sn,Re.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Nt,wt,Dt,fe,Ge,Lt,Mt,Rt,Ae,Re.data):V.texSubImage3D(Nt,wt,Dt,fe,Ge,Lt,Mt,Rt,Ae,sn,Re):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,wt,Dt,fe,Lt,Mt,Ae,sn,Re.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,wt,Dt,fe,Re.width,Re.height,Ae,Re.data):V.texSubImage2D(V.TEXTURE_2D,wt,Dt,fe,Lt,Mt,Ae,sn,Re);bt.pixelStorei(V.UNPACK_ROW_LENGTH,un),bt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ve),bt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ni),bt.pixelStorei(V.UNPACK_SKIP_ROWS,rn),bt.pixelStorei(V.UNPACK_SKIP_IMAGES,Zr),wt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Nt),bt.unbindTexture()},this.initRenderTarget=function(C){qt.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){F=0,B=0,K=null,bt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Ya=["#784a39","#d8c9b3","#a38f7c","#e6dac5","#9c6d53","#86503c","#fffffa","#6d3a2a","#939cbe","#8f8b85","#895b46","#824634","#b6a38c","#f6ebd6","#78655a","#8d7d70","#e79078","#764130","#c1b4a2","#a19a93"],Tc=[-1283,434,337,188,107,15,592,2277,399,138,86,5,2305,-635,182,175,81,7,2911,244,251,109,61,3,-2161,-576,204,193,78,17,3025,307,247,100,62,3,1488,-3088,220,161,8,17,-1495,3544,239,138,74,11,1454,1781,184,155,144,0,1945,-374,208,139,73,13,3081,-37,183,141,65,5,-1093,-2247,265,87,82,19,3138,365,242,97,62,3,367,3208,338,70,77,17,-160,-2496,192,139,90,7,1655,1884,209,94,144,1,3200,-1241,165,136,74,17,-269,-2319,168,115,90,7,-337,3399,143,134,80,11,1870,-3138,195,94,0,7,3298,-802,174,118,0,17,1101,3141,146,121,71,17,3572,-838,142,136,85,1,3307,-1150,151,125,5,17,3304,1303,166,128,164,17,-2281,-3123,162,99,72,11,-1100,3415,164,129,63,17,-2147,-2662,140,137,169,18,3903,-207,139,133,0,7,2782,-905,129,126,82,17,-1955,2011,142,138,140,7,167,-1738,115,114,168,16,2854,-1873,158,104,165,9,2809,197,211,74,60,3,3092,-1263,146,95,73,12,-707,2141,142,86,0,13,240,1602,193,73,51,13,-2649,2474,123,111,49,6,-2671,901,132,128,54,11,-1367,-2720,126,120,162,11,2851,-1733,155,95,82,0,2196,-1540,140,103,69,3,879,-2798,150,99,53,16,-929,3136,180,47,90,13,916,2477,144,91,153,1,1852,462,161,76,157,2,3069,126,222,43,152,1,-402,-3146,180,83,163,17,551,-2966,165,88,54,11,-697,1517,148,91,6,0,3390,637,172,78,158,1,929,-664,126,72,167,3,-318,-2620,115,94,90,7,2677,2796,111,104,56,11,961,3071,144,81,161,13,976,-2688,178,70,55,16,-2521,-884,116,100,84,11,2528,-1424,111,78,8,11,-957,-2195,150,75,67,9,644,3798,139,76,4,7,1751,365,111,106,76,2,-169,1840,106,93,94,17,-1821,-1053,136,77,90,0,794,1593,136,50,90,9,170,2496,107,104,103,17,2546,-3005,141,60,77,13,-2323,2506,105,74,48,6,-935,-1978,150,57,75,3,951,-2578,101,84,177,16,3041,-1701,89,81,178,17,-2709,2567,112,87,143,17,-1829,1224,165,59,146,0,-2173,1425,98,96,177,3,-1917,1861,101,82,146,7,3115,2129,80,76,157,1,209,-1481,97,71,0,18,826,2025,117,72,173,19,39,-879,112,79,175,3,3570,-88,107,78,87,9,865,332,86,83,0,9,-53,-2146,138,63,79,18,3459,501,101,84,164,16,-1007,-2044,92,72,162,3,1911,3410,90,84,45,2,1915,-215,109,74,176,0,2362,-2013,83,68,84,18,-760,-3036,114,64,73,12,-1374,2946,164,49,82,7,2561,-2677,77,53,90,13,-2706,60,86,85,73,7,1644,2233,130,54,137,7,-1756,-1260,118,53,0,19,-12,-2410,78,60,86,1,52,-2412,90,74,76,17,1020,-658,122,53,72,3,1124,-552,93,76,66,3,962,1508,85,77,161,19,-2769,-644,133,41,90,2,-1505,-274,118,59,90,7,2119,-568,82,82,166,2,1407,-1722,84,69,160,3,2147,-1169,92,60,162,1,-1418,-2501,127,52,86,9,-1777,-2758,116,54,158,19,3244,1826,100,44,145,18,-89,-3168,115,35,0,5,-706,2750,92,53,0,1,1784,-2686,75,65,18,18,3100,-1812,79,61,171,18,-935,2992,77,41,90,3,-2614,-867,84,66,8,9,-953,2862,81,67,84,3,-929,1681,65,59,0,6,339,1993,71,64,13,19,2688,-2818,74,53,90,9,-2204,-156,103,49,81,7,-1214,3337,74,60,67,12,-1700,-1068,59,53,90,19,2126,-1120,93,48,159,15,-1704,101,88,57,121,1,-595,-3144,84,57,79,2,-1911,-1248,77,44,90,19,-2691,1697,74,53,151,18,1544,-2943,89,44,90,19,1774,-2270,77,62,90,11,-410,3870,76,57,114,2,-374,-1359,69,66,86,9,2288,-1791,68,65,174,3,-1744,-1781,77,55,146,2,75,3189,68,65,90,12,344,-2953,73,56,135,11,-1888,-2756,76,52,167,18,-937,1458,68,50,90,6,698,3552,71,56,0,19,3184,-2138,65,56,0,17,1229,-1005,68,51,147,10,486,-834,62,55,69,6,-724,3521,69,51,104,10,2171,-1271,59,57,63,13,1135,3446,72,48,58,2,2930,2257,100,35,0,12,335,2381,71,47,0,14,-2769,-1856,83,41,90,7,3937,22,151,109,93,5,3819,-333,151,109,0,5,3630,-1396,151,109,87,17,3548,-1537,151,109,87,17,3489,-1006,151,109,12,5,3477,-1230,151,109,90,11,3453,-486,151,109,174,0,3359,-947,151,109,99,5,3335,-1656,151,109,177,17,3323,93,151,109,159,5,3311,1605,151,109,66,17,3205,-1974,151,109,177,17,3134,1534,151,109,165,5,3122,-722,151,109,177,4,3111,1664,151,109,159,11,3063,1983,151,109,63,0,3051,-841,151,109,171,11,3016,-994,151,109,168,5,3004,-604,151,109,0,17,2922,2349,151,109,165,17,2827,-380,151,109,165,17,2792,-2577,151,109,3,17,2768,-652,151,109,168,17,2744,1203,151,109,165,0,2744,-1431,151,109,6,15,2638,2408,151,109,159,5,2603,-474,151,109,78,17,2591,152,151,109,159,18,2520,-2423,151,109,90,5,2496,-1927,151,109,87,17,2461,-1171,151,109,84,0,2402,-155,151,109,162,0,2355,-805,151,109,87,11,2284,-451,151,109,168,11,2154,2845,151,109,66,19,2095,-73,151,109,162,18,2083,518,151,109,66,9,2083,-2849,151,109,153,0,2012,3246,151,109,150,0,2e3,-687,151,109,159,0,1941,2620,151,109,153,11,1941,-2317,151,109,99,11,1894,-2919,151,109,66,17,1847,2219,151,109,54,5,1847,-1880,151,109,66,17,1799,-3002,151,109,72,17,1706,-580,151,109,69,1,1669,-1384,151,109,75,0,1587,2349,151,109,144,10,1540,-2636,151,109,6,17,1528,3435,151,109,162,11,1528,2821,151,109,156,0,1492,2254,151,109,54,0,1457,2065,151,109,147,17,1421,81,151,109,69,9,1351,3294,151,109,153,17,1339,778,151,109,84,0,1327,2420,151,109,153,0,1292,2266,151,109,150,11,1209,1947,151,109,141,17,1197,2384,151,109,60,17,1185,3305,151,109,75,17,1185,-2837,151,109,138,0,1150,45,151,109,66,10,1138,-2329,151,109,168,7,1079,2585,151,109,159,0,1079,2361,151,109,63,5,1079,199,151,109,153,9,984,2254,151,109,147,17,949,163,151,109,66,9,949,-2258,151,109,81,9,925,3459,151,109,63,11,902,2715,151,109,66,17,878,-1974,151,109,84,9,854,3636,151,109,174,17,854,1841,151,109,168,5,843,2325,151,109,63,0,736,3093,151,109,165,17,665,-770,151,109,75,17,465,-1573,151,109,78,17,370,-1963,151,109,78,17,299,-3073,151,109,144,11,264,-2069,151,109,165,17,240,2242,151,109,96,17,228,1853,151,109,27,12,217,2065,151,109,90,17,87,1983,151,109,90,0,51,2597,151,109,102,10,-43,1616,151,109,63,10,-55,3069,151,109,93,17,-55,2880,151,109,9,17,-91,2195,151,109,84,11,-102,2691,151,109,3,17,-173,-994,151,109,174,5,-315,1817,151,109,177,17,-386,-2270,151,109,84,17,-398,3695,151,109,15,17,-398,2845,151,109,177,17,-409,1534,151,109,84,17,-445,1923,151,109,177,17,-457,-2624,151,109,87,11,-657,2550,151,109,171,11,-717,-1904,151,109,81,7,-739,-1466,151,109,84,1,-881,-1419,151,109,168,1,-917,-2943,151,109,168,5,-929,3483,151,109,78,17,-976,1581,151,109,0,17,-1035,-3073,151,109,78,11,-1059,-1526,151,109,78,0,-1106,1805,151,109,174,7,-1118,2242,151,109,168,5,-1154,-2955,151,109,171,5,-1154,-3097,151,109,81,11,-1201,-2754,151,109,75,9,-1248,-734,151,109,96,11,-1260,-876,151,109,177,11,-1295,-994,151,109,9,11,-1390,-262,151,109,81,9,-1390,-2317,151,109,78,17,-1413,-1939,151,109,84,17,-1437,2372,151,109,168,11,-1449,-1112,151,109,3,0,-1590,-143,151,109,84,18,-1626,-2223,151,109,87,7,-1638,1687,151,109,72,17,-1650,3435,151,109,168,11,-1650,-2884,151,109,87,18,-1697,1817,151,109,162,7,-1709,2679,151,109,174,0,-1768,-2081,151,109,78,5,-1814,3117,151,109,81,3,-1815,-734,151,109,168,0,-1862,-3061,151,109,78,17,-1885,778,151,109,108,1,-1898,3258,151,109,171,19,-1921,-2258,151,109,168,17,-1992,1227,151,109,153,17,-2004,3093,151,109,78,17,-2027,2432,151,109,66,6,-2110,-2412,151,109,72,11,-2145,2397,151,109,66,6,-2239,2290,151,109,153,6,-2264,-344,151,109,165,11,-2264,-1077,151,109,177,17,-2276,-1219,151,109,90,0,-2288,-1384,151,109,87,19,-2358,-2352,151,109,159,5,-2370,-203,151,109,174,7,-2405,2385,151,109,54,6,-2406,-510,151,109,78,7,-2417,-699,151,109,75,7,-2429,2750,151,109,150,17,-2477,-37,151,109,81,7,-2524,2987,151,109,69,11,-2524,-1620,151,109,87,5,-2559,801,151,109,156,19,-2559,152,151,109,168,17,-2559,-663,151,109,81,7,-2583,-2813,151,109,171,7,-2618,-1053,151,109,81,17,-2630,-415,151,109,171,11,-1661,849,151,109,132,12,-2381,2231,151,109,153,6,-2618,577,151,109,153,0,193,-2234,151,109,75,17,-31,3825,151,109,102,17,3312,318,151,109,66,3,1292,-2553,151,109,81,17,819,3754,151,109,168,17,725,3400,151,109,168,0,264,3424,151,109,177,11,-1095,2880,151,109,78,17,1516,270,151,109,156,5,1020,-2943,151,109,54,17,-1921,-2447,151,109,168,11,-279,2089,151,109,162,11,-409,-2045,151,109,78,11,-1532,2738,151,109,78,11,1457,2927,151,109,159,0,1103,-1679,151,109,78,17,512,-2471,151,109,0,17,311,3010,151,109,84,17,-2524,1534,151,109,60,11,1055,-1892,151,109,75,17,760,-2553,151,109,93,17,-1047,-2766,151,109,75,17,3666,837,151,109,66,5,1587,1983,151,109,144,9,1055,1593,151,109,63,0,2425,69,151,109,69,5,1528,2656,151,109,63,4,1907,-911,151,109,60,3,-2523,2314,151,109,57,6,-504,2042,151,109,177,17,2402,2833,151,109,57,17,-2075,-155,151,109,171,7,1658,1061,151,109,78,0,1528,-1065,151,109,69,10,394,-2577,151,109,78,11,-126,3577,151,109,12,17,-539,-2246,151,109,81,0,2933,-2293,151,109,87,0,2969,-1301,151,109,165,5,996,-970,151,109,75,0,3784,-923,151,109,78,0,1504,-2116,151,109,87,17,3193,2278,151,109,168,10,1941,2361,151,109,54,5,1292,2892,151,109,159,14,-2110,1853,151,109,165,17,-2441,-2565,151,109,159,17,-952,-639,151,109,39,1,1929,3069,151,109,54,10,-1118,2396,151,109,75,0,902,1227,151,109,135,15,1032,-1289,151,109,165,0,-1957,-545,151,109,165,17,-609,1688,151,109,90,13,2650,1463,151,109,162,0,63,-1915,151,109,159,5,1729,3176,151,109,51,19,2177,-864,151,109,81,17,3642,364,151,109,159,17,3819,364,127,92,171,17,3701,-510,127,92,171,11,3642,-262,127,92,90,17,3453,1380,127,92,63,17,3406,1888,127,92,66,17,3276,-640,127,92,177,5,3230,483,127,92,66,3,3217,1404,127,92,171,2,3205,-2305,127,92,0,7,3181,1227,127,92,75,9,3158,-1679,127,92,90,11,3122,-1089,127,92,171,5,3028,1817,127,92,156,19,3028,1156,127,92,75,17,3016,-1514,127,92,84,17,2969,-333,127,92,159,11,2768,2538,127,92,162,11,2626,2656,127,92,60,0,2567,884,127,92,75,5,2556,-1714,127,92,90,6,2508,-2565,127,92,87,5,2461,-321,127,92,168,17,2449,518,127,92,72,17,2449,-1597,127,92,93,17,2449,-2116,127,92,168,17,2414,2479,127,92,57,5,2343,-37,127,92,72,11,2284,-1348,127,92,171,8,2036,-1006,127,92,159,11,1811,2868,127,92,51,5,1811,-2364,127,92,9,11,1681,-2730,127,92,105,5,1622,-2837,127,92,12,5,1599,-1560,127,92,75,3,1516,-1774,127,92,168,17,1457,-2341,127,92,87,7,1410,1002,127,92,165,0,1410,-2471,127,92,87,17,1398,1923,127,92,54,11,1363,-1549,127,92,177,3,1339,-2860,127,92,54,17,1327,2136,127,92,54,11,1292,2679,127,92,153,5,1292,1841,127,92,144,0,1292,624,127,92,171,15,1197,1687,127,92,147,17,1162,2798,127,92,159,11,1126,-1514,127,92,0,11,925,2112,127,92,57,11,819,-1774,127,92,171,11,795,2183,127,92,159,5,784,-1443,127,92,174,11,748,2939,127,92,66,4,748,-2801,127,92,57,16,606,-1431,127,92,174,7,512,2738,127,92,78,11,453,2868,127,92,75,11,441,2183,127,92,0,11,347,-911,127,92,78,19,287,3624,127,92,9,5,217,-1608,127,92,87,11,205,-1845,127,92,165,16,169,-2530,127,92,75,11,51,2219,127,92,90,17,-102,-2293,127,92,90,7,-161,3128,127,92,87,17,-161,-1868,127,92,168,7,-244,2727,127,92,90,17,-256,3672,127,92,12,17,-256,2490,127,92,90,11,-303,-1006,127,92,84,15,-327,3140,127,92,87,0,-433,1675,127,92,90,17,-457,-1703,127,92,171,17,-492,2172,127,92,3,17,-504,3140,127,92,87,0,-516,-2778,127,92,87,17,-575,-1537,127,92,81,17,-752,-2116,127,92,84,11,-929,3294,127,92,87,11,-953,-1726,127,92,174,17,-976,2338,127,92,81,3,-1189,-2282,127,92,81,5,-1224,3128,127,92,84,11,-1354,-1655,127,92,60,1,-1390,1758,127,92,162,17,-1413,2231,127,92,78,7,-1425,3235,127,92,69,17,-1543,-1998,127,92,84,5,-1579,-1100,127,92,90,5,-1721,-1183,127,92,0,9,-1780,-581,127,92,81,10,-1780,-2364,127,92,90,17,-1803,-888,127,92,162,0,-1874,175,127,92,6,17,-1874,-1372,127,92,141,11,-1910,-1053,127,92,81,17,-1945,-2140,127,92,159,5,-1957,1628,127,92,165,11,-2099,2786,127,92,72,17,-2264,1652,127,92,165,17,-2288,2703,127,92,150,7,-2323,3022,127,92,69,7,-2394,-864,127,92,81,17,-2417,-2022,127,92,156,7,-2417,-2742,127,92,171,7,-2429,1723,127,92,174,17,-2441,-2990,127,92,162,7,-2465,-1242,127,92,87,11,-2477,-1396,127,92,87,17,-2559,-2093,127,92,153,7,-2666,-746,127,92,84,7,-2689,-2518,127,92,72,17,-2701,754,127,92,153,7,2803,2219,127,92,72,0,-657,3152,127,92,99,10,-1473,2987,127,92,81,11,2060,-1230,127,92,69,3,1421,-1915,127,92,81,7,1221,-923,127,92,63,1,1173,2207,127,92,54,17,1941,-120,127,92,162,11,-2713,-1443,127,92,177,17,2992,-2506,127,92,87,2,2862,-215,127,92,63,11,2047,2550,127,92,150,0,1091,1758,127,92,147,7,984,3802,127,92,171,7,902,-2400,127,92,168,11,3513,1747,127,92,69,3,3230,188,127,92,156,1,866,3317,127,92,159,17,429,1699,127,92,153,7,2898,1475,127,92,63,0,1847,2514,127,92,60,11,606,3707,127,92,0,11,-1650,-2577,127,92,72,17,-1886,-2648,127,92,78,0,-2158,-37,127,92,171,7,1587,-1927,127,92,69,5,-2713,-203,127,92,168,7,-468,-1915,127,92,168,14,-1236,2987,127,92,87,11,-2205,1545,127,92,75,17,3807,22,127,92,3,11,2874,-498,127,92,171,17,1610,778,127,92,81,0,-976,2526,127,92,78,10,-1780,-2908,127,92,174,7,1055,1923,127,92,60,17,-244,1959,127,92,174,2,-1319,-2530,127,92,165,9,3394,-1396,127,92,177,11,1811,-781,127,92,60,1,-1898,34,127,92,174,11,-173,-2034,127,92,165,17,-1366,1286,127,92,69,2,-1768,955,127,92,105,18,819,-1266,127,92,81,17,1221,-711,127,92,72,17,169,-2825,127,92,153,11,-2606,-85,127,92,81,17,1776,3294,127,92,54,14,3559,1557,127,92,60,0,1693,2656,127,92,150,0,63,-1207,127,92,87,0,-1024,1451,127,92,93,0,-1130,1675,127,92,171,5,-2654,2042,127,92,63,17,-1768,1959,127,92,153,7,1327,1699,127,92,54,5,358,3778,127,92,99,17,63,-2175,127,92,81,17,-870,-3108,127,92,168,17,-657,-2329,127,92,168,0,2544,2573,127,92,57,0,-1579,2006,127,92,162,9,-1650,2927,127,92,81,11,-1744,2561,127,92,171,5,-1768,2160,127,92,51,5,-1071,-911,127,92,162,5,854,-2140,127,92,174,15,-1118,3766,127,92,9,17,2721,2065,127,92,150,0,3914,258,103,80,168,17,3843,-722,103,80,72,19,3489,-1738,103,80,84,17,3323,1463,103,80,81,7,3311,-1786,103,80,0,15,3311,-2093,103,80,0,11,2981,-2128,103,80,78,2,2933,-1112,103,80,168,0,2922,1888,103,80,63,10,2910,-1431,103,80,87,0,2874,955,103,80,78,5,2851,-1998,103,80,78,5,2803,-2400,103,80,84,17,2803,-2754,103,80,96,9,2792,2408,103,80,72,17,2768,2715,103,80,159,9,2768,-1112,103,80,171,4,2709,-226,103,80,162,17,2709,-2671,103,80,6,17,2697,1297,103,80,162,17,2674,-2471,103,80,3,17,2638,1770,103,80,66,10,2638,-805,103,80,177,5,2603,-297,103,80,78,17,2544,2290,103,80,153,10,2496,-1041,103,80,0,10,2355,459,103,80,162,11,2307,3081,103,80,150,2,2095,-2967,103,80,147,7,1953,187,103,80,153,11,1941,-1998,103,80,48,18,1835,-1526,103,80,75,3,1835,-2801,103,80,72,17,1823,-392,103,80,69,17,1799,2349,103,80,54,5,1776,-2577,103,80,3,19,1693,3412,103,80,66,0,1681,2538,103,80,150,0,1575,-1230,103,80,72,5,1563,-1431,103,80,165,0,1551,1026,103,80,168,15,1528,589,103,80,84,4,1339,3164,103,80,72,11,1303,-1750,103,80,162,17,1244,305,103,80,60,5,1232,3176,103,80,162,5,1209,3518,103,80,156,17,1185,-1998,103,80,75,11,1114,-1053,103,80,156,17,1067,-1159,103,80,63,19,984,1404,103,80,150,0,902,-1159,103,80,78,11,866,2975,103,80,72,11,819,93,103,80,69,5,784,2455,103,80,66,0,595,1829,103,80,84,1,595,1640,103,80,69,3,583,-2577,103,80,177,16,547,-2152,103,80,87,7,536,-1041,103,80,156,0,476,-1431,103,80,171,7,429,-2979,103,80,147,17,417,2644,103,80,84,17,370,1841,103,80,63,17,335,-1408,103,80,87,17,335,-1644,103,80,87,17,323,2101,103,80,93,17,299,-2730,103,80,63,17,276,3223,103,80,78,0,110,2337,103,80,96,0,-20,1959,103,80,90,12,-31,3211,103,80,0,0,-102,-1408,103,80,84,7,-209,-616,103,80,27,4,-220,3459,103,80,96,17,-232,3294,103,80,177,5,-256,3884,103,80,12,10,-315,-2459,103,80,87,0,-339,-1809,103,80,171,17,-339,-2730,103,80,174,17,-374,2301,103,80,174,17,-445,1805,103,80,87,7,-539,3459,103,80,96,11,-551,2396,103,80,87,12,-551,1439,103,80,87,3,-622,-1089,103,80,81,5,-646,2254,103,80,177,0,-693,2963,103,80,3,5,-693,2868,103,80,87,13,-776,-1691,103,80,84,7,-1e3,-1278,103,80,75,5,-1047,2112,103,80,84,17,-1059,3270,103,80,81,17,-1095,1983,103,80,93,17,-1213,2809,103,80,69,11,-1236,2172,103,80,165,17,-1248,2502,103,80,162,17,-1248,1829,103,80,165,11,-1331,-1809,103,80,72,10,-1354,-722,103,80,99,17,-1449,2845,103,80,78,17,-1473,-2766,103,80,75,19,-1567,10,103,80,0,11,-1591,-262,103,80,177,1,-1638,-2412,103,80,87,7,-1827,1392,103,80,147,9,-1839,1770,103,80,159,17,-1933,-1774,103,80,63,3,-2004,-2612,103,80,78,1,-2063,-2530,103,80,168,7,-2075,2904,103,80,165,11,-2122,1286,103,80,162,0,-2228,447,103,80,0,17,-2252,1864,103,80,165,7,-2264,-2683,103,80,78,17,-2299,-652,103,80,75,11,-2358,1498,103,80,165,7,-2488,-297,103,80,174,7,-2500,-2352,103,80,156,7,-2547,2821,103,80,57,10,-2595,-2435,103,80,69,11,-2725,-2825,103,80,174,7,3807,199,103,80,156,7,3099,2396,103,80,165,11,1811,2750,103,80,147,17,1788,1983,103,80,147,0,1445,-1171,103,80,66,11,-2158,128,103,80,81,7,-2417,-1526,103,80,87,15,2213,34,103,80,66,8,2e3,-1880,103,80,69,18,1421,-49,103,80,162,19,1232,-2423,103,80,78,7,-1248,-1963,103,80,171,10,-1945,2679,103,80,75,17,-2099,2030,103,80,66,7,914,1699,103,80,72,17,465,-1207,103,80,171,0,-598,-1927,103,80,81,17,-2028,-463,103,80,165,0,-2299,-1986,103,80,69,5,3512,423,103,80,162,16,3406,-1963,103,80,3,10,2520,2998,103,80,159,14,1693,2136,103,80,54,4,1055,-2813,103,80,144,7,-1307,1132,103,80,66,2,-1910,3365,103,80,168,15,3170,-947,103,80,177,5,1811,-533,103,80,72,5,1374,-2742,103,80,144,17,1150,2502,103,80,153,17,831,-2282,103,80,171,9,217,-1301,103,80,174,5,-480,2656,103,80,93,11,-1236,1463,103,80,0,17,-1673,-533,103,80,9,10,2567,-947,103,80,0,11,1244,-2943,103,80,147,7,1008,293,103,80,66,9,-811,-2010,103,80,171,7,3689,258,103,80,54,17,3300,2018,103,80,57,1,2059,-2163,103,80,93,0,654,-1915,103,80,177,17,-1626,2325,103,80,165,7,2532,-1289,103,80,171,17,1221,-1632,103,80,75,11,-2063,-2187,103,80,159,5,-2583,-1455,103,80,177,7,-1791,3459,103,80,165,17,-2725,152,103,80,168,9,654,-1195,103,80,171,17,-1957,2183,103,80,147,17,276,2609,103,80,99,11,-126,-1183,103,80,84,10,2626,-1526,103,80,6,5,1327,-1112,103,80,156,0,-303,1416,103,80,72,17,-1189,-2069,103,80,165,9,-1602,-1230,103,80,81,15,3630,-392,103,80,87,0,3311,943,103,80,150,2,2744,-533,103,80,168,17,488,-3061,103,80,147,17,-2063,104,103,80,84,0,3087,-2045,103,80,78,7,-1496,-2152,103,80,174,17,2626,-120,103,80,69,0,713,3282,103,80,75,0,1386,211,103,80,66,15,-457,3400,103,80,87,0,-2110,1581,103,80,72,11,795,-1136,103,80,78,10,-445,2431,103,80,90,17,-1437,1900,103,80,78,7,-2181,-2305,103,80,153,17,-339,-1915,103,80,171,7,-2299,2845,103,80,159,0,984,3270,103,80,72,0,3429,1593,103,80,66,7,-2713,-1561,103,80,87,11,-2039,-2825,103,80,165,11,2047,-2423,103,80,0,0,-150,2585,103,80,0,17,-1945,1392,103,80,66,9,-1496,-2589,103,80,162,18,3111,778,103,80,156,0,-1969,-3108,103,80,75,11,358,2290,103,80,6,5,-1780,2916,103,80,165,0,1114,3743,103,80,177,18,169,2668,103,80,102,17,2071,317,103,80,66,0,-1201,2053,103,80,87,0,2874,1227,103,80,78,5,3787,-235,86,68,0,11,3586,663,86,68,84,19,3527,757,86,68,150,10,3515,-1428,86,68,177,17,3456,-672,86,68,174,19,3456,-1605,86,68,84,17,3421,-129,86,68,162,2,3409,13,86,68,72,13,3373,-401,86,68,168,0,3314,-23,86,68,72,3,3243,-519,86,68,81,17,3114,1383,86,68,75,2,3043,-1393,86,68,81,18,2995,1619,86,68,69,5,2995,1029,86,68,78,0,2984,2080,86,68,159,17,2972,-696,86,68,0,11,2913,2493,86,68,162,0,2783,1442,86,68,69,0,2736,166,86,68,66,3,2736,-93,86,68,69,5,2724,-1912,86,68,168,5,2700,-11,86,68,159,0,2688,2210,86,68,69,5,2641,-590,86,68,171,17,2641,-2243,86,68,78,9,2617,-1062,86,68,90,5,2617,-2550,86,68,3,5,2558,-719,86,68,0,5,2428,-1771,86,68,90,0,2346,-1227,86,68,84,8,2145,-2562,86,68,81,11,1720,2423,86,68,57,10,1696,-1594,86,68,78,12,1672,946,86,68,171,5,1637,-1723,86,68,75,4,1637,-3094,86,68,87,5,1625,663,86,68,81,9,1590,2482,86,68,150,7,1590,887,86,68,171,0,1495,-2728,86,68,9,17,1483,-2846,86,68,6,0,1472,-2964,86,68,177,17,1424,2163,86,68,144,17,1342,-649,86,68,69,1,1330,3616,86,68,171,11,1330,-3082,86,68,162,0,1283,3450,86,68,63,11,1283,155,86,68,153,17,1271,1596,86,68,54,11,1129,-719,86,68,75,11,1117,-956,86,68,69,17,1105,2033,86,68,51,0,1105,-2125,86,68,168,10,1082,1359,86,68,144,5,1046,3367,86,68,72,17,1023,2671,86,68,159,15,987,-1629,86,68,90,0,940,2600,86,68,159,17,869,1454,86,68,174,15,857,-23,86,68,159,14,857,-1582,86,68,0,0,751,1359,86,68,111,5,727,-1546,86,68,84,5,727,-1664,86,68,81,17,727,-3117,86,68,153,17,633,3013,86,68,72,17,621,3214,86,68,72,17,621,-2007,86,68,84,5,586,3438,86,68,81,11,527,-2834,86,68,57,17,515,-1912,86,68,84,11,420,3001,86,68,171,17,397,-790,86,68,162,9,373,-1286,86,68,84,15,349,2883,86,68,84,7,349,-2149,86,68,75,11,326,-2468,86,68,81,7,290,3923,86,68,3,11,220,3320,86,68,171,11,184,-838,86,68,168,10,184,-1145,86,68,87,3,172,-1393,86,68,0,0,149,-2420,86,68,75,11,113,2115,86,68,90,7,66,-2668,86,68,162,17,-64,-968,86,68,84,5,-123,-2172,86,68,78,11,-147,-2763,86,68,78,17,-158,2789,86,68,3,17,-158,1607,86,68,162,17,-206,-3129,86,68,75,13,-217,1525,86,68,72,15,-336,3545,86,68,6,17,-336,-1286,86,68,174,11,-383,2647,86,68,0,0,-477,3592,86,68,102,17,-477,2304,86,68,84,17,-501,-2976,86,68,81,0,-513,2919,86,68,87,17,-536,3285,86,68,90,11,-666,1348,86,68,177,3,-702,-2432,86,68,78,7,-725,3781,86,68,18,13,-796,-2928,86,68,72,2,-820,-1818,86,68,81,17,-844,-1912,86,68,171,7,-855,-708,86,68,135,1,-973,2753,86,68,174,5,-997,1974,86,68,87,0,-1009,1348,86,68,9,5,-1080,2552,86,68,60,19,-1103,-2444,86,68,162,18,-1162,-1511,86,68,78,11,-1257,2659,86,68,69,11,-1257,-3046,86,68,81,5,-1269,-2361,86,68,168,17,-1304,2576,86,68,75,11,-1399,2600,86,68,171,17,-1410,1489,86,68,174,10,-1422,3119,86,68,75,7,-1422,2021,86,68,75,10,-1446,426,86,68,111,12,-1505,-2468,86,68,165,7,-1647,2139,86,68,159,19,-1694,3214,86,68,159,17,-1729,1572,86,68,162,17,-1729,-2657,86,68,72,17,-1836,-1735,86,68,60,15,-1977,-2987,86,68,75,11,-2013,3238,86,68,81,9,-2025,214,86,68,177,9,-2119,1194,86,68,156,7,-2155,-1038,86,68,87,17,-2166,-1464,86,68,84,0,-2202,-2468,86,68,159,7,-2214,1182,86,68,63,0,-2226,1997,86,68,69,17,-2296,1950,86,68,159,7,-2403,2576,86,68,51,6,-2415,391,86,68,81,18,-2426,1879,86,68,72,13,-2438,1596,86,68,78,17,-2438,603,86,68,69,7,-2497,-176,86,68,174,17,-2497,-2905,86,68,78,7,-2698,-1346,86,68,87,11,-2710,2245,86,68,153,11,-2710,-1121,86,68,84,7,-2722,2671,86,68,144,17,-2722,-2220,86,68,159,15,-2733,1796,86,68,72,17,2925,1714,86,68,63,1,2641,-2031,86,68,75,0,2617,-1216,86,68,171,11,2499,2718,86,68,60,17,1720,568,86,68,75,2,810,2659,86,68,147,17,231,-2917,86,68,57,5,-182,2163,86,68,78,17,-288,-1582,86,68,174,7,-678,3639,86,68,105,4,-1151,-542,86,68,72,12,-1316,1690,86,68,165,11,-2355,-1641,86,68,87,15,-2604,2919,86,68,66,17,3704,-684,86,68,75,17,2086,2942,86,68,159,9,1767,-1357,86,68,75,3,-395,-2917,86,68,177,11,-1233,-2645,86,68,162,7,-2226,2635,86,68,150,7,3007,698,86,68,153,4,2298,-979,86,68,93,15,1897,-2645,86,68,174,17,1271,899,86,68,81,11,-1836,1643,86,68,162,17,-2190,-3117,86,68,72,7,3137,-625,86,68,177,5,2960,-1794,86,68,78,17,2795,-755,86,68,81,5,1082,1466,86,68,57,17,916,-2999,86,68,51,11,-1316,-1086,86,68,15,0,-1529,3143,86,68,75,17,-2166,1088,86,68,153,7,3291,1726,86,68,153,0,2783,1619,86,68,153,0,1672,-2621,86,68,9,17,1330,2021,86,68,147,0,1294,-802,86,68,156,2,692,2824,86,68,150,4,-182,-1369,86,68,84,13,-477,-2373,86,68,84,7,-1481,-1806,86,68,99,10,-1670,1501,86,68,78,0,-1812,-2220,86,68,81,7,-2403,-389,86,68,171,7,-2604,-1346,86,68,0,5,3539,72,86,68,78,15,-347,3001,86,68,93,10,-2344,-2456,86,68,66,15,-2698,-2704,86,68,174,17,-52,-1983,86,68,165,17,-2214,2942,86,68,75,17,1483,674,86,68,171,2,727,1111,86,68,15,5,-347,2529,86,68,87,17,-938,2115,86,68,174,5,-1966,-1452,86,68,150,17,-2155,-282,86,68,78,7,3102,-2172,86,68,174,17,2676,84,86,68,156,3,822,1938,86,68,174,11,-277,2942,86,68,96,7,-430,-1286,86,68,174,11,-572,3887,86,68,24,11,1814,615,86,68,78,17,397,-3117,86,68,147,11,-2285,3143,86,68,162,7,-2639,1844,86,68,81,17,1094,3521,86,68,159,5,-2107,3037,86,68,165,0,54,-1015,86,68,87,5,-678,-2527,86,68,171,7,2523,-625,86,68,177,10,1176,1489,86,68,57,1,822,1123,86,68,105,0,2865,2671,86,68,78,14,1944,2730,86,68,147,11,1058,2151,86,68,54,0,-2615,2222,86,68,60,11,-147,1442,86,68,153,5,2192,-1038,86,68,177,17,-17,2056,86,68,0,5,857,-2550,86,68,84,7,-1588,-743,86,68,6,5,-1222,2316,86,68,168,9,2263,-1251,86,68,81,9,1389,-2113,86,68,90,17,2995,-471,86,68,84,0,2039,-2739,86,68,168,9,1413,603,86,68,81,5,78,2706,86,68,12,14,-1505,-2255,86,68,81,7,-371,2174,86,68,57,10,-28,-1783,86,68,162,17,-584,-2125,86,68,81,17,-2226,-1912,86,68,159,11,-2107,3297,86,68,0,5,1224,-1145,86,68,63,5,-312,-1204,86,68,84,9,3828,503,74,53,78,1,3805,-418,74,53,177,10,3710,609,74,53,84,18,3675,668,74,53,177,1,3639,-1269,74,53,90,17,3616,172,74,53,159,10,3604,-1021,74,53,9,5,3556,1401,74,53,54,7,3533,-1340,74,53,177,11,3521,-1115,74,53,96,5,3497,1637,74,53,156,17,3474,-572,74,53,177,13,3474,-855,74,53,84,5,3438,-1481,74,53,87,17,3415,1011,74,53,54,2,3403,-595,74,53,84,6,3356,-182,74,53,72,2,3356,-1316,74,53,87,17,3344,-1056,74,53,12,5,3332,1838,74,53,63,14,3332,-111,74,53,162,13,3297,-217,74,53,72,3,3273,-903,74,53,90,5,3261,-135,74,53,72,13,3249,-430,74,53,168,11,3238,1956,74,53,57,2,3214,-1777,74,53,177,19,3178,1897,74,53,150,12,3131,1850,74,53,63,1,3072,-1611,74,53,90,17,3025,-2355,74,53,87,3,3001,2204,74,53,165,9,2966,-135,74,53,153,2,2930,1318,74,53,165,10,2930,-796,74,53,174,4,2930,-2403,74,53,177,5,2919,-1623,74,53,78,7,2907,-1221,74,53,165,11,2883,1791,74,53,60,1,2871,-867,74,53,81,4,2860,2582,74,53,75,11,2765,-1718,74,53,78,18,2718,-406,74,53,78,17,2718,-1812,74,53,78,11,2671,1649,74,53,66,5,2600,-2781,74,53,87,17,2588,609,74,53,159,7,2588,-2119,74,53,78,0,2564,-2225,74,53,168,10,2529,-2745,74,53,174,15,2458,-442,74,53,168,5,2446,-548,74,53,84,7,2434,2617,74,53,60,0,2422,2960,74,53,60,14,2387,-1328,74,53,84,1,2293,78,74,53,156,11,2281,-1068,74,53,90,15,2281,-1647,74,53,177,1,2257,598,74,53,159,5,2234,373,74,53,156,0,2210,-2899,74,53,66,5,2198,-147,74,53,75,3,2186,562,74,53,66,10,2186,-2745,74,53,75,5,2163,-2639,74,53,171,11,2115,-2355,74,53,87,4,2104,-206,74,53,165,0,2080,-784,74,53,69,19,2068,-2627,74,53,171,1,2033,-1966,74,53,168,1,1997,-1103,74,53,69,3,1997,-2615,74,53,84,19,1985,290,74,53,63,11,1974,3338,74,53,57,11,1962,-808,74,53,57,19,1926,-2426,74,53,6,17,1915,279,74,53,156,17,1903,3196,74,53,57,17,1903,2806,74,53,54,5,1856,-1635,74,53,168,10,1844,3362,74,53,51,0,1808,3090,74,53,138,9,1808,-300,74,53,159,4,1761,1212,74,53,168,4,1749,-2887,74,53,72,11,1737,-702,74,53,60,14,1726,2960,74,53,51,5,1726,-1269,74,53,78,4,1714,-3041,74,53,171,17,1643,1176,74,53,165,15,1643,-1127,74,53,75,5,1607,-466,74,53,162,5,1596,-2048,74,53,162,5,1584,2133,74,53,144,0,1560,3031,74,53,156,15,1537,149,74,53,159,17,1478,1105,74,53,72,11,1466,-1304,74,53,69,10,1442,-1422,74,53,72,10,1407,3621,74,53,84,5,1407,3480,74,53,63,0,1371,1602,74,53,144,11,1324,1519,74,53,54,5,1289,2570,74,53,150,7,1289,468,74,53,168,17,1265,-584,74,53,72,0,1253,739,74,53,84,7,1241,-2084,74,53,171,17,1194,-64,74,53,162,10,1182,243,74,53,150,5,1147,326,74,53,150,11,1147,-1221,74,53,57,18,1088,-1422,74,53,87,0,1005,1696,74,53,153,17,1005,-1718,74,53,78,17,993,-135,74,53,72,7,993,-1198,74,53,72,13,981,2818,74,53,66,0,981,-2001,74,53,78,0,958,3704,74,53,78,10,958,-2474,74,53,171,17,946,-1824,74,53,78,17,922,-595,74,53,165,15,922,-3123,74,53,51,10,863,-808,74,53,81,18,828,1743,74,53,168,5,733,3196,74,53,165,17,710,3621,74,53,0,0,686,-2863,74,53,57,17,674,-938,74,53,162,12,663,2925,74,53,66,3,639,-3123,74,53,60,11,627,3586,74,53,90,5,615,-1812,74,53,81,5,615,-2828,74,53,57,3,603,1743,74,53,168,1,603,1519,74,53,138,12,592,2039,74,53,0,12,568,-359,74,53,69,12,568,-1221,74,53,87,7,556,2511,74,53,177,17,544,-2048,74,53,84,7,521,2641,74,53,171,0,485,2275,74,53,90,17,485,-2296,74,53,174,7,438,-891,74,53,72,19,403,3669,74,53,96,11,391,-1009,74,53,168,6,391,-1080,74,53,84,18,379,2759,74,53,84,2,379,-2308,74,53,84,14,344,2535,74,53,93,17,344,-1729,74,53,177,11,332,-1151,74,53,177,2,320,-1529,74,53,87,7,273,3751,74,53,99,7,273,3125,74,53,78,11,273,1932,74,53,9,2,273,-1080,74,53,177,1,273,-1966,74,53,165,9,261,-950,74,53,84,3,261,-1151,74,53,87,3,225,2358,74,53,9,5,202,2747,74,53,9,11,178,-1056,74,53,87,1,166,-950,74,53,84,19,131,-1635,74,53,174,11,131,-2084,74,53,165,7,119,3645,74,53,15,11,84,-2556,74,53,165,7,1,-1363,74,53,87,14,-11,2369,74,53,87,17,-23,-1103,74,53,177,14,-93,1838,74,53,93,11,-141,3881,74,53,12,17,-141,2074,74,53,171,11,-141,1956,74,53,90,12,-153,3019,74,53,90,5,-200,-1753,74,53,81,17,-247,2298,74,53,0,17,-247,-1198,74,53,84,6,-247,-2781,74,53,171,17,-294,1554,74,53,81,0,-318,-2840,74,53,174,0,-330,3822,74,53,15,11,-377,-1056,74,53,81,18,-389,2039,74,53,78,9,-412,3173,74,53,87,0,-412,2747,74,53,90,5,-412,1306,74,53,174,5,-412,-1611,74,53,171,17,-436,-2733,74,53,177,11,-471,-1800,74,53,168,15,-483,-1115,74,53,81,18,-495,-1044,74,53,81,18,-495,-2875,74,53,174,17,-507,1578,74,53,93,7,-519,1330,74,53,84,1,-519,-1635,74,53,171,5,-542,2842,74,53,177,0,-554,2275,74,53,177,0,-554,1932,74,53,87,17,-578,-1741,74,53,78,17,-590,1318,74,53,177,3,-590,-2025,74,53,81,17,-625,-1210,74,53,171,1,-649,-2155,74,53,84,11,-660,1590,74,53,3,13,-672,1897,74,53,0,19,-684,3031,74,53,9,3,-684,-1647,74,53,84,17,-708,2452,74,53,171,5,-708,1779,74,53,0,19,-719,-1328,74,53,84,7,-719,-1788,74,53,171,17,-743,1354,74,53,90,3,-767,-3135,74,53,168,11,-779,-1599,74,53,84,7,-838,-1493,74,53,174,1,-849,-1718,74,53,84,7,-861,-1186,74,53,168,5,-885,-796,74,53,129,1,-908,3610,74,53,156,7,-920,1968,74,53,177,10,-920,1826,74,53,93,5,-956,2251,74,53,174,3,-1015,2948,74,53,84,17,-1015,1720,74,53,177,10,-1038,-1812,74,53,81,0,-1038,-2651,74,53,162,17,-1050,3007,74,53,171,7,-1074,-1918,74,53,78,1,-1121,-2603,74,53,159,13,-1133,3220,74,53,171,11,-1157,1389,74,53,93,5,-1227,1554,74,53,168,17,-1239,1011,74,53,144,2,-1251,-1777,74,53,72,2,-1251,-2875,74,53,81,14,-1310,184,74,53,27,18,-1322,3019,74,53,87,17,-1346,-383,74,53,87,9,-1346,-454,74,53,177,3,-1357,1873,74,53,75,17,-1369,-867,74,53,93,7,-1428,-1694,74,53,39,1,-1464,326,74,53,117,12,-1475,2452,74,53,165,17,-1487,1732,74,53,75,7,-1487,-182,74,53,171,9,-1499,2629,74,53,174,11,-1535,3326,74,53,162,17,-1605,1543,74,53,78,7,-1617,-997,74,53,0,0,-1653,54,74,53,120,11,-1653,-2001,74,53,87,2,-1724,-820,74,53,81,9,-1759,-3041,74,53,174,7,-1783,-2462,74,53,177,7,-1818,1058,74,53,105,12,-1853,-2107,74,53,72,5,-1865,1472,74,53,162,7,-1877,2712,74,53,75,10,-1889,-2922,74,53,165,7,-1936,-666,74,53,168,15,-1948,-430,74,53,75,7,-1972,-2745,74,53,75,7,-1983,2783,74,53,75,17,-1983,1507,74,53,165,17,-1995,-1836,74,53,66,13,-2054,-1446,74,53,156,5,-2078,-300,74,53,78,0,-2090,-938,74,53,81,0,-2090,-1765,74,53,72,7,-2090,-1895,74,53,69,10,-2149,-1127,74,53,90,17,-2149,-1800,74,53,72,7,-2149,-2214,74,53,66,10,-2231,42,74,53,81,17,-2255,2074,74,53,66,0,-2267,2169,74,53,66,0,-2267,196,74,53,168,15,-2267,-123,74,53,84,17,-2314,-466,74,53,168,17,-2350,-1907,74,53,156,15,-2361,-1221,74,53,87,7,-2373,-1056,74,53,87,7,-2385,716,74,53,69,11,-2397,-2651,74,53,78,7,-2420,3007,74,53,159,5,-2444,2062,74,53,66,17,-2456,1968,74,53,72,15,-2479,-595,74,53,75,7,-2491,385,74,53,81,1,-2515,66,74,53,171,15,-2515,-418,74,53,81,0,-2562,2110,74,53,150,7,-2598,-1221,74,53,87,19,-2621,-2603,74,53,168,7,-2657,-324,74,53,168,7,-2668,-619,74,53,174,17,-2680,-926,74,53,84,7,-2704,1011,74,53,84,10,-2716,-111,74,53,168,17,-2739,2145,74,53,66,17,-2739,1070,74,53,174,17,-2739,-430,74,53,81,11,-2739,-855,74,53,177,7,3580,562,74,53,84,1,3509,668,74,53,75,12,2883,78,74,53,63,3,2694,255,74,53,66,1,2541,2464,74,53,147,0,2529,-170,74,53,162,0,2127,-643,74,53,168,5,1997,2263,74,53,147,5,1832,-631,74,53,69,7,1478,2381,74,53,147,9,639,-1351,74,53,177,17,521,1743,74,53,75,0,355,-2804,74,53,63,11,-282,-1387,74,53,174,5,-1216,-631,74,53,171,5,-1535,1082,74,53,69,16,-1783,846,74,53,105,18,-2255,-206,74,53,81,7,-2267,-784,74,53,165,2,3887,-418,74,53,174,5,2399,-1848,74,53,0,17,2033,-584,74,53,168,10,1915,1035,74,53,165,0,1324,-1907,74,53,78,11,1241,-2686,74,53,63,17,1040,2464,74,53,156,17,792,-3017,74,53,144,11,674,-1115,74,53,165,0,556,-938,74,53,159,17,-306,-1718,74,53,171,11,-542,2558,74,53,90,17,-1405,3586,74,53,72,12,-2220,-2237,74,53,156,4,-2515,-2686,74,53,81,7,3568,834,74,53,54,5,3202,1720,74,53,63,17,2092,-1316,74,53,156,1,1785,704,74,53,78,0,1052,-572,74,53,72,2,970,1802,74,53,63,7,792,-2722,74,53,147,16,-1204,-2474,74,53,162,18,-1889,1543,74,53,165,19,3568,1672,74,53,156,13,2718,-324,74,53,168,4,2552,2771,74,53,150,0,2352,2724,74,53,150,5,1537,-2403,74,53,84,0,863,3551,74,53,171,17,-2397,-300,74,53,174,7,-2562,2428,74,53,144,6,3745,893,74,53,90,9,3072,2310,74,53,168,0,1938,-1021,74,53,66,3,934,-879,74,53,171,7,651,-2225,74,53,177,7,-814,-2391,74,53,162,0,-1558,1897,74,53,165,17,-1853,2617,74,53,168,18,-1972,137,74,53,87,0,3923,350,74,53,81,0,3840,-64,74,53,0,10,2493,-2273,74,53,171,5,2104,-2497,74,53,177,10,1005,2003,74,53,150,17,852,1365,74,53,30,10,710,-2674,74,53,72,7,-1109,-418,74,53,138,12,-2149,1743,74,53,75,0,3497,1483,74,53,153,0,3025,-1103,74,53,78,5,2257,2842,74,53,153,17,1218,1543,74,53,54,1,993,1294,74,53,48,2,-271,-2107,74,53,165,0,-1877,1271,74,53,141,9,-2728,-28,74,53,168,7,3403,-64,74,53,162,1,3285,1188,74,53,168,5,1135,-3017,74,53,48,17,922,-1292,74,53,78,12,816,-2875,74,53,147,16,-566,-1824,74,53,78,17,-2031,763,74,53,147,15,1466,1956,74,53,54,5,1371,-843,74,53,153,5,1064,-867,74,53,162,0,-1582,-3135,74,53,177,17,-1830,-1635,74,53,153,17,-1913,-926,74,53,162,17,-2373,2641,74,53,51,7,-2468,2877,74,53,69,7,-2527,633,74,53,66,7,3686,-76,74,53,90,10,2576,1637,74,53,69,0,1241,2121,74,53,51,17,710,-1777,74,53,171,11,-2373,-2828,74,53,81,7,-1310,2913,74,53,81,5,-1322,-2887,74,53,78,11,-2657,-2119,74,53,72,7,1903,409,74,53,156,9,1418,-950,74,53,63,0,698,-2001,74,53,90,7,-176,-1092,74,53,84,10,-1227,-477,74,53,165,2,-1712,-1009,74,53,177,15,-2066,1483,74,53,162,17,2706,-1198,74,53,171,5,1336,1094,74,53,72,2,462,-2225,74,53,81,17,2930,2169,74,53,72,0,-944,-1859,74,53,168,17,-1617,2830,74,53,168,11,2883,2121,74,53,66,17,2304,-1564,74,53,87,15,1371,-2320,74,53,87,17,1182,2617,74,53,66,14,556,-3123,74,53,150,7,3108,-1458,74,53,174,10,1407,-2013,74,53,177,17,1111,-1800,74,53,75,17,-412,3562,74,53,99,17,2104,3303,74,53,72,17,1525,3539,74,53,81,11,1289,999,74,53,168,11,-696,2039,74,53,0,2,-1605,3066,74,53,81,8,-1251,1932,74,53,78,10,2588,1554,74,53,162,0,-365,-2155,74,53,171,11,-1133,-1611,74,53,78,14,438,-2096,74,53,168,7,3937,-96,56,44,177,5,3914,140,56,44,78,7,3902,-533,56,44,174,4,3855,104,56,44,81,5,3713,22,56,44,90,0,3713,-285,56,44,93,0,3630,-1207,56,44,0,10,3583,-935,56,44,0,17,3548,-2,56,44,168,3,3536,-1644,56,44,177,17,3489,589,56,44,78,2,3441,-191,56,44,165,3,3406,1463,56,44,159,17,3370,-1502,56,44,177,11,3347,-1254,56,44,177,3,3335,223,56,44,156,1,3323,-1951,56,44,90,11,3240,1545,56,44,75,17,3146,-2234,56,44,0,17,3075,1073,56,44,165,11,3016,-2258,56,44,84,19,2992,-1892,56,44,78,11,2957,1994,56,44,66,17,2933,2632,56,44,75,5,2910,-2601,56,44,90,0,2827,2101,56,44,66,14,2815,-2199,56,44,3,0,2780,1983,56,44,150,12,2780,-1786,56,44,168,18,2768,1356,56,44,72,0,2733,-1337,56,44,90,7,2697,-2884,56,44,3,0,2674,-888,56,44,84,11,2674,-1597,56,44,96,2,2650,-1348,56,44,87,17,2638,1356,56,44,69,0,2626,-1856,56,44,84,2,2579,-37,56,44,159,0,2532,-557,56,44,84,17,2508,-2671,56,44,84,3,2496,-1502,56,44,0,9,2473,3057,56,44,159,5,2449,-1360,56,44,84,17,2449,-2211,56,44,78,0,2402,-250,56,44,75,11,2366,163,56,44,63,14,2343,2573,56,44,60,5,2343,-1738,56,44,87,12,2319,2951,56,44,150,12,2272,-770,56,44,84,5,2248,506,56,44,69,2,2248,-1431,56,44,81,9,2236,2951,56,44,150,2,2225,-215,56,44,165,3,2201,-2825,56,44,66,5,2142,400,56,44,66,0,2142,-2435,56,44,87,3,2071,-3132,56,44,144,18,1941,-2211,56,44,12,17,1906,-3038,56,44,78,17,1835,1923,56,44,150,5,1835,376,56,44,159,9,1823,-167,56,44,69,0,1788,-1963,56,44,66,11,1788,-2057,56,44,150,18,1717,-1502,56,44,165,2,1717,-2317,56,44,87,0,1693,482,56,44,72,19,1681,2774,56,44,153,18,1669,-1927,56,44,156,10,1646,-2376,56,44,174,4,1634,2998,56,44,60,5,1587,-2730,56,44,102,7,1575,34,56,44,69,0,1563,-368,56,44,75,19,1551,3258,56,44,51,5,1528,825,56,44,81,11,1516,3341,56,44,150,5,1492,943,56,44,168,5,1457,-805,56,44,66,10,1433,-2601,56,44,87,7,1421,-1809,56,44,165,7,1410,1144,56,44,156,12,1374,3542,56,44,165,17,1374,908,56,44,171,2,1374,-2187,56,44,3,5,1362,2620,56,44,153,5,1315,553,56,44,171,17,1315,-132,56,44,162,15,1280,3672,56,44,168,11,1268,1486,56,44,54,3,1268,-1537,56,44,84,3,1244,2479,56,44,60,17,1232,1049,56,44,78,7,1232,-2282,56,44,84,17,1209,2727,56,44,69,0,1209,-2553,56,44,78,7,1197,-3097,56,44,51,5,1185,3057,56,44,159,2,1173,-1372,56,44,12,5,1173,-2104,56,44,78,17,1138,2703,56,44,69,17,1079,305,56,44,63,0,1067,-1998,56,44,168,11,1032,3471,56,44,159,5,1008,-1786,56,44,165,17,973,3010,56,44,165,19,961,-2152,56,44,171,15,937,-26,56,44,66,2,925,1569,56,44,171,0,925,-1431,56,44,90,5,914,3246,56,44,75,10,914,-1738,56,44,81,10,902,57,56,44,69,15,890,1959,56,44,75,5,854,-616,56,44,165,15,854,-1856,56,44,84,11,843,3412,56,44,156,17,843,3116,56,44,165,14,843,-734,56,44,81,18,843,-1644,56,44,171,18,784,-852,56,44,174,17,784,-1620,56,44,84,17,725,1274,56,44,21,14,654,-2719,56,44,66,7,642,-2152,56,44,87,0,630,3329,56,44,168,0,630,-1030,56,44,159,17,618,1971,56,44,90,19,559,2573,56,44,87,17,488,2349,56,44,93,7,476,3187,56,44,78,7,476,1959,56,44,96,0,465,3246,56,44,78,17,441,2561,56,44,177,17,441,-1904,56,44,81,17,406,-2447,56,44,87,7,370,3920,56,44,0,7,323,2467,56,44,102,17,276,-1018,56,44,84,3,205,-1998,56,44,162,15,146,1734,56,44,39,2,75,1876,56,44,6,2,51,2857,56,44,105,10,39,-2494,56,44,78,17,-8,3589,56,44,18,5,-8,-1278,56,44,174,0,-31,-2967,56,44,168,14,-43,2786,56,44,9,17,-43,-2518,56,44,81,17,-55,-2766,56,44,75,11,-67,2573,56,44,96,12,-67,-1856,56,44,75,7,-79,-1278,56,44,174,14,-91,1770,56,44,0,11,-102,-3120,56,44,165,9,-173,2857,56,44,96,11,-209,3376,56,44,0,11,-220,1392,56,44,153,5,-256,-1325,56,44,84,10,-268,-1124,56,44,174,13,-279,2868,56,44,3,17,-279,1723,56,44,87,17,-386,2927,56,44,0,17,-386,-994,56,44,171,9,-421,1392,56,44,84,5,-433,-2849,56,44,87,7,-445,-1561,56,44,171,7,-457,-1219,56,44,81,0,-504,-2447,56,44,87,0,-516,-2045,56,44,78,11,-528,1758,56,44,90,17,-563,-2896,56,44,171,7,-587,-2435,56,44,84,0,-598,3388,56,44,99,10,-610,2183,56,44,90,17,-657,-1467,56,44,84,1,-693,1687,56,44,90,3,-693,-1585,56,44,174,7,-728,1439,56,44,177,1,-740,3660,56,44,99,17,-740,3459,56,44,12,3,-764,-1148,56,44,168,11,-799,-2707,56,44,156,2,-858,-1313,56,44,168,1,-882,-2199,56,44,81,19,-906,3695,56,44,117,18,-906,1746,56,44,93,15,-906,-2140,56,44,78,19,-1012,1286,56,44,12,10,-1083,3648,56,44,87,12,-1095,1356,56,44,9,10,-1095,-722,56,44,51,12,-1154,2738,56,44,66,11,-1213,1286,56,44,87,15,-1236,-1632,56,44,162,14,-1248,-2163,56,44,168,0,-1260,1628,56,44,75,5,-1307,2124,56,44,75,10,-1319,2715,56,44,162,11,-1319,-3144,56,44,81,7,-1354,3636,56,44,72,12,-1378,3518,56,44,162,12,-1378,-3144,56,44,171,7,-1390,-155,56,44,165,9,-1402,3412,56,44,69,17,-1473,-2352,56,44,168,7,-1484,530,56,44,54,15,-1508,-1266,56,44,168,18,-1532,-1195,56,44,84,18,-1543,1203,56,44,66,12,-1555,1475,56,44,78,4,-1555,-2754,56,44,165,19,-1591,3282,56,44,72,11,-1638,3530,56,44,78,11,-1638,-1549,56,44,69,5,-1650,-2116,56,44,90,9,-1673,2443,56,44,171,17,-1709,2325,56,44,69,9,-1709,-663,56,44,177,2,-1756,778,56,44,18,2,-1756,-1077,56,44,87,14,-1827,3022,56,44,171,3,-1850,-652,56,44,81,15,-1874,1947,56,44,153,7,-1898,3128,56,44,81,18,-1910,3435,56,44,165,18,-1921,2597,56,44,165,0,-1921,-1148,56,44,177,17,-1933,-2553,56,44,171,17,-1957,-2352,56,44,168,17,-1992,1782,56,44,69,0,-2004,-49,56,44,81,19,-2004,-982,56,44,81,0,-2016,-1266,56,44,3,9,-2028,-238,56,44,168,0,-2051,1959,56,44,156,17,-2051,-2742,56,44,78,17,-2099,1120,56,44,153,7,-2099,919,56,44,63,2,-2122,-1537,56,44,168,17,-2134,494,56,44,93,15,-2134,45,56,44,171,17,-2134,-1939,56,44,69,10,-2146,-2541,56,44,78,7,-2169,2750,56,44,72,17,-2181,-1573,56,44,174,0,-2205,-1821,56,44,162,17,-2217,-1986,56,44,72,14,-2264,3081,56,44,162,11,-2288,2585,56,44,144,17,-2311,695,56,44,75,0,-2311,-569,56,44,165,11,-2311,-935,56,44,84,17,-2323,-108,56,44,81,0,-2358,211,56,44,81,5,-2358,-2943,56,44,75,7,-2429,1392,56,44,69,3,-2429,-2860,56,44,171,7,-2441,1451,56,44,69,3,-2465,-2482,56,44,66,12,-2547,-770,56,44,171,7,-2571,-2187,56,44,153,5,-2606,-1597,56,44,87,7,-2618,-179,56,44,171,11,-2630,2762,56,44,144,13,-2713,-1006,56,44,81,7,-2713,-1195,56,44,174,15,-2736,506,56,44,57,7,-2748,-923,56,44,84,7,3878,541,56,44,168,5,2862,-1301,56,44,87,17,2721,2609,56,44,72,0,2555,-817,56,44,93,17,2496,2502,56,44,147,0,2461,2396,56,44,147,2,2248,2408,56,44,144,2,2225,3046,56,44,150,19,2225,2679,56,44,60,14,1587,2750,56,44,153,17,1410,530,56,44,171,0,1398,-1278,56,44,66,17,1339,2821,56,44,159,14,1197,3424,56,44,72,0,925,-793,56,44,81,7,772,2561,56,44,66,0,630,-2896,56,44,147,0,524,1356,56,44,120,11,512,-722,56,44,162,2,476,-2872,56,44,57,17,276,-2979,56,44,141,10,122,-2352,56,44,165,14,39,1640,56,44,60,5,-1803,2750,56,44,168,15,-1850,-1821,56,44,150,2,-1992,1097,56,44,150,15,-2028,3305,56,44,174,2,-2406,790,56,44,66,11,-2583,-2518,56,44,159,11,-2654,-2,56,44,171,7,-2748,849,56,44,69,7,3217,-1018,56,44,90,4,3181,-829,56,44,84,4,2674,2136,56,44,153,10,2461,-722,56,44,87,10,1870,-2482,56,44,3,15,1327,-581,56,44,159,18,1303,-1443,56,44,9,5,1138,1404,56,44,57,11,996,1876,56,44,60,17,961,2361,56,44,153,15,784,3270,56,44,75,17,193,3636,56,44,102,5,-8,2502,56,44,9,0,-244,2632,56,44,174,5,-587,3105,56,44,93,15,-799,1297,56,44,90,15,-1095,3128,56,44,171,5,-1224,-1880,56,44,78,10,-1508,896,56,44,60,10,-1768,104,56,44,114,0,-2039,1581,56,44,75,5,-2063,-3108,56,44,159,0,-2087,1392,56,44,165,2,-2099,-1396,56,44,78,0,-2748,1864,56,44,165,11,2851,-1077,56,44,171,5,2792,2620,56,44,165,14,2296,-911,56,44,0,9,1941,-1148,56,44,66,15,1729,-1786,56,44,162,4,1173,1026,56,44,171,0,1150,2077,56,44,48,7,1126,-167,56,44,162,2,1079,-2518,56,44,78,14,937,-2742,56,44,57,16,890,-132,56,44,162,0,618,3081,56,44,162,11,193,3506,56,44,3,11,-563,-2364,56,44,81,9,-929,-1207,56,44,75,5,-1165,3282,56,44,75,17,-1189,-2376,56,44,168,5,-1390,1085,56,44,66,2,-1402,482,56,44,111,18,-1413,-368,56,44,0,9,-1473,1309,56,44,159,2,-1543,2408,56,44,75,17,-1886,-2352,56,44,171,7,-1910,-770,56,44,75,7,-2358,1616,56,44,168,14,-2547,-982,56,44,81,11,3689,1061,56,44,48,0,2485,140,56,44,66,5,2189,-510,56,44,78,11,2e3,-900,56,44,66,12,1941,2231,56,44,54,5,1658,-1242,56,44,168,5,1244,-1408,56,44,15,5,1209,1427,56,44,144,1,1150,1593,56,44,57,0,1079,-628,56,44,165,13,-598,2124,56,44,0,17,-634,-2955,56,44,168,15,-1083,1569,56,44,84,7,-1224,-392,56,44,66,2,-1295,-1715,56,44,156,1,-1567,2916,56,44,171,10,-1744,1888,56,44,156,17,-2217,1758,56,44,78,0,-2642,1014,56,44,0,0,3737,683,56,44,87,15,3063,-368,56,44,57,5,2685,1581,56,44,159,0,1764,-1904,56,44,69,17,1646,3246,56,44,147,9,1599,3176,56,44,150,2,1386,-1467,56,44,6,5,1244,-132,56,44,162,2,1209,-1065,56,44,156,0,1114,-2719,56,44,150,17,347,1923,56,44,9,2,276,-1219,56,44,84,18,98,-1372,56,44,87,7,75,-1797,56,44,72,5,-468,2550,56,44,0,18,-551,-1230,56,44,171,5,-835,-2837,56,44,72,18,-1130,-2671,56,44,72,7,-1366,2821,56,44,165,17,-2335,81,56,44,171,17,-2382,-959,56,44,174,7,-2417,-1939,56,44,153,7,3134,707,56,44,63,14,2437,-1691,56,44,0,17,1941,-2128,56,44,117,0,1693,3494,56,44,162,5,1339,-1656,56,44,75,0,1292,-1030,56,44,156,0,-67,1498,56,44,147,10,-1035,-675,56,44,42,1,-1154,-982,56,44,171,4,-1224,3400,56,44,162,5,-1236,2242,56,44,165,19,-2158,2656,56,44,66,17,-2736,-356,56,44,168,7,3217,1475,56,44,171,0,1693,2892,56,44,57,0,1540,754,56,44,81,0,1067,-3049,56,44,48,11,1032,1805,56,44,147,17,-941,-841,56,44,42,12,-2169,-770,56,44,162,15,-2347,1994,56,44,159,7,-2748,-285,56,44,165,17,3370,1675,56,44,66,17,2532,2361,56,44,150,5,2449,-628,56,44,84,17,39,3672,56,44,15,11,-150,-1278,56,44,84,14,-1177,-1384,56,44,159,5,-1461,2112,56,44,165,12,949,1947,56,44,156,0,-79,2963,56,44,6,17,-1402,-486,56,44,90,3,-1969,-368,56,44,165,15,-2571,-2022,56,44,150,7,-2748,967,56,44,75,19,2626,2266,56,44,69,0,2189,-285,56,44,165,0,51,-1738,56,44,72,10,866,3199,56,44,75,0,-1437,-592,56,44,0,10,-2276,1097,56,44,57,14,2898,-1514,56,44,174,12,2343,624,56,44,165,10,1398,2821,56,44,69,9,453,-1053,56,44,75,0,-988,3069,56,44,177,12,-1354,2065,56,44,75,10,-2264,104,56,44,78,7,665,3152,56,44,165,0,-929,-2352,56,44,69,15,807,175,56,44,159,2,-1106,1451,56,44,90,10,1811,-1443,56,44,72,3,890,-994,56,44,81,0,-1591,967,56,44,60,12,-1803,2030,56,44,150,17,-79,-1053,56,44,177,5,-2276,624,56,44,171,12,2449,2148,56,44,156,12,2177,305,56,44,66,0,-2181,1345,56,44,78,15,-1083,3057,56,44,171,17,665,-1289,56,44,177,0,-1189,-2860,56,44,168,15,-1768,3329,56,44,69,10,-2252,-37,56,44,81,17,1847,-2034,56,44,138,18,3051,2101,56,44,69,17,-1095,-829,56,44,63,2,3931,-303,44,32,171,17,3908,406,44,32,171,0,3872,-480,44,32,84,4,3813,-468,44,32,174,10,3802,559,44,32,168,18,3790,288,44,32,162,7,3790,-516,44,32,81,2,3754,-575,44,32,168,2,3648,1421,44,32,129,19,3648,984,44,32,60,14,3530,1032,44,32,48,15,3506,-398,44,32,177,0,3459,1055,44,32,141,15,3459,-917,44,32,0,5,3447,1681,44,32,69,2,3447,-350,44,32,171,5,3424,-1130,44,32,6,17,3376,488,44,32,69,15,3376,-279,44,32,75,15,3353,1221,44,32,168,5,3294,429,44,32,156,3,3235,-2063,44,32,90,7,3223,-67,44,32,162,5,3199,1138,44,32,165,15,3176,1988,44,32,150,12,3176,1788,44,32,63,9,3140,2012,44,32,60,12,3093,1445,44,32,165,0,3093,-1957,44,32,81,0,3069,-528,44,32,177,17,3046,1492,44,32,72,0,3034,-2417,44,32,177,17,3022,1551,44,32,72,5,3010,-2004,44,32,75,5,3010,-2205,44,32,81,19,2963,453,44,32,153,15,2963,-1721,44,32,171,17,2963,-2051,44,32,165,12,2951,1173,44,32,78,17,2951,654,44,32,63,2,2951,-929,44,32,168,10,2904,-717,44,32,87,17,2904,-2453,44,32,177,11,2868,2414,44,32,162,0,2833,1929,44,32,63,5,2833,866,44,32,78,0,2821,-2276,44,32,0,2,2821,-2477,44,32,177,11,2809,370,44,32,153,15,2809,-138,44,32,63,4,2786,1114,44,32,78,5,2750,-2299,44,32,84,5,2750,-2831,44,32,9,6,2738,1516,44,32,69,5,2727,-468,44,32,168,0,2727,-799,44,32,171,10,2715,1977,44,32,57,1,2703,-1543,44,32,99,11,2703,-2760,44,32,6,17,2691,-2571,44,32,96,17,2668,2579,44,32,156,0,2656,-1910,44,32,78,15,2644,642,44,32,159,0,2620,-374,44,32,168,11,2620,-717,44,32,87,15,2609,2744,44,32,150,0,2597,-2606,44,32,0,17,2561,-2063,44,32,165,0,2526,28,44,32,69,0,2526,-1791,44,32,0,15,2502,2024,44,32,144,19,2502,1681,44,32,69,0,2455,-976,44,32,90,10,2443,-1425,44,32,87,7,2420,-1910,44,32,87,0,2396,-2299,44,32,81,14,2384,-2240,44,32,78,15,2360,-1449,44,32,87,15,2325,-1850,44,32,174,0,2313,-1496,44,32,87,4,2242,-3114,44,32,156,14,2219,-2961,44,32,159,5,2195,-1213,44,32,165,9,2183,-622,44,32,78,10,2171,-2689,44,32,168,5,2160,-2925,44,32,153,7,2148,3146,44,32,150,12,2148,-1224,44,32,162,9,2136,-1437,44,32,165,14,2112,-1071,44,32,162,11,2089,-2288,44,32,3,5,2077,-2087,44,32,93,17,2065,3134,44,32,147,15,2006,-2914,44,32,60,7,1994,-2488,44,32,0,17,1923,-2760,44,32,69,10,1888,3311,44,32,144,0,1864,1764,44,32,162,12,1805,63,44,32,156,18,1782,2591,44,32,60,14,1782,-1567,44,32,78,3,1770,2154,44,32,54,10,1758,2296,44,32,54,5,1746,2496,44,32,60,10,1746,-1850,44,32,69,7,1723,-1709,44,32,165,4,1723,-2382,44,32,90,0,1711,725,44,32,168,2,1652,-2028,44,32,159,10,1628,-279,44,32,72,9,1628,-2429,44,32,84,4,1616,559,44,32,171,10,1616,288,44,32,63,0,1616,-1295,44,32,165,17,1569,2567,44,32,153,15,1557,99,44,32,69,0,1545,701,44,32,81,12,1534,-421,44,32,72,18,1534,-1319,44,32,69,0,1498,-2217,44,32,0,17,1463,-2784,44,32,30,17,1439,2425,44,32,60,5,1427,3418,44,32,60,15,1416,2319,44,32,150,17,1404,2236,44,32,57,5,1404,-2949,44,32,66,7,1392,-705,44,32,156,1,1380,2981,44,32,159,5,1380,-126,44,32,162,15,1368,4,44,32,69,9,1345,63,44,32,69,9,1333,-43,44,32,159,14,1309,-528,44,32,69,15,1309,-929,44,32,63,5,1297,-976,44,32,153,0,1286,-43,44,32,69,10,1286,-669,44,32,72,17,1286,-2654,44,32,159,17,1262,-3032,44,32,147,7,1250,819,44,32,87,11,1250,547,44,32,171,5,1250,-2760,44,32,51,0,1215,-811,44,32,153,5,1191,-291,44,32,162,0,1144,-3150,44,32,138,17,1132,-90,44,32,72,10,1120,1646,44,32,60,2,1108,-3091,44,32,48,17,1085,-2583,44,32,75,14,1073,3630,44,32,84,2,1049,63,44,32,156,2,1049,-2394,44,32,78,7,1038,-2335,44,32,81,7,1026,-1071,44,32,156,17,1014,3618,44,32,174,2,1002,-835,44,32,78,5,978,2744,44,32,66,5,967,-1142,44,32,162,3,955,-2866,44,32,147,17,943,-1484,44,32,6,18,931,264,44,32,159,9,908,-197,44,32,165,9,908,-2701,44,32,150,16,896,-1638,44,32,177,4,872,240,44,32,162,9,872,-1402,44,32,177,10,849,3052,44,32,165,5,849,2532,44,32,156,15,849,1563,44,32,177,14,849,-2217,44,32,171,15,813,3453,44,32,72,17,813,2874,44,32,150,10,801,3831,44,32,168,5,801,2815,44,32,147,2,789,2083,44,32,165,5,778,1693,44,32,81,5,766,-1024,44,32,75,12,766,-1343,44,32,84,17,754,3819,44,32,174,7,754,3571,44,32,87,2,754,-787,44,32,81,10,742,1173,44,32,15,0,730,-1827,44,32,174,5,695,-882,44,32,165,5,695,-1484,44,32,171,0,683,-3055,44,32,150,4,671,-2477,44,32,6,17,636,-2075,44,32,84,10,612,-1721,44,32,168,15,600,1445,44,32,129,5,589,3370,44,32,168,5,577,-693,44,32,165,2,565,3512,44,32,177,2,530,2036,44,32,90,7,518,3748,44,32,93,7,494,-2063,44,32,81,11,482,2024,44,32,3,7,482,-1142,44,32,168,7,482,-1850,44,32,174,11,471,1362,44,32,33,12,459,-2358,44,32,84,7,447,3441,44,32,81,9,435,2083,44,32,96,0,435,-2665,44,32,162,11,423,3595,44,32,96,2,412,-2051,44,32,168,7,400,-1484,44,32,171,7,388,2107,44,32,96,17,388,-2370,44,32,174,7,376,-2866,44,32,150,11,341,-1071,44,32,87,9,329,1292,44,32,33,10,329,-799,44,32,75,15,293,3689,44,32,9,10,293,1764,44,32,129,5,293,-528,44,32,162,2,282,-2252,44,32,78,5,246,2473,44,32,15,14,234,-2606,44,32,162,7,234,-2748,44,32,63,17,234,-3150,44,32,63,11,223,3052,44,32,84,11,211,3772,44,32,99,17,211,1965,44,32,3,17,199,2567,44,32,12,17,163,3453,44,32,90,11,163,-2630,44,32,162,7,152,2177,44,32,90,17,140,3512,44,32,96,10,140,-1260,44,32,174,7,140,-1543,44,32,87,10,128,1882,44,32,105,15,104,-2288,44,32,75,0,81,-2760,44,32,66,17,69,-1295,44,32,177,19,57,-2087,44,32,168,7,57,-2335,44,32,78,13,45,-2004,44,32,162,17,22,-1827,44,32,162,7,10,2307,44,32,177,17,-14,-1437,44,32,87,9,-61,-1165,44,32,87,17,-73,3489,44,32,12,5,-108,3241,44,32,87,11,-108,1540,44,32,150,14,-179,3819,44,32,12,11,-179,3229,44,32,84,0,-215,3028,44,32,0,0,-226,3571,44,32,99,7,-238,2815,44,32,3,0,-238,2579,44,32,174,0,-250,2402,44,32,3,11,-250,2177,44,32,165,7,-250,-2618,44,32,84,2,-274,-2016,44,32,75,17,-285,-917,44,32,174,14,-297,3607,44,32,102,17,-309,3300,44,32,87,11,-309,2603,44,32,87,0,-309,-1650,44,32,81,0,-321,1492,44,32,168,17,-321,-1130,44,32,84,9,-344,1988,44,32,168,9,-356,2709,44,32,0,10,-368,-1721,44,32,81,10,-392,-1543,44,32,171,7,-392,-2370,44,32,177,7,-404,-2524,44,32,177,7,-415,-953,44,32,171,13,-427,-1059,44,32,81,1,-439,3252,44,32,177,10,-451,2922,44,32,177,15,-486,1481,44,32,174,0,-498,2792,44,32,87,14,-498,-988,44,32,171,18,-510,-1508,44,32,81,17,-533,1658,44,32,93,18,-557,-3020,44,32,168,7,-569,-1e3,44,32,168,15,-581,3158,44,32,3,11,-604,1929,44,32,87,0,-628,3311,44,32,99,15,-640,3241,44,32,99,11,-640,1445,44,32,177,3,-652,-1165,44,32,171,2,-652,-2099,44,32,171,5,-663,3760,44,32,108,1,-687,3571,44,32,12,15,-687,2697,44,32,174,0,-699,-1118,44,32,171,0,-711,-1260,44,32,81,17,-722,2296,44,32,87,5,-722,1599,44,32,3,3,-734,1894,44,32,90,15,-746,-2370,44,32,165,14,-793,1351,44,32,90,3,-829,-1236,44,32,78,4,-841,-3020,44,32,78,17,-876,-2784,44,32,165,15,-900,2047,44,32,87,2,-900,-1532,44,32,171,1,-911,3382,44,32,174,15,-911,2756,44,32,90,14,-911,2603,44,32,174,2,-911,2189,44,32,174,18,-911,-2725,44,32,162,2,-923,2449,44,32,171,15,-947,-1343,44,32,165,3,-970,-516,44,32,132,13,-970,-1803,44,32,171,0,-982,-2099,44,32,165,1,-994,2685,44,32,75,11,-994,1847,44,32,0,12,-994,1670,44,32,0,0,-1006,-1933,44,32,78,1,-1018,-2866,44,32,168,2,-1041,-1378,44,32,75,11,-1041,-2406,44,32,75,18,-1053,2485,44,32,66,19,-1065,-1283,44,32,69,5,-1065,-1626,44,32,168,14,-1065,-2583,44,32,72,13,-1136,-1756,44,32,78,10,-1159,3146,44,32,81,7,-1171,2520,44,32,63,11,-1183,1055,44,32,141,2,-1195,-2146,44,32,165,7,-1207,1729,44,32,165,5,-1207,1622,44,32,75,5,-1219,3217,44,32,171,11,-1219,618,44,32,15,2,-1230,2886,44,32,168,0,-1230,2378,44,32,168,0,-1230,-3150,44,32,171,0,-1254,-2949,44,32,81,0,-1266,-2807,44,32,78,9,-1289,-1496,44,32,153,15,-1313,-634,44,32,93,0,-1325,3205,44,32,78,10,-1325,1528,44,32,174,2,-1325,-2158,44,32,81,7,-1337,2366,44,32,78,15,-1337,1398,44,32,84,10,-1348,-799,44,32,6,7,-1384,3063,44,32,171,7,-1384,-2146,44,32,174,17,-1396,-2087,44,32,84,10,-1408,-2595,44,32,165,18,-1419,2473,44,32,75,0,-1419,1162,44,32,69,2,-1419,-728,44,32,96,11,-1431,-1236,44,32,102,18,-1443,1244,44,32,159,2,-1455,252,44,32,123,12,-1467,-669,44,32,93,5,-1478,-1732,44,32,120,5,-1478,-2075,44,32,84,0,-1490,2260,44,32,78,14,-1490,2024,44,32,165,9,-1490,1114,44,32,69,6,-1502,-1874,44,32,177,2,-1514,358,44,32,30,12,-1526,-1496,44,32,48,18,-1561,-2630,44,32,72,18,-1573,1150,44,32,66,16,-1573,-2347,44,32,171,11,-1597,2213,44,32,75,2,-1597,-811,44,32,93,0,-1597,-1307,44,32,165,9,-1597,-1520,44,32,156,5,-1597,-2654,44,32,72,17,-1597,-2984,44,32,177,1,-1608,-941,44,32,90,0,-1632,-2063,44,32,0,19,-1644,-2984,44,32,177,1,-1667,2047,44,32,156,0,-1667,1906,44,32,159,17,-1691,937,44,32,21,12,-1691,-2713,44,32,162,11,-1703,2095,44,32,57,0,-1726,3524,44,32,78,0,-1738,2827,44,32,78,10,-1750,1705,44,32,69,17,-1750,1421,44,32,153,9,-1786,3394,44,32,162,11,-1786,16,44,32,111,10,-1809,2095,44,32,54,7,-1809,1870,44,32,156,17,-1809,748,44,32,18,12,-1821,-3150,44,32,171,17,-1833,984,44,32,105,18,-1856,-1142,44,32,177,7,-1868,-2051,44,32,156,5,-1892,2780,44,32,75,5,-1892,2107,44,32,147,12,-1904,-185,44,32,171,0,-1904,-1850,44,32,153,2,-1975,-161,44,32,81,0,-1975,-1154,44,32,84,7,-1986,1894,44,32,156,17,-1998,2343,44,32,156,2,-2010,-1354,44,32,69,0,-2022,-3150,44,32,72,11,-2045,2839,44,32,75,5,-2069,-1083,44,32,84,4,-2081,2969,44,32,165,17,-2081,1752,44,32,72,7,-2081,-3055,44,32,159,11,-2128,-1992,44,32,159,15,-2175,-433,44,32,75,17,-2187,1941,44,32,72,10,-2187,217,44,32,81,2,-2199,-1154,44,32,90,11,-2211,-1532,44,32,174,17,-2246,1445,44,32,81,11,-2258,-1839,44,32,162,7,-2341,-2063,44,32,159,2,-2353,-1520,44,32,84,9,-2364,618,44,32,162,10,-2364,-1295,44,32,87,9,-2364,-1354,44,32,87,19,-2471,2473,44,32,144,1,-2471,854,44,32,66,15,-2482,-1118,44,32,174,2,-2494,2555,44,32,54,14,-2494,-752,44,32,171,7,-2506,1197,44,32,141,0,-2530,1740,44,32,171,0,-2530,-2606,44,32,75,17,-2530,-3008,44,32,72,7,-2553,-2276,44,32,156,15,-2565,16,44,32,81,2,-2565,-2890,44,32,171,7,-2589,949,44,32,81,15,-2601,1929,44,32,72,5,-2601,1717,44,32,162,7,-2601,358,44,32,78,9,-2601,-929,44,32,174,7,-2601,-1154,44,32,174,0,-2601,-1532,44,32,177,7,-2601,-2689,44,32,81,7,-2612,2390,44,32,54,13,-2648,1776,44,32,162,17,-2648,99,44,32,78,17,-2648,-1697,44,32,177,14,-2719,-1803,44,32,78,14,-2742,-728,44,32,177,10,-2742,-2571,44,32,78,0,-2754,2425,44,32,54,17,-2754,665,44,32,144,7,3849,701,44,32,87,11,3471,1292,44,32,153,17,3412,736,44,32,60,14,3246,406,44,32,156,3,2916,-173,44,32,60,2,2715,701,44,32,162,5,1900,-646,44,32,159,7,1770,760,44,32,168,0,1368,2520,44,32,63,0,1274,3370,44,32,69,0,1026,3040,44,32,162,12,990,2142,44,32,54,10,978,-1910,44,32,78,15,671,-1567,44,32,81,7,660,-2807,44,32,60,7,329,-2642,44,32,69,7,-155,3477,44,32,99,0,-711,-2890,44,32,72,2,-1100,2614,44,32,150,15,-1278,630,44,32,18,2,-1360,1197,44,32,159,2,-1419,2662,44,32,81,17,-1585,819,44,32,144,15,-1597,1197,44,32,66,16,-2010,1847,44,32,69,7,-2081,1032,44,32,150,15,-2116,854,44,32,60,14,-2660,2154,44,32,63,15,2597,2154,44,32,150,15,2538,547,44,32,69,7,2526,-386,44,32,78,17,2443,701,44,32,162,0,2148,2969,44,32,66,5,2136,-3032,44,32,60,0,1864,99,44,32,153,12,1439,925,44,32,78,11,1156,-2571,44,32,75,2,1097,-31,44,32,72,10,423,-2158,44,32,168,7,-155,1504,44,32,153,9,-356,1327,44,32,75,5,-746,2083,44,32,177,15,-959,2177,44,32,84,1,-1112,-669,44,32,66,18,-1266,3217,44,32,81,17,-1644,1303,44,32,66,18,-1774,-2606,44,32,165,7,3305,-421,44,32,78,17,3305,-504,44,32,171,0,3246,-1850,44,32,177,15,2927,-279,44,32,156,11,2857,583,44,32,153,12,2821,1351,44,32,75,0,2821,-1366,44,32,3,18,2774,110,44,32,156,18,2313,3170,44,32,150,4,1427,-1024,44,32,66,0,1215,2544,44,32,60,0,1085,2213,44,32,57,17,978,-1543,44,32,9,12,860,1634,44,32,84,17,754,1445,44,32,105,5,494,-776,44,32,162,2,-2,1882,44,32,0,15,-2,1528,44,32,147,5,-85,1965,44,32,90,9,-616,2473,44,32,171,17,-1018,3500,44,32,165,17,-1278,-327,44,32,63,14,-1325,-1980,44,32,84,10,-2447,-2110,44,32,153,15,2975,1929,44,32,66,0,2597,-646,44,32,174,0,1616,-1059,44,32,69,12,1215,1788,44,32,144,0,1120,-2417,44,32,75,17,482,3122,44,32,75,7,400,-2240,44,32,171,15,69,3441,44,32,93,15,-640,-1850,44,32,81,17,-852,-2654,44,32,66,9,-1561,2626,44,32,84,17,-2482,1398,44,32,66,14,-2754,2296,44,32,60,10,3329,-1850,44,32,0,2,2821,1303,44,32,168,10,2549,1788,44,32,66,14,990,3512,44,32,78,10,931,1339,44,32,48,19,282,-1732,44,32,87,11,-215,-1543,44,32,177,17,-474,1268,44,32,174,5,-793,-2760,44,32,66,15,-1006,-1614,44,32,168,14,-1301,3075,44,32,177,7,-2305,-516,44,32,168,0,1758,-2429,44,32,3,10,1746,2839,44,32,57,0,1179,-2689,44,32,63,0,-533,3536,44,32,12,11,-1136,-787,44,32,165,2,-1620,2768,44,32,78,11,-2742,-1260,44,32,84,14,3223,1610,44,32,69,7,860,-90,44,32,69,14,530,1965,44,32,3,9,-1880,-1685,44,32,150,0,2821,2331,44,32,72,0,2549,-1165,44,32,174,2,919,-2075,44,32,174,15,-439,-1354,44,32,81,11,2372,-1602,44,32,0,10,1675,323,44,32,66,5,459,3300,44,32,165,17,-1443,3323,44,32,159,10,-1537,2863,44,32,168,10,1049,4,44,32,69,2,-2471,-2819,44,32,171,7],Gr=[2222,1253,56,2257,2029,56,2178,2186,56,2311,1843,56,2408,1380,51,2751,960,50,2736,-2016,50,-1478,-938,50,2724,839,50,1956,1885,49,-592,-1346,48,2051,1852,48,2299,2257,46,1791,1064,45,3247,2115,45,-1490,-806,45,2e3,1108,44,2370,1651,43,1953,771,42,1862,751,41,2127,1264,41,2039,1185,41,-1115,1185,40,2237,1707,40,2263,1935,39,512,-1703,38,964,1064,38,2390,1755,38,4,1766,38,2024,683,37,1936,1967,37,2387,1923,36,-2680,2345,36,2169,1891,35,2458,1309,34,2154,2071,34,1944,662,33,-589,3013,32,1749,163,32,2003,866,32,2296,2124,32,1280,2776,32,28,-1511,32,2263,1640,32,2432,1699,32,-1130,1256,31,72,1775,31,3636,585,31,1374,452,30,2290,1200,30,2169,1997,30,2210,2103,30,1304,379,30,2181,1176,30,2251,1335,30,1820,845,29,2299,1288,29,2024,1778,29,2414,1858,29,-687,2339,28,54,-1458,27,1752,875,27,2656,884,27,2184,1808,27,2021,1935,27,66,3311,27,-1452,-865,26,-1177,1158,26,2169,1634,26,2189,2298,26,967,2428,26,2187,-1411,25,-1841,-463,25,-1732,1321,25,2340,2017,25,3261,-2193,25,911,2407,25,1330,325,25,2316,2186,25,2727,1037,24,2045,1253,24,2228,2254,24,1339,-1308,24,-1968,-312,24,2077,1778,24,456,2419,24,-1422,-800,24,2101,2047,24,-625,-3047,23,1953,606,23,-1608,1090,23,2210,1766,23,2181,1947,23,-2305,-2571,22,1336,-1257,22,13,3305,22,-1933,-274,22,2337,1120,22,13,3373,22,-1180,1205,21,3421,-262,21,-1079,1241,21,2405,2177,21,-2311,-2527,21,2116,-1399,21,2145,-1352,21,-1954,-1346,21,1941,833,21,-1679,1182,21,2458,1899,21,1868,860,21,2694,910,21,1563,1111,19,-1626,1129,19,2299,1474,19,232,1693,19,2396,1976,19,412,2443,19,1605,-2256,19,3421,-307,19,2290,1530,19,1395,2747,19,1770,819,19,1758,943,19,2116,1764,19,199,3187,19,1005,-3079,18,1566,-2279,18,2181,-1367,18,2228,1170,18,2012,1979,18,1005,-2439,18,1693,104,18,1115,379,18,1906,591,18,1679,783,18,424,999,18,2251,1589,18,444,1846,18,-539,3001,18,2042,-2524,17,822,-936,17,-1995,-345,17,2048,739,17,1779,910,17,-1079,1126,17,2355,1202,17,-1673,1380,17,2343,1719,17,2142,1935,17,2107,1991,17,2340,2100,17,1312,-1337,17,2547,-236,17,1936,568,17,2125,1205,17,-1543,1545,17,2122,1725,17,-1068,1882,17,2381,2009,17,-648,-2920,16,999,-2406,16,994,-2377,16,3241,-2229,16,2777,-2078,16,1829,801,16,1941,972,16,-1646,1084,16,2452,1752,16,2346,2159,16,-1227,3255,16,3211,-2217,15,-1475,-1012,15,2006,633,15,2644,830,15,-1646,1170,15,2328,1226,15,2299,1335,15,2231,2292,15,1614,-2223,15,3205,-2188,15,3453,-309,15,1962,709,15,1714,807,15,1909,966,15,-1053,1191,15,2095,1908,15,2426,1961,15,-223,2230,15,843,2584,15,-634,3030,15,-610,3057,15,181,3246,15,155,3730,15];function wc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new be;c.morphTargetsRelative=a;let l=0;for(let f=0;f<i.length;++f){let m=i[f],d=0,h=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in m.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(m.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in m.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(m.morphAttributes[u]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=m.index.count;else if(m.attributes.position!==void 0)u=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,f),l+=u}}if(e){let f=0,m=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let u=0;u<h.count;++u)m.push(h.getX(u)+f);f+=i[d].attributes.position.count}c.setIndex(m)}for(let f in r){let m=rf(r[f]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,m)}for(let f in o){let m=o[f][0].length;if(m!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<m;++d){let h=[];for(let _=0;_<o[f].length;++_)h.push(o[f][_][d]);let u=rf(h);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(u)}}}return c}function rf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let f=i[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new Sn(o,e,n),c=0;for(let l=0;l<i.length;++l){let f=i[l];if(f.isInterleavedBufferAttribute){let m=c/e;for(let d=0,h=f.count;d<h;d++)for(let u=0;u<e;u++){let _=f.getComponent(d,u);a.setComponent(d+m,u,_)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}var of={type:"change"},Ac={type:"start"},lf={type:"end"},Za=new vs,af=new Mn,O2=Math.cos(70*pn.DEG2RAD),Ye=new k,_n=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ec=1e-6,Ja=class extends Rr{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ri.ROTATE,MIDDLE:Ri.DOLLY,RIGHT:Ri.PAN},this.touches={ONE:Ci.ROTATE,TWO:Ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new bn,this._lastTargetPosition=new k,this._quat=new bn().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cs,this._sphericalDelta=new Cs,this._scale=1,this._panOffset=new k,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new k,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z2.bind(this),this._onPointerDown=B2.bind(this),this._onPointerUp=k2.bind(this),this._onContextMenu=Y2.bind(this),this._onMouseWheel=H2.bind(this),this._onKeyDown=W2.bind(this),this._onTouchStart=X2.bind(this),this._onTouchMove=q2.bind(this),this._onMouseDown=G2.bind(this),this._onMouseMove=V2.bind(this),this._interceptControlDown=Z2.bind(this),this._interceptControlUp=J2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Me.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(of),this.update(),this.state=Me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_n:n>Math.PI&&(n-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ye.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Za.origin.copy(this.object.position),Za.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Za.direction))<O2?this.object.lookAt(this.target):(af.setFromNormalAndCoplanarPoint(this.object.up,this.target),Za.intersectPlane(af,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ec||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ec||this._lastTargetPosition.distanceToSquared(this.target)>Ec?(this.dispatchEvent(of),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?_n/60*this.autoRotateSpeed*t:_n/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ye.copy(s).sub(this.target);let r=Ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/e.clientHeight),this._rotateUp(_n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/e.clientHeight),this._rotateUp(_n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new at,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function B2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function z2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function k2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lf),this.state=Me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function G2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Me.DOLLY;break;case Ri.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}break;case Ri.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Ac)}function V2(i){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function H2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(lf))}function W2(i){this.enabled!==!1&&this._handleKeyDown(i)}function X2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ci.ROTATE:if(this.enableRotate===!1){this.state=Me.NONE;break}this._handleTouchStartRotate(i),this.state=Me.TOUCH_ROTATE;break;case Ci.PAN:if(this.enablePan===!1){this.state=Me.NONE;break}this._handleTouchStartPan(i),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case Ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Me.TOUCH_DOLLY_PAN;break;case Ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Ac)}function q2(i){switch(this._trackPointer(i),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Me.NONE}}function Y2(i){this.enabled!==!1&&i.preventDefault()}function Z2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function J2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Nc=7,st=()=>(Nc=Nc*16807%2147483647)/2147483647;function Pe(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new hr(s);return r.colorSpace=ln,r.anisotropy=8,n&&(r.wrapS=r.wrapT=ki,r.repeat.set(...Array.isArray(n)?n:[n,n])),r}var Be=(i,t,e,n)=>Pe(512,512,(s,r,o)=>{s.fillStyle=i,s.fillRect(0,0,r,o);for(let a=0;a<6e3;a++){let c=st();s.fillStyle=`rgba(${c>.5?"255,255,255":t},${.02+st()*.05})`;let l=1+st()*3;s.fillRect(st()*r,st()*o,l,l)}for(let a=0;a<e;a++){let c=st()*r,l=st()*o,f=30+st()*120,m=s.createLinearGradient(0,l,0,l+f);m.addColorStop(0,`rgba(${t},.13)`),m.addColorStop(1,`rgba(${t},0)`),s.fillStyle=m,s.fillRect(c,l,1+st()*4,f)}},n),j=(i,t={})=>new ze({color:i,roughness:.9,...t}),Bs={},K2=()=>Object.assign(Bs,{white:j("#ffffff",{map:Be("#f3f3f1","120,120,115",70,.12)}),plainWhite:j("#f1f1ef"),green:j("#0a8162"),aqua:j("#4dbfae"),olive:j("#8d864d"),deep:j("#0a6b52"),blue:j("#426a79"),ceiling:j("#aab2b3"),slot:j("#46575a"),glass:j("#3d4d55",{roughness:.25}),wood:j("#5a4030"),bronze:j("#8a6532",{metalness:.25,roughness:.5}),dome:j("#a17f4a",{metalness:.22,roughness:.55}),iron:j("#23302c",{roughness:.6}),gold:j("#e0a32e",{metalness:.3,roughness:.32,emissive:"#6a4000",emissiveIntensity:.28}),blueRoof:j("#3f6a8c",{roughness:.6}),redRoof:j("#8e4430",{roughness:.8}),rust:j("#8a4a2c"),slab:j("#a39c8c",{map:Be("#ffffff","70,80,50",60,.12)}),tealRoof:j("#6f9f94"),greyRoof:j("#8d969c"),beigeRoof:j("#b59b77"),yellow:j("#dfc684"),cream:j("#e3cda6"),brick:j("#a5603c"),panel:j("#cf9a68"),grey:j("#6d615d",{roughness:.6}),copper:j("#d08a5c",{roughness:.55}),dark:j("#241e1b"),road:j("#ffffff",{map:Be("#94877d","60,55,50",0,.04)}),earth:j("#ffffff",{map:Be("#bf8c68","115,65,40",0,.03)}),forecourt:j("#ffffff",{map:Be("#b18d7b","95,65,50",0,.045)}),sand:j("#ffffff",{map:Be("#cbb192","120,95,70",0,.03)}),concrete:j("#ffffff",{map:Be("#cfc4b2","110,100,85",30,.06)}),pink:j("#c9a795"),path:j("#b9b3a2"),leaf:j("#4c7a35"),hedge:j("#3f6b2c"),trunk:j("#6f5440"),earth2:j("#ffffff",{map:Be("#b08a68","95,60,40",0,.05)}),paving:j("#ffffff",{map:Be("#b7a48a","90,75,60",0,.2)}),pavers:j("#ffffff",{map:Pe(512,512,(i,t,e)=>{i.fillStyle="#8b8073",i.fillRect(0,0,t,e);for(let n=0;n<16;n++)for(let s=-1;s<8;s++){let r=150+st()*34;i.fillStyle=`rgb(${r+14},${r+2},${r-12})`,i.beginPath(),i.roundRect(s*64+n%2*32+2,n*32+2,60,28,5),i.fill()}},.5)}),redPavers:j("#b56a58"),ground:j("#ffffff",{map:Be("#b98a66","110,60,35",0,.02)}),leaves:j("#ffffff",{side:Ce,alphaTest:.45,map:Pe(256,256,(i,t,e)=>{for(let n=0;n<46;n++){let s=Math.sqrt(st())*98,r=st()*6.3,o=150+st()*105;i.fillStyle=`rgb(${o},${o},${o*.9})`,i.save(),i.translate(128+Math.cos(r)*s,128+Math.sin(r)*s),i.rotate(st()*6.3),i.beginPath(),i.ellipse(0,0,24,9,0,0,6.3),i.fill(),i.restore()}})})}),E=Bs,Q=(i,t,e,n=0,s=0,r=0,o=0)=>{let a=new en(t,e);return a.position.set(n,s,r),a.rotation.y=o,a.castShadow=a.receiveShadow=!0,i.add(a),a},L=(i,t,e,n,s,r,o,a,c)=>Q(i,new Kt(e,n,s),t,r,o+n/2,a,c),fi=(i,t,e,n,s,r,o=1)=>{let a=Q(i,new We(e,40,18,0,Math.PI*2,0,Math.PI/2),t,n,s,r);return a.scale.y=o,a},Ft=(i,t,e,n)=>{let s=new lr(t,e,n.length),r=new je;return n.forEach(([o,a,c,l=1,f=l,m=l,d=0],h)=>{r.position.set(o,a,c),r.scale.set(l,f,m),r.rotation.y=d,r.updateMatrix(),s.setMatrixAt(h,r.matrix)}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s),s},pe=(i,t,e,n,s,r,o,a=0)=>{let c=Q(i,new Ti(t,e),n,s,r,o,a);return c.castShadow=!1,c},me=(i,t)=>new ai(i,{depth:t,bevelEnabled:!1,curveSegments:6}),Rn=(i,t,e,n=1024,s=160)=>new ze({transparent:!0,roughness:.8,side:Ce,depthWrite:!1,map:Pe(n,s,r=>{r.font=t,r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.fillText(i,n/2,s/2,n*.97)})}),lt=(i,t,e=0)=>[(i+.11*e-433)*.2953,(t-1.45*e-562)*.2953];function Ne(i,t,e){let n=new Ut,s=e[0]-t[0],r=e[1]-t[1];return n.position.set(t[0],0,t[1]),n.rotation.y=Math.atan2(-r,s),i.add(n),[n,Math.hypot(s,r)]}var kc=(i,t=Vt)=>{let e=new t;return i.forEach(([n,s],r)=>r?e.lineTo(n,-s):e.moveTo(n,-s)),e.closePath(),e};function mn(i,t,e,n){let s=Q(i,new He(kc(e)),t,0,n,0);return s.rotation.x=-Math.PI/2,s.castShadow=!1,s}function qr(i,t,e,n,s,r=0){let o=me(kc(n),s),a=Q(i,o,[e,t],0,r,0);return a.rotation.x=-Math.PI/2,a}function Gc(i,t,e,n,s,r){let o=(t+e)/2,a=(e-t)/2,c=s+(r-s)*.5;i.lineTo(e,n),i.lineTo(e,s),i.quadraticCurveTo(e,c-(r-s)*.06,o+a*.66,c+(r-s)*.1),i.lineTo(o,r),i.lineTo(o-a*.66,c+(r-s)*.1),i.quadraticCurveTo(t,c-(r-s)*.06,t,s),i.lineTo(t,n)}var ja=(i,t,e,n,s=0)=>{let r=new Le,o=s||-.2;return r.moveTo(i-t/2,o),r.lineTo(i+t/2,o),Gc(r,i-t/2,i+t/2,s+.1,e,n),r.closePath(),r};function Os(i,t,e,n,s,r,o,a){let c=new Le,l=i+(e-n)/2;c.moveTo(l,s||-.2),c.lineTo(l+(t-1)*e+n,s||-.2);for(let f=t-1;f>=0;f--)Gc(c,l+f*e,l+f*e+n,r,o,a);return c.closePath(),c}function Kn(i,t,e,n,s,r,o,a=E.white,c=E.green){e||=-.3;let l=new Vt;l.moveTo(0,e),l.lineTo(t,e),l.lineTo(t,n),l.lineTo(0,n),l.closePath(),l.holes=r;let f=me(l,s),m=f.groups.pop();return f.addGroup(m.start,24,0),f.addGroup(m.start+24,m.count-24,1),Q(i,f,[a,c],0,0,o)}function An(i,t,e,n,{pitch:s=.63,depth:r=.22,x:o=0,ry:a=0,horns:c=!1,m:l=E.white}={}){let f=Math.max(1,Math.round(t/s)),m=t/f,d=new Vt;d.moveTo(0,-.12),d.lineTo(t,-.12),d.lineTo(t,c?.46:0),c&&d.quadraticCurveTo(t-.1,.1,t-.35,0);for(let u=f-1;u>=0;u--){let _=m*(u+.5);c&&u===f-1||d.lineTo(_+m/2,0),d.quadraticCurveTo(_+.17,.06,_+.14,.24),d.lineTo(_+.14,.33),d.lineTo(_,.48),d.lineTo(_-.14,.33),d.lineTo(_-.14,.24),d.quadraticCurveTo(_-.17,.06,_-m/2,0)}return c&&(d.lineTo(.35,0),d.quadraticCurveTo(.1,.08,0,.46)),d.closePath(),Q(i,me(d,r),l,o,e,n,a)}function Wr(i,t,e,n,s,r,o,a,c,l=E.green){let f=new Vt,m=e*n,d=s+r;f.moveTo(t,s),f.lineTo(t+m,s),f.lineTo(t+m,d+o);for(let h=e;h>=0;h--){let u=t+h*n;h<e&&(f.lineTo(u+.42,d),f.quadraticCurveTo(u+.4,d+o*.75,u+.2,d+o*.8),f.lineTo(u+.17,d+o)),h>0&&(f.lineTo(u-.17,d+o),f.lineTo(u-.2,d+o*.8),f.quadraticCurveTo(u-.4,d+o*.75,u-.42,d))}f.closePath(),Q(i,me(f,a),l,0,0,c)}function zs(i,t,e,n,s,r,o){let a=[],c=[],l=Math.round((n-.3)/.17);for(let f=0;f<e;f++){for(let m=0;m<l;m++)a.push([t+f*n+.15+(n-.3)*(m+.5)/l,s+r/2,o,.03,r,.03]);c.push([t+(f+.5)*n,s+r,o,n-.2,.05,.05],[t+(f+.5)*n,s+r+.17,o,n-.2,.035,.035])}Ft(i,new Kt(1,1,1),E.plainWhite,[...a,...c])}var ui=(i,t,e,n,s,r,o=E.green)=>Ft(i,new Ht(1,1,1,14),o,t.map(a=>[a,(e+n)/2,r,s,n-e,s])),ge=(i,t)=>Array.from({length:i},(e,n)=>t(n));function cf(i,t,e,n,{n:s,low:r,grille:o,hall:a,sign:c,open:l=0}){let[f,m]=Ne(i,t,e),d=m/s,h=d*.8,u=7.2;Kn(f,m,2.85,u,.3,[Os(0,s,d,h,3.25,5,5.22,5.95)],-.3),An(f,m,u,-.26),Wr(f,0,s,d,3.25,.34,.32,.36,-.31),ui(f,ge(s+1,S=>Math.min(Math.max(S*d,.1),m-.1)),3.9,5.03,.125,-.15),zs(f,0,s,d,3.59,.42,-.15),L(f,E.ceiling,m,.4,3.2,m/2,2.86,-1.9),L(f,E.ceiling,m,.2,n-.7,m/2,6.35,-n/2),l&&L(f,E.ceiling,m,.3,n-3.6,m/2,3,-n/2-1.5);let _=m-l*d;L(f,E.blue,_,4,.2,_/2,3,-2.9),l&&L(f,E.blue,.2,4,n-3,_,3,-n/2-1.4);for(let S=1;S<s-l;S+=3)L(f,S%2?E.wood:E.slot,.9,S%2?2.1:.7,.06,(S+.5)*d,S%2?3.35:5.1,-2.77);let g=new Le,p=.28,x=r[r.length-1];g.moveTo(r[0][0]+p,-.2),g.lineTo(x[0]+x[1]-p,-.2);for(let S=r.length-1;S>=0;S--)Gc(g,r[S][0]+p,r[S][0]+r[S][1]-p,1.78,2.02,2.76);g.closePath(),Kn(f,m,0,2.95,.3,[g],-1.2),ui(f,r.slice(1).map(S=>S[0]),0,1.8,.15,-1.05),L(f,E.blue,m,2.95,.2,m/2,0,-4.3);for(let S=0;S<r.length;S+=2)L(f,E.slot,1.1,1.1,.06,r[S][0]+r[S][1]/2,1,-4.17);if(o){let[S,y]=r[r.length-1];Ft(f,new Kt(1,1,1),E.plainWhite,[...ge(18,T=>[S+.35+T*(y-.7)/17,1.25,-1.05,.035,2.5,.035]),...ge(13,T=>[S+y/2,.1+T*.2,-1.05,y-.6,.035,.035])])}if(L(f,E.concrete,m-.3,.16,4.2,m/2,0,-2.2),r[0][0]>1){let S=r[0][0];L(f,E.blue,S+.1,2.9,.12,S/2,0,-1),L(f,E.wood,.95,2.05,.06,S*.62,0,-.92),L(f,E.glass,.7,.8,.06,S*.2,1.1,-.92)}c&&pe(f,3,.3,c,m*.79,3.05,.02);let v=new Ut;v.position.set(m,0,-n),v.rotation.y=Math.PI,f.add(v);let M=Math.round(m/3.3),b=m/M;Kn(v,m,0,u,.3,[Os(0,M,b,b*.86,0,1.85,2.05,2.75),...l?[Os(.15,l,d,h,3.6,5,5.22,5.95)]:[]],-.3),l&&(zs(v,.15,l,d,3.6,.5,-.15),ui(v,ge(l,S=>.15+(S+1)*d),3.6,5.03,.12,-.15)),An(v,m,u,-.26),ui(v,ge(M-1,S=>(S+1)*b),0,1.9,.16,-.15),L(v,E.blue,m,2.9,.1,m/2,0,-2);for(let S=0;S<M;S++)L(v,E.wood,1.3,1.2,.08,(S+.5)*b,.95,-1.92),(S+.5)*b>l*d+.9&&L(v,E.glass,1.5,1.1,.1,(S+.5)*b,4.4,.01);a&&pe(v,7.5,.6,Rn(a,'700 96px "Instrument Sans",sans-serif',"#9c7a3c"),a.length>5?m-6:m/2,3.3,.03);for(let S of[.12,m-.12])L(f,E.white,.24,u-2.9,n-.4,S,2.9,-n/2),L(f,E.white,.24,2.95,n-1.4,S,0,-n/2-.5);return{g:f,L:m,H:u}}var Xr=(i,t,e,n,s,r,o)=>{let a=new Ut;for(let c of[-1,1]){let l=L(a,t,e,.08,n/2+.1,0,0,c*n/4);l.rotation.x=c*.09}a.position.set(s,r,o),i.add(a)};function $2(i){let[t,e]=Ne(i,lt(655,531.7,7.4),lt(626,666.7,7.4)),n=7.8,s=10,r=10.4,o=(e-r-.3)/s,a=7.9;Kn(t,e,2.52,a,.3,[Os(r,s,o,o*.9,3,4.65,4.85,5.85)],-.3),An(t,e,a,-.26,{horns:!0}),Wr(t,r,s,o,3,.22,.2,.36,-.31),zs(t,r,s,o,3.22,.55,-.15),ui(t,ge(s+1,l=>r+l*o),3.3,4.7,.13,-.15),L(t,E.blue,e-r,4,.2,(e+r)/2,2.8,-2.6),L(t,E.ceiling,e-r,.2,2.6,(e+r)/2,6.6,-1.5),L(t,E.ceiling,e,.4,4,e/2,2.54,-2);for(let l of[2.4,4.4,6.6,8.6])L(t,E.glass,.95,1.1,.1,l,4,0);for(let l=0;l<s;l++)L(t,l%2?E.wood:E.glass,.95,l%2?2.1:1.1,.06,r+(l+.5)*o,l%2?2.95:3.8,-2.47);Kn(t,e,0,2.6,.3,[ja(e*.6,5.4,2.1,2.45)],-1.6),L(t,E.slot,5.4,2.5,.1,e*.6,0,-4);for(let l=0;l<13;l++){let f=1.6+l*3.15;Math.abs(f-e*.6)>3.6&&L(t,l%3===1?E.wood:E.glass,l%3===1?.95:1.25,l%3===1?2.05:1.1,.08,f,l%3===1?0:1,-1.29)}ui(t,ge(12,l=>.15+l*(e-.3)/11),0,2.56,.07,-.14,E.deep),L(t,E.white,e,a,.3,e/2,0,-n+.15),An(t,e,a,-n+.05),L(t,E.white,.3,a,n-1.6,.15,0,-n/2-.8),L(t,E.white,.3,a-2.5,1.7,.15,2.5,-.9),An(t,n-.4,a,0,{x:.04,ry:Math.PI/2}).position.z=-.1;let c=new Ut;c.position.set(e,0,0),c.rotation.y=Math.PI/2,t.add(c),Kn(c,n,2.52,a,.3,[Os(.35,1,3.3,2.9,3,4.75,4.95,5.85)],-.3),An(c,n,a,-.26),Wr(c,.35,1,3.3,3,.22,.2,.36,-.31),zs(c,.35,1,3.3,3.22,.55,-.15),L(c,E.white,n-1.6,2.6,.3,n/2+.8,0,-.35),L(c,E.wood,.9,2.05,.06,3.2,0,-.18);for(let l of[2.1,4.5])L(c,E.glass,.8,1.1,.06,l,1,-.18);Xr(t,E.redRoof,e-.6,n-.8,e/2,7.45,-n/2)}function j2(i,t){let[e,n]=Ne(i,lt(609,776,8.4),lt(617,815,8.4)),s=9.5,r=8.34,o=n/2,a=()=>[ja(o-.08,3.8,2.38,3.62),ja(o-4.18,1.65,2.12,2.93),ja(o+4.06,1.76,2.12,2.93),Os(o-4.62,4,2.31,2.02,4.74,6.56,6.95,7.52)],c=(p,x)=>{let v=new Ut;return v.position.set(x?n:0,0,p),v.rotation.y=x,e.add(v),Kn(v,n,0,r,.36,a(),-.36),An(v,n,r,-.24,{horns:!0}),Wr(v,o-4.62,4,2.31,4.74,.42,.3,.42,-.37),zs(v,o-4.62,4,2.31,5.16,.42,-.18),ui(v,[o-2.31,o,o+2.31],5.46,6.6,.14,-.18),v},l=c(0,0);c(-s,Math.PI);for(let p of[.15,n-.15])L(e,E.white,.3,r,s-.7,p,0,-s/2),An(e,s-.3,r,-.15,{x:p<1?.02:n-.24,ry:Math.PI/2});L(e,E.blue,n-.6,.5,s-.7,o,4.1,-s/2),L(e,E.slab,n-.5,.25,s-.5,o,7.95,-s/2),L(e,E.ceiling,n-.6,.1,s-.7,o,7.84,-s/2);for(let[p,x]of[[.3,o-5.02],[o-3.33,o-2],[o+1.84,o+3.16],[o+4.96,n-.3]])L(e,E.blue,x-p,4.1,s-.72,(p+x)/2,0,-s/2);for(let p of[-3.2,-6.4])ui(e,[o-2.31,o,o+2.31],4.6,7.9,.16,p);L(e,E.blue,.1,3.3,s-.8,.36,4.6,-s/2),L(e,E.wood,.06,2.1,.9,.44,4.6,-3);for(let[p,x,v,M]of[[o-.08,3.84,1.45,2],[o-4.18,1.69,.68,1.9],[o+4.06,1.8,.72,1.9]]){let b=new Vt;b.moveTo(p-x/2,0),b.lineTo(p+x/2,0),b.lineTo(p+x/2,4.1),b.lineTo(p-x/2,4.1),b.closePath();let S=new Le;S.moveTo(p-v,0),S.lineTo(p+v,0),S.lineTo(p+v,M),S.absellipse(p,M,v,v*1.12,0,Math.PI,!1),S.closePath(),b.holes=[S],Q(e,me(b,.25),[E.blue,E.green],0,0,-2.6);for(let y of[-1,1])Q2(e,p+y*(v-.03),-2.62,v*.98,M+v*.7,y)}pe(l,8.46,3,t("gate.webp"),o-.08,3.27,.035),L(l,E.slot,.28,.34,.14,o-.1,4.68,.1),pe(l,.56,.16,Rn("SUFHI GATE",'700 110px "Instrument Sans",sans-serif',"#6d6455",640),o+2.36,1.88,.02);let f=new Ut;f.position.set(o+.08,0,-1.67-2.46),e.add(f);let m=4.92,d=11.22;L(f,E.white,m-.04,d-8,m-.04,0,8,0),L(f,E.slab,m-.5,.1,m-.5,0,d-.06,0);let h=Rn("ILORIN",'700 120px "Instrument Serif","Times New Roman",serif',"#7b5a30",512,128),u=t("medal.webp");for(let p=0;p<4;p++){let x=new Ut;x.rotation.y=-p*Math.PI/2,f.add(x);let v=new Vt;v.moveTo(-m/2,-.1),v.lineTo(m/2,-.1),v.lineTo(m/2,.66),v.quadraticCurveTo(m/2-.12,.34,m/2-.55,.3),v.lineTo(-m/2+.55,.3),v.quadraticCurveTo(-m/2+.12,.34,-m/2,.66),v.closePath(),Q(x,me(v,.2),E.white,0,d,m/2-.2);for(let b of[-2.15,-1.72,-1.27,1.27,1.72,2.15])L(x,E.slot,.13,2.25,.06,b,8.25,m/2-.02);L(x,E.bronze,2.66,.05,.08,0,10.5,m/2),L(x,E.plainWhite,2.3,2.2,.04,0,8.3,m/2-.01),pe(x,2,.5,h,0,10.98,m/2+.03);let M=Q(x,new Ht(.82,.82,.12,48),E.bronze,0,9.58,m/2+.05);M.rotation.x=Math.PI/2,pe(x,1.62,1.62,u,0,9.58,m/2+.12)}fi(f,E.dome,1.91,0,d,0,1.08),Q(f,new Ht(.03,.04,3.4,8),E.plainWhite,-.12,d+1.93,m/2-.35).rotation.z=.07;let _=Q(f,new Ti(.82,.5,12,1),new ze({side:Ce,roughness:.9,map:Pe(96,48,p=>{p.fillStyle="#0b7d4b",p.fillRect(0,0,96,48),p.fillStyle="#fff",p.fillRect(32,0,32,48)})}),-.66,d+3.25,m/2-.35),g=_.geometry.attributes.position;for(let p=0;p<g.count;p++){let x=g.getX(p)-.41;g.setZ(p,Math.sin(x*6)*.07),g.setY(p,g.getY(p)+x*.5)}_.geometry.computeVertexNormals(),L(e,j("#7d8a3c"),2,.03,3,1.5,8.2,-5.5)}function Q2(i,t,e,n,s,r){let o=new Ut,a=(d,h,u,_,g=.022)=>{let p=Math.hypot(u-d,_-h),x=Q(o,new Ht(g,g,p,6),E.iron,(d+u)/2,(h+_)/2,0);x.rotation.z=Math.atan2(d-u,_-h)},c=(d,h,u,_=1)=>{let g=ge(16,p=>{let x=p/15*Math.PI*2.6,v=u*(1-p/19);return new k(d+_*Math.cos(x)*v,h+Math.sin(x)*v,0)});Q(o,new Es(new In(g),22,.016,5),E.iron)},l=s-.15;a(0,0,0,l,.035),a(n,0,n,l*.72,.035),a(0,.06,n,.06),a(0,.72,n,.72),a(0,l*.8,n,l*.62),a(0,l*.88,n,l*.7);let f=Math.max(3,Math.round(n/.2));for(let d=1;d<f;d++){let h=d*n/f,u=l*(.62-.1*Math.sin(d/f*Math.PI));a(h,.72,h,u,.014),Q(o,new qn(.03,.14,6),E.iron,h,u+.06,0)}let m=Math.max(2,Math.round(n/.34));for(let d=0;d<m;d++){let h=(d+.5)*n/m;c(h,.54,n/m*.4,d%2?1:-1),c(h,.24,n/m*.4,d%2?-1:1)}c(n*.3,l*.94,n*.17),c(n*.62,l*.83,n*.15,-1),o.position.set(t,.03,e),o.rotation.y=r<0?Math.PI/2-.16:Math.PI/2+.16,i.add(o)}function tg(i){let t=j("#ffffff",{map:Pe(512,512,(h,u,_)=>{h.fillStyle="#0d8463",h.fillRect(0,0,u,_);for(let g=0;g<5200;g++)h.fillStyle=st()>.5?"rgba(0,50,40,.1)":"rgba(170,240,215,.09)",h.fillRect(st()*u,st()*_,1+st()*5,1+st()*2);for(let g=0;g<12;g++){h.fillStyle=`rgba(${st()>.6?"170,100,75":"190,205,195"},.3)`;let p=st()*u,x=st()*_;for(let v=0;v<12;v++)h.fillRect(p+st()*34,x+st()*16,2+st()*8,1+st()*5)}},.5)}),[e,n]=lt(574.6,780.4),s=new Ut;s.position.set(e-.84,0,n-.17),s.scale.set(1.22,1,1.22),i.add(s);let r=(h,u,_,g)=>{let p=new Vt,x=h.map(b=>b[0]),v=h.map(b=>b[1]).reverse();[...x,...v].forEach(([b,S],y)=>y?p.lineTo(b,-S):p.moveTo(b,-S)),p.closePath();let M=Q(s,me(p,u),_,0,g,0);M.rotation.x=-Math.PI/2},o=new In([[582.9,774.8],[579.7,771.4],[576.1,770.5],[573,772.3],[569,776.7],[567.1,781],[567,785],[568.4,788],[573.2,789.2],[579.5,789.9],[581.5,785.9],[581.7,780]].map(h=>{let[u,_]=lt(...h);return new k(u-e,0,_-n)}),!1,"centripetal").getSpacedPoints(110),a=h=>o.map((u,_)=>{let g=o[Math.max(_-1,0)],p=o[Math.min(_+1,o.length-1)],x=Math.hypot(p.x-g.x,p.z-g.z);return[[u.x,u.z],[u.x+(p.z-g.z)/x*h,u.z-(p.x-g.x)/x*h]]});r(a(.24),1.22,t,0),r(a(.28),.05,E.greyRoof,1.22);let c=new In([[583.6,773],[592,770.8],[600,769],[610,766.5]].map(h=>{let[u,_]=lt(...h);return new k(u,0,_)})).getSpacedPoints(24),l=(h,u)=>{let _=[],g=[],p=[],x=u[0].length,v=0;u.forEach((b,S)=>{S&&(v+=Math.hypot(b[0][0]-u[S-1][0][0],b[0][2]-u[S-1][0][2])),b.forEach(y=>{_.push(...y),g.push(v/4,y[1]/4)})});for(let b=1;b<u.length;b++)for(let S=1;S<x;S++){let y=(b-1)*x+S-1,T=y+1,P=y+x,R=P+1;p.push(y,T,P,T,R,P)}let M=new be;M.setAttribute("position",new Zt(_,3)),M.setAttribute("uv",new Zt(g,2)),M.setIndex(p),M.computeVertexNormals(),h.side=Ce,Q(i,M,h)},f=c.map((h,u)=>{let _=c[Math.max(u-1,0)],g=c[Math.min(u+1,c.length-1)],p=Math.hypot(g.x-_.x,g.z-_.z)||1;return{x:h.x,z:h.z,u:(g.z-_.z)/p,v:-(g.x-_.x)/p,low:Li(h.x,h.z)-.2,top:1.22+u/(c.length-1)*(Vc-.1)}});for(let h of[-.12,.12])l(t,f.map(u=>[[u.x+u.u*h,u.low,u.z+u.v*h],[u.x+u.u*h,u.top,u.z+u.v*h]]));let m=j("#8d969c");l(m,f.map(h=>[[h.x-h.u*.14,h.top,h.z-h.v*.14],[h.x-h.u*.14,h.top+.05,h.z-h.v*.14],[h.x+h.u*.14,h.top+.05,h.z+h.v*.14],[h.x+h.u*.14,h.top,h.z+h.v*.14]])),l(t,[f[0],f[0]].map((h,u)=>[[h.x+h.u*(u?.12:-.12),h.low,h.z+h.v*(u?.12:-.12)],[h.x+h.u*(u?.12:-.12),h.top,h.z+h.v*(u?.12:-.12)]])),qr(s,E.concrete,E.concrete,a(.12).map(h=>h[1]),.3);let d=j("#c9c5b8");[[.75,1.15,.03,1],[.35,.4,.1,0],[-.05,-.4,0,0],[-.5,-1.05,-.05,0]].forEach(([h,u,_,g])=>{let p=new Ut,x=g?E.green:d;p.position.set(h,.3,u),p.rotation.x=_,p.scale.set(.82,1,.82),s.add(p),Q(p,new Ht(.085,.095,.74,12),x,0,.37,0);for(let v=0;v<(g?9:2);v++){let M=Q(p,new Qe(.088,.014,5,14),x,0,g?.06+v*.075:.08+v*.56,0);M.rotation.x=Math.PI/2+.2}g||Q(p,new Ht(.095,.095,.26,12),E.deep,0,.36,0);for(let v of[-1,1])Q(p,new We(.05,10,8),j("#55504a"),0,.79,v*.07).scale.set(1,1.7,.8)})}function Ka(i,t,e){let s="#6f675c",r="#98907f",o="#e9e6da";return new ze({roughness:.9,map:Pe(Math.round(t*90),Math.round(e*90),a=>{a.scale(90,90),a.fillStyle="#dec583",a.fillRect(0,0,t,e),a.lineJoin="round";let c=(p,x)=>{a.strokeStyle=p,a.lineWidth=x,a.stroke()},l=(p,x,v,M=.2)=>{a.beginPath();for(let b=0;b<4;b++){let S=b*Math.PI/2-Math.PI/2,y=S+Math.PI/4;a.lineTo(p+Math.cos(S)*v,x+Math.sin(S)*v*1.2),a.quadraticCurveTo(p+Math.cos(y)*v*M,x+Math.sin(y)*v*M,p+Math.cos(S+Math.PI/2)*v,x+Math.sin(S+Math.PI/2)*v*1.2)}a.closePath()},f=(p,x,v)=>{l(p,x,v*1.12),a.fillStyle=s,a.fill(),c("#fff",.03);for(let M of[-1,1]){a.save(),a.translate(p,x),a.rotate(M*.78);for(let[b,S,y]of[[.27,s,0],[.22,o,1],[.17,r,1],[.1,s,1],[.05,o,1]])a.beginPath(),a.roundRect(-v*b,-v*1.22+(.27-b)*v,v*b*2,v*2.44-(.27-b)*2*v,v*b),a.fillStyle=S,a.fill();a.restore()}a.save(),a.translate(p,x),a.rotate(.78),a.strokeStyle=o,a.lineWidth=v*.035;for(let M=-2;M<=2;M++)a.beginPath(),a.moveTo(M*v*.1,-v*.26),a.lineTo(M*v*.1,v*.26),a.stroke(),a.beginPath(),a.moveTo(-v*.26,M*v*.1),a.lineTo(v*.26,M*v*.1),a.stroke();a.restore()},m=(p,x,v)=>{l(p,x,v*.5,.25),a.fillStyle=o,a.fill(),c(s,v*.13),l(p,x,v*.2),a.fillStyle=s,a.fill(),a.beginPath(),a.moveTo(p,x-v*.6),a.lineTo(p,x-v),a.moveTo(p,x+v*.6),a.lineTo(p,x+v*1.05),c(s,v*.09)},d=(p,x,v,M)=>{for(let[b,S]of[[.5,s],[.4,o],[.34,r],[.26,o]])a.beginPath(),a.moveTo(p-M*b,v),a.lineTo(p-M*b,x+M*.4),a.quadraticCurveTo(p-M*b,x+M*(.5-b),p,x+M*(.5-b)-(b>.45?M*.22:0)),a.quadraticCurveTo(p+M*b,x+M*(.5-b),p+M*b,x+M*.4),a.lineTo(p+M*b,v),a.closePath(),a.fillStyle=S,a.fill();for(let b=x+M;b<v-M*.2;b+=M*.62)a.beginPath(),a.moveTo(p,b-M*.3),a.lineTo(p+M*.17,b),a.lineTo(p,b+M*.3),a.lineTo(p-M*.17,b),a.closePath(),c(s,M*.06)},h=(p,x,v,M)=>{for(let b=0;b<M;b++){let S=x+b*v*1.12;for(let y of[-1,1]){a.save(),a.translate(p,S),a.rotate(y*Math.PI/4);for(let[T,P]of[[.27,s],[.22,o],[.18,r],[.12,s],[.07,o]])a.beginPath(),a.roundRect(-v*T,-v*.72+(.27-T)*v,v*2*T,v*1.44-(.27-T)*2*v,v*T),a.fillStyle=P,a.fill();a.restore()}}a.beginPath(),a.moveTo(p,x-v*.62),a.lineTo(p,x-v*.85),a.moveTo(p,x+(M-1)*v*1.12+v*.6),a.lineTo(p,x+(M-1)*v*1.12+v*.9),c(s,.06)},u=(p,x,v,M)=>{a.save(),a.translate(p,x),a.scale(v,M);for(let[b,S]of[[1,s],[.8,r]]){a.beginPath();for(let y=0;y<4;y++){let T=y*Math.PI/2;a.lineTo(Math.cos(T)*b,Math.sin(T)*b),a.quadraticCurveTo(Math.cos(T+Math.PI/4)*.3*b,Math.sin(T+Math.PI/4)*.3*b,Math.cos(T+Math.PI/2)*b,Math.sin(T+Math.PI/2)*b)}a.closePath(),a.fillStyle=S,a.fill()}a.fillStyle=o;for(let[b,S]of[[0,0],[0,.3],[0,-.3],[.26,0],[-.26,0],[.13,.15],[-.13,.15],[.13,-.15],[-.13,-.15]])a.beginPath(),a.moveTo(b,S-.11),a.lineTo(b+.08,S),a.lineTo(b,S+.11),a.lineTo(b-.08,S),a.closePath(),a.fill();a.restore()},_=(p,x,v)=>{a.beginPath(),a.moveTo(p,x),a.lineTo(p+.13,x+.46),a.lineTo(p+.03,x+.43),a.lineTo(p+.03,x+.6),a.lineTo(p-.03,x+.6),a.lineTo(p-.03,x+.43),a.lineTo(p-.13,x+.46),a.closePath(),a.fillStyle=s,a.fill(),a.beginPath(),a.moveTo(p,x+.6),a.lineTo(p,v),c(s,.045);for(let M of[.48,.97])a.beginPath(),a.ellipse(p,x+(v-x)*M,.05,.075,0,0,7),a.fillStyle=o,a.fill(),c(s,.02)},g=(p,x,v)=>h(p,x,v,1);if(i==="stars"){let p=x=>t-x;for(let x=5.49;x<t;x+=1.77)u(p(x),1.24,.87,.75),u(p(x),2.57,.3,.52);d(p(4.46),.72,e,.72),d(p(2),.72,e,.72),f(p(3.05),1.25,.62);{let x=p(3.05);a.beginPath(),a.moveTo(x,2.02),a.lineTo(x,2.35),c(s,.07),l(x,2.75,.24,.3),a.fillStyle=o,a.fill(),c(s,.07);for(let v of[-1,1])a.beginPath(),a.arc(x+v*.27,2.84,.07,0,7),c(s,.05);a.beginPath(),a.moveTo(x,3),a.lineTo(x,3.35),c(s,.06)}h(p(.9),.93,.62,3),_(p(.22),.4,2.85)}else if(i==="side"){_(.2,.4,2.85);for(let p of[.85,1.85,3.3,4.2]){for(let[x,v]of[[.4,s],[.33,o],[.27,s]])a.beginPath(),a.moveTo(p-x,e),a.lineTo(p-x,1.75-x*.2),a.lineTo(p,1.85-x),a.lineTo(p+x,1.75-x*.2),a.lineTo(p+x,e),a.closePath(),a.fillStyle=v,a.fill();for(let[x,v]of[[.21,o],[.17,s],[.14,o]])a.beginPath(),a.moveTo(p-x,e),a.lineTo(p-x,1.95),a.arc(p,1.95,x,Math.PI,0),a.lineTo(p+x,e),a.closePath(),a.fillStyle=v,a.fill();for(let x of[2.06,2.34,2.62])l(p,x,.1,.4),a.fillStyle="#fff",a.fill(),c(s,.035);a.beginPath(),a.moveTo(p,.5),a.lineTo(p,1.48),c(s,.035),u(p,.88,.2,.24),u(p,.52,.08,.14)}for(let p of[1.12,2.2])g(2.58,p,.42)}else if(i==="crosses"){for(let p of[9.4,7.45,5.6])f(t-p,1.5,.66);for(let[p,x,v]of[[t-4.22,t-2.28,t-.56]])d(p,1.05,e,.7),f(x,1.92,1.12),m(x,3.4,.42),d(v,1.05,e,.66)}else{d(.74,1,e,.66),f(2.45,1.92,1.12),m(2.45,3.4,.42),d(4.2,1,e,.7);for(let p=7;p<t-1;p+=1.7)l(p,1.5,.55,.45),a.fillStyle=r,a.fill(),c(s,.06)}})})}function mf(i,t,e,n,s,r,o=.2,a=0){let c=Math.round(t/s),l=t/c,f=new Vt;f.moveTo(0,-.1),f.lineTo(t,-.1),f.lineTo(t,0);for(let m=c-1;m>=0;m--){let d=(m+.5)*l;f.quadraticCurveTo(d+l*.42,l*.45,d+l*.08,l*.5),a&&f.lineTo(d,l*.5+a),f.lineTo(d-l*.08,l*.5),f.quadraticCurveTo(d-l*.42,l*.45,m*l,0)}f.closePath(),Q(i,me(f,o),r,0,e,n)}function Rc(i,t,e,n,s,r,o=.2){let a=Math.round(t/s),c=t/a,l=c/2,f=[],m=new Vt;m.moveTo(0,-.12),m.lineTo(t,-.12),m.lineTo(t,.1);for(let d=a-1;d>=0;d--){let h=(d+.5)*c,u=new Le;m.absellipse(h,.1,l,l*.95,0,Math.PI,!1),u.moveTo(h-l*.7,.04),u.lineTo(h+l*.7,.04),u.lineTo(h+l*.7,.1),u.absellipse(h,.1,l*.7,l*.66,0,Math.PI,!1),u.closePath(),f.push(u)}m.closePath(),m.holes=f,Q(i,me(m,o),r,0,e,n)}var Ji=(i,t,e,n,s,r)=>{L(i,E.plainWhite,s+.2,r+.2,.1,t,e-.1,n),L(i,E.glass,s,r,.06,t,e,n+.05),L(i,E.plainWhite,.07,r,.05,t,e,n+.09),L(i,E.plainWhite,s,.07,.05,t,e+r*.62,n+.09)};function eg(i,t,e,n=0){let r=Math.round(t/1.05),o=t/r,a=new Vt;a.moveTo(0,2.7),a.lineTo(t,2.7),a.lineTo(t,2.7-.62);for(let c=r-1;c>=0;c--){let l=(c+.5)*o,f=o/2-.11;a.lineTo(l+f,2.7-.62),a.absarc(l,2.7-.62+.02,f,0,Math.PI,!1),a.lineTo(c*o,2.7-.62)}a.closePath(),Q(i,me(a,.22),e,0,0,.5),L(i,e,t+n,.14,.86,t/2,2.7,.4);for(let c=0;c<=r;c++)L(i,e,.2,2.7-.5,.6,Math.min(Math.max(c*o,.1),t-.1),0,.4)}function ng(i,t){let e=j("#ffffff",{map:Pe(1024,1024,(m,d,h)=>{m.fillStyle="#d3c3a4",m.fillRect(0,0,d,h);for(let p=0;p<2600;p++)m.fillStyle=`rgba(${["150,105,70","235,222,195","120,100,75","205,170,125"][p%4]},.07)`,m.beginPath(),m.ellipse(st()*d,st()*h,6+st()*60,3+st()*16,st()*.6-.3,0,7),m.fill();let u=5,_=ge(u+1,p=>ge(u+1,x=>[(x+(x%u?(st()-.5)*.35:0))*d/u,(p+(p%u?(st()-.5)*.35:0))*h/u]));for(let p=0;p<=u;p++)_[u][p][0]=_[0][p][0],_[p][u][1]=_[p][0][1];let g=(p,x,v)=>{m.beginPath(),m.moveTo(...p);for(let M=1;M<9;M++)m.lineTo(p[0]+(x[0]-p[0])*M/9+(st()-.5)*7,p[1]+(x[1]-p[1])*M/9+(st()-.5)*7);m.lineTo(...x),m.strokeStyle="rgba(150,112,78,.35)",m.lineWidth=v*2.6,m.stroke(),m.strokeStyle="rgba(88,66,48,.85)",m.lineWidth=v,m.stroke()};for(let p=0;p<=u;p++)for(let x=0;x<=u;x++)x<u&&g(_[p][x],_[p][x+1],2.4),p<u&&g(_[p][x],_[p+1][x],2.4),x<u&&p<u&&st()>.72&&g(_[p][x],_[p+1][x+1],1.3)},.06666666666666667)});mn(i,e,[[641,773],[645,750],[700,742],[722,775],[726,830],[712,838],[655,845],[645,812]].map(m=>lt(...m)),.05);{let[m]=Ne(i,lt(645,776),lt(654,824)),d=new Vt([[0,0],[1.9,.2],[1.6,1.5],[.2,1.75]].map(g=>new at(...g)));d.holes=[new Le([[.2,.2],[1.65,.38],[1.42,1.32],[.36,1.52]].map(g=>new at(...g)))];let h=Q(m,me(d,.3),E.aqua,.9,0,-.6);h.rotation.x=-Math.PI/2;let u=L(m,E.earth,1.35,.16,1.25,1.85,0,-1.45);u.castShadow=!1;let _=[];for(let g=0;g<26;g++){let p=g/25;_.push([1.4-p*.6+Math.sin(g*2.1)*.07,.055,-.4+p*2.2-(p>.2,0),.12+Math.abs(Math.sin(g*1.7))*.14,.03,.3,Math.sin(g*3.3)*.5])}Ft(m,new Kt(1,1,1),E.dark,_).castShadow=!1}let[n,,s,r,o]=(()=>{let m=lt(719,785,5),d=lt(726,836,5),[h,u]=Ne(i,m,d),_=[(d[0]-m[0])/u,(d[1]-m[1])/u];return[h,u,m,_,[-_[1],_[0]]]})(),a=(m,d)=>[s[0]+r[0]*m+o[0]*d,s[1]+r[1]*m+o[1]*d];{let[u,_]=Ne(i,a(-15.3,4.7),a(-2.7,4.7)),g;L(u,E.yellow,_-.04,5.96,11.5,_/2,0,-11.5/2-.02),pe(u,_,5.96,Ka("stars",_,5.96),_/2,5.96/2,.01),Rc(u,_,5.96,-.2,.9,E.yellow),L(u,E.rust,_-.4,.12,11.5-.4,_/2,5.96,-11.5/2-.1);for(let I=5.3;I<_-.5;I+=1.2){let U=new Vt;g=_-I,U.moveTo(g-.46,.06),U.lineTo(g+.46,.06),U.lineTo(g+.46,2.62),U.quadraticCurveTo(g+.42,2.8,g+.25,2.8),U.lineTo(g-.25,2.8),U.quadraticCurveTo(g-.42,2.8,g-.46,2.62),U.closePath(),Q(u,new He(U),E.dark,0,0,.02).castShadow=!1,L(u,E.beigeRoof,.9,.34,.04,g,.06,.02)}g=_-3.05,Ji(u,g,1,.03,.95,1.3),L(u,E.yellow,1.5,.08,.3,g,2.44,.14),g=_-.9;let p=(I,U,O,w,D=0)=>{let F=new Vt;F.moveTo(g-I,D),F.lineTo(g+I,D),F.lineTo(g+I,U-I),F.absarc(g,U-I,I,0,Math.PI,!1),F.closePath(),Q(u,new He(F),O,0,0,w).castShadow=!1},x=j("#a3bb42");p(.62,2.82,E.deep,.02),p(.57,2.77,x,.03),L(u,E.slot,1.1,2.18,.03,g,.02,.03),p(.37,1.88,x,.07,.22),p(.25,1.72,E.slot,.08,.35);for(let I=0;I<4;I++){let U=Q(u,new Ht(.1,.1,.03,12),E.slot,g,2.46,.05);U.scale.set(.45,1,2.1),U.rotation.set(Math.PI/2,I*Math.PI/4,0)}let[v,M]=Ne(i,a(-2.7,4.7),a(-2.7,0)),b=5.96;pe(v,M,b,Ka("side",M,b),M/2,b/2,.01),Rc(v,M,5.96,-.2,.9,E.yellow);let S=6,y=M/S,T=3.06,P=new Vt;P.moveTo(0,T),P.lineTo(M,T),P.lineTo(M,2.5);for(let I=S-1;I>=0;I--){let U=(I+.5)*y,O=y/2-.08;P.lineTo(U+O,2.5),P.absarc(U,2.56,O,0,Math.PI,!1),P.lineTo(I*y,2.5)}P.closePath(),Q(v,me(P,.4),E.yellow,0,0,0);for(let I=0;I<=S;I++)L(v,E.yellow,.16,2.5,.34,Math.min(Math.max(I*y,.08),M-.08),0,.17);L(v,E.olive,M,2.5,.03,M/2,.02,.02),L(v,E.plainWhite,.85,.6,.35,M-.6,.12,.8);let R=Q(v,new Ht(.22,.22,.02,20),E.slot,M-.75,.42,.985);R.rotation.x=Math.PI/2}{let _=[-2.5,-1.62,-.7,.24,8.17,9.09,10.02,10.9];{let I=new Ut;I.position.x=-2.7,n.add(I);let U=new Le;U.moveTo(11.5- -2.7,-.2),U.lineTo(13- -2.7-.1,-.2),U.lineTo(13- -2.7-.1,2.1),U.lineTo(11.5- -2.7,2.1),U.closePath();let O=_.map(w=>{let D=Math.max(w- -2.7,.4)-(w<-2?.17:0),F=new Le,B=w<-2?.2:.35;return F.moveTo(D-B,.02),F.lineTo(D+B,.02),F.lineTo(D+B,3.42),F.quadraticCurveTo(D+B-.02,3.77,D,3.77),F.quadraticCurveTo(D-B+.02,3.77,D-B,3.42),F.closePath(),F});Kn(I,13- -2.7,0,4.52,.34,[...O,U],-.34,E.white,E.white),L(I,E.white,11.4- -2.7,4.52-.1,.1,(11.4- -2.7)/2,0,-.34-.05),L(I,E.slot,1.5,2.2,.1,12.3- -2.7,0,-1.6),mf(I,13- -2.7,4.52,-.3,.66,E.white,.3,.07)}for(let I of _){let U=Math.max(I,-2.3000000000000003),O=.02-.34;L(n,E.beigeRoof,.66,1.26,.03,U,1.12,O),L(n,E.glass,.58,1.18,.04,U,1.16,O+.01);for(let w of[1.5,1.9]){let D=L(n,E.slot,.58,.03,.2,U,w,O+.1);D.rotation.x=.5}}for(let[I,U]of[[.085,8219208],[.105,8219208],[.125,8219208],[.145,16777215]]){let O=t("verse.webp").clone();O.color.setHex(U),pe(n,9.65,1.537,O,4.17,4.19,I)}for(let I of[12,12.9]){L(n,E.greyRoof,.8,1.15,.45,I,.08,.75);for(let U of[.4,.9]){let O=Q(n,new Ht(.24,.24,.02,18),E.slot,I,U,.98);O.rotation.x=Math.PI/2}}L(n,E.concrete,.6,.22,.6,-1.25,0,2.4),Q(n,new Ht(.05,.07,6,10),E.greyRoof,-1.25,3,2.4),L(n,E.slot,1.5,.06,.06,-1.25,5.94,2.4),Q(n,new We(.2,14,10),E.plainWhite,-1.25-.05,6.2,2.4+.12),L(n,E.plainWhite,.18,.34,.1,-1.25,1.9,2.4+.08);{L(n,E.greyRoof,.1,5.6,.1,8.75,0,2.2),L(n,E.concrete,.5,.12,.5,8.75,0,2.2);let O=L(n,E.beigeRoof,.55,.06,.8,8.75,5.55,2.2+.25);O.rotation.x=.45}let g=new Ut;g.position.x=.7,n.add(g);let p=6.89,x=2.11,v=3.1,M=4;L(g,E.white,p,v,x,p/2,0,x/2);let b=[[.26,1.78],[1.9,3.3],[3.5,4.9],[5.14,6.6]],S=new Vt,y=2.64;S.moveTo(-.02,y);for(let[I,U]of b){let O=(I+U)/2;S.lineTo(I,y),S.bezierCurveTo(I+.04,3.08,I+.3,3.26,O,3.26),S.bezierCurveTo(U-.3,3.26,U-.04,3.08,U,y)}S.lineTo(p-.1,y),S.lineTo(p-.1,3.22);for(let[I,U]of[...b].reverse()){let O=(I+U)/2;S.bezierCurveTo(O+.62,3.2,O+.5,3.45,O,3.45),S.bezierCurveTo(O-.5,3.45,O-.62,3.2,I-.06,3.2)}S.lineTo(-.02,3.2),S.closePath(),Q(g,me(S,M-x),E.white,0,0,x),L(g,E.slot,p-.3,.04,M-.5,p/2,3.2,M/2-.2),L(g,E.white,.14,.95,M,p-.17,y-.02,M/2);let T=3.27,P=j("#33508e",{roughness:.15}),R=1.08;pe(g,2.6,.39,t("hall.webp"),T,2.555,x+.02),L(g,E.plainWhite,1.23,2.27,.08,T,0,x),L(g,E.slot,.015,2.16,.02,T,.04,x+.045),L(g,E.bronze,.04,.2,.06,T+.04,1.06,x+.05);for(let I of[-.28,.28]){let U=(O,w,D,F,B)=>{let K=new Vt;K.moveTo(-.14-D,O*R-D),K.lineTo(.14+D,O*R-D),K.lineTo(.14+D,w*R),w>1.6&&K.absarc(0,w*R,.14+D,0,Math.PI,!1),K.lineTo(-.14-D,w*R),K.closePath(),Q(g,new He(K),B,T+I,0,x+F).castShadow=!1};for(let[O,w,D]of[[.012,.045,E.bronze],[0,.05,P]])U(1.5,1.8,O,w,D),U(.58,1.36+O,O,w,D);U(.15,.45,0,.05,E.bronze)}for(let I of[1.15,5.7]){L(g,E.plainWhite,1.82,1.54,.06,I,.76,x),L(g,E.glass,1.7,1.42,.05,I,.82,x+.02),L(g,j(I<3?"#1c2a52":"#2a211f",{roughness:.2}),.66,1.36,.03,I-.05,.85,x+.035),I<3&&L(g,j("#cbbfa8"),.5,1.36,.03,I+.6,.85,x+.036);for(let U of[-.76,-.6,-.4,-.1,.32,.52,.71])L(g,E.plainWhite,Math.abs(U+.1)<.4||U===.32?.05:.022,1.42,.03,I+U,.82,x+.05)}L(g,E.plainWhite,.04,1.5,1.4,p,.78,x/2+.2),L(g,E.glass,.05,1.4,1.28,p+.01,.83,x/2+.2),L(g,E.plainWhite,.03,1.4,.05,p+.04,.83,x/2+.2);for(let I of[2.3,4.34])L(g,E.slot,.2,.26,.1,I,1.5,x+.05),L(g,E.ceiling,.12,.18,.04,I,1.54,x+.11);L(g,E.trunk,1.9,.07,.35,1.5,.45,x+.9);for(let I of[.65,1.5,2.35])L(g,E.trunk,.07,.45,.3,I,0,x+.9);for(let I of[-2.7+.15,13-.1])L(n,E.white,.25,4.52,7,I,0,-3.9);L(n,E.rust,13- -2.7,.1,4,(13+-2.7)/2,4.3,-2.4)}{let m=lt(748,801,10),d=new Ut;d.position.set(m[0]+.4,0,m[1]),d.rotation.y=-1.43+Math.PI/2,i.add(d);let h=-2.75,u=5.6,_=u-h,g=(h+u)/2,p=15,x=6.9,v=2.93;L(d,E.white,_,x,p,g,0,0),L(d,E.slab,_-.5,.06,p-.5,g,x,0),L(d,E.white,_+.4,.14,p+.4,g,x-.2,0),Ft(d,new Kt(.22,.2,.3),E.white,ge(16,b=>[h-.12,x-.3,-7+b*.93]));for(let[b,S,y,T]of[[h,p/2-.2,_,0],[h,-p/2,_,0],[h,p/2,p,Math.PI/2],[u-.2,p/2,p,Math.PI/2]])An(d,y,x+.1,S,{x:b,ry:T,pitch:1.5,horns:!0});L(d,E.white,v*2+.3,x+1.45,v*2+.3,0,0,0),L(d,E.white,v*2+.6,.16,v*2+.6,0,x+1.4,0);for(let b of[-1,1])for(let S of[-1,1])L(d,E.white,1.1,b<0?x+2.35:2.35,1.1,b*v,b<0?0:x,S*v),Q(d,new Ht(.42,.72,.22,8),E.white,b*v,x+2.46,S*v),Q(d,new We(.36,18,12),E.dome,b*v,x+2.62,S*v);fi(d,E.dome,2.5,0,x+1.6,0,1),Q(d,new Ht(.02,.03,1,6),E.greyRoof,0,x+4.5,0),Q(d,new Ht(.03,.05,6,6),E.greyRoof,1.6,x+4,3.4);let M=new ze({roughness:.9,map:Pe(64,128,b=>{b.fillStyle="#6f6a60",b.fillRect(0,0,64,128),b.strokeStyle="#e9e5da",b.lineWidth=5;for(let S=0;S<4;S++)for(let y=0;y<8;y++)b.beginPath(),b.arc(8+S*16,8+y*16,7,0,7),b.stroke()})});for(let b=0;b<4;b++){let S=new Ut;S.rotation.y=b*Math.PI/2,d.add(S);for(let y of[-1.42,0,1.42])L(S,E.ceiling,.7,1.12,.03,y,b===3?6.35:x+.2,v+.14),pe(S,.58,1,M,y,b===3?6.91:x+.76,v+.17)}for(let b of[-5.3,5.3])L(d,E.beigeRoof,.06,1.3,1.5,h,5,b),L(d,E.glass,.07,1.1,1.3,h-.01,5.1,b)}{let m=lt(752,828,6.6),d=lt(710.4,833,6.6),h=lt(719,898,6.6),u=6.95,[_,g]=Ne(i,m,d),[p,x]=Ne(i,d,h);L(p,E.yellow,x,u,g-.1,x/2,0,-g/2),L(p,E.beigeRoof,x-.5,.2,g-.5,x/2,u,-g/2);let v=4.1;pe(_,g,v,Ka("crosses",g,v),g/2,u-v/2,.08),pe(p,x,v,Ka("long",x,v),x/2,u-v/2,.03);for(let[M,b]of[[_,g],[p,x]]){Rc(M,b,u,-.14,.9,E.yellow,.24),eg(M,b,E.yellow,M===_?.9:.3),L(M,E.olive,b-.1,2.62,.04,b/2,.16,M===_?.08:.04),L(M,j("#b9c79b"),b+.1,.16,1.15,b/2,0,.45),M===_&&Ji(M,b-1.02,.35,.1,.72,1.62);for(let S of M===_?[2.4,5.4]:[2.44,5.9,9.4,12.9,16.4])Ji(M,S,.85,.06,M===_?.75:1.2,1.2)}}{let m=lt(752,828,6.6),d=lt(710.4,833,6.6),h=lt(719,898,6.6),[u,_]=Ne(i,m,d),[g]=Ne(i,d,h),p=(v,M)=>j("#ffffff",{map:Pe(v*256,80,(b,S,y)=>{b.fillStyle="#e4e2da",b.fillRect(0,0,S,y),b.fillStyle="#c08363",M(b,S,y)})}),x=(v,M,b,S)=>{L(v,E.plainWhite,b,.32,.05,M,2.6,.86),pe(v,b,.32,S,M,2.76,.89)};x(g,1.6,2.5,p(2.5,(v,M,b)=>{v.font='800 50px "Instrument Sans",sans-serif',v.textAlign="center",v.textBaseline="middle",v.fillText("SHEHU ZULKARNAINI HALL",M/2,b/2+3,M*.8)})),x(u,_-1.55,1.9,p(1.9,(v,M,b)=>{v.filter="blur(3px)",v.fillRect(M*.1,b*.26,M*.18,b*.5),v.fillRect(M*.32,b*.26,M*.55,b*.5),v.filter="none"}))}{let m=lt(707.2,844.7,6.4),d=lt(653,850,6.4),[h,u]=Ne(i,m,d),_=6.4,g=11.5,p=9.2,x=.86,v=1.88,M=2.5,b=new Le;b.moveTo(x+.1,3.3),b.lineTo(x+4*v-.1,3.3);for(let S=3;S>=0;S--){let y=x+S*v;b.lineTo(y+v-.1,4.64),b.absarc(y+v/2,4.64,v/2-.1,0,Math.PI,!1),b.lineTo(y+.1,4.64)}b.closePath(),Kn(h,p,M,_,.3,[b],-.3,E.white,E.aqua),An(h,p,_,-.26),pe(h,2.75,.34,Rn("SHEHU SHITTA CHAMBERS",'800 96px "Instrument Sans",sans-serif',"#a98442"),3.75,2.7,.02),L(h,E.white,p,.2,2,p/2,M,-1.1);for(let S of[.12,p-.12])L(h,E.white,.24,_-M,2,S,M,-1.1),L(h,j("#6f9da0"),.2,_-M-.5,1.6,S+(S<1?.08:-.08),M+.25,-1.15);Wr(h,x,4,v,3.1,.2,.15,.36,-.31,E.aqua),L(h,E.aqua,4*v+.1,.24,.06,x+2*v,2.88,0),zs(h,x,4,v,3.3,.45,-.15),ui(h,ge(3,S=>x+(S+1)*v),3.5,4.74,.11,-.15,E.aqua);for(let S of[2.6,4.5,6.4])Ji(h,S,3.55,-1.9,1,1.2);L(h,j("#6f9da0"),p-.3,3.2,.1,p/2,2.7,-1.95),L(h,E.ceiling,p,.2,2,p/2,5.95,-1.1),L(h,E.white,p-1.55,M,1.4,(p+1.55)/2,0,-1.4);for(let S of[3.14,5.79])Ji(h,S,1.15,-.7,1,1.04);L(h,E.slot,1.25,2.01,.06,8.27,.1,-.69);{let S=L(h,j("#8a3a26"),.62,2,.05,8.62,.1,-.5);S.rotation.y=-.45}L(h,E.aqua,1.6,.12,.5,8.27,0,-.5);for(let S of[1.68,4.5,7.2,p-.15])L(h,E.white,.28,M,.75,S,0,-.42);{let S=new Vt;S.moveTo(.2,0),S.lineTo(1.5,0),S.lineTo(1.5,1.6),S.absarc(.85,1.6,.65,0,Math.PI,!1),S.closePath(),Q(h,new He(S),E.slot,0,0,-.9).castShadow=!1;let y=j("#27406f"),T=[];for(let P=0;P<7;P++)T.push([.28+P*.19,1,-.86,.05,2,.04]);for(let P of[.1,.95,1.6])T.push([.85,P,-.86,1.3,.07,.04]);Ft(h,new Kt(1,1,1),y,T),L(h,y,1.25,.85,.03,.85,.1,-.87)}L(h,E.white,u,_-.2,g-2,u/2,0,-g/2-1),L(h,E.white,u-p,_,.9,(u+p)/2,0,-1.65),An(h,u-p,_,-1.4,{x:p}),Ft(h,new Kt(1,1,1),E.slot,ge(98,S=>[9.27+S%7*.22,1.76+Math.floor(S/7)*.237,-1.19,.14,.14,.04]));{let y=u-10.95,T=10.95+y/2;L(h,E.white,y,_-M,1.5,T,M,-.75),An(h,y,_,-.26,{x:10.95});for(let R of[10.95+.15,14,u-.15])L(h,E.white,.28,M,.5,R,0,-1);for(let R of[12.54,14.85])Ji(h,R,3.75,0,.98,1.22);for(let R of[13,14.95])Ji(h,R,1.1,-1.18,1,1.13);Q(h,new Ht(.06,.08,6,10),E.greyRoof,13.45,3,1.5);let P=L(h,E.slot,.7,.05,.34,13.45,6,1.6);P.rotation.x=.3,L(h,E.concrete,.55,.14,.55,13.45,0,1.5)}Xr(h,E.rust,u-.6,g-2.4,u/2,_-.25,-g/2-.8)}let c=[[[645,712],[661,712],[684,716],[676,764],[645,756],4.6,"white","greyRoof"],[[686,701],[842,703],[842,732],[686,734],4,"yellow","rust"],[[756,860],[790,860],[788,905],[754,905],5.5,"yellow","tealRoof"],[[792,803],[822,803],[842,838],[836,888],[790,886],4.2,"yellow","blueRoof"],[[792,890],[824,892],[822,935],[786,930],4,"yellow","redRoof"],[[765,800],[790,803],[788,850],[772,848],3.6,"white","slab"],[[720,905],[752,900],[755,862],[722,862],8,"yellow","slab"]];for(let m of c){let d=m.pop(),h=m.pop(),u=m.pop();qr(i,E[h],E[d],m.map(_=>lt(..._,u)),u)}mn(i,E.sand,[[766,740],[819,740],[819,795],[766,795]].map(m=>lt(...m)),.06);let[l,f]=lt(794,774,3);Q(i,new Ht(2.6,2.6,2.3,28),E.yellow,l,1.15,f),Q(i,new qn(3.5,1.9,28),E.rust,l,3.2,f)}var $a=()=>Bs.render??=new ze({roughness:.95,map:Pe(512,256,(i,t,e)=>{i.fillStyle="#cdb88f",i.fillRect(0,0,t,e);let n=i.createLinearGradient(0,e*.35,0,e);n.addColorStop(0,"rgba(150,112,70,0)"),n.addColorStop(.35,"rgba(150,112,70,.55)"),n.addColorStop(1,"rgba(118,86,56,.8)"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<2600;s++)i.fillStyle=st()>.5?"rgba(255,240,205,.1)":"rgba(70,50,30,.1)",i.fillRect(st()*t,st()*e,1+st()*6,1+st()*5);for(let s=0;s<9;s++){i.fillStyle=`rgba(${st()>.5?"120,98,76":"226,208,170"},.5)`;let r=st()*t,o=e*(.55+st()*.4);i.beginPath();for(let a=0;a<9;a++)i.lineTo(r+Math.cos(a*.7)*(8+st()*20),o+Math.sin(a*.7)*(5+st()*12));i.fill()}})});function ig(i){let t=m=>m.map(d=>lt(...d));mn(i,E.earth2,t([[1226,905],[1318,915],[1258,1112],[1196,1112],[1204,1040],[1222,990]]),.05);let n=(m,d,h)=>{let[u,_]=Ne(i,lt(...m),lt(...d)),g=Math.round(_/3.9),p=_/g,x=[],v=[],M=[];for(let R=0;R<g;R++){let I=(R+.5)*p,U=new Le;if(U.moveTo(I-.53,0),U.lineTo(I+.53,0),U.lineTo(I+.53,2.1),U.lineTo(I-.53,2.1),U.closePath(),x.push(U),R<g-1)for(let w=0;w<4;w++)v.push([I+p/2-.42+w*.28,1.72,.01,.17,.17,.05]);let O=R%4;if(O===0){for(let w=0;w<8;w++)M.push([I-.46+w*.13,1.05,.02,.028,2.1,.028]);for(let w of[.12,.75,1.4,2.04])M.push([I,w,.02,1.04,.045,.035])}if(O===2){let w=new Ut;w.position.set(I-.5,0,.1),w.rotation.y=-1.1,u.add(w);for(let D of[.15,.5,.85,1.2])L(w,E.iron,1,.05,.04,.5,D,0);for(let D of[0,1])L(w,E.iron,.05,1.3,.04,D,0,0)}O===3&&[0,.28,.56].forEach((w,D)=>{let F=L(u,E.beigeRoof,.2,1.5-D*.12,.05,I-.36+w,0,.06);F.rotation.z=(D-1)*.03});for(let w of[-.56,.56])L(u,E.trunk,.07,2.16,.1,I+w,0,.02);L(u,E.trunk,1.2,.08,.1,I,2.1,.02)}let b=new Vt;b.moveTo(0,0),b.lineTo(_,0),b.lineTo(_,2.75),b.lineTo(0,2.75),b.closePath(),b.holes=x;let S=Q(u,me(b,.22),$a(),0,0,-.22),y=S.geometry.attributes.uv,T=S.geometry.attributes.position;for(let R=0;R<y.count;R++)y.setXY(R,T.getX(R)/5.5,T.getY(R)/2.75);$a().map.wrapS=ki,Ft(u,new Kt(1,1,1),E.dark,v),Ft(u,new Kt(1,1,1),E.iron,M),L(u,E.dark,_-.3,2.75-.1,.1,_/2,0,-1.6),L(u,$a(),_,2.75-.35,.2,_/2,0,-h);for(let R of[.1,_-.1])L(u,$a(),.2,2.75-.15,h,R,0,-h/2);let P=L(u,E.rust,_+.6,.06,h+.9,_/2,2.75+.02,-h/2+.2);return P.rotation.x=.07,L(u,E.trunk,_+.6,.16,.06,_/2,2.75+.05,.64),L(u,E.concrete,_,.14,1.1,_/2,0,.55),L(u,E.slab,_,.2,.18,_/2,0,1.35),u};n([1235,908],[1304,922],4.4),n([1317,908],[1257,1108],4.8);let s=new ze({roughness:.95,map:Pe(512,512,(m,d,h)=>{m.fillStyle="#cdb496",m.fillRect(0,0,d,h);for(let u=0;u<8;u++)for(let _=-1;_<5;_++)m.fillStyle=["#b39a80","#a98f76","#bda387","#b09478"][Math.floor(st()*4)],m.fillRect(_*128+u%2*64+4,u*64+4,120,56);for(let u=0;u<1800;u++)m.fillStyle=st()>.5?"rgba(255,240,220,.1)":"rgba(80,55,35,.1)",m.fillRect(st()*d,st()*h,1+st()*5,1+st()*4)},.55)}),[r]=Ne(i,lt(1207,1050),lt(1224,985)),o=(m,d,h,u,_,g)=>{let p=new Vt;return p.moveTo(0,0),p.lineTo(m,0),p.lineTo(m,d),p.lineTo(0,d),p.closePath(),Q(r,me(p,h),s,u,_,g)};o(19,1.1,.22,0,0,0),o(8,.5,.22,0,1.1,0),o(1,.9,.22,11,1.1,0);for(let[m,d,h,u]of[[8.5,.35,5.2,.2],[8.5,1.75,5.2,.2],[8.5,.35,.2,1.6],[13.5,.35,.2,1.6]])L(r,E.slab,h,.72,u,m+h/2,0,d+u/2);L(r,E.trunk,4.8,.3,1.2,11.1,0,1.05);let a=Cc(r,10.1,3.35,"black"),c=Cc(r,11.3,3.5,"grey");a.rotation.y=Math.PI-.1,c.rotation.y=Math.PI+.2;let l=Cc(i,...lt(1268,950),"bay");l.rotation.y=2.2;let f=L(i,E.trunk,.5,.3,.35,...(([m,d])=>[m,0,d])(lt(1273,968)));f.rotation.y=.4}function sg(i){mn(i,E.pavers,[[728,893],[760,897],[840,940],[905,955],[1030,992],[1092,1005],[1140,1018],[1160,1080],[1140,1150],[1075,1180],[1035,1130],[960,1085],[880,1020],[800,985],[738,932]].map(y=>lt(...y)),.045);let t=5.91,e=[[1066,1066],[1081,1069],[1090,1034],[1111,1040],[1115,1026],[1138,1030],[1127,1076],[1158,1088],[1145,1142],[1122,1136],[1111,1136],[1100,1180],[1079,1176],[1083,1160],[1060,1153],[1068,1121],[1053,1116]].map(y=>lt(...y,t)),n=j("#ffffff",{roughness:.6,map:Pe(512,512,(y,T,P)=>{y.fillStyle="#cfa894",y.fillRect(0,0,T,P);for(let R=0;R<900;R++){y.strokeStyle=st()>.5?"rgba(170,110,90,.14)":"rgba(245,220,205,.2)",y.lineWidth=1+st()*4;let I=st()*T,U=st()*P;y.beginPath(),y.moveTo(I,U),y.lineTo(I+st()*40-20,U+st()*50),y.stroke()}y.strokeStyle="rgba(120,80,66,.45)",y.lineWidth=2;for(let R=0;R<8;R++){y.beginPath(),y.moveTo(0,R*64),y.lineTo(T,R*64);for(let I=0;I<5;I++)y.moveTo(I*128+R%2*64,R*64),y.lineTo(I*128+R%2*64,R*64+64);y.stroke()}},.24)}),s=j("#27375c",{roughness:.15}),r=j("#ffffff",{map:Be("#8f7350","50,35,20",30,.5)}),o=j("#8a5f58"),a=[],c=qr(i,n,E.slab,e,t);c.castShadow=!0;let l=new ws([[.085,0],[.085,.07],[.06,.1],[.085,.15],[.08,.22],[.045,.36],[.042,.46],[.065,.5],[.065,.54],[.05,.57],[.075,.62],[.075,.67]].map(([y,T])=>new at(y,T*.89)),10),f=(y,T,P,R)=>{L(y,r,T,.05,.3,T/2,P,R),L(y,r,T,.18,.3,T/2,P+.64,R),L(y,E.slab,T,.04,.36,T/2,P+.82,R);let I=Math.round(T/.31);Ft(y,l,r,ge(I,U=>[(U+.5)*T/I,P+.05,R]));for(let U of[.14,T-.14])L(y,r,.28,.82,.32,U,P,R)},m=(y,T,P,R)=>{let I=(U,O,w,D)=>{let F=new Vt;F.moveTo(-U,-O),F.lineTo(U,-O),F.lineTo(U,1.15),R?F.absarc(0,1.15,U,0,Math.PI,!1):(F.lineTo(U,1.35+O),F.lineTo(-U,1.35+O)),F.lineTo(-U,-O),F.closePath(),Q(y,new He(F),D,T,P,w).castShadow=!1};I(.78,.16,.02,o),I(.6,0,.04,s),L(y,E.plainWhite,.06,R?1.7:1.35,.04,T,P,.05),L(y,E.plainWhite,1.2,.06,.04,T,P+.85,.05)};e.forEach((y,T)=>{let P=e[(T+1)%e.length],[R,I]=Ne(i,P,y);if(f(R,I,t,-.2),I<5||T===e.length-1)return;let U=Math.round(I/4.3);for(let O=0;O<U;O++){let w=(O+.5)*I/U;m(R,w,1.2,!1),m(R,w,3.75,!0)}});{let[y,T]=lt(1081,1098,t+1),P=4.35,R=new Ut,I=j("#6f6050");R.position.set(y-.09,t,T+.34),i.add(R);let U=j("#ffffff",{roughness:.75,map:Be("#94836f","70,55,40",90,.07)});Q(R,new Ht(P-.12,P-.12,.95,40),E.cream,0,.47,0),Q(R,new Qe(P,.17,10,48).rotateX(Math.PI/2),U,0,.98,0);for(let w=0;w<18;w++){let D=w*Math.PI/9,F=L(R,s,.46,.55,.05,Math.sin(D)*(P-.12),.2,Math.cos(D)*(P-.12),D);F.castShadow=!1}let O=ge(21,w=>{let D=w/20,F=D*Math.PI/2;return new at(Math.max(P*Math.cos(F)**.82*(1-.16*D*D),.66),1+4.3*Math.sin(F)**1.08)});Q(R,new ws([...O,new at(.42,5.5),new at(.27,5.8),new at(.2,6.2),new at(0,6.25)],48),U);for(let w=0;w<9;w++){let D=w*Math.PI*2/9,F=O.map(B=>new k(Math.sin(D)*(B.x+.015),B.y+.01,Math.cos(D)*(B.x+.015)));Q(R,new Es(new In(F),20,.022,5),I)}}let[d]=Ne(i,lt(1066,1066,t),lt(1053,1116,t)),h=new Ut,u=11.2,_=4.2;h.position.x=2.25,d.add(h),L(h,n,u,.8,_,u/2,2.75,_/2),L(h,o,u+.06,.04,_+.03,u/2,3.07,_/2),L(h,E.slab,u+1,.16,_+.8,u/2,0,_/2),Ft(h,new Kt(.5,2.7,.5),n,[.25,1.6,2.82,4.04,5.14,6.24,7.36,8.54,9.69,u-.25].map(y=>[y,1.4,_-.3]));for(let y of[.25,u-.25])L(h,n,.5,2.7,.5,y,.05,.3);let g=new Ut;g.position.z=_,h.add(g),f(g,u,3.55,-.18);for(let y of[.15,u-.15]){let T=new Ut;T.position.x=y,T.rotation.y=Math.PI/2,h.add(T),T.position.z=_,f(T,_,3.55,0)}L(h,j("#8f6f64"),u-.6,2.6,.03,u/2,.16,0),L(h,j("#5d4a43"),u-.6,.03,_-.7,u/2,2.72,_/2);{let y=new Vt;y.moveTo(-1,0),y.lineTo(1,0),y.lineTo(1,1.65),y.absellipse(0,1.65,1,.75,0,Math.PI,!1),y.closePath(),Q(h,new He(y),E.dark,u/2,.16,.03);for(let T of[-.47,.47])L(h,E.wood,.86,1.75,.06,u/2+T,.16,.03),L(h,E.bronze,.5,1.2,.03,u/2+T,.45,.07);for(let T of[1.9,u-1.9]){L(h,o,1.75,1.85,.06,T,.7,.02),L(h,E.beigeRoof,1.45,1.55,.05,T,.85,.05);for(let P of[-.35,.35])for(let[R,I]of[[.92,.85],[1.85,.45]])L(h,s,.6,I,.04,T+P,R,.07)}}{let y=new Vt,T=j("#ffffff",{roughness:.6,map:Be("#cf9a2c","120,75,20",30,.2)});y.moveTo(-1.42,0),y.lineTo(1.42,0),y.absellipse(0,0,1.42,1.59,0,Math.PI,!1),y.closePath(),Q(h,new He(y),T,u/2,3.56,.05);for(let[P,R]of[[-.95,"#4f7fb5"],[-.33,"#2b1d24"],[.33,"#2b1d24"],[.95,"#4f7fb5"]])L(h,j(R),.36,.75,.03,u/2+P,4.05,.07);for(let P of[[.012,1.5,0,3.6],[.012,1.5,-.66,3.6],[.012,1.5,.66,3.6],[1.5,.014,0,4.85]])L(h,o,P[0],P[1],.02,u/2+P[2],P[3],.065)}pe(h,2.42,.25,new ze({roughness:.7,map:Pe(1024,106,(y,T,P)=>{y.fillStyle="#d3dae2",y.fillRect(0,0,T,P),y.fillStyle="#24312f",y.font='800 66px "Instrument Sans",sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText("SULTAN SAAD ABUBAKAR III VILLA",T/2,P/2+4,T*.92)})}),5.65,3.38,_+.03);{let y=Q(d,new Ht(.065,.065,1.6,10),E.aqua,6.7,t-.1,.5);y.rotation.z=Math.PI/2+.13,y.rotation.y=.5}{let y=j("#ffffff",{roughness:.45,map:Pe(64,512,(O,w,D)=>{O.fillStyle="#8f6c35",O.fillRect(0,0,w,D);for(let F=0;F<900;F++)O.fillStyle=`rgba(${st()>.6?"225,200,150":"70,45,15"},.16)`,O.fillRect(st()*w,st()*D,3+st()*9,2+st()*3);O.strokeStyle="#3c2c14",O.lineWidth=3;for(let F=0;F<=D;F+=64)O.beginPath(),O.moveTo(0,F),O.lineTo(w,F),O.stroke()},.15)}),T=_+1.7,P=10.2,R=new Ut;R.position.x=.33,h.add(R);let I=new Vt;I.moveTo(0,.2),I.quadraticCurveTo(.4,.42,0,.64),I.lineTo(-.2,.64),I.lineTo(-.2,.2),I.closePath();let U=Q(R,new ai(I,{depth:P+.2,bevelEnabled:!1,curveSegments:10}),y,P+.1,0,T);U.rotation.y=-Math.PI/2,L(R,E.plainWhite,P+.3,.2,.34,P/2,0,T-.05),L(R,E.plainWhite,P+.4,.12,.34,P/2,.64,T-.02),L(R,E.earth2,P,.66,1.1,P/2,0,T-.7);for(let O of[0,P])L(R,y,.3,.7,1.4,O,0,T-.7);Fc(R,ge(60,O=>[[3,3.3,5.4,5.9,6.5,7,7.5,8,8.6,9.2,9.7][O%11]+st()*.5-.25,.85+st()*.55,T-.75+st()*.4,.2+st()*.16,.18+st()*.16,.22,O]),"#5a6a3c")}let[p,x]=lt(996,1043);Q(i,new Ht(4.3,4.3,.28,36),E.concrete,p,.14,x),Q(i,new Ht(3.9,3.9,.34,36),E.earth2,p,.17,x),Fc(i,ge(70,y=>{let T=y*2.4,P=3.5*Math.sqrt(y/70);return[p+Math.cos(T)*P,.62,x+Math.sin(T)*P,.62+st()*.12,.5+st()*.12,.62,T]})),_f(i,[[1036,990,4.5],[1060,998,4.5]].map(([y,T,P])=>[...lt(y,T),P])),pg(i,[[...lt(1045,1066,2),4.9,0],[...lt(1036.5,1097,2),6.1,.07]]);let[v,M]=lt(1160,1036),b=new Ut;b.position.set(v,0,M),b.rotation.y=-.2,i.add(b);let S=j("#777a7c");for(let y of[-1.5,1.5])for(let T of[-1.5,1.5])L(b,S,.14,9,.14,y,0,T);for(let y of[2.8,5.8,8.8])for(let T of[-1.5,1.5])L(b,S,3,.1,.08,0,y,T),L(b,S,.08,.1,3,T,y,0);L(b,S,4.6,.12,4.6,0,9,0),L(b,E.greyRoof,2.7,1.9,2.7,0,9.12,0)}function rg(i){let t=j("#ffffff",{map:Pe(512,512,(a,c,l)=>{a.fillStyle="#dcc28a",a.fillRect(0,0,c,l);for(let f=0;f<70;f++){let m=st()*c,d=20+st()*130,h=a.createLinearGradient(0,0,0,d);h.addColorStop(0,"rgba(70,60,45,.4)"),h.addColorStop(1,"rgba(70,60,45,0)"),a.fillStyle=h,a.fillRect(m,0,3+st()*16,d)}for(let f=0;f<26;f++)a.fillStyle="rgba(235,225,200,.35)",a.beginPath(),a.ellipse(st()*c,l*(.6+st()*.4),8+st()*40,5+st()*18,0,0,7),a.fill()},.3)}),e=j("#e4d6ba",{map:Be("#ffffff","120,100,70",40,.12)}),n=j("#6b4a3c"),s=(a,c)=>a.slice(1).forEach((l,f)=>{let m=lt(...a[f]),d=lt(...l),h=Math.hypot(d[0]-m[0],d[1]-m[1]),u=Math.atan2(m[1]-d[1],d[0]-m[0]),_=Math.max(1,Math.round(h/4));L(i,t,h,c,.22,(m[0]+d[0])/2,0,(m[1]+d[1])/2,u);for(let g=0;g<=_;g++)L(i,t,.38,c+.06,.36,m[0]+(d[0]-m[0])*g/_,0,m[1]+(d[1]-m[1])*g/_,u)});s([[850,940],[921,974],[926,964],[950,967],[1012,993],[1036,1003],[1042,991]],2.7),s([[1090,1005],[1092,999],[1136,1011]],2.7),mn(i,E.redPavers,[[846,958],[884,976],[1010,1014],[1008,1024],[880,988],[842,970]].map(a=>lt(...a)),.052);{let[a,c]=Ne(i,lt(1042,991,4),lt(1090,1005,4)),l=c*.45,f=4,m=new Le;m.moveTo(l-1.5,-.2),m.lineTo(l+1.5,-.2),m.lineTo(l+1.5,2.25),m.quadraticCurveTo(l,3.05,l-1.5,2.25),m.closePath(),Kn(a,c,0,f,.3,[m],-.3,e,e),L(a,t,c+.2,.16,.5,c/2,f,-.15),L(a,j("#2f6f74"),3.4,3.1,.06,l,0,-.9);let d=[],h=[];for(let g=0;g<12;g++)d.push([l-1.38+g*.25,.62,-.12,.035,1.2,.035]);for(let g=0;g<8;g++)h.push([l-1.25+g*.36,1.85,-.14,.13,.95,.02]);for(let g of[.1,1.2,1.42,2.35])d.push([l,g,-.12,2.9,.06,.06]);for(let g of[-1.46,0,1.46])d.push([l+g,1.15,-.12,.08,2.4,.08]);Ft(a,new Kt(1,1,1),j("#8a7350"),d),Ft(a,new Kt(1,1,1),E.plainWhite,h),pe(a,4.2,.62,Rn("SHEHU ALIYU II HALL",'800 108px "Instrument Sans",sans-serif',"#2c4a46"),l,3.42,.02);let u=27,_=new Ut;_.position.z=-u/2-.4,a.add(_),L(_,e,c-.6,4.2,u,c/2,0,0),Xr(a,E.redRoof,c,u,c/2,4.2,-u/2-.4)}let r=(a,c,l,f=1.2,m=1.3)=>{L(a,j("#4a3b30"),f+.14,m+.14,.06,c,l-.07,.02),L(a,E.glass,f,m,.05,c,l,.04);for(let d of[-.25,.25])L(a,j("#4a3b30"),.05,m,.03,c+d*f,l,.07)},o=(a,c,l,f,m)=>{let[d,h]=Ne(i,lt(...a,f),lt(...c,f));L(d,e,h,f,l,h/2,0,-l/2);let u=new be,_=[[-.9,0,-.9],[h+.9,0,-.9],[h+.9,0,l+.9],[-.9,0,l+.9],[l*.42,2.1,l/2],[h-l*.42,2.1,l/2]].map(([g,p,x])=>[g,p+f,-x]);return u.setAttribute("position",new Zt([[0,1,5],[0,5,4],[2,3,4],[2,4,5],[1,2,5],[3,0,4]].flat().flatMap(g=>_[g]),3)),u.setAttribute("uv",new Zt(new Float32Array(36),2)),u.computeVertexNormals(),Q(d,u,j(m,{roughness:.75,side:Ce})),L(d,n,h+1.8,.14,l+1.8,h/2,f-.1,-l/2),[d,h]};{let[a,c]=o([1050,1149],[997.5,1119],12.5,6.2,"#c98f74"),l=(c-.5)/5;for(let h=0;h<5;h++){let u=.25+(h+.5)*l;L(a,j("#7d93a3"),l-.5,2.5,.06,u,0,.01);let _=ge(9,g=>[u-(l-.7)/2+g*(l-.7)/8,1.25,.05,.03,2.4,.03]);Ft(a,new Kt(1,1,1),j("#5f7484"),_),r(a,u,4.1)}let f=[];for(let h=0;h<16;h++)f.push([c+.8,(h+1)*.1,-1-h*.3,1.3,(h+1)*.2,.32]);Ft(a,new Kt(1,1,1),E.concrete,f),L(a,E.concrete,1.5,.2,3,c+.8,3,-7.2);let m=[];for(let h=0;h<16;h+=2)m.push([c+1.42,(h+1)*.2+.45,-1-h*.3,.04,.9,.04]);for(let h=0;h<6;h++)m.push([c+1.5,3.65,-5.9-h*.5,.04,.9,.04]);Ft(a,new Kt(1,1,1),E.green,m);let d=L(a,E.green,.06,.06,5.7,c+1.42,2.65,-3.2);d.rotation.x=.588,L(a,E.green,.06,.06,2.8,c+1.5,4.08,-7.2)}{let[a,c]=lt(987,1128),l=new Ut,f=j("#8d3f35"),m=[];l.position.set(a,0,c),l.rotation.y=-.7,i.add(l);for(let d of[-1.1,1.1])for(let h of[-1.1,1.1])m.push([d,4,h,.12,8,.12]);for(let d of[2,4,6,8])for(let h of[-1.1,1.1])m.push([0,d,h,2.2,.08,.08],[h,d,0,.08,.08,2.2]);Ft(l,new Kt(1,1,1),f,m),Q(l,new Ht(1.15,1.15,2.1,22),E.dark,0,9.1,0),fi(l,E.dark,1.15,0,10.15,0,.3)}{let[a,c]=o([985,1112],[921,1055],9.8,6.2,"#cf7a66");for(let l=0;l<7;l++){let f=(l+.5)*c/7;l!==3&&r(a,f,1,1.4,1.3),r(a,f,4.1,1.4,1.3)}L(a,E.wood,1.5,2.3,.08,c/2,0,.02),pe(a,5.2,.55,Rn("ABDULLAHI GWANDU",'800 112px "Instrument Sans",sans-serif',"#4b3a2c"),4.2,3.05,.03)}{let a=[[824,984],[850,1012],[880,1036],[908,1062]].map(c=>lt(...c));a.slice(1).forEach((c,l)=>{let f=a[l],m=Math.hypot(c[0]-f[0],c[1]-f[1]),d=Math.atan2(f[1]-c[1],c[0]-f[0]);L(i,E.hedge,m,1.2,1.1,(f[0]+c[0])/2,0,(f[1]+c[1])/2,d),L(i,E.concrete,m,.22,.2,(f[0]+c[0])/2+Math.sin(d)*-.9,0,(f[1]+c[1])/2-Math.cos(d)*.9,d)})}Fc(i,[[1050,1001,1],[1056,1004,.8],[1074,1009,.9],[1080,1010,.7],[1104,1012,.8],[1116,1014,.7],[1030,1006,1.1]].map(([a,c,l],f)=>{let[m,d]=lt(a,c);return[m,l*.7,d,l,l,l,f]}));{let[a,c]=lt(1200,946),l=[],f=34,m=11;for(let d=0;d<m;d++){let h=3.4*(1-d/m*.7),u=(d+.5)*f/m;for(let _ of[-1,1])for(let g of[-1,1])l.push([a+_*h/2,u,c+g*h/2,.14,f/m,.14]);for(let _ of[-1,1])l.push([a+_*h/2,u,c,.08,.08,h],[a,u,c+_*h/2,h,.08,.08])}Ft(i,new Kt(1,1,1),j("#8c8f92"),l)}{let[a,c]=lt(1008,1106),l=new Ut;l.position.set(a,0,c),l.rotation.y=.9,i.add(l);let f=new Vt;[[-1.5,.75],[1.4,.75],[1.55,1.2],[1.2,1.95],[.3,2.05],[-.4,1.7],[-1.35,1.75],[-1.65,1.25]].forEach((m,d)=>d?f.lineTo(...m):f.moveTo(...m)),Q(l,new ai(f,{depth:1.1,bevelThickness:.16,bevelSize:.12,bevelSegments:3}).translate(0,0,-.55),j("#23272d",{roughness:.8}));for(let[m,d]of[[-1.1,.55],[1.15,.45]])for(let h of[-.85,.85]){Q(l,new Qe(d,.04,8,28),E.plainWhite,m,d,h);let u=[];for(let _=0;_<6;_++)u.push(_);for(let _ of u){let g=L(l,E.plainWhite,d*1.9,.035,.035,m,d-.0175,h);g.rotation.z=_*Math.PI/6}}for(let m of[-.3,.3])L(l,E.plainWhite,2.6,.06,.06,-2.7,.62,m)}}function og(i){let t=[[1142,776],[1258,823],[1218,935],[1110,915]].map(f=>lt(...f));mn(i,j("#9a5f50"),t,.06);let e=(f,m,d)=>[f[0]+(m[0]-f[0])*d,f[1]+(m[1]-f[1])*d],n=(f,m)=>e(e(t[0],t[1],f),e(t[3],t[2],f),m),s=(f,m,d,h,u,_)=>mn(i,f,[n(m,d),n(h,d),n(h,u),n(m,u)],_),r=j("#85827f"),o=j("#d9d4c8");for(let[f,m]of[[.14,.5],[.53,.89]]){s(o,.2,f,.83,m,.07);for(let[_,g]of[[.2,.33],[.33,.515],[.515,.7],[.7,.83]])s(r,_+.004,f+.006,g-.004,m-.006,.08);let d=n(.515,f-.01),h=n(.515,m+.01),u=Math.hypot(h[0]-d[0],h[1]-d[1]);L(i,E.dark,u,.95,.04,(d[0]+h[0])/2,.08,(d[1]+h[1])/2,Math.atan2(d[1]-h[1],h[0]-d[0]))}let a=new ze({transparent:!0,alphaTest:.3,side:Ce,roughness:.6,map:Pe(64,64,f=>{f.strokeStyle="#8d9292",f.lineWidth=5,f.beginPath(),f.moveTo(0,0),f.lineTo(64,64),f.moveTo(64,0),f.lineTo(0,64),f.stroke()},2.4)});t.forEach((f,m)=>{let d=t[(m+1)%4],h=Math.hypot(d[0]-f[0],d[1]-f[1]),u=Math.atan2(f[1]-d[1],d[0]-f[0]),g=pe(i,h,3.6,a.clone(),(f[0]+d[0])/2,1.9,(f[1]+d[1])/2,u).geometry.attributes.uv;for(let p=0;p<g.count;p++)g.setXY(p,g.getX(p)*h,g.getY(p)*3.6);L(i,E.cream,h,1.1,.18,(f[0]+d[0])/2,0,(f[1]+d[1])/2,u);for(let p=0;p<=8;p++){let[x,v]=e(f,d,p/8);Q(i,new Ht(.04,.04,3.9,6),E.greyRoof,x,1.95,v)}});let c=[],l=j("#8c8f92");for(let[f,m,d]of[[1630,1536,70],[1572,1601,48]]){let[h,u]=lt(f,m),_=Math.round(d/4);for(let g=0;g<_;g++){let p=2.6*(1-g/_*.75),x=(g+.5)*d/_;for(let v of[-1,1])for(let M of[-1,1])c.push([h+v*p/2,x,u+M*p/2,.16,d/_,.16]);for(let v of[-1,1])c.push([h+v*p/2,x,u,.1,.1,p],[h,x,u+v*p/2,p,.1,.1])}}Ft(i,new Kt(1,1,1),l,c)}function Cc(i,t,e,n){let s={bay:"#92502f",black:"#2a2422",grey:"#cfc9c0"}[n],r=new Ut,o=j(s,{roughness:.42}),a=n,c=a==="grey"?j("#d8c9a4"):j("#17110f",{roughness:.5}),l=E.dark,f=(_,g,p=18)=>{let x=[],v=[];g.forEach(([S,y,T,P,R=0,I=0],U)=>{for(let O=0;O<=p;O++){let w=O/p*Math.PI*2,D=Math.cos(w)*P;if(x.push(I+Math.sin(w)*T,S+D*Math.cos(R),y-D*Math.sin(R)),U&&O<p){let F=U*(p+1)+O,B=F-p-1;v.push(B,B+1,F,F,B+1,F+1)}}});let M=new be;return M.setAttribute("position",new Zt(x,3)),M.setIndex(v),M.computeVertexNormals(),Q(r,M,_)},m=j(s,{roughness:.42,side:Ce});f(m,[[1.16,-1.02,.02,.03],[1.18,-.98,.15,.2],[1.2,-.86,.25,.31],[1.21,-.66,.29,.35],[1.2,-.4,.28,.33],[1.16,-.1,.28,.33],[1.14,.2,.27,.34],[1.17,.46,.25,.36],[1.2,.64,.21,.3],[1.19,.78,.12,.2],[1.19,.83,.02,.05]]),f(m,[[1.3,.42,.16,.33,.5],[1.42,.62,.15,.28,.7],[1.58,.8,.115,.22,.8],[1.73,.94,.095,.18,.75],[1.83,1.06,.09,.155,.35],[1.83,1.16,.095,.15,-.25],[1.76,1.26,.09,.14,-.75],[1.65,1.36,.075,.115,-.95],[1.53,1.46,.06,.085,-1],[1.45,1.53,.06,.075,-1],[1.41,1.57,.035,.045,-1]]);let d=(_,g)=>f(m,g.map(([p,x,v,M])=>[p,x,v,M??v,-Math.PI/2,_]),12);for(let _ of[-.13,.13]){d(_,[[1.16,.56,.1,.15],[.95,.57,.08,.11],[.75,.58,.058,.07],[.54,.59,.055,.06],[.48,.59,.045],[.3,.585,.033,.04],[.16,.59,.04,.045],[.08,.62,.045,.05]]),d(_*1.15,[[1.2,-.7,.13,.23],[.98,-.7,.11,.19],[.8,-.76,.075,.11],[.62,-.86,.052,.08],[.52,-.87,.045,.055],[.32,-.82,.035,.042],[.16,-.8,.042,.046],[.08,-.77,.046,.05]]);for(let[g,p]of[[1,.64],[1.15,-.755]])Q(r,new Ht(.05,.068,.09,12),l,_*g,.045,p)}for(let _ of[-.055,.055]){let g=Q(r,new qn(.035,.15,8),o,_,2.02,1.07);g.rotation.x=-.15,Q(r,new We(.02,10,8),l,_*1.55,1.77,1.23)}let h=[],u=new Ht(.5,.18,1,5).translate(0,-.5,0);for(let _=0;_<46;_++){let g=_/45,p=1.6+g*.4-g*g*.02,x=.5+g*.6;for(let v of[-1,1])h.push([v*(.05+.02*Math.sin(_*2.3)),p+.02,x-(1-g)*.05,.07,(v>0?.5:.26)+.1*Math.sin(_*1.7),.045,_])}for(let _=0;_<6;_++)h.push([(_-2.5)*.02,1.99,1.16+_%2*.02,.03,.22,.03,_]);if(Ft(r,u,c,h),f(j(a==="grey"?"#d8c9a4":"#17110f",{side:Ce}),[[1.36,-.97,.03,.03,-1.2],[1.25,-1.06,.05,.05,-1.5],[1,-1.09,.075,.07,-1.57],[.7,-1.08,.085,.07,-1.57],[.42,-1.05,.06,.05,-1.57],[.3,-1.04,.01,.01,-1.57]],10),a==="black"){let _=Q(r,new We(.05,10,8),E.plainWhite,0,1.79,1.35);_.scale.set(.8,1.6,.5),_.rotation.x=-.9}if(a==="grey"){let _=j("#7b7572",{roughness:.5});for(let g=0;g<26;g++){let p=(g%2?1:-1)*(.75+st()*.9),x=-.8+st()*1.3;Q(r,new We(1,8,6),_,Math.sin(p)*.265,1.17+Math.cos(p)*.31,x).scale.set(.035+Math.abs(Math.cos(p))*.05,.04+st()*.07,.05+st()*.08)}}if(a==="bay"){let _=Q(r,new Qe(.2,.012,6,28),E.plainWhite,0,1.52,.78);_.scale.set(.66,1.18,1),_.rotation.x=-.75}return r.position.set(t,.12,e),i.add(r),r}var ag=(()=>{let i={};return t=>i[t]??=(()=>{let e=new We(1,t*6,14,0,Math.PI*2,0,Math.PI/2),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getZ(s),a=Math.atan2(o,r),c=.93+.07*Math.abs(Math.cos(a*t/2));n.setX(s,r*c),n.setZ(s,o*c)}return e.computeVertexNormals(),e})()})(),hf=(i,t,e,n,s,r,o=14,a=1)=>{let c=Q(i,ag(o),t,n,s,r);return c.scale.set(e,e*a,e),c},uf=(i,t,e,n,s=1)=>{Q(i,new Ht(.06*s,.14*s,2.4*s,8),E.gold,t,e+1.1*s,n);for(let[o,a]of[[.35,.34],[.95,.26],[1.45,.18]])Q(i,new We(a*s,12,8),E.gold,t,e+o*s,n);let r=Q(i,new Qe(.34*s,.065*s,8,20,Math.PI*1.55),E.gold,t,e+2.6*s,n);r.rotation.z=Math.PI*.72},ff=(i,t,e,n,s,r)=>{let o=Q(i,new We(t*1.012,32,5,0,Math.PI*2,0,.33),E.grey,e,n,s);o.scale.y=r},Uc=(i,t,e,n,s,r=.42,o=11,a=0,c=!0)=>{let l=new Ut;l.position.set(t,a,e),i.add(l);let f=[E.plainWhite,E.brick];for(let m=0;m<o;m++){let d=Math.PI*(m+.5)/o,h=L(l,f[m%2],r,Math.PI*(n+r/2)/o*1.02,.14,Math.cos(d)*(n+r/2),0,0);h.position.y=s+Math.sin(d)*(n+r/2),h.rotation.z=d}if(c){let m=Math.round(s/.55);for(let d of[-1,1])for(let h=0;h<m;h++)L(l,f[(m-h+1)%2],r,s/m*1.01,.14,d*(n+r/2),h*s/m,0)}},gf=(i,t,e,n=0)=>{let s=new Le;return s.moveTo(i-t,n),s.lineTo(i+t,n),s.lineTo(i+t,e),s.absarc(i,e,t,0,Math.PI,!1),s.closePath(),s},Qa=(i,t,e,n,s,r,o,a=E.cream)=>{let c=new Vt;return c.moveTo(-t/2,0),c.lineTo(t/2,0),c.lineTo(t/2,e),c.lineTo(-t/2,e),c.closePath(),c.holes=s,Q(i,me(c,n),[o,a],0,0,r)};function lg(i,t,e){let n=new Ut,s=(o,a,c,l,f)=>Q(n,new Ht(c,a,l,8).rotateY(Math.PI/8),o,0,f+l/2,0);L(n,E.cream,4.6,6.6,4.6,0,0,0),L(n,E.brick,5,.5,5,0,6.6,0),s(E.cream,2.25,1.75,2.4,7.1),s(E.brick,1.85,1.85,.2,9.5);let r=(o,a)=>{s(E.brick,a+.07,a+.07,.16,o),s(E.cream,a,a*1.38,1.7,o+.16),s(E.brick,a*1.42,a*1.62,.3,o+1.86),s(E.cream,a*1.5,a*1.7,.22,o+2.16),s(E.brick,a*1.74,a*1.74,.5,o+2.38),s(E.cream,a*1.62,a*1.62,.6,o+2.88);for(let c=0;c<8;c++){let l=c*Math.PI/4,f=new Ut;f.rotation.y=l,n.add(f);let m=L(f,E.brick,.62,1.05,.08,0,o+.48,a*1.18*.94);m.rotation.x=.27;let d=L(f,E.cream,.3,.72,.08,0,o+.64,a*1.18*.94+.03);d.rotation.x=.27;let h=l+Math.PI/8;L(n,E.brick,.2,1.05,.2,Math.sin(h)*a*1.66,o+2.88,Math.cos(h)*a*1.66)}};s(E.cream,1.62,1.5,11.5,9.6),r(21,1.5),s(E.cream,1.38,1.26,9.2,24.4),r(33.4,1.26),s(E.cream,.98,.95,2.3,36.8),s(E.brick,1.2,1.2,.22,39.1),Q(n,new qn(1.08,5.4,8).rotateY(Math.PI/8),E.gold,0,42,0),Q(n,new Ht(.03,.03,.9),E.gold,0,45,0);for(let[o,a,c]of[[11.2,8.6,1.5],[25.8,6.6,1.27]])for(let l=0;l<4;l++){let f=new Ut;f.rotation.y=l*Math.PI/2,n.add(f),L(f,E.grey,.5,a+.25,.1,0,o-.12,c*.94),L(f,E.dark,.32,a,.1,0,o,c*.94+.03)}n.position.set(t,0,e),i.add(n)}function cg(){let i=new Ut,t=new ze({roughness:.85,map:Pe(256,256,(l,f)=>{l.fillStyle="#c39662",l.fillRect(0,0,f,f),l.strokeStyle="#ead3a9",l.lineWidth=11;for(let m=0;m<=4;m++)for(let d=0;d<=4;d++){let h=m*64,u=d*64;l.beginPath();for(let _=0;_<8;_++){let g=_*Math.PI/4+Math.PI/8;l.lineTo(h+Math.cos(g)*23,u+Math.sin(g)*23)}l.closePath(),l.stroke(),l.beginPath(),l.moveTo(h+22,u),l.lineTo(h+42,u),l.moveTo(h,u+22),l.lineTo(h,u+42),l.stroke()}},.62)}),e=new ze({roughness:.85,map:Pe(1024,80,(l,f,m)=>{l.fillStyle="#b9683c",l.fillRect(0,0,f,m),l.strokeStyle="#ecd2a6",l.lineWidth=4,l.strokeRect(5,5,f-10,m-10),l.lineCap="round",l.lineWidth=6;let d=24;for(;d<f-50;){let h=st();l.beginPath(),h<.35?(l.moveTo(d,16),l.lineTo(d+3,58),d+=13):h<.7?(l.arc(d+13,42,13,.3,Math.PI*1.2),d+=30):(l.moveTo(d,50),l.quadraticCurveTo(d+20,70,d+38,34),d+=42),l.stroke()}})});L(i,E.path,56,.3,56,0,0,0);let n=41,s=6.4;L(i,E.cream,n,s,n,0,.3,0),L(i,E.brick,n+.8,.45,n+.8,0,s,0),L(i,E.cream,n-.5,.1,n-.5,0,s+.42,0),L(i,E.cream,32,3,32,0,s,0),L(i,E.brick,32.8,.5,32.8,0,s+2.8,0),L(i,E.cream,31.6,.1,31.6,0,s+3.3,0);let r=s+3.35;for(let l=0;l<4;l++){let f=new Ut;f.rotation.y=l*Math.PI/2,i.add(f);for(let p of[-1,1]){L(f,E.dark,9.2,4.3,.1,p*13.4,.4,n/2+.02);for(let x=0;x<4;x++)Uc(f,p*13.4+(x-1.5)*2.3,n/2+.1,.72,2.9,.42,9,.35);L(f,E.cream,9.4,.5,.2,p*13.4,5.3,n/2+.05);for(let x=0;x<3;x++)hf(f,E.copper,1.42,p*13.4+(x-1)*3.1,s+.5,n/2-2.2,14,.9);for(let x=0;x<3;x++)hf(f,E.copper,1.5,p*12.1+(x-1)*3,s+3.3,13.9,14,.9)}let m=26.4,d=15.6,h=10.2,u=[[-5.6,.82,3.2],[-3.1,.82,3.2],[0,1.15,4.4],[3.1,.82,3.2],[5.6,.82,3.2]];Qa(f,d,h,.5,u.map(p=>gf(...p)),m-.5,t,E.cream);for(let p of[-1,1]){let x=pe(f,7.2,h-2.2,t,p*(d/2+.02),h/2-1,m-3.6,p*Math.PI/2);x.castShadow=!0;{let v=x.geometry.attributes.uv;for(let M=0;M<v.count;M++)v.setXY(M,v.getX(M)*7.2,v.getY(M)*(h-2.2))}L(f,E.cream,.1,h,7.4,p*(d/2-.06),0,m-3.7),L(f,E.cream,.6,h,.2,p*(d/2-.3),0,m-.05),pe(f,7.2,.95,e,p*(d/2+.06),h-1.35,m-3.6,p*Math.PI/2)}L(f,E.dark,d-1,7,.1,0,.3,m-2.6);for(let p of u)Uc(f,p[0],m+.05,p[1],p[2],.4,p[1]>1?13:9);L(f,E.cream,d,1.35,.1,0,h-2,m),pe(f,d-.6,.95,e,0,h-1.35,m+.07),L(f,E.cream,d-.4,.3,7.6,0,h-.4,m-3.9);for(let[p,x,v,M]of[[d+1,.7,0,m+.1],[.7,8,d/2+.2,m-3.6],[.7,8,-d/2-.2,m-3.6]])L(f,E.brick,p,.7,x,v,h-.1,M);let _=Q(f,new We(2.55,36,20,0,Math.PI*2,0,Math.PI*.55),E.gold,0,h+.5,m-4);_.scale.y=1.12,ff(f,2.55,0,h+.5,m-4,1.12),uf(f,0,h+3.3,m-4,.6);for(let p=0;p<3;p++)L(f,E.path,d+2-p*.6,.12,1.6-p*.45,0,p*.12,m+.9);let g=Q(f,new Ht(7.5,7.5,1.3,48),E.brick,0,r+.5,8);g.castShadow=!1;for(let p=0;p<11;p++){let x=(p-5)*.27,v=L(f,E.cream,.62,.85,.12,Math.sin(x)*7.5,r+.12,8+Math.cos(x)*7.5);v.rotation.y=x}fi(f,E.grey,7.3,0,r+1.15,8,.72),fi(f,E.grey,2.75,12.6,r,12.6,.92)}for(let l of[-1,1])for(let f of[-1,1])lg(i,l*21.6,f*21.6);let o=r+7.2;L(i,E.cream,15,7.2,15,0,r,0),L(i,E.brick,16.2,.5,16.2,0,o,0),L(i,E.cream,15.4,.1,15.4,0,o+.46,0);for(let l of[-1,1])for(let f of[-1,1])fi(i,E.grey,1.45,l*6.1,o+.5,f*6.1,1.05);Q(i,new Ht(6.1,6.3,.9,48),E.brick,0,o+.95,0),Ft(i,new Kt(.34,.7,.2),E.cream,ge(40,l=>{let f=l/40*Math.PI*2;return[Math.sin(f)*6.22,o+1,Math.cos(f)*6.22,1,1,1,f]}));let a=new ze({color:"#ffffff",metalness:.32,roughness:.34,emissive:"#5a3600",emissiveIntensity:.25,map:Pe(1024,256,(l,f,m)=>{l.fillStyle="#e0a838",l.fillRect(0,0,f,m);for(let d=0;d<64;d++)for(let h=0;h<14;h++)l.fillStyle=`rgba(${st()>.5?"255,225,140":"120,70,0"},${st()*.14})`,l.fillRect(d*16,h*18.3,16,18.3);l.strokeStyle="rgba(110,66,8,.2)",l.lineWidth=1;for(let d=0;d<64;d++)l.beginPath(),l.moveTo(d*16,0),l.lineTo(d*16,m),l.stroke();for(let d=0;d<14;d++)l.beginPath(),l.moveTo(0,d*18.3),l.lineTo(f,d*18.3),l.stroke()})}),c=Q(i,new We(6.2,64,28,0,Math.PI*2,0,Math.PI*.55),a,0,o+2.4,0);return c.scale.y=1.1,ff(i,6.2,0,o+2.4,0,1.1),uf(i,0,o+9.1,0,1.15),i}function hg(i,[t,e],n,s,r,o){let a=new Ut;a.position.set(t,.6,e),a.rotation.y=n,i.add(a);let c=Bs.gate??=(()=>{let h=(u,_,g,p)=>{for(let x of[0,Math.PI/4])u.save(),u.translate(_,g),u.rotate(x),u.strokeRect(-p,-p,p*2,p*2),u.restore()};return{stone:new ze({roughness:.75,map:Pe(512,512,(u,_,g)=>{u.fillStyle="#b9a184",u.fillRect(0,0,_,g);for(let p=0;p<8;p++)for(let x=-1;x<4;x++)u.fillStyle=["#e2cfb0","#dcc7a6","#e6d5b8","#d8c3a3"][Math.floor(st()*4)],u.fillRect(x*170.7+p%2*85+1.5,p*64+1.5,168,61);for(let p=0;p<90;p++)u.fillStyle="rgba(150,110,70,.07)",u.fillRect(st()*_,st()*g,30+st()*90,2)},.36)}),iron:new ze({transparent:!0,side:Ce,roughness:.5,alphaTest:.4,map:Pe(512,768,(u,_,g)=>{u.strokeStyle="#23211f",u.lineWidth=11,u.strokeRect(6,6,_-12,g-12),u.beginPath(),u.moveTo(0,300),u.lineTo(_,300),u.moveTo(0,530),u.lineTo(_,530),u.moveTo(_/2,300),u.lineTo(_/2,g),u.lineWidth=20,u.stroke(),u.lineWidth=8;for(let[p,x]of[[128,415],[384,415],[128,650],[384,650]]){h(u,p,x,42),h(u,p,x,78);for(let v=0;v<8;v++){let M=v*Math.PI/4;u.beginPath(),u.moveTo(p+Math.cos(M)*56,x+Math.sin(M)*56),u.lineTo(p+Math.cos(M)*118,x+Math.sin(M)*112),u.stroke()}}for(let p of[130,175,220])u.beginPath(),u.arc(_/2,300,p,Math.PI,0),u.stroke();h(u,_/2,150,46),h(u,_/2,150,84)})}),star:(()=>{let u=new Vt;for(let g=0;g<16;g++){let p=g*Math.PI/8,x=g%2?.13:.2;(g?u.lineTo.bind(u):u.moveTo.bind(u))(Math.cos(p)*x,Math.sin(p)*x)}u.closePath();let _=new Le;return _.absarc(0,0,.035,0,7,!0),u.holes=[_],me(u,.05)})(),black:j("#2b2624",{roughness:.4}),rib:j("#b98a1f",{metalness:.3,roughness:.4}),marble:j("#e9d5bb",{roughness:.4}),red:j("#8c4330",{roughness:.4}),cap:j("#b8582c",{roughness:.7}),coping:j("#5a322b")}})(),l=(h,u,_,g,p,x,v)=>[[0,.09],[1,0]].forEach(([M,b])=>{let S=g+M*x/2;for(let T=0;T<v;T++){let P=Math.PI*(T+.5)/v,R=1+.1*(1-Math.abs(Math.cos(P))),I=L(h,(T+M)%2?c.marble:c.red,x/2,Math.PI*(S+x/4)/v*1.06,.16,u+Math.cos(P)*(S+x/4),0,_-.06+(1-M)*-.06);I.position.y=p+Math.sin(P)*(S+x/4)*R,I.rotation.z=P}let y=Math.max(3,Math.round(p/.42));for(let T of[-1,1])for(let P=0;P<y;P++)L(h,(P+M+y)%2?c.marble:c.red,x/2,p/y*1.005,.16,u+T*(S+x/4),P*p/y,_-.06+(1-M)*-.06)}),f=(h,u,_)=>{let g=new Le;g.moveTo(h-u,.01),g.lineTo(h+u,.01);for(let p=0;p<=20;p++){let x=p/20*Math.PI;g.lineTo(h+Math.cos(x)*u,_+Math.sin(x)*u*(1+.1*(1-Math.abs(Math.cos(x)))))}return g.closePath(),g},m=(h,u,_,g,p)=>{let x=g+_*1.1,v=new Vt(f(u,_,g).getPoints()),M=Q(h,new He(v,1),c.iron,0,0,p),b=M.geometry.attributes.uv,S=M.geometry.attributes.position;for(let y=0;y<b.count;y++)b.setXY(y,(S.getX(y)-u+_)/(2*_),S.getY(y)/x)};for(let[h,u]of[[2.5,0],[-2.5,Math.PI]]){let _=new Ut;_.position.z=h,_.rotation.y=u,a.add(_),Qa(_,6.6,6.3,.5,[f(0,1.45,2.75)],-.5,c.stone),l(_,0,.1,1.45,2.75,.84,17),m(_,0,1.45,2.75,-.3);for(let g of[-1,1]){let p=[[3.3,5.1],[4.75,5.1],[4.75,4.55],[7.6,3.25]],x=new Vt;x.moveTo(g*3.3,0),x.lineTo(g*7.6,0),[...p].reverse().forEach(([M,b])=>x.lineTo(g*M,b)),x.closePath(),x.holes=[f(g*5.35,.78,1.75)],Q(_,me(x,.4),c.stone,0,0,-.6),p.slice(1).forEach(([M,b],S)=>{let[y,T]=p[S],P=Math.hypot(M-y,b-T),R=L(_,c.coping,P+.1,.09,.5,g*(M+y)/2,0,-.4);R.position.y=(b+T)/2,R.rotation.z=g*Math.atan2(b-T,M-y)}),l(_,g*5.35,-.1,.78,1.75,.6,13),m(_,g*5.35,.78,1.75,-.42);for(let M=0;M<5;M++)Q(_,c.star,c.black,g*2.72,1.5+M*.5,0);let v=Q(_,new Ht(.34,.34,.06,32),E.deep,g*2.5,4.25,.02);v.rotation.x=Math.PI/2,o&&pe(_,.6,.6,new ze({transparent:!0,depthWrite:!1,map:Pe(128,128,M=>{M.textAlign="center",M.fillStyle="#f4efe0";let[b,S]=g<0?["GATE",o]:["\u0628\u0627\u0628","\u0660\u0661\u0662\u0663\u0664\u0665\u0666"[o]];M.font='700 30px "Instrument Sans",sans-serif',M.fillText(b,64,g<0?48:104),M.font='700 58px "Instrument Sans",sans-serif',M.fillText(S,64,g<0?100:64)})}),g*2.5,4.25,.06);for(let M of[0,1.1,2.2]){let b=Q(_,new Qe(.15,.022,6,20),c.black,g*2.55,5.85,.03);b.scale.x=.6,b.rotation.z=M}L(_,c.black,.5,.03,.03,g*2.75,5.84,.03)}pe(_,4.1,.56,Rn(s,'700 118px "Geeza Pro","Noto Kufi Arabic",sans-serif',"#1d1a18",1024,170),0,5.95,.02),pe(_,3.5,.34,Rn(r,'700 96px "Instrument Sans",sans-serif',"#1d1a18",1024,110),0,5.52,.02)}for(let h of[-1,1])L(a,c.stone,.5,6.3,4.2,h*3.05,0,0);for(let h=0;h<4;h++)L(a,c.cap,17+h*.7,.15,6.4+h*.7,0,-.15*h-.14,0);for(let[h,u,_]of[[6.3,.1,.12],[6.4,.14,.2],[6.54,.14,.32],[6.68,.14,.46],[6.82,.1,.54]])L(a,c.cap,6.6+_*2,u,5+_*2,0,h,0);let d=2.4;fi(a,E.gold,d,0,6.9,0,.98);for(let h=0;h<18;h++){let u=Q(a,new Qe(d,.035,5,18,Math.PI/2),c.rib,0,6.9,0,h*Math.PI/9);u.scale.y=.98}}function df(i,[t,e],n,s){let r=new Ut;r.position.set(t,0,e),r.rotation.y=n,i.add(r);let o=j("#ffffff",{map:Pe(512,256,(S,y,T)=>{S.fillStyle="#8d7361",S.fillRect(0,0,y,T);for(let P=0;P<22;P++)for(let R=-1;R<12;R++)S.fillStyle=["#a9745a","#b98d72","#c9ad90","#96705c","#d3c0a6","#a5826a"][Math.floor(st()*6)],S.fillRect(R*46+P%3*15+1,P*11.7+1,44,10)},[1.6,1.2])}),a=j("#9ed9e2"),c=j("#13a07c"),l=j("#9a4a38"),f=j("#a08a68"),m=(S,y,T,P,R=0)=>{let I=new Vt,U=[[0,0],[0,1.22],[.16,1.1],[.75,.52],[.75,.4],[.95,.4],[.95,.28],[y/2-.62,.28],[y/2-.62,.42],[y/2-.42,.42],[y/2-.42,.62],[y/2,.62]];U.forEach((O,w)=>w?I.lineTo(...O):I.moveTo(...O)),[...U].reverse().forEach(([O,w])=>I.lineTo(y-O,w)),I.closePath(),Q(S,me(I,.28),E.white,P,T,-.28-R)},d=(S,y,T,P,R=.33)=>{let I=Q(S,new Ht(R,R,.07,26),c,T,P,.04);I.rotation.x=Math.PI/2;for(let U of[-1,1]){let O=Q(S,new Qe(R*.2,.028,6,14),E.plainWhite,T,P,.09);O.scale.set(1,3.1,1),O.rotation.z=U*Math.PI/4}for(let U=0;U<2;U++){let O=L(S,E.plainWhite,.03,R*1.7,.02,0,0,0);O.position.set(T,P,.09),O.rotation.z=U*Math.PI/2}},h=(S,y,T,P,R,I)=>{let U=new Kt(y,T,P),O=U.attributes.position;for(let w=0;w<O.count;w++)O.getY(w)<0&&(O.setX(w,O.getX(w)+Math.sign(O.getX(w))*.28),O.setZ(w,O.getZ(w)+Math.sign(O.getZ(w))*.28));U.computeVertexNormals(),Q(S,U,o,R,T/2,I)},u=6,_=7.25,g=4.5,p=3.5,x=5.3,v=.2,M=g/2+v-x/2,b=S=>S<0?4.33:4.7;for(let[S,y]of[[g/2,0],[-g/2,Math.PI]]){let T=new Ut;T.position.z=S,T.rotation.y=y,r.add(T);let P=(w,D)=>D>0?[[1.5+w,0],[1.22+w,2.4],[1+w,4.95]]:[[-1-w,4.95],[-1.22-w,2.4],[-1.5-w,0]],R=(w,D)=>{let F=new w,B=P(D,1),K=P(D,-1);return F.moveTo(...B[0]),F.lineTo(...B[1]),F.lineTo(...B[2]),F.absarc(0,4.95,1+D,0,Math.PI,!1),F.lineTo(...K[1]),F.lineTo(...K[2]),F.closePath(),F};Qa(T,u,_,.4,[R(Le,0)],-.4,E.white,a),m(T,u,_,-u/2);let I=R(Vt,.2);I.holes=[R(Le,0)],Q(T,me(I,.16),E.white,0,0,0);let U=R(Vt,.32);U.holes=[R(Le,.2)],Q(T,me(U,.1),c,0,0,0);let O=[];for(let w=0;w<=16;w++){let D=w/16*Math.PI;O.push([Math.cos(D)*1.37,4.95+Math.sin(D)*1.37,D])}for(let w=1;w<9;w++)for(let D of[-1,1])O.push([D*(1.37+w*.025),4.95-w*.28,0]);for(let[w,D,F]of O){let B=L(T,c,.1,.14,.1,0,0,0);B.position.set(w,D,.05),B.rotation.z=F}{let w=new Vt;[[-.22,6.05],[.22,6.05],[.5,6.82],[-.5,6.82]].forEach((B,K)=>K?w.lineTo(...B):w.moveTo(...B)),w.closePath(),Q(T,me(w,.2),c,0,0,0);let D=new Vt;[[-.17,5.85],[.17,5.85],[.27,6.45],[-.27,6.45]].forEach((B,K)=>K?D.lineTo(...B):D.moveTo(...B)),D.closePath(),Q(T,me(D,.3),E.plainWhite,0,0,0);let F=new Vt;[[-.5,6],[.5,6],[.95,6.66],[-.95,6.66]].forEach((B,K)=>K?F.lineTo(...B):F.moveTo(...B)),F.closePath(),Q(T,new He(F),a,0,0,.02)}L(T,a,u+.02,.6,.04,0,6.65,0),L(T,c,u+.2,.12,.2,0,_-.08,.02);for(let w of[-1,1])L(T,c,u/2-.85,.12,.2,w*(u/4+.475),6.59,.02);pe(T,2.5,.31,Rn(s,'700 100px "Instrument Sans",sans-serif',"#3b3a30",1024,127),0,6.95,.05);for(let w of[-1,1])d(T,c,w*2.04,5.87);{let w=new Ut;w.position.z=-.25,T.add(w),L(w,a,2.2,1.2,.12,0,3.22,-.07),d(w,c,0,3.82,.32)}Ft(T,new Kt(.03,.42,.03),E.iron,ge(13,w=>[(w-6)*.165,4.63,-.3])),L(T,E.iron,2.1,.05,.05,0,4.84,-.3);for(let w of[-1,1]){let D=new Ut,F=b(y?-w:w),B=w*(1.24-F/2),K=w*(3.04-F/2);D.position.set(w*(u/2+F/2),0,y?-(M-x/2)-g/2:v),T.add(D),Qa(D,F,p,.35,[gf(B,.46,1.95)],-.35,E.white,E.brick),m(D,F,p,-F/2),L(D,c,F+.16,.1,.16,0,p-.06,.02);for(let[H,W]of[[-F/2,B-.66],[B+.66,F/2]])h(D,W-H,2.25,.24,(H+W)/2,.03),L(D,c,W-H+.1,.1,.4,(H+W)/2,2.25,.08);let X=Q(D,new Qe(.58,.09,6,18,Math.PI),c,B,1.95,.2);X.castShadow=!1;for(let H=0;H<=8;H++){let W=H/8*Math.PI,ft=L(D,c,.1,.12,.14,0,0,0);ft.position.set(B+Math.cos(W)*.7,1.95+Math.sin(W)*.7,.2),ft.rotation.z=W}L(D,c,.24,.32,.2,B,2.58,.16);for(let H of[-.58,.58])L(D,c,.16,1.95,.34,B+H,0,.08);{let H=[];for(let W=0;W<4;W++)H.push([B-.36+W*.24,1.15,-.2,.03,2.3,.03]);for(let W=0;W<9;W++)H.push([B,.14+W*.27,-.2,.84,.03,.03]);Ft(D,new Kt(1,1,1),E.iron,H);for(let W=0;W<4;W++)for(let ft of[-.21,.21]){let It=Q(D,new Qe(.15,.018,4,8),E.iron,B+ft,.35+W*.5,-.18);It.castShadow=!1}}L(D,E.plainWhite,.62,.72,.1,K,1.57,.2),L(D,E.glass,.46,.56,.06,K,1.65,.23);{let H=L(D,E.plainWhite,.5,.4,.03,K,1.77,.36);H.rotation.x=-.5}for(let H of[-1.6,1.6])L(D,E.slot,.12,.2,.14,H,2.75,.06);L(D,l,1.2,1,1.1,B+w*.1-w*.1,0,1.05),L(D,f,1.25,.06,1.15,B,1,1.05);for(let H=0;H<4;H++)L(D,l,.42,.8-H*.2,1,B-w*(.8+H*.3),0,1.05);L(D,l,2.2,.36,.7,w*(F/2-1.15),0,.85),L(D,f,2.3,.06,.8,w*(F/2-1.15),.36,.85)}}for(let S of[-1,1]){let y=new Ut;y.position.set(S*u/2,0,0),y.rotation.y=S*Math.PI/2,r.add(y),L(y,E.white,g-.6,_,.4,0,0,-.2),m(y,g-.04,_,-g/2+.02,.02),L(y,a,g,.6,.04,0,6.65,0);for(let I of[6.59,_-.08])L(y,c,g+.16,.12,.2,0,I,.02);d(y,c,0,5.7);let T=b(S),P=new Ut;P.position.set(S*(u/2+T),0,M),P.rotation.y=S*Math.PI/2,r.add(P),L(P,E.white,x-.4,p,.35,0,0,-.18),m(P,x-.04,p,-x/2+.02,.02),L(P,c,x+.1,.1,.16,0,p-.06,.02),L(P,c,x+.1,.1,.34,0,2.25,.06),L(P,l,x-.5,2.1,.2,0,0,.02);for(let I of[-.6,.6])L(P,E.plainWhite,.4,1.3,.1,I,.7,.12),L(P,E.glass,.26,1.12,.06,I,.8,.16);L(r,E.slab,T-.3,.15,x-.4,S*(u/2+T/2),p-.1,M),L(r,j("#6d4436"),.1,1.9,g-.8,S*1.55,0,0),L(r,E.yellow,.08,1.5,g-.8,S*1.56,1.9,0);let R=new Ut;R.position.set(S*1.48,0,.6),R.rotation.y=S>0?Math.PI/2-.2:Math.PI/2+.2,r.add(R),Ft(R,new Kt(1,1,1),E.iron,[...ge(8,I=>[.1+I*.2,1.3,0,.04,2.6,.04]),...ge(10,I=>[.8,.1+I*.28,0,1.5,.04,.04])])}L(r,E.slab,u-.4,.2,g-.4,0,_-.2,0),L(r,E.slab,3.2,.14,g-.5,0,3.22,0),Q(r,new Ht(1.05,1.05,.9,28),E.white,0,_+.4,0),fi(r,E.dome,1.05,0,_+.82,0,1)}function ug(i){let[t,e]=lt(641,953),n=new Ut;n.position.set(t,0,e),n.rotation.y=Math.PI+.314,i.add(n);let s=[[0,3.8],[1.4,3.7],[2.7,3.22],[5.25,2.465],[6.84,1.81],[7.93,1.445],[8.3,1.2]],r=[[4.2,0],[4.28,2.26],[4.93,4.67],[4.6,4.66],[4.4,4.33],[4.08,4.1],[3.7,4.05],[3.32,4.12],[3.1,4.3],[2.95,4.6],[1.19,9.4],[1.12,10.14],[.91,10.14],[.74,9.72],[.58,9.5]],o=u=>{let _=Math.max(s.findIndex(x=>x[0]>=u),1),[g,p]=[s[_-1],s[_]];return g[1]+(p[1]-g[1])*(u-g[0])/(p[0]-g[0])},a=(u,_)=>[u,...ge(27,p=>.3*(p+1)).filter(p=>p>u+.05&&p<8.25),8.3].map(p=>[o(p)-.165*_,p]),c=(u,_,g,p)=>{let[x,v]=_.at(-1);u.quadraticCurveTo(g*x*.62,p,0,p),u.quadraticCurveTo(-g*x*.62,p,-g*x,v)};{let u=new Vt,_=a(0,0);r.forEach((g,p)=>p?u.lineTo(...g):u.moveTo(...g)),[...r].reverse().forEach(([g,p])=>u.lineTo(-g,p)),_.forEach(([g,p])=>u.lineTo(-g,p)),c(u,_,-1,9.12),[..._].reverse().slice(1).forEach(([g,p])=>u.lineTo(g,p)),u.closePath();for(let g of[-1,1]){let p=new Le;[[3.9,2.6],[4.02,2.68],[4.17,3.2],[4.19,3.42],[4.05,3.62],[3.86,3.67],[3.66,3.6],[3.57,3.45],[3.6,3.2],[3.8,2.68]].forEach(([v,M],b)=>b?p.lineTo(g*v,M):p.moveTo(g*v,M)),p.closePath(),u.holes.push(p)}Q(n,me(u,.84),E.white,0,0,-.42)}[[5.25,.68],[6.84,.52],[7.93,.36]].forEach(([u,_],g)=>{let p=new Vt,x=a(u,0).map(([M,b])=>[M+.05,b]),v=a(u,g+1);x.forEach(([M,b],S)=>S?p.lineTo(M,b):p.moveTo(M,b)),c(p,x,1,9.17),[...x].reverse().slice(1).forEach(([M,b])=>p.lineTo(-M,b)),v.forEach(([M,b])=>p.lineTo(-M,b)),c(p,v,-1,9.12-.19*(g+1)),[...v].reverse().slice(1).forEach(([M,b])=>p.lineTo(M,b)),p.closePath(),Q(n,me(p,_),E.white,0,0,-_/2)});for(let[u,_]of[["KOFAR",-1],["SHITTA",1]])for(let g of[1,-1]){let p=new Ut;p.rotation.y=g>0?0:Math.PI,n.add(p),pe(p,2.75,.56,Rn(u,'800 116px "Instrument Sans",sans-serif',"#12966f",600,122),_*1.66,7.75,.435).rotation.z=-_*1.2}for(let u of[.43,-.43]){let _=Q(n,new Ht(.035,.035,.02,12),E.slot,0,9.3,u);_.rotation.x=Math.PI/2}let l=j("#ffffff",{roughness:.7,map:Be("#4f7f96","120,60,40",60,.3)}),f=j("#ffffff",{roughness:.75,map:Be("#426a80","130,62,38",70,.35)}),m=j("#ffffff",{roughness:.8,map:Be("#cfc8bd","120,70,45",30,.4)}),d=2.7,h=(u,_,g,p,x,v=m,M=0)=>{let b=Math.hypot(g-u,p-_),S=Q(n,new Ht(x,x,b,5),v,(u+g)/2,(_+p)/2,M);S.rotation.z=Math.atan2(u-g,p-_)};{let u=new Vt;[[-3.75,.12],[3.75,.12],[3.7,1.45],[3.2,d],[-3.2,d],[-3.7,1.45]].forEach((_,g)=>g?u.lineTo(..._):u.moveTo(..._)),u.closePath(),Q(n,me(u,.05),l,0,0,-.025)}for(let u of[.05,-.05]){for(let[_,g]of[[2.62,3.2],[2.38,3.3],[2.12,3.4],[.2,3.6]])L(n,f,g*2,.07,.06,0,_,u);for(let _ of[-1,1]){for(let g=0;g<10;g++)L(n,f,.04,1.95,.05,_*(.2+g*.36),.2,u);for(let g of[.75,2.15,3.2]){L(n,f,.5,.05,.06,_*g,1.05,u),L(n,f,.5,.05,.06,_*g,1.5,u);for(let p=-1;p<2;p++)h(_*g-.2+p*.08,1.07,_*g+.2+p*.08,1.5,.012,f,u*1.3),h(_*g+.2+p*.08,1.07,_*g-.2+p*.08,1.5,.012,f,u*1.3);h(_*g,1.05,_*g-.3,.22,.022,f,u),h(_*g,1.05,_*g+.3,.22,.022,f,u)}}}for(let u of[-.05,.05])L(n,m,.06,5.2,.07,u,0,0);{let u=new Vt;u.moveTo(-.14,5.22),u.lineTo(.1,5.22),u.lineTo(.04,5.58),u.closePath(),Q(n,me(u,.06),m,0,0,-.03)}for(let u of[-1,1]){h(0,5,u*2.1,4.98,.03),h(u*2.1,4.98,u*3.17,d,.03);for(let _=1;_<18;_++)h(.04*u,d,u*2.1*_/18,4.99,.013);for(let _=0;_<19;_++)h(.04*u,d,u*(2.1+1.07*_/19),4.98-2.28*_/19,.013);for(let _=0;_<7;_++)Q(n,new Qe(.11,.01,4,14,4.6),m,u*(.28+_*.28),5.11,0)}}function fg(i){let t=j("#22ab90",{roughness:.6}),e=j("#ffffff",{roughness:.9,map:Be("#eeeef0","110,100,110",40,.3)}),n=(v,M,b=0)=>j("#ffffff",{roughness:.9,map:Pe(Math.round(v*90),Math.round(M*90),(S,y,T)=>{S.fillStyle="#eeeef0",S.fillRect(0,0,y,T),S.strokeStyle="#14916e",S.lineWidth=6;for(let P=0,R=T;R>0;P++,R-=33){S.beginPath(),S.moveTo(0,R),S.lineTo(y,R+st()*3-1.5);for(let I=P%2*34+b;I<y;I+=68)S.moveTo(I,R),S.lineTo(I+st()*3-1.5,R-33);S.stroke()}})}),s=0,r=(v,M,b,S=.75,y=!0)=>{let[T,P]=Ne(i,v,M);return b+=.006*s++,L(T,e,P,b,.3,P/2,0,-.15),y&&L(T,t,P+.06,.09,.38,P/2,b,-.15),S&&L(T,t,P,S,.02,P/2,0,.01),[T,P]},o=lt(603,893),a=lt(622,942),c=lt(593,895),l=lt(628,958.5),f=lt(570,902),m=lt(612,945),d=lt(618,962);r(a,o,2.75),r(o,c,2.75),r(c,m,2.75);{let v=kc([o,a,lt(612,946),c]),M=Q(i,me(v,.1),E.slab,0,2.6,0);M.rotation.x=-Math.PI/2}{let[v,M]=Ne(i,l,a);L(v,e,M,2.6,.3,M/2,0,-.15),pe(v,M,2.6,n(M,2.6),M/2,1.3,.02),L(v,E.grey,M*.8,.06,1.4,M/2,2.62,.3).rotation.x=.16,r(m,d,2.6,0),qr(i,E.slab,E.slab,[[612,945],[622,942],[628,958.5],[618,962]].map(b=>lt(...b)),2.5)}{let[v,M]=r(c,f,3.2,.7);L(v,t,1.15,2.35,.06,M*.3,0,.03),L(v,t,.5,3.4,.42,M,0,-.15);let[b,S]=Ne(i,f,lt(556,909));L(b,e,S,3,.3,S/2,0,-.15),pe(b,S,3,n(S,3),S/2,1.5,.02)}{let v=lt(638,902),M=lt(653,948),[b,S]=Ne(i,M,v);{let y=b;L(y,e,S,2.1,.3,S/2,0,-.15);let T=new Vt;T.moveTo(0,0);for(let P=0;P<S-.3;P+=.78)T.lineTo(P+.02,.2),T.lineTo(P+.14,.62),T.lineTo(P+.27,.2),T.quadraticCurveTo(P+.5,.05,P+.78,.18);T.lineTo(S,0),T.closePath(),Q(y,me(T,.1),e,0,2.1,-.3),Ft(y,new Ht(.22,.22,.75,10),E.grey,ge(Math.floor(S/1.55),P=>[.9+P*1.55,2.2,.28]))}}let h=1.8,u=5.6,_=4.7,[g,p]=lt(578,922.5),x=new Ut;x.position.set(g,0,p),x.rotation.y=Math.PI+.36,i.add(x),L(x,e,u,_,u,0,0,0),L(x,e,u+.16,.12,u+.16,0,_-.05,0),L(x,e,u+.04,.4,u+.04,0,_,0);for(let v=0;v<4;v++){let M=new Ut;M.rotation.y=v*Math.PI/2,x.add(M),v&&pe(M,2.3,_-.1,n(2.3,_-.1),0,(_-.1)/2,u/2+.015);for(let S of[-1,1]){let y=u/2-1.15;pe(M,y,_-.1,n(y,_-.1,S*9),S*(1.15+y/2),(_-.1)/2,u/2+.015);let T=L(M,e,.5,_+.2,.2,S*(u/2-.3),0,u/2+.05);T.castShadow=!0,pe(M,.5,_-.1,n(.5,_-.1),S*(u/2-.3),(_-.1)/2,u/2+.16)}let b=new Vt;b.moveTo(-.24,0),b.lineTo(.24,0),b.lineTo(.24,.25),b.quadraticCurveTo(.16,.55,0,.62),b.quadraticCurveTo(-.16,.55,-.24,.25),b.closePath();for(let S of[-1,1])Q(M,me(b,.25),e,S*(u/2-.32),_+.35,u/2-.25)}Q(x,new Ht(h,h,.5,36),t,0,_+.55,0),fi(x,t,h,0,_+.78,0,.82);{let v=new Vt,M=1.05,b=u/2+.02;v.moveTo(-M,0),v.lineTo(-M,2.75),v.lineTo(M,2.75),v.lineTo(M,0),v.closePath(),Q(x,new He(v),t,0,0,b);let S=new Vt;[[-.62,0],[-.62,1.95],[-.5,1.98],[-.48,2.1],[-.34,2.14],[-.3,2.3],[.3,2.3],[.34,2.14],[.48,2.1],[.5,1.98],[.62,1.95],[.62,0]].forEach((y,T)=>T?S.lineTo(...y):S.moveTo(...y)),S.closePath(),Q(x,new He(S),E.dark,0,0,b+.01),L(x,e,2.1,1.6,.06,0,2.75,u/2),pe(x,1.75,1.35,new ze({roughness:.9,map:Pe(700,540,(y,T,P)=>{y.fillStyle="#eeeef0",y.fillRect(0,0,T,P),y.strokeStyle="#14916e",y.lineWidth=9,y.beginPath(),y.moveTo(12,P-12),y.lineTo(20,110),y.lineTo(T*.5,14),y.lineTo(T-14,60),y.lineTo(T-20,P-12),y.closePath(),y.stroke(),y.fillStyle="#14916e",y.textAlign="center",y.textBaseline="middle",y.direction="rtl",y.font='600 74px "Geeza Pro","Noto Naskh Arabic",serif',["\u0628\u0646\u064A \u0627\u0644\u0645\u0633\u062C\u062F","\u0623\u0645\u064A\u0631 \u0627\u0644\u0648\u0631\u0646 \u0641\u064A \u0634\u0647\u0631","\u0627\u0644\u0644\u0647 \u062C\u0645\u0627\u062F \u0627\u0644\u0622\u062E\u0631","\u0647\u062C\u0631\u0629 \u0633\u0646\u0629 \u0661\u0663\u0665\u0661"].forEach((R,I)=>y.fillText(R,T/2,138+I*108,T*.8))})}),0,3.5,u/2+.07)}}function dg(i){let[e]=Ne(i,lt(566,1056,6.8),lt(535,1094,6.8)),n=12.6,s=18.5,r=j("#ffffff",{map:Be("#c99f92","110,70,60",30,.1)}),o=j("#9c655b"),a=j("#d9bfa4"),c=(u,_,g,p)=>{for(let v of[-1,1]){let M=Q(u,new Qe(p*.27,.07,6,24),E.plainWhite,_,g,.1);M.scale.set(1,2.9,.5),M.rotation.z=v*Math.PI/4}let x=new Vt;for(let[v,M]of[[1,x],[.88,x.holes]]){let b=M===x?x:new Le;for(let S=0;S<4;S++){let y=S*Math.PI/2,T=y+Math.PI/2;S||b.moveTo(Math.cos(y)*p*v,Math.sin(y)*p*v),b.quadraticCurveTo(Math.cos(y+Math.PI/4)*p*.36*v,Math.sin(y+Math.PI/4)*p*.36*v,Math.cos(T)*p*v,Math.sin(T)*p*v)}M!==x&&M.push(b)}Q(u,new He(x),E.plainWhite,_,g,.09)};L(e,r,n,6.2,s,n/2,0,-s/2),L(e,o,n+.04,1.4,s+.04,n/2,6.2,-s/2),L(e,r,n+.12,.12,s+.12,n/2,6.16,-s/2),L(e,r,n/2,.1,.14,n*.3,6.72,0),L(e,r,n*.39,.1,.14,n*.8,6.98,0);let l=(u,_,g=_/2)=>{let p=new Vt;[[0,0],[0,.85],[.25,.85],[.3,.62],[.52,.6],[.95,0],[g-.65,0],[g-.25,.6],[g+.25,.6],[g+.65,0],[_-.95,0],[_-.52,.6],[_-.3,.62],[_-.25,.85],[_,.85],[_,0],[_,-.2],[0,-.2]].forEach((v,M)=>M?p.lineTo(...v):p.moveTo(...v)),p.closePath(),Q(u,me(p,.25),o,0,7.6,-.25)};l(e,n,7.83);let f=new Ut;f.position.x=n,f.rotation.y=Math.PI/2,e.add(f);for(let u=0;u<3;u++){let _=new Ut;_.position.x=u*s/3,f.add(_),l(_,s/3),L(_,E.slot,s/3-1.4,2.6,.06,s/6,3.2,0),Ft(_,new Kt(.03,.9,.03),E.iron,ge(14,g=>[.9+g*.25,3.7,.1])),L(_,r,.5,6,.5,.25,0,.2)}L(e,o,3.5,3.3,.08,4.1,2.9,0);{let u=new Vt;u.moveTo(-1.5,0),u.lineTo(1.5,0),u.lineTo(1.5,.6),u.quadraticCurveTo(1.3,1.9,0,2.6),u.quadraticCurveTo(-1.3,1.9,-1.5,.6),u.closePath(),Q(e,new He(u),E.slot,4.1,3.45,.06);for(let _ of[-.5,.15,.85])L(e,E.plainWhite,.5,1.5,.03,4.1+_,4.1,.06),L(e,E.glass,.4,1.4,.03,4.1+_,4.15,.08);Ft(e,new Kt(.03,1.1,.03),E.iron,ge(22,_=>[2.65+_*.138,4,.14])),L(e,E.iron,3,.05,.05,4.1,4.55,.14)}L(e,E.slot,3.4,2.4,.06,4.1,.1,0),L(e,j("#0f5d4b"),3.65,2.44,.1,9.95,3.86,0),c(e,9.95,5.08,1.08),pe(e,4.6,.36,Rn("MUHAMMADU BEERE ABDULSALAM",'800 92px "Instrument Sans",sans-serif',"#d9dade",1024,80),4.3,6.42,.06);let m=new Ut;m.position.set(10.07,0,3.9),m.scale.set(.94,.91,1),e.add(m);let d=new Vt;d.moveTo(-2.6,0),d.lineTo(-2.6,3.9),d.lineTo(2.6,3.9),d.lineTo(2.6,0),d.lineTo(2.1,0),d.lineTo(2.1,2.5),d.quadraticCurveTo(0,3.5,-2.1,2.5),d.lineTo(-2.1,0),d.closePath(),Q(m,me(d,.5),a,0,0,-.25);let h=new Vt;h.moveTo(-2.35,2.2),h.lineTo(-2.35,2.95),h.lineTo(-2.1,2.85),h.quadraticCurveTo(0,3.55,2.1,2.85),h.lineTo(2.35,2.95),h.lineTo(2.35,2.2),h.lineTo(2.1,2.4),h.quadraticCurveTo(0,3.25,-2.1,2.4),h.closePath(),Q(m,me(h,.66),o,0,0,-.33),L(m,a,5.5,.1,.7,0,3.9,0);for(let u of[-2,2])Q(m,new Ht(.05,.08,.14,8),E.plainWhite,u,4.07,0),Q(m,new We(.13,12,8),E.plainWhite,u,4.25,0);pe(m,3.9,.39,Rn("KOFAR DAUDU B\u1EB8\u1EB8R\u1EB8",'800 104px "Instrument Sans",sans-serif',"#2a2422",1200,120),0,3.62,.27)}function _f(i,t){let e=new be,n=[];for(let s=0;s<26;s++){let r=s*2.4,o=Math.cos(r),a=Math.sin(r),c=1.5-s/26*1.7,l=(m,d,h)=>[o*m-a*h,d,a*m+o*h],f=m=>[2.7*m,c*m*1.25-1.9*m*m];for(let m=0;m<5;m++){let[d,h]=f(m/5),[u,_]=f((m+1)/5);n.push(...l(d,h,-.03),...l(u,_,0),...l(d,h,.03))}for(let m=1;m<19;m++){let d=m/19,[h,u]=f(d),[_,g]=f(Math.min(d+.05,1)),p=.62*Math.sin(Math.PI*(d*.8+.14));for(let x of[-1,1])n.push(...l(h,u,0),...l(_,g,0),...l(h+.26,u-.16-d*.3,x*p))}}e.setAttribute("position",new Zt(n,3)),e.computeVertexNormals(),Ft(i,new Ht(.2,.3,1,9).translate(0,.5,0),E.trunk,t.map(([s,r,o])=>[s,0,r,1,o,1])),Ft(i,e,j("#5b7f3c",{side:Ce}),t.map(([s,r,o],a)=>[s,o,r,1,1,1,a]))}function Fc(i,t,e="#5d8c34"){let n=[];for(let o=0;o<170;o++){let a=1-2*(o+.5)/170,c=Math.sqrt(1-a*a),l=o*2.39996,f=[Math.cos(l)*c,a,Math.sin(l)*c],m=.9+st()*.28,d=()=>(st()-.5)*.34,h=f.map(u=>u*m);n.push(h[0]+d(),h[1]+d(),h[2]+d(),h[0]+d(),h[1]+d(),h[2]+d(),h[0]+d(),h[1]+d(),h[2]+d())}let r=new be;r.setAttribute("position",new Zt(n,3)),r.computeVertexNormals(),Ft(i,new We(.92,9,6),E.hedge,t),Ft(i,r,j(e,{side:Ce}),t)}function pg(i,t){let e=r=>{let o=[];for(let c=0;c<(r?22:26);c++){let l=c*2.4,f=Math.cos(l),m=Math.sin(l),d=r?-1.32-c%3*.11:1.35-c/24*1.65,h=r?.55+c%4*.16:.95+c%4*.08,u=r?1.55:1.25,_=Math.cos(d),g=Math.sin(d),p=r?.35:.75,x=(M,b,S=0)=>[f*(_*M)-m*b,g*M-S,m*(_*M)+f*b],v=18;o.push(...x(0,-.02),...x(h,0),...x(0,.02));for(let M=0;M<v;M++){let b=(M/(v-1)-.5)*(r?.95:3.7),S=.085,y=P=>{let R=h+Math.cos(P)*.62*u,I=Math.sin(P)*.62*u;return[...x(R,I,M%2*.04*p)]},T=P=>{let R=h+Math.cos(P)*u,I=Math.sin(P)*u;return x(R,I,.14+Math.abs(P)*.05)};o.push(...x(h,0),...y(b-S),...y(b+S),...y(b-S),...T(b),...y(b+S))}}let a=new be;return a.setAttribute("position",new Zt(o,3)),a.computeVertexNormals(),a},n=e(!1),s=e(!0);for(let[r,o,a,c]of t){let l=new Ut;l.position.set(r,0,o),l.rotation.z=-c,i.add(l),Q(l,new Ht(.14,.2,a,10),j("#ab9278"),0,a/2,0),Q(l,new Ht(.34,.16,.9,10),E.trunk,0,a-.2,0),Q(l,n,j("#5c8a45",{side:Ce}),0,a,0),Q(l,s,j("#a9825a",{side:Ce}),0,a-.1,0)}}function mg(i,t){let e=j("#ffffff",{map:Be("#8c9c44","190,140,95",0,.12)}),n=[];for(let o of t){let a=o.map(m=>lt(...m));mn(i,e,a,.045);let c=a.map(m=>m[0]),l=a.map(m=>m[1]),f=1500;for(let m=0;m<f;m++){let d=Math.min(...c)+st()*(Math.max(...c)-Math.min(...c)),h=Math.min(...l)+st()*(Math.max(...l)-Math.min(...l));_g([d,h],a)&&n.push([d,.1,h,.7+st(),.3+st()*.8,.7+st(),m])}}let s=new be,r=[];for(let o=0;o<9;o++){let a=o*2.4,c=Math.cos(a),l=Math.sin(a);r.push(c*.05-l*.03,-.12,l*.05+c*.03,c*.05+l*.03,-.12,l*.05-c*.03,c*.28,.16+o%3*.06,l*.28)}s.setAttribute("position",new Zt(r,3)),s.computeVertexNormals(),Ft(i,s,j("#86a53a",{side:Ce}),n)}function Oc(i,t){let e=[],n=[];for(let[c,l,f,m]of t){n.push([c,m/2,l,f*.1+.05,m,f*.1+.05]);for(let d=0;d<16;d++){let h=d*2.4,u=f*Math.sqrt(d/16)*.82,_=f*(.3+st()*.2);e.push([c+Math.cos(h)*u,m+f*(.1+st()*.45),l+Math.sin(h)*u,_,_*.8,_,h])}}Ft(i,new Ht(1,1.3,1,7),E.trunk,n);let s=Ft(i,(()=>{let c=new We(1,11,8),l=c.attributes.position;for(let f=0;f<l.count;f++){let m=.86+.28*Math.abs(Math.sin(l.getX(f)*9+l.getY(f)*7)*Math.cos(l.getZ(f)*8));l.setXYZ(f,l.getX(f)*m,l.getY(f)*m,l.getZ(f)*m)}return c.computeVertexNormals(),c})(),j("#ffffff"),e),r=new Jt;e.forEach((c,l)=>s.setColorAt(l,r.set(["#47702f","#557f38","#3d6329","#658a40"][l%4])));let o=e.map((c,l)=>[c,l]).filter(([c])=>Math.hypot(c[0]-95,c[2]-80)<175);if(!o.length)return;let a=Ft(i,gg(),E.leaves,o.map(([c])=>c));a.userData.web=!0,a.castShadow=!1,o.forEach(([,c],l)=>a.setColorAt(l,r.set(["#6f9a48","#7fae57","#5f8a40","#93b860"][c%4])))}var Vr;function gg(){if(Vr)return Vr;let i=[],t=[],e=[],n=54,s=new k,r=new k,o=new k;for(let a=0;a<n;a++){let c=1-2*(a+.5)/n,l=Math.sqrt(1-c*c),f=a*2.39996;s.set(Math.cos(f)*l,c,Math.sin(f)*l),r.set(st()-.5,st()-.5,st()-.5).cross(s).normalize(),o.crossVectors(s,r).addScaledVector(s,.5-st()).normalize();let m=.34+st()*.16,d=.93+st()*.14,h=(u,_)=>[s.x*d+(r.x*u+o.x*_)*m,s.y*d+(r.y*u+o.y*_)*m,s.z*d+(r.z*u+o.z*_)*m];for(let[u,_]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])i.push(...h(u,_)),t.push(s.x,s.y,s.z),e.push((u+1)/2,(_+1)/2)}Vr=new be;for(let[a,c,l]of[["position",i,3],["normal",t,3],["uv",e,2]])Vr.setAttribute(a,new Zt(c,l));return Vr}var _g=([i,t],e)=>{let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[o,a]=e[s],[c,l]=e[r];a>t!=l>t&&i<(c-o)*(t-a)/(l-a)+o&&(n=!n)}return n};var xn=i=>i.map(t=>lt(...t));function Pc(i,t,e,n,s){let r=[],o=[];return e.forEach(([a,c],l)=>{let[f,m]=e[Math.max(l-1,0)],[d,h]=e[Math.min(l+1,e.length-1)],u=Math.hypot(d-f,h-m),_=-(h-m)/u*n/2,g=(d-f)/u*n/2;r.push([a+_,c+g]),o.unshift([a-_,c-g])}),mn(i,t,[...r,...o],s)}var Ic=[[2,640],[0,612],[335,346],[345,378],[372,378],[395,352],[612,438],[600,560],[556,716],[470,742],[330,776],[150,812],[50,815],[48,770]],xg=[[205,852],[330,826],[430,806],[520,775],[585,850],[592,900],[545,985],[485,1062],[380,985],[240,940],[160,925]],yg=[[600,470],[700,480],[845,690],[850,900],[760,920],[600,925],[560,780]],vg=[[100,846],[250,832],[400,806],[500,768],[565,705],[602,610],[632,510]],Bc=[[[-260,20],[0,135],[250,300],[370,306],[560,362],[860,438],[1280,690],[1600,900]],[[-250,760],[0,560],[200,412],[290,326],[370,306]],[[905,450],[960,330],[1060,130],[1150,-60],[1190,-260]],[[-160,800],[0,850],[105,960],[150,1080],[155,1500]],[[150,985],[250,965],[350,1005],[480,1082],[560,1020],[640,975],[660,1080],[680,1450]]],Vc=.79,Hr=xn([[654.5,534],[625.5,669],[609,776],[617,815],[646.4,885.3],[655,900],[840,930],[848,700],[700,692],[684,620],[684,534]]);function Li(i,t){let e=1/0,n=!1;Hr.forEach(([r,o],a)=>{let[c,l]=Hr[(a+1)%Hr.length],f=c-r,m=l-o,d=Math.min(1,Math.max(0,((i-r)*f+(t-o)*m)/(f*f+m*m)));e=Math.min(e,Math.hypot(i-r-f*d,t-o-m*d)),o>t!=l>t&&i<r+(t-o)/m*f&&(n=!n)});let s=n?1:Math.min(1,Math.max(0,1-(e-2)/6.5));return Vc*s*s*(3-2*s)}function Mg(i){let t=Hr.map(d=>d[0]),e=Hr.map(d=>d[1]),n=Math.min(...t)-10,s=Math.min(...e)-10,r=Math.ceil((Math.max(...t)+10-n)/1.2),o=Math.ceil((Math.max(...e)+10-s)/1.2),a=[],c=[],l=[];for(let d=0;d<=o;d++)for(let h=0;h<=r;h++){let u=n+h*1.2,_=s+d*1.2;a.push(u,Li(u,_)+.015,_),c.push(u,-_)}let f=d=>a[d*3+1];for(let d=0;d<o;d++)for(let h=0;h<r;h++){let u=d*(r+1)+h,_=u+1,g=u+r+1,p=g+1;Math.max(f(u),f(_),f(g),f(p))>.03&&l.push(u,g,_,_,g,p)}let m=new be;m.setAttribute("position",new Zt(a,3)),m.setAttribute("uv",new Zt(c,2)),m.setIndex(l),m.computeVertexNormals(),Q(i,m,E.forecourt).castShadow=!1}function Sg(i){let t=mn(i,E.ground,ge(48,b=>[Math.cos(b/24*Math.PI)*780,Math.sin(b/24*Math.PI)*780]).reverse(),-.06);t.castShadow=!1,mn(i,E.forecourt,xn(yg),0),Bc.forEach((b,S)=>Pc(i,E.road,xn(b),S<2?15:S<4?11:6,.02+S*.002));for(let b of Bc.slice(0,2))Pc(i,E.path,xn(b),.9,.06);Pc(i,E.road,xn(vg),11,.03),mn(i,E.earth,xn(xg),.035),mn(i,E.forecourt,xn([[556,700],[628,690],[606,780],[640,900],[585,860],[520,772]]),.028),mn(i,E.path,xn(Ic),.08);for(let b of[[[208,462],[282,428],[300,520],[212,522]],[[288,398],[336,396],[368,478],[308,486]],[[404,384],[470,396],[496,452],[424,470]],[[210,540],[315,516],[330,590],[248,618]],[[50,608],[168,528],[204,632],[78,676]],[[258,652],[328,630],[372,700],[282,730]],[[290,748],[372,716],[458,690],[468,738],[330,766]],[[498,668],[552,640],[548,712],[512,716]]])mn(i,E.pink,xn(b),.11);let e=xn([[484,733],[570,616],[367,389],[166,488],[18,612],[8,808],[367,378]]),n=(b,S)=>e.every(([y,T])=>Math.hypot(y-b,T-S)>8.2),s=xn([...Ic.slice(6),Ic[0]]),r=[],o=[],a=[],c=[];s.forEach((b,S)=>{if(!S)return;let y=s[S-1],T=Math.hypot(b[0]-y[0],b[1]-y[1]),P=Math.atan2(y[1]-b[1],b[0]-y[0]),R=Math.max(1,Math.round(T/3.2));for(let I=0;I<R;I++){let U=(I+.5)/R,O=y[0]+(b[0]-y[0])*U,w=y[1]+(b[1]-y[1])*U;if(!n(O,w))continue;let D=S<4?1.7:0,F=Math.sin(P),B=Math.cos(P);if(r.push([O+F*D,.85,w+B*D,T/R-.5,1.7,.28,P]),o.push([O+F*(D?.7:1.4),.55,w+B*(D?.7:1.4),T/R,1.1,D?.9:1.1,P]),D){a.push([O,.24,w,T/R,.48,.3,P]);for(let X of[.62,1.22])c.push([O,X,w,T/R,.04,.04,P]);let K=Math.round(T/R/.16);for(let X=0;X<K;X++){let H=((X+.5)/K-.5)*T/R;c.push([O+B*H,.86,w-F*H,.022,.78,.022,P])}}}}),Ft(i,new Kt(1,1,1),j("#7d4034"),a),Ft(i,new Kt(1,1,1),E.iron,c),Ft(i,new Kt(1,1,1),E.cream,r),Ft(i,new Kt(1,1,1),E.hedge,o),Ft(i,new Kt(.55,2.1,.55),E.cream,r.map(([b,,S,y,,,T])=>[b-Math.cos(T)*(y/2+.25),1.05,S+Math.sin(T)*(y/2+.25),1,1,1,T])),Ft(i,new Kt(.66,.12,.66),E.brick,r.map(([b,,S,y,,,T])=>[b-Math.cos(T)*(y/2+.25),2.15,S+Math.sin(T)*(y/2+.25),1,1,1,T]));let l=new In(xn([[612,470],[590,600],[558,730],[480,758],[330,792],[160,828]]).map(b=>new k(b[0],0,b[1]))).getSpacedPoints(190),f=Ft(i,new Kt(.98,.2,.22),j("#ffffff"),l.slice(1).map((b,S)=>[(b.x+l[S].x)/2,.12,(b.z+l[S].z)/2,1,1,1,Math.atan2(l[S].z-b.z,b.x-l[S].x)])),m=new Jt;for(let b=0;b<190;b++)f.setColorAt(b,m.set(b%2?"#22211f":"#f0efec"));for(let[b,S]of[[[[205,444],[262,396],[284,420],[228,468]],4.6],[[[60,564],[122,514],[140,540],[82,588]],4.6],[[[52,788],[130,788],[130,822],[52,822]],4.6],[[[568,548],[594,468],[606,472],[584,552]],4],[[[-60,640],[2,650],[50,780],[20,800],[-60,810]],7.5]]){let y=b.map(T=>lt(...T,S));qr(i,E.cream,S>7?E.tealRoof:E.slab,y,S),y.forEach((T,P)=>{let R=y[(P+1)%y.length],I=Math.hypot(R[0]-T[0],R[1]-T[1]),U=Math.atan2(T[1]-R[1],R[0]-T[0]);if(L(i,E.brick,I+.5,.35,.5,(T[0]+R[0])/2,S,(T[1]+R[1])/2,U),I>14){let O=new Ut;O.position.set(T[0],0,T[1]),O.rotation.y=U,i.add(O);let w=Math.floor(I/2.6);for(let D of[1,-1])for(let F=0;F<w;F++){let B=(F+.5)*I/w;L(O,E.dark,1.5,2.6,.06,B,.1,D*.02),Uc(O,B,D*.06,.75,2,.3,7,.1,!1)}}})}let[d,h]=lt(228,645,1.5);Q(i,new Ht(2.6,2.6,.7,8),E.cream,d,.35,h),Q(i,new Ht(1.1,2.1,.7,24),E.greyRoof,d,1,h),Q(i,new Ht(.5,.6,1,16),E.greyRoof,d,1.7,h);let u=lt(172,738,3.5),_=new Ut;_.position.set(u[0],0,u[1]),_.rotation.y=.34,i.add(_);let g=new qn(Math.SQRT1_2,1,4,1,!0).rotateY(Math.PI/4),p=5.4,x=5.6;for(let[b,S]of[[0,"#8c7068"],[1,"#e9e3d8"]])Ft(_,g,j(S,{side:Ce}),ge(24,y=>[(y%6-2.5)*p,3.85,(Math.floor(y/6)-1.5)*x,p,.9,x]).filter((y,T)=>(T%6+Math.floor(T/6))%2===b));Ft(_,new Ht(.06,.06,3.4),E.slot,ge(35,b=>[(b%7-3)*p,1.7,(Math.floor(b/7)-2)*x])),[[484,741,.337-.1,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0630\u0648 \u0627\u0644\u0642\u0631\u0646\u064A\u0646 \u0627\u0644\u063A\u0645\u0628\u0631\u064A","SHEIKH SULU GAMBARI GATE",2],[570,624,Math.PI/2+.2,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0639\u0627\u0644\u0645","SHEIKH ALIMI GATE",1],[367,397,.05,"\u0628\u0627\u0628 \u0627\u0644\u062F\u0643\u062A\u0648\u0631 \u0623\u0628\u0648\u0628\u0643\u0631 \u0633\u0631\u0643\u064A","DR. ABUBAKAR SARAKI GATE",6],[166,496,.7,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0622\u062F\u0645 \u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0627\u0644\u0625\u0644\u0648\u0631\u064A","SHEIKH ADAM ABDULLAHI AL-ILORY GATE",5],[18,620,.7,"\u0628\u0627\u0628 \u0627\u0644\u0634\u064A\u062E \u0645\u062D\u0645\u062F \u0643\u0645\u0627\u0644 \u0627\u0644\u062F\u064A\u0646","SHEIKH MUHAMMAD KAMALDEEN GATE",4],[8,815,Math.PI/2,"","",3]].forEach(([b,S,...y])=>hg(i,lt(b,S,7),...y)),df(i,lt(126,862,8.6),Math.PI/2,"KOFAR SHEIKH ALIMI"),df(i,lt(656,508,8),-.28,"KOFAR SHEIKH ABDULSALAM"),ug(i),fg(i),_f(i,[[180,498,6],[240,542,6],[270,522,5.5],[288,462,6],[330,500,5],[350,494,5],[322,562,6.5],[350,662,6],[342,692,5.5],[332,720,5.5],[402,694,5],[420,688,5.5],[382,745,6],[490,418,6],[522,488,5],[520,466,5],[70,754,7],[160,664,5.5],[535,672,5],[505,678,4.5],[305,618,4.5]].map(([b,S,y])=>[...lt(b,S,4),y])),Oc(i,[[300,392,4,4],[318,400,4.6,4],[240,496,3.2,2.6],[210,486,2,2],[268,576,2.8,2.6],[332,458,1.8,2],[440,420,2.2,2.2],[466,406,2.2,2.2],[405,388,2.2,2.2],[425,722,3.8,3.2],[280,718,2.2,2.2],[304,680,1.9,2],[258,664,1.9,2],[137,608,1.8,2],[38,650,2.6,2.4],[42,672,2.4,2.4],[300,764,2,2],[215,608,2,1.6],[240,692,1.8,1.8],[525,672,1.5,1.8]].map(([b,S,y,T])=>[...lt(b,S,3),y,T]));for(let[b,S,y,T]of[[208,590,14,1.35],[152,663,12,-.3],[105,690,11,-.3],[248,712,12,1.2],[268,766,5,1.4],[265,632,5,-.3],[308,618,7,-.3],[385,432,13,1.35]]){let[P,R]=lt(b,S,1);L(i,E.hedge,y,1,1.7,P,0,R,-T-.05)}let M=[[596,655],[595,769.5],[541,770],[470,780],[420,796],[360,808],[300,818],[240,826],[560,860],[598,880],[345,636],[280,640],[240,640],[360,480],[455,700],[500,690]].map(b=>lt(...b));Ft(i,new Ht(.06,.09,6.4,8),E.greyRoof,M.map(([b,S])=>[b,3.2+Li(b,S),S])),Ft(i,new Kt(1.5,.06,.95).rotateX(.3),E.slot,M.map(([b,S],y)=>[b,6.5+Li(b,S),S,1,1,1,y])),Ft(i,new Kt(.2,.09,.8).translate(0,0,.6),E.plainWhite,M.map(([b,S],y)=>[b,5.7+Li(b,S),S,1,1,1,y])),mg(i,[[[500,962],[512,950],[525,962],[538,985],[522,1005],[512,1025],[488,1058],[470,1052],[440,1030],[466,1032],[488,1030],[508,1e3],[498,980]],[[465,975],[488,968],[496,990],[486,1014],[462,1012],[452,994]],[[200,925],[240,925],[282,945],[330,960],[342,985],[325,978],[280,952],[240,950],[205,955]]]),Oc(i,[[...lt(572,948,5),6,5],[...lt(592,958,5),6.4,5.6],[...lt(584,975,5),4.8,4.6]]),bg(i),dg(i),wg(i),Tg(i),Ag(i),ig(i),sg(i),rg(i),og(i)}function bg(i){let t=xn([[160,958],[215,955],[280,957],[330,984],[400,1020],[488,1064],[520,1030],[552,990]]),e=[],n=[];t.slice(1).forEach((h,u)=>{let _=t[u],g=Math.hypot(h[0]-_[0],h[1]-_[1]),p=Math.atan2(_[1]-h[1],h[0]-_[0]),x=Math.round(g/3.4);for(let v=0;v<x;v++){let M=P=>[_[0]+(h[0]-_[0])*P,_[1]+(h[1]-_[1])*P],[b,S]=M((v+.5)/x),[y,T]=M(v/x);e.push([b,1.1,S,g/x,2.2,.2,p]),n.push([y,1.15,T,.45,2.3,.34,p])}}),Ft(i,new Kt(1,1,1),j("#ffffff",{map:Be("#d2bba4","90,60,50",40,.12)}),e),Ft(i,new Kt(1,1,1),j("#74303a"),n),Ft(i,new Kt(1,1,1),j("#8f4a4a"),e.map(([h,,u,_,,,g])=>[h,2.24,u,_,.1,.3,g])),Ft(i,new Qe(.24,.012,4,12),j("#4a3a34"),e.flatMap(([h,,u,_,,,g])=>ge(6,p=>{let x=((p+.5)/6-.5)*_;return[h+Math.cos(g)*x,2.5,u-Math.sin(g)*x,1,1,1,g+(p%2?1:2.1)]})));let[s,r]=lt(168,945),o=new Ut,a=j("#8b8d90",{roughness:.6}),c=[],l=[];o.position.set(s,0,r),o.rotation.y=.5,i.add(o);for(let h=0;h<4;h++)for(let u=0;u<3;u++)c.push([(h-1.5)*2.1,4.6,(u-1)*2.2,.16,9.2,.16]);for(let h of[2.6,5.2,7.6]){for(let u=0;u<3;u++)l.push([0,h,(u-1)*2.2,6.4,.12,.1]);for(let u=0;u<4;u++)l.push([(u-1.5)*2.1,h,0,.1,.12,4.5])}Ft(o,new Kt(1,1,1),a,[...c,...l]),L(o,a,7.6,.25,5.4,0,9.2,0);for(let h of[-1,1]){let u=Q(o,new Ht(1.45,1.45,5,28),j("#a08d80"),h*1.65,10.95,0);u.rotation.x=Math.PI/2}let f=new Ut,[m,d]=lt(150,916,5);f.position.set(m,0,d),f.rotation.y=-.25,i.add(f),L(f,j("#d9b24a"),12,5.4,10,0,0,0);for(let h of[-1,1]){let u=L(f,E.redRoof,12.8,.12,5.6,0,5.75,h*2.6);u.rotation.x=h*.22}for(let h of[1.2,3.6])for(let u of[-3,0,3])L(f,E.glass,1,1.1,.1,u,h,5),L(f,E.glass,.1,1.1,1,6,h,u)}function Tg(i){let t=xn([[380,296],[470,320],[560,344],[700,378],[860,420]]),e=new In(t.map(([m,d])=>new k(m,0,d))),n=e.getSpacedPoints(120),s=n.length*2,r=new Jt,o=ge(s,m=>{let d=n[m>>1],h=m%2?0:2.3;return[d.x+(st()-.5)*1.4,2.15+st()*.4,d.z-5.2-h+st()*.8,1+st()*.35,.55,1+st()*.35,st()*3]}),a=Ft(i,new qn(1.05,1,8),j("#ffffff",{roughness:.8}),o);for(let m=0;m<s;m++)a.setColorAt(m,r.set(["#d9c9b4","#b98a6a","#8f97a8","#c7a6a0","#e6e1d6","#4f78a3","#3f8f78","#a8533f","#c9a24e"][Math.floor(st()*9)]));Ft(i,new Ht(.025,.025,2.2,5),E.greyRoof,o.map(([m,,d])=>[m,1.1,d])),Ft(i,new Kt(1,1,1),E.beigeRoof,o.filter((m,d)=>d%3).map(([m,,d,,,,h])=>[m,.4,d,1.5,.8,.8,h]));let c=E.haze=new Ms({color:"#a3afb4",fog:!1,toneMapped:!1}),l=new Vt;l.moveTo(-95,-4);for(let[m,d]of[[-70,2.5],[-48,5],[-30,8],[-14,14],[0,17],[12,15.5],[22,12],[42,7],[66,4],[110,1.5],[150,-4]])l.lineTo(m,d);l.closePath();let f=new en(new He(l),c);f.position.set(-10,0,-760),i.add(f)}function wg(i){let t=w=>{let D=new Vt;return w.forEach((F,B)=>B?D.lineTo(...F):D.moveTo(...F)),D.closePath(),D},e=(w,D,F)=>new ai(w,{depth:D-F*2,bevelThickness:F,bevelSize:F,bevelSegments:2}).translate(0,0,-D/2+F),n=w=>wc(w.map(D=>{let F=D.index?D.toNonIndexed():D;for(let B of Object.keys(F.attributes))["position","normal","uv"].includes(B)||F.deleteAttribute(B);return F.clearGroups(),F})),s=(w,D,F,B,K,X)=>new Kt(w,D,F).translate(B,K,X),r=new Vt;r.moveTo(-2.08,.36);for(let w of[-1.32,1.3])r.lineTo(w-.4,.3),r.absarc(w,.32,.4,Math.PI,0,!0);r.lineTo(2.1,.34),r.quadraticCurveTo(2.2,.5,2.12,.68),r.quadraticCurveTo(1.7,.84,1.05,.9),r.lineTo(-1.5,.96),r.quadraticCurveTo(-2.05,.97,-2.14,.84),r.quadraticCurveTo(-2.2,.55,-2.08,.36);let o=[[-1.62,.93],[1.12,.89]],a=[[-.95,1.42],[.3,1.43]],c=.78,l=.58,f=(w,D=0)=>{let F=[],B=[];for(let X of w){let[H,W,ft,It]=X.map(ct=>new k(...ct)),Z=new k().crossVectors(W.clone().sub(H),ft.clone().sub(H)).normalize().multiplyScalar(D);for(let ct of[H,W,ft,H,ft,It])F.push(ct.x+Z.x,ct.y+Z.y,ct.z+Z.z),B.push(0,0)}let K=new be;return K.setAttribute("position",new Zt(F,3)),K.setAttribute("uv",new Zt(B,2)),K.computeVertexNormals(),K},m=(w,D,F)=>{let B=[o[0][0]+(o[1][0]-o[0][0])*w,o[0][1]+(o[1][1]-o[0][1])*w],K=[a[0][0]+(a[1][0]-a[0][0])*w,a[0][1]+(a[1][1]-a[0][1])*w];return[B[0]+(K[0]-B[0])*D,B[1]+(K[1]-B[1])*D,F*(c+(l-c)*D)]},d=(w,D,F,B,K)=>K>0?[m(w,F,1),m(D,F,1),m(D,B,1),m(w,B,1)]:[m(D,F,-1),m(w,F,-1),m(w,B,-1),m(D,B,-1)],h=(w,D,F)=>{let B=ft=>{let[It,Z,ct]=m(w,ft,1);return[[It,Z,ct*.9],[It,Z,-ct*.9]]},[K,X]=B(D),[H,W]=B(F);return w?[K,X,W,H]:[X,K,H,W]},u=n([new ai(r,{depth:1.5,bevelThickness:.12,bevelSize:.05,bevelSegments:3,curveSegments:8}).translate(0,0,-.75),f([d(0,1,0,1,1),d(0,1,0,1,-1),[m(1,0,1),m(1,0,-1),m(1,1,-1),m(1,1,1)],[m(0,0,-1),m(0,0,1),m(0,1,1),m(0,1,-1)]]),s(1.3,.05,1.18,-.325,1.43,0),...[-1,1].map(w=>s(.16,.12,.2,.82,.98,w*.94))]),_=f([...[-1,1].flatMap(w=>[d(.13,.46,.1,.9,w),d(.5,.86,.1,.9,w)]),h(1,.08,.92),h(0,.12,.9)],.012),g=n([...[-1,1].flatMap(w=>[s(.012,.5,.01,-.38,.66,w*.872),s(.012,.5,.01,.72,.64,w*.872),s(1.75,.07,.03,0,.36,w*.87),s(.14,.025,.02,-.22,.78,w*.875),s(.14,.025,.02,.86,.76,w*.875)]),s(.06,.12,1.5,2.14,.42,0),s(.06,.12,1.5,-2.13,.46,0),s(.04,.13,.7,2.15,.62,0),...[-1.32,1.3].flatMap(w=>[-1,1].map(D=>new Ht(.32,.32,.2,22).rotateX(Math.PI/2).translate(w,.32,D*.76)))]),p=n([-1.32,1.3].flatMap(w=>[-1,1].flatMap(D=>[new Qe(.2,.025,6,20).translate(w,.32,D*.862),new Ht(.05,.05,.02,10).rotateX(Math.PI/2).translate(w,.32,D*.868),...ge(5,F=>s(.36,.045,.015,0,0,0).rotateZ(F*Math.PI/5).translate(w,.32,D*.862))]))),x=new Ht(.31,.31,1.76,14).rotateX(Math.PI/2),v=[];for(let[w,D,F]of[[616,830,-.36],[621,839,-.36],[626,848,-.36],[630,857,-.36],[634,866,-.36],[638,875,-.36],[606,755,.18],[607,744,.18]]){let[B,K]=lt(w,D);v.push([B,K,F+.05])}for(let w=0;w<6;w++)v.push([...lt(268+w*12,858+w*4),1.25]),w<5&&v.push([...lt(162+w*15,876+w%2*8,0),1.4]),w<3&&v.push([...lt(525+w*5,910+w*14),.6]);for(let[w,D,F]of[[585,880,.7],[570,888,.7],[558,896,.7],[165,831,.1],[620,560,1.3]])v.push([...lt(w,D),F]);for(let w=0;w<26;w++){let D=Bc[w%3===2?1:0],F=1+Math.floor(st()*(D.length-2)),B=st(),[K,X]=lt(...D[F]),[H,W]=lt(...D[F+1]),ft=Math.hypot(H-K,W-X),It=st()>.5?3.6:-3.6;v.push([K+(H-K)*B-(W-X)/ft*It,X+(W-X)*B+(H-K)/ft*It,Math.atan2(X-W,H-K)])}let M=[[1046,1128,.95,1,"#a9adab"],[1031,1117,-2.19,1.06,"#15181f"],[1003,1096,-2.19,1.36,"#1d4fa0"],[954,1060,1.05,1,"#d9d9d4"],[961,1067,1.05,1,"#6e2d27"],[971,1073,1.05,1,"#4b5259"],[979,1083,1.05,1,"#8f9496"]],b=v.length;for(let[w,D,F,B]of M)v.push([...lt(w,D),F,B]);let S=v.map(([w,D,F,B=1])=>[w,.02+Li(w,D),D,B,1,1,F]),y=j("#ffffff",{roughness:.28,metalness:.15}),T=Ft(i,u,y,S),P=new Jt;v.forEach((w,D)=>{P.set(M[D-b]?.[4]??["#1d2022","#b39a6c","#8f9496","#e9e9e6","#2b3036","#a6acb0","#3d3a3c","#e9e9e6"][D]??["#e9e9e6","#4b5259","#b8a27a","#a6acb0","#2b3036","#7a2a26","#35506d","#d9d9d4"][Math.floor(st()*8)]),T.setColorAt(D,P)});let R=new Ut,[I,U]=lt(612.5,820.5);R.position.set(I,Li(I,U),U),R.rotation.y=-.31,i.add(R),Q(R,e(t([[-2.3,.4],[2.2,.4],[2.28,.95],[2,1.15],[1.45,1.9],[1.1,1.98],[-2.2,1.98],[-2.32,1.1]]),1.7,.08),E.plainWhite);for(let w of[-1,1])for(let[D,F]of[[.75,.75],[-.25,1],[-1.45,1.1]])L(R,E.glass,F,.5,.03,D,1.25,w*.855);L(R,E.glass,.03,.5,1.35,-2.3,1.3,0);let O=L(R,E.glass,.03,.78,1.4,1.76,1.16,0);O.rotation.z=.63;for(let w of[-.7,.7])L(R,j("#b3261e"),.05,.3,.14,-2.36,.85,w),L(R,j("#f2efe2"),.05,.16,.3,2.29,.8,w*.9);for(let w of[-1.45,1.4])Q(R,x,E.dark,w,.34,0);for(let[w,D]of[[-2.19,"#b3261e"],[2.13,"#f2efe2"]])Ft(i,new Kt(.1,.13,.34),j(D),v.flatMap(([F,B,K,X=1])=>[-.62,.62].map(H=>[F+Math.cos(K)*w*X+Math.sin(K)*H,.7+Li(F,B),B-Math.sin(K)*w*X+Math.cos(K)*H,1,1,1,K])));Ft(i,_,E.glass,S),Ft(i,g,E.dark,S),Ft(i,p,j("#c3c6c8",{roughness:.35,metalness:.5}),S)}var Eg=240;function Ag(i){let t=[],e=[],n=[],s=new Jt;for(let m=0;m<Tc.length;m+=6){let[d,h,u,_,g,p]=Tc.slice(m,m+6),x=u/10,v=_/10,M=Ya[p]==="#e79078",b=M||x*v>110&&Ya[p]>"#a",S=d===Eg?3.2:b?5.6+st():2.8+st()*.9,y=g*Math.PI/180;t.push([d/10,S/2-.2,h/10,x-.7,S+.4,v-.7,y]),e.push([d/10,S,h/10,x+1,v*(.13+st()*.05),v+1,y]),n.push(Ya[p])}let r=new be,o=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.4,1,0],[.4,1,0]];r.setAttribute("position",new Zt([[3,2,5],[3,5,4],[1,0,4],[1,4,5],[2,1,5],[0,3,4]].flat().flatMap(m=>o[m]),3)),r.computeVertexNormals();let a=Ft(i,new Kt(1,1,1),j("#ffffff"),t),c=Ft(i,r,j("#ffffff",{roughness:.75}),e),l=["#cdb79a","#bfa283","#dccdb4","#b39375","#c9b48e","#a98c74"];t.forEach((m,d)=>a.setColorAt(d,s.set(l[Math.floor(st()*6)]))),n.forEach((m,d)=>c.setColorAt(d,s.set(m))),a.castShadow=c.castShadow=!1;let f=[];for(let m=0;m<Gr.length;m+=3){let d=Gr[m+2]/10;f.push([Gr[m]/10,Gr[m+1]/10,d,2+d*.75])}Oc(i,f)}var Lc=[[[-.52,.73,.5,"#fff0d8",3],["#2a67b0","#82b2dd","#d3dbdf"],["#ffffff","#b4c2d0"],["#dfeaf5","#b98f6c",1.05]],[[-.66,.6,.46,"#ffe7c4",3.1],["#2b62a6","#8bb1d2","#ded9cd"],["#fffaf0","#b1bac6"],["#dde5ee","#bd906a",1.05]],[[-.76,.4,.52,"#ffd3a0",3.2],["#335e9a","#a5b4c2","#eed3ad"],["#fff0d6","#b3aab2"],["#d9d9e2","#c08f66",1.1]],[[-.76,.25,.6,"#ffb873",3.3],["#3a5c96","#c2a7a2","#f6c48a"],["#ffe2b8","#ab8890"],["#dccfcf","#c99468",1.45]]].map(([i,t,e,n])=>({from:new k(i[0],i[1],i[2]).normalize(),sun:new Jt(i[3]),power:i[4],sky:t.map(s=>new Jt(s)),cloud:e.map(s=>new Jt(s)),over:new Jt(n[0]),under:new Jt(n[1]),soft:n[2]}));function Rg(){let i=()=>({value:new Jt}),t=new en(new We(800,40,24),new Ln({side:nn,depthWrite:!1,fog:!1,uniforms:{top:i(),mid:i(),low:i(),lit:i(),shade:i(),glow:i(),sun:{value:new k},time:{value:0}},vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; varying vec3 d; uniform vec3 top, mid, low, lit, shade, glow, sun; uniform float time;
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
      }`}));return t.renderOrder=-1,t.frustumCulled=!1,t.castShadow=!1,t}function zc({sun:i,soft:t,dome:e,scene:n},s){let r=Math.min(Math.floor(s),Lc.length-1),o=s-r,a=Lc[r],c=Lc[r+1]??a,l=e.material.uniforms,f=(d,h,u)=>d.lerpColors(h,u,o),m=l.sun.value.copy(a.from).lerp(c.from,o).normalize();i.position.copy(i.target.position).addScaledVector(m,175),f(i.color,a.sun,c.sun),i.intensity=pn.lerp(a.power,c.power,o),t.intensity=pn.lerp(a.soft,c.soft,o),f(t.color,a.over,c.over),f(t.groundColor,a.under,c.under),["top","mid","low"].forEach((d,h)=>f(l[d].value,a.sky[h],c.sky[h])),f(l.lit.value,a.cloud[0],c.cloud[0]),f(l.shade.value,a.cloud[1],c.cloud[1]),l.glow.value.copy(i.color),n.fog.color.copy(l.low.value),E.haze.color.copy(l.low.value).multiplyScalar(.62).lerp(l.top.value,.12)}function Cg(i=()=>{},t=4096){Nc=7,K2();for(let d in Bs)Bs[d].name=d;let e=new ys,n=new Sr,s=d=>{let h=n.load("media/model/"+d,i);return h.colorSpace=ln,h.anisotropy=8,new ze({map:h,transparent:!0,roughness:.7,depthWrite:!1})},r=Rg(),o=new Tr,a=new Ar;a.castShadow=!0,e.fog=new sr("#cfd8dd",190,640),e.add(r,o,a,a.target),Object.assign(a.shadow.camera,{left:-135,right:135,top:105,bottom:-105,near:10,far:400}),a.target.position.set(20,0,45),a.shadow.mapSize.set(t,t),a.shadow.bias=-4e-4,a.shadow.normalBias=.06,Sg(e);let c=cg();c.rotation.y=.337,e.add(c);let l=new Ut;l.position.y=Vc,e.add(l),Mg(e),$2(l);let f=cf(l,lt(629.2,673,7.4),lt(611.2,773,7.4),6.8,{n:17,low:ge(8,d=>[3.1+d*3.27,3.27]),hall:"SHEHU ABDULSALAM HALL"}),m=cf(l,lt(618.4,814.3,7.4),lt(646.4,885.3,7.4),6,{n:13,low:[[.1,1.75],...ge(6,d=>[1.85+d*3.42,3.42])],grille:!0,open:5,sign:Rn("SHEHU SHITTA CHAMBERS",'800 100px "Instrument Sans",sans-serif',"#a5835f",1400,120)});Xr(f.g,E.blueRoof,f.L-.5,6.1,f.L/2,6.77,-3.4),Xr(m.g,E.blueRoof,m.L-.5,5.3,m.L/2,6.77,-3);{let d=new Ut;d.position.set(m.L,0,0),d.rotation.y=Math.PI/2,m.g.add(d),An(d,6,7.2,-.2);let h=u=>{let _=new Vt;return _.moveTo(2.9-u,3.3-u),_.lineTo(5.3+u,3.3-u),_.lineTo(5.3+u,5),_.quadraticCurveTo(5.25+u,5.45+u*.6,4.1,5.85+u),_.quadraticCurveTo(2.95-u,5.45+u*.6,2.9-u,5),_.closePath(),_};Q(d,me(h(.1),.05),E.green,0,0,.01),Q(d,new He(h(0)),E.blue,0,0,.07),L(d,E.slot,.8,.5,.03,4.2,4.85,.07),L(d,E.green,.16,2.4,.2,2.6,2.9,.05),L(d,E.green,2.9,.4,.1,4.1,2.9,.02)}{let d=j("#ffffff",{map:Be("#dcb75c","110,80,40",60,.12)}),h=6.9;for(let[u,_]of[[[666,887],[709,890]],[[660,862],[666,887]]]){let[g,p]=Ne(l,lt(...u,h),lt(..._,h));if(L(g,d,p,h,.35,p/2,0,-.18),mf(g,p,h,-.3,1.05,d,.3,.12),p>9)for(let x of[.2,p/2,p-.2])L(g,d,.4,h+.55,.5,x,0,-.1)}}return j2(l,s),tg(e),ng(l,s),e.userData.light={sun:a,soft:o,dome:r,scene:e},zc(e.userData.light,0),Pg(e)}function Pg(i){i.updateMatrixWorld(!0);let t=new Map,e=[];i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.material.transparent||n.material.isMeshBasicMaterial||n.material.isShaderMaterial)return;e.push(n);let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrixWorld),r=s.attributes.position.count;s.attributes.uv||s.setAttribute("uv",new Zt(new Float32Array(r*2),2));for(let{start:o,count:a,materialIndex:c}of Array.isArray(n.material)?s.groups:[{start:0,count:r}]){let l=c===void 0?n.material:n.material[c],f=new be;for(let[d,h]of[["position",3],["normal",3],["uv",2]])f.setAttribute(d,new Zt(s.attributes[d].array.slice(o*h,(o+a)*h),h));let m=l.uuid+n.castShadow;t.has(m)||t.set(m,{m:l,cast:n.castShadow,parts:[]}),t.get(m).parts.push(f)}});for(let n of e)n.removeFromParent();for(let{m:n,cast:s,parts:r}of t.values())Q(i,wc(r),n).castShadow=s;return i}var Ig=60,pf=i=>[Math.atan2(i.x,i.z),Math.asin(pn.clamp(i.y/i.length(),-1,1))],Lg=([i,t])=>new k(Math.sin(i)*Math.cos(t),Math.sin(t),Math.cos(i)*Math.cos(t)),Dc=(i,t,e)=>pn.smoothstep(e,i,t);function Dg(i,t,e,n,s){let r=Math.hypot(e.x-i.x,e.z-i.z),o=s??(r<7?[]:[[.12,.75],[.5,1],[.88,.75]].map(([g,p])=>[i.x+(e.x-i.x)*g,Math.max(i.y,e.y)+(14+Math.min(r*.2,26))*p,i.z+(e.z-i.z)*g])),a=new In([i,...o.map(g=>new k(...g)),e],!1,"centripetal");a.arcLengthDivisions=400;let c=a.getLength(),l=96,f=pf(t.clone().sub(i)),m=pf(n.clone().sub(e)),d=[],h=[],u=c>14?1:0,_=new k;for(let g=0;g<=l;g++){let p=g/l;a.getTangentAt(p,_);let x=Math.hypot(_.x,_.z),v=x<.25?m:[Math.atan2(_.x,_.z),pn.clamp(Math.asin(_.y/_.length())*.6-Dc(6,30,a.getPointAt(p).y)*.3,-.6,.2)],M=Dc(0,.3,p),b=Dc(u?.45:0,u?.92:1,p),S=(R,I,U)=>R+pn.euclideanModulo(I-R+Math.PI,Math.PI*2)*U-Math.PI*U,y=u?S(f[0],v[0],M):f[0];y=S(y,m[0],b);let T=u?f[1]+(v[1]-f[1])*M:f[1];T+=(m[1]-T)*b;let P=d.at(-1)??f[0];d.push(P+pn.euclideanModulo(y-P+Math.PI,Math.PI*2)-Math.PI),h.push(T)}for(let g=0;g<320;g++)for(let p of[d,h])for(let x=1;x<l;x++)p[x]=(p[x-1]+p[x]*2+p[x+1])/4;return{length:c,at(g){let p=Math.min(g,1)*l,x=Math.min(Math.floor(p),l-1),v=p-x;return{p:a.getPointAt(Math.min(g,1)),d:Lg([d[x]+(d[x+1]-d[x])*v,h[x]+(h[x+1]-h[x])*v])}}}}function H_(i,{calm:t=!1,onTouch:e=()=>{}}={}){let n=Math.min(screen.width,screen.height)<700,s=new Wa({antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.5:1.75)),s.shadowMap.enabled=!0,s.shadowMap.type=Vi,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0,s.toneMapping=Cr,s.toneMappingExposure=1.02;let r=()=>{},o=Cg(()=>r(),n?2048:4096),a=o.userData.light,c=new fn(45,1,.3,1700),l=new Us(s),f=new ys;f.add(new en(a.dome.geometry,a.dome.material));let m=null,d=()=>{let H=l.fromScene(f,0,1,1700);o.environment=H.texture,o.environmentIntensity=.4,m?.dispose(),m=H},h=new Ja(c,s.domElement),u=new k(0,1,0);Object.assign(h,{enableDamping:!t,dampingFactor:.07,enablePan:!1,zoomSpeed:.7}),s.domElement.addEventListener("wheel",H=>{!H.ctrlKey&&!H.metaKey?H.stopImmediatePropagation():v||(H.preventDefault(),H.stopImmediatePropagation(),X(Math.exp(H.deltaY*.002)))},{capture:!0,passive:!1}),s.domElement.style.touchAction="pan-y",i.append(s.domElement);let _=null,g=!0,p=0,x=!1,v=!0,M=0,b=1,S=null,y=0,T=()=>c.aspect<1?62:45,P=()=>{c.fov=T()*b,c.updateProjectionMatrix()},R=()=>{let H=i.clientWidth,W=i.clientHeight;!H||!W||(s.setSize(H,W,!1),c.aspect=H/W,c.setViewOffset(H,W,0,W*(H<W?.13:.05),H,W),P(),r())};r=()=>{p||(p=requestAnimationFrame(D))};function I(H,W){v=W>Ig,h.minDistance=v?12:.01,h.maxDistance=v?210:1,h.enableZoom=v,h.rotateSpeed=v?.55:-.32,h.minPolarAngle=v?.15:Math.PI*.32,h.maxPolarAngle=v?Math.PI*.49:Math.PI*.72,h.target.copy(c.position).addScaledVector(H,v?W:.1),h.update()}let U=H=>c.lookAt(c.position.clone().add(H));function O(H){M=H,zc(a,H),s.shadowMap.needsUpdate=!0}let w=H=>{let W=H.x>130?195:20,ft=H.x>130?135:45;return a.sun.target.position.x===W?!1:(a.sun.target.position.set(W,0,ft),!0)};function D(H){if(p=0,!g)return;let W=pn.clamp(H-y,0,200);y=H;let ft=!1;if(_){let Z=_;Z.run=(Z.run??0)+W;let ct=Math.min(Z.run/Z.ms,1),Ct=ct*ct*ct*(ct*(ct*6-15)+10),{p:Bt,d:xt}=Z.path.at(Ct);c.position.copy(Bt),U(xt),b=pn.lerp(Z.lens,1,Ct),P();let zt=Z.path.length>90?ct>.5&&w(Z.p1):ct>.2&&w(Z.p1);if(Z.mood!==Z.from||zt){let xe=pn.lerp(Z.from,Z.mood,Ct);!n||ct===1||zt?O(xe):(M=xe,zc(a,xe))}ct===1&&(_=null,Z.mood!==Z.from&&d(),I(xt,Z.far),x=Z.drifting,Z.done?.()),ft=!0}else if(S){S.run+=W;let Z=Math.min(S.run/S.ms,1);b=1-.1*Z*(2-Z),P(),ft=Z<1,ft||(S=null)}let It=!1;_||(h.autoRotate=x&&v,h.autoRotateSpeed=.22,It=h.update()),a.dome.material.uniforms.time.value+=W/1e3,a.dome.position.copy(c.position),s.render(o,c),(ft||It||x||_)&&r()}h.addEventListener("start",()=>{if(_){let H=c.getWorldDirection(new k),W=_.mood;_=null,W!==M&&(O(M),d()),I(H,10)}x=!1,S=null,e(),r()}),h.addEventListener("change",r);let F=new ResizeObserver(R);F.observe(i);let B=new IntersectionObserver(([H])=>{g=H.isIntersecting,g&&r()});B.observe(i);let K=()=>{document.hidden||r()};document.addEventListener("visibilitychange",K),d();function X(H){if(x=!1,S=null,!_){if(v){let W=c.position.clone().sub(h.target);W.setLength(Math.min(210,Math.max(12,W.length()*H))),c.position.copy(h.target).add(W)}else b=Math.min(1.3,Math.max(.35,b*H)),P();r()}}return{go([H,W,ft,It,Z,ct],{via:Ct,from:Bt,light:xt=0,still:zt=!1,drifting:xe=!1,slow:Xt=1,done:ie}={}){let te=new k(H,W,ft),rt=new k(It,Z,ct),mt=te.distanceTo(rt);if(x=!1,S=null,_=null,y=performance.now(),Bt&&(c.position.set(...Bt.slice(0,3)),U(new k(...Bt.slice(3)).sub(c.position))),t||zt){b=1,P(),c.position.copy(te);let Pt=rt.clone().sub(te).normalize();U(Pt),I(Pt,mt);let St=w(te);(xt!==M||St)&&(O(xt),d()),x=xe&&!t,r(),ie?.();return}let pt=Dg(c.position.clone(),c.position.clone().add(c.getWorldDirection(new k)),te,rt,Ct);_={path:pt,p1:te,far:mt,from:M,mood:xt,lens:b,drifting:xe,done:ie,ms:Math.min(1700+pt.length*42,7600)*Xt},r()},hold(H){!t&&!_&&!v&&(S={run:0,ms:H},y=performance.now(),r())},turn(H){if(x=!1,S=null,_)return;let W=c.position.clone().sub(h.target).applyAxisAngle(u,H);v?c.position.copy(h.target).add(W):h.target.copy(c.position).sub(W),r()},zoom:X,stop(){cancelAnimationFrame(p),F.disconnect(),B.disconnect(),document.removeEventListener("visibilitychange",K),h.dispose(),m?.dispose(),l.dispose(),s.dispose(),s.domElement.remove()}}}export{Vc as RISE,Cg as build,Dg as leg,H_ as start};
